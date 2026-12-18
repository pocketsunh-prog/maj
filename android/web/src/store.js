/**
 * 本機存檔：Android 內建 SharedPreferences（QAndroid.loadSave / saveGame），
 * 在一般瀏覽器 QA 時退回 localStorage。玩家資料只留在這部手機上。
 */
import { DEFAULT_PROFILE, DEFAULT_SETTINGS } from './rewards.js';

export const SAVE_KEY = 'qmaj_save_v1';
export const SAVE_VERSION = 1;

const cleanNumber = (v, fallback, min = 0, max = Number.MAX_SAFE_INTEGER) => {
  const n = Number(v);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, Math.round(n)));
};

export function defaultSave() {
  return {
    version: SAVE_VERSION,
    profile: { ...DEFAULT_PROFILE },
    settings: { ...DEFAULT_SETTINGS },
    history: [],
  };
}

export function normalizeSave(raw) {
  const base = defaultSave();
  if (!raw || typeof raw !== 'object') return base;
  const p = raw.profile && typeof raw.profile === 'object' ? raw.profile : {};
  const s = raw.settings && typeof raw.settings === 'object' ? raw.settings : {};
  const nickname = String(p.nickname || '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 12) || base.profile.nickname;
  base.profile = {
    nickname: nickname.length >= 2 ? nickname : base.profile.nickname,
    avatar: 'jade',
    coins: cleanNumber(p.coins, base.profile.coins, 0, 9_999_999_999),
    points: cleanNumber(p.points, 0, 0, 9_999_999_999),
    games: cleanNumber(p.games, 0, 0, 9_999_999),
    wins: cleanNumber(p.wins, 0, 0, 9_999_999),
    bigWins: cleanNumber(p.bigWins, 0, 0, 9_999_999),
    bestHand: cleanNumber(p.bestHand, 0, 0, 9_999),
    streak: cleanNumber(p.streak, 0, 0, 9_999),
    highestReward: cleanNumber(p.highestReward, 0, 0, 99_999_999),
  };
  base.settings = {
    musicOn: s.musicOn !== false,
    sfxOn: s.sfxOn !== false,
    voiceOn: s.voiceOn !== false,
    musicVolume: cleanNumber(s.musicVolume ?? 45, 45, 0, 100) / 100,
    sfxVolume: cleanNumber(s.sfxVolume ?? 72, 72, 0, 100) / 100,
    voiceVolume: cleanNumber(s.voiceVolume ?? 92, 92, 0, 100) / 100,
    trackId: s.trackId === 'moon' ? 'moon' : 'shanghai',
    serverUrl: typeof s.serverUrl === 'string' ? s.serverUrl.slice(0, 200) : '',
    voiceLang: s.voiceLang === 'mandarin' ? 'mandarin' : 'cantonese',
    preferredRule: s.preferredRule === 'japan' ? 'japan' : 'taiwan',
    minTai: cleanNumber(s.minTai, 0, 0, 13),
    minHan: cleanNumber(s.minHan, 1, 1, 13),
  };
  base.history = Array.isArray(raw.history)
    ? raw.history
        .filter((h) => h && typeof h === 'object')
        .slice(0, 12)
        .map((h) => ({
          at: cleanNumber(h.at, 0, 0),
          mode: ['classic', 'easy', 'online'].includes(h.mode) ? h.mode : 'classic',
          lessonId: typeof h.lessonId === 'string' ? h.lessonId.slice(0, 40) : null,
          won: !!h.won,
          tai: cleanNumber(h.tai, 0, 0, 9999),
          reward: cleanNumber(h.reward, 0, 0, 99_999_999),
          title: String(h.title || '').slice(0, 40),
        }))
    : [];
  return base;
}

export function loadSave() {
  try {
    const bridge = typeof window !== 'undefined' ? window.QAndroid : null;
    const raw = bridge?.loadSave ? bridge.loadSave() : window.localStorage.getItem(SAVE_KEY);
    if (!raw) return defaultSave();
    return normalizeSave(JSON.parse(String(raw)));
  } catch (err) {
    console.warn('[store] load failed, using defaults', err);
    return defaultSave();
  }
}

export function writeSave(save) {
  try {
    const json = JSON.stringify({ ...save, version: SAVE_VERSION });
    const bridge = typeof window !== 'undefined' ? window.QAndroid : null;
    if (bridge?.saveGame) bridge.saveGame(json);
    else window.localStorage.setItem(SAVE_KEY, json);
    return true;
  } catch (err) {
    console.warn('[store] save failed', err);
    return false;
  }
}

export function vibrate(ms = 15) {
  try {
    if (window.QAndroid?.vibrate) window.QAndroid.vibrate(ms);
    else if (navigator.vibrate) navigator.vibrate(ms);
  } catch { /* ignore */ }
}

export function finishApp() {
  try {
    if (window.QAndroid?.finishApp) window.QAndroid.finishApp();
  } catch { /* ignore */ }
}
