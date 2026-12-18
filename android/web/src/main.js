/**
 * 摸魚三缺一・Q雀麻將館 — Android Q版主程式
 * 2D 麻將 × Q版明星公仔 × 原創 BGM／搞笑語音 × 本機存檔 × 四人房連線
 */
import './styles.css';
import { AudioEngine } from '../../../src/audio.js';
import { faceDataURL } from '../../../src/tilefaces.js';
import { TILE_NAMES, getTileType } from '../../../shared/engine.mjs';
import { coachDiscardType, getAcademyProgress, getLesson } from '../../../shared/academy.mjs';
import { chooseDiscard } from '../../../shared/ai.mjs';
import { LocalMatch } from './localMatch.js';
import { OnlineClient } from './onlineClient.js';
import { VoiceBox } from './voice.js';
import { loadSave, writeSave, vibrate, finishApp } from './store.js';
import { applyResultToProfile, normalizeServerUrl, rankInfo } from './rewards.js';
import { getItem } from './items.js';
import * as UI from './templates.js';

const state = {
  save: loadSave(),
  screen: 'landing', // landing | home | room | game
  modal: null,
  current: null, // {view, meta, room}
  source: null, // local | online
  local: null,
  online: null,
  onlineBusy: false,
  onlineStatus: '',
  onlineRoom: null,
  onlineYou: null,
  roomError: '',
  selectedTileId: null,
  swapSelectedIds: [],
  actionLock: false,
  resultHidden: false,
  lastReward: null,
  lastRewardKey: '',
  lastEventKey: '',
  lastHandKey: '',
  speech: null,
  nicknameDraft: null,
  clockOffset: 0,
  audioUnlocked: false,
};

const esc = UI.esc;
const QA_FAST = new URLSearchParams(location.search).get('fast') === '1';

// ------------------------------------------------------------------
// 音響：原創 BGM 沿用網頁版的 AudioEngine；搞笑語音用預錄 MP3。
// ------------------------------------------------------------------
const bgm = new AudioEngine();
{
  const s = state.save.settings;
  bgm.musicOn = s.musicOn;
  bgm.sfxOn = s.sfxOn;
  bgm.musicVolume = s.musicVolume;
  bgm.sfxVolume = s.sfxVolume;
  bgm.trackId = s.trackId === 'moon' ? 'moon' : 'shanghai';
}
let ducked = false;
let speechTimer = null;

function applyDuck() {
  if (!bgm.ctx || !bgm.musicGain) return;
  const target = bgm.musicOn ? bgm.musicVolume * (ducked ? 0.28 : 1) : 0;
  try { bgm.musicGain.gain.setTargetAtTime(target, bgm.ctx.currentTime, 0.07); } catch { /* ignore */ }
}

const voiceBox = new VoiceBox({
  onSay: (payload) => {
    state.speech = payload;
    if (speechTimer) clearTimeout(speechTimer);
    const ms = Math.min(7000, Math.max(3000, 2100 + payload.text.length * 90));
    speechTimer = setTimeout(() => {
      state.speech = null;
      renderSpeech();
    }, ms);
    renderSpeech();
  },
  onStart: () => { ducked = true; applyDuck(); },
  onEnd: () => { ducked = false; applyDuck(); },
});
voiceBox.setEnabled(!!state.save.settings.voiceOn);
voiceBox.setVolume(state.save.settings.voiceVolume);
voiceBox.setLanguage(state.save.settings.voiceLang || 'cantonese');

function sfx(name) {
  try { bgm.playSfx(name); } catch { /* ignore */ }
}

function say(char, group, opts = {}) {
  if (!UI.CHAR_META[char]?.voice && char !== 'player') return null;
  if (char === 'player') return null;
  return voiceBox.say(char, group, opts);
}

async function unlockAudio() {
  if (state.audioUnlocked) return;
  state.audioUnlocked = true;
  try { await bgm.unlock(); } catch { /* ignore */ }
}

function syncAudioFromSettings() {
  const s = state.save.settings;
  bgm.musicOn = !!s.musicOn;
  bgm.sfxOn = !!s.sfxOn;
  bgm.musicVolume = s.musicVolume;
  bgm.sfxVolume = s.sfxVolume;
  bgm.trackId = s.trackId === 'moon' ? 'moon' : 'shanghai';
  voiceBox.setEnabled(!!s.voiceOn);
  voiceBox.setVolume(s.voiceVolume);
  voiceBox.setLanguage(s.voiceLang || 'cantonese');
}

async function setMusicOn(on) {
  const s = state.save.settings;
  s.musicOn = !!on;
  writeSave(state.save);
  try { await bgm.setMusicEnabled(!!on); } catch { /* ignore */ }
  if (ducked) applyDuck();
}

async function setSfxOn(on) {
  state.save.settings.sfxOn = !!on;
  writeSave(state.save);
  if (on) { try { await bgm.setSfxEnabled(true); } catch { /* ignore */ } }
  else { try { await bgm.setSfxEnabled(false); } catch { /* ignore */ } }
}

function setVoiceOn(on) {
  state.save.settings.voiceOn = !!on;
  writeSave(state.save);
  voiceBox.setEnabled(!!on);
  if (!on) { state.speech = null; renderSpeech(); }
}

function setVolume(key, value) {
  const v = Math.min(1, Math.max(0, Number(value)));
  if (!Number.isFinite(v)) return;
  state.save.settings[key] = v;
  writeSave(state.save);
  if (key === 'musicVolume') { bgm.setMusicVolume(v); if (ducked) applyDuck(); }
  else if (key === 'sfxVolume') bgm.setSfxVolume(v);
  else if (key === 'voiceVolume') voiceBox.setVolume(v);
}

async function setTrack(id) {
  const track = id === 'moon' ? 'moon' : 'shanghai';
  state.save.settings.trackId = track;
  writeSave(state.save);
  try { await bgm.setTrack(track); } catch { /* ignore */ }
  if (ducked) applyDuck();
}

function setVoiceLanguage(lang) {
  const v = lang === 'mandarin' ? 'mandarin' : 'cantonese';
  state.save.settings.voiceLang = v;
  writeSave(state.save);
  voiceBox.setLanguage(v);
  state.speech = null;
  renderSpeech();
  return v;
}

// ------------------------------------------------------------------
// 畫面工具
// ------------------------------------------------------------------
function toast(text, tone = 'info', ms = 2300) {
  const root = document.getElementById('toast-root');
  if (!root) return;
  const el = document.createElement('div');
  el.className = `qtoast qtoast--${tone}`;
  el.textContent = text;
  root.appendChild(el);
  while (root.children.length > 3) root.firstElementChild?.remove();
  setTimeout(() => {
    el.classList.add('is-out');
    setTimeout(() => el.remove(), 260);
  }, ms);
}

function renderSpeech() {
  const el = document.getElementById('speech-bubble');
  if (!el) return;
  if (!state.speech) {
    el.classList.remove('is-visible');
    el.innerHTML = '';
    return;
  }
  const meta = UI.CHAR_META[state.speech.char] || { label: state.speech.label || '', title: '' };
  el.innerHTML = `<span class="speech-speaker">${esc(state.speech.label || meta.label)}<small>${esc(meta.title || '')}</small></span><p>${esc(state.speech.text)}</p>`;
  el.classList.add('is-visible');
}

function render() {
  const root = document.getElementById('app');
  if (!root) return;
  if (state.screen === 'landing') root.innerHTML = UI.landingHtml(state);
  else if (state.screen === 'home') root.innerHTML = UI.homeHtml(state);
  else if (state.screen === 'room') root.innerHTML = UI.roomHtml(state);
  else root.innerHTML = UI.gameHtml(state);
  document.body.dataset.screen = state.screen;
  document.body.classList.toggle('in-game', state.screen === 'game');
  renderSpeech();
}

function renderModal() {
  const root = document.getElementById('modal-root');
  if (!root) return;
  root.innerHTML = UI.modalHtml(state);
  document.body.classList.toggle('has-sheet', !!state.modal);
}

function openModal(modal) {
  state.modal = modal;
  renderModal();
}

function clearModalDom() {
  state.modal = null;
  const root = document.getElementById('modal-root');
  if (root) root.innerHTML = '';
  document.body.classList.remove('has-sheet');
}

function commitNickname() {
  if (state.nicknameDraft == null) return true;
  const clean = String(state.nicknameDraft).replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 12);
  if (clean.length < 2) {
    toast('暱稱至少要 2 個字喔～', 'error', 2000);
    state.nicknameDraft = state.save.profile.nickname;
    const input = document.getElementById('set-nickname');
    if (input) input.value = state.nicknameDraft;
    return false;
  }
  if (clean !== state.save.profile.nickname) {
    state.save.profile.nickname = clean;
    writeSave(state.save);
  }
  state.nicknameDraft = null;
  return true;
}

function closeModal() {
  if (!state.modal) return;
  if (state.modal.type === 'settings') commitNickname();
  clearModalDom();
  render();
}

function openSettings() {
  state.nicknameDraft = state.save.profile.nickname;
  openModal({ type: 'settings' });
}

function openHelp() {
  openModal({ type: 'help' });
}

function openTarget() {
  if (!state.current?.meta?.academy) return;
  openModal({ type: 'target' });
}

function defaultServerUrl() {
  if (location.protocol === 'http:' || location.protocol === 'https:') return location.origin;
  return 'http://10.0.2.2:8080';
}

function openOnline() {
  openModal({
    type: 'online',
    serverUrl: state.save.settings.serverUrl || defaultServerUrl(),
    joinCode: '',
    error: '',
    busy: false,
    status: '',
  });
}

// ------------------------------------------------------------------
// 本機牌局
// ------------------------------------------------------------------
function welcomeForEntering(snapshot) {
  const { meta, room } = snapshot;
  if (meta.modeKind === 'easy' && meta.academy?.lesson) {
    const char = UI.LESSON_CHAR[meta.academy.lesson.id] || 'zhou';
    say(char, 'easy');
  } else if (meta.modeKind === 'classic') {
    const options = ['dabao', 'zhou', 'honghong'];
    say(options[Math.floor(Math.random() * options.length)], Math.random() < 0.6 ? 'greet' : 'taunt');
  } else if (meta.modeKind === 'online') {
    const aiSeat = (room.seats || []).find((s) => s?.isAI && UI.CHAR_META[UI.seatCharacterId(s)]?.voice);
    if (aiSeat) say(UI.seatCharacterId(aiSeat), 'greet');
  }
}

function startLocalGame(mode, lessonId = null, options = {}) {
  if (state.online) {
    try { state.online.disconnect(); } catch { /* ignore */ }
    state.online = null;
  }
  if (state.local) {
    try { state.local.destroy(); } catch { /* ignore */ }
    state.local = null;
  }
  if (lessonId) {
    const lesson = getLesson(lessonId);
    if (!lesson) { toast('找不到這個大牌心願，請再選一次。', 'error'); return; }
  }
  const ruleSet = mode === 'easy' ? 'taiwan' : (options.ruleSet === 'japan' ? 'japan' : 'taiwan');
  const minScore = mode === 'easy'
    ? 0
    : Math.max(0, Math.floor(Number(options.minScore ?? (ruleSet === 'japan' ? state.save.settings.minHan : state.save.settings.minTai)) || 0));
  clearModalDom();
  state.screen = 'game';
  state.source = 'local';
  state.current = null;
  state.selectedTileId = null;
  state.swapSelectedIds = [];
  state.actionLock = false;
  state.resultHidden = false;
  state.lastReward = null;
  state.lastRewardKey = '';
  state.lastEventKey = '';
  state.lastHandKey = '';
  state.speech = null;
  if (speechTimer) { clearTimeout(speechTimer); speechTimer = null; }
  voiceBox.stop();
  const match = new LocalMatch({
    mode,
    lessonId,
    profile: state.save.profile,
    ruleSet,
    minScore,
    openingSwap: options.openingSwap !== false,
    items: mode === 'classic',
    ...(QA_FAST ? { aiDelay: 70, easyAiDelay: 35 } : {}),
    onChange: (snapshot) => handleGameSnapshot(snapshot, { from: 'local' }),
    onFinish: ({ result, snapshot }) => maybeSettle(result, snapshot),
  });
  state.local = match;
  try {
    match.start({ handNo: 1, dealer: 0, scores: [0, 0, 0, 0], ...(mode === 'easy' ? { lessonId } : {}) });
  } catch (err) {
    console.error(err);
    toast(err?.message || '無法開始牌局。', 'error');
    state.source = null;
    state.screen = 'home';
    render();
    return;
  }
  if (state.screen !== 'game' || !state.current) render();
}

// ------------------------------------------------------------------
// 連線四人房
// ------------------------------------------------------------------
function bindOnlineClient(client) {
  client.onRoom = (msg) => {
    if (state.online !== client) return;
    state.onlineRoom = msg.room;
    state.onlineYou = msg.you;
    state.onlineBusy = false;
    state.onlineStatus = '';
    state.roomError = '';
    if (state.modal?.type === 'online') clearModalDom();
    state.screen = 'room';
    state.source = null;
    state.current = null;
    state.actionLock = false;
    sfx('join');
    render();
  };
  client.onGame = (msg) => {
    if (state.online !== client) return;
    state.onlineBusy = false;
    state.onlineStatus = '';
    state.roomError = '';
    if (state.modal) clearModalDom();
    state.screen = 'game';
    state.source = 'online';
    state.actionLock = false;
    handleGameSnapshot({ view: msg.view, meta: msg.meta, room: msg.room }, { from: 'online' });
  };
  client.onError = (msg) => {
    if (state.online !== client) return;
    state.onlineBusy = false;
    state.actionLock = false;
    const message = msg?.message || '動作沒有成功，請再試一次。';
    sfx('error');
    if (state.modal?.type === 'online') {
      if (state.modal.busy) state.modal.busy = false;
      state.modal.status = '';
      state.modal.error = message;
      renderModal();
    } else if (state.screen === 'room') {
      state.roomError = message;
      render();
    } else if (state.screen === 'game') {
      toast(message, 'error', 2600);
      render();
    } else {
      toast(message, 'error', 2600);
    }
  };
  client.onLeft = (msg) => {
    if (state.online !== client) return;
    handleOnlineGone(msg?.message || '已離開四人房。', 'info');
  };
  client.onClose = (reason) => {
    if (state.online !== client) return;
    const wasPlaying = state.source === 'online' || state.screen === 'room' || state.screen === 'game';
    if (wasPlaying) handleOnlineGone(reason || '與雀館伺服器的連線中斷了。', 'error');
    else if (state.modal?.type === 'online') {
      state.modal.busy = false;
      state.modal.error = reason || '與雀館伺服器的連線中斷了。';
      state.online = null;
      renderModal();
    } else {
      state.online = null;
    }
  };
  client.onStatus = (text) => {
    if (state.online !== client) return;
    state.onlineStatus = text || '';
    if (state.modal?.type === 'online') {
      state.modal.status = text || '';
      if (text) renderModal();
    }
  };
}

function handleOnlineGone(message, tone = 'info') {
  const client = state.online;
  state.online = null;
  state.onlineBusy = false;
  state.onlineStatus = '';
  state.onlineRoom = null;
  state.onlineYou = null;
  state.roomError = '';
  if (client) {
    try { client.disconnect(); } catch { /* ignore */ }
  }
  state.actionLock = false;
  state.source = null;
  state.current = null;
  state.selectedTileId = null;
  state.resultHidden = false;
  state.lastReward = null;
  state.lastRewardKey = '';
  state.lastEventKey = '';
  state.lastHandKey = '';
  state.modal = null;
  const root = document.getElementById('modal-root');
  if (root) root.innerHTML = '';
  document.body.classList.remove('has-sheet');
  state.speech = null;
  if (speechTimer) { clearTimeout(speechTimer); speechTimer = null; }
  voiceBox.stop();
  state.screen = 'home';
  if (message) toast(message, tone, 2600);
  render();
}

async function ensureOnlineClient() {
  const modal = state.modal;
  if (!modal || modal.type !== 'online') return null;
  const url = normalizeServerUrl(modal.serverUrl ?? state.save.settings.serverUrl ?? defaultServerUrl());
  if (!url) {
    modal.error = '請輸入有效的伺服器網址，例如 192.168.1.5:8080。';
    renderModal();
    return null;
  }
  if (state.online && state.online.connected && state.online.baseUrl === url) return state.online;
  if (state.online) {
    try { state.online.disconnect(); } catch { /* ignore */ }
    state.online = null;
  }
  state.onlineBusy = true;
  modal.busy = true;
  modal.error = '';
  modal.status = '正在連線到雀館伺服器…';
  renderModal();
  const client = new OnlineClient();
  bindOnlineClient(client);
  state.online = client;
  try {
    await client.connect(url, state.save.profile);
    state.save.settings.serverUrl = url;
    writeSave(state.save);
    state.onlineBusy = false;
    if (state.modal === modal) {
      modal.busy = false;
      modal.status = '';
      renderModal();
    }
    return client;
  } catch (err) {
    if (state.online === client) {
      try { client.disconnect(); } catch { /* ignore */ }
      state.online = null;
    }
    state.onlineBusy = false;
    if (state.modal === modal) {
      modal.busy = false;
      modal.status = '';
      modal.error = err?.message || '連線失敗，請檢查伺服器網址。';
      renderModal();
    } else if (state.modal?.type === 'online') {
      state.modal.busy = false;
      state.modal.error = err?.message || '連線失敗。';
      renderModal();
    } else {
      toast(err?.message || '連線失敗。', 'error', 2600);
    }
    return null;
  }
}

async function onlineCreateRoom() {
  if (state.onlineBusy) return;
  const client = await ensureOnlineClient();
  if (!client || state.modal?.type !== 'online') return;
  state.modal.busy = true;
  state.modal.error = '';
  state.modal.status = '正在開一間四人房…';
  renderModal();
  if (!client.createRoom()) {
    state.modal.busy = false;
    renderModal();
  }
}

async function onlineJoinRoom() {
  if (state.onlineBusy) return;
  const modal = state.modal;
  if (!modal || modal.type !== 'online') return;
  const code = String(modal.joinCode || '').trim().toUpperCase();
  if (!/^[A-Z0-9]{4,8}$/.test(code)) {
    modal.error = '請輸入 4 碼房號（英文或數字）。';
    renderModal();
    return;
  }
  const client = await ensureOnlineClient();
  if (!client) return;
  const m = state.modal;
  if (!m || m.type !== 'online') return;
  m.busy = true;
  m.error = '';
  m.status = '正在加入好友的四人房…';
  renderModal();
  if (!client.joinRoom(code)) {
    m.busy = false;
    renderModal();
  }
}

function onlineLeaveRoom() {
  if (state.online?.connected) {
    const ok = state.online.leaveRoom();
    if (!ok) handleOnlineGone('已離開四人房。', 'info');
  } else {
    handleOnlineGone('已離開四人房。', 'info');
  }
}

// ------------------------------------------------------------------
// 對局快照／事件
// ------------------------------------------------------------------
function handleGameSnapshot(snapshot, opts = {}) {
  const prev = state.current;
  const prevKey = prev ? `${prev.meta.roomId}:${prev.view.handNo}:${prev.meta.youSeat}` : null;
  const handKey = `${snapshot.meta.roomId}:${snapshot.view.handNo}:${snapshot.meta.youSeat}`;
  const entering = state.screen !== 'game' || !prev;
  const handChanged = !prev || prevKey !== handKey;
  state.screen = 'game';
  state.current = snapshot;
  state.clockOffset = (snapshot.meta.serverNow ?? Date.now()) - Date.now();
  if (handChanged) {
    state.selectedTileId = null;
    state.swapSelectedIds = [];
    state.resultHidden = false;
    state.lastReward = null;
    state.lastRewardKey = '';
    state.lastEventKey = '';
    state.actionLock = false;
    state.lastHandKey = handKey;
    state.lastRewardKey = '';
  }
  if (opts.from === 'online' || snapshot.meta.modeKind === 'online') state.actionLock = false;
  const event = snapshot.view.event;
  const eventKey = event ? `${handKey}:${event.seq}` : null;
  let freshEvent = false;
  if (eventKey && eventKey !== state.lastEventKey) {
    state.lastEventKey = eventKey;
    freshEvent = true;
  }
  if (freshEvent) handleUiEvent(event, snapshot, { handChanged });
  if (snapshot.view.phase === 'over') {
    state.actionLock = false;
    maybeSettle(snapshot.view.result, snapshot);
  }
  render();
  if (entering) welcomeForEntering(snapshot);
}

function handleUiEvent(ev, snapshot, ctx) {
  const youSeat = snapshot.meta.youSeat ?? 0;
  const room = snapshot.room;
  const charAt = (abs) => {
    const c = UI.seatCharacterId(room.seats?.[abs]);
    return c !== 'player' ? c : null;
  };
  switch (ev.type) {
    case 'deal':
      sfx('deal');
      break;
    case 'discard':
      sfx('discard');
      if (ev.seat !== youSeat) {
        const c = charAt(ev.seat);
        if (c) say(c, 'discard', { chance: 0.24 });
      }
      break;
    case 'peng': {
      sfx('peng');
      if (ev.seat === youSeat) toast('碰！', 'success', 1300);
      else { const c = charAt(ev.seat); if (c) say(c, 'peng'); }
      break;
    }
    case 'chow':
      sfx('chow');
      break;
    case 'gang':
    case 'angang':
    case 'addgang': {
      sfx('gang');
      const c = ev.seat !== youSeat ? charAt(ev.seat) : null;
      if (c) say(c, 'gang', { chance: ev.type === 'gang' ? 1 : 0.6 });
      if (ev.seat === youSeat) toast('槓！', 'success', 1300);
      break;
    }
    case 'hu': {
      sfx('hu');
      if (ev.seat === youSeat) {
        let c = snapshot.meta.academy ? UI.LESSON_CHAR[snapshot.meta.academy.lessonId] : null;
        if (!c || c === 'player') {
          c = [1, 2, 3].map((d) => charAt((youSeat + d) % 4)).find(Boolean);
        }
        if (c) say(c, 'lose', { chance: 0.9 });
        vibrate(40);
      } else {
        const c = charAt(ev.seat);
        if (c) say(c, 'hu');
      }
      break;
    }
    case 'drawgame': {
      sfx('drawgame');
      const c = [1, 2, 3].map((d) => charAt((youSeat + d) % 4)).find(Boolean);
      if (c) say(c, 'draw', { chance: 0.8 });
      break;
    }
    case 'riichi': {
      const name = snapshot.room?.seats?.[ev.seat]?.name || '雀友';
      sfx('select');
      toast(`${name} 宣告立直！+1 番`, ev.seat === youSeat ? 'success' : 'info', 1900);
      break;
    }
    case 'swap':
      sfx('select');
      break;
    case 'skip': {
      const name = snapshot.room?.seats?.[ev.seat]?.name || '雀友';
      sfx('turn');
      toast(`❄ 定身書：${name} 被跳過一次摸牌`, 'info', 1900);
      break;
    }
    case 'item':
      sfx('select');
      break;
    case 'wish':
      sfx('draw');
      break;
    default:
      break;
  }
}

function maybeSettle(result, snapshot) {
  if (!result || !snapshot) return;
  const meta = snapshot.meta;
  const view = snapshot.view;
  const key = `${meta.roomId}:${view.handNo}:${meta.youSeat}`;
  if (state.lastRewardKey === key) return;
  state.lastRewardKey = key;
  const { profile, reward } = applyResultToProfile(state.save.profile, result, meta.youSeat, {
    rewardMultiplier: Number(meta.rewardMultiplier) || 1,
  });
  state.save.profile = profile;
  state.lastReward = reward;
  let title;
  if (result.type === 'draw') title = '流局';
  else if (result.winner === meta.youSeat) {
    title = `${meta.modeKind === 'easy' && meta.academy ? meta.academy.lesson.name + '・' : ''}${meta.ruleSet === 'japan' ? '你自摸和牌！' : '你食糊了！'}`;
  } else {
    const w = snapshot.room?.seats?.[result.winner];
    title = `${w?.name || '明星'} ${meta.ruleSet === 'japan' ? '和牌' : '胡牌'}`;
  }
  state.save.history = [
    {
      at: Date.now(),
      mode: meta.modeKind === 'online' ? 'online' : meta.modeKind === 'easy' ? 'easy' : 'classic',
      lessonId: meta.academy?.lessonId || null,
      won: reward.won,
      tai: reward.won ? reward.tai : 0,
      reward: reward.total,
      title,
    },
    ...(state.save.history || []),
  ].slice(0, 12);
  writeSave(state.save);
  const toastRoot = document.getElementById('toast-root');
  if (toastRoot) toastRoot.innerHTML = '';
}

// ------------------------------------------------------------------
// 玩家操作
// ------------------------------------------------------------------
function issueGameAction(action) {
  if (!state.current) return;
  if (state.source === 'online') {
    if (state.actionLock) return;
    state.selectedTileId = null;
    state.actionLock = true;
    render();
    const ok = state.online?.action(action);
    if (!ok) {
      state.actionLock = false;
      render();
    }
    return;
  }
  if (state.source === 'local' && state.local) {
    state.selectedTileId = null;
    const res = state.local.humanAction(action);
    if (!res.ok) {
      sfx('error');
      toast(res.error || '這個動作現在不能使用。', 'error', 2200);
      render();
    }
  }
}

function tapTile(tileId) {
  if (!state.current) return;
  const { view, meta } = state.current;
  const youSeat = meta.youSeat;
  if (state.actionLock && state.source === 'online') return;
  if (view.phase === 'swap') {
    if (!view.hand.includes(tileId)) return;
    if (!Array.isArray(state.swapSelectedIds)) state.swapSelectedIds = [];
    const idx = state.swapSelectedIds.indexOf(tileId);
    if (idx >= 0) state.swapSelectedIds.splice(idx, 1);
    else {
      if (state.swapSelectedIds.length >= 3) { toast('最多只可以換 3 張牌，取消一張先再加。', 'info', 1700); return; }
      state.swapSelectedIds.push(tileId);
    }
    sfx('select');
    vibrate(8);
    render();
    return;
  }
  if (view.phase === 'claiming') {
    if (view.claimOptions) toast('先選擇吃、碰、槓、胡，或者按「過」。', 'info', 1700);
    return;
  }
  if (view.phase !== 'discard' || view.turn !== youSeat) return;
  if (!view.hand.includes(tileId)) return;
  if (state.selectedTileId === tileId) {
    issueGameAction({ action: 'discard', tileId });
    return;
  }
  state.selectedTileId = tileId;
  sfx('select');
  vibrate(8);
  render();
}

function discardSelected() {
  if (!state.current) return;
  const { view, meta } = state.current;
  const youSeat = meta.youSeat;
  const tileId = state.selectedTileId;
  if (view.phase !== 'discard' || view.turn !== youSeat || tileId == null || !view.hand.includes(tileId)) return;
  issueGameAction({ action: 'discard', tileId });
}

function doHint() {
  if (!state.current) return;
  const { view, meta } = state.current;
  const youSeat = meta.youSeat;
  if (state.actionLock && state.source === 'online') return;
  if (view.phase !== 'discard' || view.turn !== youSeat) return;
  try {
    if (meta.modeKind === 'easy' && meta.academy?.lesson) {
      const lesson = meta.academy.lesson;
      if (view.selfActions?.canHu) {
        toast('大牌完成了！按「自摸」收下心願吧！', 'success', 2000);
        return;
      }
      const type = coachDiscardType(view.hand, lesson.targetCounts);
      const id = type == null ? null : view.hand.find((x) => getTileType(x) === type);
      if (id == null) return;
      state.selectedTileId = id;
      sfx('select');
      vibrate(8);
      render();
      toast(`教練提示：打出「${TILE_NAMES[type]}」最啱！`, 'info', 2200);
      return;
    }
    const id = chooseDiscard(view.hand, view.melds[youSeat]?.length || 0, Math.random, (meta.ruleSet || view.ruleSet) === 'japan' ? 4 : 5);
    if (id == null) return;
    state.selectedTileId = id;
    sfx('select');
    vibrate(8);
    render();
    toast(`提示：打出「${TILE_NAMES[getTileType(id)]}」是個好選擇。`, 'info', 1500);
  } catch (err) {
    console.error(err);
    toast('目前無法提供提示。', 'error', 1800);
  }
}

function submitClaim(action, chowStart) {
  if (!state.current) return;
  if (state.source === 'online' && state.actionLock) return;
  const { view } = state.current;
  if (view.phase !== 'claiming' || !view.claimOptions) return;
  const o = view.claimOptions;
  if (action === 'hu' && !o.hu) return;
  if (action === 'gang' && !o.gang) return;
  if (action === 'peng' && !o.peng) return;
  if (action === 'chow' && !(o.chow || []).some((c) => c.start === Number(chowStart))) return;
  const payload = { action };
  if (action === 'chow') payload.chowStart = Number(chowStart);
  issueGameAction(payload);
}

function submitSelfAction(kind, tileType) {
  if (!state.current) return;
  if (state.source === 'online' && state.actionLock) return;
  const { view, meta } = state.current;
  if (view.phase !== 'discard' || view.turn !== meta.youSeat) return;
  const sa = view.selfActions || {};
  if (kind === 'hu' && !sa.canHu) return;
  if (kind === 'riichi' && !sa.riichi) return;
  if (kind === 'angang' && !(sa.angang || []).includes(Number(tileType))) return;
  if (kind === 'addgang' && !(sa.addGang || []).includes(Number(tileType))) return;
  const payload = { action: kind };
  if (kind === 'angang' || kind === 'addgang') payload.tileType = Number(tileType);
  issueGameAction(payload);
}

function confirmOpeningSwap(skip = false) {
  if (!state.current || state.current.view.phase !== 'swap' || !state.local) return;
  const ids = skip ? [] : [...(state.swapSelectedIds || [])];
  const res = state.local.humanAction({ action: 'swap', tileIds: ids });
  if (!res.ok) { sfx('error'); toast(res.error || '換牌失敗，再試一次。', 'error', 1900); return; }
  state.swapSelectedIds = [];
  sfx('select');
}

function nextHand() {
  if (!state.current) return;
  const meta = state.current.meta;
  if (state.source === 'online') {
    if (!meta.isHost) return;
    if (state.actionLock) return;
    state.actionLock = true;
    render();
    if (!state.online?.nextHand()) { state.actionLock = false; render(); }
    return;
  }
  if (state.source === 'local' && state.local) {
    try { state.local.nextHand(); } catch (err) { toast(err?.message || '還不能開始下一局。', 'error'); }
  }
}

function restartLesson() {
  if (!state.current || state.current.meta.modeKind !== 'easy' || !state.local) return;
  clearModalDom();
  try { state.local.restart(); } catch (err) { toast(err?.message || '重新開始失敗。', 'error'); }
}

function leaveTableConfirmed() {
  clearModalDom();
  if (state.source === 'online' && state.online) {
    onlineLeaveRoom();
    return;
  }
  if (state.local) {
    try { state.local.destroy(); } catch { /* ignore */ }
    state.local = null;
  }
  state.source = null;
  state.current = null;
  state.selectedTileId = null;
  state.actionLock = false;
  state.lastReward = null;
  state.lastRewardKey = '';
  state.lastEventKey = '';
  state.lastHandKey = '';
  state.speech = null;
  if (speechTimer) { clearTimeout(speechTimer); speechTimer = null; }
  voiceBox.stop();
  state.screen = 'home';
  render();
}

async function copyText(text) {
  try {
    if (window.QAndroid?.copyText) {
      window.QAndroid.copyText(String(text));
      toast('已複製到剪貼簿。', 'success', 1700);
      return;
    }
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(String(text));
      toast('已複製到剪貼簿。', 'success', 1700);
      return;
    }
  } catch { /* fall through */ }
  try {
    const ta = document.createElement('textarea');
    ta.value = String(text);
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    toast(ok ? '已複製到剪貼簿。' : '複製失敗，請手動選取。', ok ? 'success' : 'error', 1700);
  } catch {
    toast('複製失敗，請手動選取。', 'error', 1800);
  }
}

// ------------------------------------------------------------------
// 規則設定、教學與道具書
// ------------------------------------------------------------------
function openRuleSetup(rule = null) {
  const s = state.save.settings;
  const r = rule === 'japan' || rule === 'taiwan' ? rule : (s.preferredRule === 'japan' ? 'japan' : 'taiwan');
  const minScore = r === 'japan' ? Math.max(1, Number(s.minHan) || 1) : Math.max(0, Number(s.minTai) || 0);
  openModal({ type: 'ruleSetup', ruleSet: r, minScore });
}

function openTutorial(tab = 'taiwan') {
  openModal({ type: 'tutorial', tab: tab === 'japan' ? 'japan' : 'taiwan' });
}

function startConfiguredClassic() {
  const m = state.modal;
  if (!m || m.type !== 'ruleSetup') return;
  const rule = m.ruleSet === 'japan' ? 'japan' : 'taiwan';
  let min = Math.max(0, Math.floor(Number(m.minScore) || 0));
  if (rule === 'japan') min = Math.max(1, min);
  const s = state.save.settings;
  s.preferredRule = rule;
  if (rule === 'japan') s.minHan = min; else s.minTai = min;
  writeSave(state.save);
  sfx('join');
  startLocalGame('classic', null, { ruleSet: rule, minScore: min, openingSwap: true });
}

function openItemBook() {
  if (state.source !== 'local' || !state.current?.view?.items?.enabled) {
    toast('道具書只限單人經典牌局使用。', 'info', 1800);
    return;
  }
  openModal({ type: 'items', pending: null, peek: null });
}

function useLocalItem(itemId, params = {}) {
  if (state.source !== 'local' || !state.local) return false;
  const res = state.local.useItem(itemId, params);
  if (!res.ok) {
    sfx('error');
    toast(res.message || '呢本道具書而家用唔到。', 'error', 2200);
    return false;
  }
  sfx('select');
  vibrate(15);
  toast(res.message || '道具書生效！', 'success', 2300);
  if (res.data && Array.isArray(res.data.peek)) {
    state.modal = { type: 'items', pending: null, peek: res.data.peek };
  } else if (state.modal?.type === 'items') {
    state.modal = { type: 'items', pending: null, peek: null };
  }
  // useItem 觸發的 snapshot render 已完成，這時只需刷新道具書。
  if (state.modal) renderModal();
  return true;
}

// ------------------------------------------------------------------
// 事件分派
// ------------------------------------------------------------------
async function handleAct(act, el, event) {
  switch (act) {
    case 'enter': {
      if (state.screen !== 'landing') return;
      await unlockAudio();
      state.screen = 'home';
      render();
      sfx('join');
      say('manni', 'greet');
      return;
    }
    case 'char': {
      const char = el.dataset.char;
      if (!UI.CHAR_META[char]?.voice) return;
      await unlockAudio();
      const group = Math.random() < 0.55 ? 'greet' : 'taunt';
      say(char, group);
      vibrate(10);
      return;
    }
    case 'open-settings': openSettings(); sfx('click'); return;
    case 'open-help': openHelp(); sfx('click'); return;
    case 'close-modal': closeModal(); sfx('click'); return;
    case 'open-lessons': openModal({ type: 'lessons' }); sfx('click'); return;
    case 'start-classic': openRuleSetup(); sfx('click'); return;
    case 'rule-pick': {
      if (state.modal?.type !== 'ruleSetup') return;
      const rule = el.dataset.rule === 'japan' ? 'japan' : 'taiwan';
      state.modal.ruleSet = rule;
      if (rule === 'japan' && (Number(state.modal.minScore) || 0) < 1) state.modal.minScore = 1;
      if (rule === 'taiwan' && Number(state.modal.minScore) > 12) state.modal.minScore = 0;
      sfx('click');
      renderModal();
      return;
    }
    case 'start-configured-classic': startConfiguredClassic(); return;
    case 'open-tutorial': openTutorial(el.dataset.tab); sfx('click'); return;
    case 'tutorial-tab': if (state.modal?.type === 'tutorial') { state.modal.tab = el.dataset.tab === 'japan' ? 'japan' : 'taiwan'; sfx('click'); renderModal(); } return;
    case 'tutorial-start': {
      const rule = el.dataset.rule === 'japan' ? 'japan' : 'taiwan';
      openRuleSetup(rule);
      sfx('click');
      return;
    }
    case 'open-items': openItemBook(); sfx('click'); return;
    case 'item-pick': {
      if (state.modal?.type !== 'items') return;
      const it = getItem(el.dataset.item);
      if (!it) return;
      if (state.current?.view?.items?.used?.includes(it.id)) return;
      if (it.target === 'none') { useLocalItem(it.id, {}); return; }
      state.modal = { type: 'items', pending: it.id, peek: null };
      sfx('click');
      renderModal();
      return;
    }
    case 'item-apply': {
      if (state.modal?.type !== 'items' || !state.modal.pending) return;
      const itemId = el.dataset.item || state.modal.pending;
      const arg = Number(el.dataset.arg);
      const params = itemId === 'exchange' ? { tileId: arg } : (itemId === 'freeze' ? { seat: arg } : { type: arg });
      useLocalItem(itemId, params);
      return;
    }
    case 'items-home':
      if (state.modal?.type === 'items') { state.modal = { type: 'items', pending: null, peek: null }; sfx('click'); renderModal(); }
      return;
    case 'start-lesson': {
      const lessonId = el.dataset.lesson;
      sfx('click');
      startLocalGame('easy', lessonId);
      return;
    }
    case 'open-online': openOnline(); sfx('click'); return;
    case 'online-create': await onlineCreateRoom(); return;
    case 'online-join': await onlineJoinRoom(); return;
    case 'toggle-music': {
      await setMusicOn(!state.save.settings.musicOn);
      if (state.modal?.type === 'settings') renderModal();
      render();
      return;
    }
    case 'set-track': {
      await setTrack(el.dataset.track);
      if (state.modal?.type === 'settings') renderModal();
      toast(state.save.settings.trackId === 'moon' ? '背景音樂：《月下玉盤》' : '背景音樂：《夜上海・雀躍》', 'info', 1600);
      return;
    }
    case 'set-voice-lang': {
      const v = setVoiceLanguage(el.dataset.lang);
      sfx('click');
      if (state.modal?.type === 'settings') renderModal();
      toast(v === 'mandarin' ? '已切換國語配音。' : '已切換廣東話配音（預設）。', 'info', 1600);
      return;
    }
    case 'open-game-menu': openModal({ type: 'menu' }); sfx('click'); return;
    case 'open-target': openTarget(); sfx('click'); return;
    case 'restart-lesson': restartLesson(); sfx('click'); return;
    case 'leave-table': openModal({ type: 'leave' }); sfx('click'); return;
    case 'confirm-leave': leaveTableConfirmed(); sfx('click'); return;
    case 'tap-tile': tapTile(Number(el.dataset.tile)); return;
    case 'confirm-swap': confirmOpeningSwap(false); return;
    case 'skip-swap': confirmOpeningSwap(true); return;
    case 'discard-selected': discardSelected(); return;
    case 'claim': submitClaim(el.dataset.claim, el.dataset.chowStart); return;
    case 'self-action': submitSelfAction(el.dataset.kind, el.dataset.type); return;
    case 'hint': doHint(); return;
    case 'hide-result': state.resultHidden = true; state.selectedTileId = null; sfx('click'); render(); return;
    case 'show-result': state.resultHidden = false; sfx('click'); render(); return;
    case 'next-hand': nextHand(); sfx('click'); return;
    case 'result-leave':
      if (state.source === 'online') onlineLeaveRoom();
      else leaveTableConfirmed();
      return;
    case 'result-close-room':
      if (state.online?.connected) state.online.closeRoom();
      return;
    case 'copy-room': {
      const code = state.current?.meta?.code || state.onlineRoom?.code || '';
      if (code) await copyText(code);
      return;
    }
    case 'room-add-bot': sfx('click'); state.online?.addBot(); return;
    case 'room-remove-bot': sfx('click'); state.online?.removeBot(Number(el.dataset.seat)); return;
    case 'room-take-seat': sfx('click'); state.online?.takeSeat(Number(el.dataset.seat)); return;
    case 'room-start': sfx('click'); state.online?.startRoom(); return;
    case 'room-leave': onlineLeaveRoom(); return;
    default:
      return;
  }
}

function onDocumentClick(e) {
  const el = e.target?.closest?.('[data-act]');
  if (!el) return;
  const act = el.dataset.act;
  if (act === 'backdrop-close') {
    if (e.target === el) closeModal();
    return;
  }
  if (el.disabled) return;
  Promise.resolve(handleAct(act, el, e)).catch((err) => {
    console.error('[q-mahjong] action failed', err);
    hideLoadingIfAny();
    toast('發生了一點小狀況，請再試一次。', 'error', 2200);
  });
}

function hideLoadingIfAny() {
  // preload/loading not used for actions in this app; placeholder for error safety.
}

function onDocumentInput(e) {
  const t = e.target;
  if (!t) return;
  if (t.id === 'set-nickname') {
    state.nicknameDraft = t.value;
    return;
  }
  if (t.id === 'online-server' && state.modal?.type === 'online') {
    state.modal.serverUrl = t.value;
    return;
  }
  if (t.id === 'online-code' && state.modal?.type === 'online') {
    const v = String(t.value || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 4);
    state.modal.joinCode = v;
    if (t.value !== v) t.value = v;
    if (state.modal.error) {
      state.modal.error = '';
      document.querySelector('#modal-root .online-error')?.remove();
    }
    return;
  }
  if (t.dataset?.range) {
    const key = t.dataset.range;
    const value = Number(t.value);
    setVolume(key, value / 100);
    const out = t.parentElement?.querySelector(`[data-out="${key}"]`);
    if (out) out.textContent = String(Math.round(value));
  }
}

function onDocumentChange(e) {
  const t = e.target;
  if (!t) return;
  if (t.id === 'rule-min' && state.modal?.type === 'ruleSetup') {
    state.modal.minScore = Math.max(0, Math.floor(Number(t.value) || 0));
    return;
  }
  if (t.dataset?.toggle) {
    const key = t.dataset.toggle;
    const on = !!t.checked;
    if (key === 'musicOn') {
      setMusicOn(on).then(() => { renderModal(); render(); });
    } else if (key === 'sfxOn') {
      setSfxOn(on).then(() => renderModal());
    } else if (key === 'voiceOn') {
      setVoiceOn(on);
      renderModal();
    }
    return;
  }
  if (t.id === 'set-nickname') {
    commitNickname();
    return;
  }
}

function onDocumentKeydown(e) {
  if (e.key === 'Escape') {
    if (state.modal) { closeModal(); e.preventDefault(); return; }
    if (state.screen === 'game') { openModal({ type: 'leave' }); e.preventDefault(); }
  }
}

// Android hardware back → JS. Return true when handled; native finishes app only via finishApp().
window.__androidBack = function androidBack() {
  try {
    if (state.modal) { closeModal(); return true; }
    if (state.screen === 'game') { openModal({ type: 'leave' }); return true; }
    if (state.screen === 'room') { onlineLeaveRoom(); return true; }
    if (state.screen === 'landing') { finishApp(); return true; }
    if (state.screen === 'home') { finishApp(); return true; }
  } catch (err) {
    console.error(err);
  }
  return true;
};

// 測試／除錯用掛鉤（不影響玩家）。
window.__qmaj = {
  state,
  bgm,
  voiceBox,
  startLocalGame,
  get local() { return state.local; },
  get online() { return state.online; },
  get current() { return state.current; },
  ui: UI,
};

// ------------------------------------------------------------------
// 啟動
// ------------------------------------------------------------------
function buildFaceStyles() {
  let style = document.getElementById('qmaj-face-styles');
  if (!style) {
    style = document.createElement('style');
    style.id = 'qmaj-face-styles';
    document.head.appendChild(style);
  }
  const rules = [];
  for (let t = 0; t < 34; t++) {
    rules.push(`.tf-${t}{background-image:url("${faceDataURL(t)}")}`);
  }
  style.textContent = rules.join('\n');
}

async function boot() {
  document.addEventListener('click', onDocumentClick);
  document.addEventListener('input', onDocumentInput);
  document.addEventListener('change', onDocumentChange);
  document.addEventListener('keydown', onDocumentKeydown);
  // 首次手勢解鎖 Web Audio（AudioEngine 本身也會監聽 pointerdown；這裡保證 BGM 依本機設定啟動）。
  document.addEventListener('pointerdown', () => { unlockAudio(); }, { capture: true, passive: true });
  await Promise.race([
    Promise.all([document.fonts.ready, document.fonts.load('900 40px "Noto Serif TC"', '摸魚三缺一'), document.fonts.load('500 16px "Noto Sans TC"', '摸魚三缺一')]).catch(() => {}),
    new Promise((resolve) => setTimeout(resolve, 2200)),
  ]);
  try { buildFaceStyles(); } catch (err) { console.warn('face styles failed', err); }
  syncAudioFromSettings();
  render();
}
boot().catch((err) => {
  console.error('[q-mahjong] boot failed', err);
  const root = document.getElementById('app');
  if (root) root.innerHTML = '<div class="boot-error">Q雀館開門時遇到小問題，請重新開啟 App。</div>';
});
