/** 明星三缺一 · 畫面模板（无框架，回傳 HTML 字串）。 */
import {
  STARS,
  AVATAR_OPTIONS,
  avatarHtml,
  aiAvatarSvg,
  sealAvatarHtml,
  normalizeAvatarKey,
  escapeHtml as esc,
} from './avatars.js';
import { faceDataURL } from './tilefaces.js';
import { TILE_NAMES, SEAT_WINDS } from '../shared/engine.mjs';
import { LESSONS, getAcademyProgress } from '../shared/academy.mjs';

export const TEAM_NAMES = ['青龍隊', '朱雀隊'];
export const TEAM_CLASSES = ['jade', 'crimson'];
export const TEAM_SEATS = [
  [0, 2],
  [1, 3],
];
const SEAT_LABELS = ['東席', '南席', '西席', '北席'];
const TAI_ROWS = [
  ['胡牌底台', '+1'],
  ['門清自摸', '+3'],
  ['門清', '+1'],
  ['自摸', '+1'],
  ['碰碰胡（全刻）', '+4'],
  ['十三幺（特殊和牌）', '+32'],
  ['大四喜', '+32'],
  ['小四喜', '+16'],
  ['混一色', '+4'],
  ['清一色', '+8'],
  ['字一色', '+8'],
  ['小三元', '+4'],
  ['大三元', '+8'],
  ['三元牌刻', '每組 +1'],
  ['圈風刻／門風刻', '各 +1'],
  ['槓上開花', '+1'],
  ['海底撈月／河底撈魚', '+1'],
  ['天胡', '+8'],
];

const ICONS = {
  'arrow-right': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',
  'arrow-left': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5M11 6l-6 6 6 6"/></svg>',
  user: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.5-7 8-7s8 3 8 7"/></svg>',
  lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/></svg>',
  music: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V6l11-2v12"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>',
  volume: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4zM17 8c1.5 1.5 2 3 2 4s-.5 2.5-2 4M19.5 5.5C22 8 22.5 10 22.5 12s-.5 4-3 6.5"/></svg>',
  'volume-off': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4zM17 9l5 6M22 9l-5 6"/></svg>',
  sliders: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.2"/><circle cx="9" cy="17" r="2.2"/></svg>',
  copy: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>',
  crown: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8l4.5 4L12 4l4.5 8L21 8l-2 11H5z"/></svg>',
  robot: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="8" width="16" height="12" rx="4"/><path d="M12 4v4M8 14h.01M16 14h.01M9 17h6"/><circle cx="12" cy="3.5" r="1"/></svg>',
  rotate: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.5-5.8M4 4v5h5"/></svg>',
  book: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v14"/></svg>',
  exit: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5M9 12h11M15 8l5 4-5 4"/></svg>',
  logout: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>',
  close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 6.5"/></svg>',
  spark: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c.6 6 2.5 8.4 9 10-6.5 1.6-8.4 4-9 10-.6-6-2.5-8.4-9-10 6.5-1.6 8.4-4 9-10Z"/></svg>',
  chevron: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10l5 5 5-5"/></svg>',
  users: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.5 3-6 6.5-6s6.5 2.5 6.5 6"/><path d="M16 5a3.5 3.5 0 0 1 0 7M18 14c2 .8 3.5 2.8 3.5 6"/></svg>',
  coin: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v10M9 9.5c0-1 1.3-1.8 3-1.8s3 .8 3 1.8-1.3 1.8-3 1.8-3 .8-3 1.8 1.3 1.8 3 1.8 3-.8 3-1.8"/></svg>',
  clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>',
  tile: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="2.5" width="14" height="19" rx="3"/><path d="M9 8h6M9 12.5h6M12 7v11"/></svg>',
  info: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/></svg>',
  tip: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4M8.5 15C7 13.5 6 11.8 6 9.5a6 6 0 0 1 12 0c0 2.3-1 4-2.5 5.5-.7.7-1 1.2-1 2h-5c0-.8-.3-1.3-1-2Z"/></svg>',
};

export function icon(name, cls = '') {
  return `<span class="icon ${cls}" aria-hidden="true">${ICONS[name] || ''}</span>`;
}

export function fmtScore(n) {
  const v = Number(n) || 0;
  return v > 0 ? `+${v}` : String(v);
}

export function brandMarkup(variant = '') {
  return `<div class="brand brand--${variant || 'full'}">
    <span class="brand-seal" aria-hidden="true"><span>雀</span></span>
    <span class="brand-words"><b>明星三缺一</b><small>STAR MAHJONG 3D</small></span>
  </div>`;
}

export function avatarForPlayer(player) {
  if (!player) return sealAvatarHtml('jade', '雀');
  return avatarHtml(player);
}

// ------------------------------------------------------------------
// 音效控制塢（固定於右上角）
// ------------------------------------------------------------------
export function soundDockInner(audioState, open = false) {
  const s = audioState;
  const track = s.trackId;
  return `
    <button class="sound-btn ${s.musicOn ? 'is-on' : 'is-off'}" id="bgm-toggle" data-action="toggle-bgm" aria-pressed="${s.musicOn}" title="${s.musicOn ? '暫停背景音樂' : '播放背景音樂'}">
      <span class="sound-btn__glyph">${s.musicOn ? icon('music') : icon('volume-off')}</span>
      <span class="sound-btn__eq" aria-hidden="true"><i></i><i></i><i></i></span>
      <span class="sr-only">背景音樂</span>
    </button>
    <button class="sound-btn ${s.sfxOn ? 'is-on' : 'is-off'}" id="sfx-toggle" data-action="toggle-sfx" aria-pressed="${s.sfxOn}" title="${s.sfxOn ? '關閉音效' : '開啟音效'}">
      <span class="sound-btn__glyph">${s.sfxOn ? icon('volume') : icon('volume-off')}</span>
      <span class="sr-only">音效</span>
    </button>
    <button class="sound-btn sound-btn--more ${open ? 'is-active' : ''}" id="audio-panel-toggle" data-action="toggle-audio-panel" aria-expanded="${open}" title="配樂與音量">
      ${icon('sliders')}
      <span class="sr-only">配樂與音量</span>
    </button>
    <div class="audio-popover ${open ? 'is-open' : ''}" id="audio-popover" role="dialog" aria-label="配樂與音量設定">
      <div class="audio-popover__head"><span>音響控制台</span><button class="mini-x" data-action="toggle-audio-panel" aria-label="關閉">${icon('close')}</button></div>
      <div class="audio-popover__now"><span class="now-dot"></span><div><b>${esc(s.trackName || '原創配樂')}</b><small>原創配樂・即時合成・無外部音檔</small></div></div>
      <div class="track-list" role="radiogroup" aria-label="背景音樂曲目">
        <button class="track-option ${track === 'shanghai' ? 'is-selected' : ''}" data-action="set-track" data-track="shanghai" role="radio" aria-checked="${track === 'shanghai'}">
          <span class="track-option__num">A</span><span><b>夜上海 · 雀躍</b><small>城市爵士 · 92 BPM</small></span><span class="track-option__check">${track === 'shanghai' ? icon('check') : ''}</span>
        </button>
        <button class="track-option ${track === 'moon' ? 'is-selected' : ''}" data-action="set-track" data-track="moon" role="radio" aria-checked="${track === 'moon'}">
          <span class="track-option__num">B</span><span><b>月下玉盤</b><small>國風氛圍 · 72 BPM</small></span><span class="track-option__check">${track === 'moon' ? icon('check') : ''}</span>
        </button>
      </div>
      <label class="volume-row"><span>${icon('music')} 背景音樂</span><output>${Math.round(s.musicVolume * 100)}</output><input type="range" id="music-volume" data-audio-volume="music" min="0" max="100" value="${Math.round(s.musicVolume * 100)}" aria-label="背景音樂音量"></label>
      <label class="volume-row"><span>${icon('volume')} 遊戲音效</span><output>${Math.round(s.sfxVolume * 100)}</output><input type="range" id="sfx-volume" data-audio-volume="sfx" min="0" max="100" value="${Math.round(s.sfxVolume * 100)}" aria-label="音效音量"></label>
      <div class="audio-popover__foot"><button class="switch-pill ${s.musicOn ? 'is-on' : ''}" data-action="toggle-bgm">背景音樂 <b>${s.musicOn ? '開' : '關'}</b></button><button class="switch-pill ${s.sfxOn ? 'is-on' : ''}" data-action="toggle-sfx">音效 <b>${s.sfxOn ? '開' : '關'}</b></button></div>
    </div>`;
}

// ------------------------------------------------------------------
// 登入 / 註冊
// ------------------------------------------------------------------
export function authTemplate(app) {
  const reg = app.authMode === 'register';
  const d = app.authDraft || {};
  const activeAvatar = normalizeAvatarKey(d.avatar || 'jade');
  const previewName = d.nickname || '雀';
  return `<div class="landing">
    <header class="landing-top">
      ${brandMarkup('landing')}
      <div class="landing-top__note"><span class="live-pip"></span><span>星光牌桌・現正開局</span></div>
    </header>
    <main class="landing-main">
      <section class="hero-copy" aria-label="明星三缺一">
        <div class="hero-kicker"><span class="hero-kicker__line"></span><span>3D MAHJONG・今夜開桌</span></div>
        <h1 class="hero-title">
          <span class="hero-title__line">明星</span>
          <span class="hero-title__line hero-title__line--indent">三缺一<span class="hero-seal" aria-hidden="true">雀</span></span>
        </h1>
        <div class="hero-en"><span>STAR</span><i></i><span>MAHJONG</span><i></i><span>3D</span></div>
        <p class="hero-lead">一桌四咖，星光對決。<br>帶上隊友坐上翠絨牌桌，或與明星牌手過招——<br><em>今晚，雀王會是誰？</em></p>
        <div class="hero-tags"><span>3D 沉浸牌桌</span><span>2v2 好友組隊</span><span>原創場景配樂</span></div>
        <div class="hero-stars-row">
          ${STARS.map(
            (s) => `<div class="hero-star-chip"><span class="hero-star-chip__avatar">${aiAvatarSvg(s.id)}</span><span><b>${s.name}</b><small>${s.title}</small></span></div>`,
          ).join('')}
        </div>
      </section>
      <section class="auth-card glass-card" aria-label="會員註冊與登入">
        <div class="auth-card__pin auth-card__pin--tl" aria-hidden="true"></div>
        <div class="auth-card__pin auth-card__pin--br" aria-hidden="true"></div>
        <div class="auth-tabs" role="tablist" aria-label="會員功能">
          <button type="button" role="tab" class="auth-tab ${reg ? 'is-active' : ''}" data-action="auth-tab" data-mode="register" aria-selected="${reg}">註冊新牌友</button>
          <button type="button" role="tab" class="auth-tab ${!reg ? 'is-active' : ''}" data-action="auth-tab" data-mode="login" aria-selected="${!reg}">已有帳號・登入</button>
        </div>
        <div class="auth-heading">
          <span class="eyebrow">${reg ? 'NEW PLAYER · 領取你的席位' : 'WELCOME BACK · 回到牌桌'}</span>
          <h2>${reg ? '註冊你的雀印' : '好久不見，牌友。'}</h2>
          <p>${reg ? '取一個響亮的牌桌名號，今晚就從這裡開始連莊。' : '牌桌替你留了位，登入後直接開摸。'}</p>
        </div>
        <form id="auth-form" novalidate autocomplete="on">
          <label class="field">
            <span class="field__label">帳號</span>
            <span class="input-wrap">${icon('user')}<input id="auth-account" name="account" type="text" value="${esc(d.account || '')}" placeholder="3–16 位中英文、數字或底線" maxlength="16" autocomplete="username" autocapitalize="none" spellcheck="false" required></span>
          </label>
          ${
            reg
              ? `<label class="field"><span class="field__label">牌桌暱稱 <small>別人會看到的名字</small></span><span class="input-wrap">${icon('spark')}<input id="auth-nickname" name="nickname" type="text" value="${esc(d.nickname || '')}" placeholder="2–12 個字，例如：夜上海小雀" maxlength="12" autocomplete="nickname" required></span></label>`
              : ''
          }
          <div class="field-row">
            <label class="field">
              <span class="field__label">密碼</span>
              <span class="input-wrap">${icon('lock')}<input id="auth-password" name="password" type="password" placeholder="${reg ? '至少 6 個字元' : '請輸入密碼'}" maxlength="64" autocomplete="${reg ? 'new-password' : 'current-password'}" required></span>
            </label>
            ${
              reg
                ? `<label class="field"><span class="field__label">確認密碼</span><span class="input-wrap">${icon('lock')}<input id="auth-password2" name="password2" type="password" placeholder="再輸入一次" maxlength="64" autocomplete="new-password" required></span></label>`
                : ''
            }
          </div>
          ${
            reg
              ? `<div class="avatar-pick">
                  <div class="avatar-pick__head"><span class="field__label">雀印頭像</span><small>選一個代表你的顏色</small></div>
                  <div class="avatar-pick__row" id="avatar-picker" role="radiogroup" aria-label="雀印頭像">
                    ${AVATAR_OPTIONS.map(
                      (a) => `<button type="button" class="avatar-choice ${a.id === activeAvatar ? 'is-active' : ''}" data-action="pick-avatar" data-avatar="${a.id}" role="radio" aria-checked="${a.id === activeAvatar}" title="${a.label}">${sealAvatarHtml(a.id, previewName)}<span>${a.label}</span></button>`,
                    ).join('')}
                  </div>
                </div>`
              : ''
          }
          <div class="form-error ${app.authError ? 'is-visible' : ''}" id="auth-error" role="alert">${app.authError ? icon('info') + esc(app.authError) : ''}</div>
          <button type="submit" class="btn btn--gold btn--xl btn--full auth-submit" id="auth-submit" ${app.authBusy ? 'disabled' : ''}>
            ${app.authBusy ? '<span class="spinner spinner--dark"></span><span>正在為你安排席位…</span>' : `<span>${reg ? '領取席位・免費開玩' : '回到牌桌'}</span>${icon('arrow-right')}`}
          </button>
        </form>
        <div class="auth-switch">
          <span>${reg ? '已經是牌友了？' : '第一次來 '} </span>
          <button type="button" class="link-btn" data-action="auth-tab" data-mode="${reg ? 'login' : 'register'}">${reg ? '直接登入' : '註冊新牌友'}</button>
        </div>
        <p class="legal">${reg ? '註冊即表示你已滿 18 歲。本遊戲純屬娛樂，不涉及現金交易。' : '你的牌局與戰績會安全地保存在這台伺服器上。'}</p>
      </section>
    </main>
    <footer class="landing-strip">
      <div class="strip-step"><b>01</b><span>註冊雀印</span><i></i></div>
      <div class="strip-step"><b>02</b><span>選個玩法</span><i></i></div>
      <div class="strip-step"><b>03</b><span>摸牌・碰槓・胡</span></div>
      <div class="strip-note">台灣 16 張麻將 <span>／</span> 3D 沉浸牌桌 <span>／</span> 原創場景配樂</div>
    </footer>
  </div>`;
}

// ------------------------------------------------------------------
// 共用頁首
// ------------------------------------------------------------------
export function appHeader(user, subtitle = '') {
  if (!user) return '';
  return `<header class="app-header">
    <div class="app-header__left">
      ${brandMarkup('mini')}
      ${subtitle ? `<span class="header-sub">${esc(subtitle)}</span>` : ''}
    </div>
    <div class="app-header__right">
      <div class="user-chip">
        <span class="user-chip__avatar">${avatarHtml({ avatar: user.avatar, name: user.nickname, id: user.id })}</span>
        <span class="user-chip__copy"><b>${esc(user.nickname)}</b><small>${esc(user.rank?.name || '雀士')}・${user.stats?.wins || 0} 勝</small></span>
      </div>
      <span class="coin-chip" title="雀幣">${icon('coin')}<b>${Number(user.coins || 0).toLocaleString('en-US')}</b></span>
      <button class="logout-btn" data-action="logout" title="登出">${icon('logout')}<span class="logout-btn__label">登出</span></button>
    </div>
  </header>`;
}

// ------------------------------------------------------------------
// 大廳
// ------------------------------------------------------------------
function soloModeCard() {
  const stars = STARS.filter((s) => s.id !== 'manni');
  return `<article class="mode-card mode-card--solo">
    <div class="mode-card__top"><span class="mode-index">01</span><span class="mode-kind">${icon('spark')} 單人 · 對電腦</span></div>
    <div class="mode-card__art mode-card__art--solo" aria-hidden="true">
      <span class="tile-float tile-float--a">發</span><span class="tile-float tile-float--b">中</span><span class="tile-float tile-float--c">東</span>
      <span class="mode-card__orb"></span>
    </div>
    <h2>單人牌局</h2>
    <p class="mode-desc">你 × 三位明星牌手。沒有隊友、沒有藉口，今晚一個人殺出重圍。</p>
    <div class="mode-roster">
      <div class="roster-avatars">${stars.map((s) => `<span>${aiAvatarSvg(s.id)}</span>`).join('')}<span class="roster-you">你</span></div>
      <small>大寶・周先生・紅紅 陪你摸牌</small>
    </div>
    <div class="mode-meta"><span>${icon('tile')} 16 張台灣規則</span><span>${icon('clock')} 約 5–10 分鐘</span></div>
    <button class="btn btn--jade btn--full btn--lg" data-action="start-solo"><span>立即入桌</span>${icon('arrow-right')}</button>
  </article>`;
}

function practiceModeCard(user) {
  const me = { avatar: user.avatar, name: user.nickname, id: user.id };
  return `<article class="mode-card mode-card--practice">
    <div class="mode-card__top"><span class="mode-index">02</span><span class="mode-kind">${icon('users')} 2v2 · 組隊練習</span></div>
    <div class="mode-card__art mode-card__art--practice" aria-hidden="true">
      <span class="mode-ring"></span><span class="mode-word">默契</span>
    </div>
    <h2>組隊練習</h2>
    <p class="mode-desc">與曼妮並肩作戰，對抗大寶和紅紅。先跟明星隊友培養默契，再去找真人牌友開房。</p>
    <div class="versus-strip">
      <div class="versus-side versus-side--jade">
        <small>青龍隊・我方</small>
        <div class="versus-avatars"><span>${avatarHtml(me)}</span><span>${aiAvatarSvg('manni')}</span></div>
        <p><b>你</b> ＋ <b>曼妮</b></p>
      </div>
      <span class="versus-vs">VS</span>
      <div class="versus-side versus-side--crimson">
        <small>朱雀隊・對手</small>
        <div class="versus-avatars"><span>${aiAvatarSvg('dabao')}</span><span>${aiAvatarSvg('honghong')}</span></div>
        <p><b>大寶</b> ＋ <b>紅紅</b></p>
      </div>
    </div>
    <div class="mode-meta"><span>${icon('tile')} 共享勝負戰績</span><span>${icon('clock')} 約 5–10 分鐘</span></div>
    <button class="btn btn--crimson btn--full btn--lg" data-action="start-practice"><span>與隊友會合</span>${icon('arrow-right')}</button>
  </article>`;
}

function onlineModeCard(app) {
  return `<article class="mode-card mode-card--online">
    <div class="mode-card__top"><span class="mode-index">03</span><span class="mode-kind">${icon('users')} 2v2 · 好友連線</span></div>
    <div class="mode-card__art mode-card__art--online" aria-hidden="true">
      <span class="online-code-deco"><span>A</span><span>8</span><span>K</span><span>6</span></span>
      <span class="mode-card__orb mode-card__orb--gold"></span>
    </div>
    <h2>好友組隊</h2>
    <p class="mode-desc">開一間私人牌房，把房號傳給隊友。空位可補明星機器人，兩個人也能開打。</p>
    <form id="join-form" class="join-form" novalidate>
      <label class="sr-only" for="join-code">牌房代號</label>
      <span class="join-input-wrap">${icon('lock')}<input id="join-code" name="code" type="text" maxlength="4" placeholder="輸入 4 碼房號" value="${esc(app.joinCode || '')}" autocomplete="off" autocapitalize="characters" spellcheck="false" inputmode="text"></span>
      <button type="submit" class="btn btn--outline-gold join-submit" data-action="join-room">加入</button>
    </form>
    <div class="join-error ${app.joinError ? 'is-visible' : ''}" id="join-error" role="alert">${app.joinError ? icon('info') + esc(app.joinError) : ''}</div>
    <div class="online-divider"><span>或</span></div>
    <button class="btn btn--gold btn--full btn--lg" data-action="create-room"><span>創建新牌房</span>${icon('arrow-right')}</button>
    <div class="online-foot-note">${icon('lock')} 私人房・房號邀請・即時同步</div>
  </article>`;
}

function profilePanel(user) {
  const r = user.rank || { name: '雀士', progress: 0, nextName: '雀俠', nextAt: 3 };
  const wins = user.stats?.wins || 0;
  const need = r.nextAt != null ? Math.max(0, r.nextAt - wins) : 0;
  return `<article class="panel profile-panel">
    <div class="panel-head"><div><span class="eyebrow">MY TABLE</span><h3>我的牌桌</h3></div><span class="panel-seal">印</span></div>
    <div class="profile-main">
      <div class="profile-avatar">${avatarHtml({ avatar: user.avatar, name: user.nickname, id: user.id })}<span class="rank-chip">${esc(r.name)}</span></div>
      <div class="profile-copy">
        <h4>${esc(user.nickname)}</h4>
        <p>@${esc(user.account)}</p>
        <div class="rank-progress" title="晉級進度"><div class="rank-progress__bar"><i style="width:${Math.round((r.progress || 0) * 100)}%"></i></div><small>${r.nextName ? `再 ${need} 勝晉升「${esc(r.nextName)}」` : '已站上雀王頂峰'}</small></div>
      </div>
    </div>
    <div class="stats-grid">
      <div><b>${user.stats?.games || 0}</b><span>對局</span></div>
      <div><b>${user.stats?.wins || 0}</b><span>勝場</span></div>
      <div><b>${user.stats?.selfDraws || 0}</b><span>自摸</span></div>
      <div><b>${user.stats?.bestHand ? user.stats.bestHand + ' 台' : '—'}</b><span>最高台</span></div>
    </div>
    <button class="btn btn--ghost btn--small profile-rules-btn" data-action="open-rules">${icon('book')} 玩法與台數表 ${icon('arrow-right')}</button>
  </article>`;
}

function leaderboardPanel(app) {
  const board = app.leaderboard || { users: [], totalUsers: 0 };
  const rows = board.users.length
    ? board.users
        .slice(0, 6)
        .map((u, i) => {
          const mine = app.user && u.nickname === app.user.nickname;
          return `<li class="rank-row ${mine ? 'is-me' : ''}">
            <span class="rank-no rank-no--${i + 1}">${String(i + 1).padStart(2, '0')}</span>
            <span class="rank-avatar">${sealAvatarHtml(u.avatar, u.nickname)}</span>
            <span class="rank-copy"><b>${esc(u.nickname)}${mine ? '<em>你</em>' : ''}</b><small>${esc(u.tier)}・${u.games} 局</small></span>
            <span class="rank-wins"><b>${u.wins}</b><small>勝</small></span>
          </li>`;
        })
        .join('')
    : `<li class="rank-empty"><span class="empty-crown">${icon('crown')}</span><b>虛位以待</b><p>成為第一位入座的雀王，把名字留在榜上。</p></li>`;
  return `<article class="panel leaderboard-panel">
    <div class="panel-head"><div><span class="eyebrow">HALL OF FAME</span><h3>雀壇排行榜</h3></div><span class="panel-count">${board.totalUsers || 0} 位牌友</span></div>
    <ol class="rank-list">${rows}</ol>
    ${board.users.length ? `<p class="panel-footnote">依勝場排序・每局即時更新</p>` : ''}
  </article>`;
}

function guidePanel(app) {
  return `<article class="panel guide-panel">
    <div class="panel-head"><div><span class="eyebrow">HOUSE NOTES</span><h3>今晚的雀桌指南</h3></div><span class="panel-seal panel-seal--line">${icon('spark')}</span></div>
    <ul class="guide-list">
      <li><span class="guide-num">壹</span><div><b>16 張台灣麻將</b><p>五副面子加一對眼睛。可吃上家、碰槓各家，莊家連莊規則一次看懂。</p></div></li>
      <li><span class="guide-num">貳</span><div><b>2v2 組隊怎麼玩</b><p>每隊兩人共享勝負。隊友胡牌，你也算贏；齊心協力把團隊分數推高。</p></div></li>
      <li><span class="guide-num">參</span><div><b>今晚正在播放</b><p><span data-bind="audio-track">${esc(app.audioTrack || '夜上海 · 雀躍')}</span>。點右上角音符，可切換《月下玉盤》與調整音量。</p></div></li>
    </ul>
    <button class="btn btn--outline-dark btn--small" data-action="open-rules"><span>完整玩法與台數表</span>${icon('arrow-right')}</button>
  </article>`;
}

function academyBanner() {
  const windShowcase = [27, 28, 29, 30].map((t) => miniTile(t, 'mini-tile--academy-show')).join('');
  return `<section class="academy-banner" aria-labelledby="academy-banner-title">
    <span class="academy-banner__halo" aria-hidden="true"></span>
    <div class="academy-banner__copy">
      <span class="eyebrow academy-banner__eyebrow"><i>NEW</i> 大牌學堂・BIG HAND LAB</span>
      <h2 id="academy-banner-title">做大牌，先從學堂開始。</h2>
      <p>十三幺、大四喜、大三元、字一色……教練陪你留牌、摸牌，一步步完成傳說中的大牌。</p>
      <div class="academy-banner__chips"><span>十三幺 +32 台</span><span>大四喜 +32 台</span><span>大三元 +8 台</span><span>清一色 +8 台</span></div>
    </div>
    <div class="academy-banner__show" aria-hidden="true">
      <span class="academy-banner__stamp">大牌<br>養成</span>
      <div class="academy-banner__tiles">${windShowcase}</div>
    </div>
    <div class="academy-banner__actions">
      <button type="button" class="btn btn--gold btn--lg academy-cta" data-action="open-academy" data-mode="learn">
        <span class="academy-cta__main">${icon('book')} 學習模式 ${icon('arrow-right')}</span>
        <small>教練陪你逐步完成</small>
      </button>
      <button type="button" class="btn btn--outline-gold btn--lg academy-cta" data-action="open-academy" data-mode="easy">
        <span class="academy-cta__main">${icon('spark')} 簡易模式 ${icon('arrow-right')}</span>
        <small>好運摸牌・輕鬆做大牌</small>
      </button>
    </div>
  </section>`;
}

export function lobbyTemplate(app) {
  const u = app.user;
  return `<div class="app-shell lobby-shell">
    ${appHeader(u, '牌桌大廳')}
    <main class="lobby-main">
      <section class="lobby-welcome">
        <div class="lobby-welcome__copy">
          <span class="eyebrow">WELCOME BACK・星光牌桌</span>
          <h1>晚上好，<span>${esc(u.nickname)}</span><em>。</em></h1>
          <p>牌桌已經熱好。先到大牌學堂練成十三幺、大四喜，再上桌單挑明星或與隊友一起贏！</p>
        </div>
        <div class="quote-card">
          <span class="quote-card__mark">“</span>
          <p>「${esc(STARS[0].quote)}」</p>
          <span class="quote-card__by">— 曼妮・優雅天后</span>
        </div>
      </section>
      ${academyBanner()}
      <section class="mode-grid" aria-label="選擇玩法">
        ${soloModeCard()}
        ${practiceModeCard(u)}
        ${onlineModeCard(app)}
      </section>
      <section class="lobby-lower">
        ${profilePanel(u)}
        ${leaderboardPanel(app)}
        ${guidePanel(app)}
      </section>
    </main>
    <footer class="lobby-footer">
      <span>${brandMarkup('tiny')}</span>
      <p>台灣 16 張麻將・3D 沉浸牌桌・原創場景配樂</p>
      <small>僅供娛樂，不涉及現金交易。請理性安排遊戲時間。</small>
    </footer>
  </div>`;
}

// ------------------------------------------------------------------
// 大牌學堂：選課與對局教練
// ------------------------------------------------------------------
function lessonHandHtml(lesson, extra = '', tileClass = 'mini-tile--lesson') {
  return `<div class="lesson-hand ${extra}">${lesson.targetTypes.map((t) => miniTile(t, tileClass)).join('')}</div>`;
}

export function academyPickerHtml(mode = 'learn') {
  const isLearn = mode !== 'easy';
  const cards = LESSONS.map((l) => `<article class="lesson-card lesson-card--${l.accent}">
    <div class="lesson-card__top"><span class="lesson-card__tier">${esc(l.tier)}</span><span class="lesson-card__tai">+${l.tai} 台</span></div>
    <div class="lesson-card__title"><h3>${esc(l.name)}</h3><small>${esc(l.english)}</small></div>
    <p class="lesson-card__desc">${esc(l.description)}</p>
    ${lessonHandHtml(l, 'lesson-hand--card')}
    <p class="lesson-card__goal">${esc(l.goal)}</p>
    <button type="button" class="btn ${isLearn ? 'btn--gold' : 'btn--outline-gold'} btn--sm lesson-card__start" data-action="start-academy" data-lesson="${l.id}" data-mode="${isLearn ? 'learn' : 'easy'}"><span>${isLearn ? '教練帶我練' : '好運開牌'}・${esc(l.name)}</span>${icon('arrow-right')}</button>
  </article>`).join('');
  return `<div class="modal-backdrop" data-action="modal-backdrop">
    <div class="modal-card academy-picker" role="dialog" aria-modal="true" aria-labelledby="academy-picker-title">
      <button type="button" class="modal-close" data-action="close-modal" aria-label="關閉大牌學堂">${icon('close')}</button>
      <div class="modal-heading academy-picker__head"><span class="eyebrow">BIG HAND LAB・大牌學堂</span><h2 id="academy-picker-title">${isLearn ? '選一副大牌，教練陪你完成。' : '選一副大牌，輕鬆做做看。'}</h2><p>${isLearn ? '學習模式會鎖住目標需要的牌，只讓你打出多餘的牌；好運摸牌會送來缺少的目標牌，教你一步步湊成夢幻大牌。' : '簡易模式不鎖牌、明星只陪打；好運摸牌會盡量補齊目標，想怎麼打都由你決定。'}</p></div>
      <div class="academy-mode-switch" role="tablist" aria-label="選擇模式">
        <button type="button" role="tab" aria-selected="${isLearn}" class="${isLearn ? 'is-active' : ''}" data-action="academy-mode" data-mode="learn"><span class="academy-mode-switch__badge">${icon('book')}</span><b>學習模式</b><small>教練帶路・必要牌自動保留</small></button>
        <button type="button" role="tab" aria-selected="${!isLearn}" class="${!isLearn ? 'is-active' : ''}" data-action="academy-mode" data-mode="easy"><span class="academy-mode-switch__badge">${icon('spark')}</span><b>簡易模式</b><small>自由出牌・好運摸牌輕鬆做大牌</small></button>
      </div>
      <div class="lesson-grid">${cards}</div>
      <div class="academy-picker__note">${icon('info')} 學堂與簡易模式不設吃、碰、槓；三位明星只陪打，不會胡牌。完成的大牌照常計台、結算雀幣與戰績。</div>
    </div>
  </div>`;
}

export function academyCoachHtml({ view, meta }) {
  const academy = meta.academy;
  if (!academy) return '';
  const lesson = academy.lesson;
  const isLearn = academy.mode === 'learn';
  const progress = getAcademyProgress(view.hand || [], lesson.targetCounts);
  const canHu = !!view.selfActions?.canHu;
  const pct = progress.total ? Math.round((progress.matched / progress.total) * 100) : 0;
  const missingCounts = new Map();
  for (const t of progress.missing) missingCounts.set(t, (missingCounts.get(t) || 0) + 1);
  const missingText = [...missingCounts.entries()].map(([t, n]) => `${TILE_NAMES[t]}${n > 1 ? `×${n}` : ''}`).join('、');
  const statusText = canHu
    ? '大牌已經成形！按「自摸」胡牌，收下這份大牌。'
    : missingText
      ? `還缺 ${progress.missing.length} 張：${missingText}`
      : '把多餘的牌打掉，再接再厲。';
  return `<div class="modal-backdrop" data-action="modal-backdrop">
    <div class="modal-card academy-coach-card ${isLearn ? 'academy-coach-card--learn' : 'academy-coach-card--easy'}" role="dialog" aria-modal="true" aria-labelledby="academy-coach-title">
      <button type="button" class="modal-close" data-action="close-modal" aria-label="關閉教練目標卡">${icon('close')}</button>
      <span class="eyebrow">BIG HAND LAB・大牌學堂・${isLearn ? '學習模式' : '簡易模式'}</span>
      <div class="academy-coach__title">
        <div><span class="academy-coach__kicker">${esc(lesson.tier)}・${esc(lesson.english)}</span><h2 id="academy-coach-title">目標：${esc(lesson.name)}</h2><p>${esc(lesson.goal)}</p></div>
        <span class="academy-coach__seal"><small>大牌台數</small><b>+${lesson.tai}</b><small>台起</small></span>
      </div>
      <div class="academy-coach__progress ${canHu ? 'is-ready' : ''}">
        <div class="academy-coach__progress-copy"><span>${canHu ? '大牌達成！' : '目標掌握度'}</span><b>${progress.matched} / ${progress.total} 張</b></div>
        <div class="academy-coach__bar"><i style="width:${pct}%"></i></div>
        <p>${esc(statusText)}</p>
      </div>
      <section class="academy-coach__target">
        <div class="result-section-label"><span>目標牌型・17 張</span><small>${esc(lesson.ruleNote)}</small></div>
        ${lessonHandHtml(lesson, 'lesson-hand--coach', 'mini-tile--coach')}
      </section>
      <div class="academy-coach__columns">
        <section class="academy-coach__tips"><h3>${icon('book')} 教練的三步提示</h3><ol class="academy-tips">${lesson.tips.map((tip, i) => `<li><span>${String(i + 1).padStart(2, '0')}</span><p>${esc(tip)}</p></li>`).join('')}</ol></section>
        <section class="academy-coach__mode"><h3>${icon('spark')} ${isLearn ? '學習模式' : '簡易模式'}怎麼玩</h3>
          <p>${isLearn ? '教練會鎖住目標需要的牌：手上該牌型的張數不超過目標張數時，系統會提醒你先留著，只能打出多餘或普通的牌。' : '所有牌都可以打，沒有鎖牌。好運摸牌會盡量送來你仍缺少的目標牌；打錯了也可以重新開始這一課。'}</p>
          <p>明星陪練不會胡牌，也不會吃、碰、槓；你只需要專心摸牌、留牌、打牌，湊好 17 張後按「自摸」即可。</p>
          <p class="academy-coach__tip">${icon('tip')} 按「提示」或 <kbd>H</kbd>，教練會替你挑一張最該打出的牌。</p>
        </section>
      </div>
      <div class="modal-actions academy-coach__actions">
        <button type="button" class="btn btn--outline-gold" data-action="academy-restart">${icon('rotate')} 重新開始這一課</button>
        <button type="button" class="btn btn--gold" data-action="close-modal"><span>繼續做牌</span>${icon('arrow-right')}</button>
      </div>
    </div>
  </div>`;
}

// ------------------------------------------------------------------
// 等待中的私人牌房
// ------------------------------------------------------------------
function seatCard(room, seat, app) {
  const s = room.seats[seat];
  const label = SEAT_LABELS[seat];
  const isHost = app.you?.isHost;
  const isMine = s && s.occupied && s.userId && app.user && s.userId === app.user.id;
  if (!s || !s.occupied) {
    return `<button type="button" class="seat-card seat-card--empty" data-action="take-seat" data-seat="${seat}" aria-label="${label}空席，點擊入座">
      <span class="seat-empty-plus">＋</span>
      <span class="seat-empty-copy"><b>${label}・空席</b><small>點擊入座</small></span>
      <span class="seat-empty-arrow">${icon('arrow-right')}</span>
    </button>`;
  }
  const role = s.isAI ? (s.userId ? 'AI 託管' : '明星牌手') : '真人牌友';
  return `<div class="seat-card seat-card--filled ${isMine ? 'is-mine' : ''}">
    <span class="seat-card__avatar">${avatarForPlayer(s)}${s.isHost ? `<span class="seat-crown" title="房主">${icon('crown')}</span>` : ''}</span>
    <span class="seat-card__copy">
      <span class="seat-card__name"><b>${esc(s.name)}</b>${isMine ? '<em class="pill pill--you">你</em>' : ''}${s.isHost ? '<em class="pill pill--host">房主</em>' : ''}${s.isAI && !s.userId ? `<em class="pill pill--ai">${icon('robot')} AI</em>` : ''}</span>
      <small>${label}・${role}・${fmtScore(s.score || 0)} 分</small>
    </span>
    ${isHost && s.isAI && !s.userId ? `<button type="button" class="seat-remove" data-action="remove-bot" data-seat="${seat}" title="移除明星牌手" aria-label="移除${esc(s.name)}">${icon('close')}</button>` : ''}
  </div>`;
}

export function roomTemplate(app) {
  const room = app.room;
  const seats = room.seats;
  const filled = seats.filter((s) => s.occupied).length;
  const empties = 4 - filled;
  const isHost = !!app.you?.isHost;
  const teamCounts = [0, 1].map((t) => TEAM_SEATS[t].filter((i) => seats[i].occupied).length);
  return `<div class="app-shell room-shell">
    ${appHeader(app.user, '好友組隊・私人牌房')}
    <main class="room-main">
      <div class="room-topline">
        <button class="back-link" data-action="leave-room">${icon('arrow-left')} 返回大廳</button>
        <span class="privacy-note">${icon('lock')} 私人牌房・只有拿到房號的牌友能加入</span>
      </div>
      <section class="room-title-row">
        <div class="room-title-copy">
          <span class="eyebrow">PRIVATE TABLE・2v2 好友連線</span>
          <h1>準備開桌，<span>四席就位。</span></h1>
          <p>把房號傳給隊友，選好喜歡的座位；空位也可以請明星牌手來補。</p>
        </div>
        <div class="room-code-box">
          <small>牌房代號</small>
          <div class="room-code-box__code"><strong>${esc(room.code)}</strong><button class="icon-btn" data-action="copy-code" title="複製房號" aria-label="複製房號">${icon('copy')}</button></div>
          <button class="text-link" data-action="copy-invite">複製邀請文字，傳給隊友 ${icon('arrow-right')}</button>
        </div>
      </section>
      <section class="room-board" aria-label="牌房座位">
        <div class="team-panel team-panel--jade">
          <header class="team-panel__head">
            <div class="team-panel__title"><span class="team-sigil">青</span><div><h2>青龍隊</h2><small>東席・西席　聯手出擊</small></div></div>
            <span class="team-count">${teamCounts[0]} / 2 就位</span>
          </header>
          <div class="team-panel__seats">${seatCard(room, 0, app)}${seatCard(room, 2, app)}</div>
        </div>
        <div class="room-vs" aria-hidden="true"><i></i><b>VS</b><small>2 v 2</small><i></i></div>
        <div class="team-panel team-panel--crimson">
          <header class="team-panel__head">
            <div class="team-panel__title"><span class="team-sigil">朱</span><div><h2>朱雀隊</h2><small>南席・北席　並肩迎戰</small></div></div>
            <span class="team-count">${teamCounts[1]} / 2 就位</span>
          </header>
          <div class="team-panel__seats">${seatCard(room, 1, app)}${seatCard(room, 3, app)}</div>
        </div>
      </section>
      <section class="room-actionbar">
        <div class="room-actionbar__help">
          <span class="help-pip"></span>
          <p>${isHost ? (filled === 4 ? '四席到齊，可以開始對局了。' : `還差 ${empties} 席。可邀請牌友，或按「補位機器人」。`) : filled === 4 ? '四席到齊，等候房主開始對局…' : '可以先選一個空席入座，等候房主開局。'}</p>
        </div>
        <div class="room-actionbar__buttons">
          ${isHost ? `<button class="btn btn--soft btn--lg" data-action="add-bot" ${empties === 0 ? 'disabled' : ''}>${icon('robot')} 補位機器人</button>` : ''}
          ${
            isHost
              ? `<button class="btn btn--gold btn--lg" data-action="start-room" ${filled < 4 ? 'disabled' : ''}><span>開始對局</span>${icon('arrow-right')}</button>`
              : `<div class="waiting-chip"><span class="spinner"></span><span>等候房主開始對局</span></div>`
          }
          <button class="btn btn--danger-ghost btn--lg" data-action="leave-room">離開牌房</button>
        </div>
      </section>
      <p class="room-rules-note"><span>小提示</span>吃牌只能吃上家打出的牌；碰、槓、胡不限。起始莊家為東席，之後依台灣麻將規則輪莊。</p>
    </main>
  </div>`;
}

// ------------------------------------------------------------------
// 對局 HUD
// ------------------------------------------------------------------
export function seatPanelHtml(player, { active = false, winner = false, dealer = false, status = '', teamMode = false, kind = 'op' } = {}) {
  const teamCls = TEAM_CLASSES[player.seat % 2];
  const teamTag = teamMode ? `<span class="team-tag team-tag--${teamCls}">${TEAM_NAMES[player.seat % 2]}</span>` : '';
  return `<div class="seat-panel seat-panel--${kind} ${active ? 'is-active' : ''} ${winner ? 'is-winner' : ''}" data-panel-seat="${player.seat}">
    <div class="avatar-orb avatar-orb--${teamMode ? teamCls : 'gold'}">
      ${avatarForPlayer(player)}
      ${dealer ? '<span class="dealer-pin" title="莊家">莊</span>' : ''}
      ${active ? '<span class="turn-orbit" aria-hidden="true"></span>' : ''}
    </div>
    <div class="seat-panel__body">
      <div class="seat-panel__name"><span class="seat-name">${esc(player.name)}</span>${teamTag}</div>
      <div class="seat-panel__meta"><span class="seat-score">${fmtScore(player.score || 0)} 分</span>${player.replaced ? '<em class="tiny-flag">AI 託管</em>' : player.isAI ? '<em class="tiny-flag tiny-flag--ai">明星</em>' : ''}</div>
      <div class="seat-panel__status">${esc(status)}</div>
    </div>
  </div>`;
}

export function gameShellTemplate() {
  return `<div class="game-shell" id="game-shell">
    <header class="game-topbar">
      <div class="game-topbar__left">
        ${brandMarkup('mini')}
        <span class="game-mode-chip" id="game-mode-chip"></span>
      </div>
      <div class="game-topbar__center" id="game-round-info"></div>
      <div class="game-topbar__right">
        <button class="top-text-btn academy-top-btn hidden" id="academy-top-btn" data-action="open-academy-lesson" title="大牌目標與教練提示" aria-label="大牌目標與教練提示">${icon('crown')}<span class="top-text-btn__label">大牌目標</span></button>
        <button class="top-icon-btn" data-action="reset-camera" title="重置視角" aria-label="重置視角">${icon('rotate')}</button>
        <button class="top-text-btn" data-action="open-rules" title="玩法規則" aria-label="玩法規則">${icon('book')}<span class="top-text-btn__label">玩法</span></button>
        <button class="top-text-btn top-text-btn--danger" data-action="leave-table" title="離開牌桌" aria-label="離開牌桌">${icon('exit')}<span class="top-text-btn__label">離開牌桌</span></button>
      </div>
    </header>
    <div class="seat-hud seat-hud--top" id="hud-top"></div>
    <div class="seat-hud seat-hud--left" id="hud-left"></div>
    <div class="seat-hud seat-hud--right" id="hud-right"></div>
    <div class="me-hud" id="hud-me"></div>
    <div class="academy-goal hidden" id="academy-goal"></div>
    <div class="event-toast" id="event-toast" role="status" aria-live="polite"></div>
    <div class="call-banner" id="call-banner" aria-hidden="true"></div>
    <div class="action-bar" id="action-bar"></div>
    <div class="hand-label" id="hand-label">你的手牌</div>
    <div class="mobile-hand" id="mobile-hand" aria-label="手牌快捷列"></div>
    <div class="sr-only" id="hand-sr" aria-label="你的手牌"></div>
    <div id="result-root"></div>
    <button id="reopen-result" class="reopen-result hidden" data-action="show-result">${icon('crown')} 查看本局結算</button>
  </div>`;
}

// ------------------------------------------------------------------
// 結算畫面
// ------------------------------------------------------------------
function miniTile(type, extra = '', hidden = false) {
  if (hidden || type == null) return `<span class="mini-tile mini-tile--back ${extra}"></span>`;
  return `<span class="mini-tile ${extra}" title="${TILE_NAMES[type]}"><img src="${faceDataURL(type)}" alt="${TILE_NAMES[type]}" draggable="false"></span>`;
}

export function resultTemplate({ view, meta, room, myId }) {
  const r = view.result;
  if (!r) return '';
  const players = room.seats;
  const mySeat = meta.youSeat;
  const teamMode = !!meta.teamMode;
  const isDraw = r.type === 'draw';
  const winner = isDraw ? null : players[r.winner];
  const from = !isDraw && r.winType === 'discard' ? players[r.from] : null;
  const myTeam = mySeat % 2;
  const winTeam = !isDraw ? r.winner % 2 : -1;
  const myTeamWon = !isDraw && teamMode && winTeam === myTeam;
  const iWon = !isDraw && r.winner === mySeat;
  const academy = meta.academy || null;
  const academyLesson = academy?.lesson || null;
  const academyMode = academy?.mode || null;

  let headline;
  let kicker;
  let heroAvatar = '';
  if (isDraw) {
    headline = '流局';
    kicker = academy ? '差一點點！大牌還沒成形，再練一次就能完成。' : '牌牆已盡，這局無人胡牌。莊家續莊，下一局再戰。';
    heroAvatar = `<span class="result-draw-sigil">和</span>`;
  } else {
    if (academy && iWon) {
      headline = `${academyLesson.name}・達成！`;
      kicker = `自摸完成大牌・本局 ${r.tai} 台・${academyMode === 'learn' ? '學習模式' : '簡易模式'}`;
    } else if (teamMode) {
      headline = `${TEAM_NAMES[winTeam]} 勝出`;
      kicker = `${winner.name} ${r.winType === 'zimo' ? '自摸' : `胡了 ${from.name} 的牌`}・共 ${r.tai} 台`;
    } else if (iWon) {
      headline = '你胡了！';
      kicker = `${r.winType === 'zimo' ? '自摸' : `胡了 ${from.name} 的牌`}・本局 ${r.tai} 台`;
    } else {
      headline = `${winner.name} 胡牌`;
      kicker = `${r.winType === 'zimo' ? '自摸' : `胡了 ${from.name} 的牌`}・共 ${r.tai} 台`;
    }
    heroAvatar = `<span class="result-avatar result-avatar--${teamMode ? TEAM_CLASSES[r.winner % 2] : 'gold'}">${avatarForPlayer(winner)}${r.winner === view.dealer ? '<i>莊</i>' : ''}</span>`;
  }

  // 和牌手牌：把致勝牌放在最右邊，與其他牌隔開
  let handHtml = '';
  if (!isDraw) {
    const winId = r.winningTileId;
    const rest = r.winningHand.filter((id) => id !== winId);
    const ordered = winId != null ? [...rest, winId] : r.winningHand;
    handHtml = `<div class="winning-hand" aria-label="和牌手牌">${ordered
      .map((id, i) => `${i === ordered.length - 1 && winId != null && rest.length ? '<span class="mini-gap"></span>' : ''}${miniTile(Math.floor(id / 4), id === winId ? 'mini-tile--winning' : '')}`)
      .join('')}</div>`;
  }

  const meldsHtml = !isDraw && r.winningMelds?.length
    ? `<div class="result-melds"><span class="result-melds__label">副露</span>${r.winningMelds
        .map((m) => `<span class="meld-set">${(m.tiles || []).map((t) => miniTile(t, 'mini-tile--small')).join('')}</span>`)
        .join('')}</div>`
    : '';

  const taiHtml = !isDraw
    ? `<div class="tai-block">
        <div class="tai-total"><small>本局台數</small><strong>${r.tai}<span>台</span></strong></div>
        <ul class="tai-list">${r.breakdown.map((b) => `<li><span>${esc(b.name)}</span><b>+${b.tai}</b></li>`).join('')}</ul>
      </div>`
    : `<div class="tai-block tai-block--empty"><div class="tai-total"><small>本局結果</small><strong>和<span>局</span></strong></div><p>沒有人胡牌，本局不計分。莊家續莊，下一局再接再厲。</p></div>`;

  const teamTotalsHtml = teamMode
    ? `<div class="team-totals">
        ${[0, 1].map((t) => {
          const seats = TEAM_SEATS[t];
          const total = seats.reduce((n, i) => n + (r.scoresAfter[i] || 0), 0);
          const round = seats.reduce((n, i) => n + (r.deltas[i] || 0), 0);
          const isWinner = !isDraw && winTeam === t;
          return `<div class="team-total team-total--${TEAM_CLASSES[t]} ${isWinner ? 'is-winner' : ''}"><span class="team-total__name">${TEAM_NAMES[t]}${t === myTeam ? '・我方' : ''}</span><b>${total > 0 ? '+' : ''}${total}</b><small>本局 ${fmtScore(round)}</small>${isWinner ? `<em>${icon('crown')} 勝出</em>` : ''}</div>`;
        }).join('')}
      </div>`
    : '';

  const seatRows = players
    .map((p, i) => {
      const delta = r.deltas[i] || 0;
      const total = r.scoresAfter[i] || 0;
      const sign = delta > 0 ? 'is-plus' : delta < 0 ? 'is-minus' : 'is-zero';
      return `<div class="result-player ${i === mySeat ? 'is-me' : ''} ${!isDraw && r.winner === i ? 'is-winner' : ''}">
        <span class="result-player__avatar">${avatarForPlayer(p)}</span>
        <span class="result-player__copy"><b>${esc(p.name)}${i === mySeat ? '<em>你</em>' : ''}</b><small>${teamMode ? TEAM_NAMES[i % 2] + '・' : ''}${i === view.dealer ? '莊家・' : ''}總分 ${total > 0 ? '+' : ''}${total}</small></span>
        <span class="result-player__delta ${sign}">${fmtScore(delta)}<small>本局</small></span>
      </div>`;
    })
    .join('');

  const host = !!meta.isHost;
  const online = meta.modeKind === 'online';
  let actions = '';
  if (online && !host) {
    actions = `<div class="result-waiting"><span class="spinner"></span><span>等候房主再開一局…</span></div><button class="btn btn--danger-ghost result-leave" data-action="result-leave">離開牌桌</button>`;
  } else if (online && host) {
    actions = `<button class="btn btn--gold btn--lg" data-action="next-hand"><span>再來一局</span>${icon('arrow-right')}</button><button class="btn btn--danger-ghost result-leave" data-action="result-close">結束牌房</button>`;
  } else {
    actions = `<button class="btn btn--gold btn--lg" data-action="next-hand"><span>${academy ? '再練一次' : '再來一局'}</span>${icon('arrow-right')}</button><button class="btn btn--danger-ghost result-leave" data-action="result-leave">返回大廳</button>`;
  }

  const sparks = !isDraw
    ? Array.from({ length: academy ? 20 : 14 }, (_, i) => `<i class="spark" style="--x:${(i * 37 + 7) % 100}%;--d:${(i % 7) * 0.18 + 0.1}s;--s:${0.7 + (i % 5) * 0.22};--r:${i * 31}deg"></i>`).join('')
    : '';
  const highlight = !isDraw ? [...r.breakdown].sort((a, b) => b.tai - a.tai)[0] : null;

  return `<div class="result-overlay" id="result-overlay" role="dialog" aria-modal="true" aria-labelledby="result-title">
    <div class="result-sparks" aria-hidden="true">${sparks}</div>
    <div class="result-card ${teamMode ? 'result-card--team' : ''} ${academy ? 'result-card--academy' : ''}">
      <button class="modal-close result-close-x" data-action="hide-result" aria-label="關閉結算，查看牌桌">${icon('close')}</button>
      <div class="result-head">
        ${heroAvatar}
        <div class="result-head__copy">
          <span class="eyebrow">ROUND RESULT・第 ${view.handNo} 局結算${teamMode ? '・2v2 組隊' : academy ? `・大牌學堂・${academyMode === 'learn' ? '學習模式' : '簡易模式'}` : ''}</span>
          <h2 id="result-title">${esc(headline)}</h2>
          <p>${esc(kicker)}</p>
          <div class="result-chips">
            ${!isDraw ? `<span class="result-chip result-chip--gold">${icon('spark')} ${esc(highlight?.name || '胡牌')} +${highlight?.tai || 0} 台</span>` : ''}
            ${teamMode && !isDraw ? `<span class="result-chip">${myTeamWon ? '我方勝出・共享勝場' : '下局再戰・默契升級'}</span>` : ''}
            ${!teamMode && !isDraw ? `<span class="result-chip">${academy ? (iWon ? (academyMode === 'learn' ? '學習模式・教練認證' : '簡易模式・好運達成') : '大牌照常計台・總結算') : iWon ? '漂亮的一手！' : '勝負乃兵家常事'}</span>` : ''}
            ${isDraw ? `<span class="result-chip">${academy ? '再挑戰一次' : '莊家續莊'}</span>` : ''}
          </div>
        </div>
      </div>
      ${
        !isDraw
          ? `<section class="result-hand-zone">
              <div class="result-section-label"><span>和牌牌型</span><small>${esc(winner.name)} 的手牌${r.winType === 'zimo' ? '・自摸' : '・胡 ' + esc(from.name) + ' 打出的 ' + TILE_NAMES[r.winningTile]}</small></div>
              <div class="winning-hand-wrap">${handHtml}${meldsHtml}</div>
            </section>`
          : ''
      }
      <div class="result-grid">
        ${taiHtml}
        <div class="result-scoreboard">
          ${teamTotalsHtml}
          <div class="result-players">${seatRows}</div>
        </div>
      </div>
      <div class="result-footer">
        <p class="result-footnote">${isDraw ? (academy ? '大牌還沒成形，再練一次一定行！' : '牌牆已盡，本局流局。') : online ? '下一局由房主開啟，牌局與分數將自動延續。' : academy ? (academyMode === 'learn' ? '下一局會再次為你準備這份教案；按「大牌目標」可隨時查看提示。' : '下一局好運摸牌會再次為你準備這份大牌目標。') : '下一局會保留累積分數，莊家依規則輪替。'}</p>
        <div class="result-actions">${actions}</div>
      </div>
      <button class="result-look-table" data-action="hide-result">先看看牌桌</button>
    </div>
  </div>`;
}

// ------------------------------------------------------------------
// 規則與確認對話框
// ------------------------------------------------------------------
export function rulesModalHtml() {
  return `<div class="modal-backdrop" data-action="modal-backdrop">
    <div class="modal-card rules-card" role="dialog" aria-modal="true" aria-labelledby="rules-title">
      <button class="modal-close" data-action="close-modal" aria-label="關閉玩法說明">${icon('close')}</button>
      <div class="modal-heading"><span class="eyebrow">HOUSE RULES</span><h2 id="rules-title">台灣 16 張麻雀・玩法速成</h2><p>五副面子加一對眼睛。看一遍就能上桌，碰、槓、胡一次搞懂。</p></div>
      <div class="rules-grid">
        <section class="rule-block"><span class="rule-num">01</span><h3>目標</h3><p>每人 16 張，莊家 17 張。輪流摸一張、打一張，湊成「五副面子＋一對眼睛」即可胡牌。面子可以是刻子（三張相同）或順子（同花色連續三張）。特殊和牌<b>十三幺</b>：13 種么九與字牌每種至少一張，共 17 張（其中 4 張可重複），不須組成面子。</p></section>
        <section class="rule-block"><span class="rule-num">02</span><h3>吃、碰、槓</h3><ul><li><b>吃</b>：只能吃上家打出的牌，湊成順子。</li><li><b>碰</b>：任何一家打出你手上的對子，即可碰成刻子。</li><li><b>槓</b>：暗槓、加槓、明槓都可，補一張牌後繼續打。</li><li><b>優先順序</b>：胡 ＞ 槓 ＞ 碰 ＞ 吃；多家可胡時，以離出牌者最近的下家優先。</li><li><b>大牌學堂</b>：學習模式與簡易模式不設吃、碰、槓，明星只陪打，讓你把牌做成大牌。</li></ul></section>
        <section class="rule-block"><span class="rule-num">03</span><h3>操作</h3><ul><li>點擊手牌抬起，再點一次或按「打出」。鍵盤 <kbd>←</kbd> <kbd>→</kbd> 選牌、<kbd>Enter</kbd> 打出、<kbd>Esc</kbd> 取消。</li><li>拖曳桌面可微調視角；雙擊桌面或右上角按鈕可重置視角。</li><li>新手可按「提示」，讓 AI 幫你挑一張好牌。</li></ul></section>
        <section class="rule-block"><span class="rule-num">04</span><h3>2v2 組隊</h3><p>東席、西席為<b class="text-jade">青龍隊</b>；南席、北席為<b class="text-crimson">朱雀隊</b>。團隊比分為兩位隊友分數相加：隊友胡牌，你也共享勝場。組隊模式<b>不可胡隊友打出的牌</b>（仍可碰、槓、吃），避免團隊分數互相抵銷。流局或莊家胡牌時莊家連莊，否則莊家輪往下家。</p></section>
      </div>
      <div class="academy-rule-callout">
        <span class="academy-rule-callout__icon">${icon('crown')}</span>
        <div><b>大牌學堂・學習模式／簡易模式</b><p>從大廳的「大牌學堂」選十三幺、大四喜、小四喜、大三元、字一色或清一色。學習模式會鎖住目標需要的牌並逐步提示；簡易模式不鎖牌，好運摸牌仍會盡量補齊目標。兩種模式都不設吃、碰、槓，明星只陪打、不會胡牌；完成的大牌照常計台、結算雀幣與戰績。</p></div>
      </div>
      <div class="tai-section">
        <div class="tai-section__head"><h3>台數表</h3><span>本局台數 ＝ 下列各項相加</span></div>
        <div class="tai-grid">${TAI_ROWS.map(([n, t]) => `<span><b>${esc(n)}</b><em>${esc(t)}</em></span>`).join('')}</div>
        <p class="rule-note">計分：自摸時其餘三家各付「台數」；胡他人打出的牌時，放炮者付「台數」。門清自摸 +3 已含門清與自摸，不重複計。十三幺為特殊和牌，只加門清／自摸、天胡與海底／河底；大四喜與小四喜不重複計，且不另計圈風刻、門風刻。本桌不設花牌、搶槓與一炮多響；僅供娛樂，不涉及現金交易。</p>
      </div>
      <div class="modal-actions"><button class="btn btn--gold" data-action="close-modal">知道了，回牌桌 ${icon('arrow-right')}</button></div>
    </div>
  </div>`;
}

export function leaveModalHtml({ solo, online, teamMode }) {
  return `<div class="modal-backdrop" data-action="modal-backdrop">
    <div class="modal-card confirm-card" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
      <button class="modal-close" data-action="close-modal" aria-label="取消">${icon('close')}</button>
      <span class="confirm-icon">${icon('exit')}</span>
      <span class="eyebrow">LEAVE THE TABLE?</span>
      <h2 id="confirm-title">確定要離開牌桌？</h2>
      <p>${solo ? '這一局會被視為棄權並直接結束，未完成的牌局不會計分。' : '連線對局中離開，你的席位會立刻由 AI 託管，牌局仍會繼續進行；結算時仍會更新你的戰績。'}</p>
      <div class="modal-actions"><button class="btn btn--soft" data-action="close-modal">再想一下</button><button class="btn btn--danger" data-action="confirm-leave">確定離開</button></div>
    </div>
  </div>`;
}
