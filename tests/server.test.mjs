import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { WebSocket } from 'ws';
import { createGameServer } from '../server.mjs';
import { getTileType } from '../shared/engine.mjs';
import { coachDiscardType, getLesson } from '../shared/academy.mjs';

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

async function waitUntil(fn, { timeout = 6000, label = 'condition' } = {}) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    const value = await fn();
    if (value) return value;
    await delay(8);
  }
  throw new Error(`Timed out waiting for ${label}`);
}

class Client {
  constructor(ws, baseUrl) {
    this.ws = ws;
    this.baseUrl = baseUrl;
    this.messages = [];
    this.errors = [];
    this.game = null;
    this.room = null;
    this.you = null;
    this.hello = null;
    this.left = null;
    this.gameVersion = 0;
    this.handledVersion = 0;
    ws.on('message', (data) => {
      const msg = JSON.parse(data.toString());
      this.messages.push(msg);
      if (msg.type === 'hello') this.hello = msg.user;
      else if (msg.type === 'game') {
        this.game = msg;
        this.room = msg.room;
        this.gameVersion++;
      } else if (msg.type === 'room') {
        this.room = msg.room;
        this.you = msg.you;
      } else if (msg.type === 'error') this.errors.push(msg);
      else if (msg.type === 'left') this.left = msg;
    });
  }

  static async connect(baseUrl, token) {
    const ws = new WebSocket(`${baseUrl.replace('http', 'ws')}/ws?token=${encodeURIComponent(token)}`);
    const client = new Client(ws, baseUrl);
    await new Promise((resolve, reject) => {
      ws.once('open', resolve);
      ws.once('error', reject);
    });
    await waitUntil(() => client.hello, { label: 'hello' });
    return client;
  }

  send(message) {
    this.ws.send(JSON.stringify(message));
  }

  close() {
    try {
      this.ws.close();
    } catch {
      /* ignore */
    }
  }
}

async function register(baseUrl, payload) {
  const res = await fetch(`${baseUrl}/api/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return { status: res.status, body: await res.json() };
}

async function playAutomatically(client, { timeout = 15000 } = {}) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    const g = client.game;
    if (g && g.view.phase === 'over') return g;
    if (g && client.handledVersion !== client.gameVersion) {
      client.handledVersion = client.gameVersion;
      const v = g.view;
      const mySeat = g.meta.youSeat;
      let action = null;
      if (v.phase === 'claiming' && v.claimOptions) {
        const o = v.claimOptions;
        if (o.hu) action = { action: 'hu' };
        else if (o.gang) action = { action: 'gang' };
        else if (o.peng) action = { action: 'peng' };
        else if (o.chow?.length) action = { action: 'chow', chowStart: o.chow[0].start };
        else action = { action: 'pass' };
      } else if (v.phase === 'discard' && v.turn === mySeat) {
        if (v.selfActions.canHu) action = { action: 'hu' };
        else if (v.selfActions.angang.length) action = { action: 'angang', tileType: v.selfActions.angang[0] };
        else if (v.selfActions.addGang.length) action = { action: 'addgang', tileType: v.selfActions.addGang[0] };
        else action = { action: 'discard', tileId: v.hand[0] };
      }
      if (action) client.send({ type: 'game:action', action });
    }
    await delay(5);
  }
  throw new Error('自動對局逾時');
}

async function startTestServer(overrides = {}) {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'maj-test-'));
  const app = createGameServer({
    port: 0,
    host: '127.0.0.1',
    dbPath: path.join(tmpDir, 'db.json'),
    fast: true,
    ...overrides,
  });
  await new Promise((resolve) => app.httpServer.listen(0, '127.0.0.1', resolve));
  const port = app.httpServer.address().port;
  const baseUrl = `http://127.0.0.1:${port}`;
  return {
    app,
    baseUrl,
    cleanup: async () => {
      await app.close();
      fs.rmSync(tmpDir, { recursive: true, force: true });
    },
  };
}

test('帳號 API：註冊、重複帳號、登入、me 與排行榜', async () => {
  const { cleanup, baseUrl } = await startTestServer();
  try {
    const bad = await register(baseUrl, { account: 'ab', nickname: '小雀', password: '123' });
    assert.equal(bad.status, 400);

    const created = await register(baseUrl, {
      account: 'Player_01',
      nickname: '夜上海小雀',
      password: 'secret123',
      avatar: 'crimson',
    });
    assert.equal(created.status, 201);
    assert.ok(created.body.token.length > 20);
    assert.equal(created.body.user.account, 'player_01');
    assert.equal(created.body.user.nickname, '夜上海小雀');
    assert.equal(created.body.user.coins, 10000);
    assert.equal(created.body.user.avatar, 'crimson');
    assert.ok(!('passwordHash' in created.body.user));
    assert.ok(!('salt' in created.body.user));

    const dup = await register(baseUrl, { account: 'player_01', nickname: '另一個', password: 'secret123' });
    assert.equal(dup.status, 409);

    const wrong = await fetch(`${baseUrl}/api/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ account: 'player_01', password: 'nope' }),
    });
    assert.equal(wrong.status, 401);

    const loginRes = await fetch(`${baseUrl}/api/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ account: 'PLAYER_01', password: 'secret123' }),
    });
    assert.equal(loginRes.status, 200);
    const login = await loginRes.json();
    assert.equal(login.user.id, created.body.user.id);
    assert.notEqual(login.token, created.body.token);

    const me = await fetch(`${baseUrl}/api/me`, {
      headers: { Authorization: `Bearer ${login.token}` },
    });
    assert.equal(me.status, 200);
    assert.equal((await me.json()).user.nickname, '夜上海小雀');

    const noAuth = await fetch(`${baseUrl}/api/me`);
    assert.equal(noAuth.status, 401);

    const board = await fetch(`${baseUrl}/api/leaderboard`);
    assert.equal(board.status, 200);
    const b = await board.json();
    assert.equal(b.totalUsers, 1);
    assert.equal(b.users[0].nickname, '夜上海小雀');

    const logout = await fetch(`${baseUrl}/api/logout`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${login.token}` },
    });
    assert.equal(logout.status, 200);
    const meAfter = await fetch(`${baseUrl}/api/me`, {
      headers: { Authorization: `Bearer ${login.token}` },
    });
    assert.equal(meAfter.status, 401);

    const health = await (await fetch(`${baseUrl}/api/health`)).json();
    assert.equal(health.ok, true);
  } finally {
    await cleanup();
  }
});

test('單人對局：完整一局、結算、再來一局與離開', async () => {
  const { cleanup, baseUrl } = await startTestServer();
  const clientRef = { value: null };
  try {
    const reg = await register(baseUrl, {
      account: 'solo_star',
      nickname: '孤星玩家',
      password: 'abc12345',
      avatar: 'jade',
    });
    assert.equal(reg.status, 201);
    const token = reg.body.token;
    const client = await Client.connect(baseUrl, token);
    clientRef.value = client;
    assert.equal(client.hello.nickname, '孤星玩家');

    client.send({ type: 'solo:start', mode: 'solo' });
    await waitUntil(() => client.game, { label: 'solo game' });
    let g = client.game;
    assert.equal(g.view.teamMode, false);
    assert.equal(g.meta.modeKind, 'solo');
    assert.equal(g.meta.youSeat, 0);
    assert.equal(g.view.hand.length, 17);
    assert.equal(g.view.wallCount, 71);
    assert.equal(g.room.seats[1].isAI, true);
    assert.equal(g.room.seats[2].isAI, true);
    assert.equal(g.room.seats[3].isAI, true);
    assert.equal(g.room.seats[0].name, '孤星玩家');
    assert.ok(!('wall' in g.view));

    g = await playAutomatically(client, { timeout: 20000 });
    assert.equal(g.view.phase, 'over');
    assert.ok(g.view.result);
    assert.equal(g.view.result.deltas.reduce((a, b) => a + b, 0), 0);
    assert.deepEqual(client.errors, []);

    const meAfter = await (await fetch(`${baseUrl}/api/me`, {
      headers: { Authorization: `Bearer ${token}` },
    })).json();
    assert.equal(meAfter.user.stats.games, 1);
    assert.equal(meAfter.user.coins, 10000 + g.view.result.deltas[0]);
    const userId = meAfter.user.id;
    if (g.view.result.type === 'win' && g.view.result.winner === 0) {
      assert.equal(meAfter.user.stats.wins, 1);
    }
    assert.equal(userId.length > 3, true);

    // 再來一局：手牌重新發、分數累積、局數 +1、莊家依規則輪轉
    const prevHandNo = g.view.handNo;
    const prevScores = [...g.view.scores];
    const prevNextDealer = g.view.result.nextDealer;
    client.handledVersion = client.gameVersion; // 下一局新視圖需要重新處理
    client.send({ type: 'room:nextHand' });
    await waitUntil(() => client.game && client.game.view.handNo === prevHandNo + 1, {
      label: 'next hand',
    });
    g = client.game;
    assert.equal(g.view.handNo, prevHandNo + 1);
    assert.equal(g.view.handNo, 2);
    assert.equal(g.view.dealer, prevNextDealer);
    assert.deepEqual(g.view.scores, prevScores);
    assert.equal(['discard', 'claiming', 'over'].includes(g.view.phase), true);
    // 新局發牌：莊家 17 張、閒家 16 張（以自己座位為準）。
    assert.equal(g.view.hand.length, g.view.turn === 0 ? 17 : 16);

    // 離開牌桌（單人局）
    client.send({ type: 'room:leave' });
    await waitUntil(() => client.left, { label: 'left solo' });
    assert.equal(client.left.reason, 'solo');
  } finally {
    clientRef.value?.close();
    await cleanup();
  }
});

test('組隊練習：2v2 隊伍與 AI 隊友、完整結算', async () => {
  const { cleanup, baseUrl } = await startTestServer();
  let client;
  try {
    const reg = await register(baseUrl, {
      account: 'team_player',
      nickname: '青龍主將',
      password: 'abc12345',
      avatar: 'ocean',
    });
    client = await Client.connect(baseUrl, reg.body.token);
    client.send({ type: 'solo:start', mode: 'team_practice' });
    await waitUntil(() => client.game, { label: 'practice game' });
    assert.equal(client.game.view.teamMode, true);
    assert.equal(client.game.meta.modeKind, 'team_practice');
    assert.equal(client.game.room.seats[0].isAI, false);
    assert.equal(client.game.room.seats[2].isAI, true);
    assert.equal(client.game.room.seats[2].name, '曼妮');
    const g = await playAutomatically(client, { timeout: 20000 });
    assert.equal(g.view.phase, 'over');
    const r = g.view.result;
    if (r.type === 'win') {
      const teamA = r.deltas[0] + r.deltas[2];
      const teamB = r.deltas[1] + r.deltas[3];
      assert.equal(teamA + teamB, 0);
      assert.ok(teamA > 0 || teamB > 0);
    }
    assert.deepEqual(client.errors, []);
  } finally {
    client?.close();
    await cleanup();
  }
});

test('好友 2v2 房間：建立、加入、入座、補位、開局、同步、結算、下一局、解散', async () => {
  const { cleanup, baseUrl } = await startTestServer();
  const clients = [];
  try {
    const [regA, regB, regC] = await Promise.all([
      register(baseUrl, { account: 'host_a', nickname: '房主阿明', password: 'abc12345', avatar: 'crimson' }),
      register(baseUrl, { account: 'friend_b', nickname: '好友小美', password: 'abc12345', avatar: 'gold' }),
      register(baseUrl, { account: 'friend_c', nickname: '路過阿強', password: 'abc12345', avatar: 'plum' }),
    ]);
    const [A, B, C] = await Promise.all([
      Client.connect(baseUrl, regA.body.token),
      Client.connect(baseUrl, regB.body.token),
      Client.connect(baseUrl, regC.body.token),
    ]);
    clients.push(A, B, C);

    A.send({ type: 'room:create', teamMode: true });
    await waitUntil(() => A.room && A.room.code, { label: 'room created' });
    const code = A.room.code;
    assert.match(code, /^[A-Z0-9]{4}$/);
    assert.equal(A.you?.isHost, true);
    assert.equal(A.room.seats[0].name, '房主阿明');
    assert.equal(A.room.teamMode, true);

    // 無效代碼 / 非房主操作
    B.send({ type: 'room:join', code: 'ZZZZ' });
    await waitUntil(() => B.errors.length > 0, { label: 'join error' });
    assert.match(B.errors.at(-1).message, /找不到/);

    // B 加入、選位到 2 號（與 A 同隊），C 加入後補機器人
    B.send({ type: 'room:join', code });
    await waitUntil(() => B.room && B.room.code === code, { label: 'B joined' });
    assert.equal(B.you.seat, 1);
    // 非房主不能補位或開局
    B.send({ type: 'room:addBot' });
    await waitUntil(() => B.errors.length > 1, { label: 'non-host error' });
    assert.match(B.errors.at(-1).message, /只有房主/);
    B.send({ type: 'room:seat', seat: 2 });
    await waitUntil(() => B.you?.seat === 2, { label: 'B moved to seat 2' });
    assert.equal(B.room.seats[2].name, '好友小美');
    C.send({ type: 'room:join', code });
    await waitUntil(() => C.room && C.room.code === code, { label: 'C joined' });
    assert.equal(C.you.seat, 1);
    await waitUntil(() => A.room.seats[1].name === '路過阿強', { label: 'A sees C' });
    assert.equal(A.room.seats[2].name, '好友小美');

    A.send({ type: 'room:addBot' });
    await waitUntil(() => A.room.seats[3]?.isAI, { label: 'bot added' });
    assert.equal(A.room.seats.filter((s) => s.occupied).length, 4);
    B.send({ type: 'room:start' });
    await waitUntil(() => B.errors.length > 1, { label: 'non-host start error' });

    A.send({ type: 'room:start' });
    await Promise.all([
      waitUntil(() => A.game, { label: 'A game' }),
      waitUntil(() => B.game, { label: 'B game' }),
      waitUntil(() => C.game, { label: 'C game' }),
    ]);
    assert.equal(A.game.meta.modeKind, 'online');
    assert.equal(A.game.meta.isHost, true);
    assert.equal(B.game.meta.isHost, false);
    assert.equal(A.game.meta.youSeat, 0);
    assert.equal(B.game.meta.youSeat, 2);
    assert.equal(C.game.meta.youSeat, 1);
    // 個人視圖：每個人只看得到自己的手牌，且沒有牌牆內容
    assert.notDeepEqual(A.game.view.hand, B.game.view.hand);
    assert.notDeepEqual(A.game.view.hand, C.game.view.hand);
    assert.equal('wall' in A.game.view, false);
    assert.equal('wall' in B.game.view, false);
    assert.equal(JSON.stringify(A.game).includes('"wall"'), false);
    assert.equal(A.game.view.teamMode, true);
    assert.equal(A.game.room.seats[3].isAI, true);
    assert.equal(A.game.room.seats.length, 4);

    // 三位真人 + 一位 AI 全自動打完一局
    const results = await Promise.all([
      playAutomatically(A, { timeout: 25000 }),
      playAutomatically(B, { timeout: 25000 }),
      playAutomatically(C, { timeout: 25000 }),
    ]);
    for (const g of results) {
      assert.equal(g.view.phase, 'over');
      assert.ok(g.view.result);
      assert.equal(g.view.result.deltas.reduce((a, b) => a + b, 0), 0);
    }
    const ra = results[0].view.result;
    const rb = results[1].view.result;
    const rc = results[2].view.result;
    assert.equal(ra.winner, rb.winner);
    assert.equal(ra.tai, rb.tai);
    assert.deepEqual(ra.scoresAfter, rc.scoresAfter);
    assert.equal(ra.revealHands.length, 4);
    // 三家真人 shares 相同最終結果，且各自的 scores 相同
    for (const g of [A.game, B.game, C.game]) {
      assert.deepEqual(g.view.scores, ra.scoresAfter);
    }
    assert.deepEqual([...A.errors, ...B.errors, ...C.errors].filter((e) => !/只有房主|找不到/.test(e.message)), []);

    // 統計：三人各完成 1 局、金幣依結算增減
    const stats = await Promise.all(
      [regA, regB, regC].map(async (r) => (await (await fetch(`${baseUrl}/api/me`, {
        headers: { Authorization: `Bearer ${r.body.token}` },
      })).json()).user),
    );
    // stats 的順序是 [A(座位0), B(座位2), C(座位1)]
    const seatsByUser = [0, 2, 1];
    stats.forEach((u, idx) => {
      assert.equal(u.stats.games, 1);
      assert.equal(u.coins, 10000 + ra.deltas[seatsByUser[idx]]);
    });
    // 團隊獲勝時，同隊兩人都計勝場：A、B 同為青龍隊（座位 0、2），C 為朱雀隊（座位 1）
    if (ra.type === 'win') {
      if (ra.winner % 2 === 0) {
        assert.ok(stats[0].stats.wins >= 1);
        assert.ok(stats[1].stats.wins >= 1);
        assert.equal(stats[2].stats.wins, 0);
      } else {
        assert.equal(stats[0].stats.wins, 0);
        assert.equal(stats[1].stats.wins, 0);
        assert.ok(stats[2].stats.wins >= 1);
      }
    }

    // 非房主不能開下一局；房主可以
    B.send({ type: 'room:nextHand' });
    await waitUntil(() => B.errors.some((e) => /只有房主/.test(e.message)), { label: 'next host error' });
    A.handledVersion = A.gameVersion;
    B.handledVersion = B.gameVersion;
    C.handledVersion = C.gameVersion;
    A.send({ type: 'room:nextHand' });
    await Promise.all([
      waitUntil(() => A.game.view.handNo === 2, { label: 'A hand 2' }),
      waitUntil(() => B.game.view.handNo === 2, { label: 'B hand 2' }),
      waitUntil(() => C.game.view.handNo === 2, { label: 'C hand 2' }),
    ]);
    assert.equal(A.game.view.dealer, ra.nextDealer);
    assert.deepEqual(A.game.view.scores, ra.scoresAfter);
    assert.equal(A.game.meta.isHost, true);

    // 第二局進行中，房主 A 離開：座位 0 轉為 AI 託管、房主遷移至 B 或 C，牌局繼續。
    A.send({ type: 'room:leave' });
    await waitUntil(() => A.left, { label: 'A left' });
    await waitUntil(() => B.game?.meta.isHost === true || C.game?.meta.isHost === true, {
      label: 'host migrated',
    });
    // A 的座位由 AI 託管，仍保留原玩家名稱
    assert.equal(B.game.room.seats[0].isAI, true);
    assert.equal(B.game.room.seats[0].name, '房主阿明');
    // 留在牌桌上的 B、C 把第二局打完，再由新房主解散房間
    await Promise.all([
      playAutomatically(B, { timeout: 25000 }),
      playAutomatically(C, { timeout: 25000 }),
    ]);
    const newHost = B.game.meta.isHost ? B : C;
    const other = newHost === B ? C : B;
    newHost.send({ type: 'room:close' });
    await waitUntil(() => newHost.left && newHost.left.reason === 'closed', { label: 'room closed host' });
    await waitUntil(() => other.left && other.left.reason === 'closed', { label: 'room closed other' });
    assert.equal(A.errors.some((e) => /伺服器處理|逾時/.test(e.message)), false);
  } finally {
    for (const c of clients) c.close();
    await cleanup();
  }
});

test('線上逾時：輪到真人未出牌時會自動出牌，牌局繼續不卡住', async () => {
  const { cleanup, baseUrl } = await startTestServer({ fast: false, aiTurnMs: 8, aiClaimMs: 6, turnMs: 260, claimMs: 220 });
  let client;
  try {
    const reg = await register(baseUrl, { account: 'clock_tester', nickname: '慢半拍', password: 'abc12345', avatar: 'jade' });
    client = await Client.connect(baseUrl, reg.body.token);
    client.send({ type: 'room:create', teamMode: true });
    await waitUntil(() => client.room?.code, { label: 'room created' });
    for (let i = 0; i < 3; i++) client.send({ type: 'room:addBot' });
    await waitUntil(() => client.room.seats.every((s) => s.occupied), { label: 'bots filled' });
    client.send({ type: 'room:start' });
    await waitUntil(() => client.game, { label: 'online game started' });
    const first = client.game;
    assert.equal(first.view.turn, 0);
    assert.ok(first.view.deadline > Date.now(), '線上真人回合應有出牌期限');
    const startSeq = first.view.event.seq;
    // 不送出任何動作，等待伺服器在期限後自動替座位 0 出牌。
    await waitUntil(() => client.game.view.discardCount >= 1 && client.game.view.event.seq > startSeq, {
      timeout: 5000,
      label: 'auto discard on timeout',
    });
    assert.ok(client.game.view.hand.length >= 13 && client.game.view.hand.length <= 17);
    // 之後仍可正常行動（把手牌打出一張），不應卡死或重複計時。
    await waitUntil(() => client.game.view.phase === 'discard' && client.game.view.turn === 0, {
      timeout: 6000,
      label: 'returned to timed human turn',
    });
    const tileId = client.game.view.hand[0];
    client.handledVersion = client.gameVersion;
    client.send({ type: 'game:action', action: { action: 'discard', tileId } });
    await waitUntil(() => client.game.view.turn !== 0 || client.game.view.phase !== 'discard' || client.game.view.discardCount >= 2, {
      timeout: 4000,
      label: 'human action accepted after timeout',
    });
  } finally {
    client?.close();
    await cleanup();
  }
});

test('連線中離開：座位自動交由 AI 託管，其他玩家可繼續；無效動作會回傳錯誤', async () => {
  const { cleanup, baseUrl } = await startTestServer();
  const clients = [];
  try {
    const users = await Promise.all(
      ['bluer', 'redr', 'jader', 'goldr'].map((account, i) =>
        register(baseUrl, { account, nickname: `牌友${i + 1}`, password: 'abc12345', avatar: ['jade', 'crimson', 'ocean', 'gold'][i] }),
      ),
    );
    clients.push(
      await Client.connect(baseUrl, users[0].body.token),
      await Client.connect(baseUrl, users[1].body.token),
      await Client.connect(baseUrl, users[2].body.token),
    );
    const [A, B, C] = clients;
    A.send({ type: 'room:create' });
    await waitUntil(() => A.room?.code, { label: 'created' });
    const code = A.room.code;
    for (const c of [B, C]) {
      c.send({ type: 'room:join', code });
      await waitUntil(() => c.room?.code === code, { label: 'joined' });
    }
    A.send({ type: 'room:addBot' });
    await waitUntil(() => A.room.seats.filter((s) => s.occupied).length === 4, { label: 'filled' });
    A.send({ type: 'room:start' });
    await Promise.all([A, B, C].map((c) => waitUntil(() => c.game, { label: 'game start' })));

    // 非自己的回合送出動作 → 被規則拒絕，不應破壞狀態
    if (A.game.view.turn !== 0) {
      A.send({ type: 'game:action', action: { action: 'discard', tileId: A.game.view.hand[0] } });
      await waitUntil(() => A.errors.some((e) => /不是你的出牌時間|還沒有輪到/.test(e.message)), {
        label: 'out of turn error',
      });
    }
    // A 直接離開，座位 0 轉為 AI，房主遷移至 B 或 C
    A.send({ type: 'room:leave' });
    await waitUntil(() => A.left, { label: 'A left' });
    await waitUntil(() => B.game && C.game && (B.game.meta.isHost || C.game.meta.isHost), {
      label: 'new host observed',
    });
    assert.equal(B.game.room.seats[0].isAI, true);
    assert.equal(B.game.room.seats[0].replaced, true);
    const seen = B.game.meta.isHost ? B : C;
    // 新局仍在進行中：B、C 與接手 A 座位的 AI 一起完成剩餘對局
    const finishedResults = await Promise.all([
      playAutomatically(B, { timeout: 25000 }),
      playAutomatically(C, { timeout: 25000 }),
    ]);
    const finished = finishedResults[0];
    assert.equal(finished.view.phase, 'over');
    // 被託管的原玩家仍計入結算：已打 1 局，金幣依該座位結算增減
    const userA1 = (await (await fetch(`${baseUrl}/api/me`, { headers: { Authorization: `Bearer ${users[0].body.token}` } })).json()).user;
    assert.equal(userA1.stats.games, 1);
    assert.equal(userA1.coins, 10000 + finished.view.result.deltas[0]);

    // 新房主可以開始並完成下一局；被託管的座位仍然繼續由 AI 操作
    for (const c of [B, C]) c.handledVersion = c.gameVersion;
    seen.send({ type: 'room:nextHand' });
    await waitUntil(() => seen.game.view.handNo === 2, { label: 'next hand after abandonment' });
    assert.equal(seen.game.room.seats[0].isAI, true);
    const finishedResults2 = await Promise.all([
      playAutomatically(B, { timeout: 25000 }),
      playAutomatically(C, { timeout: 25000 }),
    ]);
    const finished2 = finishedResults2[0];
    assert.equal(finished2.view.handNo, 2);
    const userA2 = (await (await fetch(`${baseUrl}/api/me`, { headers: { Authorization: `Bearer ${users[0].body.token}` } })).json()).user;
    assert.equal(userA2.stats.games, 2);
    seen.send({ type: 'room:close' });
    await waitUntil(() => seen.left?.reason === 'closed', { label: 'closed after abandonment' });
  } finally {
    for (const c of clients) c.close();
    await cleanup();
  }
});

test('大牌學堂：學習模式完成大四喜、教練鎖住必要牌；簡易模式完成十三幺；可重新開始', async () => {
  const { cleanup, baseUrl } = await startTestServer({ aiTurnMs: 4, aiClaimMs: 3 });
  const reg = await register(baseUrl, {
    account: 'academy_tester',
    nickname: '學堂牌友',
    password: 'abc12345',
    avatar: 'jade',
  });
  assert.equal(reg.status, 201);
  const client = await Client.connect(baseUrl, reg.body.token);
  const fetchMe = async () => (await (await fetch(`${baseUrl}/api/me`, { headers: { Authorization: `Bearer ${reg.body.token}` } })).json()).user;
  try {
    // 未知課程會回傳友善錯誤，不會建立牌局。
    client.send({ type: 'solo:start', mode: 'learn', lessonId: 'missing_lesson' });
    await waitUntil(() => client.errors.some((e) => /找不到這堂大牌課程/.test(e.message)), { label: 'unknown lesson error' });
    client.errors.length = 0;

    // ── 學習模式：大四喜 ─────────────────────────────────────────
    client.send({ type: 'solo:start', mode: 'learn', lessonId: 'big_four_winds' });
    await waitUntil(() => client.game?.meta?.modeKind === 'learn' && client.game?.view?.phase === 'discard', { label: 'learn game start' });
    const g0 = client.game;
    assert.equal(g0.meta.solo, true);
    assert.equal(g0.meta.teamMode, false);
    assert.equal(g0.meta.academy.mode, 'learn');
    assert.equal(g0.meta.academy.lesson.name, '大四喜');
    assert.equal(g0.meta.academy.lesson.targetTypes.length, 17);
    assert.equal('drawQueue' in g0.meta.academy.lesson, false);
    assert.equal(g0.view.turn, 0);
    assert.equal(g0.view.hand.length, 17);
    assert.deepEqual(g0.view.selfActions.angang, []);
    assert.deepEqual(g0.view.selfActions.addGang, []);
    assert.equal(g0.view.claimOptions, null);

    // 學習模式：東風是必要牌，教練會擋下，不會改變手牌或輪次。
    const eastId = g0.view.hand.find((id) => getTileType(id) === 27);
    client.send({ type: 'game:action', action: { action: 'discard', tileId: eastId } });
    await waitUntil(() => client.errors.some((e) => /必要牌/.test(e.message)), { label: 'essential discard rejected' });
    assert.equal(client.game.view.hand.length, 17);
    assert.equal(client.game.view.turn, 0);
    assert.ok(client.game.view.hand.includes(eastId));
    client.errors.length = 0;

    // 學堂不設槓牌。
    client.send({ type: 'game:action', action: { action: 'angang', tileType: 27 } });
    await waitUntil(() => client.errors.some((e) => /不設吃、碰、槓/.test(e.message)), { label: 'kong rejected in academy' });
    client.errors.length = 0;

    const playAcademy = async (lessonObj) => {
      const started = Date.now();
      while (Date.now() - started < 14000) {
        const current = client.game;
        if (current?.view.phase === 'over') return current;
        if (client.handledVersion !== client.gameVersion) {
          client.handledVersion = client.gameVersion;
          const v = current.view;
          if (v.phase === 'discard' && v.turn === current.meta.youSeat) {
            if (v.selfActions.canHu) {
              client.send({ type: 'game:action', action: { action: 'hu' } });
            } else {
              const type = coachDiscardType(v.hand, lessonObj.targetCounts);
              const tileId = type == null ? null : v.hand.find((id) => getTileType(id) === type);
              assert.ok(tileId != null, 'coach always finds a discardable tile');
              client.send({ type: 'game:action', action: { action: 'discard', tileId } });
            }
          }
        }
        await delay(3);
      }
      throw new Error('大牌學堂自動對局逾時');
    };

    const beforeMe = await fetchMe();
    const finished = await playAcademy(getLesson('big_four_winds'));
    assert.equal(finished.view.result.type, 'win');
    assert.equal(finished.view.result.winner, 0);
    assert.equal(finished.view.result.winType, 'zimo');
    assert.equal(finished.view.result.tai, 49);
    assert.ok(finished.view.result.breakdown.some((b) => b.name === '大四喜'));
    assert.ok(finished.meta.academy.lesson);
    // 學院模式任何廣播都不會進入搶牌宣告階段，也沒有暗槓／加槓按鈕。
    assert.equal(
      client.messages.some((m) => m.type === 'game' && m.meta?.modeKind === 'learn' && m.view?.phase === 'claiming'),
      false,
    );
    assert.equal(
      client.messages.some((m) => m.type === 'game' && m.meta?.modeKind === 'learn' && (m.view?.selfActions?.angang?.length || m.view?.selfActions?.addGang?.length)),
      false,
    );
    const afterMe = await fetchMe();
    assert.equal(afterMe.stats.games, beforeMe.stats.games + 1);
    assert.equal(afterMe.stats.wins, beforeMe.stats.wins + 1);
    assert.ok(afterMe.stats.bestHand >= 49);
    assert.ok(afterMe.coins > beforeMe.coins);

    // 結算後「重新開始這一課」：同一教案重新發牌、分數歸零。
    client.handledVersion = client.gameVersion;
    client.send({ type: 'academy:restart' });
    await waitUntil(() => client.game?.view?.handNo === 2 && client.game?.view?.phase === 'discard' && client.game.view.turn === 0, {
      label: 'academy restart after round',
    });
    assert.equal(client.game.meta.academy.lesson.id, 'big_four_winds');
    assert.ok(client.game.room.seats.every((s) => s.score === 0));

    // 對局中也可按「重新開始」重新擺牌。
    client.send({ type: 'academy:restart' });
    await waitUntil(() => client.game?.view?.handNo === 3 && client.game?.view?.turn === 0 && client.game.view.phase === 'discard', {
      label: 'academy restart mid-round',
    });
    assert.equal(client.game.view.hand.length, 17);
    assert.equal(client.errors.length, 0);

    // ── 簡易模式：十三幺 ─────────────────────────────────────────
    client.handledVersion = client.gameVersion;
    client.send({ type: 'solo:start', mode: 'easy', lessonId: 'thirteen_orphans' });
    await waitUntil(() => client.game?.meta?.modeKind === 'easy' && client.game?.meta?.academy?.lesson?.id === 'thirteen_orphans' && client.game.view.turn === 0, {
      label: 'easy game start',
    });
    assert.equal(client.errors.length, 0);
    assert.equal(client.game.meta.academy.mode, 'easy');
    assert.equal(client.game.meta.academy.lesson.name, '十三幺');
    // 簡易模式不鎖牌：東風在十三幺目標內（需要 2 張），仍然可以打出。
    const easyHand = client.game.view.hand;
    assert.equal(easyHand.filter((id) => getTileType(id) === 27).length, 2);
    const easyEast = easyHand.find((id) => getTileType(id) === 27);
    const versionBefore = client.gameVersion;
    client.handledVersion = versionBefore;
    client.send({ type: 'game:action', action: { action: 'discard', tileId: easyEast } });
    await waitUntil(() => client.errors.length === 0 && client.gameVersion > versionBefore && client.game.view.turn === 0 && client.game.view.phase === 'discard', {
      label: 'easy mode accepts essential discard and returns to human turn',
    });
    assert.equal(client.errors.length, 0);
    const easyFinished = await playAcademy(getLesson('thirteen_orphans'));
    assert.equal(easyFinished.view.result.type, 'win');
    assert.equal(easyFinished.view.result.winner, 0);
    assert.equal(easyFinished.view.result.winType, 'zimo');
    assert.ok(easyFinished.view.result.breakdown.some((b) => b.name === '十三幺'));
    assert.ok(easyFinished.view.result.tai >= 35);
    const finalMe = await fetchMe();
    assert.equal(finalMe.stats.games, beforeMe.stats.games + 2);
    assert.equal(finalMe.stats.wins, beforeMe.stats.wins + 2);
    assert.ok(finalMe.stats.bestHand >= 49);
  } finally {
    client.close();
    await cleanup();
  }
});

test('Android Q雀連線房 API：CORS 預檢、免註冊雀士、四人各自計分房與 AI 補位', async () => {
  const { cleanup, baseUrl } = await startTestServer({ fast: true });
  let client;
  try {
    const preflight = await fetch(`${baseUrl}/api/guest`, {
      method: 'OPTIONS',
      headers: {
        Origin: 'null',
        'Access-Control-Request-Method': 'POST',
        'Access-Control-Request-Headers': 'content-type',
      },
    });
    assert.equal(preflight.status, 204);
    assert.equal(preflight.headers.get('access-control-allow-origin'), '*');
    assert.match(preflight.headers.get('access-control-allow-headers') || '', /Content-Type/i);
    assert.match(preflight.headers.get('access-control-allow-methods') || '', /POST/);

    const res = await fetch(`${baseUrl}/api/guest`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: 'null' },
      body: JSON.stringify({ nickname: 'Q雀', avatar: 'jade' }),
    });
    assert.equal(res.status, 201);
    assert.equal(res.headers.get('access-control-allow-origin'), '*');
    const guest = await res.json();
    assert.equal(guest.guest, true);
    assert.ok(guest.token);
    assert.equal(guest.user.nickname, 'Q雀');
    assert.match(guest.user.account, /^q_[0-9a-f]{12}$/);

    const bad = await fetch(`${baseUrl}/api/guest`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nickname: 'a' }),
    });
    assert.equal(bad.status, 400);
    assert.match((await bad.json()).error, /2–12/);

    client = await Client.connect(baseUrl, guest.token);
    client.send({ type: 'room:create', teamMode: false });
    await waitUntil(() => client.room?.code, { label: 'FFA room created' });
    assert.equal(client.room.teamMode, false);
    assert.equal(client.room.seats[0].name, 'Q雀');
    assert.equal(client.room.seats[0].isAI, false);

    for (let i = 0; i < 3; i++) client.send({ type: 'room:addBot' });
    await waitUntil(() => client.room.seats.filter((s) => s.occupied).length === 4, { label: '3 AI fill' });
    assert.equal(client.room.seats.filter((s) => s.isAI).length, 3);
    assert.equal(client.room.seats.filter((s) => s.occupied).length, 4);

    client.send({ type: 'room:start' });
    await waitUntil(() => client.game?.meta?.modeKind === 'online', { label: 'FFA game start' });
    assert.equal(client.game.meta.teamMode, false);
    assert.equal(client.game.view.teamMode, false);
    assert.equal(client.game.meta.academy, null);
    assert.equal(client.game.meta.code, client.room.code);
    assert.equal(client.game.view.hand.length, 17);
    assert.deepEqual(
      client.game.room.seats.filter((s) => s.occupied).map((s) => s.isAI),
      [false, true, true, true],
    );
  } finally {
    client?.close();
    await cleanup();
  }
});
