/**
 * 明星三缺一・Q雀麻將館 — 2D Q版手機介面模板
 * 只回傳 HTML 字串，事件與狀態都由 main.js 處理。
 */
import { TILE_NAMES, getTileType } from '../../../shared/engine.mjs';
import { LESSONS, getLesson, getAcademyProgress } from '../../../shared/academy.mjs';

export function fmtNumber(n) {
  const num = Number(n) || 0;
  return String(num).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

export const CHAR_META = {
  manni: { label: '曼妮', title: '優雅天后', voice: 'manni', color: '#eaa7bd' },
  dabao: { label: '大寶', title: '開心笑匠', voice: 'dabao', color: '#ffbd74' },
  zhou: { label: '周先生', title: '儒雅智者', voice: 'zhou', color: '#b8a7e1' },
  honghong: { label: '紅紅', title: '鬼馬新星', voice: 'honghong', color: '#ff946e' },
  player: { label: '小雀', title: '本機雀士', voice: null, color: '#64c5a3' },
};
export const CHAR_IDS = ['manni', 'dabao', 'zhou', 'honghong'];
export const LESSON_CHAR = {
  thirteen_orphans: 'zhou',
  big_four_winds: 'manni',
  little_four_winds: 'honghong',
  big_three_dragons: 'dabao',
  all_honors: 'zhou',
  full_flush: 'manni',
};

export function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

const ICONS = {
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  settings: '<circle cx="12" cy="12" r="3.1"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7"/>',
  music: '<path d="M9 18V5l11-2v12"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
  musicOff: '<path d="M9 18V5l11-2v12"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/><path d="M3 3l18 18"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  chevron: '<path d="M9 5l7 7-7 7"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  users: '<circle cx="9" cy="8" r="3.4"/><path d="M2.7 20c0-3.5 2.8-6 6.3-6s6.3 2.5 6.3 6M16 5.1a3.4 3.4 0 0 1 0 6.7M18 14.5c2 .8 3.2 2.7 3.2 5.5"/>',
  wifi: '<path d="M3.5 9.5a13 13 0 0 1 17 0M6.5 13a8.2 8.2 0 0 1 11 0M9.5 16.3a3.4 3.4 0 0 1 5 0"/><circle cx="12" cy="19.6" r="1.1" fill="currentColor" stroke="none"/>',
  crown: '<path d="M3 8l4.6 4.1L12 4l4.4 8.1L21 8l-2 11H5z"/><path d="M5 19h14"/>',
  star: '<path d="M12 2.8l2.8 5.9 6.4.9-4.6 4.5 1.1 6.4-5.7-3-5.7 3 1.1-6.4L2.8 9.6l6.4-.9z"/>',
  spark: '<path d="M12 2c.6 6 2.5 8.4 9 10-6.5 1.6-8.4 4-9 10-.6-6-2.5-8.4-9-10 6.5-1.6 8.4-4 9-10Z"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>',
  book: '<path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v14"/>',
  back: '<path d="M20 12H5M11 6l-6 6 6 6"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  robot: '<rect x="4" y="8" width="16" height="12" rx="4"/><path d="M12 4v4M8 14h.01M16 14h.01M9 17h6"/><circle cx="12" cy="3.5" r="1"/>',
  tile: '<rect x="5" y="2.5" width="14" height="19" rx="3"/><path d="M9 8h6M9 12.5h6M12 7v11"/>',
  money: '<circle cx="12" cy="12" r="9"/><path d="M12 7v10M9 9.5c0-1 1.3-1.8 3-1.8s3 .8 3 1.8-1.3 1.8-3 1.8-3 .8-3 1.8 1.3 1.8 3 1.8 3-.8 3-1.8"/>',
  tip: '<path d="M9 18h6M10 21h4M8.5 15C7 13.5 6 11.8 6 9.5a6 6 0 0 1 12 0c0 2.3-1 4-2.5 5.5-.7.7-1 1.2-1 2h-5c0-.8-.3-1.3-1-2Z"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>',
  volume: '<path d="M4 9h4l5-4v14l-5-4H4zM17 8c1.5 1.5 2 3 2 4s-.5 2.5-2 4M19.5 5.5C22 8 22.5 10 22.5 12s-.5 4-3 6.5"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 6.5"/>',
  play: '<path d="M7 4.5l12 7.5-12 7.5z"/>',
  home: '<path d="M3 11l9-8 9 8M5.5 10v10h13V10M9.5 20v-6h5v6"/>',
  refresh: '<path d="M4 12a8 8 0 1 0 2.5-5.8M4 4v5h5"/>',
  smile: '<circle cx="12" cy="12" r="9"/><path d="M8 14c1 1.6 2.4 2.4 4 2.4s3-.8 4-2.4M8.5 9.4h.01M15.5 9.4h.01"/>',
  flame: '<path d="M12 3c1 3.3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.3 2.3-4.5.4 1.4 1 2.2 1.9 2.8C11.1 8.3 11 6 12 3Z"/>',
};

export function icon(name, cls = '') {
  return `<span class="ico ${cls}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ''}</svg></span>`;
}

export function brandMarkup(variant = '') {
  return `<div class="qbrand qbrand--${variant}">
    <span class="qbrand__seal" aria-hidden="true"><span>雀</span></span>
    <span class="qbrand__words"><b>明星三缺一</b><small>Q雀麻將館</small></span>
  </div>`;
}

export function charImg(id, cls = '', alt = '') {
  const meta = CHAR_META[id] || CHAR_META.player;
  return `<img class="${cls}" src="img/chars/${meta.voice ? id : 'player'}.svg" alt="${esc(alt || meta.label)}" draggable="false">`;
}

/** 小麻將牌：背景圖由 main.js 注入的 .tf-0 ~ .tf-33 提供，不在每次 render 重複塞 dataURL。 */
export function tileFace(type, cls = '', title = '') {
  if (type == null) return `<span class="tf tf--back ${cls}" role="img" aria-label="蓋牌"></span>`;
  return `<span class="tf tf-${type} ${cls}" role="img" aria-label="${esc(title || TILE_NAMES[type] || '麻將牌')}"></span>`;
}

export function tileTypeFace(type, cls = '') {
  return `<span class="tf tf-${type} ${cls}" role="img" aria-label="${esc(TILE_NAMES[type] || '麻將牌')}"></span>`;
}

function speechBubbleHtml() {
  return `<div id="speech-bubble" class="speech-bubble" role="status" aria-live="polite"></div>`;
}

function brandBar(right = '', variant = '') {
  return `<header class="topbar topbar--${variant || 'home'}">
    ${brandMarkup('small')}
    <div class="topbar__right">${right}</div>
  </header>`;
}

// ------------------------------------------------------------------
// 開場
// ------------------------------------------------------------------
export function landingHtml(state) {
  return `<div class="screen screen--landing">
    <div class="landing__rays" aria-hidden="true"></div>
    <header class="landing__top">
      ${brandMarkup('landing')}
      <button type="button" class="round-ico" data-act="open-settings" aria-label="設定">${icon('settings')}</button>
    </header>
    <main class="landing__main">
      <div class="landing__kicker"><i>NEW</i><span>Q 版明星陪你開檯</span></div>
      <h1 class="landing__title"><span>明星三缺一</span><em>Q 雀麻將館</em></h1>
      <p class="landing__lead">四位 Q 版公仔・搞笑語音對白・原創歌廳配樂<br>今晚，邊個會食大牌？</p>
      <div class="landing__stage" aria-label="Q版明星公仔">
        <div class="landing__stars">${CHAR_IDS.map((id) => `<button type="button" class="landing-char landing-char--${id}" data-act="char" data-char="${id}" aria-label="同${CHAR_META[id].label}打招呼">
          ${charImg(id, 'landing-char__img')}
          <span class="landing-char__name">${CHAR_META[id].label}<small>${CHAR_META[id].title}</small></span>
        </button>`).join('')}</div>
        ${speechBubbleHtml()}
      </div>
      <div class="landing__features"><span>${icon('spark')} 四人牌局</span><span>${icon('star')} 大牌心願</span><span>${icon('smile')} 搞笑語音</span><span>${icon('lock')} 本機存檔</span></div>
      <button type="button" class="btn btn--sun btn--enter" data-act="enter"><span>開始摸牌</span>${icon('arrow')}</button>
      <p class="landing__fine">首次點擊會解鎖原創 BGM 與角色語音・雀幣是模擬金錢，純屬娛樂</p>
    </main>
    <footer class="landing__foot">STAR MAHJONG ・ Q EDITION ・ 2026</footer>
  </div>`;
}

// ------------------------------------------------------------------
// 大廳首頁
// ------------------------------------------------------------------
export function homeHtml(state) {
  const p = state.save.profile;
  const check = rankInfoSafe(p);
  const history = state.save.history || [];
  return `<div class="screen screen--home">
    ${brandBar(`<button type="button" class="round-ico round-ico--light" data-act="open-settings" aria-label="設定">${icon('settings')}</button>`, 'dark')}
    <main class="home__main">
      <section class="home-hero">
        <div class="home-hero__copy">
          <span class="eyebrow">Q雀麻將館・今晚開檯</span>
          <h1>今晚，<br><span>邊個會食大牌？</span></h1>
          <p>四位 Q 版明星已經坐好，等你開檯！</p>
        </div>
        <div class="home-hero__stars">
          ${CHAR_IDS.map((id) => `<button type="button" class="home-char home-char--${id}" data-act="char" data-char="${id}" aria-label="同${CHAR_META[id].label}打招呼">${charImg(id, 'home-char__img')}<span>${CHAR_META[id].label}</span></button>`).join('')}
        </div>
        ${speechBubbleHtml()}
      </section>

      <section class="profile-card" aria-label="本機雀士資料">
        <div class="profile-card__who">
          <span class="profile-avatar">${charImg('player', 'profile-avatar__img')}</span>
          <div class="profile-card__copy"><small>本機雀士・${esc(check.name)}</small><b>${esc(p.nickname)}</b></div>
          <button type="button" class="profile-edit" data-act="open-settings" aria-label="編輯暱稱">${icon('settings')}</button>
        </div>
        <div class="profile-card__wallet">
          <div class="wallet-box wallet-box--coin"><small>${icon('money')} 雀幣・模擬</small><b>${fmtNumber(p.coins)}</b></div>
          <div class="wallet-box wallet-box--point"><small>${icon('star')} 雀力積分</small><b>${fmtNumber(p.points)}</b></div>
        </div>
      </section>

      <section class="mode-list" aria-label="選擇玩法">
        <button type="button" class="qmode qmode--classic" data-act="start-classic">
          <span class="qmode__ico">${icon('tile')}</span>
          <span class="qmode__copy"><b>經典四人檯</b><small>你 ＋ 大寶・周先生・紅紅</small><em>完整吃碰槓胡・台數計分</em></span>
          <span class="qmode__go">${icon('chevron')}</span>
        </button>
        <button type="button" class="qmode qmode--easy" data-act="open-lessons">
          <span class="qmode__ico">${icon('crown')}</span>
          <span class="qmode__copy"><b>大牌心願・簡易模式</b><small>開局就接近食大牌・好運摸牌</small><em>十三幺・大四喜・小四喜・大三元…</em></span>
          <span class="qmode__go">${icon('chevron')}</span>
        </button>
        <button type="button" class="qmode qmode--online" data-act="open-online">
          <span class="qmode__ico">${icon('wifi')}</span>
          <span class="qmode__copy"><b>好友連線・四人房</b><small>房號邀請好友・空位可補 AI</small><em>最多四位雀友，即時同步對局</em></span>
          <span class="qmode__go">${icon('chevron')}</span>
        </button>
      </section>

      <section class="quick-stats" aria-label="本機戰績">
        <div><b>${fmtNumber(p.games)}</b><span>對局</span></div>
        <div><b>${fmtNumber(p.wins)}</b><span>勝場</span></div>
        <div><b>${p.bestHand ? fmtNumber(p.bestHand) : '—'}</b><span>最高台</span></div>
        <div><b>${fmtNumber(p.bigWins)}</b><span>大牌次數</span></div>
      </section>
      ${history.length ? `<section class="history-line"><span>${icon('book')} 最近一局</span><p>${esc(history[0].title || (history[0].won ? '你食糊了！' : '再戰下一局'))}${history[0].won ? `・+${fmtNumber(history[0].reward)} 雀幣` : ''}</p></section>` : ''}
      <p class="local-note">${icon('lock')} 暱稱、雀幣、積分與戰績只儲存在這部手機上・無需註冊</p>
    </main>
  </div>`;
}

function rankInfoSafe(profile) {
  const wins = Number(profile?.wins) || 0;
  if (wins >= 20) return { name: '雀王', nextName: null, winsToNext: 0 };
  if (wins >= 8) return { name: '雀聖', nextName: '雀王', winsToNext: 20 - wins };
  if (wins >= 3) return { name: '雀俠', nextName: '雀聖', winsToNext: 8 - wins };
  return { name: '雀士', nextName: '雀俠', winsToNext: 3 - wins };
}

// ------------------------------------------------------------------
// 大牌心願選單
// ------------------------------------------------------------------
export function lessonsHtml(state) {
  const cards = LESSONS.map((l) => `<button type="button" class="wish-card wish-card--${l.accent}" data-act="start-lesson" data-lesson="${l.id}">
    <span class="wish-card__top"><span class="wish-card__tier">${esc(l.tier)}</span><span class="wish-card__tai">+${l.tai} 台</span></span>
    <span class="wish-card__title"><b>${esc(l.name)}</b><small>${esc(l.english)}</small></span>
    <span class="wish-card__hand">${l.targetTypes.map((t) => tileTypeFace(t, 'tf--wish')).join('')}</span>
    <span class="wish-card__desc">${esc(l.description)}</span>
    <span class="wish-card__go">${icon('spark')} 開局幫你鋪好路・開始心願 ${icon('arrow')}</span>
  </button>`).join('');
  return sheetShell('lessons', `<div class="sheet-head">
      <span class="eyebrow">大牌心願・簡易模式</span>
      <h2>選一個大牌心願，開局就近一步。</h2>
      <p>起手已經接近目標大牌；好運摸牌會送來缺少的牌，三位明星只陪打、不會胡。自摸就達成心願！</p>
    </div>
    <div class="wish-grid">${cards}</div>
    <p class="sheet-note">${icon('tip')} 簡易模式不設吃、碰、槓；打出多餘的牌，按「提示」讓教練幫你挑牌。完成心願照樣計台、賺雀幣！</p>`);
}

// ------------------------------------------------------------------
// 設定
// ------------------------------------------------------------------
export function settingsHtml(state) {
  const s = state.save.settings;
  const draft = state.nicknameDraft ?? state.save.profile.nickname;
  return sheetShell('settings', `<div class="sheet-head">
      <span class="eyebrow">本機設定・只存在這部手機</span>
      <h2>雀士檔案 & 音響</h2>
    </div>
    <div class="setting-block">
      <label class="setting-label" for="set-nickname">牌桌暱稱 <small>2–12 個字・只顯示在這部手機</small></label>
      <input class="qinput" id="set-nickname" maxlength="12" value="${esc(draft)}" autocomplete="off" data-setting="nickname" placeholder="例如：小雀">
      <p class="setting-hint">${icon('smile')} 你的本機公仔是「小雀」——儲存後大廳會更新稱呼。</p>
    </div>
    <div class="setting-block">
      <div class="setting-title">${icon('music')} 原創 BGM</div>
      <div class="track-pick" role="group" aria-label="背景音樂">
        <button type="button" class="track-btn ${s.trackId === 'shanghai' ? 'is-active' : ''}" data-act="set-track" data-track="shanghai"><b>夜上海・雀躍</b><small>92 BPM・城市爵士</small></button>
        <button type="button" class="track-btn ${s.trackId === 'moon' ? 'is-active' : ''}" data-act="set-track" data-track="moon"><b>月下玉盤</b><small>72 BPM・國風氛圍</small></button>
      </div>
      <label class="switch-row"><span>${icon('music')} 播放背景音樂</span><input type="checkbox" data-toggle="musicOn" ${s.musicOn ? 'checked' : ''}><i class="qswitch"></i></label>
      <label class="range-row"><span>BGM 音量</span><input type="range" min="0" max="100" value="${Math.round(s.musicVolume * 100)}" data-range="musicVolume" aria-label="BGM 音量"><output data-out="musicVolume">${Math.round(s.musicVolume * 100)}</output></label>
    </div>
    <div class="setting-block">
      <div class="setting-title">${icon('smile')} 搞笑語音對白</div>
      <label class="switch-row"><span>${icon('smile')} 播放明星語音（同步字幕）</span><input type="checkbox" data-toggle="voiceOn" ${s.voiceOn ? 'checked' : ''}><i class="qswitch"></i></label>
      <label class="range-row"><span>語音音量</span><input type="range" min="0" max="100" value="${Math.round(s.voiceVolume * 100)}" data-range="voiceVolume" aria-label="語音音量"><output data-out="voiceVolume">${Math.round(s.voiceVolume * 100)}</output></label>
      <p class="setting-hint">${icon('tip')} 真人感神經語音（預先合成 MP3，不是真人錄音）；按「儲存並返回」後，回大廳點 Q 版公仔就能聽他們鬥嘴。</p>
    </div>
    <div class="setting-block">
      <div class="setting-title">${icon('tile')} 牌桌音效</div>
      <label class="switch-row"><span>${icon('volume')} 摸牌／打牌／胡牌音效</span><input type="checkbox" data-toggle="sfxOn" ${s.sfxOn ? 'checked' : ''}><i class="qswitch"></i></label>
      <label class="range-row"><span>音效音量</span><input type="range" min="0" max="100" value="${Math.round(s.sfxVolume * 100)}" data-range="sfxVolume" aria-label="音效音量"><output data-out="sfxVolume">${Math.round(s.sfxVolume * 100)}</output></label>
    </div>
    <div class="setting-block setting-block--plain"><p class="setting-hint">${icon('lock')} 帳號資料、雀幣、積分、設定全部存在這部手機的應用程式資料內。移除 App 或清除資料會一併重設。</p></div>
    <button type="button" class="btn btn--jade btn--full" data-act="close-modal"><span>儲存並返回</span>${icon('check')}</button>`);
}

// ------------------------------------------------------------------
// 好友連線房入口
// ------------------------------------------------------------------
export function onlineHtml(state) {
  const m = state.modal || {};
  const server = m.serverUrl ?? state.save.settings.serverUrl ?? '';
  return sheetShell('online', `<div class="sheet-head">
      <span class="eyebrow">好友連線・四人房</span>
      <h2>開一間房，叫齊雀友開檯。</h2>
      <p>真人不足四位？按「補位 AI」讓 Q 版明星坐低。四個人各自計分，經典吃碰槓胡；透過房間伺服器即時同步。</p>
    </div>
    <div class="online-form">
      <label class="setting-label" for="online-server">雀館伺服器網址 <small>電腦上的 Node 伺服器</small></label>
      <input class="qinput" id="online-server" value="${esc(server)}" placeholder="例如 192.168.1.5:8080" autocomplete="off" autocapitalize="none" spellcheck="false" inputmode="url">
      <p class="setting-hint">${icon('wifi')} 模擬器預設用 <b>10.0.2.2:8080</b>；手機請與電腦連同一個 Wi-Fi，再輸入電腦的區網 IP 和埠號。伺服器需執行 <code>npm start</code>（8080）。</p>
      <button type="button" class="btn btn--jade btn--full online-create" data-act="online-create" ${m.busy ? 'disabled' : ''}><span>${m.busy ? '連線中…' : '建立新四人房'}</span>${icon('arrow')}</button>
      <div class="online-or"><span>或輸入朋友給你的房號</span></div>
      <div class="online-join">
        <input class="qinput qinput--code" id="online-code" maxlength="4" value="${esc(m.joinCode || '')}" placeholder="4 碼房號" autocomplete="off" autocapitalize="characters" inputmode="text" aria-label="四人房房號">
        <button type="button" class="btn btn--sun" data-act="online-join" ${m.busy ? 'disabled' : ''}>加入</button>
      </div>
      ${m.busy ? `<p class="online-status"><span class="spinner"></span>${esc(m.status || '連線中…')}</p>` : ''}
      ${m.error ? `<p class="online-error" role="alert">${icon('info')} ${esc(m.error)}</p>` : ''}
    </div>
    <p class="sheet-note">${icon('lock')} 連線房只在對局期間由伺服器記憶；你的本機暱稱、雀幣、積分留在手機，好友房不會改動你的本機存檔以外的資料。</p>`);
}

// ------------------------------------------------------------------
// 四人房等候畫面
// ------------------------------------------------------------------
export function seatCharacterId(seat) {
  if (!seat) return 'player';
  if (seat.botPersona && CHAR_META[seat.botPersona]) return seat.botPersona;
  const avatar = String(seat.avatar || '');
  if (avatar.startsWith('ai:')) {
    const id = avatar.slice(3);
    if (CHAR_META[id]) return id;
  }
  return 'player';
}

export function roomHtml(state) {
  const room = state.onlineRoom;
  const you = state.onlineYou || {};
  if (!room) return `<div class="screen screen--room"><p class="empty-line">正在準備牌房…</p></div>`;
  const host = !!you.isHost;
  const filled = room.seats.filter((s) => s?.occupied).length;
  const cards = room.seats
    .map((s, idx) => {
      if (!s || !s.occupied) {
        return `<button type="button" class="seat-tile seat-tile--empty" data-act="room-take-seat" data-seat="${idx}">
          <span class="seat-tile__plus">＋</span><b>空位</b><small>點擊入座</small>
        </button>`;
      }
      const abs = s.seat ?? idx;
      const isMe = you.seat === abs;
      const char = seatCharacterId(s);
      const canRemove = host && s.isAI && !s.replaced;
      return `<div class="seat-tile seat-tile--occupied ${isMe ? 'is-me' : ''} ${s.isAI ? 'is-ai' : ''}">
        ${charImg(char, 'seat-tile__chibi')}
        <div class="seat-tile__copy"><b>${esc(s.name)}${isMe ? '<em>你</em>' : ''}</b><small>${s.isHost ? '房主・' : ''}${s.isAI ? 'Q版明星・AI 補位' : '好友・真人'}</small></div>
        ${canRemove ? `<button type="button" class="mini-x" data-act="room-remove-bot" data-seat="${abs}" aria-label="移除 ${esc(s.name)}">${icon('close')}</button>` : ''}
      </div>`;
    })
    .join('');
  return `<div class="screen screen--room">
    ${brandBar(`<button type="button" class="round-ico round-ico--light" data-act="room-leave" aria-label="離開房間">${icon('close')}</button>`, 'dark')}
    <main class="room__main">
      <div class="room-code">
        <div><span class="eyebrow">四人房・房號</span><strong id="room-code-value">${esc(room.code || '')}</strong><p>把房號傳給朋友，最多四人。人唔夠？叫 AI 明星補位！</p></div>
        <button type="button" class="btn btn--sun btn--sm" data-act="copy-room">${icon('copy')} 複製房號</button>
      </div>
      <div class="room-progress"><span>${filled}/4 人就位</span><i><b style="width:${(filled / 4) * 100}%"></b></i></div>
      <section class="seat-grid" aria-label="四人房座位">${cards}</section>
      ${state.roomError ? `<p class="online-error" role="alert">${icon('info')} ${esc(state.roomError)}</p>` : ''}
      <div class="room-actions">
        ${host
          ? `<button type="button" class="btn btn--ghost btn--full" data-act="room-add-bot" ${filled >= 4 ? 'disabled' : ''}>${icon('robot')} 補位 AI 明星</button>`
          : `<div class="room-wait"><span class="spinner"></span><span>等候房主開始對局・可以先選位</span></div>`}
        ${host
          ? `<button type="button" class="btn btn--sun btn--full btn--start" data-act="room-start" ${filled < 4 ? 'disabled' : ''}><span>${filled < 4 ? `仲差 ${4 - filled} 位・先補 AI` : '開始對局'}</span>${icon('play')}</button>`
          : ''}
        <button type="button" class="btn btn--ghost btn--small" data-act="room-leave">${icon('back')} 離開房間</button>
      </div>
      <p class="local-note">${icon('lock')} 四人各自計分・經典規則・真人加入／AI 補位・即時同步</p>
    </main>
  </div>`;
}

// ------------------------------------------------------------------
// 對局畫面
// ------------------------------------------------------------------
function orderedHand(view) {
  const hand = view.hand || [];
  const drawn = view.drawnTileId;
  if (drawn != null && hand.includes(drawn)) return [...hand.filter((id) => id !== drawn), drawn];
  return [...hand];
}

function charForSeat(room, absSeat) {
  const s = room?.seats?.[absSeat];
  return seatCharacterId(s);
}

function meldDescription(m) {
  if (!m) return '';
  if (m.kind === 'chow') {
    if (m.tiles?.some((t) => t == null)) return '吃';
    return `吃 ${m.tiles.map((t) => TILE_NAMES[t] || '').join('')}`;
  }
  if (m.kind === 'peng') return `碰 ${m.tile == null ? '?' : TILE_NAMES[m.tile]}`;
  if (m.kind === 'angang') return '暗槓';
  if (m.kind === 'gang') return `槓 ${m.tile == null ? '?' : TILE_NAMES[m.tile]}`;
  if (m.kind === 'addgang') return `加槓 ${m.tile == null ? '?' : TILE_NAMES[m.tile]}`;
  return '';
}

function opponentMeldHtml(room, abs) {
  const melds = room?.viewMelds?.[abs];
  return '';
}

function statusFor(view, meta, room, abs) {
  if (view.phase === 'over') {
    const r = view.result;
    if (r?.type === 'win' && r.winner === abs) return '胡牌！';
    return '';
  }
  if (view.phase === 'claiming') {
    if (abs === meta.youSeat) return view.claimOptions ? '可以宣告！' : '考慮中…';
    return '思考中…';
  }
  if (view.turn === abs) return '思考中…';
  return '';
}

/**
 * 產生整個對局畫面（含結算 overlay）。current 為 {view, meta, room, thinkingSeat?}
 */
export function gameHtml(state) {
  const current = state.current;
  if (!current) return `<div class="screen screen--game"><div class="loading-game">正在擺好牌桌…</div></div>`;
  const { view, meta, room } = current;
  const youSeat = meta.youSeat ?? 0;
  const seats = room?.seats || [];
  const you = seats[youSeat] || { name: '你', score: 0 };
  const easy = meta.modeKind === 'easy';
  const online = meta.modeKind === 'online';
  const lesson = meta.academy?.lesson || null;
  const youChar = 'player';
  const rel = (abs) => ((abs - youSeat) % 4 + 4) % 4;
  const absOfRel = (r) => (youSeat + r) % 4;
  const isMyDiscardTurn = view.phase === 'discard' && view.turn === youSeat;
  const locked = !!state.actionLock;
  const selId = state.selectedTileId;
  const selType = selId != null && (view.hand || []).includes(selId) ? getTileType(selId) : null;

  // ── 大牌心願進度 ───────────────────────────────────────────────
  let goal = null;
  if (easy && lesson) {
    const progress = getAcademyProgress(view.hand || [], lesson.targetCounts);
    const missing = [...new Set(progress.missing)].map((t) => TILE_NAMES[t]).join('、');
    goal = { progress, text: view.selfActions?.canHu ? '心願達成！按「自摸」' : progress.missing.length ? `還缺 ${missing || '…'}` : '把多餘的牌打掉' };
  }

  // ── 對手卡片 ────────────────────────────────────────────────────
  const oppHtml = [3, 2, 1].map((r) => {
    const abs = absOfRel(r);
    const p = seats[abs] || { name: '雀友', score: 0 };
    const char = charForSeat(room, abs);
    const active = view.phase === 'discard' && view.turn === abs;
    const status = active ? '思考中…' : (view.phase === 'over' && view.result?.type === 'win' && view.result.winner === abs ? '胡牌！' : `${view.handCounts?.[abs] ?? '—'} 張手牌`);
    const melds = (view.melds?.[abs] || []).map(meldDescription).filter(Boolean);
    return `<div class="opp-card ${active ? 'is-active' : ''} ${view.phase === 'over' && view.result?.winner === abs ? 'is-winner' : ''}" data-seat="${abs}">
      ${charImg(char, 'opp-chibi')}
      <div class="opp-info">
        <div class="opp-name"><span>${esc(p.name || '雀友')}</span>${view.dealer === abs ? '<i class="chip-dealer">莊</i>' : ''}</div>
        <div class="opp-score">${p.score > 0 ? '+' : ''}${fmtNumber(p.score || 0)} 分 <span>${esc(status)}</span></div>
        ${melds.length ? `<div class="opp-melds">${melds.map((m) => `<span>${esc(m)}</span>`).join('')}</div>` : ''}
      </div>
    </div>`;
  }).join('');

  // ── 牌河 ────────────────────────────────────────────────────────
  const rivers = [0, 1, 2, 3].map((r) => {
    const abs = absOfRel(r);
    const discards = view.discards?.[abs] || [];
    const tiles = discards.map((id) => {
      const last = view.lastDiscard && view.lastDiscard.tileId === id;
      return tileTypeFace(getTileType(id), `tf--river ${last ? 'is-last' : ''}`);
    }).join('');
    return `<div class="river river--r${r}" aria-label="${esc(seats[abs]?.name || '')}的牌河">${tiles}</div>`;
  }).join('');

  // ── 自己的副露 ──────────────────────────────────────────────────
  const myMelds = (view.melds?.[youSeat] || []).map((m) => `<span class="meld-group">${(m.tiles || []).map((t) => tileFace(t, 'tf--meld')).join('')}</span>`).join('');

  // ── 手牌 ────────────────────────────────────────────────────────
  const hand = orderedHand(view);
  const handHtml = hand.map((id) => {
    const type = getTileType(id);
    const drawn = id === view.drawnTileId;
    const sel = id === selId;
    return `<button type="button" class="htile tf tf-${type} ${drawn ? 'is-drawn' : ''} ${sel ? 'is-selected' : ''}" data-act="tap-tile" data-tile="${id}" aria-label="${esc(TILE_NAMES[type])}${drawn ? '，剛摸到' : ''}" aria-pressed="${sel}"></button>`;
  }).join('');

  // ── 操作列 ──────────────────────────────────────────────────────
  let actionHtml = '';
  let statusText = '';
  if (view.phase === 'claiming') {
    if (view.claimOptions) {
      const o = view.claimOptions;
      const d = locked ? 'disabled' : '';
      actionHtml = `${o.hu ? `<button type="button" class="act act--hu" data-act="claim" data-claim="hu" ${d}>胡<small>食糊！</small></button>` : ''}
        ${o.gang ? `<button type="button" class="act act--gold" data-act="claim" data-claim="gang" ${d}>槓<small>明槓</small></button>` : ''}
        ${o.peng ? `<button type="button" class="act act--jade" data-act="claim" data-claim="peng" ${d}>碰<small>刻子</small></button>` : ''}
        ${(o.chow || []).map((c) => `<button type="button" class="act act--ink" data-act="claim" data-claim="chow" data-chow-start="${c.start}" ${d}>吃<small>${esc(c.label)}</small></button>`).join('')}
        <button type="button" class="act act--pass" data-act="claim" data-claim="pass" ${d}>過<small>不宣告</small></button>`;
      statusText = '有牌可以宣告！';
    } else {
      statusText = view.claimWaiting ? '等候其他雀友表態…' : '等候宣言…';
    }
  } else if (isMyDiscardTurn) {
    const sa = view.selfActions || { canHu: false, angang: [], addGang: [] };
    const d = locked ? 'disabled' : '';
    const buttons = [];
    if (sa.canHu) buttons.push(`<button type="button" class="act act--hu act--pulse" data-act="self-action" data-kind="hu" ${d}>自摸<small>${easy ? '達成心願！' : '胡牌！'}</small></button>`);
    for (const t of sa.angang || []) buttons.push(`<button type="button" class="act act--gold" data-act="self-action" data-kind="angang" data-type="${t}" ${d}>暗槓<small>${esc(TILE_NAMES[t])}</small></button>`);
    for (const t of sa.addGang || []) buttons.push(`<button type="button" class="act act--gold" data-act="self-action" data-kind="addgang" data-type="${t}" ${d}>加槓<small>${esc(TILE_NAMES[t])}</small></button>`);
    if (selType != null) buttons.unshift(`<button type="button" class="act act--discard" data-act="discard-selected" ${d}>打出<small>${esc(TILE_NAMES[selType])}</small></button>`);
    buttons.push(`<button type="button" class="act act--hint" data-act="hint" ${d}>${icon('tip')}<span>提示</span></button>`);
    actionHtml = buttons.join('');
    statusText = selType != null ? `已選 ${TILE_NAMES[selType]}・再按一次或按「打出」` : sa.canHu ? `大牌完成！按「自摸」${easy ? '達成心願' : '胡牌'}` : easy ? '好運摸牌已就緒・點選手牌打出' : '輪到你了・點選手牌打出';
  } else if (view.phase === 'discard' || view.phase === 'claiming') {
    statusText = view.turn != null ? `${esc(seats[view.turn]?.name || '雀友')}思考中…` : '等候中…';
  }
  if (view.phase === 'over') statusText = '';

  const gameCss = easy ? 'is-easy' : online ? 'is-online' : 'is-classic';
  const hiddenResult = view.phase === 'over' && state.resultHidden;
  const showResult = view.phase === 'over' && !state.resultHidden;

  return `<div class="screen screen--game ${gameCss}" data-mode="${easy ? 'easy' : online ? 'online' : 'classic'}">
    <header class="game-top">
      <button type="button" class="g-ico-btn" data-act="open-game-menu" aria-label="選單">${icon('menu')}</button>
      <div class="game-round"><b>東風圈</b><i></i><span>第 ${view.handNo} 局</span><i></i><span>牌牆 <strong>${view.wallCount}</strong></span></div>
      <button type="button" class="g-ico-btn" data-act="toggle-music" aria-label="背景音樂">${icon(state.save.settings.musicOn ? 'music' : 'musicOff')}</button>
    </header>
    <div class="game-mode-line">
      <span class="mode-label mode-label--${easy ? 'easy' : online ? 'online' : 'classic'}">${easy ? `大牌心願・${esc(lesson?.name || '')}` : online ? `好友四人房${meta.code ? '・' + esc(meta.code) : ''}` : '經典四人檯'}</span>
      ${easy && lesson ? `<button type="button" class="goal-chip ${view.selfActions?.canHu ? 'is-ready' : ''}" data-act="open-target"><span>心願 ${goal.progress.matched}/${goal.progress.total}</span><small>${esc(goal.text)}</small>${icon('chevron')}</button>` : ''}
      ${online && meta.code ? `<button type="button" class="goal-chip" data-act="copy-room"><span>房號 ${esc(meta.code)}</span><small>四人各自計分</small>${icon('copy')}</button>` : ''}
    </div>

    <div class="opp-row">${oppHtml}</div>
    <div class="game-table-wrap">
      <section class="felt" aria-label="麻將牌桌">
        <div class="felt__inner-border" aria-hidden="true"></div>
        ${rivers}
        <div class="felt__center" aria-hidden="true"><span>東</span><small>風圈</small><i class="felt__star felt__star--a">✦</i><i class="felt__star felt__star--b">✦</i></div>
        <div class="felt__corner felt__corner--tl"></div><div class="felt__corner felt__corner--tr"></div><div class="felt__corner felt__corner--bl"></div><div class="felt__corner felt__corner--br"></div>
      </section>
      ${speechBubbleHtml()}
    </div>

    <section class="my-zone">
      <div class="my-line"><span class="my-avatar">${charImg('player', 'my-avatar__img')}</span><b>${esc(you.name || '小雀')}</b><em>${view.dealer === youSeat ? '莊' : ''}</em><span class="my-score">${you.score > 0 ? '+' : ''}${fmtNumber(you.score || 0)} 分</span>${myMelds ? `<div class="my-melds" aria-label="你的副露">${myMelds}</div>` : ''}</div>
      ${statusText ? `<div class="turn-status ${view.phase === 'over' ? 'is-over' : ''}">${esc(statusText)}</div>` : ''}
      <div class="action-row ${actionHtml ? '' : 'is-empty'}" aria-label="動作按鈕">${actionHtml}</div>
      <div class="hand ${hand.length > 0 ? '' : 'hand--empty'}" aria-label="你的手牌">${handHtml}</div>
    </section>

    ${hiddenResult ? `<button type="button" class="reopen-result" data-act="show-result">${icon('crown')} 查看本局結算</button>` : ''}
    ${showResult ? resultHtml(state) : ''}
  </div>`;
}

// ------------------------------------------------------------------
// 結算 overlay
// ------------------------------------------------------------------
export function resultHtml(state) {
  const current = state.current;
  if (!current?.view?.result) return '';
  const { view, meta, room } = current;
  const r = view.result;
  const youSeat = meta.youSeat ?? 0;
  const seats = room.seats || [];
  const you = seats[youSeat] || {};
  const isDraw = r.type === 'draw';
  const winner = isDraw ? null : seats[r.winner] || {};
  const winnerChar = isDraw ? 'player' : charForSeat(room, r.winner);
  const easy = meta.modeKind === 'easy';
  const online = meta.modeKind === 'online';
  const lesson = meta.academy?.lesson || null;
  const iWon = !isDraw && r.winner === youSeat;
  const reward = state.lastReward;
  let title;
  let kicker;
  if (isDraw) {
    title = '流局・再戰一局';
    kicker = easy ? '心願差一點點就完成，再練一次！' : '牌牆摸完，大家握手言和。';
  } else if (easy && iWon) {
    title = `${lesson?.name || '大牌'}・達成！`;
    kicker = `自摸完成心願・本局 ${r.tai} 台`;
  } else if (iWon) {
    title = '你食糊啦！';
    kicker = `${r.winType === 'zimo' ? '自摸' : `食了 ${seats[r.from]?.name || '對手'} 打出的牌`}・本局 ${r.tai} 台`;
  } else {
    title = `${winner.name || '明星'} 胡牌`;
    kicker = `${r.winType === 'zimo' ? '自摸' : '食糊'}・共 ${r.tai} 台`;
  }

  // 和牌手牌
  let winHandHtml = '';
  if (!isDraw) {
    const winId = r.winningTileId;
    const baseTiles = r.winningHand.map((id) => {
      const isWin = id === winId;
      return `<span class="win-tile-wrap">${tileTypeFace(getTileType(id), `tf--win ${isWin ? 'is-winning-tile' : ''}`)}</span>`;
    }).join('');
    const meldTiles = (r.winningMelds || []).map((m) => `<span class="result-meld">${(m.tiles || (m.kind === 'peng' ? [m.tile, m.tile, m.tile] : [m.tile, m.tile, m.tile, m.tile])).map((t) => tileFace(t, 'tf--win-meld')).join('')}</span>`).join('');
    winHandHtml = `<div class="result-hand"><div class="result-label"><span>和牌牌型</span><small>${esc(winner.name || '')}・${r.tai} 台</small></div><div class="win-hand">${baseTiles}</div>${meldTiles ? `<div class="win-melds">${meldTiles}</div>` : ''}</div>`;
  }

  const breakdownHtml = !isDraw
    ? `<ul class="breakdown">${r.breakdown.map((b) => `<li><span>${esc(b.name)}</span><b>+${b.tai} 台</b></li>`).join('')}</ul>`
    : '';

  let rewardHtml = '';
  if (reward && reward.won) {
    rewardHtml = `<div class="reward-box">
      <div class="reward-head"><span class="reward-ico">${icon('money')}</span><div><small>本局雀幣獎勵・模擬</small><strong>+${fmtNumber(reward.total)}</strong></div><span class="reward-tag">已存入本機</span></div>
      <ul class="reward-lines"><li><span>台數 ${reward.tai} × 10</span><b>+${fmtNumber(reward.base)}</b></li>${reward.selfDraw ? `<li><span>自摸紅利</span><b>+${fmtNumber(reward.selfDraw)}</b></li>` : ''}${reward.bonuses.map((b) => `<li><span>${esc(b.name)} 大牌加成</span><b>+${fmtNumber(b.amount)}</b></li>`).join('')}</ul>
      <div class="reward-balance"><span>雀幣餘額</span><b>${fmtNumber(state.save.profile.coins)}</b></div>
    </div>`;
  } else if (reward) {
    rewardHtml = `<div class="reward-box reward-box--none"><div class="reward-head"><span class="reward-ico">${icon('money')}</span><div><small>本局雀幣獎勵・模擬</small><strong>+0</strong></div></div><p>${isDraw ? '流局，雀幣沒有增減。' : '這局由對手胡牌，雀幣沒有增減。'}下一局再來贏雀幣！</p></div>`;
  }

  const scoreRows = seats.map((s, i) => {
    const delta = r.deltas?.[i] || 0;
    return `<div class="result-seat ${i === youSeat ? 'is-me' : ''} ${!isDraw && r.winner === i ? 'is-winner' : ''}">${charImg(charForSeat(room, i), 'result-seat__chibi')}<div><b>${esc(s?.name || '雀友')}${i === youSeat ? '<em>你</em>' : ''}</b><small>${delta > 0 ? '+' : ''}${delta} 分</small></div></div>`;
  }).join('');

  const host = meta.isHost !== false;
  let actions = '';
  if (online) {
    if (host) {
      actions = `<button type="button" class="btn btn--sun btn--full" data-act="next-hand"><span>再來一局</span>${icon('refresh')}</button><button type="button" class="btn btn--ghost btn--small" data-act="result-close-room">結束四人房</button>`;
    } else {
      actions = `<div class="result-wait"><span class="spinner"></span>等候房主再開一局…</div><button type="button" class="btn btn--ghost btn--full" data-act="result-leave">離開四人房</button>`;
    }
  } else {
    actions = `<button type="button" class="btn btn--sun btn--full" data-act="next-hand"><span>${easy ? '再練一次' : '再來一局'}</span>${icon('refresh')}</button><button type="button" class="btn btn--ghost btn--full" data-act="result-leave">${icon('home')} 返回雀館</button>`;
  }

  return `<div class="result-overlay" role="dialog" aria-modal="true" aria-label="本局結算">
    <div class="result-card ${iWon ? 'is-won' : ''}">
      <div class="result-confetti" aria-hidden="true">${!isDraw ? Array.from({ length: 18 }, (_, i) => `<i style="--x:${(i * 29 + 11) % 100}%;--d:${(i % 6) * 0.18 + 0.1}s;--c:${i % 4};--r:${i * 33}deg"></i>`).join('') : ''}</div>
      <button type="button" class="round-ico result-x" data-act="hide-result" aria-label="關閉結算">${icon('close')}</button>
      <div class="result-top">
        ${isDraw ? `<span class="result-draw-sigil">和</span>` : charImg(winnerChar, 'result-hero')}
        <div class="result-heading">
          <span class="eyebrow">${online ? '四人房結算' : easy ? '大牌心願・簡易模式' : '經典四人檯'}・第 ${view.handNo} 局</span>
          <h2>${esc(title)}</h2>
          <p>${esc(kicker)}</p>
          <div class="result-chips">
            ${!isDraw ? `<span class="result-chip result-chip--gold">${icon('spark')} ${esc(topPattern(r))}</span>` : '<span class="result-chip">流局</span>'}
            ${easy && iWon ? '<span class="result-chip">大牌心願・達成</span>' : iWon ? '<span class="result-chip">漂亮的一手！</span>' : isDraw ? '' : '<span class="result-chip">勝負乃兵家常事</span>'}
          </div>
        </div>
      </div>
      ${winHandHtml}
      <div class="result-grid">
        <div class="result-tai">
          ${!isDraw ? `<div class="tai-big"><small>本局台數</small><strong>${r.tai}<span>台</span></strong></div>${breakdownHtml}` : `<p class="draw-copy">${easy ? '心願未完成，再練一次就能得心應手。' : '這局無人胡牌，桌面上沒有輸家。'}</p>`}
        </div>
        ${rewardHtml}
      </div>
      <div class="result-seats">${scoreRows}</div>
      <div class="result-actions">${actions}</div>
      <button type="button" class="result-peek" data-act="hide-result">先看看牌桌</button>
    </div>
  </div>`;
}

function topPattern(r) {
  if (!r?.breakdown?.length) return '胡牌';
  return [...r.breakdown].sort((a, b) => b.tai - a.tai)[0].name;
}

// ------------------------------------------------------------------
// 其他對話框
// ------------------------------------------------------------------
function sheetShell(type, inner) {
  return `<div class="sheet-backdrop" data-act="backdrop-close" data-sheet="${type}">
    <section class="sheet sheet--${type}" role="dialog" aria-modal="true">
      <button type="button" class="sheet-x" data-act="close-modal" aria-label="關閉">${icon('close')}</button>
      ${inner}
    </section>
  </div>`;
}

export function menuHtml(state) {
  const easy = state.current?.meta?.modeKind === 'easy';
  const online = state.current?.meta?.modeKind === 'online';
  return sheetShell('menu', `<div class="sheet-head"><span class="eyebrow">暫停一下・飲啖茶</span><h2>雀館選單</h2></div>
    <div class="menu-list">
      <button type="button" class="menu-item" data-act="close-modal">${icon('play')} <span><b>繼續打牌</b><small>返去牌桌，咪俾人偷雞</small></span>${icon('chevron')}</button>
      <button type="button" class="menu-item" data-act="open-help">${icon('book')} <span><b>玩法與計分</b><small>吃碰槓胡・台數・雀幣點計</small></span>${icon('chevron')}</button>
      <button type="button" class="menu-item" data-act="open-settings">${icon('settings')} <span><b>音樂・語音・暱稱</b><small>原創 BGM、語音對白、音量</small></span>${icon('chevron')}</button>
      ${easy ? `<button type="button" class="menu-item" data-act="restart-lesson">${icon('refresh')} <span><b>重新開始這個心願</b><small>重新擺牌・分數歸零</small></span>${icon('chevron')}</button>` : ''}
      <button type="button" class="menu-item menu-item--danger" data-act="leave-table">${icon('back')} <span><b>${online ? '離開四人房' : '離開牌桌'}</b><small>${online ? '座位會交給 AI 代打，牌局繼續' : '返雀館大廳'}</small></span>${icon('chevron')}</button>
    </div>`);
}

export function targetHtml(state) {
  const current = state.current;
  if (!current?.meta?.academy) return '';
  const { view, meta } = current;
  const lesson = meta.academy.lesson;
  const progress = getAcademyProgress(view.hand || [], lesson.targetCounts);
  const canHu = !!view.selfActions?.canHu;
  const pct = Math.round((progress.matched / (progress.total || 17)) * 100);
  const missing = [];
  for (const t of progress.missing) if (!missing.includes(t)) missing.push(t);
  return sheetShell('target', `<div class="sheet-head">
      <span class="eyebrow">大牌心願・${esc(lesson.tier)}</span>
      <h2>${esc(lesson.name)}・就差這幾步</h2>
      <p>${esc(lesson.goal)}</p>
    </div>
    <div class="goal-progress ${canHu ? 'is-ready' : ''}">
      <div><span>${canHu ? '大牌達成！按「自摸」' : '目標掌握度'}</span><b>${progress.matched} / ${progress.total} 張</b></div>
      <i><b style="width:${pct}%"></b></i>
      <p>${canHu ? '快啲按「自摸」收下這副大牌，雀幣等你！' : missing.length ? `還缺：${missing.map((t) => TILE_NAMES[t]).join('、')}` : '把多餘的牌打掉。'}</p>
    </div>
    <div class="goal-hand"><div class="result-label"><span>目標牌型・17 張</span><small>${esc(lesson.ruleNote)}</small></div><div class="goal-tiles">${lesson.targetTypes.map((t) => tileTypeFace(t, 'tf--goal')).join('')}</div></div>
    <section class="goal-tips"><h3>${icon('book')} 教練的三步提示</h3><ol>${lesson.tips.map((tip, i) => `<li><span>${String(i + 1).padStart(2, '0')}</span><p>${esc(tip)}</p></li>`).join('')}</ol></section>
    <p class="sheet-note">${icon('tip')} 按「提示」會替你選一張最值得打出的牌；簡易模式任何牌都可以打，好運摸牌會盡量幫你補齊缺少的目標牌。</p>
    <div class="target-actions"><button type="button" class="btn btn--ghost" data-act="restart-lesson">${icon('refresh')} 重新開始這一課</button><button type="button" class="btn btn--sun" data-act="close-modal">繼續做心願 ${icon('arrow')}</button></div>`);
}

export function helpHtml(state) {
  return sheetShell('help', `<div class="sheet-head">
      <span class="eyebrow">Q雀雀經・玩法速成</span>
      <h2>四個人，一副好牌，幾句笑聲。</h2>
    </div>
    <div class="help-block">
      <h3>${icon('tile')} 台灣 16 張麻將</h3>
      <p>每人 16 張、莊家 17 張；五副面子（刻子或順子）＋一對眼睛就胡牌。<b>吃</b>只限上家，<b>碰</b>、<b>槓</b>不限；優先順序：胡 ＞ 槓 ＞ 碰 ＞ 吃。流局或莊家胡牌莊家連莊，否則輪莊。</p>
      <p>特別大牌：<b>十三幺</b>（13 種么九與字牌每種至少一張，共 17 張，其中 4 張可重複）、<b>大四喜</b>（四組風刻）、<b>小四喜</b>、<b>大三元</b>、<b>字一色</b>、<b>清一色</b>等。</p>
    </div>
    <div class="help-block">
      <h3>${icon('crown')} 大牌心願・簡易模式</h3>
      <p>選十三幺、大四喜、小四喜、大三元、字一色或清一色：起手 17 張已經接近完成，好運摸牌會補回缺少的目標牌；三位明星只陪打不會胡，也不設吃碰槓。打錯牌也不要緊，好運摸牌會從牌牆、明星手牌或牌河找回同款牌，讓你繼續完成心願。自摸即達成！</p>
    </div>
    <div class="help-block">
      <h3>${icon('wifi')} 四人對戰・連線房</h3>
      <p><b>經典四人檯</b>：你坐東席，大寶、周先生、紅紅三位明星用 AI 和你打完整 16 張麻將。</p>
      <p><b>好友連線・四人房</b>：輸入房間伺服器網址，建立 4 碼房號讓朋友加入；真人不足四位，房主可以按「補位 AI」讓 Q 版明星加入。每個座位各自計分、可吃碰槓胡；線上對局由伺服器裁決。</p>
    </div>
    <div class="help-block">
      <h3>${icon('money')} 雀幣與積分（模擬金錢）</h3>
      <p>本機初始有 <b>10,000 雀幣</b>，是純娛樂的模擬金錢，不能兌換現金或商品。當你胡牌：<b>台數 × 10</b> ＋ <b>自摸紅利</b>（基本獎金的 50%）＋ <b>大牌加成</b>（十三幺 +600、大四喜 +500、小四喜 +280、大三元 +150、字一色 +120、清一色 +100、混一色 +50、碰碰胡 +40）。雀力積分＝胡牌台數累積。輸了或流局不扣雀幣。</p>
    </div>
    <div class="help-block">
      <h3>${icon('lock')} 本機存檔・語音</h3>
      <p>暱稱、雀幣、積分、戰績、音量與最近對局都存在這部手機的 App 資料內，不會上傳。明星語音是預先合成的高像真神經語音，配上同步字幕；原創 BGM 與音效由程式即時合成。按大廳的 Q 版公仔可以聽他們講笑話。</p>
    </div>`);
}

export function leaveHtml(state) {
  const online = state.current?.meta?.modeKind === 'online';
  return sheetShell('leave', `<div class="sheet-head"><span class="eyebrow">離開牌桌？</span><h2>${online ? '真係要離開四人房？' : '真係要返雀館？'}</h2></div>
    <p class="leave-copy">${online ? '離開連線對局，你的座位會立刻由 AI 代打，牌局繼續；今局的雀幣獎勵以你本機的結算為準，之後伺服器仍會繼續計分。' : '這一局會結束，未完成的牌局不會計分；你的本機雀幣與其他存檔不會受影響。'}</p>
    <div class="leave-actions"><button type="button" class="btn btn--ghost" data-act="close-modal">再打一陣</button><button type="button" class="btn btn--danger" data-act="confirm-leave">確定離開</button></div>`);
}

export function modalHtml(state) {
  if (!state.modal) return '';
  const type = state.modal.type;
  if (type === 'lessons') return lessonsHtml(state);
  if (type === 'settings') return settingsHtml(state);
  if (type === 'online') return onlineHtml(state);
  if (type === 'menu') return menuHtml(state);
  if (type === 'target') return targetHtml(state);
  if (type === 'help') return helpHtml(state);
  if (type === 'leave') return leaveHtml(state);
  return '';
}
