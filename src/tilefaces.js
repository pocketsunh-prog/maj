/**
 * 手繪風麻將牌面（Canvas 2D）
 * 34 種牌：萬、筒、條、風、三元牌；另有一張玉綠色牌背。
 * 3D 牌面貼圖與 2D 結算手牌共用同一份畫布，風格一致。
 */
export const FACE_W = 192;
export const FACE_H = 256;
const SERIF = '"Noto Serif TC", "Songti TC", "KaiTi", "DFKai-SB", "PMingLiU", serif';
const NUMERALS = ['一', '二', '三', '四', '五', '六', '七', '八', '九'];
const INK = '#1b2d3a';
const RED = '#b2272f';
const GREEN = '#1c7352';
const BLUE = '#224f7f';
const GOLD = '#b48a42';
const IVORY = '#f8efd9';

const faceCanvases = new Map();
let backCanvas = null;

function roundedRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

export function makeCanvas(w = FACE_W, h = FACE_H) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function drawIvoryBase(ctx, w, h, radius = 24) {
  ctx.clearRect(0, 0, w, h);
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, '#fffaf0');
  grad.addColorStop(0.55, '#f7ecd5');
  grad.addColorStop(1, '#ecdcbe');
  roundedRect(ctx, 4, 4, w - 8, h - 8, radius);
  ctx.fillStyle = grad;
  ctx.fill();
  // 溫潤的內緣
  roundedRect(ctx, 7, 7, w - 14, h - 14, radius - 4);
  ctx.strokeStyle = 'rgba(122, 88, 46, 0.32)';
  ctx.lineWidth = 2;
  ctx.stroke();
  roundedRect(ctx, 15, 15, w - 30, h - 30, radius - 11);
  ctx.strokeStyle = 'rgba(181, 146, 91, 0.34)';
  ctx.lineWidth = 1.3;
  ctx.stroke();
  // 極淡的紙纖維質感
  ctx.save();
  ctx.globalAlpha = 0.05;
  let seed = 17;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < 70; i++) {
    ctx.fillStyle = i % 2 ? '#7a5a32' : '#ffffff';
    ctx.beginPath();
    ctx.ellipse(12 + rand() * (w - 24), 12 + rand() * (h - 24), 1.4, 0.45, rand() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  // 四角小金點
  ctx.fillStyle = 'rgba(164, 123, 61, 0.55)';
  for (const [x, y] of [
    [24, 24],
    [w - 24, 24],
    [24, h - 24],
    [w - 24, h - 24],
  ]) {
    ctx.beginPath();
    ctx.arc(x, y, 2.1, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawText(ctx, text, x, y, size, color, opts = {}) {
  ctx.save();
  ctx.font = `${opts.weight || 900} ${size}px ${opts.font || SERIF}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  if (opts.shadow !== false) {
    ctx.shadowColor = opts.shadowColor || 'rgba(60, 32, 15, 0.25)';
    ctx.shadowBlur = opts.shadowBlur ?? 3;
    ctx.shadowOffsetY = opts.shadowOffsetY ?? 2;
  }
  if (opts.stroke) {
    ctx.lineWidth = opts.strokeWidth || 4;
    ctx.strokeStyle = opts.stroke;
    ctx.lineJoin = 'round';
    ctx.strokeText(text, x, y);
  }
  if (opts.gradient) {
    const g = ctx.createLinearGradient(0, y - size * 0.55, 0, y + size * 0.55);
    g.addColorStop(0, opts.gradient[0]);
    g.addColorStop(1, opts.gradient[1]);
    ctx.fillStyle = g;
  } else ctx.fillStyle = color;
  ctx.fillText(text, x, y);
  ctx.restore();
}

// ------------------------------------------------------------------
// 萬子
// ------------------------------------------------------------------
function drawWan(ctx, rank) {
  const numeral = NUMERALS[rank];
  // 上方數字
  drawText(ctx, numeral, 96, 78, 86, INK, {
    gradient: ['#233c50', '#10202c'],
    shadowBlur: 2.4,
  });
  // 分隔小線
  ctx.strokeStyle = 'rgba(164, 123, 61, 0.5)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(60, 123);
  ctx.lineTo(132, 123);
  ctx.stroke();
  ctx.fillStyle = GOLD;
  ctx.beginPath();
  ctx.arc(96, 123, 3, 0, Math.PI * 2);
  ctx.fill();
  // 下方「萬」
  drawText(ctx, '萬', 96, 187, 104, RED, {
    gradient: ['#cd3a3d', '#9a1c27'],
    shadowBlur: 3,
    shadowOffsetY: 2.5,
  });
}

// ------------------------------------------------------------------
// 筒子
// ------------------------------------------------------------------
function drawDot(ctx, cx, cy, r, outer, inner) {
  ctx.save();
  // 外圈
  const grad = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.35, r * 0.1, cx, cy, r);
  grad.addColorStop(0, outer.light || outer.color);
  grad.addColorStop(1, outer.color);
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.lineWidth = 1.8;
  ctx.strokeStyle = 'rgba(25, 25, 25, 0.28)';
  ctx.stroke();
  // 奶白圈
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.7, 0, Math.PI * 2);
  ctx.fillStyle = '#f9f0dc';
  ctx.fill();
  ctx.lineWidth = 1.2;
  ctx.strokeStyle = 'rgba(89, 62, 33, 0.25)';
  ctx.stroke();
  // 內圈
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.48, 0, Math.PI * 2);
  ctx.fillStyle = inner;
  ctx.fill();
  // 中心金點
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.19, 0, Math.PI * 2);
  ctx.fillStyle = '#f5deb0';
  ctx.fill();
  // 高光
  ctx.beginPath();
  ctx.arc(cx - r * 0.26, cy - r * 0.3, r * 0.11, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
  ctx.fill();
  ctx.restore();
}

const DOT_COLORS = [
  { color: '#b52b32', light: '#e05a59' },
  { color: '#1f7757', light: '#51aa7e' },
  { color: '#254e83', light: '#5985bf' },
];

function drawTong(ctx, rank) {
  const layouts = {
    0: [[96, 128, 42]],
    1: [
      [96, 72, 27],
      [96, 184, 27],
    ],
    2: [
      [48, 66, 23],
      [96, 128, 23],
      [144, 190, 23],
    ],
    3: [
      [58, 76, 24],
      [134, 76, 24],
      [58, 180, 24],
      [134, 180, 24],
    ],
    4: [
      [54, 68, 22],
      [138, 68, 22],
      [96, 128, 22],
      [54, 188, 22],
      [138, 188, 22],
    ],
    5: [
      [56, 66, 21],
      [136, 66, 21],
      [56, 128, 21],
      [136, 128, 21],
      [56, 190, 21],
      [136, 190, 21],
    ],
    6: [
      [48, 62, 18],
      [96, 62, 18],
      [144, 62, 18],
      [96, 128, 21],
      [48, 192, 18],
      [96, 192, 18],
      [144, 192, 18],
    ],
    7: [
      [54, 54, 18.5],
      [138, 54, 18.5],
      [54, 101, 18.5],
      [138, 101, 18.5],
      [54, 154, 18.5],
      [138, 154, 18.5],
      [54, 201, 18.5],
      [138, 201, 18.5],
    ],
    8: [
      [51, 62, 19],
      [96, 62, 19],
      [141, 62, 19],
      [51, 128, 19],
      [96, 128, 19],
      [141, 128, 19],
      [51, 194, 19],
      [96, 194, 19],
      [141, 194, 19],
    ],
  };
  const dots = layouts[rank];
  dots.forEach(([cx, cy, r], i) => {
    let c1 = DOT_COLORS[(i + rank) % 3];
    let c2 = DOT_COLORS[(i + rank + 1) % 3];
    if (rank === 0) {
      c1 = DOT_COLORS[2];
      c2 = DOT_COLORS[0];
    }
    if (rank === 4) {
      const middle = dots.length === 5 && i === 2;
      if (middle) {
        c1 = DOT_COLORS[0];
        c2 = DOT_COLORS[1];
      }
    }
    drawDot(ctx, cx, cy, r, c1, c2.color);
  });
  if (rank === 0) {
    // 一筒外圍再加一圈金線，成為牌桌上的視覺焦點
    ctx.beginPath();
    ctx.arc(96, 128, 49, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(180, 142, 74, 0.5)';
    ctx.lineWidth = 1.6;
    ctx.stroke();
  }
}

// ------------------------------------------------------------------
// 條子
// ------------------------------------------------------------------
function drawBamboo(ctx, cx, cy, w, h, palette = 'green') {
  const cols = {
    green: { dark: '#15553d', main: '#237b56', light: '#67b283', pale: '#a8d6a7' },
    red: { dark: '#86252d', main: '#b83a3e', light: '#e37b70', pale: '#f0b7a3' },
    blue: { dark: '#1b3b66', main: '#2d5e91', light: '#6c9dcc', pale: '#b4cee3' },
  }[palette];
  const x = cx - w / 2;
  const y = cy - h / 2;
  ctx.save();
  // 竹身
  const grad = ctx.createLinearGradient(x, 0, x + w, 0);
  grad.addColorStop(0, cols.dark);
  grad.addColorStop(0.35, cols.light);
  grad.addColorStop(0.58, cols.main);
  grad.addColorStop(1, cols.dark);
  roundedRect(ctx, x, y, w, h, w * 0.46);
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = 'rgba(15, 40, 28, 0.55)';
  ctx.stroke();
  // 竹節
  const nodes = [y + h * 0.3, y + h * 0.7];
  for (const ny of nodes) {
    roundedRect(ctx, x - w * 0.08, ny - h * 0.028, w * 1.16, h * 0.056, w * 0.2);
    ctx.fillStyle = cols.pale;
    ctx.globalAlpha = 0.8;
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = cols.dark;
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x + w * 0.2, ny + h * 0.04);
    ctx.lineTo(x + w * 0.8, ny + h * 0.04);
    ctx.strokeStyle = 'rgba(16, 48, 35, 0.35)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  // 頂端切口
  ctx.beginPath();
  ctx.ellipse(cx, y + h * 0.055, w * 0.32, h * 0.032, 0, 0, Math.PI * 2);
  ctx.fillStyle = cols.pale;
  ctx.globalAlpha = 0.8;
  ctx.fill();
  ctx.globalAlpha = 1;
  // 細長高光
  ctx.beginPath();
  ctx.moveTo(x + w * 0.28, y + h * 0.12);
  ctx.lineTo(x + w * 0.28, y + h * 0.9);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
  ctx.lineWidth = Math.max(1.2, w * 0.08);
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.restore();
}

function drawBird(ctx) {
  // 一鳥：以金、翠、朱三色畫出華麗的雀鳥，象徵「一鳥報喜」
  ctx.save();
  // 尾羽（三片）
  const feathers = [
    { x: 78, y: 182, rx: 19, ry: 51, rot: -0.36, c: '#1f7454' },
    { x: 97, y: 188, rx: 21, ry: 56, rot: 0.05, c: '#2b8a64' },
    { x: 117, y: 182, rx: 19, ry: 50, rot: 0.42, c: '#195f49' },
  ];
  for (const f of feathers) {
    ctx.save();
    ctx.translate(f.x, f.y);
    ctx.rotate(f.rot);
    ctx.beginPath();
    ctx.ellipse(0, 0, f.rx, f.ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = f.c;
    ctx.fill();
    ctx.strokeStyle = '#103f32';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(0, -6, f.rx * 0.38, f.ry * 0.68, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(155, 210, 152, 0.45)';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, 13, f.rx * 0.3, 0, Math.PI * 2);
    ctx.fillStyle = '#d7b45b';
    ctx.fill();
    ctx.restore();
  }
  // 身體
  ctx.beginPath();
  ctx.ellipse(98, 144, 36, 49, -0.2, 0, Math.PI * 2);
  const bodyGrad = ctx.createLinearGradient(60, 100, 130, 195);
  bodyGrad.addColorStop(0, '#3ba077');
  bodyGrad.addColorStop(1, '#135a46');
  ctx.fillStyle = bodyGrad;
  ctx.fill();
  ctx.strokeStyle = '#0f4637';
  ctx.lineWidth = 2.4;
  ctx.stroke();
  // 腹部
  ctx.beginPath();
  ctx.ellipse(100, 152, 18, 31, -0.15, 0, Math.PI * 2);
  ctx.fillStyle = '#e5bf6c';
  ctx.fill();
  // 翅膀
  ctx.save();
  ctx.translate(111, 142);
  ctx.rotate(-0.38);
  ctx.beginPath();
  ctx.ellipse(0, 0, 20, 36, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#1b6a56';
  ctx.fill();
  ctx.strokeStyle = '#0b3f34';
  ctx.lineWidth = 1.8;
  ctx.stroke();
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.ellipse(i * 8, 5, 4.2, 25, 0.15, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(226, 192, 112, 0.65)';
    ctx.lineWidth = 1.4;
    ctx.stroke();
  }
  ctx.restore();
  // 頸與頭
  ctx.beginPath();
  ctx.ellipse(84, 92, 23, 22, -0.15, 0, Math.PI * 2);
  ctx.fillStyle = '#2e8e69';
  ctx.fill();
  ctx.strokeStyle = '#0f4637';
  ctx.lineWidth = 2.2;
  ctx.stroke();
  // 冠羽
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(79 + i * 6, 75);
    ctx.quadraticCurveTo(74 + i * 10, 50 - i * 3, 63 + i * 13, 38 - i * 2);
    ctx.strokeStyle = i === 1 ? '#c13438' : '#d5a84c';
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(63 + i * 13, 38 - i * 2, 4, 0, Math.PI * 2);
    ctx.fillStyle = '#c13438';
    ctx.fill();
  }
  // 鳥喙
  ctx.beginPath();
  ctx.moveTo(66, 91);
  ctx.lineTo(41, 99);
  ctx.lineTo(67, 104);
  ctx.closePath();
  ctx.fillStyle = '#d9a638';
  ctx.fill();
  ctx.strokeStyle = '#8c641e';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  // 眼睛
  ctx.beginPath();
  ctx.arc(77, 89, 6.5, 0, Math.PI * 2);
  ctx.fillStyle = '#fcf4df';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(75.5, 89, 3.1, 0, Math.PI * 2);
  ctx.fillStyle = '#122a28';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(74.3, 87.7, 1.1, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  // 雙足
  for (const dx of [-9, 11]) {
    ctx.beginPath();
    ctx.moveTo(96 + dx, 186);
    ctx.lineTo(94 + dx, 211);
    ctx.moveTo(94 + dx, 204);
    ctx.lineTo(83 + dx, 214);
    ctx.moveTo(94 + dx, 204);
    ctx.lineTo(104 + dx, 213);
    ctx.strokeStyle = '#a86e2a';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.stroke();
  }
  // 小星點
  for (const [x, y, s] of [
    [36, 155, 4],
    [153, 92, 3.5],
    [131, 56, 2.8],
  ]) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = 'rgba(190, 145, 64, 0.85)';
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const r = i % 2 ? s * 0.42 : s;
      const a = (Math.PI * i) / 4;
      ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

function drawTiao(ctx, rank) {
  if (rank === 0) {
    drawBird(ctx);
    return;
  }
  const layouts = {
    1: [[96, 82, 66, 95], [96, 178, 66, 95]],
    2: [[96, 66, 60, 80], [62, 181, 58, 82], [130, 181, 58, 82]],
    3: [[62, 76, 60, 86], [130, 76, 60, 86], [62, 182, 60, 86], [130, 182, 60, 86]],
    4: [[60, 77, 55, 84], [132, 77, 55, 84], [96, 130, 50, 70], [60, 183, 55, 84], [132, 183, 55, 84]],
    5: [[58, 66, 46, 64], [134, 66, 46, 64], [58, 129, 46, 64], [134, 129, 46, 64], [58, 192, 46, 64], [134, 192, 46, 64]],
    6: [[50, 62, 34, 50], [96, 62, 34, 50], [142, 62, 34, 50], [96, 132, 38, 56], [50, 198, 34, 50], [96, 198, 34, 50], [142, 198, 34, 50]],
    7: [[46, 62, 30, 46], [78, 62, 30, 46], [114, 62, 30, 46], [150, 62, 30, 46], [49, 181, 30, 46], [78, 181, 30, 46], [114, 181, 30, 46], [150, 181, 30, 46]],
    8: [[54, 64, 34, 50], [96, 64, 34, 50], [138, 64, 34, 50], [54, 128, 34, 50], [96, 128, 34, 50], [138, 128, 34, 50], [54, 194, 34, 50], [96, 194, 34, 50], [138, 194, 34, 50]],
  };
  const sticks = layouts[rank];
  sticks.forEach(([cx, cy, w, h], i) => {
    let palette = 'green';
    if (rank === 2 && i === 1) palette = 'red';
    if (rank === 4 && i === 2) palette = 'red';
    if (rank === 5 && i === 3) palette = 'red';
    if (rank === 6 && i === 3) palette = 'red';
    if (rank === 7 && (i === 2 || i === 5)) palette = 'blue';
    if (rank === 8 && i % 2 === 1) palette = 'red';
    drawBamboo(ctx, cx, cy, w, h, palette);
  });
  if (rank === 6) {
    // 七條中央的小紅印
    ctx.beginPath();
    ctx.arc(96, 128, 17, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(178, 39, 47, 0.1)';
    ctx.fill();
  }
}

// ------------------------------------------------------------------
// 風牌與三元牌
// ------------------------------------------------------------------
function drawSealRing(ctx, color, accent) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(96, 128, 86, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(96, 128, 77, 0, Math.PI * 2);
  ctx.stroke();
  // 四方小裝飾
  for (let i = 0; i < 4; i++) {
    const a = Math.PI / 4 + (i * Math.PI) / 2;
    ctx.save();
    ctx.translate(96 + Math.cos(a) * 86, 128 + Math.sin(a) * 86);
    ctx.rotate(a + Math.PI / 4);
    ctx.fillStyle = color;
    ctx.fillRect(-4, -4, 8, 8);
    ctx.restore();
  }
  ctx.restore();
}

function drawWind(ctx, char, accent) {
  drawSealRing(ctx, 'rgba(36, 61, 82, 0.72)', 'rgba(178, 138, 70, 0.75)');
  drawText(ctx, char, 96, 130, 122, INK, {
    gradient: ['#2d4a60', '#10212e'],
    shadowBlur: 3,
    shadowOffsetY: 3,
  });
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.arc(96, 220, 4, 0, Math.PI * 2);
  ctx.fill();
}

function drawZhong(ctx) {
  drawSealRing(ctx, 'rgba(168, 40, 46, 0.68)', 'rgba(180, 138, 70, 0.7)');
  drawText(ctx, '中', 96, 131, 132, RED, {
    gradient: ['#d33d3e', '#961b26'],
    shadowBlur: 4,
    shadowOffsetY: 3,
  });
  // 小印記
  ctx.fillStyle = RED;
  ctx.beginPath();
  ctx.arc(96, 219, 4.5, 0, Math.PI * 2);
  ctx.fill();
}

function drawFa(ctx) {
  drawSealRing(ctx, 'rgba(32, 111, 80, 0.68)', 'rgba(180, 138, 70, 0.7)');
  drawText(ctx, '發', 96, 131, 124, GREEN, {
    gradient: ['#2c996c', '#12553f'],
    shadowBlur: 4,
    shadowOffsetY: 3,
  });
  ctx.fillStyle = GREEN;
  ctx.beginPath();
  ctx.arc(96, 219, 4.5, 0, Math.PI * 2);
  ctx.fill();
}

function drawBai(ctx) {
  // 白板：雙層藍框，中心留白
  const drawFrame = (inset, width, color) => {
    roundedRect(ctx, inset, inset + 4, 192 - inset * 2, 248 - inset * 2, 16);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  };
  drawFrame(34, 11, BLUE);
  drawFrame(52, 2.4, 'rgba(34, 79, 127, 0.75)');
  // 四角花紋
  for (const [sx, sy] of [
    [1, 1],
    [-1, 1],
    [1, -1],
    [-1, -1],
  ]) {
    ctx.save();
    ctx.translate(96 + sx * 63, 128 + sy * 84);
    ctx.rotate((sx * sy * Math.PI) / 4);
    ctx.fillStyle = 'rgba(180, 138, 70, 0.8)';
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const r = i % 2 ? 3 : 8;
      const a = (Math.PI * i) / 4;
      ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  // 中央極淡的浮水印
  ctx.save();
  ctx.globalAlpha = 0.08;
  drawText(ctx, '白', 96, 128, 90, BLUE, { shadow: false });
  ctx.restore();
}

function renderFace(type) {
  const c = makeCanvas();
  const ctx = c.getContext('2d');
  drawIvoryBase(ctx, FACE_W, FACE_H);
  if (type < 9) drawWan(ctx, type);
  else if (type < 18) drawTong(ctx, type - 9);
  else if (type < 27) drawTiao(ctx, type - 18);
  else if (type < 31) drawWind(ctx, ['東', '南', '西', '北'][type - 27], ['#b2272f', '#224f7f', '#b48a42', '#1c7352'][type - 27]);
  else if (type === 31) drawZhong(ctx);
  else if (type === 32) drawFa(ctx);
  else drawBai(ctx);
  return c;
}

export function getFaceCanvas(type) {
  if (!faceCanvases.has(type)) faceCanvases.set(type, renderFace(type));
  return faceCanvases.get(type);
}

const dataUrlCache = new Map();
export function faceDataURL(type) {
  if (!dataUrlCache.has(type)) dataUrlCache.set(type, getFaceCanvas(type).toDataURL('image/png'));
  return dataUrlCache.get(type);
}

export function getBackCanvas() {
  if (backCanvas) return backCanvas;
  const w = FACE_W;
  const h = FACE_H;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, '#1d8b78');
  grad.addColorStop(0.5, '#0e6358');
  grad.addColorStop(1, '#083f3b');
  roundedRect(ctx, 3, 3, w - 6, h - 6, 25);
  ctx.fillStyle = grad;
  ctx.fill();
  roundedRect(ctx, 4, 4, w - 8, h - 8, 24);
  ctx.strokeStyle = 'rgba(7, 32, 30, 0.7)';
  ctx.lineWidth = 5;
  ctx.stroke();
  // 金色內框
  roundedRect(ctx, 14, 14, w - 28, h - 28, 18);
  ctx.strokeStyle = 'rgba(222, 183, 103, 0.9)';
  ctx.lineWidth = 3;
  ctx.stroke();
  roundedRect(ctx, 22, 22, w - 44, h - 44, 13);
  ctx.strokeStyle = 'rgba(222, 183, 103, 0.35)';
  ctx.lineWidth = 1.3;
  ctx.stroke();
  // 底紋：斜向玉紋
  ctx.save();
  roundedRect(ctx, 14, 14, w - 28, h - 28, 18);
  ctx.clip();
  ctx.strokeStyle = 'rgba(217, 194, 132, 0.085)';
  ctx.lineWidth = 1.2;
  for (let i = -h; i < w + h; i += 22) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + h, h);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(i, h);
    ctx.lineTo(i + h, 0);
    ctx.stroke();
  }
  ctx.restore();
  // 中央玉璧花紋
  ctx.save();
  ctx.translate(96, 128);
  ctx.strokeStyle = 'rgba(230, 192, 111, 0.86)';
  ctx.fillStyle = 'rgba(5, 42, 38, 0.4)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(0, 0, 55, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.arc(0, 0, 46, 0, Math.PI * 2);
  ctx.stroke();
  // 八瓣星芒
  for (let i = 0; i < 8; i++) {
    ctx.save();
    ctx.rotate((Math.PI * i) / 4);
    ctx.beginPath();
    ctx.moveTo(0, -47);
    ctx.lineTo(7, -30);
    ctx.lineTo(0, -22);
    ctx.lineTo(-7, -30);
    ctx.closePath();
    ctx.fillStyle = 'rgba(230, 192, 111, 0.18)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(230, 192, 111, 0.6)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.restore();
  }
  // 中心「雀」字
  ctx.font = `900 54px ${SERIF}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(0, 0, 0, 0.35)';
  ctx.shadowBlur = 4;
  ctx.shadowOffsetY = 2;
  const gold = ctx.createLinearGradient(0, -28, 0, 28);
  gold.addColorStop(0, '#f6dfab');
  gold.addColorStop(1, '#c19852');
  ctx.fillStyle = gold;
  ctx.fillText('雀', 0, 2);
  ctx.restore();
  // 四角如意雲紋
  for (const [sx, sy] of [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ]) {
    ctx.save();
    ctx.translate(96 + sx * 58, 128 + sy * 82);
    ctx.scale(sx, sy);
    ctx.strokeStyle = 'rgba(230, 192, 111, 0.62)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 8);
    ctx.bezierCurveTo(-4, -2, 6, -10, 14, -6);
    ctx.bezierCurveTo(19, -3, 17, 4, 11, 4);
    ctx.stroke();
    ctx.restore();
  }
  backCanvas = c;
  return c;
}

/** 測試／除錯用：一次取得所有牌的資料 URL。 */
export function allFaceDataURLs() {
  return Array.from({ length: 34 }, (_, t) => faceDataURL(t));
}
