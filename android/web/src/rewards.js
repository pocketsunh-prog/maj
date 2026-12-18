/**
 * 摸魚三缺一・Q雀麻將館 — 本機獎勵計算
 * 雀幣是純娛樂的模擬金錢，不能兌換現金或任何商品。
 * 獎金完全依本局和牌台數與牌型計算；輸了或流局不會扣雀幣。
 */

export const DEFAULT_PROFILE = Object.freeze({
  nickname: '小雀',
  avatar: 'jade',
  coins: 10000,
  points: 0,
  games: 0,
  wins: 0,
  bigWins: 0,
  bestHand: 0,
  streak: 0,
  highestReward: 0,
});

export const DEFAULT_SETTINGS = Object.freeze({
  musicOn: true,
  sfxOn: true,
  voiceOn: true,
  musicVolume: 0.45,
  sfxVolume: 0.72,
  voiceVolume: 0.92,
  trackId: 'shanghai',
  serverUrl: '',
  voiceLang: 'cantonese',
  preferredRule: 'taiwan',
  minTai: 0,
  minHan: 1,
});

export const REWARD_BONUSES = Object.freeze([
  { key: '十三幺', bonus: 600, label: '十三幺' },
  { key: '大四喜', bonus: 500, label: '大四喜' },
  { key: '小四喜', bonus: 280, label: '小四喜' },
  { key: '大三元', bonus: 150, label: '大三元' },
  { key: '字一色', bonus: 120, label: '字一色' },
  { key: '清一色', bonus: 100, label: '清一色' },
  { key: '混一色', bonus: 50, label: '混一色' },
  { key: '碰碰胡', bonus: 40, label: '碰碰胡' },
  { key: '對對和', bonus: 40, label: '對對和' },
  { key: '國士無雙', bonus: 600, label: '國士無雙' },
]);

const TAI_MULTIPLIER = 10;
const SELF_DRAW_RATIO = 0.5;

/**
 * 依和牌結果計算玩家可獲得的模擬雀幣。
 * @param {object} result 引擎 result（type,winner,winType,tai,breakdown,deltas）
 * @param {number} seat 玩家座位（本地 0；線上為 meta.youSeat）
 * @param {object} opts 可選：taiMultiplier、rewardMultiplier（招財書 ×2）
 * @returns {{won:boolean,tai:number,base:number,selfDraw:number,bonuses:{name:string,amount:number}[],bonusTotal:number,total:number,formula:string}}
 */
export function calculateReward(result, seat = 0, opts = {}) {
  const empty = {
    won: false,
    tai: 0,
    base: 0,
    selfDraw: 0,
    bonuses: [],
    bonusTotal: 0,
    total: 0,
    formula: '',
    multiplier: Number(opts.taiMultiplier) || TAI_MULTIPLIER,
    winType: null,
  };
  if (!result || result.type !== 'win' || result.winner !== seat) return empty;

  const tai = Math.max(0, Number(result.tai) || 0);
  const multiplier = empty.multiplier;
  const rewardMultiplier = Math.max(1, Math.floor(Number(opts.rewardMultiplier) || 1));
  const unit = result.ruleSet === 'japan' ? '番' : '台';
  const base = tai * multiplier;
  const selfDraw = result.winType === 'zimo' ? Math.round(base * SELF_DRAW_RATIO) : 0;
  const names = (result.breakdown || []).map((b) => String(b?.name || ''));
  const bonuses = [];
  for (const spec of REWARD_BONUSES) {
    if (names.some((name) => name.includes(spec.key))) {
      bonuses.push({ name: spec.label, amount: spec.bonus });
    }
  }
  const bonusTotal = bonuses.reduce((sum, b) => sum + b.amount, 0);
  const rawTotal = base + selfDraw + bonusTotal;
  const total = Math.round(rawTotal * rewardMultiplier);
  const parts = [`${unit}數 ${tai} × ${multiplier}`];
  if (selfDraw > 0) parts.push(`自摸紅利 +${selfDraw}`);
  if (bonuses.length) parts.push(...bonuses.map((b) => `${b.name} +${b.amount}`));
  if (rewardMultiplier > 1) parts.push(`招財書 ×${rewardMultiplier}`);
  return {
    won: true,
    tai,
    base,
    selfDraw,
    bonuses,
    bonusTotal,
    total,
    formula: parts.join(' + '),
    multiplier,
    rewardMultiplier,
    unit,
    winType: result.winType || null,
  };
}

/**
 * 把一局結算寫入本機檔案（純函式，回傳新物件，不修改原物件）。
 * 每一局（含輸或流局）只能呼叫一次；呼叫端以 handNo 防止重複結算。
 */
export function applyResultToProfile(profile, result, seat = 0, opts = {}) {
  const p = { ...DEFAULT_PROFILE, ...(profile || {}) };
  if (!result) return { profile: { ...p }, reward: calculateReward(null, seat, opts) };
  const reward = calculateReward(result, seat, opts);
  const next = { ...p };
  next.games = (Number(p.games) || 0) + 1;
  if (reward.won) {
    next.wins = (Number(p.wins) || 0) + 1;
    next.points = (Number(p.points) || 0) + reward.tai;
    next.bestHand = Math.max(Number(p.bestHand) || 0, reward.tai);
    next.coins = (Number(p.coins) || 0) + reward.total;
    next.highestReward = Math.max(Number(p.highestReward) || 0, reward.total);
    next.streak = (Number(p.streak) || 0) + 1;
    if (reward.bonuses.length > 0) next.bigWins = (Number(p.bigWins) || 0) + 1;
  } else {
    next.streak = 0;
  }
  return { profile: next, reward };
}

export const RANKS = Object.freeze([
  { name: '雀士', min: 0, nextName: '雀俠', nextAt: 3 },
  { name: '雀俠', min: 3, nextName: '雀聖', nextAt: 8 },
  { name: '雀聖', min: 8, nextName: '雀王', nextAt: 20 },
  { name: '雀王', min: 20, nextName: null, nextAt: null },
]);

export function rankInfo(profile) {
  const wins = Number(profile?.wins) || 0;
  let rank = RANKS[0];
  for (const r of RANKS) if (wins >= r.min) rank = r;
  const prev = rank.min;
  const progress = rank.nextAt == null ? 1 : Math.min(1, Math.max(0, (wins - prev) / (rank.nextAt - prev)));
  return {
    name: rank.name,
    progress,
    nextName: rank.nextName,
    nextAt: rank.nextAt,
    winsToNext: rank.nextAt == null ? 0 : Math.max(0, rank.nextAt - wins),
  };
}

/** 把 'http://192.168.1.5:8080/path' 正規化成可用來組 WS 的 http(s) origin。 */
export function normalizeServerUrl(raw) {
  let value = String(raw || '').trim();
  if (!value) return '';
  if (!/^https?:\/\//i.test(value)) value = `http://${value}`;
  try {
    const u = new URL(value);
    if (!['http:', 'https:'].includes(u.protocol)) return '';
    return `${u.protocol}//${u.host}`.replace(/\/$/, '');
  } catch {
    return '';
  }
}
