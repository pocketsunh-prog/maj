import test from 'node:test';
import assert from 'node:assert/strict';
import { makeRng, tileConservation, getTileType } from '../shared/engine.mjs';
import { chooseDiscard } from '../shared/ai.mjs';
import { coachDiscardType, getLesson } from '../shared/academy.mjs';
import { LocalMatch, AI_SEATS } from '../android/web/src/localMatch.js';
import {
  DEFAULT_PROFILE,
  DEFAULT_SETTINGS,
  applyResultToProfile,
  calculateReward,
  normalizeServerUrl,
  rankInfo,
} from '../android/web/src/rewards.js';

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

test('Android 獎勵：依台數×10、自摸紅利與大牌加成計算，輸或流局不發雀幣', () => {
  const bigFour = {
    type: 'win', winner: 0, winType: 'zimo', tai: 49,
    breakdown: [
      { name: '胡牌底台', tai: 1 }, { name: '門清自摸', tai: 3 }, { name: '碰碰胡（全刻）', tai: 4 },
      { name: '字一色', tai: 8 }, { name: '三元牌刻・中', tai: 1 }, { name: '大四喜', tai: 32 },
    ],
  };
  const r = calculateReward(bigFour, 0);
  assert.equal(r.won, true);
  assert.equal(r.base, 490);
  assert.equal(r.selfDraw, 245);
  assert.deepEqual(r.bonuses.map((b) => [b.name, b.amount]), [['大四喜', 500], ['字一色', 120], ['碰碰胡', 40]]);
  assert.equal(r.bonusTotal, 660);
  assert.equal(r.total, 1395);
  assert.match(r.formula, /台數 49 × 10/);
  assert.match(r.formula, /自摸紅利 \+245/);

  const thirteen = {
    type: 'win', winner: 0, winType: 'zimo', tai: 35,
    breakdown: [{ name: '十三幺', tai: 32 }, { name: '門清自摸', tai: 3 }],
  };
  assert.equal(calculateReward(thirteen, 0).total, 350 + 175 + 600);

  const discardWin = {
    type: 'win', winner: 0, winType: 'discard', tai: 12,
    breakdown: [{ name: '清一色', tai: 8 }, { name: '胡牌底台', tai: 1 }, { name: '自摸', tai: 1 }],
  };
  // 12 台：以檯面台數計算，自摸紅利只認 winType==='zimo'，不因台數表有「自摸」二字而發放。
  const d = calculateReward(discardWin, 0);
  assert.equal(d.base, 120);
  assert.equal(d.selfDraw, 0);
  assert.equal(d.total, 220);

  // 不是自己贏：不發任何獎金。
  assert.equal(calculateReward(bigFour, 1).total, 0);
  assert.equal(calculateReward({ type: 'draw', winner: null, tai: 0, breakdown: [] }, 0).won, false);
  assert.equal(calculateReward(null, 0).total, 0);
});

test('Android 本機存檔：雀幣、積分、勝場、最高台、大牌次數與等級正確累積', () => {
  const win = { type: 'win', winner: 0, winType: 'zimo', tai: 49, breakdown: [{ name: '大四喜', tai: 32 }, { name: '字一色', tai: 8 }, { name: '碰碰胡（全刻）', tai: 4 }] };
  const lose = { type: 'win', winner: 2, winType: 'zimo', tai: 8, breakdown: [{ name: '門清自摸', tai: 3 }, { name: '混一色', tai: 4 }, { name: '胡牌底台', tai: 1 }] };
  let { profile, reward } = applyResultToProfile(DEFAULT_PROFILE, win, 0);
  assert.equal(reward.total, 1395);
  assert.equal(profile.coins, 11395);
  assert.equal(profile.points, 49);
  assert.equal(profile.games, 1);
  assert.equal(profile.wins, 1);
  assert.equal(profile.bestHand, 49);
  assert.equal(profile.bigWins, 1);
  assert.equal(profile.streak, 1);
  assert.equal(profile.highestReward, 1395);

  const second = applyResultToProfile(profile, lose, 0);
  assert.equal(second.reward.total, 0);
  assert.equal(second.profile.coins, 11395, '輸了不扣模擬雀幣');
  assert.equal(second.profile.games, 2);
  assert.equal(second.profile.wins, 1);
  assert.deepEqual([second.profile.streak, second.profile.bestHand, second.profile.points], [0, 49, 49]);

  const draw = applyResultToProfile(second.profile, { type: 'draw', winner: null, winType: null, tai: 0, breakdown: [] }, 0);
  assert.equal(draw.profile.coins, 11395);
  assert.equal(draw.profile.games, 3);
  assert.equal(draw.profile.wins, 1);

  assert.equal(rankInfo({ wins: 0 }).name, '雀士');
  assert.equal(rankInfo({ wins: 3 }).name, '雀俠');
  assert.equal(rankInfo({ wins: 8 }).name, '雀聖');
  assert.equal(rankInfo({ wins: 20 }).name, '雀王');
  assert.equal(rankInfo({ wins: 2 }).winsToNext, 1);
  assert.deepEqual(Object.keys(DEFAULT_SETTINGS).includes('serverUrl'), true);
  assert.equal(DEFAULT_PROFILE.coins, 10000);
});

test('Android 伺服器網址：允許區網 IP／埠號，自動補 http:// 並移除路徑', () => {
  assert.equal(normalizeServerUrl('192.168.1.5:8080'), 'http://192.168.1.5:8080');
  assert.equal(normalizeServerUrl('http://10.0.2.2:8080/abc?x=1'), 'http://10.0.2.2:8080');
  assert.equal(normalizeServerUrl('https://maj.example.com/'), 'https://maj.example.com');
  assert.equal(normalizeServerUrl(''), '');
  assert.equal(normalizeServerUrl('not a url'), '');
});

async function waitFor(predicate, label, timeout = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    if (predicate()) return;
    await delay(4);
  }
  throw new Error(`Timeout waiting for ${label}`);
}

function createMatch(options) {
  const state = { latest: null, finished: null, finishes: 0 };
  const match = new LocalMatch({
    ...options,
    schedule: (fn, ms) => setTimeout(fn, Math.min(ms, 2)),
    cancel: (id) => clearTimeout(id),
    rng: makeRng(20261218),
    onChange: (snapshot) => { state.latest = snapshot; },
    onFinish: (payload) => { state.finished = payload; state.finishes++; state.latest = payload.snapshot; },
  });
  return { match, state };
}

test('Android 本機大牌心願：大四喜開局即接近完成，教練提示可一路自摸並只結算一次', async () => {
  const { match, state } = createMatch({
    mode: 'easy', lessonId: 'big_four_winds', profile: { nickname: '小雀' }, aiDelay: 1, easyAiDelay: 1,
  });
  const lesson = getLesson('big_four_winds');
  const first = match.start();
  assert.equal(first.meta.modeKind, 'easy');
  assert.equal(first.meta.academy.mode, 'easy');
  assert.equal(first.meta.academy.lesson.id, 'big_four_winds');
  assert.equal(first.view.hand.length, 17);
  assert.equal(first.view.claimOptions, null);
  assert.deepEqual(first.view.selfActions.angang, []);
  assert.equal(getTileType(first.view.hand[0]) >= 0, true);
  assert.equal(first.view.hand.filter((id) => getTileType(id) === 27).length, 3, '大四喜起手三張東風');
  assert.equal(state.latest.view.turn, 0);
  // 首局尚未完成
  assert.equal(state.finishes, 0);
  // 打出一張多餘牌；簡易模式可自由打出任何牌（此處用教練建議）
  const firstType = coachDiscardType(first.view.hand, lesson.targetCounts);
  const firstId = first.view.hand.find((id) => getTileType(id) === firstType);
  const res0 = match.humanAction({ action: 'discard', tileId: firstId });
  assert.equal(res0.ok, true);
  // 之後每次輪到玩家，都照教練提示打出多餘的牌，直到自摸；明星回合由 controller 自動進行。
  let guard = 0;
  while (state.finishes === 0 && guard++ < 2000) {
    const s = state.latest;
    if (s?.view?.phase === 'discard' && s.view.turn === 0) {
      if (s.view.selfActions.canHu) {
        assert.equal(match.humanAction({ action: 'hu' }).ok, true);
      } else {
        const type = coachDiscardType(s.view.hand, lesson.targetCounts);
        const id = s.view.hand.find((x) => getTileType(x) === type);
        assert.ok(id != null, 'coach always finds a discardable tile');
        assert.equal(match.humanAction({ action: 'discard', tileId: id }).ok, true);
      }
    }
    if (state.finishes === 0) await delay(3);
  }
  assert.equal(state.finishes, 1, 'easy big four finished exactly once');
  const fin = state.finished;
  assert.equal(fin.result.type, 'win');
  assert.equal(fin.result.winner, 0);
  assert.equal(fin.result.winType, 'zimo');
  assert.equal(fin.result.tai, 49);
  assert.ok(fin.result.breakdown.some((b) => b.name === '大四喜'));
  assert.equal(state.finishes, 1);
  assert.equal(tileConservation(match.state), true);
  // 等待一會兒，確認 onFinish 不會重複觸發。
  await delay(25);
  assert.equal(state.finishes, 1);
  // 重新開始同一份心願：分數歸零、發新牌。
  const restarted = match.restart();
  assert.equal(restarted.meta.academy.lesson.id, 'big_four_winds');
  assert.equal(restarted.view.hand.length, 17);
  assert.deepEqual(restarted.view.scores, [0, 0, 0, 0]);
  match.destroy();
});

test('Android 本機經典四人檯：玩家與三位明星完整對局、可吃碰槓胡，牌數守恆', async () => {
  for (const seed of [101, 202]) {
    const state = { latest: null, finished: null, finishes: 0 };
    const match = new LocalMatch({
      mode: 'classic', profile: { nickname: '小雀' }, rng: makeRng(seed),
      schedule: (fn, ms) => setTimeout(fn, Math.min(ms, 1)), cancel: (id) => clearTimeout(id),
      onChange: (s) => { state.latest = s; }, onFinish: (p) => { state.finished = p; state.finishes++; state.latest = p.snapshot; },
      aiDelay: 1,
    });
    const first = match.start();
    assert.equal(first.meta.modeKind, 'classic');
    assert.equal(first.room.seats.length, 4);
    assert.deepEqual(first.room.seats.map((s) => s.name), ['小雀', '大寶', '周先生', '紅紅']);
    assert.deepEqual(first.room.seats.map((s) => s.isAI), [false, true, true, true]);
    assert.equal(AI_SEATS.length, 3);
    assert.equal(first.view.hand.length, 17);
    assert.equal(first.view.wallCount, 71);
    assert.deepEqual(first.meta.academy, null);
    let actions = 0;
    const started = Date.now();
    while (state.finishes === 0 && Date.now() - started < 25000) {
      const s = state.latest;
      if (!s) break;
      const v = s.view;
      if (v.phase === 'claiming' && v.claimOptions) {
        const o = v.claimOptions;
        let action = { action: 'pass' };
        if (o.hu) action = { action: 'hu' };
        else if (o.gang) action = { action: 'gang' };
        else if (o.peng) action = { action: 'peng' };
        else if (o.chow?.length) action = { action: 'chow', chowStart: o.chow[0].start };
        const res = match.humanAction(action);
        assert.equal(res.ok, true, res.error);
        actions++;
      } else if (v.phase === 'discard' && v.turn === 0) {
        if (v.selfActions.canHu) {
          assert.equal(match.humanAction({ action: 'hu' }).ok, true);
        } else if (v.selfActions.addGang?.length) {
          assert.equal(match.humanAction({ action: 'addgang', tileType: v.selfActions.addGang[0] }).ok, true);
        } else if (v.selfActions.angang?.length) {
          assert.equal(match.humanAction({ action: 'angang', tileType: v.selfActions.angang[0] }).ok, true);
        } else {
          const tileId = chooseDiscard(v.hand, v.melds[0].length, makeRng(seed + actions + 1));
          assert.equal(match.humanAction({ action: 'discard', tileId }).ok, true);
        }
        actions++;
      }
      await delay(2);
      if (actions > 1000) throw new Error('too many actions');
    }
    assert.equal(state.finishes, 1, `seed ${seed} should finish once`);
    assert.ok(['win', 'draw'].includes(state.finished.result.type));
    assert.equal(state.finished.result.deltas.reduce((a, b) => a + b, 0), 0);
    assert.equal(tileConservation(match.state), true);
    assert.ok(actions >= 4, `seed ${seed} actions ${actions}`);
    assert.equal(state.latest.view.phase, 'over');
    assert.ok(Array.isArray(state.latest.view.result.winningHand));
    // 局後再開一局，分數延續並換莊。
    if (seed === 101) {
      const next = match.nextHand();
      assert.equal(next.view.handNo, 2);
      assert.equal(next.view.dealer, state.finished.result.nextDealer);
      assert.equal(next.view.phase, 'discard');
      assert.equal(tileConservation(match.state), true);
    }
    match.destroy();
  }
});

test('Android 本機操作錯誤：非你的回合、錯誤牌張、簡易模式不可槓，都會友善回傳錯誤', async () => {
  const { match, state } = createMatch({ mode: 'easy', lessonId: 'full_flush', profile: { nickname: '阿雀' }, aiDelay: 1, easyAiDelay: 1 });
  const first = match.start();
  assert.equal(match.humanAction({ action: 'discard', tileId: 9999 }).ok, false);
  assert.match(match.humanAction({ action: 'discard', tileId: 9999 }).error, /請選擇/);
  assert.equal(match.humanAction({ action: 'angang', tileType: 0 }).ok, false);
  // 打出一張目標內但非必要的牌？簡易模式沒有必要牌保護，任何手牌都可以打。
  const targetType = first.view.hand.find((id) => getTileType(id) === 27);
  assert.ok(targetType != null);
  assert.equal(match.humanAction({ action: 'discard', tileId: targetType }).ok, true);
  // 現在輪到 AI；再送 humanAction 應該被拒絕（不在你的回合，或在等待 AI）。
  await delay(1);
  const check = match.humanAction({ action: 'discard', tileId: targetType });
  if (match.state.phase !== 'discard' || match.state.turn !== 0) assert.equal(check.ok, false);
  match.destroy();
  assert.ok(state.latest);
});
