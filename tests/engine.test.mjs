import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createRound,
  createWall,
  getTileType,
  isWinningHand,
  decomposeWinningHand,
  getSelfActions,
  getChowOptions,
  discardTile,
  resolveClaims,
  declareHu,
  declareAnGang,
  declareAddGang,
  getPlayerView,
  tileConservation,
  makeRng,
  TILE_NAMES,
  tileName,
  scoreHand,
  sortTiles,
} from '../shared/engine.mjs';
import { chooseSelfAction, chooseDiscard, chooseClaim } from '../shared/ai.mjs';

/** 依牌型需求取牌：每種牌最多四張，回傳唯一 tileId 陣列。 */
function hand(requirements) {
  const pool = new Array(34).fill(0);
  const out = [];
  for (const [type, count] of Object.entries(requirements)) {
    for (let i = 0; i < count; i++) {
      const copy = pool[type] ?? 0;
      if (copy > 3) throw new Error(`type ${type} exceeds 4 copies`);
      pool[type] = copy + 1;
      out.push(Number(type) * 4 + copy);
    }
  }
  return sortTiles(out);
}

function baseState() {
  return createRound({ dealer: 0, handNo: 1, rng: makeRng(12345) });
}

test('牌牆有 136 張，每種牌四張', () => {
  const wall = createWall(makeRng(7));
  assert.equal(wall.length, 136);
  const counts = new Array(34).fill(0);
  for (const id of wall) counts[getTileType(id)]++;
  assert.ok(counts.every((n) => n === 4));
  assert.equal(tileName(0), '一萬');
  assert.equal(TILE_NAMES[9], '一筒');
  assert.equal(TILE_NAMES[33], '白');
});

test('開局：四家各 16 張，莊家 17 張，牌牆 71 張', () => {
  const state = baseState();
  assert.deepEqual(state.hands.map((h) => h.length), [17, 16, 16, 16]);
  assert.equal(state.wall.length, 71);
  assert.equal(state.turn, 0);
  assert.equal(state.phase, 'discard');
  assert.ok(state.drawnTileId != null);
  assert.ok(tileConservation(state));
});

test('和牌判斷：五副面子加一對，接受刻子與順子', () => {
  const winning = hand({ 0: 3, 1: 3, 2: 3, 3: 3, 27: 3, 31: 2 });
  assert.equal(winning.length, 17);
  assert.equal(isWinningHand(winning, 0), true);
  assert.equal(isWinningHand(winning.slice(0, 16), 0), false);
  const withMeld = hand({ 0: 3, 1: 3, 2: 3, 3: 3, 27: 2 });
  assert.equal(isWinningHand(withMeld, 1), true);
  assert.equal(isWinningHand(withMeld, 0), false);
  const decomposition = decomposeWinningHand(winning);
  assert.equal(decomposition.pair, 31);
  assert.deepEqual(decomposition.triplets.sort((a, b) => a - b), [0, 1, 2, 3, 27]);
  assert.equal(decomposition.tripletsOnly, true);

  // 四副順子 + 一副刻子 + 眼睛
  const mixed = hand({ 0: 1, 1: 1, 2: 1, 3: 1, 4: 1, 5: 1, 9: 1, 10: 1, 11: 1, 18: 1, 19: 1, 20: 1, 27: 3, 31: 2 });
  assert.equal(mixed.length, 17);
  assert.equal(isWinningHand(mixed, 0), true);
  const d2 = decomposeWinningHand(mixed);
  assert.equal(d2.tripletsOnly, false);
  assert.equal(d2.sets.filter((s) => s.kind === 'sequence').length, 4);
  assert.equal(d2.pair, 31);

  // 不能把不同花色湊成順子
  const illegal = hand({ 0: 1, 1: 1, 9: 1, 3: 3, 4: 3, 5: 3, 6: 3, 7: 3 });
  assert.equal(isWinningHand(illegal, 0), false);
});

test('自摸計台、分數與連莊', () => {
  const state = baseState();
  // 全字牌：東南中發白 + 眼睛北，門清自摸、大三元、字一色
  state.hands[0] = hand({ 27: 3, 28: 3, 29: 2, 31: 3, 32: 3, 33: 3 });
  state.melds = [[], [], [], []];
  state.turn = 0;
  state.dealer = 0;
  state.phase = 'discard';
  state.wall = createWall(makeRng(99)).slice(0, 10);
  state.drawnTileId = state.hands[0][state.hands[0].length - 1];
  state.discardCount = 1; // 排除天胡，單獨驗證其他台數
  const actions = getSelfActions(state, 0);
  assert.equal(actions.canHu, true);
  declareHu(state, 0);
  assert.equal(state.phase, 'over');
  const r = state.result;
  assert.equal(r.type, 'win');
  assert.equal(r.winType, 'zimo');
  assert.equal(r.winningTile, 33);
  const names = r.breakdown.map((b) => b.name);
  assert.ok(names.includes('門清自摸'));
  assert.ok(names.includes('碰碰胡（全刻）'));
  assert.ok(names.includes('字一色'));
  assert.ok(names.includes('大三元'));
  assert.ok(names.includes('圈風刻・東'));
  assert.ok(names.includes('門風刻・東'));
  assert.ok(!names.includes('天胡'));
  assert.equal(r.tai, r.breakdown.reduce((n, b) => n + b.tai, 0));
  assert.deepEqual(r.deltas, [r.tai * 3, -r.tai, -r.tai, -r.tai]);
  assert.equal(r.deltas.reduce((a, b) => a + b, 0), 0);
  assert.equal(r.scoresAfter[0], r.tai * 3);
  assert.equal(r.nextDealer, 0);
  assert.equal(state.scores[0], r.tai * 3);
});

test('清一色、混一色與碰碰胡台數', () => {
  // 清一色（門清、無副露；五副刻子加一對）
  const s1 = baseState();
  s1.hands[0] = hand({ 0: 3, 1: 3, 2: 3, 3: 3, 4: 3, 5: 2 });
  s1.melds = [[], [], [], []];
  s1.wall = createWall(makeRng(1)).slice(0, 5);
  s1.phase = 'over';
  s1.discardCount = 1;
  let score = scoreHand(s1, { winner: 0, winType: 'discard', from: 1 });
  assert.ok(score.breakdown.some((b) => b.name === '清一色' && b.tai === 8));
  assert.ok(score.breakdown.some((b) => b.name === '碰碰胡（全刻）' && b.tai === 4));
  assert.ok(score.breakdown.some((b) => b.name === '門清' && b.tai === 1));

  // 混一色（含字牌）
  const s2 = baseState();
  s2.hands[0] = hand({ 0: 3, 1: 3, 2: 3, 3: 3, 27: 3, 28: 2 });
  s2.melds = [[], [], [], []];
  s2.wall = createWall(makeRng(2)).slice(0, 5);
  s2.phase = 'over';
  s2.discardCount = 1;
  score = scoreHand(s2, { winner: 0, winType: 'zimo' });
  assert.ok(score.breakdown.some((b) => b.name === '混一色' && b.tai === 4));

  // 有順子時不計碰碰胡
  const s3 = baseState();
  s3.hands[0] = hand({ 0: 1, 1: 1, 2: 1, 3: 1, 4: 1, 5: 1, 6: 1, 7: 1, 8: 1, 18: 3, 27: 3, 31: 2 });
  s3.melds = [[], [], [], []];
  s3.wall = createWall(makeRng(3)).slice(0, 5);
  s3.phase = 'over';
  s3.discardCount = 1;
  score = scoreHand(s3, { winner: 0, winType: 'discard', from: 2 });
  assert.ok(!score.breakdown.some((b) => b.name === '碰碰胡（全刻）'));
  assert.ok(score.breakdown.some((b) => b.name === '門清'));
});

test('打牌後進入宣告，碰牌、移除牌河、輪到碰牌者', () => {
  const state = baseState();
  const tile = hand({ 10: 1 })[0];
  state.hands[0] = hand({ 10: 1, 0: 3, 1: 3, 2: 3, 3: 3, 4: 3 });
  state.hands[1] = hand({ 10: 2, 5: 3, 6: 3, 7: 3, 8: 3, 9: 2 });
  state.hands[2] = hand({ 11: 3, 12: 3, 13: 3, 14: 3, 15: 3, 16: 1 });
  state.hands[3] = hand({ 17: 3, 18: 3, 19: 3, 20: 3, 21: 3, 22: 1 });
  state.phase = 'discard';
  state.turn = 0;
  state.drawnTileId = tile;
  state.wall = createWall(makeRng(5)).slice(0, 12);
  const beforeDiscards = state.discards[0].length;
  discardTile(state, 0, tile);
  assert.equal(state.phase, 'claiming');
  assert.ok(state.pendingClaim.options[1].peng);
  assert.equal(state.pendingClaim.options[1].gang, false);
  assert.equal(state.discards[0].length, beforeDiscards + 1);
  resolveClaims(state, { 1: 'peng', 2: 'pass', 3: 'pass' });
  assert.equal(state.phase, 'discard');
  assert.equal(state.turn, 1);
  assert.equal(state.discards[0].length, beforeDiscards);
  assert.equal(state.melds[1].length, 1);
  assert.equal(state.melds[1][0].kind, 'peng');
  assert.equal(state.melds[1][0].tile, 10);
  assert.equal(state.hands[1].length, 14);
  assert.equal(state.drawnTileId, null);
  assert.ok(!state.hands[1].includes(tile));
});

test('全部過牌：下一家摸牌', () => {
  const state = baseState();
  const tileId = state.hands[0][0];
  // 用一組確保只有出牌者有該牌的狀態；直接改寫其他家手牌避免有碰牌機會
  state.hands[0] = hand({ 10: 2, 0: 3, 1: 3, 2: 3, 3: 3, 4: 2 });
  state.hands[1] = hand({ 11: 3, 12: 3, 13: 3, 14: 3, 15: 3, 16: 1 });
  state.hands[2] = hand({ 17: 3, 18: 3, 19: 3, 20: 3, 21: 3, 22: 1 });
  state.hands[3] = hand({ 23: 3, 24: 3, 25: 3, 26: 3, 27: 3, 28: 1 });
  const first = state.hands[0].find((id) => getTileType(id) === 10);
  state.turn = 0;
  state.phase = 'discard';
  state.wall = createWall(makeRng(11)).slice(0, 10);
  discardTile(state, 0, first);
  assert.equal(state.phase, 'claiming');
  resolveClaims(state, { 1: 'pass', 2: 'pass', 3: 'pass' });
  assert.equal(state.phase, 'discard');
  assert.equal(state.turn, 1);
  assert.equal(state.hands[1].length, 17);
  assert.ok(state.drawnTileId != null);
});

test('胡牌優先於碰，且多家可胡時最近者優先', () => {
  const state = baseState();
  const tile = 30 * 4; // 白板的一張
  state.hands[0] = hand({ 30: 1, 0: 3, 1: 3, 2: 3, 3: 3, 4: 3, 5: 3 });
  state.wall = createWall(makeRng(21)).slice(0, 20);
  state.hands[1] = hand({ 6: 3, 7: 3, 8: 3, 9: 3, 10: 3, 11: 1 });
  state.hands[2] = hand({ 30: 1, 12: 3, 13: 3, 14: 3, 15: 3, 16: 3 }); // 摸到白板後 5 刻 + 白板對
  state.hands[3] = hand({ 30: 1, 19: 3, 20: 3, 21: 3, 22: 3, 23: 3 });
  // 手動放入 pendingClaim（因為兩家都只有一張白板，加入後成為眼睛）
  state.discards[0] = [tile];
  state.phase = 'claiming';
  state.pendingClaim = {
    discarder: 0,
    tileId: tile,
    tileType: 30,
    options: {
      1: { hu: false, peng: false, gang: false },
      2: { hu: true, peng: false, gang: false },
      3: { hu: true, peng: false, gang: false },
    },
    decisions: {},
    openedAt: 0,
    nextSeat: 1,
  };
  const outcome = resolveClaims(state, { 1: 'pass', 2: 'hu', 3: 'hu' });
  assert.equal(outcome.outcome, 'hu');
  assert.equal(outcome.seat, 2);
  assert.equal(state.result.winner, 2);
  assert.equal(state.result.winType, 'discard');
  assert.equal(state.result.from, 0);
  assert.equal(state.result.deltas[2], state.result.tai);
  assert.equal(state.result.deltas[0], -state.result.tai);
  assert.equal(state.result.deltas[1], 0);
  assert.equal(state.result.nextDealer, 1);
});

test('明槓補牌、暗槓與加槓', () => {
  // 明槓
  const s = baseState();
  s.hands[0] = hand({ 10: 1, 0: 3, 1: 3, 2: 3, 3: 3, 4: 3 });
  s.hands[1] = hand({ 10: 3, 5: 3, 6: 3, 7: 3, 8: 3, 9: 1 });
  s.hands[2] = hand({ 11: 3, 12: 3, 13: 3, 14: 3, 15: 3, 16: 1 });
  s.hands[3] = hand({ 17: 3, 18: 3, 19: 3, 20: 3, 21: 3, 22: 1 });
  s.turn = 0;
  s.phase = 'discard';
  s.wall = createWall(makeRng(32)).slice(0, 15);
  const t = s.hands[0].find((id) => getTileType(id) === 10);
  discardTile(s, 0, t);
  assert.equal(s.pendingClaim.options[1].gang, true);
  const wallBefore = s.wall.length;
  resolveClaims(s, { 1: 'gang', 2: 'pass', 3: 'pass' });
  assert.equal(s.phase, 'discard');
  assert.equal(s.turn, 1);
  assert.equal(s.melds[1][0].kind, 'gang');
  assert.equal(s.melds[1][0].from, 0);
  assert.equal(s.hands[1].length, 14);
  assert.equal(s.wall.length, wallBefore - 1);
  assert.equal(s.drawnFromKong, true);
  assert.ok(s.drawnTileId != null);

  // 暗槓
  const a = baseState();
  a.melds = [[], [], [], []];
  a.hands[0] = hand({ 5: 4, 0: 3, 1: 3, 2: 3, 3: 3, 4: 1 });
  a.turn = 0;
  a.phase = 'discard';
  a.wall = createWall(makeRng(36)).slice(0, 8);
  a.drawnTileId = a.hands[0].find((id) => getTileType(id) === 4);
  assert.deepEqual(getSelfActions(a, 0).angang, [5]);
  const w = a.wall.length;
  declareAnGang(a, 0, 5);
  assert.equal(a.melds[0][0].kind, 'angang');
  assert.equal(a.melds[0][0].concealed, true);
  assert.equal(a.wall.length, w - 1);
  assert.equal(a.drawnFromKong, true);
  assert.equal(a.phase, 'discard');
  assert.equal(a.hands[0].length, 14); // 17 - 4 + 1

  // 加槓
  const g = baseState();
  g.melds = [[{ kind: 'peng', tile: 7, concealed: false, from: 2 }], [], [], []];
  g.hands[0] = hand({ 7: 1, 0: 3, 1: 3, 2: 3, 3: 3, 4: 0 });
  // 上面的手牌是 13 張，補成一張摸牌
  g.hands[0].push(8 * 4);
  g.hands[0] = sortTiles(g.hands[0]);
  g.turn = 0;
  g.phase = 'discard';
  g.wall = createWall(makeRng(37)).slice(0, 8);
  g.drawnTileId = 8 * 4;
  assert.deepEqual(getSelfActions(g, 0).addGang, [7]);
  const gw = g.wall.length;
  declareAddGang(g, 0, 7);
  assert.equal(g.melds[0][0].kind, 'gang');
  assert.equal(g.melds[0][0].added, true);
  assert.equal(g.wall.length, gw - 1);
  assert.equal(g.drawnFromKong, true);
});

test('吃牌選項：同一色三種順子可能性，字牌不能吃', () => {
  const h = hand({ 2: 1, 3: 1, 5: 1, 6: 1, 27: 1 });
  const opts = getChowOptions(h, 4);
  assert.deepEqual(opts.map((o) => o.start).sort((a, b) => a - b), [2, 3, 4]);
  for (const o of opts) {
    assert.equal(o.start <= 4 && 4 <= o.start + 2, true);
    assert.equal(o.tiles.every((t) => h.some((id) => getTileType(id) === t)), true);
  }
  assert.deepEqual(getChowOptions(h, 27), []);
});

test('吃牌只限下家，且可選擇要湊成哪一副順子', () => {
  const state = baseState();
  state.hands[0] = hand({ 4: 1, 0: 3, 1: 3, 2: 3, 6: 3, 7: 3, 8: 1 });
  // 下家（座位 1）有 三萬、五萬，可吃四萬；座位 2 也有，但不得吃。
  state.hands[1] = hand({ 2: 1, 3: 1, 5: 1, 6: 1, 11: 3, 12: 3, 13: 3, 14: 2, 15: 1 });
  state.hands[2] = hand({ 2: 1, 3: 1, 16: 3, 17: 3, 18: 3, 19: 3, 20: 2, 21: 1 });
  state.hands[3] = hand({ 23: 3, 24: 3, 25: 3, 26: 3, 27: 3, 28: 1 });
  state.turn = 0;
  state.phase = 'discard';
  state.wall = createWall(makeRng(41)).slice(0, 12);
  const tile4 = state.hands[0].find((id) => getTileType(id) === 4);
  discardTile(state, 0, tile4);
  assert.equal(state.phase, 'claiming');
  assert.equal(state.pendingClaim.options[1].chow.length, 3);
  assert.equal(state.pendingClaim.options[2]?.chow?.length ?? 0, 0);
  assert.equal(state.pendingClaim.options[3]?.chow?.length ?? 0, 0);
  // 用「三萬、四萬、五萬」這組吃牌
  resolveClaims(state, { 1: { type: 'chow', start: 3 } });
  assert.equal(state.turn, 1);
  assert.equal(state.phase, 'discard');
  assert.equal(state.melds[1].length, 1);
  const meld = state.melds[1][0];
  assert.equal(meld.kind, 'chow');
  assert.deepEqual(meld.tiles, [3, 4, 5]);
  assert.equal(meld.tile, 3);
  assert.equal(state.hands[1].length, 14);
  assert.ok(!state.hands[1].some((id) => [3, 4, 5].includes(getTileType(id))));
  assert.equal(state.discards[0].length, 0);
  assert.equal(state.drawnTileId, null);
});

test('宣告優先順序：胡 > 槓 > 碰 > 吃', () => {
  // 以人工 pendingClaim 驗證「可胡者即使有碰／吃選項，仍以胡為優先」。
  const state = baseState();
  const tile = hand({ 30: 1 })[0];
  state.hands[0] = hand({ 30: 1, 0: 3, 1: 3, 2: 3, 3: 3, 4: 3, 5: 3 });
  state.wall = createWall(makeRng(43)).slice(0, 20);
  state.hands[1] = hand({ 30: 2, 6: 3, 7: 3, 8: 3, 9: 3, 10: 3 });
  state.hands[2] = hand({ 30: 1, 12: 3, 13: 3, 14: 3, 15: 3, 16: 3 }); // 摸到白板即胡
  state.hands[3] = hand({ 19: 3, 20: 3, 21: 3, 22: 3, 23: 3, 24: 1 });
  state.discards[0] = [tile];
  state.phase = 'claiming';
  state.pendingClaim = {
    discarder: 0,
    tileId: tile,
    tileType: 30,
    options: {
      1: { hu: false, peng: true, gang: false, chow: [] },
      2: { hu: true, peng: false, gang: false, chow: [] },
    },
    decisions: {},
    openedAt: 0,
    nextSeat: 1,
  };
  const out = resolveClaims(state, { 1: { type: 'peng' }, 2: { type: 'hu' } });
  assert.equal(out.outcome, 'hu');
  assert.equal(state.result.winner, 2);
  assert.equal(state.result.from, 0);
});

test('組隊模式不可胡隊友打出的牌，一般模式則可以', () => {
  const makeState = (teamMode) => {
    const s = createRound({ rng: makeRng(77) });
    s.teamMode = teamMode;
    s.melds = [[], [], [], []];
    s.turn = 0;
    s.phase = 'discard';
    s.wall = createWall(makeRng(78)).slice(0, 20);
    s.hands[0] = hand({ 30: 1, 5: 3, 6: 3, 7: 3, 8: 3, 9: 3 });
    s.hands[1] = hand({ 11: 3, 12: 3, 13: 3, 14: 3, 15: 3, 16: 1 });
    // 座位 2 是座位 0 的隊友；摸到／胡到白板即可成和
    s.hands[2] = hand({ 0: 3, 1: 3, 2: 3, 3: 3, 4: 3, 30: 1 });
    s.hands[3] = hand({ 17: 3, 18: 3, 19: 3, 20: 3, 21: 3, 22: 1 });
    const tile = s.hands[0].find((id) => getTileType(id) === 30);
    discardTile(s, 0, tile);
    return s;
  };
  const normal = makeState(false);
  assert.equal(normal.phase, 'claiming');
  assert.equal(normal.pendingClaim.options[2].hu, true);
  const team = makeState(true);
  // 隊友不能胡，因此沒有任何人可宣告，直接輪到座位 1 摸牌，而不是由座位 2 胡牌。
  assert.equal(team.pendingClaim, null);
  assert.equal(team.result, null);
  assert.equal(team.phase, 'discard');
  assert.equal(team.turn, 1);
  assert.equal(team.hands[1].length, 17);
});

test('牌牆摸完且無人胡牌時流局，莊家續莊', () => {
  const state = baseState();
  state.wall = [];
  state.melds = [[], [], [], []];
  state.turn = 0;
  state.phase = 'discard';
  state.hands[0] = hand({ 8: 1, 0: 3, 1: 3, 2: 3, 3: 3, 4: 3 });
  state.hands[1] = hand({ 11: 3, 12: 3, 13: 3, 14: 3, 15: 3, 16: 1 });
  state.hands[2] = hand({ 17: 3, 18: 3, 19: 3, 20: 3, 21: 3, 22: 1 });
  state.hands[3] = hand({ 23: 3, 24: 3, 25: 3, 26: 3, 27: 3, 28: 1 });
  const tile = state.hands[0].find((id) => getTileType(id) === 8);
  discardTile(state, 0, tile);
  if (state.phase === 'claiming') resolveClaims(state, { 1: 'pass', 2: 'pass', 3: 'pass' });
  assert.equal(state.phase, 'over');
  assert.equal(state.result.type, 'draw');
  assert.deepEqual(state.result.deltas, [0, 0, 0, 0]);
  assert.equal(state.result.nextDealer, state.dealer);
});

test('個人視圖隱藏其他家手牌與暗槓牌面', () => {
  const state = baseState();
  state.melds[1] = [{ kind: 'angang', tile: 4, concealed: true, from: 1 }];
  state.phase = 'discard';
  state.turn = 0;
  const mine = getPlayerView(state, 0);
  const theirs = getPlayerView(state, 1);
  assert.equal(mine.hand.length, 17);
  assert.equal(theirs.hand.length, 16);
  assert.notDeepEqual(mine.hand, theirs.hand);
  assert.equal(mine.melds[1][0].tile, null);
  assert.deepEqual(mine.melds[1][0].tiles, [null, null, null, null]);
  assert.equal(theirs.melds[1][0].tile, 4);
  assert.ok(!('wall' in mine));
  assert.ok(!JSON.stringify(mine).includes('"wall"'));
});

function simulateRound(seed) {
  const rng = makeRng(seed);
  const state = createRound({ dealer: Math.floor(rng() * 4), rng });
  let steps = 0;
  let discards = 0;
  let claims = 0;
  while (state.phase !== 'over' && steps < 2000) {
    steps++;
    if (state.phase === 'discard') {
      const seat = state.turn;
      // 手牌張數不變量：輪到玩家動作時（尚未打出），手牌必為 17 - 3 × 副露數。
      // 碰牌不補牌、槓牌補一張，兩者在動作完成後都剛好符合這個數字。
      const expected = 17 - 3 * state.melds[seat].length;
      assert.equal(
        state.hands[seat].length,
        expected,
        `hand size invariant broken (seed ${seed}, step ${steps}, seat ${seat}, melds ${state.melds[seat].length}, drawn ${state.drawnTileId})`,
      );
      const action = chooseSelfAction(state, seat, { rng });
      if (action.type === 'hu') declareHu(state, seat);
      else if (action.type === 'angang') declareAnGang(state, seat, action.tileType);
      else if (action.type === 'addgang') declareAddGang(state, seat, action.tileType);
      else {
        discardTile(state, seat, action.tileId);
        discards++;
      }
    } else if (state.phase === 'claiming') {
      const decisions = {};
      for (const key of Object.keys(state.pendingClaim.options)) {
        decisions[Number(key)] = chooseClaim(state, Number(key), { rng });
      }
      const out = resolveClaims(state, decisions);
      if (out.outcome !== 'pass') claims++;
    }
    assert.ok(tileConservation(state), `tile conservation failed (seed ${seed}, step ${steps})`);
    if (state.phase === 'over') {
      assert.equal(state.result.deltas.reduce((a, b) => a + b, 0), 0);
    }
  }
  assert.equal(state.phase, 'over', `round did not terminate within ${steps} steps (seed ${seed})`);
  return { state, steps, discards, claims };
}

test('AI 全自動模擬 400 局：不卡局、牌數守恆、分數零和', (t) => {
  let wins = 0;
  let draws = 0;
  let zimo = 0;
  let maxSteps = 0;
  let totalClaims = 0;
  for (let seed = 1; seed <= 400; seed++) {
    const { state, steps, claims } = simulateRound(seed * 7919 + 13);
    maxSteps = Math.max(maxSteps, steps);
    totalClaims += claims;
    if (state.result.type === 'win') {
      wins++;
      if (state.result.winType === 'zimo') zimo++;
    } else draws++;
    // 無論誰贏，分數都要零和
    assert.equal(state.result.deltas.reduce((a, b) => a + b, 0), 0);
    if (state.result.type === 'win') {
      assert.ok(state.result.tai >= 1);
      assert.ok(state.result.breakdown.length >= 1);
    }
  }
  t.diagnostic(`400 局：${wins} 勝（自摸 ${zimo}）、${draws} 流局、${totalClaims} 次宣告、最多 ${maxSteps} 步`);
  assert.equal(wins + draws, 400);
  assert.ok(wins >= 40, `expected a healthy win rate, got ${wins}/400`);
  assert.ok(totalClaims > 20, `expected some claims, got ${totalClaims}`);
  assert.ok(maxSteps < 600, `unexpectedly long round: ${maxSteps} steps`);
});
