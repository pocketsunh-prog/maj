import './styles.css';
import { MahjongScene } from './scene.js';
import { AudioEngine } from './audio.js';
import { faceDataURL } from './tilefaces.js';
import { TILE_NAMES, getTileType } from '../shared/engine.mjs';
import { chooseDiscard as chooseHintDiscard } from '../shared/ai.mjs';
import { getAcademyProgress, isEssentialForLesson, coachDiscardType } from '../shared/academy.mjs';
import * as T from './templates.js';

const audio = new AudioEngine();
let scene = null;
let socket = null;
let wsConnecting = null;
let wsReady = false;
let reconnectTimer = null;
let reconnectAttempts = 0;
let manualClose = false;
let countdownTimer = null;

const dom = {
  screen: document.getElementById('screen'),
  dock: document.getElementById('sound-dock'),
  modal: document.getElementById('modal-root'),
  toasts: document.getElementById('toast-stack'),
  loading: document.getElementById('loading-veil'),
  loadingText: document.getElementById('loading-text'),
  bootError: document.getElementById('boot-error'),
};

const app = {
  screen: 'auth',
  token: localStorage.getItem('maj_token') || '',
  user: null,
  authMode: localStorage.getItem('maj_last_account') ? 'login' : 'register',
  authDraft: {
    account: localStorage.getItem('maj_last_account') || '',
    nickname: '',
    avatar: localStorage.getItem('maj_last_avatar') || 'jade',
  },
  authError: '',
  authBusy: false,
  leaderboard: { users: [], totalUsers: 0 },
  joinCode: '',
  joinError: '',
  pendingJoin: false,
  pendingCreate: false,
  room: null,
  you: null,
  game: null,
  selectedTileId: null,
  actionLock: false,
  lastEventKey: null,
  lastTurnKey: null,
  resultHidden: false,
  resultVisible: false,
  resultSig: '',
  resultTimer: null,
  bannerTimer: null,
  eventToastTimer: null,
  audio: audio.getState(),
  audioTrack: audio.getState().trackName,
  audioOpen: false,
  modal: null,
  modalData: { mode: 'learn' },
  clockOffset: 0,
  countdownDeadline: 0,
  lastTickSecond: null,
};

window.__maj = {
  app,
  audio,
  get scene() {
    return scene;
  },
  debug: { wsSend, handleAction, selectOrDiscard, giveHint, forceLogout },
};

// ==================================================================
// 小工具
// ==================================================================
function setBodyScreen(name) {
  app.screen = name;
  document.body.dataset.screen = name;
}

function clearGameTimers() {
  clearTimeout(app.resultTimer);
  clearTimeout(app.bannerTimer);
  clearTimeout(app.eventToastTimer);
  app.resultTimer = null;
  app.bannerTimer = null;
  app.eventToastTimer = null;
}

function showToast(text, tone = 'info', ms = 2600) {
  if (!dom.toasts) return;
  while (dom.toasts.children.length >= 4) dom.toasts.firstElementChild.remove();
  const el = document.createElement('div');
  el.className = `toast toast--${tone}`;
  const glyph = document.createElement('span');
  glyph.className = 'toast__glyph';
  glyph.innerHTML = T.icon(tone === 'error' ? 'info' : tone === 'success' ? 'check' : 'spark');
  const span = document.createElement('span');
  span.textContent = text;
  el.append(glyph, span);
  dom.toasts.appendChild(el);
  setTimeout(() => {
    el.classList.add('is-leaving');
    setTimeout(() => el.remove(), 300);
  }, ms);
}

function clearToasts() {
  if (dom.toasts) dom.toasts.innerHTML = '';
}

function showLoading(text) {
  if (!dom.loading) return;
  if (dom.loadingText) dom.loadingText.textContent = text || '請稍候…';
  dom.loading.classList.remove('hidden');
  dom.loading.setAttribute('aria-hidden', 'false');
}

function hideLoading() {
  if (!dom.loading) return;
  dom.loading.classList.add('hidden');
  dom.loading.setAttribute('aria-hidden', 'true');
}

async function copyText(text, okMessage) {
  let ok = false;
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      ok = true;
    }
  } catch {
    ok = false;
  }
  if (!ok) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      ok = document.execCommand('copy');
      ta.remove();
    } catch {
      ok = false;
    }
  }
  if (ok) {
    audio.playSfx('join');
    showToast(okMessage || '已複製到剪貼簿。', 'success', 2000);
  } else {
    showToast('複製失敗，請手動選取文字。', 'error', 2200);
  }
}

// ==================================================================
// 音效控制塢
// ==================================================================
function initDock() {
  if (!dom.dock) return;
  dom.dock.innerHTML = T.soundDockInner(app.audio, app.audioOpen);
  dom.dock.dataset.built = '1';
}

function syncDock(force = false) {
  if (!dom.dock) return;
  app.audioTrack = app.audio.trackName;
  if (force || !dom.dock.dataset.built) {
    dom.dock.innerHTML = T.soundDockInner(app.audio, app.audioOpen);
    dom.dock.dataset.built = '1';
    return;
  }
  // 原地更新，不重建 DOM：避免 pointerdown 解鎖音訊後把 click 的目標替換掉。
  const s = app.audio;
  const q = (sel) => dom.dock.querySelector(sel);
  const bgm = q('#bgm-toggle');
  if (bgm) {
    bgm.classList.toggle('is-on', s.musicOn);
    bgm.classList.toggle('is-off', !s.musicOn);
    bgm.setAttribute('aria-pressed', String(s.musicOn));
    bgm.title = s.musicOn ? '暫停背景音樂' : '播放背景音樂';
    const glyph = bgm.querySelector('.sound-btn__glyph');
    if (glyph) glyph.innerHTML = T.icon(s.musicOn ? 'music' : 'volume-off');
  }
  const sfx = q('#sfx-toggle');
  if (sfx) {
    sfx.classList.toggle('is-on', s.sfxOn);
    sfx.classList.toggle('is-off', !s.sfxOn);
    sfx.setAttribute('aria-pressed', String(s.sfxOn));
    sfx.title = s.sfxOn ? '關閉音效' : '開啟音效';
    const glyph = sfx.querySelector('.sound-btn__glyph');
    if (glyph) glyph.innerHTML = T.icon(s.sfxOn ? 'volume' : 'volume-off');
  }
  const more = q('#audio-panel-toggle');
  if (more) {
    more.classList.toggle('is-active', app.audioOpen);
    more.setAttribute('aria-expanded', String(app.audioOpen));
  }
  const pop = q('#audio-popover');
  if (!pop) return;
  pop.classList.toggle('is-open', app.audioOpen);
  const nowTitle = pop.querySelector('.audio-popover__now b');
  if (nowTitle) nowTitle.textContent = s.trackName;
  pop.querySelectorAll('.track-option').forEach((btn) => {
    const sel = btn.dataset.track === s.trackId;
    btn.classList.toggle('is-selected', sel);
    btn.setAttribute('aria-checked', String(sel));
    const check = btn.querySelector('.track-option__check');
    if (check) check.innerHTML = sel ? T.icon('check') : '';
  });
  for (const [key, value] of [
    ['music', s.musicVolume],
    ['sfx', s.sfxVolume],
  ]) {
    const input = pop.querySelector(`[data-audio-volume="${key}"]`);
    const pct = Math.round(value * 100);
    if (input && document.activeElement !== input) input.value = String(pct);
    const out = input?.parentElement?.querySelector('output');
    if (out) out.textContent = String(pct);
  }
  pop.querySelectorAll('.switch-pill').forEach((btn, i) => {
    const on = i === 0 ? s.musicOn : s.sfxOn;
    btn.classList.toggle('is-on', on);
    const label = btn.querySelector('b');
    if (label) label.textContent = on ? '開' : '關';
  });
}

let dockSyncTimer = null;
function scheduleDockSync(delay = 45) {
  // 首次手勢會解鎖 AudioContext 並觸發 onChange；延後更新 DOM，
  // 避免在 pointerdown 與 click 之間替換按鈕內容而吃掉使用者的點擊。
  if (dockSyncTimer != null) return;
  dockSyncTimer = setTimeout(() => {
    dockSyncTimer = null;
    syncDock();
    const guideTrack = document.querySelector('[data-bind="audio-track"]');
    if (guideTrack) guideTrack.textContent = app.audioTrack;
  }, delay);
}

audio.onChange((state) => {
  app.audio = state;
  app.audioTrack = state.trackName;
  scheduleDockSync();
});

// ==================================================================
// 認證畫面
// ==================================================================
function renderAuth() {
  if (!dom.screen) return;
  dom.screen.innerHTML = T.authTemplate(app);
}

function showAuth({ fromLogout = false } = {}) {
  hideLoading();
  closeModal();
  setBodyScreen('auth');
  clearGameState();
  scene?.setAmbient('hero');
  app.authError = fromLogout ? '' : app.authError;
  renderAuth();
}

async function submitAuth(e) {
  e.preventDefault();
  if (app.authBusy) return;
  const form = e.target;
  const fd = new FormData(form);
  const reg = app.authMode === 'register';
  const account = String(fd.get('account') ?? '').trim();
  const nickname = String(fd.get('nickname') ?? '').trim();
  const password = String(fd.get('password') ?? '');
  const password2 = String(fd.get('password2') ?? '');
  app.authDraft = {
    ...app.authDraft,
    account,
    nickname: reg ? nickname : app.authDraft.nickname,
    avatar: app.authDraft.avatar,
  };
  let err = '';
  if (!account) err = '請先輸入帳號。';
  else if (reg && !/^[\p{L}\p{N}_]{3,16}$/u.test(account)) err = '帳號需為 3–16 位中英文、數字或底線。';
  else if (reg && (nickname.length < 2 || nickname.length > 12)) err = '牌桌暱稱需為 2–12 個字。';
  else if (!password) err = '請輸入密碼。';
  else if (reg && (password.length < 6 || password.length > 64)) err = '密碼需為 6–64 個字元。';
  else if (reg && password !== password2) err = '兩次輸入的密碼不一致，請再確認一次。';
  if (err) {
    app.authError = err;
    renderAuth();
    const sel = err.includes('暱稱') ? '#auth-nickname' : err.includes('不一致') || err.includes('確認') ? '#auth-password2' : !account ? '#auth-account' : '#auth-password';
    setTimeout(() => document.querySelector(sel)?.focus(), 20);
    return;
  }

  app.authBusy = true;
  app.authError = '';
  renderAuth();
  try {
    const res = await fetch(reg ? '/api/register' : '/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(reg ? { account, nickname, password, avatar: app.authDraft.avatar } : { account, password }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || '無法完成入座，請稍後再試。');
    app.token = data.token;
    localStorage.setItem('maj_token', data.token);
    localStorage.setItem('maj_last_account', account);
    localStorage.setItem('maj_last_avatar', app.authDraft.avatar || 'jade');
    app.user = data.user;
    app.authBusy = false;
    app.authDraft = { account: data.user.account, nickname: data.user.nickname, avatar: data.user.avatar };
    audio.unlock().catch(() => {});
    audio.playSfx(reg ? 'join' : 'select');
    await showLobby();
    showToast(reg ? `歡迎入座，${data.user.nickname}！今晚就從這裡開始連莊。` : `歡迎回來，${data.user.nickname}。位子替你留好了。`, 'success', 3200);
  } catch (error) {
    app.authBusy = false;
    app.authError = error.message || '連線失敗，請檢查連線後再試一次。';
    renderAuth();
    setTimeout(() => document.querySelector('#auth-password')?.focus(), 20);
  }
}

// ==================================================================
// 大廳
// ==================================================================
function clearGameState() {
  clearGameTimers();
  app.game = null;
  app.room = null;
  app.you = null;
  app.selectedTileId = null;
  app.actionLock = false;
  app.lastEventKey = null;
  app.lastTurnKey = null;
  app.resultHidden = false;
  app.resultVisible = false;
  app.resultSig = '';
  app.countdownDeadline = 0;
  app.lastTickSecond = null;
  document.body.classList.remove('has-result');
  document.body.classList.remove('has-academy');
}

async function showLobby() {
  hideLoading();
  closeModal();
  clearGameState();
  setBodyScreen('lobby');
  app.joinCode = '';
  app.joinError = '';
  app.pendingJoin = false;
  app.pendingCreate = false;
  scene?.setAmbient('lobby');
  renderLobby();
  ensureSocket().catch(() => {});
  refreshUser();
  fetchLeaderboard();
}

function renderLobby() {
  if (app.screen !== 'lobby') return;
  dom.screen.innerHTML = T.lobbyTemplate(app);
}

async function refreshUser() {
  if (!app.token) return;
  try {
    const res = await fetch('/api/me', { headers: { Authorization: `Bearer ${app.token}` } });
    if (res.status === 401) {
      forceLogout('登入已失效，請重新登入。');
      return;
    }
    if (!res.ok) return;
    const data = await res.json();
    if (data.user) {
      app.user = data.user;
      if (app.screen === 'lobby') renderLobby();
      else if (app.screen === 'room') renderRoom();
    }
  } catch {
    /* 離線時保留目前資料 */
  }
}

async function fetchLeaderboard() {
  try {
    const res = await fetch('/api/leaderboard?limit=6');
    if (!res.ok) return;
    const data = await res.json();
    app.leaderboard = { users: data.users || [], totalUsers: data.totalUsers || 0 };
    if (app.screen === 'lobby') renderLobby();
  } catch {
    /* ignore */
  }
}

// ==================================================================
// 私人牌房
// ==================================================================
function renderRoom() {
  if (app.screen !== 'room' || !app.room) return;
  dom.screen.innerHTML = T.roomTemplate(app);
}

function onRoomMessage(msg) {
  hideLoading();
  app.pendingJoin = false;
  app.pendingCreate = false;
  app.joinError = '';
  app.joinCode = '';
  const entering = app.screen !== 'room';
  const prevFilled = app.room?.seats?.filter((s) => s.occupied).length || 0;
  const nextFilled = msg.room?.seats?.filter((s) => s.occupied).length || 0;
  app.room = msg.room;
  app.you = msg.you;
  if (entering) {
    closeModal();
    clearToasts();
    setBodyScreen('room');
    clearGameTimers();
    app.game = null;
    app.selectedTileId = null;
    scene?.setAmbient('room');
    if (audio.ctx) audio.playSfx('join');
    renderRoom();
  } else {
    if (nextFilled > prevFilled && audio.ctx) audio.playSfx('join');
    renderRoom();
  }
}

// ==================================================================
// 對話框
// ==================================================================
function renderModal() {
  if (!dom.modal) return;
  if (app.modal === 'rules') dom.modal.innerHTML = T.rulesModalHtml();
  else if (app.modal === 'academy') dom.modal.innerHTML = T.academyPickerHtml(app.modalData?.mode === 'easy' ? 'easy' : 'learn');
  else if (app.modal === 'lesson' && app.game?.meta?.academy) dom.modal.innerHTML = T.academyCoachHtml({ view: app.game.view, meta: app.game.meta });
  else if (app.modal === 'leave' && app.game) {
    const { view, meta } = app.game;
    dom.modal.innerHTML = T.leaveModalHtml({ solo: meta.modeKind !== 'online', online: meta.modeKind === 'online', teamMode: meta.teamMode });
  } else dom.modal.innerHTML = '';
  document.body.classList.toggle('has-modal', !!app.modal);
}

function openRules() {
  app.modal = 'rules';
  renderModal();
  if (audio.ctx) audio.playSfx('click');
}

function closeModal() {
  if (!app.modal && !dom.modal?.innerHTML) return;
  app.modal = null;
  dom.modal.innerHTML = '';
  document.body.classList.remove('has-modal');
}

// ==================================================================
// WebSocket
// ==================================================================
function wsSend(message) {
  if (socket && socket.readyState === WebSocket.OPEN && wsReady) {
    try {
      socket.send(JSON.stringify(message));
      return true;
    } catch {
      /* fallthrough */
    }
  }
  hideLoading();
  app.pendingJoin = false;
  app.pendingCreate = false;
  app.actionLock = false;
  showToast('連線尚未就緒，請稍候再試一次。', 'error', 2000);
  return false;
}

function ensureSocket() {
  if (socket && socket.readyState === WebSocket.OPEN && wsReady) return Promise.resolve(socket);
  if (wsConnecting) return wsConnecting;
  if (!app.token || !app.user) return Promise.reject(new Error('尚未登入'));
  manualClose = false;
  wsConnecting = new Promise((resolve, reject) => {
    let settled = false;
    let ws;
    try {
      ws = new WebSocket(`${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}/ws?token=${encodeURIComponent(app.token)}`);
    } catch (err) {
      wsConnecting = null;
      reject(err);
      return;
    }
    socket = ws;
    ws.onopen = () => {
      if (socket !== ws) return;
      wsReady = true;
      reconnectAttempts = 0;
      settled = true;
      wsConnecting = null;
      resolve(ws);
    };
    ws.onmessage = (ev) => {
      if (socket !== ws) return;
      let msg;
      try {
        msg = JSON.parse(ev.data);
      } catch {
        return;
      }
      handleMessage(msg);
    };
    ws.onerror = () => {};
    ws.onclose = (ev) => {
      if (socket !== ws) return;
      const wasReady = wsReady;
      wsReady = false;
      socket = null;
      wsConnecting = null;
      if (!settled) {
        settled = true;
        reject(new Error('無法連線到牌桌伺服器。'));
      }
      handleSocketClosed(ev, wasReady);
    };
  });
  return wsConnecting;
}

function handleSocketClosed(ev, wasReady) {
  if (manualClose || !app.user || !app.token) return;
  if (ev.code === 4001) {
    forceLogout('登入已失效，請重新登入。');
    return;
  }
  if (app.screen === 'auth') return;
  app.pendingCreate = false;
  app.pendingJoin = false;
  app.actionLock = false;
  showLoading('連線中斷，正在重新連線…');
  if (reconnectTimer) return;
  const tryReconnect = () => {
    reconnectTimer = null;
    if (!app.user || manualClose) return;
    ensureSocket()
      .then(() => {
        hideLoading();
        reconnectAttempts = 0;
        const previous = app.screen;
        showLobby();
        showToast(previous === 'lobby' ? '已重新連線。' : '已重新連線，回到牌桌大廳。', 'success', 2200);
      })
      .catch(() => {
        reconnectAttempts++;
        reconnectTimer = setTimeout(tryReconnect, Math.min(5000, 1000 + reconnectAttempts * 600));
      });
  };
  reconnectTimer = setTimeout(tryReconnect, 1000);
}

function closeSocketForLogout() {
  manualClose = true;
  clearTimeout(reconnectTimer);
  reconnectTimer = null;
  if (socket) {
    try {
      socket.onclose = null;
      socket.close();
    } catch {
      /* ignore */
    }
  }
  socket = null;
  wsReady = false;
  wsConnecting = null;
}

async function forceLogout(message = '') {
  const token = app.token;
  const account = app.user?.account || app.authDraft.account || '';
  closeSocketForLogout();
  hideLoading();
  closeModal();
  if (token) {
    fetch('/api/logout', { method: 'POST', headers: { Authorization: `Bearer ${token}` } }).catch(() => {});
  }
  app.token = '';
  localStorage.removeItem('maj_token');
  app.user = null;
  app.authMode = 'login';
  app.authDraft = { account, nickname: '', avatar: app.authDraft.avatar || 'jade' };
  app.authError = message || '';
  app.authBusy = false;
  app.audioOpen = false;
  clearGameState();
  setBodyScreen('auth');
  document.body.classList.remove('has-modal');
  dom.modal.innerHTML = '';
  scene?.setAmbient('hero');
  syncDock();
  renderAuth();
  if (message) showToast(message, 'error', 3200);
}

async function logout() {
  const token = app.token;
  closeSocketForLogout();
  if (token) {
    try {
      await fetch('/api/logout', { method: 'POST', headers: { Authorization: `Bearer ${token}` } });
    } catch {
      /* ignore */
    }
  }
  localStorage.removeItem('maj_token');
  const account = app.user?.account || '';
  app.token = '';
  app.user = null;
  app.authMode = 'login';
  app.authDraft = { account, nickname: '', avatar: app.authDraft.avatar || 'jade' };
  app.authError = '';
  app.authBusy = false;
  app.audioOpen = false;
  clearGameState();
  setBodyScreen('auth');
  hideLoading();
  closeModal();
  scene?.setAmbient('hero');
  syncDock();
  renderAuth();
  showToast('已登出，下次再來摸兩圈。', 'info', 2200);
}

// ==================================================================
// 接收訊息
// ==================================================================
function handleMessage(msg) {
  switch (msg.type) {
    case 'hello':
      if (msg.user) app.user = msg.user;
      break;
    case 'room':
      onRoomMessage(msg);
      break;
    case 'game':
      onGameMessage(msg);
      break;
    case 'left':
      onLeftMessage(msg);
      break;
    case 'error':
      onServerError(msg);
      break;
    default:
      break;
  }
}

function onLeftMessage(msg) {
  hideLoading();
  const wasInRoom = app.screen === 'room' || app.screen === 'game';
  clearGameState();
  app.pendingJoin = false;
  app.pendingCreate = false;
  if (msg.message) showToast(msg.message, 'info', 3000);
  if (!app.user) return;
  if (wasInRoom) showLobby();
}

function onServerError(msg) {
  hideLoading();
  app.actionLock = false;
  if (msg.fatal) {
    forceLogout(msg.message || '登入已失效，請重新登入。');
    return;
  }
  audio.playSfx('error');
  if (app.pendingJoin && app.screen === 'lobby') {
    app.pendingJoin = false;
    app.joinError = msg.message || '無法加入這間牌房。';
    renderLobby();
    setTimeout(() => document.getElementById('join-code')?.focus(), 30);
    return;
  }
  app.pendingJoin = false;
  app.pendingCreate = false;
  if (app.screen === 'lobby') renderLobby();
  else if (app.screen === 'room') renderRoom();
  else if (app.screen === 'game' && app.game) updateGameUI();
  showToast(msg.message || '動作沒有成功，請再試一次。', 'error', 2600);
}

// ==================================================================
// 對局
// ==================================================================
function seatName(absSeat, ctx = app.game) {
  if (!ctx) return '牌友';
  const { room, meta } = ctx;
  if (absSeat === meta.youSeat) return '你';
  return room?.seats?.[absSeat]?.name || '牌友';
}

function roundInfoFor(view) {
  return `<span class="round-wind">東風圈</span><span class="round-dot"></span><span class="round-no">第 ${view.handNo} 局</span><span class="wall-chip">${T.icon('tile')}<span>牌牆</span><b>${view.wallCount}</b></span>`;
}

function modeChipFor(meta, room) {
  if (meta.academy) return `<span class="mode-chip-dot mode-chip-dot--academy"></span><span>大牌學堂</span><small>${meta.academy.mode === 'learn' ? '學習模式' : '簡易模式'}・${escapeText(meta.academy.lesson.name)}</small>`;
  if (meta.modeKind === 'solo') return `<span class="mode-chip-dot"></span><span>單人牌局</span><small>你 × 3 位明星</small>`;
  if (meta.modeKind === 'team_practice') return `<span class="mode-chip-dot mode-chip-dot--crimson"></span><span>組隊練習</span><small>2v2・與曼妮同隊</small>`;
  return `<span class="mode-chip-dot mode-chip-dot--gold"></span><span>好友牌房</span><strong>${room?.code || ''}</strong>`;
}

function playerStatus(abs, view, meta, room) {
  if (view.phase === 'over') {
    if (view.result?.type === 'win' && view.result.winner === abs) return '本局勝出';
    return view.result?.type === 'draw' ? '流局' : '';
  }
  if (view.phase === 'claiming') {
    if (abs === meta.youSeat && view.claimOptions) return '可以宣告！';
    return '考慮宣告…';
  }
  if (view.phase === 'discard' && view.turn === abs) {
    const p = room.seats[abs];
    if (abs === meta.youSeat) return '輪到你了';
    return p?.isAI ? '思考中…' : '出牌中…';
  }
  return '';
}

function panelActive(abs, view, meta) {
  if (view.phase === 'discard' && view.turn === abs) return true;
  if (view.phase === 'claiming' && abs === meta.youSeat && !!view.claimOptions) return true;
  return false;
}

function academyShortStatus(view, lesson, progress) {
  if (view.selfActions?.canHu) return '大牌達成！按「自摸」胡牌';
  const counts = new Map();
  for (const t of progress.missing) counts.set(t, (counts.get(t) || 0) + 1);
  if (!counts.size) return '把多餘的牌打掉，繼續加油';
  return `還缺：${[...counts.entries()].map(([t, n]) => `${TILE_NAMES[t]}${n > 1 ? `×${n}` : ''}`).join('、')}`;
}

/** 大牌學堂對局中的左側目標卡（手機版隱藏，改用右上角「大牌目標」按鈕）。 */
function updateAcademyUI(view, meta) {
  const academy = meta.academy || null;
  document.body.classList.toggle('has-academy', !!academy);
  const topBtn = document.getElementById('academy-top-btn');
  const goal = document.getElementById('academy-goal');
  if (!academy) {
    topBtn?.classList.add('hidden');
    if (goal) {
      goal.classList.add('hidden');
      goal.innerHTML = '';
    }
    return;
  }
  topBtn?.classList.remove('hidden');
  if (!goal) return;
  const lesson = academy.lesson;
  const progress = getAcademyProgress(view.hand || [], lesson.targetCounts);
  const pct = progress.total ? Math.round((progress.matched / progress.total) * 100) : 0;
  const isLearn = academy.mode === 'learn';
  const status = academyShortStatus(view, lesson, progress);
  goal.classList.remove('hidden');
  goal.classList.toggle('is-ready', !!view.selfActions?.canHu);
  goal.innerHTML = `<button type="button" class="academy-goal__btn" data-action="open-academy-lesson" aria-label="打開大牌目標與教練提示">
    <span class="academy-goal__top"><span class="academy-goal__badge ${isLearn ? 'is-learn' : 'is-easy'}">${isLearn ? '學習模式' : '簡易模式'}</span><span class="academy-goal__more">${T.icon('book')} 目標卡</span></span>
    <span class="academy-goal__title">${escapeText(lesson.name)} <small>${escapeText(lesson.english)}</small></span>
    <span class="academy-goal__progress"><span class="academy-goal__bar"><i style="width:${pct}%"></i></span><b>${progress.matched}/${progress.total}</b></span>
    <span class="academy-goal__hint">${escapeText(status)}</span>
  </button>`;
}

/** 學習模式的必要牌保護：回傳提示文字；可自由打出時回傳空字串。 */
function academySelectionBlock(tileId) {
  const academy = app.game?.meta?.academy;
  if (!academy || academy.mode !== 'learn') return '';
  const { view } = app.game;
  if (view.selfActions?.canHu) return `你已經完成「${academy.lesson.name}」了！按「自摸」胡牌吧。`;
  if (isEssentialForLesson(view.hand, academy.lesson.targetCounts, tileId)) {
    return `教練提醒：${TILE_NAMES[getTileType(tileId)]} 是完成「${academy.lesson.name}」的必要牌，先留著。`;
  }
  return '';
}

function updateGameUI() {
  if (!app.game || app.screen !== 'game') return;
  const { view, meta, room } = app.game;
  const mySeat = meta.youSeat;
  const seats = room.seats;
  const chip = document.getElementById('game-mode-chip');
  if (chip) chip.innerHTML = modeChipFor(meta, room);
  const roundInfo = document.getElementById('game-round-info');
  if (roundInfo) roundInfo.innerHTML = roundInfoFor(view);

  const visualToAbs = (v) => (mySeat + v) % 4;
  const slots = [
    ['hud-top', visualToAbs(2)],
    ['hud-left', visualToAbs(3)],
    ['hud-right', visualToAbs(1)],
  ];
  for (const [id, abs] of slots) {
    const el = document.getElementById(id);
    const player = seats[abs];
    if (!el || !player) continue;
    const winner = view.phase === 'over' && view.result?.type === 'win' && view.result.winner === abs;
    el.innerHTML = T.seatPanelHtml(player, {
      active: panelActive(abs, view, meta),
      winner,
      dealer: view.dealer === abs,
      status: playerStatus(abs, view, meta, room),
      teamMode: !!meta.teamMode,
      kind: 'op',
    });
  }

  // 自己的 HUD
  const meEl = document.getElementById('hud-me');
  const me = seats[mySeat];
  if (meEl && me) {
    const activeMe = panelActive(mySeat, view, meta);
    const winnerMe = view.phase === 'over' && view.result?.type === 'win' && view.result.winner === mySeat;
    const teamCls = meta.teamMode ? T.TEAM_CLASSES[mySeat % 2] : 'gold';
    const teamTag = meta.teamMode ? `<span class="team-tag team-tag--${teamCls}">${T.TEAM_NAMES[mySeat % 2]}</span>` : '';
    const showDeadline = activeMe && view.deadline > 0;
    meEl.innerHTML = `<div class="me-panel ${activeMe ? 'is-active' : ''} ${winnerMe ? 'is-winner' : ''}">
      <div class="avatar-orb avatar-orb--${teamCls}">
        ${T.avatarForPlayer(me)}
        ${view.dealer === mySeat ? '<span class="dealer-pin" title="莊家">莊</span>' : ''}
        ${activeMe ? '<span class="turn-orbit" aria-hidden="true"></span>' : ''}
      </div>
      <div class="me-panel__copy">
        <div class="me-panel__name"><span class="seat-name">${escapeText(me.name)}</span><em class="pill pill--you">你</em>${teamTag}</div>
        <div class="me-panel__meta"><b class="seat-score">${T.fmtScore(me.score || 0)} 分</b><span class="me-panel__status">${escapeText(playerStatus(mySeat, view, meta, room))}</span></div>
      </div>
      ${showDeadline ? `<span class="deadline-pill">${T.icon('clock')}<b data-deadline="${view.deadline}">…</b><small>秒</small></span>` : ''}
    </div>`;
  }

  renderActionBar();
  updateHandSR();
  updateMobileHand();
  updateAcademyUI(view, meta);
  if (app.modal === 'lesson' && meta.academy) renderModal();
  if (view.phase === 'over' && app.resultVisible && !app.resultHidden) renderResultOverlay();
  updateCountdowns();
}

function deadlineChipHtml() {
  const v = app.game?.view;
  if (!v || !v.deadline) return '';
  return `<span class="action-timer" aria-label="剩餘時間">${T.icon('clock')}<b data-deadline="${v.deadline}">…</b><small>秒</small></span>`;
}

function renderActionBar() {
  const el = document.getElementById('action-bar');
  if (!el || !app.game) return;
  const { view, meta } = app.game;
  const mySeat = meta.youSeat;
  const academy = meta.academy || null;
  let html = '';
  if (view.phase === 'claiming' && view.claimOptions) {
    const o = view.claimOptions;
    const disabled = app.actionLock ? 'disabled' : '';
    html = `<div class="action-card action-card--claim">
      <div class="action-status"><span class="status-dot"></span><span>可以宣告！</span>${deadlineChipHtml()}</div>
      <div class="action-buttons">
        ${o.hu ? `<button class="act-btn act-btn--hu" data-action="claim" data-claim="hu" ${disabled}>胡 <small>胡牌</small></button>` : ''}
        ${o.gang ? `<button class="act-btn act-btn--gold" data-action="claim" data-claim="gang" ${disabled}>槓 <small>明槓</small></button>` : ''}
        ${o.peng ? `<button class="act-btn act-btn--jade" data-action="claim" data-claim="peng" ${disabled}>碰 <small>刻子</small></button>` : ''}
        ${(o.chow || []).map((c) => `<button class="act-btn act-btn--ink" data-action="claim" data-claim="chow" data-chow-start="${c.start}" ${disabled}>吃 <small>${escapeText(c.label)}</small></button>`).join('')}
        <button class="act-btn act-btn--pass" data-action="claim" data-claim="pass" ${disabled}>過 <small>不宣告</small></button>
      </div>
    </div>`;
  } else if (view.phase === 'claiming' && view.claimWaiting) {
    html = `<div class="action-wait"><span class="spinner spinner--light"></span><span>等待其他玩家表態…</span></div>`;
  } else if (view.phase === 'discard' && view.turn === mySeat) {
    const sa = view.selfActions || { canHu: false, angang: [], addGang: [] };
    const selId = app.selectedTileId;
    const selectedType = selId != null && view.hand.includes(selId) ? getTileType(selId) : null;
    const disabled = app.actionLock ? 'disabled' : '';
    const buttons = [];
    if (sa.canHu) buttons.push(`<button class="act-btn act-btn--hu act-btn--pulse" data-action="self-action" data-kind="hu" ${disabled}>自摸 <small>胡牌・+台</small></button>`);
    for (const t of sa.angang || []) {
      buttons.push(`<button class="act-btn act-btn--gold" data-action="self-action" data-kind="angang" data-tile-type="${t}" ${disabled}>暗槓 <small>${TILE_NAMES[t]}</small></button>`);
    }
    for (const t of sa.addGang || []) {
      buttons.push(`<button class="act-btn act-btn--gold" data-action="self-action" data-kind="addgang" data-tile-type="${t}" ${disabled}>加槓 <small>${TILE_NAMES[t]}</small></button>`);
    }
    if (selectedType != null) {
      buttons.unshift(`<button class="act-btn act-btn--discard" data-action="discard-selected" ${disabled}>打出 <small>${TILE_NAMES[selectedType]}</small><kbd>Enter</kbd></button>`);
    }
    buttons.push(`<button class="act-btn act-btn--hint" data-action="hint-discard" title="${academy ? '教練提示：挑一張最該打出的牌' : '讓 AI 幫你挑一張好牌'}" ${disabled}>${T.icon('tip')}<span>提示</span></button>`);
    const idleText = academy
      ? (sa.canHu ? `大牌完成！按「自摸」收下 ${academy.lesson.name}` : academy.mode === 'learn' ? '教練已鎖住必要牌・點選要打出的牌' : '好運摸牌已就緒・點選要打出的牌')
      : '輪到你了・請點選手牌';
    html = `<div class="action-card">
      <div class="action-status"><span class="status-dot"></span><span>${selectedType != null ? `已選 ${TILE_NAMES[selectedType]}・再按一次或按「打出」` : idleText}</span>${deadlineChipHtml()}</div>
      <div class="action-buttons">${buttons.join('')}</div>
    </div>`;
  }
  el.innerHTML = html;
  el.classList.toggle('is-visible', !!html);
}

function updateHandSR() {
  const el = document.getElementById('hand-sr');
  if (!el || !app.game) return;
  const { view, meta } = app.game;
  if (view.phase === 'over' || !view.hand?.length) {
    el.innerHTML = '';
    return;
  }
  const drawn = view.drawnTileId;
  const ordered = drawn != null && view.hand.includes(drawn) ? [...view.hand.filter((id) => id !== drawn), drawn] : view.hand;
  el.innerHTML = ordered
    .map((id) => {
      const type = getTileType(id);
      return `<button type="button" data-action="sr-select" data-tile-id="${id}" aria-pressed="${app.selectedTileId === id}">${TILE_NAMES[type]}${id === drawn ? '（剛摸到）' : ''}</button>`;
    })
    .join('');
}

/** 小螢幕用的手牌快捷列：沿用同一份牌面資料，提供足夠大的點擊目標。 */
function updateMobileHand() {
  const el = document.getElementById('mobile-hand');
  if (!el || !app.game) return;
  const { view } = app.game;
  const ordered = orderedHand();
  if (!ordered.length) {
    el.innerHTML = '';
    return;
  }
  const drawn = view.drawnTileId;
  el.innerHTML = ordered
    .map((id) => {
      const type = getTileType(id);
      const cls = [
        'mobile-tile',
        id === drawn ? 'is-drawn' : '',
        id === app.selectedTileId ? 'is-selected' : '',
      ].filter(Boolean).join(' ');
      return `<button type="button" class="${cls}" data-action="mobile-tile" data-tile-id="${id}" aria-label="${TILE_NAMES[type]}${id === drawn ? '，剛摸到' : ''}" aria-pressed="${id === app.selectedTileId}"><img src="${faceDataURL(type)}" alt="" draggable="false"></button>`;
    })
    .join('');
  const selected = el.querySelector('.is-selected');
  if (selected) {
    try {
      selected.scrollIntoView({ inline: 'nearest', block: 'nearest' });
    } catch {
      /* ignore */
    }
  }
}

function updateCountdowns() {
  if (app.screen !== 'game' || !app.game) return;
  const dl = app.game.view?.deadline;
  if (!dl) {
    app.countdownDeadline = 0;
    return;
  }
  const now = Date.now() + app.clockOffset;
  const ms = dl - now;
  if (app.countdownDeadline !== dl) {
    app.countdownDeadline = dl;
    app.lastTickSecond = null;
  }
  const secs = Math.max(0, Math.ceil(ms / 1000));
  document.querySelectorAll('[data-deadline]').forEach((el) => {
    if (el.dataset.deadline !== String(dl)) return;
    if (el.textContent !== String(secs)) el.textContent = String(secs);
    const urgent = secs <= 5;
    el.classList.toggle('is-urgent', urgent);
    el.closest('.action-timer, .deadline-pill')?.classList.toggle('is-urgent', urgent);
  });
  if (ms > 0 && ms <= 5600 && secs !== app.lastTickSecond && secs > 0) {
    app.lastTickSecond = secs;
    audio.playSfx('tick');
  }
}

function escapeText(value) {
  return String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// ------------------------------------------------------------------
// 事件提示與動畫
// ------------------------------------------------------------------
function showEventToast(text, tone = 'info', ms = 2200) {
  const el = document.getElementById('event-toast');
  if (!el) return;
  clearTimeout(app.eventToastTimer);
  el.textContent = text;
  el.dataset.tone = tone;
  el.classList.remove('is-visible');
  void el.offsetWidth;
  el.classList.add('is-visible');
  app.eventToastTimer = setTimeout(() => el.classList.remove('is-visible'), ms);
}

function hideEventToast() {
  clearTimeout(app.eventToastTimer);
  app.eventToastTimer = null;
  const el = document.getElementById('event-toast');
  if (el) el.classList.remove('is-visible');
}

function showCallBanner(text, sub, tone = 'gold') {
  const el = document.getElementById('call-banner');
  if (!el) return;
  clearTimeout(app.bannerTimer);
  el.dataset.tone = tone;
  el.innerHTML = `<span class="call-word">${escapeText(text)}</span><span class="call-sub">${escapeText(sub)}</span>`;
  el.classList.remove('is-showing');
  void el.offsetWidth;
  el.classList.add('is-showing');
  app.bannerTimer = setTimeout(() => el.classList.remove('is-showing'), 1150);
}

function hideCallBanner() {
  clearTimeout(app.bannerTimer);
  app.bannerTimer = null;
  const el = document.getElementById('call-banner');
  if (el) el.classList.remove('is-showing');
}

function handleGameEvent(ev) {
  if (!ev || !app.game) return;
  const { view, room, meta } = app.game;
  const mySeat = meta.youSeat;
  const name = (s) => seatName(s);
  const t = ev.tileType != null ? TILE_NAMES[ev.tileType] : '';
  switch (ev.type) {
    case 'discard':
      audio.playSfx('discard');
      showEventToast(`${name(ev.seat)} 打出 ${t}`, 'discard', 1800);
      break;
    case 'peng':
      audio.playSfx('peng');
      showCallBanner('碰！', `${name(ev.seat)}・${t}`, 'jade');
      showEventToast(`${name(ev.seat)} 碰了 ${t}`, 'claim', 2200);
      break;
    case 'gang':
      audio.playSfx('gang');
      showCallBanner('槓！', `${name(ev.seat)}・明槓 ${t}`, 'gold');
      showEventToast(`${name(ev.seat)} 明槓 ${t}`, 'claim', 2300);
      break;
    case 'angang':
      audio.playSfx('gang');
      showCallBanner('暗槓！', `${name(ev.seat)}・${t} × 4`, 'gold');
      showEventToast(`${name(ev.seat)} 暗槓四張 ${t}`, 'claim', 2300);
      break;
    case 'addgang':
      audio.playSfx('gang');
      showCallBanner('加槓！', `${name(ev.seat)}・${t}`, 'gold');
      showEventToast(`${name(ev.seat)} 加槓 ${t}`, 'claim', 2300);
      break;
    case 'chow': {
      audio.playSfx('chow');
      const seq = ev.start != null ? [0, 1, 2].map((i) => TILE_NAMES[ev.start + i]).join('、') : '';
      showCallBanner('吃！', `${name(ev.seat)}・${seq}`, 'ink');
      showEventToast(`${name(ev.seat)} 吃 ${t}，湊成 ${seq}`, 'claim', 2400);
      break;
    }
    case 'hu':
      audio.playSfx('hu', { soft: ev.seat !== mySeat });
      hideEventToast();
      scheduleResult(view.handNo, 560);
      break;
    case 'drawgame':
      audio.playSfx('drawgame');
      hideEventToast();
      scheduleResult(view.handNo, 360);
      break;
    default:
      break;
  }
}

function scheduleResult(handNo, delay) {
  clearTimeout(app.resultTimer);
  app.resultTimer = setTimeout(() => {
    app.resultTimer = null;
    if (!app.game || app.game.view.phase !== 'over' || app.game.view.handNo !== handNo) return;
    if (app.resultHidden) return;
    app.resultVisible = true;
    hideEventToast();
    hideCallBanner();
    renderResultOverlay();
  }, delay);
}

function resultSignature() {
  if (!app.game) return '';
  const { view, meta, room } = app.game;
  return JSON.stringify([
    meta.roomId,
    view.handNo,
    meta.isHost,
    meta.modeKind,
    view.result?.scoresAfter,
    room.seats.map((s) => [s.occupied, s.name, s.score, s.isHost, s.isAI]),
  ]);
}

function renderResultOverlay() {
  const root = document.getElementById('result-root');
  const reopen = document.getElementById('reopen-result');
  if (!root) return;
  const over = !!app.game && app.game.view.phase === 'over' && !!app.game.view.result;
  const overlayActive = over && !app.resultHidden && app.resultVisible;
  document.body.classList.toggle('has-result', overlayActive);
  if (!overlayActive) {
    root.innerHTML = '';
    if (reopen) reopen.classList.toggle('hidden', !(over && app.resultHidden));
    return;
  }
  const sig = resultSignature();
  if (sig === app.resultSig && root.querySelector('.result-overlay')) {
    if (reopen) reopen.classList.add('hidden');
    return;
  }
  app.resultSig = sig;
  const { view, meta, room } = app.game;
  root.innerHTML = T.resultTemplate({ view, meta, room, myId: app.user?.id });
  if (reopen) reopen.classList.add('hidden');
}

function hideResult() {
  if (!app.game || app.game.view.phase !== 'over') return;
  app.resultHidden = true;
  app.resultVisible = false;
  clearTimeout(app.resultTimer);
  app.resultTimer = null;
  app.resultSig = '';
  renderResultOverlay();
  if (audio.ctx) audio.playSfx('click');
}

function showResult() {
  if (!app.game || app.game.view.phase !== 'over') return;
  app.resultHidden = false;
  app.resultVisible = true;
  app.resultSig = '';
  renderResultOverlay();
  if (audio.ctx) audio.playSfx('click');
}

function onGameMessage(msg) {
  hideLoading();
  app.pendingJoin = false;
  app.pendingCreate = false;
  app.joinError = '';
  const prev = app.game;
  const entering = app.screen !== 'game' || !document.getElementById('game-shell');
  const handChanged =
    !prev ||
    prev.meta.roomId !== msg.meta.roomId ||
    prev.meta.youSeat !== msg.meta.youSeat ||
    prev.view.handNo !== msg.view.handNo ||
    (prev.room?.code || null) !== (msg.room?.code || null);
  app.clockOffset = (msg.meta.serverNow ?? Date.now()) - Date.now();
  app.actionLock = false;
  app.room = msg.room;
  app.game = { view: msg.view, meta: msg.meta, room: msg.room };
  if (entering) {
    closeModal();
    clearToasts();
    clearGameTimers();
    setBodyScreen('game');
    dom.screen.innerHTML = T.gameShellTemplate();
    app.lastEventKey = null;
    app.lastTurnKey = null;
    app.resultHidden = false;
    app.resultVisible = false;
    app.resultSig = '';
    app.selectedTileId = null;
    app.countdownDeadline = 0;
  }
  if (handChanged) {
    clearGameTimers();
    document.body.classList.remove('has-result');
    app.selectedTileId = null;
    app.resultHidden = false;
    app.resultVisible = false;
    app.resultSig = '';
    app.lastEventKey = null;
    app.lastTurnKey = null;
    app.countdownDeadline = 0;
    app.lastTickSecond = null;
    const rr = document.getElementById('result-root');
    if (rr) rr.innerHTML = '';
    document.getElementById('reopen-result')?.classList.add('hidden');
    hideCallBanner();
    hideEventToast();
  }
  if (scene) scene.setGameView(msg.view, msg.meta);
  const { view, meta } = app.game;
  if (app.selectedTileId != null && !(view.phase === 'discard' && view.turn === meta.youSeat && view.hand.includes(app.selectedTileId))) {
    app.selectedTileId = null;
  }
  scene?.setSelectedTile(app.selectedTileId);
  updateGameUI();
  processGameEvents(prev, msg, { entering, handChanged });
}

function processGameEvents(prev, msg, { entering, handChanged }) {
  const { view, meta } = msg;
  const mySeat = meta.youSeat;
  const ev = view.event;
  let freshEvent = false;
  if (ev) {
    const key = `${meta.roomId}:${view.handNo}:${ev.seq}`;
    if (app.lastEventKey !== key) {
      app.lastEventKey = key;
      freshEvent = true;
    }
  }
  if (handChanged) {
    audio.playSfx('deal');
    if (view.phase === 'discard') {
      if (meta.academy) showEventToast(`大牌學堂・${meta.academy.lesson.name}（${meta.academy.mode === 'learn' ? '學習模式' : '簡易模式'}）`, 'info', 2600);
      else showEventToast(`新一局開始・${seatName(view.dealer)}坐莊`, 'info', 2200);
    }
    if (view.phase === 'over') scheduleResult(view.handNo, 420);
  } else if (freshEvent && ev.type !== 'deal') {
    handleGameEvent(ev);
  }
  if (view.phase === 'over' && app.resultTimer == null && !app.resultVisible && !app.resultHidden) {
    scheduleResult(view.handNo, 420);
  }
  // 輪到自己或可宣告時的提示音
  if (view.phase === 'discard' && view.turn === mySeat) {
    const key = `d:${view.handNo}:${ev?.seq || 0}`;
    if (app.lastTurnKey !== key) {
      app.lastTurnKey = key;
      if (!handChanged) audio.playSfx('turn');
    }
  } else if (view.phase === 'claiming' && view.claimOptions) {
    const key = `c:${view.handNo}:${ev?.seq || 0}`;
    if (app.lastTurnKey !== key) {
      app.lastTurnKey = key;
      if (!handChanged) audio.playSfx('turn');
    }
  } else if (view.phase === 'over') {
    app.lastTurnKey = null;
  }
}

// ==================================================================
// 玩家操作
// ==================================================================
function selectOrDiscard(tileId) {
  if (!app.game || app.screen !== 'game') return;
  const { view, meta } = app.game;
  const mySeat = meta.youSeat;
  if (view.phase === 'claiming' && view.claimOptions) {
    audio.playSfx('error');
    showToast('請先選擇要吃、碰、槓、胡，或按「過」。', 'info', 1900);
    return;
  }
  if (view.phase !== 'discard' || view.turn !== mySeat) {
    audio.playSfx('error');
    return;
  }
  if (app.actionLock) return;
  if (!view.hand.includes(tileId)) return;
  const block = academySelectionBlock(tileId);
  if (block) {
    audio.playSfx('error');
    showToast(block, 'info', 2200);
    return;
  }
  if (app.selectedTileId === tileId) {
    discardSelected();
    return;
  }
  app.selectedTileId = tileId;
  scene?.setSelectedTile(tileId);
  audio.playSfx('select');
  renderActionBar();
  updateHandSR();
  updateMobileHand();
}

function discardSelected() {
  if (!app.game || app.actionLock) return;
  const { view, meta } = app.game;
  const mySeat = meta.youSeat;
  const tileId = app.selectedTileId;
  if (view.phase !== 'discard' || view.turn !== mySeat || tileId == null || !view.hand.includes(tileId)) return;
  const block = academySelectionBlock(tileId);
  if (block) {
    audio.playSfx('error');
    showToast(block, 'info', 2200);
    return;
  }
  app.actionLock = true;
  audio.playSfx('click');
  const sent = wsSend({ type: 'game:action', action: { action: 'discard', tileId } });
  if (!sent) {
    app.actionLock = false;
    return;
  }
  app.selectedTileId = null;
  scene?.setSelectedTile(null);
  renderActionBar();
  updateHandSR();
  updateMobileHand();
}

function submitClaim(claim, chowStart) {
  if (!app.game || app.actionLock) return;
  const { view } = app.game;
  const o = view.claimOptions;
  if (view.phase !== 'claiming' || !o) return;
  if (claim === 'hu' && !o.hu) return;
  if (claim === 'gang' && !o.gang) return;
  if (claim === 'peng' && !o.peng) return;
  if (claim === 'chow' && !(o.chow || []).some((c) => c.start === Number(chowStart))) return;
  app.actionLock = true;
  audio.playSfx('click');
  const action = { action: claim };
  if (claim === 'chow') action.chowStart = Number(chowStart);
  const sent = wsSend({ type: 'game:action', action });
  if (!sent) {
    app.actionLock = false;
    return;
  }
  renderActionBar();
}

function submitSelfAction(kind, tileType) {
  if (!app.game || app.actionLock) return;
  const { view, meta } = app.game;
  if (view.phase !== 'discard' || view.turn !== meta.youSeat) return;
  const sa = view.selfActions || {};
  if (kind === 'hu' && !sa.canHu) return;
  if (kind === 'angang' && !(sa.angang || []).includes(Number(tileType))) return;
  if (kind === 'addgang' && !(sa.addGang || []).includes(Number(tileType))) return;
  app.actionLock = true;
  if (kind === 'hu') audio.playSfx('click');
  else audio.playSfx('click');
  const action = { action: kind };
  if (kind === 'angang' || kind === 'addgang') action.tileType = Number(tileType);
  const sent = wsSend({ type: 'game:action', action });
  if (!sent) app.actionLock = false;
}

function orderedHand() {
  if (!app.game) return [];
  const { view } = app.game;
  const drawn = view.drawnTileId;
  return drawn != null && view.hand.includes(drawn) ? [...view.hand.filter((id) => id !== drawn), drawn] : [...view.hand];
}

function giveHint() {
  if (!app.game) return;
  const { view, meta } = app.game;
  if (app.actionLock || view.phase !== 'discard' || view.turn !== meta.youSeat) return;
  if (meta.academy) {
    const lesson = meta.academy.lesson;
    if (view.selfActions?.canHu) {
      audio.playSfx('select');
      showToast(`大牌完成了！按「自摸」收下${lesson.name}。`, 'success', 2300);
      return;
    }
    const type = coachDiscardType(view.hand, lesson.targetCounts);
    const id = type == null ? null : view.hand.find((x) => getTileType(x) === type);
    if (id == null) {
      showToast('目前沒有可以打出的多餘牌，先看看目標卡吧。', 'info', 2000);
      return;
    }
    app.selectedTileId = id;
    scene?.setSelectedTile(id);
    audio.playSfx('select');
    renderActionBar();
    updateHandSR();
    updateMobileHand();
    const need = lesson.targetCounts[type] || 0;
    showToast(
      need === 0
        ? `教練提示：打出「${TILE_NAMES[type]}」，它不在「${lesson.name}」的牌型裡。`
        : `教練提示：打出多出來的「${TILE_NAMES[type]}」。`,
      'info',
      2500,
    );
    return;
  }
  try {
    const id = chooseHintDiscard(view.hand, view.melds[meta.youSeat]?.length || 0);
    if (id == null) return;
    app.selectedTileId = id;
    scene?.setSelectedTile(id);
    audio.playSfx('select');
    renderActionBar();
    updateHandSR();
    updateMobileHand();
    showToast(`提示：打出「${TILE_NAMES[getTileType(id)]}」是個好選擇。`, 'info', 2300);
  } catch {
    showToast('目前無法提供提示。', 'error', 1800);
  }
}

function cycleSelection(delta) {
  if (!app.game) return;
  const { view, meta } = app.game;
  if (view.phase !== 'discard' || view.turn !== meta.youSeat || app.actionLock) return;
  let ordered = orderedHand();
  if (meta.academy?.mode === 'learn') {
    if (view.selfActions?.canHu) {
      audio.playSfx('error');
      showToast(`你已經完成「${meta.academy.lesson.name}」了！按「自摸」胡牌吧。`, 'info', 2100);
      return;
    }
    ordered = ordered.filter((id) => !isEssentialForLesson(view.hand, meta.academy.lesson.targetCounts, id));
  }
  if (!ordered.length) return;
  const idx = app.selectedTileId != null ? ordered.indexOf(app.selectedTileId) : -1;
  const nextIdx = idx === -1 ? (delta > 0 ? 0 : ordered.length - 1) : (idx + delta + ordered.length) % ordered.length;
  app.selectedTileId = ordered[nextIdx];
  scene?.setSelectedTile(app.selectedTileId);
  audio.playSfx('select');
  renderActionBar();
  updateHandSR();
  updateMobileHand();
}

function clearSelection() {
  app.selectedTileId = null;
  scene?.setSelectedTile(null);
  renderActionBar();
  updateHandSR();
  updateMobileHand();
}

function requestLeaveTable() {
  if (!app.game) return;
  const { view, meta } = app.game;
  if (view.phase === 'over') {
    const isOnline = meta.modeKind === 'online';
    if (isOnline && meta.isHost) wsSend({ type: 'room:close' });
    else wsSend({ type: 'room:leave' });
    return;
  }
  app.modal = 'leave';
  renderModal();
}

// ==================================================================
// 加入房間 / 快速開始
// ==================================================================
function submitJoin() {
  if (app.pendingJoin) return;
  const input = document.getElementById('join-code');
  const code = String(input?.value ?? app.joinCode ?? '').trim().toUpperCase();
  app.joinCode = code;
  if (!/^[A-Z0-9]{4}$/.test(code)) {
    app.joinError = '請輸入 4 位數的牌房代號（英文字母或數字）。';
    renderLobby();
    setTimeout(() => document.getElementById('join-code')?.focus(), 30);
    return;
  }
  app.joinError = '';
  app.pendingJoin = true;
  const errEl = document.getElementById('join-error');
  if (errEl) {
    errEl.classList.remove('is-visible');
    errEl.textContent = '';
  }
  if (!wsSend({ type: 'room:join', code })) {
    app.pendingJoin = false;
    return;
  }
  showLoading('正在前往牌房…');
}

// ==================================================================
// 全域事件
// ==================================================================
async function handleAction(action, el) {
  if (!action) return;
  switch (action) {
    case 'auth-tab': {
      if (app.authBusy) return;
      const mode = el.dataset.mode === 'login' ? 'login' : 'register';
      if (mode === app.authMode) return;
      app.authMode = mode;
      app.authError = '';
      renderAuth();
      setTimeout(() => document.querySelector(mode === 'login' ? '#auth-password' : '#auth-account')?.focus(), 30);
      return;
    }
    case 'pick-avatar': {
      if (app.authBusy) return;
      const av = el.dataset.avatar;
      if (!av) return;
      const nameInput = document.getElementById('auth-nickname');
      if (nameInput) app.authDraft.nickname = nameInput.value;
      const accountInput = document.getElementById('auth-account');
      if (accountInput) app.authDraft.account = accountInput.value;
      app.authDraft.avatar = av;
      if (audio.ctx) audio.playSfx('select');
      const picker = document.getElementById('avatar-picker');
      if (picker) {
        picker.querySelectorAll('.avatar-choice').forEach((btn) => {
          const active = btn.dataset.avatar === av;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-checked', String(active));
        });
      } else {
        renderAuth();
      }
      return;
    }
    case 'logout':
      await logout();
      return;
    case 'toggle-bgm':
      await audio.toggleMusic();
      if (audio.getState().running && audio.getState().musicOn) audio.playSfx('click');
      syncDock();
      return;
    case 'toggle-sfx':
      await audio.toggleSfx();
      audio.playSfx('click');
      syncDock();
      return;
    case 'toggle-audio-panel':
      app.audioOpen = !app.audioOpen;
      syncDock();
      return;
    case 'set-track':
      await audio.setTrack(el.dataset.track);
      audio.playSfx('select');
      syncDock();
      return;
    case 'start-solo':
      if (app.pendingCreate) return;
      app.pendingCreate = true;
      if (wsSend({ type: 'solo:start', mode: 'solo' })) showLoading('正在為你洗牌…');
      else app.pendingCreate = false;
      return;
    case 'start-practice':
      if (app.pendingCreate) return;
      app.pendingCreate = true;
      if (wsSend({ type: 'solo:start', mode: 'team_practice' })) showLoading('正在召集明星隊友…');
      else app.pendingCreate = false;
      return;
    case 'open-academy':
      if (app.pendingCreate) return;
      app.modal = 'academy';
      app.modalData = { mode: el.dataset.mode === 'easy' ? 'easy' : 'learn' };
      renderModal();
      if (audio.ctx) audio.playSfx('click');
      return;
    case 'academy-mode':
      if (app.modal !== 'academy') return;
      app.modalData = { mode: el.dataset.mode === 'easy' ? 'easy' : 'learn' };
      renderModal();
      if (audio.ctx) audio.playSfx('select');
      return;
    case 'start-academy': {
      if (app.pendingCreate) return;
      const lessonId = el.dataset.lesson || '';
      const mode = el.dataset.mode === 'easy' ? 'easy' : 'learn';
      if (!lessonId) return;
      app.pendingCreate = true;
      closeModal();
      if (wsSend({ type: 'solo:start', mode, lessonId })) showLoading(mode === 'learn' ? '教練正在為你擺好大牌牌型…' : '好運正在醞釀…');
      else app.pendingCreate = false;
      return;
    }
    case 'open-academy-lesson':
      if (!app.game?.meta?.academy) return;
      app.modal = 'lesson';
      renderModal();
      if (audio.ctx) audio.playSfx('click');
      return;
    case 'academy-restart':
      if (app.pendingCreate) return;
      app.pendingCreate = true;
      if (wsSend({ type: 'academy:restart' })) {
        closeModal();
        showLoading('正在重新擺好這一課的牌…');
      } else app.pendingCreate = false;
      return;
    case 'create-room':
      if (app.pendingCreate) return;
      app.pendingCreate = true;
      app.joinError = '';
      if (wsSend({ type: 'room:create', teamMode: true })) showLoading('正在佈置私人牌房…');
      else app.pendingCreate = false;
      return;
    case 'take-seat':
      audio.playSfx('click');
      wsSend({ type: 'room:seat', seat: Number(el.dataset.seat) });
      return;
    case 'add-bot':
      audio.playSfx('click');
      wsSend({ type: 'room:addBot' });
      return;
    case 'remove-bot':
      audio.playSfx('click');
      wsSend({ type: 'room:removeBot', seat: Number(el.dataset.seat) });
      return;
    case 'start-room':
      audio.playSfx('click');
      if (wsSend({ type: 'room:start' })) showLoading('正在發牌…');
      return;
    case 'leave-room':
      showLoading('正在離開牌房…');
      if (!wsSend({ type: 'room:leave' })) hideLoading();
      return;
    case 'copy-code': {
      const code = app.room?.code;
      if (code) copyText(code, '牌房代號已複製，快傳給隊友！');
      return;
    }
    case 'copy-invite': {
      const code = app.room?.code;
      if (code) copyText(`快來《摸魚三缺一》和我組隊打牌！牌房代號：${code}，加入網址：${location.origin}`, '邀請文字已複製，貼給隊友就能一起開桌！');
      return;
    }
    case 'open-rules':
      openRules();
      return;
    case 'close-modal':
      closeModal();
      return;
    case 'modal-backdrop':
      return; // 由 click handler 判斷是否點在背景
    case 'leave-table':
      requestLeaveTable();
      return;
    case 'confirm-leave':
      closeModal();
      showLoading('正在離開牌桌…');
      if (!wsSend({ type: 'room:leave' })) hideLoading();
      return;
    case 'reset-camera':
      scene?.resetCamera();
      audio.playSfx('click');
      showToast('已重置牌桌視角。', 'info', 1500);
      return;
    case 'next-hand':
      if (app.actionLock) return;
      app.actionLock = true;
      audio.playSfx('click');
      if (wsSend({ type: 'room:nextHand' })) showLoading('正在洗牌，準備下一局…');
      else app.actionLock = false;
      return;
    case 'result-leave':
      showLoading('正在離開牌桌…');
      if (!wsSend({ type: 'room:leave' })) hideLoading();
      return;
    case 'result-close':
      showLoading('正在結束牌房…');
      if (!wsSend({ type: 'room:close' })) hideLoading();
      return;
    case 'hide-result':
      hideResult();
      return;
    case 'show-result':
      showResult();
      return;
    case 'discard-selected':
      discardSelected();
      return;
    case 'claim':
      submitClaim(el.dataset.claim, el.dataset.chowStart);
      return;
    case 'self-action':
      submitSelfAction(el.dataset.kind, el.dataset.tileType);
      return;
    case 'hint-discard':
      giveHint();
      return;
    case 'sr-select':
      selectOrDiscard(Number(el.dataset.tileId));
      return;
    case 'mobile-tile':
      selectOrDiscard(Number(el.dataset.tileId));
      return;
    default:
      return;
  }
}

function onDocumentClick(e) {
  const actionEl = e.target.closest?.('[data-action]');
  if (app.audioOpen && !e.target.closest?.('#sound-dock')) {
    app.audioOpen = false;
    syncDock();
  }
  if (!actionEl) return;
  const action = actionEl.dataset.action;
  if (action === 'modal-backdrop') {
    if (e.target === actionEl) closeModal();
    return;
  }
  if (actionEl.disabled) return;
  Promise.resolve(handleAction(action, actionEl)).catch((err) => {
    console.error(err);
    hideLoading();
    app.actionLock = false;
    showToast('處理動作時發生錯誤，請再試一次。', 'error', 2200);
  });
}

function onDocumentSubmit(e) {
  if (e.target.id === 'auth-form') {
    submitAuth(e);
  } else if (e.target.id === 'join-form') {
    e.preventDefault();
    submitJoin();
  }
}

function onDocumentInput(e) {
  const t = e.target;
  if (!t) return;
  if (t.id === 'join-code') {
    const v = String(t.value || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 4);
    app.joinCode = v;
    if (t.value !== v) t.value = v;
    if (app.joinError) {
      app.joinError = '';
      const er = document.getElementById('join-error');
      if (er) {
        er.classList.remove('is-visible');
        er.textContent = '';
      }
    }
    return;
  }
  if (t.id === 'auth-account') {
    app.authDraft.account = t.value;
    return;
  }
  if (t.id === 'auth-nickname') {
    app.authDraft.nickname = t.value;
    const initial = (Array.from(t.value.trim())[0] || '雀').toUpperCase();
    document.querySelectorAll('#avatar-picker .seal-glyph').forEach((g) => {
      g.textContent = initial;
    });
    return;
  }
  if (t.matches?.('[data-audio-volume]')) {
    const v = Math.min(1, Math.max(0, Number(t.value) / 100));
    if (t.dataset.audioVolume === 'music') audio.setMusicVolume(v);
    else audio.setSfxVolume(v);
    const out = t.parentElement?.querySelector('output');
    if (out) out.textContent = String(Math.round(v * 100));
  }
}

function onDocumentChange(e) {
  const t = e.target;
  if (t?.matches?.('[data-audio-volume]')) {
    syncDock();
  }
}

function onDocumentKeydown(e) {
  const t = e.target;
  const typing = t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable);
  if (e.key === 'Escape') {
    if (app.modal) {
      closeModal();
      e.preventDefault();
      return;
    }
    if (app.audioOpen) {
      app.audioOpen = false;
      syncDock();
      return;
    }
    if (typing) return;
    if (app.screen === 'game' && app.game) {
      const { view } = app.game;
      if (!app.resultHidden && app.resultVisible && view.phase === 'over') {
        hideResult();
        e.preventDefault();
        return;
      }
      if (view.phase === 'discard' && app.selectedTileId != null) {
        clearSelection();
        e.preventDefault();
      }
    }
    return;
  }
  if (typing || app.modal || app.screen !== 'game' || !app.game) return;
  const { view, meta } = app.game;
  if (e.key === 'Enter') {
    if (view.phase === 'discard' && view.turn === meta.youSeat && app.selectedTileId != null) {
      e.preventDefault();
      discardSelected();
    }
  } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    if (view.phase === 'discard' && view.turn === meta.youSeat) {
      e.preventDefault();
      cycleSelection(e.key === 'ArrowRight' ? 1 : -1);
    }
  } else if (e.key === 'h' || e.key === 'H') {
    if (view.phase === 'discard' && view.turn === meta.youSeat) {
      e.preventDefault();
      giveHint();
    }
  }
}

function onSceneTileClick(tileId) {
  selectOrDiscard(tileId);
}

// ==================================================================
// 啟動
// ==================================================================
function showBootError(error) {
  console.error('3D 場景啟動失敗：', error);
  if (dom.bootError) {
    dom.bootError.classList.remove('hidden');
    dom.bootError.innerHTML = `<div class="boot-error__card"><span class="brand-seal"><span>雀</span></span><h2>3D 牌桌暫時無法載入</h2><p>這個瀏覽器目前無法啟用 WebGL。請使用支援硬體加速的 Chrome、Edge 或 Firefox，並確認已開啟「圖形加速」，再重新整理頁面。</p><button class="btn btn--gold" onclick="location.reload()">重新整理</button></div>`;
  }
}

async function boot() {
  if (dom.bootError) dom.bootError.classList.add('hidden');
  initDock();
  document.addEventListener('click', onDocumentClick);
  document.addEventListener('submit', onDocumentSubmit);
  document.addEventListener('input', onDocumentInput);
  document.addEventListener('change', onDocumentChange);
  document.addEventListener('keydown', onDocumentKeydown);

  // 先載入字型，再產生 Canvas 牌面貼圖
  try {
    await Promise.race([
      Promise.all([
        document.fonts.ready,
        document.fonts.load('900 48px "Noto Serif TC"', '摸魚三缺一'),
        document.fonts.load('600 20px "Noto Sans TC"', '摸魚三缺一'),
      ]),
      new Promise((resolve) => setTimeout(resolve, 2200)),
    ]);
  } catch {
    /* 使用系統後備字型 */
  }

  try {
    scene = new MahjongScene(document.getElementById('scene'), { onTileClick: onSceneTileClick });
    scene.init();
    scene.setAmbient('hero');
  } catch (err) {
    scene = null;
    showBootError(err);
    document.body.classList.add('no-webgl');
  }

  setBodyScreen('auth');
  renderAuth();
  document.body.classList.add('is-ready');
  countdownTimer = setInterval(updateCountdowns, 140);

  // 已登入過：以 token 換回會員資料，直接進大廳
  if (app.token) {
    try {
      const res = await fetch('/api/me', { headers: { Authorization: `Bearer ${app.token}` } });
      if (res.ok) {
        const data = await res.json();
        if (data.user) {
          app.user = data.user;
          app.authDraft = { account: data.user.account, nickname: data.user.nickname, avatar: data.user.avatar };
          await showLobby();
        }
      } else {
        app.token = '';
        localStorage.removeItem('maj_token');
      }
    } catch {
      /* 保持登入畫面，之後可手動登入 */
    }
  }
}

boot().catch((err) => {
  console.error(err);
  showBootError(err);
});
