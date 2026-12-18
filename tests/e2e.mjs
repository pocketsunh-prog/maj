/**
 * 明星三缺一 · 瀏覽器端對端測試（Playwright）
 * 執行：npm run test:e2e
 * 使用獨立暫存資料庫與快速 AI；涵蓋註冊/登入、音響控制、規則、單人、大牌學堂、
 * 組隊練習、雙人線上房間、結算/再來一局/離開，以及手機版手牌快捷列。
 */
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { createGameServer } from '../server.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
].filter(Boolean);
const chromePath = CHROME_CANDIDATES.find((p) => fs.existsSync(p));
if (!chromePath) {
  console.error('找不到 Chrome／Edge，請設定環境變數 CHROME_PATH。');
  process.exit(2);
}

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'maj-e2e-'));
const app = createGameServer({ port: 0, host: '127.0.0.1', dbPath: path.join(tmpDir, 'db.json'), fast: true });
await new Promise((resolve) => app.httpServer.listen(0, '127.0.0.1', resolve));
const port = app.httpServer.address().port;
const baseUrl = `http://127.0.0.1:${port}`;
const launchArgs = [
  '--enable-unsafe-swiftshader',
  '--use-angle=swiftshader',
  '--disable-gpu-sandbox',
  '--autoplay-policy=no-user-gesture-required',
  '--mute-audio',
];
const browser = await chromium.launch({ headless: true, executablePath: chromePath, args: launchArgs });
const contexts = [];
const allErrors = [];

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

function attachErrorCollection(page, bucket) {
  page.on('pageerror', (err) => bucket.push(`pageerror: ${err.message}`));
  page.on('console', (msg) => {
    if (msg.type() !== 'error') return;
    const text = msg.text();
    if (/GPU stall|ReadPixels|WebGL-0x|Autoplay|AudioContext was not allowed|Failed to load resource.*(401|409)/i.test(text)) return;
    bucket.push(`console: ${text}`);
  });
}

async function newPage({ token = null, viewport = { width: 1280, height: 800 } } = {}) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1 });
  contexts.push(context);
  if (token) await context.addInitScript((t) => localStorage.setItem('maj_token', t), token);
  const page = await context.newPage();
  const errors = [];
  allErrors.push(errors);
  attachErrorCollection(page, errors);
  await page.goto(`${baseUrl}/?lite=1`, { waitUntil: 'domcontentloaded' });
  return { context, page, errors };
}

async function api(pathname, { method = 'GET', body, token } = {}) {
  const res = await fetch(baseUrl + pathname, {
    method,
    headers: {
      ...(body ? { 'Content-Type': 'application/json' } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  return { status: res.status, data };
}

const accounts = {};
async function registerAccount(key, nickname, avatar = 'jade') {
  const account = `e2e_${key}`;
  const password = 'play3d!';
  const out = await api('/api/register', { method: 'POST', body: { account, nickname, password, avatar } });
  assert.equal(out.status, 201, `register ${account}: ${JSON.stringify(out.data)}`);
  accounts[key] = { account, nickname, password, avatar, token: out.data.token, user: out.data.user };
  return accounts[key];
}

async function loginToken(account, password) {
  const out = await api('/api/login', { method: 'POST', body: { account, password } });
  assert.equal(out.status, 200, `login ${account}`);
  return out.data.token;
}

async function waitFn(page, fn, arg, label, timeout = 12000) {
  try {
    await page.waitForFunction(fn, arg, { timeout, polling: 30 });
  } catch {
    throw new Error(`等待逾時：${label}`);
  }
}

async function clickAction(page, action, extra = '') {
  const sel = `[data-action="${action}"]${extra}`;
  await page.evaluate((s) => {
    const el = document.querySelector(s);
    if (!el) throw new Error('找不到元素 ' + s);
    el.click();
  }, sel);
}

async function startSolo(page, mode = 'solo') {
  await page.waitForSelector('.lobby-shell', { timeout: 15000 });
  await waitFn(page, () => !!window.__maj?.app?.user, null, 'app ready');
  await clickAction(page, mode === 'team_practice' ? 'start-practice' : 'start-solo');
  await page.waitForSelector('#game-shell', { timeout: 10000 });
  await waitFn(page, () => window.__maj.app.game && window.__maj.app.game.view, null, 'game view');
}

async function actIfNeeded(page) {
  return page.evaluate(() => {
    const M = window.__maj;
    const g = M?.app?.game;
    if (!g) return { acted: false, phase: null };
    const v = g.view;
    if (v.phase === 'over') return { acted: false, phase: 'over' };
    if (M.app.actionLock) return { acted: false, phase: v.phase };
    if (v.phase === 'claiming' && v.claimOptions) {
      const b = [...document.querySelectorAll('#action-bar .act-btn')].find((x) =>
        ['hu', 'gang', 'peng', 'chow'].includes(x.dataset.claim),
      );
      if (b) {
        b.click();
        return { acted: true, kind: b.dataset.claim, phase: v.phase };
      }
      const pass = document.querySelector('#action-bar [data-claim="pass"]');
      if (pass) {
        pass.click();
        return { acted: true, kind: 'pass', phase: v.phase };
      }
      return { acted: false, phase: v.phase };
    }
    if (v.phase === 'discard' && v.turn === g.meta.youSeat) {
      const hu = document.querySelector('#action-bar [data-action="self-action"][data-kind="hu"]');
      if (hu) {
        hu.click();
        return { acted: true, kind: 'hu', phase: v.phase };
      }
      const gang = document.querySelector('#action-bar [data-action="self-action"]');
      if (gang) {
        gang.click();
        return { acted: true, kind: 'gang', phase: v.phase };
      }
      if (M.app.selectedTileId == null) {
        M.debug.selectOrDiscard(v.hand[Math.floor(Math.random() * v.hand.length)]);
        return { acted: true, kind: 'select', phase: v.phase };
      }
      const discard = document.querySelector('#action-bar [data-action="discard-selected"]');
      if (discard) {
        discard.click();
        return { acted: true, kind: 'discard', phase: v.phase };
      }
    }
    return { acted: false, phase: v.phase };
  });
}

async function playToOver(pages, timeout = 30000) {
  const started = Date.now();
  let actions = 0;
  while (Date.now() - started < timeout) {
    const statuses = [];
    for (const page of pages) {
      if (page.isClosed()) continue;
      statuses.push(await actIfNeeded(page));
      actions++;
    }
    const allOver = await Promise.all(
      pages.map((page) => page.evaluate(() => window.__maj?.app?.game?.view?.phase === 'over')),
    );
    if (allOver.every(Boolean)) {
      await Promise.all(
        pages.map((page) =>
          waitFn(
            page,
            () => {
              const o = document.querySelector('.result-overlay');
              return !!o && getComputedStyle(o).opacity === '1';
            },
            null,
            '結算畫面',
            8000,
          ),
        ),
      );
      return actions;
    }
    await delay(25);
  }
  const states = await Promise.all(
    pages.map((page) =>
      page.evaluate(() => {
        const g = window.__maj?.app?.game;
        return g ? { phase: g.view.phase, turn: g.view.turn, me: g.meta.youSeat, wall: g.view.wallCount, hand: g.view.hand?.length } : null;
      }),
    ),
  );
  throw new Error(`自動對局逾時：${JSON.stringify(states)}`);
}

const results = [];
async function runTest(name, fn) {
  const started = Date.now();
  const contextStart = contexts.length;
  try {
    await fn();
    results.push({ name, ok: true, ms: Date.now() - started });
    console.log(`  ✓ ${name} (${Date.now() - started} ms)`);
  } catch (err) {
    results.push({ name, ok: false, ms: Date.now() - started, error: err });
    console.error(`  ✗ ${name}\n    ${err?.stack || err}`);
  } finally {
    // 關閉此測試建立的瀏覽器 context，避免背景 WebGL 動畫拖慢後續測試。
    for (const ctx of contexts.splice(contextStart)) {
      await ctx.close().catch(() => {});
    }
  }
}

console.log(`\n明星三缺一 E2E · ${baseUrl}\n`);

// ------------------------------------------------------------------
// 1. 註冊 / 登入 / 音響 / 規則 / 登出
// ------------------------------------------------------------------
await runTest('註冊、登入、音響控制、規則彈窗與登出', async () => {
  const { page, errors } = await newPage();
  await page.waitForSelector('#auth-form', { timeout: 15000 });
  assert.equal(await page.title(), '明星三缺一 · 3D 麻雀');
  assert.equal(await page.locator('body').getAttribute('data-screen'), 'auth');

  // 空白送出 → 前端驗證
  await page.evaluate(() => document.querySelector('#auth-submit').click());
  await waitFn(page, () => document.querySelector('#auth-error')?.textContent.includes('請先輸入帳號'), null, 'account validation');
  assert.equal(await page.locator('#auth-error').evaluate((el) => el.classList.contains('is-visible')), true);

  // 登入失敗
  await page.evaluate(() => document.querySelector('[data-action="auth-tab"][data-mode="login"]').click());
  await waitFn(page, () => document.activeElement?.id === 'auth-password', null, 'login tab auto focus');
  await page.fill('#auth-account', 'nobody_here');
  await page.fill('#auth-password', 'wrongpass');
  await page.evaluate(() => document.querySelector('#auth-submit').click());
  await waitFn(page, () => document.querySelector('#auth-error')?.textContent.includes('帳號或密碼不正確'), null, 'bad login error');

  // 註冊
  await page.evaluate(() => document.querySelector('[data-action="auth-tab"][data-mode="register"]').click());
  await waitFn(page, () => document.activeElement?.id === 'auth-account', null, 'register tab auto focus');
  await page.fill('#auth-account', 'e2e_mavis');
  await page.fill('#auth-nickname', '雀壇小將');
  await page.fill('#auth-password', 'play3d!');
  await page.fill('#auth-password2', 'play3d!');
  await page.evaluate(() => document.querySelector('[data-action="pick-avatar"][data-avatar="ocean"]').click());
  assert.equal(await page.locator('#auth-password').inputValue(), 'play3d!', '選擇頭像不應清空密碼欄');
  await page.click('#auth-submit');
  await page.waitForSelector('.lobby-shell', { timeout: 20000 });
  await page.waitForTimeout(400);
  await waitFn(page, () => !!window.__maj.app.user, null, 'user after register');
  accounts.mavis = { account: 'e2e_mavis', password: 'play3d!', nickname: '雀壇小將' };
  assert.equal(await page.evaluate(() => window.__maj.app.user.nickname), '雀壇小將');
  assert.equal(await page.evaluate(() => window.__maj.app.user.avatar), 'ocean');
  assert.equal(await page.locator('.coin-chip').innerText(), '10,000');
  assert.ok((await page.locator('.mode-card').count()) === 3, '應有三張玩法卡');
  assert.ok((await page.locator('.lobby-shell').innerText()).includes('註冊新牌友') === false);

  // 音訊：首次手勢解鎖後 BGM 排程器應持續前進
  await waitFn(page, () => window.__maj.audio.ctx?.state === 'running', null, 'audio running');
  const a1 = await page.evaluate(() => ({ step: window.__maj.audio.currentStep, timer: !!window.__maj.audio.timer, ...window.__maj.audio.getState() }));
  assert.equal(a1.timer, true);
  assert.equal(a1.musicOn, true);
  assert.equal(a1.trackId, 'shanghai');
  await page.waitForTimeout(900);
  const a2 = await page.evaluate(() => ({ step: window.__maj.audio.currentStep, now: window.__maj.audio.ctx.currentTime, next: window.__maj.audio.nextTime }));
  assert.ok(a2.step !== a1.step, 'BGM 排程器應持續前進');
  assert.ok(a2.next > a2.now, '排程時間應保持在目前時間之前方');

  // 音響控制台
  await page.click('#audio-panel-toggle');
  await waitFn(page, () => document.querySelector('#audio-popover')?.classList.contains('is-open'), null, 'audio popover open');
  await page.click('[data-action="set-track"][data-track="moon"]');
  await waitFn(page, () => window.__maj.audio.trackId === 'moon', null, 'track switched to moon');
  await page.waitForTimeout(300);
  assert.equal(await page.locator('.audio-popover__now b').innerText(), '月下玉盤');
  assert.equal(await page.locator('[data-bind="audio-track"]').innerText(), '月下玉盤');
  assert.ok((await page.locator('#audio-popover.is-open').count()) === 1, '切換曲目後控制台應保持開啟');
  // 音量滑桿
  await page.evaluate(() => {
    const el = document.querySelector('#music-volume');
    el.value = '30';
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  });
  await page.waitForTimeout(150);
  assert.ok(Math.abs((await page.evaluate(() => window.__maj.audio.musicVolume)) - 0.3) < 0.01);
  assert.equal(await page.locator('.volume-row output').first().innerText(), '30');
  // 音效開關
  await page.click('#sfx-toggle');
  await waitFn(page, () => window.__maj.audio.sfxOn === false, null, 'sfx off');
  await page.click('#sfx-toggle');
  await waitFn(page, () => window.__maj.audio.sfxOn === true, null, 'sfx on');
  // 背景音樂開關（第一次點擊不應被 pointerdown 的解鎖更新吃掉）
  await page.click('#bgm-toggle');
  await waitFn(page, () => window.__maj.audio.musicOn === false, null, 'music off');
  assert.equal(await page.evaluate(() => !!window.__maj.audio.timer), false);
  await page.click('#bgm-toggle');
  await waitFn(page, () => window.__maj.audio.musicOn === true && !!window.__maj.audio.timer, null, 'music on');
  await page.waitForTimeout(500);
  assert.ok((await page.evaluate(() => window.__maj.audio.currentStep)) > 0, '重新開啟音樂後應恢復排程');
  await page.click('#audio-panel-toggle');
  await waitFn(page, () => !document.querySelector('#audio-popover')?.classList.contains('is-open'), null, 'audio popover closed');

  // 規則彈窗
  await clickAction(page, 'open-rules', '');
  await page.waitForSelector('.rules-card');
  const rulesText = await page.locator('.rules-card').innerText();
  assert.ok(rulesText.includes('台數表'));
  assert.ok(rulesText.includes('吃、碰、槓'));
  assert.ok(rulesText.includes('2v2 組隊'));
  await page.keyboard.press('Escape');
  await waitFn(page, () => !document.querySelector('.modal-card'), null, 'rules closed by Esc');

  // 登出 → 回到登入頁，再登入
  await page.click('.logout-btn');
  await page.waitForSelector('.landing', { timeout: 8000 });
  await waitFn(page, () => window.__maj.app.user === null, null, 'logged out');
  assert.equal(await page.evaluate(() => localStorage.getItem('maj_token')), null);
  assert.equal(await page.evaluate(() => window.__maj.app.authMode), 'login');
  await page.fill('#auth-account', 'e2e_mavis');
  await page.fill('#auth-password', 'play3d!');
  await page.click('#auth-submit');
  await page.waitForSelector('.lobby-shell', { timeout: 10000 });
  await waitFn(page, () => window.__maj.app.user?.account === 'e2e_mavis', null, 'login again');
  assert.match(await page.locator('.lobby-welcome').innerText(), /雀壇小將/);

  // 登入後拿到一個重複登入 token 供後續測試使用
  accounts.mavis.token = await loginToken('e2e_mavis', 'play3d!');
  await delay(150);
  assert.deepEqual(errors, [], `瀏覽器錯誤：${errors.join(' | ')}`);
});

// ------------------------------------------------------------------
// 2. 單人牌局：真實畫布點擊、提示、完整一局、結算、再來一局、離開確認
// ------------------------------------------------------------------
await runTest('單人牌局：畫布點牌、提示、完整一局、結算、再來一局與離開確認', async () => {
  const { page, errors } = await newPage({ token: accounts.mavis.token });
  await page.waitForSelector('.lobby-shell', { timeout: 15000 });
  await startSolo(page, 'solo');
  await waitFn(page, () => window.__maj.app.game.view.phase === 'discard' && window.__maj.app.game.view.turn === 0, null, 'dealer turn');
  const initial = await page.evaluate(() => {
    const g = window.__maj.app.game;
    return { hand: g.view.hand.length, wall: g.view.wallCount, tiles: window.__maj.scene.handTileObjects.length, seat: g.meta.youSeat, team: g.view.teamMode };
  });
  assert.equal(initial.hand, 17);
  assert.equal(initial.wall, 71);
  assert.equal(initial.tiles, 17);
  assert.equal(initial.seat, 0);
  assert.equal(initial.team, false);
  assert.match(await page.locator('#game-mode-chip').innerText(), /單人牌局/);

  // 真實滑鼠點擊 3D 手牌
  const clickInfo = await page.evaluate(() => {
    const v = window.__maj.app.game.view;
    const id = v.hand[5];
    return { id, pos: window.__maj.scene.projectTile(id), seq: v.event.seq };
  });
  assert.ok(clickInfo.pos && clickInfo.pos.visible);
  await page.mouse.click(clickInfo.pos.x, clickInfo.pos.y);
  await waitFn(page, (id) => window.__maj.app.selectedTileId === id, clickInfo.id, '3D tile selected');
  const barText = await page.locator('#action-bar').innerText();
  assert.ok(barText.includes('已選'), '選牌後應提示已選牌');
  assert.ok(barText.includes('打出'), '選牌後應出現打出按鈕');
  assert.equal(await page.locator('#action-bar [data-action="discard-selected"]').count(), 1);

  // Enter 打出
  await page.keyboard.press('Enter');
  await waitFn(
    page,
    (seq) => window.__maj.app.game.view.event?.seq > seq && window.__maj.app.selectedTileId === null,
    clickInfo.seq,
    'discard after Enter',
  );

  // 等到再度需要自己行動，測試提示按鈕
  await waitFn(
    page,
    () => {
      const g = window.__maj.app.game;
      return g.view.phase === 'over' || g.view.claimOptions || (g.view.phase === 'discard' && g.view.turn === g.meta.youSeat) || (g.view.phase === 'claiming' && g.view.claimWaiting);
    },
    null,
    'next human decision',
    12000,
  );
  const readyForHint = await page.evaluate(() => {
    const g = window.__maj.app.game;
    return g.view.phase === 'discard' && g.view.turn === g.meta.youSeat;
  });
  if (readyForHint) {
    await page.evaluate(() => document.querySelector('#action-bar [data-action="hint-discard"]').click());
    await waitFn(page, () => window.__maj.app.selectedTileId != null, null, 'hint chooses a tile');
    assert.ok((await page.locator('#action-bar').innerText()).includes('已選'));
  }

  const actions = await playToOver([page], 30000);
  assert.ok(actions > 0);
  const resultBefore = await page.evaluate(() => {
    const g = window.__maj.app.game;
    const r = g.view.result;
    return {
      handNo: g.view.handNo,
      type: r.type,
      winner: r.winner,
      tai: r.tai,
      myDelta: r.deltas[g.meta.youSeat],
      scores: [...g.view.scores],
      resultSig: window.__maj.app.resultSig,
    };
  });
  assert.ok(['win', 'draw'].includes(resultBefore.type));
  const overlayText = await page.locator('.result-overlay').innerText();
  assert.ok(overlayText.includes('本局台數') || overlayText.includes('本局結果'));
  assert.ok((await page.locator('.result-overlay').count()) === 1);
  assert.ok(await page.locator('.result-actions .btn').count() >= 2);

  // 先看看牌桌 → 隱藏結算，再開啟
  await clickAction(page, 'hide-result', '.result-look-table');
  await waitFn(page, () => !document.querySelector('.result-overlay') && !!document.querySelector('#reopen-result:not(.hidden)'), null, 'hide result');
  await clickAction(page, 'show-result');
  await waitFn(page, () => !!document.querySelector('.result-overlay'), null, 'show result again');

  // 再來一局
  await page.evaluate(() => document.querySelector('.result-overlay [data-action="next-hand"]').click());
  await waitFn(
    page,
    (handNo) => {
      const g = window.__maj.app?.game;
      return g && g.view.handNo === handNo + 1 && g.view.phase !== 'over';
    },
    resultBefore.handNo,
    'next hand started',
  );
  await page.waitForTimeout(200);
  const secondHand = await page.evaluate(() => {
    const g = window.__maj.app.game;
    return {
      handNo: g.view.handNo,
      scores: [...g.view.scores],
      handLen: g.view.hand.length,
      overlay: !!document.querySelector('.result-overlay'),
      selected: window.__maj.app.selectedTileId,
      phase: g.view.phase,
      turn: g.view.turn,
      dealer: g.view.dealer,
    };
  });
  assert.equal(secondHand.handNo, resultBefore.handNo + 1);
  assert.deepEqual(secondHand.scores, resultBefore.scores, '新一局應保留累積分數');
  assert.equal(secondHand.overlay, false);
  assert.equal(secondHand.selected, null);
  assert.ok([16, 17].includes(secondHand.handLen));

  // 離開牌桌需二次確認
  await page.evaluate(() => document.querySelector('.top-text-btn--danger').click());
  await page.waitForSelector('.confirm-card');
  assert.ok((await page.locator('.confirm-card').innerText()).includes('確定要離開牌桌？'));
  await page.evaluate(() => document.querySelector('.confirm-card [data-action="close-modal"]').click());
  await waitFn(page, () => !document.querySelector('.confirm-card'), null, 'leave confirm cancelled');
  assert.equal(await page.evaluate(() => window.__maj.app.screen), 'game');
  await page.evaluate(() => document.querySelector('.top-text-btn--danger').click());
  await page.waitForSelector('.confirm-card');
  await page.evaluate(() => document.querySelector('.confirm-card [data-action="confirm-leave"]').click());
  await page.waitForSelector('.lobby-shell', { timeout: 10000 });
  await page.waitForTimeout(500);

  const me = await api('/api/me', { token: accounts.mavis.token });
  assert.equal(me.data.user.stats.games, 1);
  assert.equal(me.data.user.coins, 10000 + resultBefore.myDelta);
  assert.ok(me.data.user.coins >= 0);
  await waitFn(page, () => window.__maj.app.user?.stats?.games === 1, null, 'lobby refreshed stats');
  assert.equal((await page.locator('.stats-grid b').first().innerText()).trim(), '1');
  assert.deepEqual(errors, [], `瀏覽器錯誤：${errors.join(' | ')}`);
});

// ------------------------------------------------------------------
// 3. 組隊練習：2v2 隊伍、團隊結算
// ------------------------------------------------------------------
await runTest('組隊練習：與曼妮同隊 2v2、完整一局、團隊結算', async () => {
  const { page, errors } = await newPage({ token: accounts.mavis.token });
  await page.waitForSelector('.lobby-shell', { timeout: 15000 });
  await startSolo(page, 'team_practice');
  await waitFn(page, () => window.__maj.app.game.view.phase === 'discard' && window.__maj.app.game.view.turn === 0, null, 'practice dealer');
  const info = await page.evaluate(() => {
    const g = window.__maj.app.game;
    return { kind: g.meta.modeKind, team: g.view.teamMode, seats: g.room.seats.map((s) => s.occupied ? s.name : null) };
  });
  assert.equal(info.kind, 'team_practice');
  assert.equal(info.team, true);
  assert.equal(info.seats[0], '雀壇小將');
  assert.equal(info.seats[2], '曼妮');
  assert.equal(info.seats[1], '大寶');
  assert.equal(info.seats[3], '紅紅');
  assert.match(await page.locator('#hud-me').innerText(), /青龍隊/);
  assert.ok((await page.locator('#hud-top .team-tag').count()) === 1, '組隊時對手應顯示隊伍標籤');
  assert.match(await page.locator('#game-mode-chip').innerText(), /組隊練習/);

  await waitFn(page, () => window.__maj.app.game.view.deadline === 0 || window.__maj.app.game.view.phase !== 'discard', null, 'solo practice has no deadline');
  await playToOver([page], 30000);
  const summary = await page.evaluate(() => {
    const g = window.__maj.app.game;
    return { result: g.view.result, text: document.querySelector('.result-overlay').innerText };
  });
  assert.equal(await page.locator('.result-overlay .team-total').count(), 2);
  const text = summary.text;
  assert.ok(text.includes('青龍隊') && text.includes('朱雀隊'));
  if (summary.result.type === 'win') {
    const t0 = summary.result.deltas[0] + summary.result.deltas[2];
    const t1 = summary.result.deltas[1] + summary.result.deltas[3];
    assert.equal(t0 + t1, 0);
    expectPositiveTeam: {
      assert.ok(t0 > 0 || t1 > 0);
    }
    assert.ok(text.includes('勝出'));
  }

  await page.evaluate(() => document.querySelector('.result-overlay [data-action="result-leave"]').click());
  await page.waitForSelector('.lobby-shell', { timeout: 10000 });
  await page.waitForTimeout(350);
  assert.deepEqual(errors, [], `瀏覽器錯誤：${errors.join(' | ')}`);
});

// ------------------------------------------------------------------
// 4. 好友 2v2 線上房間：兩台瀏覽器、入座、補位、對局、結算、解散
// ------------------------------------------------------------------
await runTest('好友 2v2 房間：建置、入座、補位、雙人同步對局、結算與解散', async () => {
  await registerAccount('host', '房主阿明', 'crimson');
  await registerAccount('friend', '好友小美', 'gold');
  const A = await newPage({ token: accounts.host.token });
  const B = await newPage({ token: accounts.friend.token });
  await Promise.all([A.page.waitForSelector('.lobby-shell', { timeout: 15000 }), B.page.waitForSelector('.lobby-shell', { timeout: 15000 })]);
  await A.page.waitForTimeout(350);
  await waitFn(A.page, () => !!window.__maj?.app?.user, null, 'A ready');
  await waitFn(B.page, () => !!window.__maj?.app?.user, null, 'B ready');

  await A.page.evaluate(() => document.querySelector('[data-action="create-room"]').click());
  await A.page.waitForSelector('.room-shell', { timeout: 8000 });
  const code = await A.page.evaluate(() => window.__maj.app.room.code);
  assert.match(code, /^[A-Z0-9]{4}$/);
  assert.equal(await A.page.locator('.room-code-box__code strong').innerText(), code);

  // 無效代碼
  await B.page.fill('#join-code', 'ZZZZ');
  await B.page.evaluate(() => document.querySelector('#join-form').requestSubmit());
  await waitFn(B.page, () => document.querySelector('#join-error')?.textContent.includes('找不到'), null, 'invalid code');
  assert.equal(await A.page.evaluate(() => window.__maj.app.room.seats.filter((s) => s.occupied).length), 1);

  // 好友加入並換到 2 號席（與房主同隊）
  await B.page.fill('#join-code', code);
  await B.page.evaluate(() => document.querySelector('#join-form').requestSubmit());
  await B.page.waitForSelector('.room-shell', { timeout: 8000 });
  await waitFn(B.page, () => window.__maj.app.you?.seat === 1, null, 'B at seat 1');
  await B.page.evaluate(() => document.querySelector('[data-action="take-seat"][data-seat="2"]').click());
  await waitFn(B.page, () => window.__maj.app.you?.seat === 2, null, 'B moved to seat 2');
  await waitFn(A.page, () => window.__maj.app.room.seats[2]?.occupied && window.__maj.app.room.seats[2].name === '好友小美', null, 'A sees B at seat 2');
  assert.equal(await A.page.evaluate(() => window.__maj.app.room.seats[0].isHost), true);
  assert.equal(await B.page.locator('.room-actionbar [data-action="start-room"]').count(), 0, '非房主不應有開始按鈕');

  // 房主補兩位機器人；先移除再加回
  await A.page.evaluate(() => document.querySelector('[data-action="add-bot"]').click());
  await waitFn(A.page, () => window.__maj.app.room.seats.filter((s) => s.occupied).length === 3, null, 'first bot');
  await A.page.evaluate(() => document.querySelector('[data-action="remove-bot"]').click());
  await waitFn(A.page, () => window.__maj.app.room.seats.filter((s) => s.occupied).length === 2, null, 'bot removed');
  await A.page.evaluate(() => document.querySelector('[data-action="add-bot"]').click());
  await waitFn(A.page, () => window.__maj.app.room.seats.filter((s) => s.occupied).length === 3, null, 'bot re-added 1');
  await A.page.evaluate(() => document.querySelector('[data-action="add-bot"]').click());
  await waitFn(A.page, () => window.__maj.app.room.seats.filter((s) => s.occupied).length === 4, null, 'four seats');
  assert.equal(await A.page.locator('[data-action="start-room"]').isEnabled(), true);
  assert.equal(await B.page.locator('[data-action="start-room"]').count(), 0);

  await A.page.evaluate(() => document.querySelector('[data-action="start-room"]').click());
  await Promise.all([A.page.waitForSelector('#game-shell', { timeout: 8000 }), B.page.waitForSelector('#game-shell', { timeout: 8000 })]);
  await Promise.all([
    waitFn(A.page, () => window.__maj.app.game?.meta.modeKind === 'online', null, 'A online game'),
    waitFn(B.page, () => window.__maj.app.game?.meta.modeKind === 'online', null, 'B online game'),
  ]);
  const metaA = await A.page.evaluate(() => ({ seat: window.__maj.app.game.meta.youSeat, host: window.__maj.app.game.meta.isHost, hand: window.__maj.app.game.view.hand, code: window.__maj.app.game.meta.code }));
  const metaB = await B.page.evaluate(() => ({ seat: window.__maj.app.game.meta.youSeat, host: window.__maj.app.game.meta.isHost, hand: window.__maj.app.game.view.hand, code: window.__maj.app.game.meta.code }));
  assert.equal(metaA.seat, 0);
  assert.equal(metaB.seat, 2);
  assert.equal(metaA.host, true);
  assert.equal(metaB.host, false);
  assert.equal(metaA.code, code);
  assert.notDeepEqual(metaA.hand, metaB.hand, '兩位玩家應只看見自己的手牌');
  assert.equal(JSON.stringify(metaA).includes('"wall"'), false);
  assert.match(await A.page.locator('#game-mode-chip').innerText(), new RegExp(code));
  assert.match(await B.page.locator('#hud-me').innerText(), /青龍隊/);

  await playToOver([A.page, B.page], 35000);
  const resA = await A.page.evaluate(() => {
    const g = window.__maj.app.game;
    return { r: g.view.result, title: document.querySelector('#result-title').innerText, teamTotals: [...document.querySelectorAll('.result-overlay .team-total')].map((e) => e.innerText) };
  });
  const resB = await B.page.evaluate(() => {
    const g = window.__maj.app.game;
    return { r: g.view.result, title: document.querySelector('#result-title').innerText, seats: g.room.seats.map((s) => s.occupied ? s.name : null) };
  });
  assert.equal(resA.r.winner, resB.r.winner);
  assert.equal(resA.r.tai, resB.r.tai);
  assert.equal(resA.r.type, resB.r.type);
  assert.equal(resA.title, resB.title);
  assert.equal(resA.teamTotals.length, 2);
  assert.ok(resA.teamTotals.join(' ').includes('青龍隊') && resA.teamTotals.join(' ').includes('朱雀隊'));

  // 房主結束牌房 → 雙方回到大廳
  await A.page.evaluate(() => document.querySelector('.result-overlay [data-action="result-close"]').click());
  await Promise.all([A.page.waitForSelector('.lobby-shell', { timeout: 10000 }), B.page.waitForSelector('.lobby-shell', { timeout: 10000 })]);
  await A.page.waitForTimeout(500);
  await B.page.waitForTimeout(500);

  // 結算已寫入：金幣依座位增減、完成局數 +1
  const meA = (await api('/api/me', { token: accounts.host.token })).data.user;
  const meB = (await api('/api/me', { token: accounts.friend.token })).data.user;
  assert.equal(meA.stats.games, 1);
  assert.equal(meB.stats.games, 1);
  assert.equal(meA.coins, 10000 + resA.r.deltas[0]);
  assert.equal(meB.coins, 10000 + resA.r.deltas[2]);
  if (resA.r.type === 'win') {
    const team0Won = resA.r.winner % 2 === 0;
    assert.equal(meA.stats.wins >= 1, team0Won);
    assert.equal(meB.stats.wins >= 1, team0Won);
  }
  assert.deepEqual([...A.errors, ...B.errors], [], `瀏覽器錯誤：${[...A.errors, ...B.errors].join(' | ')}`);
});

// ------------------------------------------------------------------
// 5. 手機版快速驗證：不橫向溢出、手牌快捷列可選牌與出牌
// ------------------------------------------------------------------
await runTest('手機版（390×844）：手牌快捷列、選牌、出牌與版面不溢出', async () => {
  const { page, errors } = await newPage({ token: accounts.host.token, viewport: { width: 390, height: 844 } });
  await page.waitForSelector('.lobby-shell', { timeout: 15000 });
  await waitFn(page, () => document.documentElement.scrollWidth <= window.innerWidth + 1, null, 'lobby no horizontal overflow');
  assert.ok((await page.locator('.mode-grid').evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(' ').length)) === 1, '手機版玩法卡應為單欄');
  await page.evaluate(() => document.querySelector('[data-action="start-solo"]').click());
  await page.waitForSelector('#game-shell', { timeout: 10000 });
  await page.waitForSelector('#mobile-hand .mobile-tile');
  await waitFn(page, () => window.__maj.app.game?.view?.turn === 0 && window.__maj.app.game.view.phase === 'discard', null, 'mobile my turn');
  const count = await page.locator('#mobile-hand .mobile-tile').count();
  assert.equal(count, 17);
  assert.equal(await page.locator('#mobile-hand').evaluate((el) => getComputedStyle(el).display), 'flex');
  const box = await page.locator('#mobile-hand').boundingBox();
  assert.ok(box && box.width > 300 && box.height >= 60, '快捷列應有可點擊尺寸');
  const tops = await page.locator('#mobile-hand .mobile-tile').evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().top)));
  assert.ok(new Set(tops).size >= 2, '17 張手牌應自動換行，不藏在橫向捲軸中');
  await page.locator('#mobile-hand .mobile-tile').nth(4).click();
  await waitFn(page, () => window.__maj.app.selectedTileId != null, null, 'mobile tile selected');
  assert.equal(await page.locator('#mobile-hand .mobile-tile.is-selected').count(), 1);
  assert.match(await page.locator('#action-bar').innerText(), /打出/);
  await page.locator('#action-bar [data-action="discard-selected"]').click();
  const beforeSeq = await page.evaluate(() => window.__maj.app.game.view.event?.seq || 0);
  await waitFn(page, (seq) => window.__maj.app.selectedTileId === null && (window.__maj.app.game.view.event?.seq || 0) > seq, beforeSeq, 'mobile discard');
  await waitFn(page, () => document.documentElement.scrollWidth <= window.innerWidth + 1, null, 'game no horizontal overflow');
  // 側邊玩家面板不應與頂部玩家面板重疊
  const overlap = await page.evaluate(() => {
    const a = document.getElementById('hud-top').getBoundingClientRect();
    const b = document.getElementById('hud-left').getBoundingClientRect();
    const c = document.getElementById('hud-right').getBoundingClientRect();
    const hit = (r1, r2) => r1.left < r2.right && r1.right > r2.left && r1.top < r2.bottom && r1.bottom > r2.top;
    return { topLeft: hit(a, b), topRight: hit(a, c), handBar: document.getElementById('mobile-hand').getBoundingClientRect().top };
  });
  assert.equal(overlap.topLeft, false, '手機版頂部與左側玩家面板不應重疊');
  assert.equal(overlap.topRight, false, '手機版頂部與右側玩家面板不應重疊');
  assert.ok(overlap.handBar > 500, '手牌快捷列應位於下方');
  assert.deepEqual(errors, [], `瀏覽器錯誤：${errors.join(' | ')}`);
});

// ------------------------------------------------------------------
// 6. 大牌學堂：學習模式做大四喜、簡易模式做十三幺
// ------------------------------------------------------------------
await runTest('大牌學堂：學習模式做大四喜、簡易模式做十三幺（教練提示、必要牌保護、結算）', async () => {
  const learner = await registerAccount('academy', '大牌學徒', 'plum');
  const { page, errors } = await newPage({ token: learner.token, viewport: { width: 1280, height: 800 } });
  await page.waitForSelector('.lobby-shell', { timeout: 15000 });
  await waitFn(page, () => !!window.__maj?.app?.user, null, 'academy learner ready');
  assert.equal(await page.locator('.academy-banner').count(), 1);
  assert.match(await page.locator('.academy-banner').innerText(), /大牌學堂/);
  assert.equal(await page.locator('[data-action="open-academy"]').count(), 2);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), '大廳不可橫向溢出');

  const waitResult = async () => {
    await waitFn(page, () => window.__maj.app.game?.view?.phase === 'over', null, '大牌學堂對局結束', 26000);
    await waitFn(page, () => {
      const o = document.querySelector('.result-overlay');
      return !!o && getComputedStyle(o).opacity === '1';
    }, null, '大牌學堂結算畫面', 8000);
  };
  // 只用「教練提示」與「打出」按鈕完成：學習模式要能保護必要牌，簡易模式要允許自由出牌。
  const playAcademyWithUI = async (timeout = 26000) => {
    const started = Date.now();
    while (Date.now() - started < timeout) {
      const done = await page.evaluate(() => window.__maj.app.game?.view?.phase === 'over');
      if (done) {
        await waitResult();
        return;
      }
      const st = await page.evaluate(() => {
        const M = window.__maj;
        const g = M.app.game;
        if (!g) return null;
        const v = g.view;
        return {
          phase: v.phase,
          turn: v.turn,
          me: g.meta.youSeat,
          canHu: !!v.selfActions?.canHu,
          lock: M.app.actionLock,
          sel: M.app.selectedTileId,
        };
      });
      if (st && st.phase === 'discard' && st.turn === st.me && !st.lock) {
        await page.evaluate((s) => {
          if (s.canHu) document.querySelector('#action-bar [data-action="self-action"][data-kind="hu"]')?.click();
          else if (s.sel == null) document.querySelector('#action-bar [data-action="hint-discard"]')?.click();
          else document.querySelector('#action-bar [data-action="discard-selected"]')?.click();
        }, st);
      }
      await page.waitForTimeout(22);
    }
    throw new Error('大牌學堂 UI 自動對局逾時');
  };

  // ── 學習模式：大四喜 ───────────────────────────────────────────
  await page.evaluate(() => document.querySelector('[data-action="open-academy"][data-mode="learn"]').click());
  await page.waitForSelector('.academy-picker', { timeout: 5000 });
  assert.equal(await page.locator('.lesson-card').count(), 6);
  const pickerText = await page.locator('.academy-picker').innerText();
  assert.ok(pickerText.includes('十三幺') && pickerText.includes('大四喜') && pickerText.includes('大三元'));
  assert.equal(await page.locator('.academy-mode-switch button.is-active').getAttribute('data-mode'), 'learn');
  await page.evaluate(() => document.querySelector('.lesson-card [data-action="start-academy"][data-lesson="big_four_winds"]').click());
  await page.waitForSelector('#game-shell', { timeout: 10000 });
  await waitFn(page, () => window.__maj.app.game?.meta?.modeKind === 'learn' && window.__maj.app.game?.meta?.academy?.lesson?.id === 'big_four_winds', null, 'learn big four game');
  await waitFn(page, () => window.__maj.app.game?.view?.turn === 0 && window.__maj.app.game.view.phase === 'discard', null, 'learn first turn');
  assert.equal(await page.locator('.academy-picker').count(), 0, '開始課程後應關閉選課彈窗');
  assert.match(await page.locator('#game-mode-chip').innerText(), /大牌學堂/);
  assert.match(await page.locator('#game-mode-chip').innerText(), /大四喜/);
  assert.equal(await page.locator('#academy-goal').isVisible(), true);
  assert.match(await page.locator('#academy-goal').innerText(), /學習模式/);
  assert.match(await page.locator('#academy-goal').innerText(), /大四喜/);
  assert.equal(await page.locator('#academy-top-btn').isVisible(), true);
  assert.equal(await page.evaluate(() => document.body.classList.contains('has-academy')), true);
  const learnInfo = await page.evaluate(() => {
    const g = window.__maj.app.game;
    return {
      hand: g.view.hand,
      handValue: g.view.handValue,
      canHu: !!g.view.selfActions?.canHu,
      angang: g.view.selfActions?.angang?.length || 0,
      addGang: g.view.selfActions?.addGang?.length || 0,
      targetCounts: g.meta.academy.lesson.targetCounts,
    };
  });
  assert.equal(learnInfo.hand.length, 17);
  assert.equal(learnInfo.canHu, false);
  assert.equal(learnInfo.angang, 0);
  assert.equal(learnInfo.addGang, 0);
  const eastId = learnInfo.hand.find((id) => Math.floor(id / 4) === 27);
  // 學習模式點選必要牌：被教練擋下，不選取也不出牌。
  const blocked = await page.evaluate((id) => {
    window.__maj.debug.selectOrDiscard(id);
    return { sel: window.__maj.app.selectedTileId, toasted: [...document.querySelectorAll('.toast')].some((t) => t.textContent.includes('必要牌')) };
  }, eastId);
  assert.equal(blocked.sel, null);
  await waitFn(page, () => [...document.querySelectorAll('.toast')].some((t) => t.textContent.includes('必要牌')), null, 'essential tile coach toast');

  // 教練提示：挑一張可打出的多餘牌，並且會顯示提示文案。
  await page.evaluate(() => document.querySelector('#action-bar [data-action="hint-discard"]').click());
  await waitFn(page, () => window.__maj.app.selectedTileId != null, null, 'coach hint selects a tile');
  const hintInfo = await page.evaluate(() => {
    const M = window.__maj;
    const id = M.app.selectedTileId;
    const g = M.app.game;
    const type = Math.floor(id / 4);
    return { type, typeCount: g.view.hand.filter((x) => Math.floor(x / 4) === type).length, targetCount: g.meta.academy.lesson.targetCounts[type] };
  });
  assert.ok(hintInfo.typeCount > hintInfo.targetCount, '教練提示選中的必須是可安全打出的多餘牌');

  // 打開教練目標卡：17 張目標牌型、三步提示與重新開始按鈕。
  await page.evaluate(() => document.querySelector('#academy-goal [data-action="open-academy-lesson"]').click());
  await page.waitForSelector('.academy-coach-card', { timeout: 4000 });
  assert.equal(await page.locator('.academy-coach-card .mini-tile--coach').count(), 17);
  const coachText = await page.locator('.academy-coach-card').innerText();
  assert.ok(coachText.includes('教練的三步提示') && coachText.includes('大四喜') && coachText.includes('重新開始這一課'));
  assert.equal(await page.locator('.academy-coach-card [data-action="academy-restart"]').count(), 1);
  await page.evaluate(() => document.querySelector('.academy-coach-card .modal-close').click());
  await waitFn(page, () => !document.querySelector('.academy-coach-card'), null, 'check modal closed');

  await playAcademyWithUI();
  const learnResult = await page.evaluate(() => {
    const g = window.__maj.app.game;
    const overlay = document.querySelector('.result-overlay');
    return {
      r: g.view.result,
      title: document.querySelector('#result-title')?.innerText,
      chip: document.querySelector('.result-chip--gold')?.innerText,
      hasAcademyClass: overlay?.querySelector('.result-card--academy') != null,
      overlayText: overlay?.innerText || '',
      nextLabel: document.querySelector('.result-overlay [data-action="next-hand"]')?.innerText,
    };
  });
  assert.equal(learnResult.r.type, 'win');
  assert.equal(learnResult.r.winner, 0);
  assert.equal(learnResult.r.winType, 'zimo');
  assert.equal(learnResult.r.tai, 49);
  assert.ok(learnResult.r.breakdown.some((b) => b.name === '大四喜'));
  assert.match(learnResult.title, /大四喜.*達成/);
  assert.match(learnResult.chip, /大四喜 \+32 台/);
  assert.equal(learnResult.hasAcademyClass, true);
  assert.match(learnResult.nextLabel, /再練一次/);
  assert.match(learnResult.overlayText, /大牌學堂/);

  // 收起結算可查看牌桌；再打開後返回大廳。
  await page.evaluate(() => document.querySelector('.result-overlay [data-action="hide-result"]').click());
  await waitFn(page, () => !document.querySelector('.result-overlay'), null, 'hide academy result');
  assert.equal(await page.locator('#academy-goal').isVisible(), true);
  assert.equal(await page.locator('#reopen-result').isVisible(), true);
  await page.evaluate(() => document.querySelector('#reopen-result').click());
  await waitFn(page, () => !!document.querySelector('.result-overlay'), null, 'reopen academy result');
  await page.evaluate(() => document.querySelector('.result-overlay [data-action="result-leave"]').click());
  await page.waitForSelector('.lobby-shell', { timeout: 10000 });
  await page.waitForTimeout(250);
  assert.equal(await page.evaluate(() => document.body.classList.contains('has-academy')), false);

  // ── 簡易模式：十三幺 ─────────────────────────────────────────
  await page.evaluate(() => document.querySelector('[data-action="open-academy"][data-mode="easy"]').click());
  await page.waitForSelector('.academy-picker', { timeout: 5000 });
  assert.equal(await page.locator('.academy-mode-switch button.is-active').getAttribute('data-mode'), 'easy');
  assert.match(await page.locator('.academy-picker').innerText(), /簡易模式/);
  await page.evaluate(() => document.querySelector('.lesson-card [data-action="start-academy"][data-lesson="thirteen_orphans"]').click());
  await waitFn(page, () => window.__maj.app.game?.meta?.modeKind === 'easy' && window.__maj.app.game?.meta?.academy?.lesson?.id === 'thirteen_orphans', null, 'easy thirteen orphans game');
  await waitFn(page, () => window.__maj.app.game?.view?.turn === 0 && window.__maj.app.game.view.phase === 'discard', null, 'easy first turn');
  assert.match(await page.locator('#academy-goal').innerText(), /簡易模式/);
  assert.match(await page.locator('#academy-goal').innerText(), /十三幺/);
  const easyInfo = await page.evaluate(() => {
    const g = window.__maj.app.game;
    const east = g.view.hand.find((id) => Math.floor(id / 4) === 27);
    window.__maj.debug.selectOrDiscard(east);
    return { east, sel: window.__maj.app.selectedTileId, hand: g.view.hand.length };
  });
  assert.equal(easyInfo.sel, easyInfo.east, '簡易模式不鎖牌，目標內的必要牌也可以打出');
  await page.evaluate(() => document.querySelector('#action-bar [data-action="discard-selected"]').click());
  await waitFn(page, () => window.__maj.app.selectedTileId === null && !window.__maj.app.actionLock && window.__maj.app.game.view.turn === 0 && window.__maj.app.game.view.phase === 'discard', null, 'easy discard accepted');
  await playAcademyWithUI();
  const easyResult = await page.evaluate(() => {
    const g = window.__maj.app.game;
    const overlay = document.querySelector('.result-overlay');
    return {
      r: g.view.result,
      title: document.querySelector('#result-title')?.innerText,
      chip: document.querySelector('.result-chip--gold')?.innerText,
      overlayText: overlay?.innerText || '',
    };
  });
  assert.equal(easyResult.r.type, 'win');
  assert.equal(easyResult.r.winner, 0);
  assert.equal(easyResult.r.winType, 'zimo');
  assert.ok(easyResult.r.breakdown.some((b) => b.name === '十三幺'));
  assert.ok(easyResult.r.tai >= 35);
  assert.match(easyResult.title, /十三幺.*達成/);
  assert.match(easyResult.chip, /十三幺 \+32 台/);
  assert.match(easyResult.overlayText, /學習模式|簡易模式/);
  // 再練一次：直接開始同一份教案的新一局。
  if (await page.locator('.result-overlay [data-action="next-hand"]').count()) {
    await page.evaluate(() => document.querySelector('.result-overlay [data-action="next-hand"]').click());
    await waitFn(page, () => window.__maj.app.game?.view?.handNo === 2 && window.__maj.app.game.view.phase === 'discard' && window.__maj.app.game.view.turn === 0, null, 'academy next practice hand');
    await page.waitForTimeout(150);
    assert.equal(await page.locator('.result-overlay').count(), 0);
    assert.equal(await page.locator('#academy-goal').isVisible(), true);
    assert.equal(await page.evaluate(() => window.__maj.app.game.meta.academy.lesson.id), 'thirteen_orphans');
  }
  assert.deepEqual(errors, [], `瀏覽器錯誤：${errors.join(' | ')}`);
});

// ------------------------------------------------------------------
// 清理與結果
// ------------------------------------------------------------------
await browser.close();
await app.close();
fs.rmSync(tmpDir, { recursive: true, force: true });

const failed = results.filter((r) => !r.ok);
console.log(`\nE2E 完成：${results.length - failed.length}/${results.length} 通過`);
if (failed.length) {
  for (const f of failed) console.error(`\n失敗：${f.name}\n${f.error?.stack || f.error}`);
  process.exit(1);
}
process.exit(0);
