/**
 * 摸魚三缺一・Q雀麻將館 — 單人牌局十本道具書
 * ------------------------------------------------------------------
 * 每局每本可用一次；只在你的出牌回合使用（phase === 'discard' && turn === 你）。
 * 道具只影響單機 LocalMatch 的 state：
 *   itemSkipDraw、itemGift、itemDrawWish、itemScoreBonus、itemShield、
 *   itemRewardMultiplier、itemNoClaimSeat、itemsUsed
 * 其中 drawTile / drawNext / discardTile / scoreHand 的鉤子在 shared/engine.mjs。
 */
import { getTileType, sortTiles } from '../../../shared/engine.mjs';
import { LESSONS } from '../../../shared/academy.mjs';

export const ITEMS = Object.freeze([
  {
    id: 'peek', name: '天眼書', glyph: '👁', tag: '預知', target: 'none',
    desc: '偷看牌牆最頭 5 張係乜牌，計劃下一步。',
  },
  {
    id: 'exchange', name: '轉運書', glyph: '🔄', tag: '換牌', target: 'handTile',
    desc: '揀自己一張唔想要嘅手牌，隨機同牌牆換一張。',
  },
  {
    id: 'freeze', name: '定身書', glyph: '❄', tag: '定身', target: 'opponent',
    desc: '揀一位對手，佢下一次摸牌會被跳過（由下家繼續）。',
  },
  {
    id: 'order', name: '點菜書', glyph: '🍽', tag: '餵牌', target: 'tileType',
    desc: '指定一款牌；持有嘅對手下次摸完牌會乖乖打俾你，啱食就接住！',
  },
  {
    id: 'summon', name: '召喚書', glyph: '🌟', tag: '好運摸牌', target: 'tileType',
    desc: '指定一款牌；你下一次摸牌必得佢（牌牆有嘅話）。',
  },
  {
    id: 'heavenly', name: '天胡書', glyph: '👑', tag: '大牌', target: 'none',
    desc: '冇副露、輪到你出牌時：手牌即刻重組為一副可自摸嘅大牌（十三幺／大四喜／清一色等）。',
  },
  {
    id: 'wealth', name: '財神書', glyph: '🧧', tag: '加台', target: 'none',
    desc: '本局胡牌額外 +3 台（日本麻雀則 +3 番）。',
  },
  {
    id: 'shield', name: '護身書', glyph: '🛡', tag: '保分', target: 'none',
    desc: '本局對手胡牌時，你唔使扣分（由財神補貼）。',
  },
  {
    id: 'treasure', name: '招財書', glyph: '💰', tag: '雙倍', target: 'none',
    desc: '本局若你胡牌，雀幣獎勵 ×2（台數、自摸與大牌加成全部翻倍）。',
  },
  {
    id: 'silence', name: '封口書', glyph: '🤐', tag: '封口', target: 'none',
    desc: '你下一次打出嘅牌，對手唔可以吃、碰、槓、胡。',
  },
].map(Object.freeze));

export function getItem(id) {
  return ITEMS.find((it) => it.id === id) || null;
}

/** 大牌書用：日本 13 張的一副清一色＋一氣通貫＋一杯口＋平和（門清 10 番，自摸 11 番）。 */
export const JAPAN_BIG_HAND_TYPES = Object.freeze([0, 0, 1, 1, 2, 2, 3, 4, 5, 6, 7, 8, 8, 8]);

export function initItemState(state) {
  state.itemsUsed = [];
  state.itemSkipDraw = [0, 0, 0, 0];
  state.itemScoreBonus = [0, 0, 0, 0];
  state.itemShield = [false, false, false, false];
  state.itemRewardMultiplier = [1, 1, 1, 1];
  state.itemGift = null;
  state.itemDrawWish = null;
  state.itemNoClaimSeat = null;
  state.ruleSet = state.ruleSet === 'japan' ? 'japan' : 'taiwan';
  if (!Array.isArray(state.riichi)) state.riichi = [false, false, false, false];
  return state;
}

function addItemLog(state, text) {
  state.logs = state.logs || [];
  state.logs.push({ text, tone: 'info', seq: state.eventSeq || 0 });
  if (state.logs.length > 20) state.logs.splice(0, state.logs.length - 20);
}

function emitItemEvent(state, payload) {
  state.eventSeq = (state.eventSeq || 0) + 1;
  state.event = { type: 'item', ...payload, seq: state.eventSeq };
}

function shuffleLocal(list, rng) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

/** 把牌池（牆、手牌、牌河）重組為指定目標牌型的手牌；用於天胡書。 */
function reshapeToBigHand(state, seat, rng) {
  if (state.melds[seat].length > 0) return { ok: false, message: '天胡書只可用喺冇副露（未吃、碰、槓）嘅手牌。' };
  if (state.pendingClaim || state.phase !== 'discard' || state.turn !== seat) return { ok: false, message: '要等你嘅出牌回合先可以用天胡書。' };
  const handSize = state.hands[seat].length;
  const rule = state.ruleSet === 'japan' ? 'japan' : 'taiwan';
  const candidates = [];
  if (rule === 'japan') {
    candidates.push({ name: '清一色・一氣通貫', types: JAPAN_BIG_HAND_TYPES });
  } else {
    for (const lesson of LESSONS) {
      if (lesson.targetTypes.length === handSize) candidates.push({ name: lesson.name, types: lesson.targetTypes });
    }
  }
  const poolIds = [...state.wall, ...state.hands.flat(), ...state.discards.flat()];
  const byType = new Map();
  for (const id of poolIds) {
    const t = getTileType(id);
    if (!byType.has(t)) byType.set(t, []);
    byType.get(t).push(id);
  }
  const shuffledCandidates = shuffleLocal([...candidates], rng);
  let chosen = null;
  let chosenIds = null;
  for (const candidate of shuffledCandidates) {
    const need = new Map();
    for (const t of candidate.types) need.set(t, (need.get(t) || 0) + 1);
    let feasible = true;
    for (const [t, n] of need) {
      if ((byType.get(t) || []).length < n) { feasible = false; break; }
    }
    if (!feasible) continue;
    const take = new Map(byType);
    const ids = [];
    for (const t of candidate.types) ids.push(take.get(t).pop());
    chosen = candidate;
    chosenIds = ids;
    // 用剩低嘅牌重建其他家手牌／牌牆；牌河清空（牌已回流再用）。
    const selected = new Set(ids);
    const remaining = shuffleLocal(poolIds.filter((id) => !selected.has(id)), rng);
    state.hands[seat] = sortTiles(ids);
    for (let s = 0; s < 4; s++) {
      if (s === seat) continue;
      const len = state.hands[s].length;
      state.hands[s] = sortTiles(remaining.splice(0, len));
    }
    state.discards = [[], [], [], []];
    state.wall = remaining;
    state.lastDiscard = null;
    state.pendingClaim = null;
    state.drawnTileId = state.hands[seat][state.hands[seat].length - 1] ?? null;
    state.drawnFromKong = false;
    state.turn = seat;
    state.phase = 'discard';
    break;
  }
  if (!chosen) return { ok: false, message: '牌池而家湊唔到一副大牌，遲啲再試過。' };
  return { ok: true, message: `天胡書：手牌已化成《${chosen.name}》，快啲按「自摸」！`, data: { lessonName: chosen.name } };
}

/**
 * 使用一本道具書。回傳 {ok, message, data?}；失敗不會耗用道具。
 * @param {object} state 引擎 state
 * @param {number} seat 使用者座位
 * @param {string} itemId
 * @param {object} params 依 target：tileId / type / seat
 * @param {{rng?:Function}} ctx
 */
export function useItemOnState(state, seat, itemId, params = {}, ctx = {}) {
  const item = getItem(itemId);
  const rng = ctx.rng || Math.random;
  if (!item) return { ok: false, message: '找不到這本道具書。' };
  if (!Array.isArray(state.itemsUsed)) initItemState(state);
  if (state.itemsUsed.includes(itemId)) return { ok: false, message: `《${item.name}》本局已用過，下一局再嚟過。` };
  if (state.phase !== 'discard' || state.turn !== seat) {
    return { ok: false, message: '要等你嘅出牌回合先可以用道具書。' };
  }
  if (state.pendingClaim) return { ok: false, message: '而家有待處理嘅宣告，遲少少再用。' };

  let result = null;
  switch (itemId) {
    case 'peek': {
      const top = state.wall.slice(0, 5).map((id) => getTileType(id));
      result = { ok: true, message: top.length ? `天眼書：牌牆最頭 ${top.length} 張已在你眼前。` : '牌牆已經冇牌喇。', data: { peek: top } };
      break;
    }
    case 'exchange': {
      const tileId = Number(params.tileId);
      const idx = state.hands[seat].indexOf(tileId);
      if (idx < 0) { result = { ok: false, message: '揀一張你自己嘅手牌先。' }; break; }
      if (state.wall.length === 0) { result = { ok: false, message: '牌牆已盡，冇得換牌。' }; break; }
      const oldId = state.hands[seat][idx];
      const wallIdx = Math.floor(rng() * state.wall.length);
      const newId = state.wall.splice(wallIdx, 1)[0];
      state.hands[seat].splice(idx, 1, newId);
      state.hands[seat] = sortTiles(state.hands[seat]);
      state.wall.push(oldId);
      if (state.drawnTileId === oldId) state.drawnTileId = newId;
      result = { ok: true, message: '轉運書：換走咗一張手牌，換返嚟嘅牌已經加入手牌。', data: { oldId, newId } };
      break;
    }
    case 'freeze': {
      const target = Number(params.seat);
      if (!Number.isInteger(target) || target < 0 || target > 3 || target === seat) { result = { ok: false, message: '揀一位對手。' }; break; }
      state.itemSkipDraw[target] = (state.itemSkipDraw[target] || 0) + 1;
      result = { ok: true, message: '定身書：對手下一次摸牌會被跳過！' };
      break;
    }
    case 'order': {
      const type = Number(params.type);
      if (!Number.isInteger(type) || type < 0 || type > 33) { result = { ok: false, message: '揀一款牌。' }; break; }
      let targetSeat = null;
      for (let k = 1; k < 4; k++) {
        const s = (seat + k) % 4;
        if (state.hands[s].some((id) => getTileType(id) === type)) { targetSeat = s; break; }
      }
      if (targetSeat == null) { result = { ok: false, message: '對手手上冇呢款牌，點菜失敗。' }; break; }
      state.itemGift = { seat: targetSeat, type };
      result = { ok: true, message: '點菜書：對手下次摸完牌，會乖乖打出你點嘅牌！' };
      break;
    }
    case 'summon': {
      const type = Number(params.type);
      if (!Number.isInteger(type) || type < 0 || type > 33) { result = { ok: false, message: '揀一款牌。' }; break; }
      if (!state.wall.some((id) => getTileType(id) === type)) { result = { ok: false, message: '牌牆入面已經冇呢款牌。' }; break; }
      if (state.itemDrawWish) { result = { ok: false, message: '你已經有一張召喚咗嘅牌等緊摸。' }; break; }
      state.itemDrawWish = { seat, type };
      result = { ok: true, message: '召喚書：你下一次摸牌必得呢張！' };
      break;
    }
    case 'heavenly': {
      result = reshapeToBigHand(state, seat, rng);
      break;
    }
    case 'wealth': {
      state.itemScoreBonus[seat] = (state.itemScoreBonus[seat] || 0) + 3;
      result = { ok: true, message: '財神書：本局胡牌額外 +3 台／番！' };
      break;
    }
    case 'shield': {
      if (state.itemShield[seat]) { result = { ok: false, message: '護身書已經生效中。' }; break; }
      state.itemShield[seat] = true;
      result = { ok: true, message: '護身書：本局對手胡牌時，你唔使扣分。' };
      break;
    }
    case 'treasure': {
      state.itemRewardMultiplier[seat] = (state.itemRewardMultiplier[seat] || 1) * 2;
      result = { ok: true, message: '招財書：本局胡牌雀幣獎勵 ×2！' };
      break;
    }
    case 'silence': {
      state.itemNoClaimSeat = seat;
      result = { ok: true, message: '封口書：你下一次打出嘅牌，對手唔可以宣告！' };
      break;
    }
    default:
      result = { ok: false, message: '找不到這本道具書。' };
  }
  if (!result?.ok) return result || { ok: false, message: '道具使用失敗。' };
  state.itemsUsed.push(itemId);
  addItemLog(state, `${item.name}：${result.message}`);
  emitItemEvent(state, { item: itemId, seat, message: result.message });
  return result;
}

/**
 * 在每步 state 轉變後，套用被動道具效果（護身書、點菜書）。
 * 由 LocalMatch._after() 在每次 action 之後呼叫。
 */
export function applyPassiveItems(state, seat) {
  if (!state || state.phase !== 'over' || !state.result) return state;
  const r = state.result;
  if (r.type === 'win' && r.winner !== seat && state.itemShield?.[seat]) {
    const oldDelta = r.deltas?.[seat] || 0;
    if (oldDelta < 0) {
      state.itemShield[seat] = false;
      state.scores[seat] = (state.scores[seat] || 0) - oldDelta;
      r.deltas[seat] = 0;
      r.scoresAfter = [...state.scores];
      r.itemShieldApplied = true;
      addItemLog(state, '護身書生效：財神補貼咗你嘅輸分！');
    }
  }
  return state;
}

/** AI 出牌前的點菜書鉤子：如果係被點菜嘅對手，強制打出指定牌。回傳 tileId 或 null。 */
export function chooseGiftDiscard(state, seat) {
  const gift = state.itemGift;
  if (!gift || gift.seat !== seat) return null;
  if (state.phase !== 'discard' || state.turn !== seat) return null;
  const tile = state.hands[seat].find((id) => getTileType(id) === gift.type);
  if (tile == null) { state.itemGift = null; return null; }
  state.itemGift = null;
  return tile;
}
