/**
 * 摸魚三缺一・Q雀麻將館 — 日本麻雀（13 張・簡化東風戰）規則與計番
 * ------------------------------------------------------------------
 * 日本 13 張：每人 13 張、莊家 14 張；四副面子＋一對眼睛。
 * 支援：立直（+1 番）、門前清自摸和、斷幺九、役牌、平和、一杯口、
 * 對對和、三暗刻、三色同順、一氣通貫、混全帶幺九、純全帶幺九、
 * 混一色、清一色、混老頭、小三元、七對子、國士無雙，以及大三元／
 * 字一色／清老頭等役滿。
 *
 * 這是休閒簡化版：不計寶牌／裏寶牌／一發／振聽／符數上限；
 * 番數就是本作的和牌分數（零和），並受「最低番數」門檻限制。
 * 所有函式皆同步、只讀 state，不依賴其他模組，方便伺服器與手機共用。
 */

export const JAPAN_ORPHANS = Object.freeze([0, 8, 9, 17, 18, 26, 27, 28, 29, 30, 31, 32, 33]);
const NAMES = Object.freeze(
  Array.from({ length: 34 }, (_, t) => {
    const num = ['一', '二', '三', '四', '五', '六', '七', '八', '九'];
    if (t < 9) return `${num[t]}萬`;
    if (t < 18) return `${num[t - 9]}筒`;
    if (t < 27) return `${num[t - 18]}條`;
    if (t < 31) return `${['東', '南', '西', '北'][t - 27]}風`;
    return ['白', '發', '中'][t - 31];
  }),
);

const typeOf = (id) => Math.floor(id / 4);
const isHonor = (t) => t >= 27;
const isTerminal = (t) => t < 27 && (t % 9 === 0 || t % 9 === 8);
const isSimple = (t) => t < 27 && t % 9 >= 1 && t % 9 <= 7;
const isTerminalOrHonor = (t) => t >= 27 || isTerminal(t);

export function countsOf(hand) {
  const counts = new Array(34).fill(0);
  for (const id of hand) counts[typeOf(id)]++;
  return counts;
}

function collectSets(counts, setsLeft, acc, out, cap = 160) {
  let t = 0;
  while (t < 34 && counts[t] === 0) t++;
  if (t >= 34) {
    if (setsLeft === 0) out.push(acc.map((s) => ({ ...s })));
    return;
  }
  if (setsLeft === 0 || out.length >= cap) return;
  if (counts[t] >= 3) {
    counts[t] -= 3;
    acc.push({ kind: 'triplet', tile: t });
    collectSets(counts, setsLeft - 1, acc, out, cap);
    acc.pop();
    counts[t] += 3;
  }
  if (t < 27 && t % 9 <= 6 && counts[t + 1] > 0 && counts[t + 2] > 0) {
    counts[t]--;
    counts[t + 1]--;
    counts[t + 2]--;
    acc.push({ kind: 'sequence', tile: t });
    collectSets(counts, setsLeft - 1, acc, out, cap);
    acc.pop();
    counts[t]++;
    counts[t + 1]++;
    counts[t + 2]++;
  }
}

/** 找出所有標準型（四面子一對）拆法；同一副牌可能有多種拆法，計番時取最高番。 */
export function allStandardDecompositions(hand, meldCount = 0) {
  const setsNeeded = 4 - meldCount;
  if (setsNeeded < 0 || hand.length !== setsNeeded * 3 + 2) return [];
  const counts = countsOf(hand);
  const plans = [];
  for (let pair = 0; pair < 34; pair++) {
    if (counts[pair] < 2) continue;
    counts[pair] -= 2;
    const setsList = [];
    collectSets(counts, setsNeeded, [], setsList);
    counts[pair] += 2;
    for (const sets of setsList) plans.push({ pair, sets });
  }
  return plans;
}

/** 判斷形狀：standard／chiitoi（七對子）／kokushi（國士無雙）或 null。 */
export function japanShape(hand, meldCount = 0) {
  if (allStandardDecompositions(hand, meldCount).length > 0) return 'standard';
  if (meldCount === 0 && hand.length === 14) {
    const counts = countsOf(hand);
    let pairs = 0;
    let exact = true;
    for (let t = 0; t < 34; t++) {
      if (counts[t] === 2) pairs++;
      else if (counts[t] !== 0) exact = false;
    }
    if (exact && pairs === 7) return 'chiitoi';
    let orphanTotal = 0;
    let hasAll = true;
    for (const t of JAPAN_ORPHANS) {
      if (counts[t] < 1) hasAll = false;
      orphanTotal += counts[t];
    }
    if (hasAll && orphanTotal === 14) return 'kokushi';
  }
  return null;
}

export function isJapanWinningHand(hand, meldCount = 0) {
  return japanShape(hand, meldCount) !== null;
}

export function isJapanTenpai(hand, meldCount = 0) {
  if (hand.length !== 13 - meldCount * 3) return false;
  const counts = countsOf(hand);
  for (let t = 0; t < 34; t++) {
    if (counts[t] >= 4) continue;
    // 只用作形狀判斷；合成的 id 不必對應真實牌。
    if (japanShape([...hand, t * 4], meldCount) !== null) return true;
  }
  return false;
}

function valuePair(t, seat, roundWind) {
  return t >= 31 || t === 27 + seat || t === 27 + (roundWind || 0);
}

/**
 * 計番。state.hands[winner] 必須已包含和牌張。
 * 回傳 { han, tai: han, fu, breakdown:[{name,tai}], valid, reason }。
 * 沒役時 han=0；不在此函式檢查最低番數（由 engine 檢查）。
 */
export function scoreJapanHand(state, { winner, winType, from = null, winningTile = null }) {
  const hand = state.hands[winner];
  const melds = state.melds[winner] || [];
  const shape = japanShape(hand, melds.length);
  if (!shape) throw new Error('手牌尚未成胡，無法計番。');
  const zimo = winType === 'zimo';
  const seat = winner;
  const roundWind = state.roundWind ?? 0;
  const riichi = !!(state.riichi && state.riichi[winner]);
  const menzen = melds.every((m) => m.kind === 'angang');
  const winTypeTile = winningTile != null ? winningTile : (zimo && state.drawnTileId != null ? typeOf(state.drawnTileId) : null);

  if (shape === 'kokushi') {
    const yaku = [{ name: '國士無雙', han: 13 }];
    if (riichi) yaku.push({ name: '立直', han: 1 });
    const han = yaku.reduce((n, y) => n + y.han, 0);
    return {
      han,
      tai: han,
      fu: 30,
      breakdown: yaku.map((y) => ({ name: y.name, tai: y.han })),
      valid: true,
      reason: null,
      shape,
    };
  }

  if (shape === 'chiitoi') {
    const yaku = [];
    const add = (name, han) => { if (han > 0) yaku.push({ name, han }); };
    if (riichi && menzen) add('立直', 1);
    if (menzen && zimo) add('門前清自摸和', 1);
    add('七對子', 2);
    const types = countsOf(hand).map((n, i) => (n ? i : -1)).filter((t) => t >= 0);
    const allSimple = types.every(isSimple);
    if (allSimple) add('斷幺九', 1);
    const numbered = new Set(types.filter((t) => t < 27).map((t) => Math.floor(t / 9)));
    const hasHonor = types.some((t) => t >= 27);
    if (numbered.size === 1) add(hasHonor ? '混一色' : '清一色', hasHonor ? 3 : 6);
    if (types.every(isTerminalOrHonor)) add('混老頭', 2);
    if (types.every((t) => t >= 27)) add('字一色', 13);
    if (types.every(isTerminal)) add('清老頭', 13);
    const han = yaku.reduce((n, y) => n + y.han, 0);
    return {
      han,
      tai: han,
      fu: 25,
      breakdown: yaku.map((y) => ({ name: y.name, tai: y.han })),
      valid: han > 0,
      reason: han > 0 ? null : '沒有役（日本麻雀需要有役才能胡牌）',
      shape,
    };
  }

  const plans = allStandardDecompositions(hand, melds.length);
  let best = { han: 0, yaku: [], fu: 30 };
  const meldSets = melds.map((m) => ({
    kind: m.kind === 'chow' ? 'sequence' : 'triplet',
    tile: m.tile,
    open: m.kind !== 'angang',
    kong: m.kind === 'gang' || m.kind === 'angang' || m.kind === 'addgang',
  }));

  for (const plan of plans) {
    const yaku = [];
    const add = (name, han) => { if (han > 0) yaku.push({ name, han }); };
    const handSets = plan.sets.map((s) => ({ ...s, open: false, kong: false }));
    const allSets = [...handSets, ...meldSets];
    const allTypes = [];
    for (const id of hand) allTypes.push(typeOf(id));
    for (const m of melds) {
      if (m.kind === 'chow') allTypes.push(m.tile, m.tile + 1, m.tile + 2);
      else allTypes.push(m.tile);
    }
    const pair = plan.pair;
    const openMeldCount = melds.filter((m) => m.kind !== 'angang').length;

    // 立直／門前清自摸和
    if (riichi && menzen) add('立直', 1);
    if (zimo && menzen) add('門前清自摸和', 1);

    // 斷幺九
    if (allTypes.every(isSimple)) add('斷幺九', 1);

    // 役牌
    for (const t of [31, 32, 33]) {
      if (allSets.some((s) => s.kind === 'triplet' && s.tile === t)) {
        add(`役牌・${NAMES[t]}`, 1);
      }
    }
    if (allSets.some((s) => s.kind === 'triplet' && s.tile === 27 + seat)) add(`自風牌・${NAMES[27 + seat]}`, 1);
    if (allSets.some((s) => s.kind === 'triplet' && s.tile === 27 + roundWind)) add(`圈風牌・${NAMES[27 + roundWind]}`, 1);

    const allSequences = allSets.every((s) => s.kind === 'sequence');
    if (menzen && allSequences && !valuePair(pair, seat, roundWind)) add('平和', 1);

    // 一杯口
    if (menzen) {
      const seqStarts = allSets.filter((s) => s.kind === 'sequence').map((s) => s.tile);
      const dup = seqStarts.find((t, i) => seqStarts.indexOf(t) !== i);
      if (dup != null) add('一杯口', 1);
    }

    // 對對和／三暗刻
    if (allSets.every((s) => s.kind === 'triplet')) add('對對和', 2);
    const concealedTriplets = handSets.filter((s) => s.kind === 'triplet').length +
      meldSets.filter((s) => s.kind === 'triplet' && !s.open).length;
    // 榮和時，若和牌張正是手牌中某個刻子的一張，該刻子算明刻。
    let ankou = concealedTriplets;
    if (!zimo && winTypeTile != null && handSets.some((s) => s.kind === 'triplet' && s.tile === winTypeTile)) {
      ankou -= 1;
    }
    if (ankou >= 3) add('三暗刻', 2);

    // 三色同順／一氣通貫
    const seqStartsSet = new Set(allSets.filter((s) => s.kind === 'sequence').map((s) => s.tile));
    let sanshoku = false;
    for (let rank = 0; rank <= 6; rank++) {
      if (seqStartsSet.has(rank) && seqStartsSet.has(rank + 9) && seqStartsSet.has(rank + 18)) sanshoku = true;
    }
    if (sanshoku) add('三色同順', menzen ? 2 : 1);
    let ittsuu = false;
    for (const base of [0, 9, 18]) {
      if (seqStartsSet.has(base) && seqStartsSet.has(base + 3) && seqStartsSet.has(base + 6)) ittsuu = true;
    }
    if (ittsuu) add('一氣通貫', menzen ? 2 : 1);

    // 混全帶幺九／純全帶幺九
    const groupTiles = [[pair, null], ...allSets.map((s) => [s.tile, s.kind])];
    const everyGroupHasTerminalHonor = groupTiles.every(([t, kind]) => {
      if (kind === 'sequence') return t % 9 === 0 || t % 9 === 6;
      return isTerminalOrHonor(t);
    });
    const hasHonorTile = allTypes.some(isHonor);
    const hasSequence = allSets.some((s) => s.kind === 'sequence');
    if (hasSequence && everyGroupHasTerminalHonor) {
      if (!hasHonorTile) add('純全帶幺九', menzen ? 3 : 2);
      else add('混全帶幺九', menzen ? 2 : 1);
    }

    // 混一色／清一色
    const numberedSuits = new Set(allTypes.filter((t) => t < 27).map((t) => Math.floor(t / 9)));
    if (numberedSuits.size === 1) {
      if (hasHonorTile) add('混一色', menzen ? 3 : 2);
      else add('清一色', menzen ? 6 : 5);
    }

    // 混老頭／字一色／清老頭
    const allTerminalHonor = allTypes.every(isTerminalOrHonor);
    if (allTerminalHonor) add('混老頭', 2);
    if (allTypes.every((t) => t >= 27)) add('字一色', 13);
    if (allTypes.every(isTerminal)) add('清老頭', 13);

    // 小三元／大三元
    const dragonTriplets = [31, 32, 33].filter((t) => allSets.some((s) => s.kind === 'triplet' && s.tile === t)).length;
    if (dragonTriplets === 3) add('大三元', 13);
    else if (dragonTriplets === 2 && pair >= 31) add('小三元', 2);

    // 符數（只作顯示；本休閒版分數＝番數）
    let fu = 20;
    if (zimo) fu += 2;
    else if (menzen) fu += 10;
    if (pair >= 31) fu += 2;
    if (pair === 27 + seat) fu += 2;
    if (pair === 27 + roundWind) fu += 2;
    for (const s of allSets) {
      if (s.kind !== 'triplet') continue;
      let base = isSimple(s.tile) ? 2 : 4;
      if (!s.open) base *= 2;
      if (s.kong) base *= 4;
      fu += base;
    }
    fu = Math.ceil(fu / 10) * 10;

    const han = yaku.reduce((n, y) => n + y.han, 0);
    if (han > best.han || (han === best.han && fu > best.fu)) best = { han, yaku, fu };
  }

  const breakdown = best.yaku.map((y) => ({ name: y.name, tai: y.han }));
  const valid = best.han > 0;
  return {
    han: best.han,
    tai: best.han,
    fu: best.fu,
    breakdown,
    valid,
    reason: valid ? null : '沒有役（日本麻雀需要有役才能胡牌）',
    shape,
  };
}

export function japanTileName(t) {
  return NAMES[t] ?? '？';
}
