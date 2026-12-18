import { isJapanWinningHand, isJapanTenpai, scoreJapanHand } from './japan.mjs';

/**
 * 摸魚三缺一 · Q雀麻將館 規則引擎
 * ------------------------------------------------------------
 * 本引擎採用台灣 16 張牌的基本架構：每人 16 張、莊家 17 張，
 * 五副面子（刻子或順子）加一對眼睛；另有特殊和牌「十三幺」。
 * 吃只限上家，碰槓不限；支援 2v2 組隊與大牌學堂的好運摸牌。
 * 另以 ruleSet:'japan' 支援日本 13 張（四面子一對＋役／番／立直），
 * 兩種規則都可設定「最低胡牌分數」（minScore：台／番）。
 * 所有函式都是同步、可序列化的；伺服器與測試共用同一份規則。
 */

export const SEAT_WINDS = ['東', '南', '西', '北'];
export const WINDS = ['東', '南', '西', '北'];
export const DRAGONS = ['中', '發', '白'];
export const SUIT_NAMES = ['萬', '筒', '條'];
export const NUMERALS = ['一', '二', '三', '四', '五', '六', '七', '八', '九'];
export const TILE_NAMES = Object.freeze(
  Array.from({ length: 34 }, (_, t) => {
    if (t < 9) return `${NUMERALS[t]}萬`;
    if (t < 18) return `${NUMERALS[t - 9]}筒`;
    if (t < 27) return `${NUMERALS[t - 18]}條`;
    if (t < 31) return WINDS[t - 27] + '風';
    return DRAGONS[t - 31];
  }),
);
export const TOTAL_TILES = 136;

export class GameError extends Error {
  constructor(message, code = 'INVALID_ACTION') {
    super(message);
    this.name = 'GameError';
    this.code = code;
  }
}

export function getTileType(tileId) {
  return Math.floor(tileId / 4);
}

export function tileName(tileIdOrType, isType = false) {
  const t = isType ? tileIdOrType : getTileType(tileIdOrType);
  return TILE_NAMES[t] ?? '？';
}

export function sortTiles(ids) {
  return [...ids].sort((a, b) => getTileType(a) - getTileType(b) || a - b);
}

export function seatWind(seat) {
  return SEAT_WINDS[((seat % 4) + 4) % 4];
}

export function teamOf(seat) {
  return ((seat % 4) + 4) % 4 % 2;
}

export function makeRng(seed = Date.now()) {
  let s = (Number(seed) >>> 0) || 0x9e3779b9;
  return () => {
    s += 0x6d2b79f5;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle(array, rng = Math.random) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

export function createWall(rng = Math.random) {
  return shuffle(
    Array.from({ length: TOTAL_TILES }, (_, i) => i),
    rng,
  );
}

function emitEvent(state, event) {
  state.eventSeq = (state.eventSeq || 0) + 1;
  state.event = { ...event, seq: state.eventSeq };
}

function addLog(state, text, tone = 'info') {
  state.logs = state.logs || [];
  state.logs.push({ text, tone, seq: state.eventSeq || 0 });
  if (state.logs.length > 20) state.logs.splice(0, state.logs.length - 20);
}

export function countTypes(tiles) {
  const counts = new Array(34).fill(0);
  for (const id of tiles) counts[getTileType(id)]++;
  return counts;
}

/** 移除手牌中指定牌型的 count 張，回傳新陣列（不動原陣列）。 */
export function withoutTiles(hand, type, count) {
  let removed = 0;
  const rest = [];
  for (const id of hand) {
    if (removed < count && getTileType(id) === type) removed++;
    else rest.push(id);
  }
  if (removed !== count) throw new GameError('手牌數量不足，無法執行此動作。');
  return rest;
}

/** 快速判斷：取出眼睛後，剩下的是否能全部組成面子。 */
function canFormSets(counts, start, setsLeft) {
  let t = start;
  while (t < 34 && counts[t] === 0) t++;
  if (t >= 34) return setsLeft === 0;
  if (setsLeft === 0) return false;

  if (counts[t] >= 3) {
    counts[t] -= 3;
    const ok = canFormSets(counts, t, setsLeft - 1);
    counts[t] += 3;
    if (ok) return true;
  }
  if (t < 27 && t % 9 <= 6 && counts[t + 1] > 0 && counts[t + 2] > 0) {
    counts[t]--;
    counts[t + 1]--;
    counts[t + 2]--;
    const ok = canFormSets(counts, t, setsLeft - 1);
    counts[t]++;
    counts[t + 1]++;
    counts[t + 2]++;
    if (ok) return true;
  }
  return false;
}

/** 十三幺需要的 13 種么九與字牌：一萬、九萬、一筒、九筒、一條、九條、東南西北中發白。 */
export const ORPHAN_TYPES = Object.freeze([0, 8, 9, 17, 18, 26, 27, 28, 29, 30, 31, 32, 33]);

/**
 * 十六張版十三幺：沒有任何副露，17 張牌全部是么九與字牌，
 * 且 13 種么九／字牌每種至少一張（其餘四張可重複任一么九或字牌）。
 */
export function isThirteenOrphans(hand, meldCount = 0) {
  if (meldCount !== 0 || hand.length !== 17) return false;
  const counts = countTypes(hand);
  let orphanTotal = 0;
  for (const t of ORPHAN_TYPES) {
    if (counts[t] < 1) return false;
    orphanTotal += counts[t];
  }
  return orphanTotal === 17;
}

/**
 * 判斷是否和牌：五副面子（刻子或順子）加一對眼睛，或特殊和牌「十三幺」。
 * 採台灣 16 張麻雀規則，順子只能由同一花色連續三張組成。
 */
export function isWinningHand(hand, meldCount = 0, ruleSet = 'taiwan') {
  if (ruleSet === 'japan') return isJapanWinningHand(hand, meldCount);
  if (isThirteenOrphans(hand, meldCount)) return true;
  const setsNeeded = 5 - meldCount;
  if (setsNeeded < 0 || hand.length !== setsNeeded * 3 + 2) return false;
  const counts = countTypes(hand);
  for (let pair = 0; pair < 34; pair++) {
    if (counts[pair] < 2) continue;
    counts[pair] -= 2;
    const ok = canFormSets(counts, 0, setsNeeded);
    counts[pair] += 2;
    if (ok) return true;
  }
  return false;
}

function collectSetPlans(counts, start, setsLeft, acc, out) {
  let t = start;
  while (t < 34 && counts[t] === 0) t++;
  if (t >= 34) {
    if (setsLeft === 0) out.push(acc.map((s) => ({ ...s })));
    return;
  }
  if (setsLeft === 0 || out.length >= 160) return;

  if (counts[t] >= 3) {
    counts[t] -= 3;
    acc.push({ kind: 'triplet', tile: t });
    collectSetPlans(counts, t, setsLeft - 1, acc, out);
    acc.pop();
    counts[t] += 3;
  }
  if (t < 27 && t % 9 <= 6 && counts[t + 1] > 0 && counts[t + 2] > 0) {
    counts[t]--;
    counts[t + 1]--;
    counts[t + 2]--;
    acc.push({ kind: 'sequence', tile: t });
    collectSetPlans(counts, t, setsLeft - 1, acc, out);
    acc.pop();
    counts[t]++;
    counts[t + 1]++;
    counts[t + 2]++;
  }
}

/**
 * 找出合法的眼睛與面子組合（若有多種拆法，優先採用刻子較多、
 * 且字牌刻子較多的一種，讓碰碰胡、三元牌與風刻能正確計台）。
 * 回傳 { pair, sets:[{kind, tile}], triplets, tripletsOnly, meldCount, alternatives }
 */
export function decomposeWinningHand(hand, meldCount = 0, ruleSet = 'taiwan') {
  const setsNeeded = (ruleSet === 'japan' ? 4 : 5) - meldCount;
  if (setsNeeded < 0 || hand.length !== setsNeeded * 3 + 2) return null;
  const counts = countTypes(hand);
  const plans = [];
  for (let pair = 0; pair < 34; pair++) {
    if (counts[pair] < 2) continue;
    counts[pair] -= 2;
    const setsList = [];
    collectSetPlans(counts, 0, setsNeeded, [], setsList);
    counts[pair] += 2;
    for (const sets of setsList) plans.push({ pair, sets });
  }
  if (plans.length === 0) return null;
  let best = plans[0];
  let bestScore = -Infinity;
  for (const plan of plans) {
    const triplets = plan.sets.filter((s) => s.kind === 'triplet');
    const score = triplets.length * 10 + triplets.filter((s) => s.tile >= 27).length * 4;
    if (score > bestScore) {
      bestScore = score;
      best = plan;
    }
  }
  const triplets = best.sets.filter((s) => s.kind === 'triplet').map((s) => s.tile);
  return {
    pair: best.pair,
    sets: best.sets,
    triplets,
    tripletsOnly: best.sets.every((s) => s.kind === 'triplet'),
    meldCount,
    alternatives: plans.length,
  };
}

/** 列出加牌後可組成的順子選項（吃牌用）。tileType 為被吃的那張牌。 */
export function getChowOptions(hand, tileType) {
  if (tileType >= 27) return [];
  const counts = countTypes(hand);
  const rank = tileType % 9;
  const base = tileType - rank;
  const out = [];
  const add = (start, needs) => {
    if (needs.every((t) => counts[t] > 0)) {
      out.push({
        start,
        tiles: needs,
        label: [0, 1, 2].map((i) => TILE_NAMES[start + i]).join(''),
      });
    }
  };
  if (rank <= 6) add(base + rank, [tileType + 1, tileType + 2]);
  if (rank >= 1 && rank <= 7) add(base + rank - 1, [tileType - 1, tileType + 1]);
  if (rank >= 2) add(base + rank - 2, [tileType - 2, tileType - 1]);
  return out;
}

/** 建立新的一局，並由莊家取得第 17 張牌。 */
export function createRound({
  dealer = 0,
  handNo = 1,
  scores = [0, 0, 0, 0],
  teamMode = false,
  rng = Math.random,
  roundWind = 0,
  ruleSet = 'taiwan',
  minScore = null,
} = {}) {
  const d = ((dealer % 4) + 4) % 4;
  const rule = ruleSet === 'japan' ? 'japan' : 'taiwan';
  const threshold = minScore == null ? (rule === 'japan' ? 1 : 0) : Math.max(0, Math.floor(Number(minScore) || 0));
  const wall = createWall(rng);
  const hands = [[], [], [], []];
  const dealCount = rule === 'japan' ? 13 : 16;
  for (let round = 0; round < dealCount; round++) {
    for (let s = 0; s < 4; s++) hands[s].push(wall.shift());
  }
  hands.forEach((h) => sortTiles(h));
  const state = {
    handNo,
    dealer: d,
    roundWind,
    teamMode: !!teamMode,
    ruleSet: rule,
    minScore: threshold,
    riichi: [false, false, false, false],
    wall,
    hands,
    melds: [[], [], [], []],
    discards: [[], [], [], []],
    scores: Array.isArray(scores) ? [...scores] : [0, 0, 0, 0],
    turn: d,
    phase: 'discard',
    drawnTileId: null,
    drawnFromKong: false,
    lastDiscard: null,
    discardCount: 0,
    pendingClaim: null,
    eventSeq: 0,
    event: null,
    logs: [],
    result: null,
  };
  drawTile(state, d, { fromTail: false, silent: true });
  state.drawnFromKong = false;
  emitEvent(state, { type: 'deal', dealer: d });
  addLog(state, `新一局開始，${seatWind(d)}家坐莊，牌牆 ${state.wall.length} 張。`, 'info');
  return state;
}

function drawTile(state, seat, { fromTail = false } = {}) {
  if (state.wall.length === 0) return null;
  if (state.itemDrawWish && state.itemDrawWish.seat === seat) {
    const wish = state.itemDrawWish;
    state.itemDrawWish = null;
    const wishIdx = state.wall.findIndex((id) => getTileType(id) === wish.type);
    if (wishIdx >= 0) {
      const [wished] = state.wall.splice(wishIdx, 1);
      state.hands[seat].push(wished);
      sortTilesInPlace(state.hands[seat]);
      state.drawnTileId = wished;
      state.turn = seat;
      state.phase = 'discard';
      state.pendingClaim = null;
      state.drawnFromKong = false;
      emitEvent(state, { type: 'wish', seat, tileType: wish.type, tileId: wished });
      addLog(state, `${seatWind(seat)}家的召喚書生效：摸到 ${TILE_NAMES[wish.type]}！`, 'info');
      return wished;
    }
  }
  const id = fromTail ? state.wall.pop() : state.wall.shift();
  state.hands[seat].push(id);
  sortTilesInPlace(state.hands[seat]);
  state.drawnTileId = id;
  state.turn = seat;
  state.phase = 'discard';
  state.pendingClaim = null;
  return id;
}

function sortTilesInPlace(ids) {
  ids.sort((a, b) => getTileType(a) - getTileType(b) || a - b);
  return ids;
}

/**
 * 大牌學堂／簡易模式的好運摸牌：
 * 先依課程佇列（drawQueue）找牌；佇列用完後，再找手牌仍缺少的目標牌。
 * 若牌牆已經沒有目標牌，還可從明星手牌或牌河「好運回收」同款牌並交換一張牌牆牌，
 * 全程維持 136 張牌守恆。
 */
function nextLessonDrawType(state, seat) {
  const lesson = state.lesson;
  if (!lesson || lesson.seat !== seat) return null;
  while (Array.isArray(lesson.drawQueue) && lesson.drawQueue.length > 0) {
    const wanted = lesson.drawQueue.shift();
    if (state.wall.some((id) => getTileType(id) === wanted)) return wanted;
  }
  if (state.wall.length === 0 || !Array.isArray(lesson.targetCounts)) return null;
  if (Array.isArray(lesson.targetCounts)) {
    const counts = countTypes(state.hands[seat]);
    // 先摸牌牆裡現成的目標牌；若牌牆沒有，再看明星手牌與牌河裡有沒有能「好運回收」的同款牌。
    for (let t = 0; t < 34; t++) {
      if (counts[t] < lesson.targetCounts[t] && state.wall.some((id) => getTileType(id) === t)) {
        return t;
      }
    }
    for (let t = 0; t < 34; t++) {
      if (counts[t] >= lesson.targetCounts[t]) continue;
      const inOtherHand = state.hands.some((h, s) => s !== seat && h.some((id) => getTileType(id) === t));
      const inDiscards = state.discards.some((d) => d.some((id) => getTileType(id) === t));
      if (inOtherHand || inDiscards) return t;
    }
  }
  return null;
}

function drawLessonTile(state, seat) {
  const wanted = nextLessonDrawType(state, seat);
  if (wanted == null) return false;
  for (let i = state.wall.length - 1; i >= 0; i--) {
    if (getTileType(state.wall[i]) !== wanted) continue;
    const id = state.wall.splice(i, 1)[0];
    state.hands[seat].push(id);
    sortTilesInPlace(state.hands[seat]);
    state.drawnTileId = id;
    state.turn = seat;
    state.phase = 'discard';
    state.pendingClaim = null;
    state.drawnFromKong = false;
    return true;
  }
  // 進階好運：牌牆裡已經沒有這張牌（例如玩家不小心把必要牌打掉了）。
  // 從明星手牌或牌河找回一張同款牌，並用牌牆最前面的一張替換，維持四家張數與 136 張守恆。
  if (state.wall.length === 0) return false;
  let foundId = null;
  let holder = null;
  for (let s = 0; s < 4 && foundId == null; s++) {
    if (s === seat) continue;
    const list = state.hands[s];
    const idx = list.findIndex((id) => getTileType(id) === wanted);
    if (idx >= 0) {
      foundId = list.splice(idx, 1)[0];
      holder = { kind: 'hand', seat: s };
    }
  }
  if (foundId == null) {
    for (let s = 0; s < 4 && foundId == null; s++) {
      const list = state.discards[s];
      const idx = list.findIndex((id) => getTileType(id) === wanted);
      if (idx >= 0) {
        foundId = list.splice(idx, 1)[0];
        holder = { kind: 'discard', seat: s };
      }
    }
  }
  if (foundId == null) return false;
  const replacement = state.wall.shift();
  if (holder.kind === 'hand') {
    state.hands[holder.seat].push(replacement);
    sortTilesInPlace(state.hands[holder.seat]);
  } else {
    state.discards[holder.seat].push(replacement);
  }
  state.hands[seat].push(foundId);
  sortTilesInPlace(state.hands[seat]);
  state.drawnTileId = foundId;
  state.turn = seat;
  state.phase = 'discard';
  state.pendingClaim = null;
  state.drawnFromKong = false;
  return true;
}

function drawNext(state, seat) {
  let s = seat;
  let skipped = 0;
  while (state.itemSkipDraw && state.itemSkipDraw[s] && skipped < 4) {
    state.itemSkipDraw[s] = 0;
    emitEvent(state, { type: 'skip', seat: s });
    addLog(state, `${seatWind(s)}家被定身書定住，跳過一次摸牌！`, 'info');
    s = (s + 1) % 4;
    skipped++;
  }
  state.turn = s;
  state.drawnTileId = null;
  state.drawnFromKong = false;
  if (drawLessonTile(state, s)) return true;
  const id = drawTile(state, s, { fromTail: false });
  if (id === null) {
    finishExhaustiveDraw(state);
    return false;
  }
  state.drawnFromKong = false;
  return true;
}

function replacementDraw(state, seat) {
  state.drawnTileId = null;
  const id = drawTile(state, seat, { fromTail: true });
  if (id === null) {
    finishExhaustiveDraw(state);
    return false;
  }
  state.drawnFromKong = true;
  return true;
}

function ruleSetOf(state) {
  return state?.ruleSet === 'japan' ? 'japan' : 'taiwan';
}

function thresholdOf(state) {
  const n = Number(state?.minScore);
  return Number.isFinite(n) ? Math.max(0, Math.floor(n)) : 0;
}

function ruleUnit(ruleSet) {
  return ruleSet === 'japan' ? '番' : '台';
}

function evaluateZimoWin(state, seat) {
  const rule = ruleSetOf(state);
  const hand = state.hands[seat];
  const meldCount = state.melds[seat].length;
  if (!isWinningHand(hand, meldCount, rule)) return { score: null, ok: false, reason: '目前的手牌尚未成胡。' };
  try {
    const score = scoreHand(state, {
      winner: seat,
      winType: 'zimo',
      winningTile: state.drawnTileId != null ? getTileType(state.drawnTileId) : null,
    });
    const threshold = thresholdOf(state);
    const unit = ruleUnit(rule);
    if (rule === 'japan' && (!score.breakdown?.length || score.tai <= 0)) {
      return { score, ok: false, reason: score.reason || '沒有役（日本麻雀需要有役才能胡牌）' };
    }
    if (score.tai < threshold) {
      return { score, ok: false, reason: `未達到最低 ${threshold} ${unit}（目前 ${score.tai} ${unit}）。` };
    }
    return { score, ok: true, reason: '' };
  } catch (err) {
    return { score: null, ok: false, reason: err?.message || '目前的手牌尚未成胡。' };
  }
}

function evaluateRonWin(state, seat, tileId, tileType, fromSeat) {
  const rule = ruleSetOf(state);
  if (!isWinningHand([...state.hands[seat], tileId], state.melds[seat].length, rule)) {
    return { ok: false, score: null };
  }
  const temp = { ...state, hands: state.hands.map((h, i) => (i === seat ? [...h, tileId] : h)) };
  try {
    const score = scoreHand(temp, { winner: seat, winType: 'discard', from: fromSeat, winningTile: tileType });
    const threshold = thresholdOf(state);
    const unit = ruleUnit(rule);
    if (rule === 'japan' && (!score.breakdown?.length || score.tai <= 0)) {
      return { ok: false, score, reason: score.reason || '沒有役（日本麻雀需要有役才能胡牌）' };
    }
    if (score.tai < threshold) {
      return { ok: false, score, reason: `未達到最低 ${threshold} ${unit}（目前 ${score.tai} ${unit}）。` };
    }
    return { ok: true, score };
  } catch (err) {
    return { ok: false, score: null, reason: err?.message };
  }
}

/** 目前玩家可宣告的動作：自摸、暗槓、加槓、立直（日本）；並受最低胡牌分數門檻限制。 */
export function getSelfActions(state, seat) {
  const empty = { canHu: false, angang: [], addGang: [], riichi: false, huReason: '' };
  if (!state || state.phase !== 'discard' || state.turn !== seat) return empty;
  const hand = state.hands[seat];
  const meldCount = state.melds[seat].length;
  const counts = countTypes(hand);
  const angang = [];
  const addGang = [];
  if (state.wall.length > 0) {
    for (let t = 0; t < 34; t++) if (counts[t] === 4) angang.push(t);
    for (const meld of state.melds[seat]) {
      if (meld.kind === 'peng' && counts[meld.tile] > 0) addGang.push(meld.tile);
    }
  }
  const winEval = evaluateZimoWin(state, seat);
  let canRiichi = false;
  if (
    state.ruleSet === 'japan' &&
    state.wall.length > 0 &&
    !(state.riichi && state.riichi[seat]) &&
    state.melds[seat].every((m) => m.kind === 'angang')
  ) {
    const seen = new Set();
    for (const id of hand) {
      const t = getTileType(id);
      if (seen.has(t)) continue;
      seen.add(t);
      const rest = withoutTiles(hand, t, 1);
      if (isJapanTenpai(rest, meldCount)) { canRiichi = true; break; }
    }
  }
  return {
    canHu: !!winEval.ok,
    angang,
    addGang,
    riichi: canRiichi,
    huReason: winEval.ok ? '' : winEval.reason,
  };
}

/** 日本麻將：門前清、聽牌時可宣告立直（+1 番，簡化版不強制摸切／不計裏寶牌）。 */
export function declareRiichi(state, seat) {
  if (!state || state.ruleSet !== 'japan') throw new GameError('立直只限日本麻將玩法。');
  if (state.phase !== 'discard' || state.turn !== seat) throw new GameError('現在不能立直。');
  if (state.riichi && state.riichi[seat]) throw new GameError('你已經立直了。');
  if (state.melds[seat].some((m) => m.kind !== 'angang')) throw new GameError('立直只限門前清（不可有吃、碰、明槓）。');
  const actions = getSelfActions(state, seat);
  if (!actions.riichi) throw new GameError('尚未聽牌，不能立直。');
  state.riichi[seat] = true;
  emitEvent(state, { type: 'riichi', seat });
  addLog(state, `${seatWind(seat)}家宣告立直！`, 'claim');
  return { outcome: 'riichi', seat };
}

/**
 * 取得打出一張牌後，其他家可宣告的選項。吃牌只開放給出牌者的下家；
 * 組隊模式下，不能胡隊友打出的牌（仍可碰、槓、吃），避免團隊分數互相抵銷。
 */
export function computeClaimOptions(hand, melds, tileType, wallCount, canChow = false, allowHu = true, ruleSet = 'taiwan') {
  const counts = countTypes(hand);
  return {
    hu: allowHu && isWinningHand([...hand, tileType * 4], melds.length, ruleSet),
    peng: counts[tileType] >= 2,
    gang: counts[tileType] >= 3 && wallCount > 0,
    chow: canChow ? getChowOptions(hand, tileType) : [],
  };
}

/**
 * 打出一張牌。若其他家有碰／槓／胡的機會，會進入 claiming 階段；
 * 否則自動輪到下一家摸牌。時間、託管與否由伺服器控制。
 */
export function discardTile(state, seat, tileId) {
  if (!state || state.phase !== 'discard') throw new GameError('現在不是出牌時間。');
  if (state.turn !== seat) throw new GameError('還沒有輪到你。');
  const hand = state.hands[seat];
  const idx = hand.indexOf(tileId);
  if (idx === -1) throw new GameError('這張牌不在你的手牌中。');
  if (state.drawnTileId === tileId) state.drawnTileId = null;
  const [tile] = hand.splice(idx, 1);
  const tileType = getTileType(tile);
  state.discards[seat].push(tile);
  state.lastDiscard = { seat, tileId: tile, tileType };
  state.drawnTileId = null;
  state.drawnFromKong = false;
  state.discardCount++;
  emitEvent(state, { type: 'discard', seat, tileType, tileId: tile });
  addLog(state, `${seatWind(seat)}家打出 ${TILE_NAMES[tileType]}。`, 'discard');

  if (state.itemNoClaimSeat === seat) {
    // 封口書：對手不能吃、碰、槓、胡這張牌；直接輪到下一家。
    state.itemNoClaimSeat = null;
    emitEvent(state, { type: 'guard', seat });
    addLog(state, `${seatWind(seat)}家的封口書生效，對手不能宣告這張牌。`, 'info');
    drawNext(state, (seat + 1) % 4);
    return { phase: state.phase };
  }

  const options = {};
  let hasAny = false;
  for (let k = 1; k < 4; k++) {
    const s = (seat + k) % 4;
    const o = computeClaimOptions(
      state.hands[s],
      state.melds[s],
      tileType,
      state.wall.length,
      k === 1, // 只有下家可以吃上家的牌
      !state.teamMode || s % 2 !== seat % 2, // 組隊模式不可胡隊友打出的牌
      state.ruleSet || 'taiwan',
    );
    if (o.hu) {
      // 形狀可胡，但仍要通過日本麻雀的「有役」與最低番／台門檻。
      const qualified = evaluateRonWin(state, s, tile, tileType, seat);
      if (!qualified.ok) o.hu = false;
    }
    if (o.hu || o.peng || o.gang || o.chow.length > 0) {
      options[s] = o;
      hasAny = true;
    }
  }
  if (hasAny) {
    state.phase = 'claiming';
    state.pendingClaim = {
      discarder: seat,
      tileId: tile,
      tileType,
      options,
      decisions: {},
      openedAt: 0,
      nextSeat: (seat + 1) % 4,
    };
    return { phase: 'claiming' };
  }
  drawNext(state, (seat + 1) % 4);
  return { phase: state.phase };
}

function normalizeClaimChoice(raw, opts) {
  if (raw == null) return { type: 'pass' };
  const choice = typeof raw === 'string' ? { type: raw } : raw;
  const type = choice.type || choice.action || 'pass';
  if (type === 'hu' && opts.hu) return { type: 'hu' };
  if (type === 'gang' && opts.gang) return { type: 'gang' };
  if (type === 'peng' && opts.peng) return { type: 'peng' };
  if (type === 'chow' && Array.isArray(opts.chow) && opts.chow.length > 0) {
    const start = choice.start ?? choice.chowStart ?? null;
    const candidate = start == null ? opts.chow[0] : opts.chow.find((c) => c.start === start);
    if (candidate) return { type: 'chow', start: candidate.start, tiles: candidate.tiles };
  }
  return { type: 'pass' };
}

/**
 * 統整所有家對上一張打牌的宣告。優先順序：胡 > 槓 > 碰 > 吃 > 過。
 * 多家可胡時，以離出牌者最近的一家優先；吃牌只限出牌者的下家。
 */
export function resolveClaims(state, decisions = {}) {
  const pc = state.pendingClaim;
  if (!pc || state.phase !== 'claiming') throw new GameError('目前沒有待處理的宣告。');
  const judged = {};
  for (const key of Object.keys(pc.options)) {
    const seat = Number(key);
    const raw = decisions[seat] ?? decisions[key] ?? pc.decisions[seat] ?? 'pass';
    judged[seat] = normalizeClaimChoice(raw, pc.options[key]);
  }

  const discarder = pc.discarder;
  const tile = pc.tileId;
  const tileType = pc.tileType;

  // 1) 胡牌
  for (let k = 1; k < 4; k++) {
    const s = (discarder + k) % 4;
    if (judged[s]?.type === 'hu') {
      const stolen = state.discards[discarder].pop();
      state.hands[s].push(stolen ?? tile);
      sortTilesInPlace(state.hands[s]);
      state.pendingClaim = null;
      state.lastDiscard = null;
      state.drawnTileId = null;
      state.drawnFromKong = false;
      finishWin(state, {
        winner: s,
        from: discarder,
        winType: 'discard',
        winningTile: tileType,
        winningTileId: stolen ?? tile,
      });
      return { outcome: 'hu', seat: s };
    }
  }

  // 2) 槓 > 碰 > 吃
  let claimant = null;
  for (const kind of ['gang', 'peng', 'chow']) {
    for (let k = 1; k < 4 && !claimant; k++) {
      const s = (discarder + k) % 4;
      if (judged[s]?.type === kind) claimant = { seat: s, kind, choice: judged[s] };
    }
    if (claimant) break;
  }
  if (claimant) {
    const s = claimant.seat;
    state.discards[discarder].pop();
    state.lastDiscard = null;
    state.pendingClaim = null;
    state.drawnTileId = null;
    state.drawnFromKong = false;
    state.turn = s;
    state.phase = 'discard';
    if (claimant.kind === 'gang') {
      state.hands[s] = withoutTiles(state.hands[s], tileType, 3);
      state.melds[s].push({
        kind: 'gang',
        tile: tileType,
        tiles: [tileType, tileType, tileType, tileType],
        concealed: false,
        from: discarder,
      });
      emitEvent(state, { type: 'gang', seat: s, tileType, from: discarder });
      addLog(state, `${seatWind(s)}家明槓 ${TILE_NAMES[tileType]}！`, 'claim');
      replacementDraw(state, s);
    } else if (claimant.kind === 'peng') {
      state.hands[s] = withoutTiles(state.hands[s], tileType, 2);
      state.melds[s].push({
        kind: 'peng',
        tile: tileType,
        tiles: [tileType, tileType, tileType],
        concealed: false,
        from: discarder,
      });
      emitEvent(state, { type: 'peng', seat: s, tileType, from: discarder });
      addLog(state, `${seatWind(s)}家碰了 ${TILE_NAMES[tileType]}！`, 'claim');
    } else {
      const { start, tiles } = claimant.choice;
      for (const t of tiles) state.hands[s] = withoutTiles(state.hands[s], t, 1);
      state.melds[s].push({
        kind: 'chow',
        tile: start,
        tiles: [start, start + 1, start + 2],
        concealed: false,
        from: discarder,
      });
      emitEvent(state, { type: 'chow', seat: s, tileType, from: discarder, start });
      addLog(
        state,
        `${seatWind(s)}家吃了 ${TILE_NAMES[tileType]}，湊成 ${[0, 1, 2].map((i) => TILE_NAMES[start + i]).join('、')}。`,
        'claim',
      );
    }
    return { outcome: claimant.kind, seat: s };
  }

  // 3) 全部過牌，下一家摸牌
  state.pendingClaim = null;
  drawNext(state, pc.nextSeat);
  return { outcome: 'pass' };
}

/** 自摸胡牌。 */
export function declareHu(state, seat) {
  if (state.phase !== 'discard' || state.turn !== seat) throw new GameError('現在不能自摸。');
  const actions = getSelfActions(state, seat);
  if (!actions.canHu) throw new GameError(actions.huReason || '目前的手牌尚未成胡。');
  const winningId = state.drawnTileId ?? state.hands[seat][state.hands[seat].length - 1];
  finishWin(state, {
    winner: seat,
    from: null,
    winType: 'zimo',
    winningTile: getTileType(winningId),
    winningTileId: winningId,
  });
  return { outcome: 'hu', seat };
}

/** 暗槓：手中四張相同的牌，蓋起後補一張牌。 */
export function declareAnGang(state, seat, tileType) {
  if (state.phase !== 'discard' || state.turn !== seat) throw new GameError('現在不能暗槓。');
  if (state.wall.length === 0) throw new GameError('牌牆已盡，無法補牌。');
  const actions = getSelfActions(state, seat);
  if (!actions.angang.includes(tileType)) throw new GameError('手中沒有四張相同的牌。');
  state.hands[seat] = withoutTiles(state.hands[seat], tileType, 4);
  state.melds[seat].push({
    kind: 'angang',
    tile: tileType,
    tiles: [tileType, tileType, tileType, tileType],
    concealed: true,
    from: seat,
  });
  state.drawnTileId = null;
  emitEvent(state, { type: 'angang', seat, tileType });
  addLog(state, `${seatWind(seat)}家暗槓四張 ${TILE_NAMES[tileType]}！`, 'claim');
  replacementDraw(state, seat);
  return { outcome: 'angang', seat };
}

/** 加槓：已碰出的刻子，手上再摸到第四張時可以加槓。 */
export function declareAddGang(state, seat, tileType) {
  if (state.phase !== 'discard' || state.turn !== seat) throw new GameError('現在不能加槓。');
  if (state.wall.length === 0) throw new GameError('牌牆已盡，無法補牌。');
  const actions = getSelfActions(state, seat);
  if (!actions.addGang.includes(tileType)) throw new GameError('目前不能加槓這張牌。');
  const meld = state.melds[seat].find((m) => m.kind === 'peng' && m.tile === tileType);
  if (!meld) throw new GameError('找不到可以加槓的碰牌。');
  state.hands[seat] = withoutTiles(state.hands[seat], tileType, 1);
  meld.kind = 'gang';
  meld.added = true;
  meld.tiles = [tileType, tileType, tileType, tileType];
  state.drawnTileId = null;
  emitEvent(state, { type: 'addgang', seat, tileType });
  addLog(state, `${seatWind(seat)}家加槓 ${TILE_NAMES[tileType]}！`, 'claim');
  replacementDraw(state, seat);
  return { outcome: 'addgang', seat };
}

/** 計算台數／番數；台灣 16 張計台，日本 13 張以 japan.mjs 計番。 */
export function scoreHand(state, { winner, winType, from = null, winningTile = null }) {
  if (state.ruleSet === 'japan') {
    const sc = scoreJapanHand(state, { winner, winType, from, winningTile });
    const bonus = Math.max(0, Math.floor(Number(state.itemScoreBonus?.[winner] || 0)));
    if (bonus > 0 && sc.valid) {
      sc.breakdown = [...sc.breakdown, { name: '道具加成', tai: bonus }];
      sc.tai += bonus;
      sc.han = sc.tai;
    }
    return sc;
  }
  const breakdown = [];
  const add = (name, tai) => {
    if (tai > 0) breakdown.push({ name, tai });
  };
  const hand = state.hands[winner];
  const melds = state.melds[winner];
  const zimo = winType === 'zimo';

  // 十三幺：特殊和牌，不拆成五副面子；只加門清／自摸、天胡與海底／河底。
  if (isThirteenOrphans(hand, melds.length)) {
    add('十三幺', 32);
    if (zimo) add('門清自摸', 3);
    else add('門清', 1);
    if (zimo && state.wall.length === 0) add('海底撈月', 1);
    if (!zimo && state.wall.length === 0) add('河底撈魚', 1);
    if (zimo && winner === state.dealer && state.discardCount === 0 && melds.length === 0) {
      add('天胡', 8);
    }
    const itemBonus = Math.max(0, Math.floor(Number(state.itemScoreBonus?.[winner] || 0)));
    if (itemBonus > 0) breakdown.push({ name: '道具加成', tai: itemBonus });
    const tai = breakdown.reduce((n, item) => n + item.tai, 0);
    return { tai, breakdown };
  }

  const decomposition = decomposeWinningHand(hand, melds.length);
  if (!decomposition) throw new GameError('手牌尚未成胡，無法計台。');
  const pair = decomposition.pair;

  // 將手牌與副露統一轉成面子：刻子（含槓）或順子。
  const allSets = [
    ...melds.map((m) =>
      m.kind === 'chow'
        ? { kind: 'sequence', tile: m.tile }
        : { kind: 'triplet', tile: m.tile },
    ),
    ...decomposition.sets,
  ];
  const tripletTypeSet = new Set(allSets.filter((s) => s.kind === 'triplet').map((s) => s.tile));

  // 底台
  add('胡牌底台', 1);

  // 門清、自摸
  const menqing = melds.every((m) => m.kind === 'angang');
  if (menqing && zimo) add('門清自摸', 3);
  else {
    if (menqing) add('門清', 1);
    if (zimo) add('自摸', 1);
  }

  // 全刻（所有面子都是刻子或槓）
  if (allSets.every((s) => s.kind === 'triplet')) add('碰碰胡（全刻）', 4);

  // 字牌／花色
  const allTypes = [];
  for (const id of hand) allTypes.push(getTileType(id));
  for (const m of melds) {
    if (m.kind === 'chow') allTypes.push(...m.tiles);
    else allTypes.push(m.tile);
  }
  const numberedSuits = new Set();
  let hasHonors = false;
  for (const t of allTypes) {
    if (t < 27) numberedSuits.add(Math.floor(t / 9));
    else hasHonors = true;
  }
  if (numberedSuits.size === 0 && hasHonors) add('字一色', 8);
  else if (numberedSuits.size === 1 && !hasHonors) add('清一色', 8);
  else if (numberedSuits.size === 1 && hasHonors) add('混一色', 4);

  // 三元牌（僅刻子／槓可列入）
  const dragonSets = [31, 32, 33].filter((t) => tripletTypeSet.has(t));
  if (dragonSets.length === 3) add('大三元', 8);
  else if (dragonSets.length === 2 && pair >= 31) add('小三元', 4);
  for (const t of dragonSets) add(`三元牌刻・${TILE_NAMES[t]}`, 1);

  // 四喜：四組風刻為大四喜；三組風刻＋一對風牌眼睛為小四喜。
  const windTriplets = [27, 28, 29, 30].filter((t) => tripletTypeSet.has(t)).length;
  const bigFourWinds = windTriplets === 4;
  const smallFourWinds = windTriplets === 3 && pair >= 27 && pair <= 30;
  if (bigFourWinds) add('大四喜', 32);
  else if (smallFourWinds) add('小四喜', 16);

  // 風牌：圈風以東風計，門風依和牌者座位計（大／小四喜不重複計）
  if (!bigFourWinds && !smallFourWinds) {
    if (tripletTypeSet.has(27)) add('圈風刻・東', 1);
    const ownWind = 27 + winner;
    if (tripletTypeSet.has(ownWind)) add(`門風刻・${WINDS[winner]}`, 1);
  }

  // 特殊和牌
  if (zimo && state.drawnFromKong) add('槓上開花', 1);
  if (zimo && state.wall.length === 0) add('海底撈月', 1);
  if (!zimo && state.wall.length === 0) add('河底撈魚', 1);
  if (zimo && winner === state.dealer && state.discardCount === 0 && melds.length === 0) {
    add('天胡', 8);
  }

  const itemBonus = Math.max(0, Math.floor(Number(state.itemScoreBonus?.[winner] || 0)));
  if (itemBonus > 0) breakdown.push({ name: '道具加成', tai: itemBonus });
  const tai = breakdown.reduce((n, item) => n + item.tai, 0);
  return { tai, breakdown };
}

function cloneMelds(melds) {
  return melds.map((list) => list.map((m) => ({ ...m, tiles: m.tiles ? [...m.tiles] : undefined })));
}

function finishWin(state, { winner, from, winType, winningTile, winningTileId }) {
  const scored = scoreHand(state, { winner, winType, from, winningTile });
  const { tai, breakdown } = scored;
  if (state.ruleSet === 'japan' && (!breakdown?.length || tai < thresholdOf(state))) {
    throw new GameError('這手牌未達到日本麻雀的役種或最低番數要求。');
  }
  const deltas = [0, 0, 0, 0];
  if (winType === 'zimo') {
    for (let s = 0; s < 4; s++) {
      if (s === winner) continue;
      deltas[s] -= tai;
      deltas[winner] += tai;
    }
  } else {
    deltas[from] -= tai;
    deltas[winner] += tai;
  }
  for (let s = 0; s < 4; s++) state.scores[s] += deltas[s];

  state.phase = 'over';
  state.pendingClaim = null;
  state.drawnTileId = null;
  state.turn = winner;
  const nextDealer = winner === state.dealer ? state.dealer : (state.dealer + 1) % 4;
  const winningHand = sortTiles(state.hands[winner]);
  const winningMelds = state.melds[winner].map((m) => ({ ...m }));
  state.result = {
    type: 'win',
    winner,
    from,
    winType,
    winningTile,
    winningTileId,
    tai,
    breakdown,
    ruleSet: state.ruleSet || 'taiwan',
    ...(state.ruleSet === 'japan' ? { han: tai, fu: scored.fu ?? 0 } : {}),
    deltas,
    scoresAfter: [...state.scores],
    nextDealer,
    winningHand,
    winningMelds,
    revealHands: state.hands.map((h) => sortTiles(h)),
    revealMelds: cloneMelds(state.melds),
  };
  emitEvent(state, { type: 'hu', seat: winner, from, winType, tileType: winningTile, tai });
  const unit = state.ruleSet === 'japan' ? '番' : '台';
  addLog(
    state,
    winType === 'zimo'
      ? `${seatWind(winner)}家自摸 ${TILE_NAMES[winningTile]}，${tai} ${unit}！`
      : `${seatWind(winner)}家胡了 ${seatWind(from)}家的 ${TILE_NAMES[winningTile]}，${tai} ${unit}！`,
    'win',
  );
}

function finishExhaustiveDraw(state) {
  state.phase = 'over';
  state.pendingClaim = null;
  state.drawnTileId = null;
  state.drawnFromKong = false;
  state.result = {
    type: 'draw',
    winner: null,
    from: null,
    winType: null,
    winningTile: null,
    tai: 0,
    breakdown: [],
    ruleSet: state.ruleSet || 'taiwan',
    deltas: [0, 0, 0, 0],
    scoresAfter: [...state.scores],
    nextDealer: state.dealer,
    winningHand: [],
    winningMelds: [],
    revealHands: state.hands.map((h) => sortTiles(h)),
    revealMelds: cloneMelds(state.melds),
  };
  emitEvent(state, { type: 'drawgame' });
  addLog(state, '牌牆已盡，本局流局。', 'info');
}

/**
 * 回傳給指定座位的個人化視圖：只會看到自己的手牌；
 * 其他家的暗槓在牌局結束前不會揭露牌面。
 */
export function getPlayerView(state, seat) {
  const selfActions = { canHu: false, angang: [], addGang: [] };
  let claimOptions = null;
  let claimWaiting = false;
  if (seat != null && state.phase === 'discard' && state.turn === seat) {
    Object.assign(selfActions, getSelfActions(state, seat));
  }
  if (seat != null && state.phase === 'claiming' && state.pendingClaim) {
    const opts = state.pendingClaim.options[seat];
    if (opts && !(seat in state.pendingClaim.decisions)) {
      claimOptions = {
        hu: !!opts.hu,
        peng: !!opts.peng,
        gang: !!opts.gang,
        chow: (opts.chow || []).map((c) => ({ ...c, tiles: [...c.tiles] })),
      };
    }
    if (!opts || seat in state.pendingClaim.decisions) claimWaiting = true;
  }
  const reveal = state.phase === 'over';
  const melds = state.melds.map((list, s) =>
    list.map((m) => {
      const hidden = !!(m.concealed && s !== seat && !reveal);
      const tiles = m.tiles
        ? [...m.tiles]
        : Array(m.kind === 'peng' || m.kind === 'chow' ? 3 : 4).fill(m.tile);
      return {
        ...m,
        tile: hidden ? null : m.tile,
        tiles: hidden ? tiles.map(() => null) : tiles,
      };
    }),
  );
  return {
    handNo: state.handNo,
    dealer: state.dealer,
    roundWind: state.roundWind ?? 0,
    ruleSet: state.ruleSet || 'taiwan',
    minScore: thresholdOf(state),
    riichi: state.riichi ? [...state.riichi] : [false, false, false, false],
    teamMode: state.teamMode,
    turn: state.turn,
    phase: state.phase,
    wallCount: state.wall.length,
    hand: seat == null ? [] : [...state.hands[seat]],
    drawnTileId: seat != null && state.drawnTileId != null && state.hands[seat].includes(state.drawnTileId)
      ? state.drawnTileId
      : null,
    drawnFromKong: !!state.drawnFromKong,
    melds,
    discards: state.discards.map((d) => [...d]),
    handCounts: state.hands.map((h) => h.length),
    scores: [...state.scores],
    lastDiscard: state.lastDiscard ? { ...state.lastDiscard } : null,
    discardCount: state.discardCount,
    selfActions,
    claimOptions,
    claimWaiting,
    event: state.event ? { ...state.event } : null,
    logs: (state.logs || []).slice(-8).map((l) => ({ ...l })),
    result: state.result || null,
  };
}

/** 供測試／模擬使用：檢查 136 張牌是否完整分布於牌牆、手牌、牌河與副露。 */
export function tileConservation(state) {
  const seen = new Set();
  const typeCounts = new Array(34).fill(0);
  let total = 0;
  const collect = (list) => {
    for (const id of list) {
      if (seen.has(id)) return false;
      seen.add(id);
      typeCounts[getTileType(id)]++;
      total++;
    }
    return true;
  };
  if (!collect(state.wall)) return false;
  for (const list of state.hands) if (!collect(list)) return false;
  for (const list of state.discards) if (!collect(list)) return false;
  for (const list of state.melds) {
    for (const m of list) {
      if (m.kind === 'chow' && Array.isArray(m.tiles)) {
        for (const t of m.tiles) {
          typeCounts[t]++;
          total++;
        }
      } else {
        const n = m.kind === 'peng' ? 3 : 4;
        typeCounts[m.tile] += n;
        total += n;
      }
    }
  }
  return total === TOTAL_TILES && typeCounts.every((n) => n === 4);
}
