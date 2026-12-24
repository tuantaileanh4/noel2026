{
const C = Object.assign({
  password: '2412', hint: '', photos: [], lockPhoto: 0,
  envelopeWord: 'Merry', letterTitle: 'Merry Christmas', letterBody: '', signature: ''
}, window.NOEL || {});

const $ = s => document.querySelector(s);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const rnd = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const ease = t => 1 - (1 - t) ** 3;
const easeIO = t => t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
function seeded(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

/* ================= Ảnh (tự vẽ ảnh mẫu nếu thiếu file) ================= */
const PALS = [['#2b5876', '#4e4376'], ['#ff9a8b', '#ff6a88'], ['#134e5e', '#71b280'], ['#614385', '#516395'], ['#c94b4b', '#4b134f'], ['#355c7d', '#c06c84'], ['#1f4037', '#99f2c8'], ['#e96443', '#904e95'], ['#1d4350', '#a43931']];
function placeholder(i) {
  const c = document.createElement('canvas'); c.width = c.height = 600;
  const x = c.getContext('2d'), R = seeded(i * 97 + 13), p = PALS[i % PALS.length];
  const gr = x.createLinearGradient(0, 0, 600, 600); gr.addColorStop(0, p[0]); gr.addColorStop(1, p[1]);
  x.fillStyle = gr; x.fillRect(0, 0, 600, 600);
  for (let k = 0; k < 26; k++) { x.globalAlpha = .06 + R() * .18; x.fillStyle = '#fff'; x.beginPath(); x.arc(R() * 600, R() * 600, 8 + R() * 46, 0, 7); x.fill(); }
  x.globalAlpha = 1; x.save(); x.translate(300, 268);
  const kind = i % 5;
  if (kind === 0) { // trái tim
    x.fillStyle = '#ff5d7a'; x.beginPath(); x.moveTo(0, 90); x.bezierCurveTo(-150, -10, -90, -130, 0, -50); x.bezierCurveTo(90, -130, 150, -10, 0, 90); x.fill();
    x.fillStyle = 'rgba(255,255,255,.35)'; x.beginPath(); x.ellipse(-52, -38, 22, 12, -.6, 0, 7); x.fill();
  } else if (kind === 1) { // người tuyết
    x.fillStyle = '#fff'; x.beginPath(); x.arc(0, 50, 78, 0, 7); x.fill(); x.beginPath(); x.arc(0, -56, 54, 0, 7); x.fill();
    x.fillStyle = '#c8202c'; x.fillRect(-58, -12, 116, 18); x.fillRect(22, -6, 20, 56);
    x.fillStyle = '#222'; x.beginPath(); x.arc(-18, -66, 6, 0, 7); x.arc(18, -66, 6, 0, 7); x.fill();
    x.fillRect(-46, -112, 92, 10); x.fillRect(-30, -160, 60, 52);
    x.fillStyle = '#ff8c2a'; x.beginPath(); x.moveTo(0, -54); x.lineTo(40, -46); x.lineTo(0, -42); x.fill();
  } else if (kind === 2) { // hộp quà
    x.fillStyle = '#c8202c'; x.fillRect(-100, -40, 200, 140); x.fillStyle = '#e0303f'; x.fillRect(-112, -76, 224, 44);
    x.fillStyle = '#ffd36b'; x.fillRect(-14, -76, 28, 176);
    x.beginPath(); x.ellipse(-34, -96, 36, 20, .4, 0, 7); x.ellipse(34, -96, 36, 20, -.4, 0, 7); x.fill();
  } else if (kind === 3) { // cây thông
    x.fillStyle = '#2f8a4a';
    [[-120, 60, 120], [-96, -10, 96], [-70, -80, 70]].forEach(([a, y, b]) => { x.beginPath(); x.moveTo(a, y + 50); x.lineTo(0, y - 70); x.lineTo(b, y + 50); x.fill(); });
    x.fillStyle = '#8a5a2b'; x.fillRect(-18, 110, 36, 40);
    x.fillStyle = '#ffd36b'; star(x, 0, -152, 26, 11, 5);
    ['#ff5d7a', '#ffd36b', '#8fd3ff'].forEach((col, k) => { x.fillStyle = col; x.beginPath(); x.arc(-50 + k * 50, 40 - k * 40 + (k === 1 ? 70 : 0), 10, 0, 7); x.fill(); });
  } else { // trăng + sao
    x.fillStyle = '#ffe9a8'; x.beginPath(); x.arc(0, 0, 100, 0, 7); x.fill();
    x.fillStyle = p[0]; x.beginPath(); x.arc(46, -30, 92, 0, 7); x.fill();
    x.fillStyle = '#fff'; [[110, -110, 16], [140, 40, 10], [-130, -120, 12]].forEach(([a, b, r]) => star(x, a, b, r, r * .42, 5));
  }
  x.restore();
  x.fillStyle = '#fff'; x.textAlign = 'center'; x.shadowColor = 'rgba(0,0,0,.35)'; x.shadowBlur = 10;
  x.font = '700 66px "Dancing Script", cursive'; x.fillText('Ảnh ' + (i + 1), 300, 510);
  x.shadowBlur = 0; x.globalAlpha = .75; x.font = '600 22px Quicksand, sans-serif'; x.fillText('thay bằng images/anh' + (i + 1) + '.jpg', 300, 552);
  return c.toDataURL('image/jpeg', .86);
}
function star(x, cx, cy, ro, ri, n) {
  x.beginPath();
  for (let k = 0; k < n * 2; k++) { const r = k % 2 ? ri : ro, a = k * Math.PI / n - Math.PI / 2; x.lineTo(cx + r * Math.cos(a), cy + r * Math.sin(a)); }
  x.closePath(); x.fill();
}
function loadPhoto(src, i) {
  return new Promise(res => {
    if (!src) return res(placeholder(i));
    const im = new Image();
    im.onload = () => res(src);
    im.onerror = () => res(placeholder(i));
    im.src = src;
  });
}
let photos = [];
const fontsReady = Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), new Promise(r => setTimeout(r, 1800))]);
const photosReady = fontsReady.then(() => Promise.all((C.photos.length ? C.photos : Array(9).fill('')).map(loadPhoto))).then(p => (photos = p));

/* ================= Canvas: sao, cây thông hạt, tuyết ================= */
const fx = $('#fx'), g = fx.getContext('2d');
const skc = $('#skyc'), gk = skc.getContext('2d');
const sn = $('#snow'), gs = sn.getContext('2d');
let W = 0, H = 0, DPR = 1, groundTop = 0;
const T = { cx: 0, top: 0, base: 0, h: 0, R: 0 };

function sprite(col, core = '#fff') {
  const c = document.createElement('canvas'); c.width = c.height = 32;
  const x = c.getContext('2d'), gr = x.createRadialGradient(16, 16, 0, 16, 16, 16);
  gr.addColorStop(0, core); gr.addColorStop(.18, col); gr.addColorStop(.45, col + '55'); gr.addColorStop(1, col + '00');
  x.fillStyle = gr; x.fillRect(0, 0, 32, 32); return c;
}
const SP = {
  teal: ['#3fd0b8', '#5fe3c9', '#2fb39e', '#7ff0dc', '#9ffff0', '#48c7d8'].map(c => sprite(c, '#eafffb')),
  white: sprite('#e9fffb'), gold: sprite('#ffd36b', '#fffbe8'), pink: sprite('#ff8fb1', '#fff0f5'), blue: sprite('#8fd3ff'), red: sprite('#ff4d5e', '#ffe0e3'), green: sprite('#7ee08a', '#effff0')
};

const small = innerWidth < 700;
const parts = [];
(function makeTree() {
  const NB = small ? 2300 : 3800, NG = small ? 340 : 560;
  for (let i = 0; i < NB; i++) {
    const t = Math.random() ** .85;
    parts.push({ k: 0, t, a: rnd(Math.PI * 2), rr: .5 + .5 * Math.sqrt(Math.random()), s: rnd(.8, 2.1), sp: SP.teal[i % 6], ph: rnd(7), tw: rnd(1, 4), dl: rnd(.65) });
  }
  for (let j = 0; j < 2; j++) for (let i = 0; i < NG; i++) {
    const t = .04 + i / NG * .96;
    parts.push({ k: 1, t, a: t * 6.2 * Math.PI * 2 + j * Math.PI, rr: 1.04 + rnd(-.03, .03), s: rnd(.9, 1.6), sp: SP.white, ph: rnd(7), tw: rnd(2, 5), dl: rnd(.65) });
  }
  for (let i = 0; i < 72; i++) {
    parts.push({ k: 2, t: rnd(.12, .98), a: rnd(Math.PI * 2), rr: rnd(.85, 1), s: rnd(2.6, 4.4), sp: [SP.gold, SP.pink, SP.blue, SP.red, SP.green][i % 5], ph: rnd(7), tw: rnd(1.5, 3), dl: rnd(.65) });
  }
})();
const stars = Array.from({ length: small ? 110 : 190 }, () => ({ x: rnd(), y: rnd(), r: rnd(.4, 1.5), ph: rnd(7), tw: rnd(.6, 2.2) }));
const flakes = Array.from({ length: small ? 70 : 130 }, () => ({ x: rnd(), y: rnd(), r: rnd(.6, 2.8), v: rnd(.25, 1.1), ph: rnd(7), sw: rnd(.2, .9) }));

function layout() {
  DPR = Math.min(devicePixelRatio || 1, 2);
  W = innerWidth; H = innerHeight;
  for (const c of [fx, sn, skc]) { c.width = Math.round(W * DPR); c.height = Math.round(H * DPR); }
  const gr = $('#ground').getBoundingClientRect();
  groundTop = gr.top + gr.height * .2;
  renderTerrain();
  T.base = groundTop + 10;
  T.h = Math.min(H * .62, groundTop - 78);
  T.top = T.base - T.h;
  T.R = Math.min(T.h * .37, W * .42);
  T.cx = W / 2;
  const hit = $('#treeHit');
  Object.assign(hit.style, { left: T.cx - T.R + 'px', top: T.top - 40 + 'px', width: T.R * 2 + 'px', height: T.h + 40 + 'px' });
  regions();
  if (scene === 'gallery') orbitDims();
  if (scene === 'lock') drawLights();
}
addEventListener('resize', layout);

let scene = 'lock', treeStart = 0, burstAt = 0, last = performance.now();

function startTree(now) {
  scene = 'tree'; treeStart = now;
  $('#tree').classList.add('on'); $('#bfly').classList.add('on'); $('#music').classList.add('show');
  setTimeout(() => scene === 'tree' && $('#treeTip').classList.add('on'), reduce ? 300 : 3000);
}

function burst() {
  if (scene !== 'tree') return;
  const now = performance.now(), cy = T.top + T.h * .55, maxD = Math.hypot(W, H) * .62;
  for (const p of parts) {
    const q = treePos(p, now, 1);
    p.x = q.x; p.y = q.y;
    let dx = q.x - T.cx + rnd(-30, 30), dy = q.y - cy + rnd(-30, 30); const d = Math.hypot(dx, dy) || 1; dx /= d; dy /= d;
    const a = Math.atan2(dy, dx) + rnd(-.9, .9), sp = (.12 + .88 * Math.random() ** .7) * maxD * .045;
    p.vx = Math.cos(a) * sp; p.vy = Math.sin(a) * sp;
    p.dx = rnd(-.12, .12); p.dy = rnd(.02, .16);
    p.al = rnd(.22, .9); p.s *= .85;
  }
  scene = 'burst'; burstAt = now;
  $('#treeTip').classList.remove('on'); $('#tree').classList.remove('on');
  setTimeout(showGallery, 520);
}

function treePos(p, now, done) {
  const rot = now * .00035;
  let e = done ? 1 : clamp(((now - treeStart) / 1000 - p.dl) / 2.3, 0, 1);
  if (reduce) e = 1;
  const rise = ease(clamp(e / .55, 0, 1)), spread = easeIO(clamp((e - .35) / .65, 0, 1));
  const ty = T.top + p.t * T.h;
  const y = T.base + (ty - T.base) * rise;
  const r = T.R * p.t * p.rr * spread + (1 - spread) * 5;
  const ang = p.a + rot;
  return { x: T.cx + r * Math.cos(ang), y, z: Math.sin(ang), e };
}

/* ---------- Ngôi sao trên đỉnh: sao 5 cánh vàng, có hào quang ---------- */
function starPath(R1, R2) {
  g.beginPath();
  for (let i = 0; i < 10; i++) { const r = i % 2 ? R2 : R1, a = i * Math.PI / 5 - Math.PI / 2; g.lineTo(r * Math.cos(a), r * Math.sin(a)); }
  g.closePath();
}
function flare(len, al) {
  const w = len * .07;
  g.fillStyle = `rgba(255,248,222,${al})`;
  for (const rot of [0, Math.PI / 2]) {
    g.save(); g.rotate(rot); g.beginPath(); g.moveTo(-len, 0); g.lineTo(0, -w); g.lineTo(len, 0); g.lineTo(0, w); g.closePath(); g.fill(); g.restore();
  }
}
function drawTopper(now, k) {
  if (k <= .01) return;
  const x = T.cx, y = T.top - 4, s = clamp(T.h / 19, 14, 30) * k * (1 + Math.sin(now * .0025) * .05);
  g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = Math.min(1, k);
  const gr = g.createRadialGradient(x, y, 0, x, y, s * 3.4);
  gr.addColorStop(0, 'rgba(255,226,150,.38)'); gr.addColorStop(.35, 'rgba(255,190,80,.13)'); gr.addColorStop(1, 'rgba(255,196,90,0)');
  g.fillStyle = gr; g.beginPath(); g.arc(x, y, s * 3.4, 0, 7); g.fill();
  g.translate(x, y); g.rotate(now * .00035);
  flare(s * (1.3 + .25 * Math.sin(now * .004)), .32);
  g.rotate(Math.PI / 4); flare(s * (.85 + .2 * Math.sin(now * .005 + 1)), .18);
  g.restore();
  g.save(); g.globalAlpha = Math.min(1, k); g.translate(x, y); g.rotate(Math.sin(now * .0012) * .1);
  starPath(s, s * .46);
  const sg = g.createRadialGradient(-s * .15, -s * .3, 0, 0, 0, s);
  sg.addColorStop(0, '#fff6d0'); sg.addColorStop(.38, '#ffd45e'); sg.addColorStop(1, '#d9861f');
  g.shadowColor = 'rgba(255,190,70,.85)'; g.shadowBlur = s * .55; g.fillStyle = sg; g.fill();
  g.shadowBlur = 0; g.lineJoin = 'round'; g.lineWidth = Math.max(1, s * .05); g.strokeStyle = 'rgba(255,244,205,.9)'; g.stroke();
  g.globalAlpha *= .45; g.strokeStyle = '#a8661a'; g.lineWidth = Math.max(.8, s * .04);
  for (let i = 0; i < 5; i++) { const a = i * 2 * Math.PI / 5 - Math.PI / 2; g.beginPath(); g.moveTo(0, 0); g.lineTo(s * .9 * Math.cos(a), s * .9 * Math.sin(a)); g.stroke(); }
  g.restore();
}

/* ---------- Dải ruy băng sáng quấn quanh cây ---------- */
function drawRibbon(now, prog) {
  if (prog <= 0) return;
  const rot = now * .00035, N = small ? 180 : 260, from = 1 - prog;
  g.lineCap = 'round';
  for (let j = 0; j < 2; j++) {
    let px = 0, py = 0, ok = false;
    for (let i = 0; i <= N; i++) {
      const t = .03 + i / N * .97;
      const a = t * 6.2 * Math.PI * 2 + j * Math.PI + rot, r = T.R * t * 1.07;
      const x = T.cx + r * Math.cos(a), y = T.top + t * T.h, d = (Math.sin(a) + 1) / 2;
      if (ok && t >= from) {
        g.globalAlpha = .06 + .8 * d * d; g.lineWidth = .7 + 1.8 * d;
        g.strokeStyle = j ? '#fff0c8' : '#e6fffa';
        g.beginPath(); g.moveTo(px, py); g.lineTo(x, y); g.stroke();
      }
      px = x; py = y; ok = true;
    }
  }
}

/* ---------- Vòng sáng phép thuật dưới gốc cây ---------- */
const ringDots = Array.from({ length: 30 }, (_, i) => ({ a: i / 30 * Math.PI * 2, f: rnd(.85, 1.02), sp: SP.teal[i % 6] }));
function drawRing(now, k) {
  if (k <= 0) return;
  const cx = T.cx, cy = T.base + 6, rx = T.R * 1.3, ry = rx * .2;
  g.save(); g.globalCompositeOperation = 'source-over'; g.globalAlpha = k;
  g.save(); g.translate(cx, cy); g.scale(1, ry / rx);
  const gr = g.createRadialGradient(0, 0, 0, 0, 0, rx);
  gr.addColorStop(0, 'rgba(160,120,255,.55)'); gr.addColorStop(.55, 'rgba(90,190,255,.2)'); gr.addColorStop(1, 'rgba(90,190,255,0)');
  g.fillStyle = gr; g.beginPath(); g.arc(0, 0, rx, 0, 7); g.fill(); g.restore();
  const beam = g.createLinearGradient(0, cy, 0, cy - T.h * .55);
  beam.addColorStop(0, 'rgba(170,140,255,.16)'); beam.addColorStop(1, 'rgba(170,140,255,0)');
  g.fillStyle = beam; g.beginPath(); g.moveTo(cx - rx * .7, cy); g.lineTo(cx - rx * .25, cy - T.h * .55); g.lineTo(cx + rx * .25, cy - T.h * .55); g.lineTo(cx + rx * .7, cy); g.closePath(); g.fill();
  g.lineWidth = 1.6;
  g.strokeStyle = 'rgba(140,110,240,.75)'; g.setLineDash([]); g.beginPath(); g.ellipse(cx, cy, rx * .55, ry * .55, 0, 0, 7); g.stroke();
  g.strokeStyle = 'rgba(80,170,230,.7)'; g.setLineDash([16, 10]); g.lineDashOffset = -now * .02; g.beginPath(); g.ellipse(cx, cy, rx * .8, ry * .8, 0, 0, 7); g.stroke();
  g.strokeStyle = 'rgba(150,120,250,.5)'; g.lineWidth = 1.1; g.setLineDash([4, 9]); g.lineDashOffset = now * .015; g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, 7); g.stroke();
  g.setLineDash([]);
  for (const p of ringDots) {
    const a = p.a + now * .0007, d = (Math.sin(a) + 1) / 2, sz = 2 + 3 * d;
    g.globalAlpha = k * (.35 + .65 * d);
    g.drawImage(p.sp, cx + Math.cos(a) * rx * .9 * p.f - sz * 2, cy + Math.sin(a) * ry * .9 * p.f - sz * 2, sz * 4, sz * 4);
  }
  g.restore();
}

/* ---------- Đom đóm bay lên, sao băng, tim bay ---------- */
const embers = Array.from({ length: small ? 30 : 50 }, () => ({ x: rnd(-1, 1), y: rnd(), v: rnd(.0012, .0035), s: rnd(1, 2.4), ph: rnd(7), sp: [SP.gold, SP.white, SP.pink, SP.teal[2]][Math.floor(rnd(4))] }));
function drawEmbers(now, dt, k) {
  for (const e of embers) {
    e.y += e.v * dt; if (e.y > 1) { e.y = 0; e.x = rnd(-1, 1); }
    const x = T.cx + e.x * T.R * (1.1 - e.y * .5) + Math.sin(now * .0015 + e.ph) * 12, y = T.base - e.y * T.h * 1.1;
    g.globalAlpha = k * Math.sin(e.y * Math.PI) * .9;
    g.drawImage(e.sp, x - e.s * 2, y - e.s * 2, e.s * 4, e.s * 4);
  }
}
const shoots = []; let nextShoot = 0;
function drawShoots(now, dt) {
  if (now > nextShoot) {
    nextShoot = now + rnd(2600, 6500);
    const sp = rnd(9, 14);
    shoots.push({ x: rnd(W * .35, W * 1.05), y: rnd(0, groundTop * .3), vx: -sp, vy: sp * rnd(.35, .55), life: 0 });
  }
  for (let i = shoots.length - 1; i >= 0; i--) {
    const s = shoots[i]; s.life += dt; s.x += s.vx * dt; s.y += s.vy * dt;
    if (s.life > 55) { shoots.splice(i, 1); continue; }
    const k = Math.sin(s.life / 55 * Math.PI), tx = s.x - s.vx * 9, ty = s.y - s.vy * 9;
    const gr = gk.createLinearGradient(s.x, s.y, tx, ty);
    gr.addColorStop(0, `rgba(255,255,255,${.9 * k})`); gr.addColorStop(1, 'rgba(255,255,255,0)');
    gk.globalAlpha = 1; gk.strokeStyle = gr; gk.lineWidth = 2; gk.lineCap = 'round';
    gk.beginPath(); gk.moveTo(s.x, s.y); gk.lineTo(tx, ty); gk.stroke();
    gk.globalAlpha = k; gk.drawImage(SP.white, s.x - 6, s.y - 6, 12, 12);
  }
}
function heart(c, x, y, s) {
  c.beginPath(); c.moveTo(x, y + s * .35);
  c.bezierCurveTo(x - s * 1.1, y - s * .35, x - s * .55, y - s * 1.05, x, y - s * .45);
  c.bezierCurveTo(x + s * .55, y - s * 1.05, x + s * 1.1, y - s * .35, x, y + s * .35);
  c.fill();
}
const lovers = Array.from({ length: small ? 10 : 16 }, () => ({ x: rnd(), y: rnd(), v: rnd(.0006, .0014), s: rnd(5, 11), ph: rnd(7), c: ['#ff7aa2', '#ff9ec0', '#ffb3c7', '#ff5d7a'][Math.floor(rnd(4))] }));
function drawLovers(now, dt, k) {
  g.save(); g.globalCompositeOperation = 'source-over';
  for (const h of lovers) {
    h.y -= h.v * dt; if (h.y < -.05) { h.y = 1.02; h.x = rnd(); }
    g.globalAlpha = k * (.25 + .3 * Math.sin(now * .002 + h.ph) ** 2);
    g.fillStyle = h.c; g.shadowColor = h.c; g.shadowBlur = 10;
    heart(g, h.x * W + Math.sin(now * .001 + h.ph) * 18, h.y * groundTop, h.s);
  }
  g.restore();
}

/* ---------- Pháo sáng khi chạm màn hình + tim bay khi mở thư ---------- */
const sparks = [];
function sparkBurst(x, y, n = 16, hearts = false) {
  for (let i = 0; i < n; i++) {
    const a = rnd(Math.PI * 2), sp = rnd(1.5, hearts ? 6 : 4.5);
    sparks.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - (hearts ? 3 : 1), life: 1, s: hearts ? rnd(5, 10) : rnd(1.4, 3),
      h: hearts, c: hearts ? ['#ff5d7a', '#ff8fb1', '#ffd36b', '#ffffff'][i % 4] : null, sp: [SP.gold, SP.white, SP.pink, SP.teal[3]][i % 4] });
  }
}
addEventListener('pointerdown', e => { if (!reduce && e.isPrimary) sparkBurst(e.clientX, e.clientY, 14); }, true);
function drawSparks(dt) {
  for (let i = sparks.length - 1; i >= 0; i--) {
    const p = sparks[i];
    p.vy += .09 * dt; p.vx *= .985; p.x += p.vx * dt; p.y += p.vy * dt; p.life -= (p.h ? .012 : .024) * dt;
    if (p.life <= 0) { sparks.splice(i, 1); continue; }
    gs.globalAlpha = Math.min(1, p.life * 1.4);
    if (p.h) { gs.globalCompositeOperation = 'source-over'; gs.fillStyle = p.c; heart(gs, p.x, p.y, p.s * (.6 + .4 * p.life)); }
    else { gs.globalCompositeOperation = 'lighter'; gs.drawImage(p.sp, p.x - p.s * 2, p.y - p.s * 2, p.s * 4, p.s * 4); }
  }
  gs.globalCompositeOperation = 'source-over';
}

function frame(now) {
  const dt = Math.min(3, (now - last) / 16.67); last = now;
  g.setTransform(DPR, 0, 0, DPR, 0, 0); g.clearRect(0, 0, W, H);

  // bầu trời (canvas riêng, nằm sau dãy núi): sao, quầng trăng, sao băng
  gk.setTransform(DPR, 0, 0, DPR, 0, 0); gk.clearRect(0, 0, W, H);
  gk.globalCompositeOperation = 'lighter';
  for (const s of stars) {
    gk.globalAlpha = .25 + .55 * (.5 + .5 * Math.sin(now * .001 * s.tw + s.ph));
    gk.drawImage(SP.white, s.x * W - s.r * 2, s.y * groundTop - s.r * 2, s.r * 4, s.r * 4);
  }
  if (MOON.r) {
    gk.globalAlpha = 1;
    const hx = MOON.x - MOON.r * .08, hy = MOON.y, hr = MOON.r * 4.6, hg = gk.createRadialGradient(hx, hy, MOON.r * .6, hx, hy, hr);
    hg.addColorStop(0, 'rgba(255,244,222,.3)'); hg.addColorStop(.35, 'rgba(210,222,255,.09)'); hg.addColorStop(1, 'rgba(200,215,255,0)');
    gk.fillStyle = hg; gk.fillRect(hx - hr, hy - hr, hr * 2, hr * 2);
  }
  if (!reduce) drawShoots(now, dt);
  gk.globalAlpha = 1; gk.globalCompositeOperation = 'source-over';
  g.globalCompositeOperation = 'lighter';

  if (scene === 'tree') {
    const secs = (now - treeStart) / 1000;
    drawRing(now, clamp((secs - 1.2) / 1.2, 0, 1));
    g.globalCompositeOperation = 'lighter';
    for (const p of parts) {
      const q = treePos(p, now, 0);
      const depth = (q.z + 1) / 2, tw = .65 + .35 * Math.sin(now * .001 * p.tw * 2 + p.ph);
      g.globalAlpha = Math.min(1, (p.k === 0 ? .32 + .68 * depth : .45 + .55 * depth) * tw);
      const s = p.s * (.7 + .6 * depth) * (p.k === 2 ? 1 + .35 * Math.sin(now * .004 + p.ph) : 1);
      const m = p.k === 2 ? 3 : 2;
      g.drawImage(p.sp, q.x - s * m, q.y - s * m, s * m * 2, s * m * 2);
    }
    drawRibbon(now, reduce ? 1 : clamp((secs - 2) / 1.8, 0, 1));
    drawEmbers(now, dt, clamp((secs - 2.5) / 1.5, 0, 1));
    g.globalAlpha = 1;
    drawTopper(now, reduce ? 1 : ease(clamp((secs - 1.6) / 1, 0, 1)));
  } else if (scene === 'burst' || scene === 'gallery') {
    const fr = .955 ** dt, since = now - burstAt;
    for (const p of parts) {
      p.vx *= fr; p.vy *= fr;
      p.x += (p.vx + p.dx) * dt; p.y += (p.vy + p.dy) * dt;
      if (since > 1500) { if (p.x < -10) p.x += W + 20; if (p.x > W + 10) p.x -= W + 20; if (p.y > H + 10) p.y -= H + 20; if (p.y < -10) p.y += H + 20; }
      g.globalAlpha = p.al * (.55 + .45 * Math.sin(now * .001 * p.tw * 1.6 + p.ph));
      const s = p.s;
      g.drawImage(p.sp, p.x - s * 2, p.y - s * 2, s * 4, s * 4);
    }
    drawLovers(now, dt, clamp((since - 800) / 1500, 0, 1));
    g.globalCompositeOperation = 'lighter';
    if (since < 900) { // chớp sáng lúc cây tan
      const k = 1 - since / 900;
      g.globalAlpha = k * .8;
      const cy = T.top + T.h * .5, gr = g.createRadialGradient(T.cx, cy, 0, T.cx, cy, T.h * (.5 + since / 600));
      gr.addColorStop(0, 'rgba(230,255,250,.9)'); gr.addColorStop(1, 'rgba(95,227,201,0)');
      g.fillStyle = gr; g.fillRect(0, 0, W, H);
      g.globalAlpha = 1; drawTopper(now, k * (1 + since / 450));
    }
  }
  g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';

  // tuyết rơi + pháo sáng
  gs.setTransform(DPR, 0, 0, DPR, 0, 0); gs.clearRect(0, 0, W, H);
  gs.fillStyle = '#fff';
  for (const f of flakes) {
    f.y += f.v * dt / H * 1.3; if (f.y > 1.02) { f.y = -.02; f.x = rnd(); }
    const x = f.x * W + Math.sin(now * .001 * f.sw + f.ph) * 14;
    gs.globalAlpha = .45 + f.r / 6;
    gs.beginPath(); gs.arc(x, f.y * H, f.r, 0, 7); gs.fill();
  }
  drawSparks(dt);
  gs.globalAlpha = 1;

  moveButterflies(now, dt);
  if (scene === 'gallery') moveOrbit(now, dt);
  requestAnimationFrame(frame);
}

/* ================= Bươm bướm ================= */
const BCOL = ['#efeaff', '#ffd76a', '#cbb8ff', '#ffc2a8', '#e6f7ff', '#ffe7a3', '#d9c9ff', '#bfefff'];
const WING = `<path d="M2 -2 C10 -30 40 -38 45 -18 C48 -4 30 3 3 2Z"/><path d="M3 3 C22 6 37 15 31 30 C25 40 9 31 3 8Z"/><path d="M5 -3 C14 -18 30 -24 38 -17" fill="none" opacity=".7"/><path d="M6 6 C16 10 24 16 26 24" fill="none" opacity=".7"/>`;
const bfs = [];
let REG = { x0: 0, x1: 1, y0: 0, y1: 1 };
function regions() {
  REG = scene === 'tree' || scene === 'lock'
    ? { x0: T.cx - T.R * 1.35, x1: T.cx + T.R * 1.35, y0: T.top, y1: T.base - T.h * .12 }
    : { x0: W * .04, x1: W * .96, y0: H * .06, y1: groundTop - 30 };
}
(function makeButterflies() {
  const n = small ? 6 : 8, box = $('#bfly');
  for (let i = 0; i < n; i++) {
    const el = document.createElement('div'); el.className = 'bf';
    const s = small ? rnd(26, 40) : rnd(32, 54);
    el.style.cssText = `--s:${s}px;--c:${BCOL[i % BCOL.length]};--fd:${rnd(.18, .32).toFixed(2)}s`;
    el.innerHTML = `<svg viewBox="-50 -42 100 84"><g fill="currentColor" fill-opacity=".14" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"><g class="wing">${WING}</g><g class="wing"><g transform="scale(-1 1)">${WING}</g></g></g><ellipse cx="0" cy="2" rx="2.6" ry="13" fill="currentColor"/><path d="M-1 -10 C-4 -20 -8 -26 -12 -28 M1 -10 C4 -20 8 -26 12 -28" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>`;
    box.append(el);
    bfs.push({ el, s, x: rnd(innerWidth), y: rnd(innerHeight * .6), vx: 0, vy: 0, tx: 0, ty: 0, sp: rnd(.8, 1.6), ph: rnd(7), tilt: 0 });
  }
})();
function moveButterflies(now, dt) {
  for (const b of bfs) {
    let dx = b.tx - b.x, dy = b.ty - b.y, d = Math.hypot(dx, dy);
    if (d < 24 || !b.tx) { b.tx = rnd(REG.x0, REG.x1); b.ty = rnd(REG.y0, REG.y1); continue; }
    const k = reduce ? .4 : 1;
    b.vx += (dx / d * b.sp * k - b.vx) * .03 * dt;
    b.vy += (dy / d * b.sp * k - b.vy) * .03 * dt + Math.sin(now * .004 + b.ph) * .045 * dt;
    b.x += b.vx * dt; b.y += b.vy * dt;
    b.tilt += (clamp(b.vx * 14, -28, 28) - b.tilt) * .08;
    b.el.style.transform = `translate(${(b.x - b.s / 2).toFixed(1)}px,${(b.y - b.s * .4).toFixed(1)}px) rotate(${b.tilt.toFixed(1)}deg)`;
  }
}

/* ================= Nhiễu (noise) dùng để vẽ trăng và núi ================= */
const HASH = new Uint8Array(512);
{ const R = seeded(2024), p = [...Array(256).keys()]; for (let i = 255; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; } for (let i = 0; i < 512; i++) HASH[i] = p[i & 255]; }
function vnoise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const h = (i, j) => HASH[(HASH[(xi + i) & 255] + yi + j) & 255] / 255;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = h(0, 0), b = h(1, 0), c = h(0, 1), d = h(1, 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
function fbm(x, y, o = 5) { let s = 0, a = .5, f = 1, n = 0; for (let i = 0; i < o; i++) { s += a * vnoise(x * f, y * f); n += a; a *= .5; f *= 2.03; } return s / n; }
function ridged(x, y, o = 6) { let s = 0, a = .5, f = 1, n = 0; for (let i = 0; i < o; i++) { const v = 1 - Math.abs(vnoise(x * f, y * f) * 2 - 1); s += a * v * v; n += a; a *= .5; f *= 2.1; } return s / n; }
const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

const MOON = { x: 0, y: 0, r: 0 };

/* ================= Dãy núi tuyết thật (vẽ từng điểm ảnh, ánh trăng từ bên trái) ================= */
let terrW = 0, terrH = 0;
function renderTerrain() {
  const c = $('#terrain'), rc = c.getBoundingClientRect();
  const w = Math.max(2, Math.round(Math.min(rc.width, 1700))), h = Math.max(2, Math.round(rc.height * w / Math.max(1, rc.width)));
  if (Math.abs(w - terrW) < 30 && Math.abs(h - terrH) < 20) return; terrW = w; terrH = h;
  c.width = w; c.height = h;
  const x = c.getContext('2d'), img = x.createImageData(w, h), d = img.data, sc = Math.max(1, 900 / w);
  const L = [ // xa -> gần
    { base: .9, amp: .84, f: 1 / 330, seed: 11, haze: .4, hz: [62, 88, 134], pw: 1.6 },
    { base: .97, amp: .5, f: 1 / 230, seed: 37, haze: .2, hz: [48, 70, 112], pw: 1.4 },
    { base: 1.0, amp: .16, f: 1 / 320, seed: 71, haze: .05, hz: [44, 62, 98], pw: 1 }
  ];
  const ridge = [], slope = [];
  L.forEach((l, j) => {
    const a = new Float32Array(w), env = new Float32Array(w), rv = new Float32Array(w), re = new Float32Array(w);
    let lo = 1, hi = 0;
    for (let i = 0; i < w; i++) {
      const X = i * sc, E = fbm(X * l.f * .45, l.seed, 3);
      rv[i] = j === 2 ? fbm(X * l.f, l.seed, 4) : .45 * E + .55 * ridged(X * l.f, l.seed + 3, 4); re[i] = E;
      lo = Math.min(lo, rv[i]); hi = Math.max(hi, rv[i]);
    }
    for (let i = 0; i < w; i++) { // chuẩn hoá để đỉnh cao nhất vừa chạm mép trên, không bị cắt bằng
      const vn = (rv[i] - lo) / (hi - lo + 1e-6), en = clamp((re[i] - lo) / (hi - lo + 1e-6), 0, 1);
      a[i] = h * (l.base - l.amp * vn ** l.pw); env[i] = h * (l.base - l.amp * en ** l.pw);
    }
    const sl = new Float32Array(w);
    for (let i = 0; i < w; i++) sl[i] = (env[Math.min(w - 1, i + 6)] - env[Math.max(0, i - 6)]) / 12;
    ridge.push(a); slope.push(sl);
  });
  const e = .015;
  for (let py = 0; py < h; py++) for (let px = 0; px < w; px++) {
    const i = (py * w + px) * 4;
    let li = -1; for (let j = 2; j >= 0; j--) if (py > ridge[j][px]) { li = j; break; }
    if (li < 0) { d[i + 3] = 0; continue; }
    const l = L[li], dd = py - ridge[li][px], dt = clamp(dd / (l.amp * h), 0, 1), X = px * sc, Y = py * sc;
    const n = fbm(X * .04, Y * .04 + l.seed, 3), grain = .9 + .2 * vnoise(X * .8, Y * .8);
    let r, g2, b2;
    if (li < 2) {
      // sườn núi: khe rãnh chạy dọc theo dốc (kéo dãn theo chiều dọc), sống núi đón ánh trăng
      const u = (X - dd * slope[li][px] * 1.5) * l.f * 3.2, v = Y * l.f * 1.7 + l.seed;
      const F = ridged(u, v, 5), gx = (ridged(u + e, v, 5) - F) / e;
      const shade = clamp(.48 + gx * .2 - slope[li][px] * 1.6 + (n - .5) * .2, 0, 1);
      const snow = sstep(.48, .6, F * .75 + (1 - dt) * .6 - .28 + (n - .5) * .3);
      r = (16 + 28 * shade) * grain; g2 = (25 + 36 * shade) * grain; b2 = (46 + 48 * shade) * grain;
      r += (82 + 140 * shade - r) * snow; g2 += (100 + 132 * shade - g2) * snow; b2 += (144 + 104 * shade - b2) * snow;
    } else {
      // đồi tuyết phía trước, mịn
      const shade = clamp(.5 - slope[2][px] * 2.2 + (n - .5) * .18, 0, 1);
      r = 70 + 86 * shade; g2 = 86 + 88 * shade; b2 = 126 + 84 * shade;
    }
    const dk = 1 - dt * .3; r *= dk; g2 *= dk; b2 *= dk;
    if (dd < 1.5) { const rim = (1 - dd / 1.5) * 34; r += rim; g2 += rim; b2 += rim; }
    const m = sstep(.55, 1, py / h), hz = Math.min(.88, l.haze + m * .42);
    const H0 = l.hz[0] + (140 - l.hz[0]) * m, H1 = l.hz[1] + (160 - l.hz[1]) * m, H2 = l.hz[2] + (198 - l.hz[2]) * m;
    d[i] = r + (H0 - r) * hz; d[i + 1] = g2 + (H1 - g2) * hz; d[i + 2] = b2 + (H2 - b2) * hz;
    d[i + 3] = li === 0 ? 255 * clamp(dd, 0, 1) : 255;
  }
  x.putImageData(img, 0, 0);
  // rừng thông phủ tuyết trên đồi phía trước
  const R = seeded(5), base = ridge[2];
  for (let px = 0; px < w; px += 3 + R() * 7) {
    const dens = fbm(px * sc * .012, 3.3, 3);
    if (dens < .42) continue;
    const ix = Math.min(w - 1, Math.round(px)), ht = (6 + R() * 16) * (.6 + dens) / sc, by = base[ix] + 2 + R() * 3, wd = ht * .42;
    x.fillStyle = `rgb(${12 + R() * 8},${22 + R() * 10},${42 + R() * 12})`;
    for (let k = 0; k < 3; k++) {
      const yb = by - k * ht * .26, yt = yb - ht * (.55 - k * .08), ww = wd * (1 - k * .24);
      x.beginPath(); x.moveTo(px - ww, yb); x.lineTo(px, yt); x.lineTo(px + ww, yb); x.closePath(); x.fill();
    }
    x.fillStyle = 'rgba(190,206,236,.4)';
    for (let k = 0; k < 3; k++) {
      const yb = by - k * ht * .26, yt = yb - ht * (.55 - k * .08), ww = wd * (1 - k * .24);
      x.beginPath(); x.moveTo(px - ww, yb); x.lineTo(px, yt); x.lineTo(px - ww * .35, yb - 1); x.closePath(); x.fill();
    }
  }
}

/* ================= Màn nhập mật khẩu ================= */
const FLAKE = '<svg viewBox="0 0 24 24"><g stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"><path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7"/><path d="M9 4l3 2.5L15 4M9 20l3-2.5 3 2.5M4 10.5l3.6-.4L6.4 6.8M20 13.5l-3.6.4 1.2 3.3M4 13.5l3.6.4-1.2 3.3M20 10.5l-3.6-.4 1.2-3.3"/></g></svg>';
const PL = String(C.password).length;
$('#dots').innerHTML = Array(PL).fill(FLAKE).join('');
$('#keys').innerHTML = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button data-k="${n}">${n}</button>`).join('') +
  '<button class="zero" data-k="0">0</button><button class="del" data-k="x" aria-label="Xoá"><svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M10 6h13a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H10l-7-8z"/><path d="M13.5 10.5l7 7M20.5 10.5l-7 7"/></svg></button>';
$('#lockSub').textContent = C.lockSubtitle || ''; $('#lockSub').hidden = !C.lockSubtitle;
$('#lockCap').textContent = C.lockCaption || '';
function drawLights() {
  const w = Math.round($('#card').clientWidth) || 600, sw = w < 440 ? 2 : 3, per = w < 440 ? 5 : 6, seg = w / sw;
  const cols = ['#ff5d6c', '#ffd36b', '#7ee08a', '#7fc8ff', '#ff9be0'];
  let wire = 'M0 2', bulbs = '', k = 0;
  for (let s = 0; s < sw; s++) {
    wire += ` Q${(s + .5) * seg} 34 ${(s + 1) * seg} 2`;
    for (let i = 0; i < per; i++) {
      const u = (i + .5) / per, x = s * seg + u * seg, y = 2 + 64 * u * (1 - u), col = cols[k++ % cols.length];
      bulbs += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${((u - .5) * -40).toFixed(0)})"><rect x="-2.2" y="0" width="4.4" height="4" rx="1" fill="#3b4a3c"/><ellipse class="bulb" cy="9.5" rx="3.8" ry="5.6" fill="${col}" filter="url(#glow)" style="--t:${rnd(.9, 1.8).toFixed(2)}s;--dl:${rnd(-2, 0).toFixed(2)}s"/></g>`;
    }
  }
  $('#lights').innerHTML = `<svg viewBox="0 0 ${w} 44"><defs><filter id="glow" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="2.6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><path d="${wire}" fill="none" stroke="#24331f" stroke-width="1.4"/>${bulbs}</svg>`;
}
$('#hint').textContent = C.hint;
let code = '', locked = false;
function paintDots(cls) {
  const d = $('#dots'); d.className = 'dots' + (cls ? ' ' + cls : '');
  [...d.children].forEach((s, i) => s.classList.toggle('f', i < code.length));
}
function press(k) {
  if (locked || scene !== 'lock') return;
  const btn = $(`#keys [data-k="${k}"]`);
  if (btn) { btn.classList.add('press'); setTimeout(() => btn.classList.remove('press'), 120); }
  if (k === 'x') { code = code.slice(0, -1); return paintDots(); }
  if (code.length >= PL) return;
  code += k; paintDots();
  if (code.length < PL) return;
  locked = true;
  if (code === String(C.password)) {
    paintDots('ok');
    if (!Music.on && !Music.userOff) Music.start();
    setTimeout(() => {
      $('#card').classList.add('out');
      setTimeout(() => { $('#lock').classList.remove('on'); startTree(performance.now()); regions(); }, 650);
    }, 380);
  } else {
    paintDots('err'); const card = $('#card');
    card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake');
    setTimeout(() => { code = ''; paintDots(); locked = false; }, 600);
  }
}
$('#keys').addEventListener('click', e => { const b = e.target.closest('button'); if (b) press(b.dataset.k); });

/* ================= Bức tường ảnh ================= */
/* Ảnh bay vòng quanh phong thư theo kiểu 3D: gần thì to, xa thì nhỏ và tối. Vuốt/kéo để xoay. */
const orb = { list: [], rot: 0, vel: 0, t0: 0, cx: 0, cy: 0, Rx: 0, Ry: 0, f: 1, bw: 80, drag: null, moved: false };
function orbitDims() {
  const gr = $('#gallery').getBoundingClientRect(), gw = gr.width || W, gh = gr.height || H * .8;
  const portrait = gh > gw * 1.1;
  orb.cx = gw / 2; orb.cy = gh * (portrait ? .53 : .47);
  orb.Rx = portrait ? gw * .36 : Math.min(gw * .38, gh * .62);
  orb.Ry = gh * (portrait ? .34 : .34);
  orb.f = orb.Rx * (portrait ? 3.4 : 2.6);
  orb.bw = portrait ? clamp(gw * .19, 62, 112) : clamp(Math.min(gw, gh) * .17, 72, 150);
}
function showGallery() {
  scene = 'gallery'; regions(); orbitDims();
  const box = $('#pols'), n = Math.max(6, Math.min(14, photos.length));
  box.innerHTML = Array.from({ length: n }, (_, i) =>
    `<button class="pol" data-i="${i}" data-r="${rnd(-9, 9).toFixed(1)}" aria-label="Xem ảnh ${i + 1}" style="--d:${rnd(2.4, 4).toFixed(2)}s;--f:${rnd(3, 5).toFixed(2)}s;--dl:${(.05 + i * .06).toFixed(2)}s"><span class="fl"><span class="sw"><span class="in"><span class="peg"></span><span class="frame"><img src="${photos[i % photos.length]}" alt=""></span></span></span></span></button>`).join('');
  orb.list = [...box.children].map((el, i) => {
    const y = (1 - 2 * (i + .5) / n) * .9;
    return { el, th: i * 2.39996, y, rr: .7 + .3 * Math.sqrt(1 - y * y), r: +el.dataset.r };
  });
  orb.t0 = performance.now();
  $('#envWord').textContent = C.envelopeWord;
  $('#gallery').classList.add('on');
  setTimeout(() => !opened && $('#galTip').classList.add('on'), 2200);
  snap();
}
function moveOrbit(now, dt) {
  if (!orb.list.length) return;
  if (!orb.drag) { orb.vel *= .94 ** dt; orb.rot += ((reduce ? .0006 : .0042) + orb.vel) * dt; }
  const grow = ease(clamp((now - orb.t0) / 1600, 0, 1)), tilt = .16 + Math.sin(now * .00025) * .06;
  for (const p of orb.list) {
    const a = p.th + orb.rot, x = Math.cos(a) * p.rr * orb.Rx * grow, z = Math.sin(a) * p.rr * orb.Rx * grow;
    const y = p.y * orb.Ry * grow - z * tilt, k = orb.f / (orb.f - z);
    p.el.style.width = orb.bw + 'px';
    p.el.style.transform = `translate(${(orb.cx + x * k).toFixed(1)}px,${(orb.cy + y * k).toFixed(1)}px) translate(-50%,-50%) scale(${k.toFixed(3)}) rotate(${p.r}deg)`;
    p.el.style.zIndex = 1000 + Math.round(z);

  }
}
{ // kéo / vuốt để xoay
  const gal = $('#gallery');
  gal.addEventListener('pointerdown', e => { if (scene !== 'gallery' || opened || zoomed) return; orb.drag = { x: e.clientX, last: e.clientX, t: performance.now() }; orb.moved = false; });
  addEventListener('pointermove', e => {
    const d = orb.drag; if (!d) return;
    const dx = e.clientX - d.last, now = performance.now();
    if (Math.abs(e.clientX - d.x) > 6) orb.moved = true;
    orb.rot += dx / (orb.Rx * 1.4); orb.vel = clamp(dx / (orb.Rx * 1.4) / Math.max(1, (now - d.t) / 16.67), -.08, .08);
    d.last = e.clientX; d.t = now;
  });
  addEventListener('pointerup', () => { orb.drag = null; });
  addEventListener('pointercancel', () => { orb.drag = null; });
  gal.addEventListener('click', e => { if (orb.moved) { e.stopPropagation(); e.preventDefault(); orb.moved = false; } }, true);
}
$('#pols').addEventListener('click', e => { const p = e.target.closest('.pol'); if (p) zoomIn(p); });

let zoomed = null;
const fromRect = (r, left, top, tw, rot) => `translate(${r.left + r.width * .05 - left}px,${r.top - top}px) rotate(${rot}deg) scale(${r.width / tw * .9})`;
function zoomIn(pol) {
  if (zoomed) return;
  const inn = pol.querySelector('.in'), r = inn.getBoundingClientRect(), rot = +pol.dataset.r || 0;
  const tw = Math.min(W * .8, (H - 60) / 1.32, 460), left = (W - tw) / 2, top = (H - tw * 1.24) / 2 + tw * .1;
  const big = document.createElement('div'); big.className = 'big';
  big.innerHTML = inn.innerHTML;
  Object.assign(big.style, { left: left + 'px', top: top + 'px', width: tw + 'px' });
  const z = $('#zoom'); z.append(big); z.classList.add('on');
  const from = fromRect(r, left, top, tw, rot);
  big.animate([{ transform: from }, { transform: 'rotate(-1.5deg)' }], { duration: reduce ? 1 : 650, easing: 'cubic-bezier(.2,.9,.25,1.05)', fill: 'forwards' });
  pol.style.visibility = 'hidden';
  zoomed = { pol, big, left, top, tw, rot };
}
function zoomOut() {
  if (!zoomed) return;
  const { pol, big, left, top, tw, rot } = zoomed; zoomed = 'closing';
  const from = fromRect(pol.querySelector('.in').getBoundingClientRect(), left, top, tw, rot);
  $('#zoom').classList.remove('on');
  big.animate([{ transform: 'rotate(-1.5deg)' }, { transform: from }], { duration: reduce ? 1 : 480, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'forwards' })
    .onfinish = () => { pol.style.visibility = ''; big.remove(); zoomed = null; };
}
$('#zoom').addEventListener('click', zoomOut);

/* ================= Lá thư ================= */
function pineSVG(seed) {
  const R = seeded(seed), G = ['#2e6b3a', '#3d8b4b', '#285c33', '#4c9a58', '#336f3f'];
  let s = '';
  const branch = (x0, y0, x1, y1, x2, y2, len, n) => {
    s += `<path d="M${x0} ${y0} Q${x1} ${y1} ${x2} ${y2}" stroke="#5a3a1c" stroke-width="2.4" fill="none"/>`;
    for (let i = 0; i <= n; i++) {
      const t = i / n, u = 1 - t;
      const x = u * u * x0 + 2 * u * t * x1 + t * t * x2, y = u * u * y0 + 2 * u * t * y1 + t * t * y2;
      const tx = 2 * u * (x1 - x0) + 2 * t * (x2 - x1), ty = 2 * u * (y1 - y0) + 2 * t * (y2 - y1), a = Math.atan2(ty, tx);
      const L = len * (1 - t * .45) * (.8 + R() * .4);
      for (const sd of [-1, 1]) for (const off of [.85, 1.15]) {
        const b = a + sd * off;
        s += `<path d="M${x.toFixed(1)} ${y.toFixed(1)} l${(Math.cos(b) * L).toFixed(1)} ${(Math.sin(b) * L).toFixed(1)}" stroke="${G[Math.floor(R() * G.length)]}" stroke-width="2.1" stroke-linecap="round"/>`;
      }
    }
  };
  branch(4, 24, 90, -2, 210, 62, 22, 34);
  branch(70, 18, 110, 40, 120, 96, 16, 16);
  branch(130, 30, 170, 20, 196, 8, 13, 12);
  s += '<path d="M60 40 C66 30 78 30 84 22 C84 30 92 32 96 30 C92 38 96 44 100 46 C88 48 72 48 60 40Z" fill="#2f8a4a"/><path d="M60 40 C70 52 72 62 66 74 C74 70 78 74 80 78 C82 70 88 68 92 68 C84 60 76 48 60 40Z" fill="#37995a"/>';
  s += '<circle cx="62" cy="42" r="6.5" fill="#c8202c"/><circle cx="72" cy="46" r="6" fill="#d6283a"/><circle cx="64" cy="53" r="5.5" fill="#b81c28"/><circle cx="60" cy="40" r="2" fill="#fff" opacity=".6"/><circle cx="70" cy="44" r="1.8" fill="#fff" opacity=".6"/>';
  return `<svg viewBox="0 0 220 110" aria-hidden="true">${s}</svg>`;
}
$('#pineTop').innerHTML = pineSVG(7);
$('#pineBot').innerHTML = pineSVG(21);
function stampSVG(text) {
  let holes = '';
  for (let x = 4; x <= 66; x += 7.75) holes += `<circle cx="${x}" cy="0" r="2.6"/><circle cx="${x}" cy="86" r="2.6"/>`;
  for (let y = 4; y <= 82; y += 7.8) holes += `<circle cx="0" cy="${y}" r="2.6"/><circle cx="70" cy="${y}" r="2.6"/>`;
  const esc = t => t.replace(/[&<>"]/g, c => '&#' + c.charCodeAt(0) + ';');
  let inner;
  if (text) { // chữ trên tem: xuống dòng bằng \n, không có thì tự chia đôi
    let lines = text.includes('\n') ? text.split('\n') : (() => { const w = text.trim().split(/\s+/), h = Math.ceil(w.length / 2); return w.length > 1 ? [w.slice(0, h).join(' '), w.slice(h).join(' ')] : w; })();
    lines = lines.slice(0, 3);
    const fs = Math.min(lines.length > 2 ? 11 : 13.5, 52 / (Math.max(...lines.map(l => l.length)) * .5)), lh = fs * 1.12, y0 = 41 - (lines.length - 1) * lh / 2 + fs * .32;
    inner = `<rect x="7" y="7" width="56" height="62" fill="#fbe6e2" stroke="#d99a92" stroke-width="1"/>
      <path d="M35 19.5c-1.6-2.6-5.6-2.1-5.6 1 0 2.2 2.6 3.9 5.6 6 3-2.1 5.6-3.8 5.6-6 0-3.1-4-3.6-5.6-1z" fill="#d6283a" transform="translate(0 -6)"/>
      ${lines.map((l, i) => `<text x="35" y="${(y0 + i * lh).toFixed(1)}" text-anchor="middle" font-family="'Dancing Script',cursive" font-weight="700" font-size="${fs.toFixed(1)}" fill="#9e1f2a">${esc(l)}</text>`).join('')}
      <path d="M17 59.5h36" stroke="#d99a92" stroke-width=".8" stroke-dasharray="2 2"/>`;
  } else {
    inner = `<rect x="7" y="7" width="56" height="62" fill="#fbe6e2" stroke="#d99a92" stroke-width="1"/>
       <path d="M35 14 L49 36 H42 L53 54 H17 L28 36 H21Z" fill="#2f8a4a"/><rect x="32" y="54" width="6" height="7" fill="#8a5a2b"/>
       <circle cx="35" cy="13" r="3" fill="#e2a64a"/><circle cx="29" cy="42" r="2" fill="#d6283a"/><circle cx="41" cy="46" r="2" fill="#e2a64a"/><circle cx="36" cy="30" r="1.8" fill="#d6283a"/>`;
  }
  return `<svg viewBox="0 0 70 86" aria-hidden="true"><defs><mask id="stm"><rect width="70" height="86" fill="#fff"/><g fill="#000">${holes}</g></mask></defs>
  <rect width="70" height="86" fill="#fffaf0" mask="url(#stm)"/>${inner}
  <text x="35" y="78.5" text-anchor="middle" font-family="Quicksand,sans-serif" font-weight="700" font-size="7.5" fill="#c0262e">NOEL</text></svg>`;
}
$('#stamp').innerHTML = stampSVG(C.stampText);
$('#postmark').innerHTML = `<svg viewBox="0 0 124 54" aria-hidden="true"><g fill="none" stroke="#6e5a48" stroke-width="1.6">
  <circle cx="96" cy="27" r="21"/><circle cx="96" cy="27" r="15"/>
  <path d="M0 15 q7.5 -5 15 0 t15 0 t15 0 t15 0 t15 0"/><path d="M0 27 q7.5 -5 15 0 t15 0 t15 0 t15 0 t15 0"/><path d="M0 39 q7.5 -5 15 0 t15 0 t15 0 t15 0 t15 0"/></g>
  <text x="96" y="30" text-anchor="middle" font-family="Quicksand,sans-serif" font-weight="700" font-size="8" fill="#6e5a48">24.12</text></svg>`;
$('#lt').textContent = C.letterTitle;
$('#sig').textContent = C.signature;

let opened = false, busy = false, typer = 0;
const lw = $('#letterWrap'), letter = $('#letter'), env = $('#env');
C.letterBody = String(C.letterBody || '').replace(/ (\S{1,6})$/, '\u00a0$1'); // chữ cuối không bị rớt dòng một mình
// màn hình máy tính lớn: phóng to cả lá thư cho cân với màn hình (điện thoại giữ nguyên)
let LS = 1;
function letterScale() {
  LS = innerWidth > 700 ? Math.min(1.6, Math.max(1, Math.min(innerWidth / 1020, innerHeight / 640))) : 1;
  letter.style.setProperty('--ls', LS.toFixed(3));
}
letterScale(); addEventListener('resize', letterScale);
function typeLetter() {
  const txt = C.letterBody, typed = $('#typed'), rest = $('#rest'), lb = $('#lb'), lt = $('#lt'), sig = $('#sig');
  clearTimeout(typer); lb.classList.remove('done'); sig.classList.remove('on'); lt.classList.remove('on');
  typed.textContent = ''; rest.textContent = txt;
  let i = 0;
  const step = () => {
    i++; typed.textContent = txt.slice(0, i); rest.textContent = txt.slice(i);
    if (i >= txt.length) { lb.classList.add('done'); sig.classList.add('on'); return; }
    const ch = txt[i - 1];
    typer = setTimeout(step, /[.,!?]/.test(ch) ? 260 : 26 + Math.random() * 28);
  };
  if (reduce) { i = txt.length - 1; step(); lt.classList.add('on'); return; }
  setTimeout(() => lt.classList.add('on'), 250);
  typer = setTimeout(step, 900);
}
function finishTyping() {
  if (!$('#lb').classList.contains('done')) { clearTimeout(typer); $('#typed').textContent = C.letterBody; $('#rest').textContent = ''; $('#lb').classList.add('done'); $('#sig').classList.add('on'); }
}
function centerDelta() { // chia LS vì thuộc tính scale của lá thư nhân cả phần dịch chuyển
  const er = env.getBoundingClientRect(), lr = letter.getBoundingClientRect();
  return [(er.left + er.width / 2 - (lr.left + lr.width / 2)) / LS, (er.top + er.height / 2 - (lr.top + lr.height / 2)) / LS];
}
function openLetter() {
  if (busy || opened) return; busy = true; opened = true;
  $('#galTip').classList.remove('on');
  env.classList.add('open');
  { const r = env.getBoundingClientRect(); if (!reduce) sparkBurst(r.left + r.width / 2, r.top + r.height * .3, 26, true); }
  setTimeout(() => {
    lw.classList.add('on'); lw.setAttribute('aria-hidden', 'false');
    const [dx, dy] = centerDelta();
    letter.animate([{ transform: `translate(${dx}px,${dy}px) scale(.18) rotate(-8deg)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: reduce ? 1 : 850, easing: 'cubic-bezier(.2,.9,.25,1)' });
    env.classList.add('away');
    typeLetter(); busy = false;
    $('#close').focus({ preventScroll: true });
  }, reduce ? 50 : 750);
}
function closeLetter() {
  if (busy || !opened) return; busy = true;
  clearTimeout(typer); lw.classList.add('closing'); // đang đóng: không chặn bấm vào ảnh/phong thư nữa
  env.classList.remove('away');
  const [dx, dy] = centerDelta();
  letter.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${dx}px,${dy}px) scale(.18) rotate(-8deg)`, opacity: 0 }], { duration: reduce ? 1 : 600, easing: 'cubic-bezier(.5,0,.3,1)' })
    .onfinish = () => {
      lw.classList.remove('on', 'closing'); lw.setAttribute('aria-hidden', 'true');
      setTimeout(() => { env.classList.remove('open'); opened = false; busy = false; env.focus({ preventScroll: true }); }, 200);
    };
}
env.addEventListener('click', openLetter);
$('#close').addEventListener('click', e => { e.stopPropagation(); closeLetter(); });
lw.addEventListener('click', e => { if (e.target === lw) closeLetter(); else finishTyping(); });

/* ================= Nhạc (Jingle Bells, tự tổng hợp bằng Web Audio) ================= */
const Synth = (() => { // nhạc dự phòng tự tổng hợp (khi thiếu file nhạc)
  const F = { C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392, A4: 440 };
  const MEL = ('E4 1,E4 1,E4 2,E4 1,E4 1,E4 2,E4 1,G4 1,C4 1.5,D4 .5,E4 4,' +
    'F4 1,F4 1,F4 1.5,F4 .5,F4 1,E4 1,E4 1,E4 .5,E4 .5,E4 1,D4 1,D4 1,E4 1,D4 2,G4 2,' +
    'E4 1,E4 1,E4 2,E4 1,E4 1,E4 2,E4 1,G4 1,C4 1.5,D4 .5,E4 4,' +
    'F4 1,F4 1,F4 1.5,F4 .5,F4 1,E4 1,E4 1,E4 .5,E4 .5,G4 1,G4 1,F4 1,D4 1,C4 4').split(',').map(s => s.trim().split(' '));
  const CH = { C: [130.81, 196, [261.63, 329.63, 392]], F: [174.61, 261.63, [349.23, 440, 523.25]], D: [146.83, 220, [293.66, 369.99, 440]], G: [98, 146.83, [293.66, 392, 493.88]] };
  const BARS = 'C C C C F C D G C C C C F C G C'.split(' ');
  const LOOP = 68, SPB = 60 / 138;
  const ev = [];
  let b = 0;
  for (const [n, d] of MEL) { ev.push({ at: b, f: F[n] * 2, ty: 'bell', d: +d }); b += +d; }
  BARS.forEach((c, i) => {
    const [r, f5, tri] = CH[c], at = i * 4;
    ev.push({ at, f: r, ty: 'bass' }, { at: at + 2, f: f5, ty: 'bass' });
    ev.push({ at: at + 1, tri, ty: 'pluck' }, { at: at + 3, tri, ty: 'pluck' });
    for (let k = 0; k < 8; k++) ev.push({ at: at + k / 2, ty: 'sleigh', v: k % 2 ? .5 : 1 });
  });
  ev.sort((a, b2) => a.at - b2.at);
  let ctx, master, bus, noise, timer = 0, on = false, idx = 0, t0 = 0;
  function init() {
    const AC = window.AudioContext || window.webkitAudioContext; ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
    bus = ctx.createGain(); bus.connect(master);
    const dl = ctx.createDelay(); dl.delayTime.value = .27; const fb = ctx.createGain(); fb.gain.value = .3; const wet = ctx.createGain(); wet.gain.value = .25;
    bus.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(wet); wet.connect(master);
    noise = ctx.createBuffer(1, ctx.sampleRate * .2, ctx.sampleRate);
    const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    t0 = ctx.currentTime + .15;
  }
  function tone(f, t, type, v, dec, out = bus) {
    const o = ctx.createOscillator(), gn = ctx.createGain();
    o.type = type; o.frequency.value = f;
    gn.gain.setValueAtTime(0, t); gn.gain.linearRampToValueAtTime(v, t + .006); gn.gain.exponentialRampToValueAtTime(.0001, t + dec);
    o.connect(gn); gn.connect(out); o.start(t); o.stop(t + dec + .05);
  }
  function play(e, t) {
    if (e.ty === 'bell') { [[1, .22, 1.5], [2.01, .07, .8], [3, .035, .45], [4.16, .025, .3]].forEach(([m, v, d]) => tone(e.f * m, t, 'sine', v, Math.max(d, e.d * SPB * .9))); }
    else if (e.ty === 'bass') tone(e.f, t, 'triangle', .16, .55);
    else if (e.ty === 'pluck') e.tri.forEach(f => tone(f, t, 'sine', .035, .45));
    else {
      const s = ctx.createBufferSource(), bp = ctx.createBiquadFilter(), gn = ctx.createGain();
      s.buffer = noise; bp.type = 'bandpass'; bp.frequency.value = 7800; bp.Q.value = .9;
      gn.gain.setValueAtTime(.05 * e.v, t); gn.gain.exponentialRampToValueAtTime(.0001, t + .09);
      s.connect(bp); bp.connect(gn); gn.connect(bus); s.start(t); s.stop(t + .12);
    }
  }
  function tick() {
    const now = ctx.currentTime;
    if (t0 + ev[idx].at * SPB < now - .1) { // bị tạm dừng lâu: căn lại nhịp
      t0 = now + .1 - ev[idx].at * SPB;
    }
    while (t0 + ev[idx].at * SPB < now + .3) {
      play(ev[idx], t0 + ev[idx].at * SPB);
      if (++idx >= ev.length) { idx = 0; t0 += LOOP * SPB; }
    }
  }
  return {
    get on() { return on; },
    start() {
      try {
        if (!ctx) init();
        ctx.resume(); on = true;
        master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setTargetAtTime(.6, ctx.currentTime, .3);
        clearInterval(timer); timer = setInterval(tick, 60); tick();
      } catch (e) { on = false; }
    },
    stop() {
      on = false; if (!ctx) return;
      master.gain.setTargetAtTime(0, ctx.currentTime, .12);
      setTimeout(() => { if (!on) { clearInterval(timer); ctx.suspend(); } }, 500);
    }
  };
})();
const Music = (() => { // nhạc nền: phát ngay khi mở trang; trình duyệt chặn thì phát ở lần chạm đầu tiên
  let a = null, on = false, fade = 0, synth = !C.music, armed = false, userOff = false;
  const onPlay = [];
  const vol = Math.min(1, Math.max(0, C.musicVolume ?? .8)), btn = $('#music'), hint = $('#musicHint');
  // chỉ những lúc trình duyệt coi là "người dùng bấm": Safari tính lúc NHẤC tay (touchend/click), không tính lúc vừa chạm
  const EV = ['touchend', 'click', 'pointerup', 'mousedown', 'keydown'];
  const playing = () => on && (synth ? Synth.on : (a && !a.paused));
  const sync = () => {
    btn.classList.toggle('playing', playing());
    hint.classList.toggle('show', on && armed && !playing());
  };
  if (C.music) {
    a = document.createElement('audio');
    a.id = 'bgm'; a.src = C.music; a.loop = true; a.preload = 'auto'; a.hidden = true;
    a.setAttribute('playsinline', '');
    a.addEventListener('error', () => { synth = true; if (on) play(); });
    a.addEventListener('playing', () => { disarm(); sync(); onPlay.forEach(f => f()); onPlay.length = 0; });
    a.addEventListener('pause', sync);
    document.body.appendChild(a);
  }
  function onGesture(e) {
    if (e.target && e.target.closest && e.target.closest('#music')) return; // nút nhạc tự xử lý
    if (!on) return disarm();
    if (synth) { Synth.start(); disarm(); return sync(); }
    play();
  }
  function arm() { if (!armed) { armed = true; EV.forEach(t => addEventListener(t, onGesture, true)); } sync(); }
  function disarm() { if (armed) { armed = false; EV.forEach(t => removeEventListener(t, onGesture, true)); } sync(); }
  function ramp(to, ms, done) {
    cancelAnimationFrame(fade);
    const from = a.volume, t0 = performance.now();
    const step = t => {
      const k = Math.min(1, Math.max(0, (t - t0) / ms));
      a.volume = Math.min(1, Math.max(0, from + (to - from) * k));
      if (k < 1) fade = requestAnimationFrame(step); else if (done) done();
    };
    fade = requestAnimationFrame(step);
  }
  function play() {
    if (synth) { Synth.start(); arm(); return; } // nhạc dự phòng: chạy thật khi có lần chạm
    if (!a.paused) { disarm(); return ramp(vol, 600); }
    if (a.volume > .05) a.volume = 0; // iPhone bỏ qua âm lượng, chỗ này chỉ có tác dụng trên máy khác
    let p;
    try { p = a.play(); } catch (err) { p = Promise.reject(err); }
    if (p && p.then) p.then(() => { disarm(); sync(); }, err => {
      if (!a.paused) return;
      if (err && err.name === 'NotAllowedError') arm(); // chưa được phép: chờ lần chạm tới
      else if (on && a.error) { synth = true; play(); }
      else arm();
    });
    ramp(vol, 1200);
  }
  return {
    get on() { return on; },
    get userOff() { return userOff; },
    onPlaying(f) { if (a && !a.paused) f(); else if (a) onPlay.push(f); },
    start() { on = true; userOff = false; play(); sync(); },
    stop() {
      on = false; userOff = true; disarm();
      if (synth) { Synth.stop(); return sync(); }
      ramp(0, 450, () => { if (!on) a.pause(); }); sync();
    },
    toggle() { if (playing()) this.stop(); else this.start(); }
  };
})();
$('#music').addEventListener('click', () => Music.toggle());

/* ================= Phím tắt ================= */
addEventListener('keydown', e => {
  if (scene === 'lock') {
    if (/^\d$/.test(e.key)) press(e.key);
    else if (e.key === 'Backspace') press('x');
  } else if (e.key === 'Escape') { if (zoomed) zoomOut(); else if (opened) closeLetter(); }
});
$('#treeHit').addEventListener('click', burst);

/* ================= Khởi động ================= */
function snap() { window.claude?.hot?.snapshot?.(() => ({ scene: scene === 'gallery' ? 'gallery' : 'lock' })); }
function start(data) {
  layout();
  $('#music').classList.add('show');
  if (!Music.userOff) Music.start(); // nhạc vào ngay khi mở trang (nếu trình duyệt cho)
  // Màn "Chạm để mở quà": trình duyệt cấm phát nhạc khi chưa chạm, nên chạm vào quà là bật nhạc rồi mới tới màn nhập pass.
  const intro = $('#intro');
  if (C.intro === false || (data && data.scene === 'gallery')) intro.classList.add('gone');
  else {
    if (C.introText) $('#introText').textContent = C.introText;
    let done = false;
    const openIntro = e => {
      if (done) return; done = true;
      if (!Music.userOff) Music.start();
      const r = $('#introBtn .gift').getBoundingClientRect();
      if (!reduce) sparkBurst(r.left + r.width / 2, r.top + r.height * .3, 30, true);
      intro.classList.add('out');
      setTimeout(() => intro.classList.add('gone'), 900);
    };
    intro.addEventListener('click', openIntro);
    intro.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openIntro(e); } });
    Music.onPlaying(() => { if (!done) { done = true; intro.classList.add('out'); setTimeout(() => intro.classList.add('gone'), 900); } }); // tự phát được nhạc thì bỏ qua màn này
  }
  photosReady.then(p => {
    const li = $('#lockImg'), fb = p[(C.lockPhoto | 0) % p.length];
    if (C.lockImage) { li.onerror = () => { li.onerror = null; li.src = fb; }; li.src = C.lockImage; } else li.src = fb;
    if (data && data.scene === 'gallery') { // mở lại đúng chỗ sau khi trang được cập nhật
      $('#lock').classList.remove('on'); $('#bfly').classList.add('on'); $('#music').classList.add('show');
      treeStart = performance.now() - 9999; scene = 'tree'; burst();
    }
  });
  requestAnimationFrame(t => { last = t; frame(t); });
}
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
}
