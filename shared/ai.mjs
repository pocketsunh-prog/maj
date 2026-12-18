/**
 * 明星牌手 AI
 * ------------------------------------------------------------
 * 以「向聽數」為核心：每次出牌前，實際計算打出每種牌後的向聽數，
 * 優先選擇離和牌最近的一張；向聽相同時，再以牌效率（對子、
 * 相連牌、中張）作為次要排序。碰／吃之前也會先比較「宣告後
 * 最佳出牌」與「不宣告」的向聽數，避免拆掉好不容易湊好的牌型。
 */
import { countTypes, getSelfActions, getTileType } from './engine.mjs';

/**
 * 以目前的牌型計算向聽數。
 * 分數 = 2 × 完成面子 + 搭子 + 眼睛；向聽 = 2 × 尚需面子 − 分數。
 * 和牌時回傳 -1，聽牌時回傳 0。
 */
export function shantenFromCounts(counts, setsNeeded) {
  const c = counts;
  let bestScore = 0;

  function dfs(i, melds, partials, hasPair) {
    while (i < 34 && c[i] === 0) i++;
    if (i >= 34) {
      const usablePartials = Math.min(partials, Math.max(0, setsNeeded - melds));
      const score = 2 * melds + usablePartials + (hasPair ? 1 : 0);
      if (score > bestScore) bestScore = score;
      return;
    }

    // 這張牌先當作孤張（略過），之後会被打掉或另有用途。
    c[i]--;
    dfs(i, melds, partials, hasPair);
    c[i]++;

    // 刻子
    if (c[i] >= 3 && melds < setsNeeded) {
      c[i] -= 3;
      dfs(i, melds + 1, partials, hasPair);
      c[i] += 3;
    }

    // 順子
    if (melds < setsNeeded && i < 27 && i % 9 <= 6 && c[i + 1] > 0 && c[i + 2] > 0) {
      c[i]--;
      c[i + 1]--;
      c[i + 2]--;
      dfs(i, melds + 1, partials, hasPair);
      c[i]++;
      c[i + 1]++;
      c[i + 2]++;
    }

    // 對子：可當眼睛，或當作搭子（已有眼睛時，第二個對子就是刻子搭子）
    if (c[i] >= 2) {
      c[i] -= 2;
      if (!hasPair) dfs(i, melds, partials, true);
      if (melds + partials < setsNeeded) dfs(i, melds, partials + 1, hasPair);
      c[i] += 2;
    }

    // 兩面／嵌張等不完整順子
    if (melds + partials < setsNeeded && i < 27) {
      const rank = i % 9;
      if (rank <= 7 && c[i + 1] > 0) {
        c[i]--;
        c[i + 1]--;
        dfs(i, melds, partials + 1, hasPair);
        c[i]++;
        c[i + 1]++;
      }
      if (rank <= 6 && c[i + 2] > 0) {
        c[i]--;
        c[i + 2]--;
        dfs(i, melds, partials + 1, hasPair);
        c[i]++;
        c[i + 2]++;
      }
    }
  }

  dfs(0, 0, 0, false);
  return 2 * setsNeeded - bestScore;
}

export function handShanten(hand, meldCount = 0, setsTotal = 5) {
  return shantenFromCounts(countTypes(hand), setsTotal - meldCount);
}

/** 不含向聽的牌效率分數：對子、相連牌與中張比孤張更有價值。 */
export function handFlexibility(counts) {
  let value = 0;
  for (let t = 0; t < 34; t++) {
    const c = counts[t];
    if (!c) continue;
    const blocks = Math.floor(c / 3);
    const rem = c % 3;
    value += blocks * 6;
    if (rem === 2) value += 3;
    else if (rem === 1) {
      if (t < 27) {
        const rank = t % 9;
        value += rank >= 2 && rank <= 6 ? 1.4 : 0.7;
      } else {
        value += 0.15; // 字牌只能靠成對／成刻，孤張價值最低
      }
    }
  }
  for (let t = 0; t < 27; t++) {
    if (t % 9 <= 7 && counts[t] > 0 && counts[t + 1] > 0) value += 0.9;
    if (t % 9 <= 6 && counts[t] > 0 && counts[t + 2] > 0) value += 0.45;
  }
  return value;
}

/**
 * 在目前手牌中挑一張最該打出的牌。
 * 越小越該打：向聽低者優先留；同向聽時留下牌效率較高的一組。
 */
export function chooseDiscard(hand, meldCount = 0, rng = Math.random, setsTotal = 5) {
  const setsNeeded = setsTotal - meldCount;
  const counts = countTypes(hand);
  const candidates = [];
  for (let t = 0; t < 34; t++) {
    if (counts[t] === 0) continue;
    counts[t]--;
    const shanten = shantenFromCounts(counts, setsNeeded);
    const flex = handFlexibility(counts);
    counts[t]++;
    candidates.push({ t, shanten, flex });
  }
  // 先依向聽由小到大、再依牌效率由高到低；加入一點隨機扰动，
  // 讓價值相近時有不同選擇，明星牌手才不會每局都像同一個模子。
  candidates.sort((a, b) => {
    if (a.shanten !== b.shanten) return a.shanten - b.shanten;
    return b.flex - a.flex;
  });
  const bestShanten = candidates[0].shanten;
  const bestFlex = candidates[0].flex;
  const near = candidates.filter((c) => c.shanten === bestShanten && c.flex >= bestFlex - 0.75);
  let picked = near[Math.floor(rng() * near.length)] || candidates[0];
  if (near.length === 1 && rng() < 0.06 && candidates.length > 1) {
    // 偶爾換個口味，但只限向聽相同、效率略低的候選。
    const alt = candidates.find((c) => c !== picked && c.shanten === bestShanten);
    if (alt) picked = alt;
  }
  const id = hand.find((x) => getTileType(x) === picked.t);
  return id ?? hand[hand.length - 1];
}

/**
 * 輪到自己時的最佳動作。
 * @returns {{type:'hu'|'angang'|'addgang'|'discard', tileType?:number, tileId?:number}}
 */
export function chooseSelfAction(state, seat, opts = {}) {
  const rng = opts.rng || Math.random;
  const actions = getSelfActions(state, seat);
  if (actions.canHu) return { type: 'hu' };
  if (actions.angang.length > 0) return { type: 'angang', tileType: actions.angang[0] };
  if (actions.addGang.length > 0) return { type: 'addgang', tileType: actions.addGang[0] };
  if (state.ruleSet === 'japan' && actions.riichi && rng() < 0.45) return { type: 'riichi' };
  const meldCount = state.melds[seat].length;
  const tileId = chooseDiscard(state.hands[seat], meldCount, rng, state.ruleSet === 'japan' ? 4 : 5);
  return { type: 'discard', tileId, tileType: getTileType(tileId) };
}

function bestDiscardShanten(counts, setsNeeded) {
  let bestShanten = Infinity;
  let bestFlex = -Infinity;
  for (let t = 0; t < 34; t++) {
    if (counts[t] === 0) continue;
    counts[t]--;
    const s = shantenFromCounts(counts, setsNeeded);
    const f = handFlexibility(counts);
    counts[t]++;
    if (s < bestShanten || (s === bestShanten && f > bestFlex)) {
      bestShanten = s;
      bestFlex = f;
    }
  }
  return { shanten: bestShanten, flex: bestFlex };
}

/**
 * 是否宣告別家打出的牌。
 * @returns {{type:'hu'|'gang'|'peng'|'chow'|'pass', start?:number}}
 */
export function chooseClaim(state, seat, opts = {}) {
  const rng = opts.rng || Math.random;
  const pc = state.pendingClaim;
  if (!pc) return { type: 'pass' };
  const options = pc.options[seat];
  if (!options) return { type: 'pass' };
  if (options.hu) return { type: 'hu' };
  if (options.gang) return { type: 'gang' };

  const hand = state.hands[seat];
  const meldCount = state.melds[seat].length;
  const currentSets = (state.ruleSet === 'japan' ? 4 : 5) - meldCount;
  const baseCounts = countTypes(hand);
  const currentShanten = shantenFromCounts(baseCounts, currentSets);
  const tile = pc.tileType;

  let best = null;
  const think = (kind, start, removeTypes) => {
    const counts = [...baseCounts];
    for (const t of removeTypes) counts[t]--;
    const after = bestDiscardShanten(counts, currentSets - 1);
    if (
      !best ||
      after.shanten < best.shanten ||
      (after.shanten === best.shanten && after.flex > best.flex)
    ) {
      best = { type: kind, start, shanten: after.shanten, flex: after.flex };
    }
  };

  if (options.peng) think('peng', null, [tile, tile]);
  if (Array.isArray(options.chow)) {
    for (const option of options.chow) think('chow', option.start, option.tiles);
  }
  if (!best) return { type: 'pass' };
  if (best.shanten < currentShanten) return { type: best.type, start: best.start ?? undefined };
  if (best.shanten === currentShanten && rng() < 0.22) {
    return { type: best.type, start: best.start ?? undefined };
  }
  return { type: 'pass' };
}

/** 逾時自動出牌用：只選擇要打出的牌，不自動宣告胡／槓。 */
export function chooseAutoDiscard(state, seat, opts = {}) {
  const rng = opts.rng || Math.random;
  return chooseDiscard(state.hands[seat], state.melds[seat].length, rng, state.ruleSet === 'japan' ? 4 : 5);
}
