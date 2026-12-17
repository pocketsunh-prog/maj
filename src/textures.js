/** 場景用的程序化貼圖（Canvas 2D）。全部原創，不依賴外部圖片。 */

const SERIF = '"Noto Serif TC", "Songti TC", "KaiTi", "DFKai-SB", "PMingLiU", serif';

function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function mulberry(seed) {
  let a = seed >>> 0;
  return () => {
    a += 0x6d2b79f5;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** 深翠天鵝絨絨布：細纖維、同色系暗紋與金線內框。 */
export function makeFeltCanvas() {
  const S = 1024;
  const c = canvas(S, S);
  const ctx = c.getContext('2d');
  const bg = ctx.createRadialGradient(S * 0.5, S * 0.46, 70, S * 0.5, S * 0.5, S * 0.72);
  bg.addColorStop(0, '#126350');
  bg.addColorStop(0.52, '#0d5144');
  bg.addColorStop(1, '#082e2c');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, S, S);

  // 絨布經緯：細密而低對比
  const rand = mulberry(8371);
  ctx.save();
  for (let i = 0; i < 2400; i++) {
    const x = rand() * S;
    const y = rand() * S;
    const len = 6 + rand() * 26;
    ctx.strokeStyle = i % 3 === 0 ? 'rgba(255, 255, 255, 0.025)' : 'rgba(0, 0, 0, 0.035)';
    ctx.lineWidth = 0.7 + rand() * 0.8;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (rand() - 0.5) * 6, y + len);
    ctx.stroke();
  }
  ctx.restore();

  // 中央巨大的同色系海棠花窗
  ctx.save();
  ctx.translate(S / 2, S / 2);
  ctx.strokeStyle = 'rgba(228, 196, 121, 0.08)';
  ctx.lineWidth = 3;
  for (const r of [170, 235, 355]) {
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  for (let i = 0; i < 12; i++) {
    ctx.save();
    ctx.rotate((Math.PI * 2 * i) / 12);
    ctx.beginPath();
    ctx.moveTo(0, -150);
    ctx.bezierCurveTo(80, -230, 105, -330, 0, -395);
    ctx.bezierCurveTo(-105, -330, -80, -230, 0, -150);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(0, -122, 30, 50, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();

  // 重複的菱形暗紋
  ctx.save();
  ctx.strokeStyle = 'rgba(239, 204, 132, 0.045)';
  ctx.lineWidth = 1.5;
  const step = 64;
  for (let i = -S; i < S * 2; i += step) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + S, S);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(i, S);
    ctx.lineTo(i + S, 0);
    ctx.stroke();
  }
  ctx.restore();

  // 金線邊框
  const inset = 42;
  roundRect(ctx, inset, inset, S - inset * 2, S - inset * 2, 28);
  ctx.strokeStyle = 'rgba(222, 184, 105, 0.46)';
  ctx.lineWidth = 4;
  ctx.stroke();
  roundRect(ctx, inset + 15, inset + 15, S - (inset + 15) * 2, S - (inset + 15) * 2, 19);
  ctx.strokeStyle = 'rgba(222, 184, 105, 0.24)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // 四角與四邊中點的古典花飾
  const ornament = (x, y, rot) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.strokeStyle = 'rgba(230, 196, 126, 0.46)';
    ctx.fillStyle = 'rgba(230, 196, 126, 0.45)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(16, -24, 44, -26, 58, -8);
    ctx.bezierCurveTo(40, -12, 24, -3, 20, 12);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(62, -6, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };
  const m = 70;
  ornament(m, m, 0);
  ornament(S - m, m, Math.PI / 2);
  ornament(S - m, S - m, Math.PI);
  ornament(m, S - m, -Math.PI / 2);
  for (const [x, y, r] of [
    [S / 2, m - 8, 0],
    [S / 2, S - m + 8, Math.PI],
    [m - 8, S / 2, -Math.PI / 2],
    [S - m + 8, S / 2, Math.PI / 2],
  ]) {
    ornament(x, y, r);
  }
  return c;
}

/** 歌廳風深酒紅地毯：放射狀漸層、金線回紋與星芒。 */
export function makeRugCanvas() {
  const S = 1024;
  const c = canvas(S, S);
  const ctx = c.getContext('2d');
  const bg = ctx.createRadialGradient(S / 2, S / 2, 40, S / 2, S / 2, S / 2);
  bg.addColorStop(0, '#50131c');
  bg.addColorStop(0.45, '#360c13');
  bg.addColorStop(0.82, '#22070b');
  bg.addColorStop(1, '#170508');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, S, S);

  // 放射狀金線
  ctx.save();
  ctx.translate(S / 2, S / 2);
  for (let i = 0; i < 64; i++) {
    ctx.save();
    ctx.rotate((Math.PI * 2 * i) / 64);
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(211, 167, 86, 0.12)' : 'rgba(0, 0, 0, 0.18)';
    ctx.lineWidth = i % 2 === 0 ? 2 : 5;
    ctx.beginPath();
    ctx.moveTo(0, 168);
    ctx.lineTo(0, 508);
    ctx.stroke();
    ctx.restore();
  }
  // 多層同心金環
  for (const [r, alpha, lw, dash] of [
    [168, 0.55, 5, null],
    [181, 0.32, 2, [3, 12]],
    [344, 0.38, 3, null],
    [354, 0.36, 1.5, [12, 10]],
    [474, 0.62, 6, null],
    [486, 0.38, 2, null],
    [498, 0.16, 10, [2, 9]],
  ]) {
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(218, 173, 91, ${alpha})`;
    ctx.lineWidth = lw;
    ctx.setLineDash(dash || []);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  // 星芒花窗
  for (let i = 0; i < 32; i++) {
    ctx.save();
    ctx.rotate((Math.PI * 2 * i) / 32);
    ctx.fillStyle = 'rgba(217, 168, 85, 0.16)';
    ctx.beginPath();
    ctx.moveTo(0, -195);
    ctx.lineTo(17, -278);
    ctx.lineTo(0, -330);
    ctx.lineTo(-17, -278);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  // 外圈回紋
  for (let i = 0; i < 48; i++) {
    ctx.save();
    ctx.rotate((Math.PI * 2 * i) / 48);
    ctx.translate(0, -414);
    ctx.strokeStyle = 'rgba(220, 175, 95, 0.38)';
    ctx.lineWidth = 3;
    ctx.strokeRect(-11, -11, 22, 22);
    ctx.strokeStyle = 'rgba(220, 175, 95, 0.2)';
    ctx.strokeRect(-5, -5, 10, 10);
    ctx.restore();
  }
  ctx.restore();
  // 細小磨砂質感
  const rand = mulberry(921);
  for (let i = 0; i < 2800; i++) {
    ctx.fillStyle = i % 2 ? 'rgba(255, 222, 170, 0.025)' : 'rgba(0, 0, 0, 0.04)';
    ctx.fillRect(rand() * S, rand() * S, 1.5, 1.5);
  }
  return c;
}

/** 桌面中央的羅盤徽章。 */
export function makeMedallionCanvas() {
  const S = 640;
  const c = canvas(S, S);
  const ctx = c.getContext('2d');
  const cx = S / 2;
  const grad = ctx.createRadialGradient(cx, cx, 30, cx, cx, 310);
  grad.addColorStop(0, '#123c35');
  grad.addColorStop(0.65, '#0a2725');
  grad.addColorStop(1, '#061817');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, S, S);

  ctx.save();
  ctx.translate(cx, cx);
  // 放射星芒
  for (let i = 0; i < 24; i++) {
    ctx.save();
    ctx.rotate((Math.PI * 2 * i) / 24);
    ctx.fillStyle = i % 2 === 0 ? 'rgba(216, 177, 103, 0.17)' : 'rgba(216, 177, 103, 0.08)';
    ctx.beginPath();
    ctx.moveTo(0, -88);
    ctx.lineTo(24, -255);
    ctx.lineTo(0, -305);
    ctx.lineTo(-24, -255);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  // 金環
  for (const [r, a, w] of [
    [304, 0.85, 7],
    [288, 0.5, 2.5],
    [233, 0.38, 2],
    [86, 0.8, 4],
    [76, 0.38, 1.5],
  ]) {
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(222, 184, 107, ${a})`;
    ctx.lineWidth = w;
    ctx.stroke();
  }
  // 四風：上下左右（預設東方朝上，3D 指針另行旋轉）
  const winds = [
    ['東', 0, -257, '#e1bf7c', 64],
    ['南', 257, 0, '#e1bf7c', 62],
    ['西', 0, 257, '#e1bf7c', 62],
    ['北', -257, 0, '#e1bf7c', 62],
  ];
  for (const [ch, x, y, color, size] of winds) {
    ctx.save();
    ctx.font = `900 ${size}px ${SERIF}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = color;
    ctx.shadowColor = 'rgba(0,0,0,0.5)';
    ctx.shadowBlur = 4;
    ctx.fillText(ch, x, y + 3);
    ctx.restore();
  }
  // 中心梅花 / 海棠
  for (let i = 0; i < 5; i++) {
    ctx.save();
    ctx.rotate((Math.PI * 2 * i) / 5);
    ctx.beginPath();
    ctx.ellipse(0, -32, 18, 34, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(211, 170, 92, 0.8)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 226, 167, 0.55)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();
  }
  ctx.beginPath();
  ctx.arc(0, 0, 11, 0, Math.PI * 2);
  ctx.fillStyle = '#0b2724';
  ctx.fill();
  ctx.strokeStyle = '#e3bd77';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.restore();
  return c;
}

/** 柔光圓片（燈籠光暈、粒子）。 */
export function makeGlowCanvas(inner = 'rgba(255,236,190,1)', outer = 'rgba(255,163,80,0)') {
  const S = 256;
  const c = canvas(S, S);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  g.addColorStop(0, inner);
  g.addColorStop(0.22, inner.replace(/[\d.]+\)$/, '0.75)'));
  g.addColorStop(0.52, outer.replace(/[\d.]+\)$/, '0.22)'));
  g.addColorStop(1, outer);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);
  return c;
}

/** 選牌時腳下的金色柔光。 */
export function makeHaloCanvas() {
  const W = 256;
  const H = 322;
  const c = canvas(W, H);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(W / 2, H / 2, 12, W / 2, H / 2, H * 0.55);
  g.addColorStop(0, 'rgba(255, 220, 130, 0.65)');
  g.addColorStop(0.5, 'rgba(255, 194, 87, 0.3)');
  g.addColorStop(0.82, 'rgba(255, 178, 68, 0.1)');
  g.addColorStop(1, 'rgba(255, 178, 68, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  roundRect(ctx, 20, 20, W - 40, H - 40, 28);
  ctx.strokeStyle = 'rgba(255, 221, 145, 0.8)';
  ctx.lineWidth = 4;
  ctx.stroke();
  return c;
}

/** 深色胡桃木的細緻木紋。 */
export function makeWoodCanvas() {
  const W = 1024;
  const H = 256;
  const c = canvas(W, H);
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#4a1e15');
  g.addColorStop(0.5, '#35130e');
  g.addColorStop(1, '#230b08');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  const rand = mulberry(441);
  for (let i = 0; i < 170; i++) {
    const y = rand() * H;
    ctx.strokeStyle = i % 3 === 0 ? 'rgba(255, 184, 112, 0.06)' : 'rgba(0, 0, 0, 0.12)';
    ctx.lineWidth = 0.8 + rand() * 2.4;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= W; x += 64) {
      ctx.quadraticCurveTo(x + 32, y + (rand() - 0.5) * 18, x + 64, y + (rand() - 0.5) * 10);
    }
    ctx.stroke();
  }
  return c;
}

/** 復古 DJ 唱片般的背景光環（CSS 用資料 URL 由 main 產生）。 */
export function makeGarlandCanvas() {
  const S = 512;
  const c = canvas(S, S);
  const ctx = c.getContext('2d');
  ctx.translate(S / 2, S / 2);
  ctx.strokeStyle = 'rgba(218, 174, 96, 0.7)';
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(0, 0, 242 - i * 14, 0, Math.PI * 2);
    ctx.lineWidth = i === 0 ? 3 : 1;
    ctx.stroke();
  }
  for (let i = 0; i < 36; i++) {
    ctx.save();
    ctx.rotate((Math.PI * 2 * i) / 36);
    ctx.beginPath();
    ctx.moveTo(0, -184);
    ctx.lineTo(0, i % 3 === 0 ? -236 : -211);
    ctx.strokeStyle = 'rgba(218, 174, 96, 0.45)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  }
  return c;
}
