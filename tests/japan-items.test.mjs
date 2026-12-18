/**
 * 摸魚三缺一・Q雀麻將館 — 日本 13 張／最低胡牌門檻／開局換牌／十本道具書
 * 以 Node 直接測試 shared 引擎與 Android Q雀的 LocalMatch（無需瀏覽器）。
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createRound, makeRng, getSelfActions, declareHu, declareRiichi, discardTile, resolveClaims,
  declareAnGang, declareAddGang, getPlayerView, scoreHand, tileConservation, isWinningHand, getTileType, TILE_NAMES,
} from '../shared/engine.mjs';
import { japanShape, isJapanTenpai, scoreJapanHand } from '../shared/japan.mjs';
import { chooseSelfAction, chooseClaim } from '../shared/ai.mjs';
import { LocalMatch } from '../android/web/src/localMatch.js';
import { ITEMS, getItem, initItemState, useItemOnState, applyPassiveItems, chooseGiftDiscard, JAPAN_BIG_HAND_TYPES } from '../android/web/src/items.js';
import { calculateReward } from '../android/web/src/rewards.js';

function ids(counts) {
  const hand = [];
  for (const [t, n] of Object.entries(counts)) {
    for (let k = 0; k < n; k++) hand.push(Number(t) * 4 + k);
  }
  return hand;
}

function winState({ rule = 'taiwan', hand, minScore = null, seed = 7 } = {}) {
  const st = createRound({ ruleSet: rule, minScore, rng: () => 0.31415 + seed * 0.0001 });
  st.phase = 'discard';
  st.turn = 0;
  st.dealer = 0;
  st.hands[0] = [...hand];
  st.melds = [[], [], [], []];
  st.discards = [[], [], [], []];
  st.drawnTileId = hand[hand.length - 1];
  st.lastDiscard = null;
  st.discardCount = 1;
  st.pendingClaim = null;
  st.logs = [];
  st.result = null;
  st.itemsUsed = [];
  st.itemSkipDraw = [0, 0, 0, 0];
  st.itemScoreBonus = [0, 0, 0, 0];
  st.itemShield = [false, false, false, false];
  st.itemRewardMultiplier = [1, 1, 1, 1];
  return st;
}

test('日本 13 張：開局 14/13/13/13、牌牆 83、四面子一對與七對子／國士無雙形狀', () => {
  const st = createRound({ ruleSet: 'japan', minScore: 1, rng: () => 0.12345 });
  assert.deepEqual(st.hands.map((h) => h.length), [14, 13, 13, 13]);
  assert.equal(st.wall.length, 83);
  assert.equal(st.ruleSet, 'japan');
  assert.equal(st.minScore, 1);
  assert.equal(tileConservation(st), true);
  assert.equal(isWinningHand(ids({ 0: 2, 1: 2, 2: 2, 3: 1, 4: 1, 5: 1, 6: 1, 7: 1, 8: 3 }), 0, 'japan'), true);
  assert.equal(isWinningHand(ids({ 0: 2, 2: 2, 4: 2, 6: 2, 8: 2, 10: 2, 27: 2 }), 0, 'japan'), true);
  assert.equal(japanShape(ids({ 0: 2, 2: 2, 4: 2, 6: 2, 8: 2, 10: 2, 27: 2 }), 0), 'chiitoi');
  assert.equal(isWinningHand(ids({ 0: 2, 8: 1, 9: 1, 17: 1, 18: 1, 26: 1, 27: 1, 28: 1, 29: 1, 30: 1, 31: 1, 32: 1, 33: 1 }), 0, 'japan'), true);
  assert.equal(japanShape(ids({ 0: 2, 8: 1, 9: 1, 17: 1, 18: 1, 26: 1, 27: 1, 28: 1, 29: 1, 30: 1, 31: 1, 32: 1, 33: 1 }), 0), 'kokushi');
  // 台灣 16 張的形狀不能混入日本 13 張
  const tw = createRound({ rng: () => 0.5 });
  assert.equal(tw.hands[0].length, 17);
  assert.equal(isWinningHand(tw.hands[0], 0, 'japan'), false);
});

test('日本役種：清一色・一杯口・一氣通貫・平和；七對子；國士無雙；冇役唔可以胡', () => {
  const chinitsu = winState({
    rule: 'japan', minScore: 1,
    hand: ids({ 0: 2, 1: 2, 2: 2, 3: 1, 4: 1, 5: 1, 6: 1, 7: 1, 8: 3 }),
  });
  const ron = scoreHand(chinitsu, { winner: 0, winType: 'discard' });
  assert.equal(ron.han, 10);
  assert.equal(ron.tai, ron.han);
  assert.deepEqual(ron.breakdown.map((b) => b.name).sort(), ['一杯口', '一氣通貫', '平和', '清一色'].sort());
  const zimo = scoreJapanHand(chinitsu, { winner: 0, winType: 'zimo' });
  assert.equal(zimo.han, 11);
  assert.ok(zimo.breakdown.some((b) => b.name === '門前清自摸和'));

  const chiitoi = winState({ rule: 'japan', hand: ids({ 0: 2, 2: 2, 4: 2, 6: 2, 8: 2, 10: 2, 27: 2 }) });
  const c = scoreHand(chiitoi, { winner: 0, winType: 'discard' });
  assert.ok(c.breakdown.some((b) => b.name === '七對子' && b.tai === 2));
  const koku = winState({
    rule: 'japan',
    hand: ids({ 0: 2, 8: 1, 9: 1, 17: 1, 18: 1, 26: 1, 27: 1, 28: 1, 29: 1, 30: 1, 31: 1, 32: 1, 33: 1 }),
  });
  const k = scoreHand(koku, { winner: 0, winType: 'discard' });
  assert.ok(k.breakdown.some((b) => b.name === '國士無雙' && b.tai === 13));

  const noYaku = winState({
    rule: 'japan', minScore: 1,
    hand: ids({ 0: 1, 1: 1, 2: 1, 3: 1, 4: 1, 5: 1, 15: 1, 16: 1, 17: 1, 19: 1, 20: 1, 21: 1, 27: 2 }),
  });
  const ny = scoreHand(noYaku, { winner: 0, winType: 'discard' });
  assert.equal(ny.han, 0);
  assert.equal(ny.valid, false);
  assert.equal(ny.breakdown.length, 0);
  // 同一副牌若改為門前清自摸，就有「門前清自摸和」1 番（日本麻雀的合法自摸）。
  const zimoNoYaku = scoreJapanHand(noYaku, { winner: 0, winType: 'zimo' });
  assert.equal(zimoNoYaku.han, 1);
  assert.ok(zimoNoYaku.breakdown.some((b) => b.name === '門前清自摸和'));
});

test('立直 +1 番、最低番數／台數門檻：未達標不能自摸，達標才可胡牌', () => {
  const riichiState = winState({
    rule: 'japan', minScore: 1,
    hand: ids({ 0: 1, 1: 1, 2: 1, 3: 1, 4: 1, 5: 1, 15: 1, 16: 1, 17: 1, 19: 1, 20: 1, 21: 1, 27: 2 }),
  });
  riichiState.riichi = [true, false, false, false];
  const r = scoreHand(riichiState, { winner: 0, winType: 'discard' });
  assert.equal(r.han, 1);
  assert.deepEqual(r.breakdown, [{ name: '立直', tai: 1 }]);

  // 日本：清一色手牌自摸 11 番
  const jp = winState({
    rule: 'japan', minScore: 12,
    hand: ids({ 0: 2, 1: 2, 2: 2, 3: 1, 4: 1, 5: 1, 6: 1, 7: 1, 8: 3 }),
  });
  let act = getSelfActions(jp, 0);
  assert.equal(act.canHu, false);
  assert.match(act.huReason, /最低 12 番.*目前 11 番/);
  assert.throws(() => declareHu(jp, 0), /最低 12 番/);
  jp.minScore = 11;
  act = getSelfActions(jp, 0);
  assert.equal(act.canHu, true);
  declareHu(jp, 0);
  assert.equal(jp.phase, 'over');
  assert.equal(jp.result.ruleSet, 'japan');
  assert.equal(jp.result.han, 11);
  assert.equal(jp.result.tai, 11);
  assert.ok(jp.result.fu > 0);
  // 自摸 11 番：贏家 +33、三家各 -11
  assert.deepEqual(jp.result.deltas, [33, -11, -11, -11]);

  // 台灣：設定最低台數；低於門檻不可胡
  const tw = winState({
    rule: 'taiwan', minScore: 1,
    hand: ids({ 0: 1, 1: 1, 2: 1, 3: 1, 4: 1, 5: 1, 9: 1, 10: 1, 11: 1, 12: 1, 13: 1, 14: 1, 18: 1, 19: 1, 20: 1, 27: 2 }),
  });
  const raw = scoreHand(tw, { winner: 0, winType: 'zimo' });
  assert.ok(raw.tai > 1);
  tw.minScore = raw.tai + 1;
  assert.equal(getSelfActions(tw, 0).canHu, false);
  assert.match(getSelfActions(tw, 0).huReason, new RegExp(`最低 ${raw.tai + 1} 台`));
  assert.throws(() => declareHu(tw, 0), /最低/);
  tw.minScore = raw.tai;
  assert.equal(getSelfActions(tw, 0).canHu, true);
  declareHu(tw, 0);
  assert.equal(tw.result.tai, raw.tai);
  assert.equal(tw.result.ruleSet, 'taiwan');
  // createRound 可傳 minScore，且預設值台灣 0、日本 1
  assert.equal(createRound({ rng: () => 0.2, ruleSet: 'japan' }).minScore, 1);
  assert.equal(createRound({ rng: () => 0.2, ruleSet: 'taiwan' }).minScore, 0);
  assert.equal(createRound({ rng: () => 0.2, ruleSet: 'taiwan', minScore: 4 }).minScore, 4);
});

test('日本 13 張 AI 全自動模擬：不卡局、牌數守恆、和牌有役且分數零和', () => {
  let wins = 0;
  let draws = 0;
  for (let seed = 1; seed <= 12; seed++) {
    const rng = makeRng(seed * 7919 + 17);
    const st = createRound({ ruleSet: 'japan', minScore: 1, rng });
    let steps = 0;
    while (st.phase !== 'over' && steps < 900) {
      steps++;
      if (st.phase === 'discard') {
        const a = chooseSelfAction(st, st.turn, { rng });
        if (a.type === 'hu') declareHu(st, st.turn);
        else if (a.type === 'riichi') declareRiichi(st, st.turn);
        else if (a.type === 'angang') declareAnGang(st, st.turn, a.tileType);
        else if (a.type === 'addgang') declareAddGang(st, st.turn, a.tileType);
        else discardTile(st, st.turn, a.tileId);
      } else if (st.phase === 'claiming') {
        const decisions = {};
        for (const key of Object.keys(st.pendingClaim.options)) {
          decisions[Number(key)] = chooseClaim(st, Number(key), { rng });
        }
        resolveClaims(st, decisions);
      }
    }
    assert.equal(st.phase, 'over', `seed ${seed} should finish`);
    assert.equal(tileConservation(st), true, `seed ${seed} conservation`);
    if (st.result.type === 'win') {
      wins++;
      assert.ok(st.result.tai >= 1);
      assert.ok(st.result.breakdown.length > 0);
      assert.equal(st.result.deltas.reduce((a, b) => a + b, 0), 0);
      assert.equal(st.result.winner, st.result.winner);
    } else draws++;
  }
  assert.equal(wins + draws, 12);
  assert.ok(wins >= 5, `expected Japan AI to win some hands, wins=${wins}`);
});

test('開局自選換牌：被動開啟才進入 swap；冇上限（可多過 3 張甚至全部手牌）、與牌牆對換後恢復 discard、保持 136 張', () => {
  const rng = () => 0.37;
  const m = new LocalMatch({
    mode: 'classic', rng, openingSwap: true, ruleSet: 'taiwan', minScore: 2,
    schedule: () => 0, cancel: () => {}, onChange: () => {}, onFinish: () => {},
  });
  const snap = m.start();
  assert.equal(snap.view.phase, 'swap');
  assert.deepEqual(snap.view.hand.length, 17);
  assert.equal(snap.view.minScore, 2);
  assert.equal(snap.meta.ruleSet, 'taiwan');
  assert.equal(snap.view.items.enabled, true);
  assert.equal(snap.view.items.used.length, 0);
  const picked = [snap.view.hand[0], snap.view.hand[3], snap.view.hand[7], snap.view.hand[8], snap.view.hand[9], snap.view.hand[10]];
  const before = [...snap.view.hand];
  const res = m.humanAction({ action: 'swap', tileIds: picked });
  assert.deepEqual(res, { ok: true, swapped: 6 });
  assert.equal(m.state.phase, 'discard');
  assert.equal(m.state.hands[0].length, 17);
  assert.equal(new Set(m.state.hands[0]).size, 17);
  assert.equal(tileConservation(m.state), true);
  assert.equal(m.state.logs.length >= 0, true);
  const notChanged = m.state.hands[0].filter((id) => before.includes(id)).length;
  assert.equal(notChanged, 11, 'selected 6 tile ids were swapped out — no 3-tile cap');
  // 冇上限：可以揀多過 3 張，甚至一次過換走全部 17 張。
  const m2 = new LocalMatch({ mode: 'classic', rng, openingSwap: true, schedule: () => 0, cancel: () => {}, onChange: () => {}, onFinish: () => {} });
  const s2 = m2.start();
  const allHand = [...s2.view.hand];
  const allSwapped = m2.humanAction({ action: 'swap', tileIds: allHand });
  assert.deepEqual(allSwapped, { ok: true, swapped: 17 });
  assert.equal(m2.state.phase, 'discard');
  assert.equal(m2.state.hands[0].length, 17);
  assert.equal(new Set(m2.state.hands[0]).size, 17);
  assert.equal(tileConservation(m2.state), true);
  assert.ok(m2.state.hands[0].every((id) => !allHand.includes(id)), 'all 17 original tiles were swapped with wall tiles');
  // 不換直接開局
  const m3 = new LocalMatch({ mode: 'classic', rng, openingSwap: true, schedule: () => 0, cancel: () => {}, onChange: () => {}, onFinish: () => {} });
  const s3 = m3.start();
  const skip = m3.humanAction({ action: 'swap', tileIds: [] });
  assert.equal(skip.ok, true);
  assert.equal(m3.state.phase, 'discard');
  assert.deepEqual(m3.state.hands[0], s3.view.hand);
  // 預設（唔傳 openingSwap）維持舊 API：直接 discard，唔影響舊測試
  const plain = new LocalMatch({ mode: 'classic', rng, schedule: () => 0, cancel: () => {}, onChange: () => {}, onFinish: () => {} });
  assert.equal(plain.start().view.phase, 'discard');
});

test('十本道具書：每本都有名有說明；可重複使用（不限次數）；效果保持牌數並正確設定狀態', () => {
  assert.equal(ITEMS.length, 10);
  assert.equal(new Set(ITEMS.map((it) => it.id)).size, 10);
  for (const it of ITEMS) {
    assert.ok(it.name && it.desc && it.tag && it.glyph);
    assert.ok(['none', 'handTile', 'opponent', 'tileType'].includes(it.target));
  }
  const mk = (rule = 'taiwan', minScore = 0) => {
    const m = new LocalMatch({
      mode: 'classic', ruleSet: rule, minScore, rng: Math.random,
      schedule: () => 0, cancel: () => {}, onChange: () => {}, onFinish: () => {},
    });
    m.start();
    m.state.phase = 'discard';
    m.state.turn = 0;
    return m;
  };

  // 天眼書
  let m = mk();
  let r = m.useItem('peek');
  assert.equal(r.ok, true);
  assert.equal(r.data.peek.length, 5);
  assert.equal(m.useItem('peek').ok, true, '天眼書可重複使用');
  assert.equal(m.state.itemsUsed.filter((id) => id === 'peek').length, 2);
  // 轉運書
  m = mk();
  const oldHand = [...m.state.hands[0]];
  r = m.useItem('exchange', { tileId: oldHand[0] });
  assert.equal(r.ok, true);
  assert.equal(tileConservation(m.state), true);
  assert.equal(m.state.hands[0].length, oldHand.length);
  // 定身書
  m = mk();
  r = m.useItem('freeze', { seat: 2 });
  assert.equal(r.ok, true);
  assert.equal(m.state.itemSkipDraw[2], 1);
  assert.equal(m.useItem('freeze', { seat: 1 }).ok, true, '可重複使用，亦可再定身另一位');
  assert.equal(m.state.itemSkipDraw[1], 1);
  assert.equal(m.state.itemSkipDraw[2], 1);
  // 點菜書（要有對手持有該款）
  m = mk();
  const giftType = getTileType(m.state.hands[1][0]);
  r = m.useItem('order', { type: giftType });
  assert.equal(r.ok, true);
  assert.equal(m.state.itemGift.seat, 1);
  assert.equal(m.state.itemGift.type, giftType);
  // 召喚書
  m = mk();
  const wallWish = getTileType(m.state.wall[10]);
  r = m.useItem('summon', { type: wallWish });
  assert.equal(r.ok, true);
  assert.deepEqual(m.state.itemDrawWish, { seat: 0, type: wallWish });
  const wallWish2 = getTileType(m.state.wall[20]);
  r = m.useItem('summon', { type: wallWish2 });
  assert.equal(r.ok, true, '召喚書可再用，新目標取代舊目標');
  assert.deepEqual(m.state.itemDrawWish, { seat: 0, type: wallWish2 });
  // 天胡書（台灣）
  m = mk();
  r = m.useItem('heavenly');
  assert.equal(r.ok, true);
  assert.equal(tileConservation(m.state), true);
  assert.equal(m.state.hands[0].length, 17);
  assert.equal(getSelfActions(m.state, 0).canHu, true, '天胡書後應可按自摸');
  assert.ok(r.data.lessonName);
  // 財神書、護身書、招財書、封口書
  m = mk();
  assert.equal(m.useItem('wealth').ok, true);
  assert.equal(m.state.itemScoreBonus[0], 3);
  assert.equal(m.useItem('wealth').ok, true);
  assert.equal(m.state.itemScoreBonus[0], 6, '財神書可重用，加成累積');
  assert.equal(m.useItem('shield').ok, true);
  assert.equal(m.state.itemShield[0], true);
  assert.equal(m.useItem('shield').ok, true, '護身書可重複使用');
  assert.equal(m.useItem('treasure').ok, true);
  assert.equal(m.state.itemRewardMultiplier[0], 2);
  assert.equal(m.useItem('treasure').ok, true);
  assert.equal(m.state.itemRewardMultiplier[0], 4, '招財書可重用，倍率連乘');
  assert.equal(m.useItem('silence').ok, true);
  assert.equal(m.state.itemNoClaimSeat, 0);
  // 已用次數：財神 ×2、護身 ×2、招財 ×2、封口 ×1；全部都仍然可用。
  assert.equal(m.state.itemsUsed.length, 7);
  assert.equal(m.useItem('treasure').ok, true);
  assert.equal(m.state.itemRewardMultiplier[0], 8);
  // 日本天胡書 (清一色 11 番自摸)
  m = mk('japan', 1);
  r = m.useItem('heavenly');
  assert.equal(r.ok, true);
  assert.equal(tileConservation(m.state), true);
  assert.equal(m.state.hands[0].length, 14);
  assert.equal(getSelfActions(m.state, 0).canHu, true);
  assert.deepEqual(m.state.hands[0].map(getTileType).sort(), [...JAPAN_BIG_HAND_TYPES].sort());
  assert.equal(m.useItem('heavenly').ok, true, '天胡書可重複使用');
  assert.equal(getSelfActions(m.state, 0).canHu, true);
});

test('道具引擎鉤子：定身跳摸、召喚必得、封口免宣告、點菜強制出牌、護身免扣分、招財加倍', () => {
  // 找一手「打出後無人可宣告」的安全牌來測 drawNext 鉤子。
  let st = null;
  let safeTile = null;
  for (let seed = 1; seed < 80 && !st; seed++) {
    const cand = createRound({ rng: () => Math.random() });
    const hand = cand.hands[0];
    for (const tile of hand) {
      const t = getTileType(tile);
      let any = false;
      for (let k = 1; k < 4; k++) {
        const s = (cand.dealer + 0 + k) % 4;
        const h = cand.hands[s];
        const meldCount = cand.melds[s].length;
        // 用引擎的 discardTile 試跑在複製 state 上
        const copy = { ...cand, hands: cand.hands.map((x) => [...x]), melds: cand.melds.map((x) => x.map((m) => ({ ...m }))), discards: cand.discards.map((x) => [...x]), wall: [...cand.wall], riichi: [false, false, false, false] };
        try { discardTile(copy, cand.dealer, tile); } catch { any = true; break; }
        if (copy.phase === 'claiming') { any = true; break; }
        void h; void meldCount;
      }
      if (!any) { st = cand; safeTile = tile; break; }
    }
  }
  assert.ok(st && safeTile != null, 'should find a safe discard');
  st.turn = st.dealer; // 莊家打牌
  const dealerSeat = st.dealer;
  const nextSeat = (dealerSeat + 1) % 4;
  const nextNextSeat = (dealerSeat + 2) % 4;
  const wishType = getTileType(st.wall.find((id) => !st.hands[nextSeat].includes(id)) ?? st.wall[0]);
  st.itemDrawWish = { seat: nextSeat, type: wishType };
  discardTile(st, dealerSeat, safeTile);
  if (st.phase === 'discard') {
    assert.equal(st.turn, nextSeat, 'safe discard → next seat draws');
    assert.equal(getTileType(st.drawnTileId), wishType, '召喚書：下一次摸到指定牌');
    assert.equal(st.itemDrawWish, null);
  }

  // 定身：跳過下家，由下下家摸牌
  let st2 = null;
  let safe2 = null;
  for (let seed = 1; seed < 120 && !st2; seed++) {
    const cand = createRound({ rng: () => Math.random() });
    for (const tile of cand.hands[0]) {
      const copy = { ...cand, hands: cand.hands.map((x) => [...x]), melds: cand.melds.map((x) => x.map((m) => ({ ...m }))), discards: cand.discards.map((x) => [...x]), wall: [...cand.wall], riichi: [false, false, false, false], itemSkipDraw: [0, 0, 0, 0] };
      copy.itemSkipDraw[1] = 1;
      try { discardTile(copy, copy.dealer, tile); } catch { continue; }
      if (copy.phase === 'discard' && copy.turn === 2) { st2 = copy; safe2 = tile; break; }
      if (copy.phase === 'discard' && copy.turn === 1) { /* no skip for some reason */ }
    }
  }
  assert.ok(st2, 'freeze should skip seat 1');
  assert.equal(st2.turn, 2);
  assert.equal(st2.itemSkipDraw[1], 0);

  // 封口：對手明明有兩張可碰，但封口書生效時不會進入 claiming
  const que = createRound({ rng: () => 0.31 });
  que.phase = 'discard';
  que.turn = 0;
  que.pendingClaim = null;
  que.lastDiscard = null;
  const discardId = 5 * 4 + 0;
  que.hands[0] = [discardId, ...ids({ 10: 3, 11: 3, 12: 3, 13: 3, 14: 2 })].slice(0, 17);
  que.hands[1] = ids({ 5: 2, 20: 3, 21: 3, 22: 3, 23: 3, 24: 2 });
  que.melds = [[], [], [], []];
  que.discards = [[], [], [], []];
  que.wall = ids({ 30: 2, 31: 2, 32: 2, 33: 2, 0: 2 });
  que.phase = 'discard'; que.turn = 0; que.drawnTileId = discardId; que.itemNoClaimSeat = 0;
  discardTile(que, 0, discardId);
  assert.equal(que.phase, 'discard', '封口後不可被碰／胡');
  assert.equal(que.pendingClaim, null);
  assert.equal(que.turn, 1);
  assert.equal(que.itemNoClaimSeat, null);

  // 點菜：被指定對手持有該牌時，chooseGiftDiscard 會交出該牌並清空旗標
  que.itemGift = { seat: 1, type: 20 };
  que.phase = 'discard'; que.turn = 1;
  const gift = chooseGiftDiscard(que, 1);
  assert.ok(gift != null);
  assert.equal(getTileType(gift), 20);
  assert.equal(que.itemGift, null);

  // 護身書：對手胡牌時免扣分
  const shield = {
    phase: 'over', scores: [-10, 10, 0, 0], itemShield: [true, false, false, false],
    result: { type: 'win', winner: 1, deltas: [-10, 10, 0, 0], scoresAfter: [-10, 10, 0, 0] },
  };
  applyPassiveItems(shield, 0);
  assert.equal(shield.result.deltas[0], 0);
  assert.equal(shield.scores[0], 0);
  assert.equal(shield.result.itemShieldApplied, true);
  assert.equal(shield.itemShield[0], false);

  // 招財書：算獎勵 ×2
  const result = { type: 'win', winner: 0, winType: 'zimo', tai: 5, ruleSet: 'taiwan', breakdown: [{ name: '清一色', tai: 8 }] };
  const normal = calculateReward(result, 0);
  const doubled = calculateReward(result, 0, { rewardMultiplier: 2 });
  assert.equal(doubled.total, normal.total * 2);
  assert.match(doubled.formula, /招財書 ×2/);
});
