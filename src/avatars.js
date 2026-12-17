/** 原創明星牌手頭像（向量插畫）與玩家雀印頭像。 */

export const AVATAR_OPTIONS = [
  { id: 'jade', label: '翠玉' },
  { id: 'crimson', label: '胭脂' },
  { id: 'gold', label: '鎏金' },
  { id: 'plum', label: '夜梅' },
  { id: 'ocean', label: '滄海' },
  { id: 'ink', label: '墨玉' },
];

export const STARS = [
  {
    id: 'manni',
    name: '曼妮',
    title: '優雅天后',
    quote: '手氣不是等來的，是摸出來的。',
    avatar: 'ai:manni',
    style: '華麗果斷，擅長氣勢十足的碰牌。',
  },
  {
    id: 'dabao',
    name: '大寶',
    title: '開心笑匠',
    quote: '輸贏放兩旁，笑聲擺中央。',
    avatar: 'ai:dabao',
    style: '笑裡藏刀，總在歡笑聲中湊成好牌。',
  },
  {
    id: 'zhou',
    name: '周先生',
    title: '儒雅智者',
    quote: '牌品見人品，慢慢來比較快。',
    avatar: 'ai:zhou',
    style: '沉著冷靜，每一張牌都算得剛剛好。',
  },
  {
    id: 'honghong',
    name: '紅紅',
    title: '鬼馬新星',
    quote: '今天的手氣，跟我的運勢一樣旺！',
    avatar: 'ai:honghong',
    style: '古靈精怪，不按牌理出牌的驚喜派。',
  },
];

const starById = Object.fromEntries(STARS.map((s) => [s.id, s]));
export function getStar(id) {
  return starById[id] || STARS[0];
}

function starFaceEye(cx, cy, color = '#2a1a16', closed = false) {
  if (closed) {
    return `<path d="M${cx - 5} ${cy} Q${cx} ${cy - 4} ${cx + 5} ${cy}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round"/>`;
  }
  return `<ellipse cx="${cx}" cy="${cy}" rx="2.4" ry="3" fill="${color}"/><circle cx="${cx - 0.8}" cy="${cy - 1}" r="0.8" fill="#fff"/>`;
}

const PORTRAITS = {
  manni: `
  <svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
    <defs>
      <radialGradient id="av-manni-bg" cx="50%" cy="38%" r="78%"><stop offset="0" stop-color="#ffd6a3"/><stop offset="0.55" stop-color="#c4534f"/><stop offset="1" stop-color="#4d1427"/></radialGradient>
      <linearGradient id="av-manni-dress" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c32739"/><stop offset="1" stop-color="#6e1022"/></linearGradient>
    </defs>
    <rect width="120" height="120" fill="url(#av-manni-bg)"/>
    <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,231,180,.55)" stroke-width="1.2" stroke-dasharray="2 5"/>
    <g opacity=".25" stroke="#ffe5b5" stroke-width="1"><path d="M60 0V22M60 98V120M0 60H18M102 60H120M20 20l12 12M88 88l12 12M100 20 88 32M32 88 20 100"/></g>
    <path d="M20 90 C8 58 22 24 60 16 C98 22 112 55 99 96 C90 84 89 62 82 50 L38 50 C31 62 30 84 20 90Z" fill="#1e1216"/>
    <rect x="51" y="77" width="18" height="18" rx="8" fill="#e7b394"/>
    <path d="M14 120 C19 99 39 89 60 89 C81 89 101 99 106 120Z" fill="url(#av-manni-dress)"/>
    <path d="M45 91 Q60 106 75 91" fill="none" stroke="#f0c36b" stroke-width="2.4"/>
    <circle cx="60" cy="105" r="3.2" fill="#f4d48e"/>
    <ellipse cx="60" cy="59" rx="23" ry="28" fill="#f5cfb2"/>
    <path d="M36 55 C28 35 44 20 62 22 C85 20 95 42 85 58 C82 45 72 39 59 41 C48 40 40 45 36 55Z" fill="#24161a"/>
    <path d="M36 55 C30 68 32 80 40 89 C35 76 37 64 41 53Z" fill="#24161a"/>
    <path d="M84 55 C90 68 88 80 80 89 C85 76 83 64 79 53Z" fill="#24161a"/>
    <path d="M45 51 Q50 47.5 55 51 M65 51 Q70 47.5 75 51" fill="none" stroke="#31201e" stroke-width="1.6" stroke-linecap="round"/>
    ${starFaceEye(50, 58, '#2e1b1a')}
    ${starFaceEye(70, 58, '#2e1b1a', true)}
    <path d="M59 62 Q57 67 61 67" fill="none" stroke="#ca977a" stroke-width="1.3" stroke-linecap="round"/>
    <path d="M53 74 Q60 78.5 67 74 Q60 81.5 53 74Z" fill="#b12634"/>
    <path d="M55 74.5 Q60 76 65 74.5" fill="none" stroke="#f6d8c4" stroke-width="1.2" stroke-linecap="round"/>
    <circle cx="35" cy="70" r="3.8" fill="#fff0d1"/><circle cx="85" cy="70" r="3.8" fill="#fff0d1"/><circle cx="34" cy="69" r="1.2" fill="#fff"/>
    <g transform="translate(70 23) rotate(12)"><path d="M0 -8 Q2 -2 8 0 Q2 2 0 8 Q-2 2 -8 0 Q-2 -2 0 -8Z" fill="#f5d18b"/><circle r="1.8" fill="#fff3c8"/></g>
    <path d="M25 120 C36 104 46 101 60 106 C74 101 84 104 95 120Z" fill="rgba(255,205,150,.12)"/>
  </svg>`,

  dabao: `
  <svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
    <defs>
      <radialGradient id="av-dabao-bg" cx="46%" cy="36%" r="82%"><stop offset="0" stop-color="#fff0a8"/><stop offset="0.52" stop-color="#4ba68a"/><stop offset="1" stop-color="#123f3c"/></radialGradient>
      <linearGradient id="av-dabao-suit" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#247b62"/><stop offset="1" stop-color="#0e3e38"/></linearGradient>
    </defs>
    <rect width="120" height="120" fill="url(#av-dabao-bg)"/>
    <circle cx="60" cy="60" r="51" fill="none" stroke="rgba(255,239,179,.5)" stroke-width="1.2"/>
    <g opacity=".26" fill="#fff3bd"><circle cx="16" cy="25" r="2"/><circle cx="102" cy="32" r="1.5"/><circle cx="99" cy="88" r="2.2"/><circle cx="20" cy="96" r="1.4"/></g>
    <rect x="49" y="82" width="22" height="18" rx="8" fill="#da9f76"/>
    <path d="M12 120 C16 97 38 91 60 90 C82 91 104 97 108 120Z" fill="url(#av-dabao-suit)"/>
    <path d="M49 91 L60 103 L71 91 L66 89 L60 96 L54 89Z" fill="#f4ecd6"/>
    <path d="M45 90 L60 105 L75 90 L71 100 L60 113 L49 100Z" fill="#f0c15a" opacity=".9"/>
    <ellipse cx="60" cy="59" rx="27" ry="27" fill="#f0c7a1"/>
    <path d="M33 52 C32 28 48 18 61 19 C80 18 93 31 88 55 C82 42 72 38 58 39 C46 38 38 43 33 52Z" fill="#251a17"/>
    <path d="M42 73 Q47 85 60 86 Q73 85 78 73" fill="none" stroke="#4f3028" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M52 77 Q60 83 68 77" fill="none" stroke="#fff4df" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M44 70 Q49 66 55 70 M65 70 Q71 66 76 70" fill="none" stroke="#6b4330" stroke-width="2" stroke-linecap="round"/>
    ${starFaceEye(49, 59, '#2b1a16', true)}
    ${starFaceEye(71, 59, '#2b1a16', true)}
    <g fill="none" stroke="#d3a348" stroke-width="2">
      <circle cx="48" cy="59" r="10"/><circle cx="72" cy="59" r="10"/><path d="M58 58 Q60 56 62 58 M38 57 L44 59 M76 59 L82 57"/>
    </g>
    <circle cx="48" cy="59" r="10" fill="rgba(255,255,255,.08)"/><circle cx="72" cy="59" r="10" fill="rgba(255,255,255,.08)"/>
    <ellipse cx="60" cy="68" rx="4.2" ry="3.4" fill="#df9a75"/>
    <path d="M45 77 Q60 91 75 77" fill="none" stroke="#93432e" stroke-width="1.4" opacity=".5"/>
  </svg>`,

  zhou: `
  <svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
    <defs>
      <radialGradient id="av-zhou-bg" cx="44%" cy="34%" r="84%"><stop offset="0" stop-color="#d8c9ff"/><stop offset="0.5" stop-color="#69518d"/><stop offset="1" stop-color="#221530"/></radialGradient>
      <linearGradient id="av-zhou-suit" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#614888"/><stop offset="1" stop-color="#241a3d"/></linearGradient>
    </defs>
    <rect width="120" height="120" fill="url(#av-zhou-bg)"/>
    <circle cx="60" cy="60" r="51" fill="none" stroke="rgba(244,225,179,.48)" stroke-width="1.2" stroke-dasharray="1 4"/>
    <g opacity=".2" stroke="#faf0cf" stroke-width="1"><path d="M16 40 H36 M84 86 H104 M30 22 V42 M92 70 V88"/></g>
    <rect x="50" y="81" width="20" height="18" rx="8" fill="#d5a382"/>
    <path d="M12 120 C17 99 38 92 60 90 C82 92 103 99 108 120Z" fill="url(#av-zhou-suit)"/>
    <path d="M47 90 L60 104 L73 90 L68 88 L60 97 L52 88Z" fill="#f3ead7"/>
    <path d="M52 97 L60 111 L68 97 L64 107 L60 114 L56 107Z" fill="#b38643"/>
    <ellipse cx="60" cy="59" rx="24" ry="28" fill="#e9be9e"/>
    <path d="M36 55 C29 37 40 22 60 20 C80 22 92 36 84 56 C80 42 72 37 60 39 C48 37 40 43 36 55Z" fill="#c9c9d5"/>
    <path d="M37 50 C45 36 72 34 84 51" fill="none" stroke="#f5f2f1" stroke-width="2.2" opacity=".55" stroke-linecap="round"/>
    <path d="M45 54 Q50 51 55 54 M65 54 Q70 51 75 54" fill="none" stroke="#958b9c" stroke-width="1.8" stroke-linecap="round"/>
    <g fill="rgba(255,255,255,.08)" stroke="#dab66d" stroke-width="2"><rect x="40" y="56" width="17" height="13" rx="5"/><rect x="63" y="56" width="17" height="13" rx="5"/><path d="M57 62 H63 M40 61 L36 59 M80 61 L84 59" fill="none"/></g>
    ${starFaceEye(49, 62, '#261a25')}
    ${starFaceEye(71, 62, '#261a25')}
    <path d="M59 65 Q57 69 61 70" fill="none" stroke="#b7836d" stroke-width="1.3" stroke-linecap="round"/>
    <path d="M50 78 Q55 75 60 78 Q65 75 70 78 Q64 82 60 80 Q56 82 50 78Z" fill="#d9d4dc"/>
    <path d="M54 84 Q60 86.5 66 84" fill="none" stroke="#8d4e42" stroke-width="1.6" stroke-linecap="round"/>
    <circle cx="60" cy="24" r="2" fill="rgba(225,187,110,.7)"/>
  </svg>`,

  honghong: `
  <svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
    <defs>
      <radialGradient id="av-honghong-bg" cx="52%" cy="36%" r="82%"><stop offset="0" stop-color="#fff1bb"/><stop offset="0.5" stop-color="#39a9a1"/><stop offset="1" stop-color="#0b3c4d"/></radialGradient>
      <linearGradient id="av-honghong-dress" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff7a59"/><stop offset="1" stop-color="#a12938"/></linearGradient>
    </defs>
    <rect width="120" height="120" fill="url(#av-honghong-bg)"/>
    <circle cx="60" cy="60" r="51" fill="none" stroke="rgba(255,241,185,.52)" stroke-width="1.2"/>
    <g opacity=".22" fill="#fff3b4"><path d="M14 45 l3 3 -3 3 -3 -3Z"/><path d="M105 34 l3 3 -3 3 -3 -3Z"/><path d="M102 94 l2.5 2.5 -2.5 2.5 -2.5 -2.5Z"/></g>
    <!-- 雙丸子頭 -->
    <circle cx="27" cy="36" r="14" fill="#1e181b"/><circle cx="93" cy="36" r="14" fill="#1e181b"/>
    <path d="M19 30 Q27 24 35 31" fill="none" stroke="#f08462" stroke-width="3" stroke-linecap="round"/>
    <path d="M85 30 Q93 24 101 31" fill="none" stroke="#f08462" stroke-width="3" stroke-linecap="round"/>
    <rect x="51" y="79" width="18" height="18" rx="8" fill="#e8b493"/>
    <path d="M15 120 C19 99 39 89 60 89 C81 89 101 99 105 120Z" fill="url(#av-honghong-dress)"/>
    <path d="M45 91 Q60 105 75 91" fill="none" stroke="#f9dd9e" stroke-width="2.6"/>
    <path d="M60 98 l4 4 -4 4 -4 -4Z" fill="#f8df9c"/>
    <ellipse cx="60" cy="58" rx="24" ry="28" fill="#f7d1b3"/>
    <path d="M36 55 C32 33 47 22 60 23 C77 22 90 35 84 58 C80 43 70 39 58 41 C48 40 41 44 36 55Z" fill="#21171b"/>
    <path d="M40 56 Q45 42 55 43 Q47 47 45 58Z" fill="#2b1e22"/>
    <path d="M80 56 Q74 42 64 43 Q73 47 75 58Z" fill="#2b1e22"/>
    <path d="M45 50 Q50 47 55 50 M65 50 Q70 47 75 50" fill="none" stroke="#3c2826" stroke-width="1.7" stroke-linecap="round"/>
    ${starFaceEye(50, 58, '#281a18')}
    ${starFaceEye(70, 58, '#281a18', true)}
    <path d="M59 62 Q57 66 61 66" fill="none" stroke="#c9947a" stroke-width="1.3" stroke-linecap="round"/>
    <path d="M52 73 Q60 80 68 73 Q60 84 52 73Z" fill="#b82d3a"/>
    <path d="M55 75 Q60 77.2 65 75" fill="none" stroke="#fff3de" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M30 66 l6 6 -6 6 -6 -6Z" fill="#f2c361"/><path d="M90 66 l6 6 -6 6 -6 -6Z" fill="#f2c361"/>
    <g transform="translate(88 25) rotate(16)"><path d="M0 -7 Q2 -2 7 0 Q2 2 0 7 Q-2 2 -7 0 Q-2 -2 0 -7Z" fill="#f8de9e"/></g>
  </svg>`,
};

export function aiAvatarSvg(personaId) {
  const star = getStar(personaId);
  return `<span class="ai-portrait ai-portrait--${star.id}" aria-hidden="true">${PORTRAITS[star.id] || PORTRAITS.manni}</span>`;
}

const AVATAR_SET = new Set(AVATAR_OPTIONS.map((a) => a.id));

export function normalizeAvatarKey(key) {
  return AVATAR_SET.has(key) ? key : 'jade';
}

export function sealAvatarHtml(avatarKey, name = '雀', extraClass = '') {
  const key = normalizeAvatarKey(avatarKey);
  const raw = String(name || '雀').trim();
  const initial = Array.from(raw)[0] || '雀';
  return `<span class="seal-avatar seal-avatar--${key} ${extraClass}"><span class="seal-ring"></span><span class="seal-glyph">${escapeHtml(initial.toUpperCase())}</span></span>`;
}

/** 依 player 或 star 物件回傳頭像 HTML：AI 用插畫，真人用雀印。 */
export function avatarHtml(entity, extraClass = '') {
  if (!entity) return sealAvatarHtml('jade', '雀', extraClass);
  const avatar = String(entity.avatar || '');
  if (avatar.startsWith('ai:')) {
    return aiAvatarSvg(avatar.slice(3));
  }
  if (entity.id && starById[entity.id] && !entity.account) {
    return aiAvatarSvg(entity.id);
  }
  return sealAvatarHtml(avatar, entity.name || entity.nickname || '雀', extraClass);
}

export function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
