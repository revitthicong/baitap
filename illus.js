/* Hình minh hoạ vẽ bằng SVG cho câu hỏi */
(function (root) {
'use strict';
var INK = '#1a2350', BLUE = '#1d3fbb', RED = '#ff5a5f', SUN = '#ffd23f', LIGHT = '#e6ecff', GREEN = '#2fa36b';
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function sv(w, h, body, maxw) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" style="max-width:' + (maxw || w) + 'px" xmlns="http://www.w3.org/2000/svg" font-family="-apple-system,Segoe UI,Roboto,sans-serif">' + body + '</svg>'; }
function T(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.s || 16) + '" fill="' + (o.c || INK) + '" text-anchor="' + (o.a || 'middle') + '" font-weight="' + (o.w || 700) + '" dominant-baseline="middle">' + esc(s) + '</text>'; }
function f(n) { return Math.round(n * 10) / 10; }

var I = {};
/* đồng hồ kim */
I.clock = function (h, m) {
  var b = '<circle cx="100" cy="100" r="92" fill="#fff" stroke="' + INK + '" stroke-width="5"/>';
  for (var i = 0; i < 60; i++) { var a = i * 6 * Math.PI / 180, r1 = i % 5 ? 84 : 78; b += '<line x1="' + f(100 + 88 * Math.sin(a)) + '" y1="' + f(100 - 88 * Math.cos(a)) + '" x2="' + f(100 + r1 * Math.sin(a)) + '" y2="' + f(100 - r1 * Math.cos(a)) + '" stroke="' + INK + '" stroke-width="' + (i % 5 ? 1 : 3) + '"/>'; }
  for (var k = 1; k <= 12; k++) { var a2 = k * 30 * Math.PI / 180; b += T(f(100 + 64 * Math.sin(a2)), f(101 - 64 * Math.cos(a2)), k, { s: 18 }); }
  var ha = ((h % 12) + m / 60) * 30 * Math.PI / 180, ma = m * 6 * Math.PI / 180;
  b += '<line x1="100" y1="100" x2="' + f(100 + 42 * Math.sin(ha)) + '" y2="' + f(100 - 42 * Math.cos(ha)) + '" stroke="' + INK + '" stroke-width="8" stroke-linecap="round"/>';
  b += '<line x1="100" y1="100" x2="' + f(100 + 70 * Math.sin(ma)) + '" y2="' + f(100 - 70 * Math.cos(ma)) + '" stroke="' + RED + '" stroke-width="5" stroke-linecap="round"/>';
  b += '<circle cx="100" cy="100" r="6" fill="' + INK + '"/>';
  return sv(200, 200, b, 200);
};
/* tia số: labels là mảng, phần tử null hiển thị "?" */
I.numberLine = function (labels) {
  var n = labels.length, W = 60 * n + 40, b = '<line x1="10" y1="40" x2="' + (W - 10) + '" y2="40" stroke="' + INK + '" stroke-width="3"/><path d="M' + (W - 10) + ' 40 l-12 -7 v14z" fill="' + INK + '"/>';
  labels.forEach(function (l, i) { var x = 40 + i * 60; b += '<line x1="' + x + '" y1="30" x2="' + x + '" y2="50" stroke="' + INK + '" stroke-width="3"/>'; b += l === null ? '<rect x="' + (x - 20) + '" y="58" width="40" height="28" rx="6" fill="' + SUN + '"/>' + T(x, 73, '?', { s: 18 }) : T(x, 72, l, { s: 16 }); });
  return sv(W, 92, b, W);
};
/* đường gấp khúc */
I.polyline = function (lens, unit) {
  var pts = [[20, 120]], x = 20, up = true, L = 'ABCDEFG';
  lens.forEach(function () { x += 90; pts.push([x, up ? 30 : 120]); up = !up; });
  var b = '<polyline points="' + pts.map(function (p) { return p.join(','); }).join(' ') + '" fill="none" stroke="' + BLUE + '" stroke-width="4"/>';
  pts.forEach(function (p, i) { b += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5" fill="' + INK + '"/>' + T(p[0], p[1] + (p[1] > 60 ? 20 : -18), L[i], { s: 16 }); });
  lens.forEach(function (l, i) { var a = pts[i], c = pts[i + 1]; b += T((a[0] + c[0]) / 2 + (i % 2 ? 28 : -28), (a[1] + c[1]) / 2 - 12, l + (unit ? ' ' + unit : ''), { s: 15, c: RED }); });
  return sv(x + 30, 150, b, x + 30);
};
/* hình phẳng */
I.shape = function (k) {
  var s = 'fill="' + LIGHT + '" stroke="' + BLUE + '" stroke-width="4"', b;
  if (k === 'tamgiac') b = '<polygon points="80,15 150,135 10,135" ' + s + '/>';
  else if (k === 'tugiac') b = '<polygon points="30,25 140,10 150,130 15,115" ' + s + '/>';
  else if (k === 'chunhat') b = '<rect x="10" y="35" width="140" height="80" ' + s + '/>';
  else if (k === 'vuong') b = '<rect x="25" y="15" width="110" height="110" ' + s + '/>';
  else if (k === 'tron') b = '<circle cx="80" cy="72" r="62" ' + s + '/>';
  else if (k === 'binhhanh') b = '<polygon points="40,30 155,30 120,120 5,120" ' + s + '/>';
  else if (k === 'thoi') b = '<polygon points="80,8 150,72 80,136 10,72" ' + s + '/>';
  else if (k === 'thang') b = '<polygon points="45,30 115,30 152,120 8,120" ' + s + '/>';
  return sv(160, 145, b, 160);
};
/* khối */
I.solid = function (k) {
  var b, st = 'stroke="' + INK + '" stroke-width="3"';
  if (k === 'cau') b = '<defs><radialGradient id="g" cx=".35" cy=".35"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#8fa6ff"/></radialGradient></defs><circle cx="80" cy="75" r="62" fill="url(#g)" ' + st + '/><ellipse cx="80" cy="75" rx="62" ry="16" fill="none" stroke="' + INK + '" stroke-width="1.5" stroke-dasharray="5 4"/>';
  else if (k === 'tru') b = '<path d="M25 30 v90 a55 16 0 0 0 110 0 v-90" fill="#c9d5ff" ' + st + '/><ellipse cx="80" cy="30" rx="55" ry="16" fill="#e6ecff" ' + st + '/>';
  else if (k === 'hop') b = '<polygon points="15,55 115,55 115,130 15,130" fill="#c9d5ff" ' + st + '/><polygon points="15,55 50,25 150,25 115,55" fill="#e6ecff" ' + st + '/><polygon points="115,55 150,25 150,100 115,130" fill="#a9b9f5" ' + st + '/>';
  else b = '<polygon points="20,50 100,50 100,130 20,130" fill="#c9d5ff" ' + st + '/><polygon points="20,50 50,20 130,20 100,50" fill="#e6ecff" ' + st + '/><polygon points="100,50 130,20 130,100 100,130" fill="#a9b9f5" ' + st + '/>';
  return sv(160, 145, b, 160);
};
/* tờ tiền */
I.money = function (vals) {
  var C = { 100: '#d9b38c', 200: '#c98f7a', 500: '#8fbfa8', 1000: '#b9a6d9', 2000: '#a7c0d9', 5000: '#d9c27a', 10000: '#e0a2a2' }, b = '', x = 5;
  vals.forEach(function (v) { b += '<rect x="' + x + '" y="10" width="120" height="62" rx="6" fill="' + (C[v] || '#ccc') + '" stroke="' + INK + '" stroke-width="2"/>' + T(x + 60, 34, String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '.'), { s: 20 }) + T(x + 60, 56, 'đồng', { s: 13, w: 600 }); x += 130; });
  return sv(x, 82, b, x);
};
/* cân đĩa: trái là tên vật, phải là các quả cân (kg) */
I.scale = function (left, weights, unit) {
  unit = unit || 'kg';
  var b = '<rect x="135" y="40" width="10" height="100" fill="' + INK + '"/><rect x="95" y="138" width="90" height="12" rx="4" fill="' + INK + '"/><rect x="30" y="36" width="220" height="8" rx="4" fill="' + INK + '"/>';
  b += '<path d="M20 70 h90 l-12 18 h-66z" fill="' + LIGHT + '" stroke="' + INK + '" stroke-width="3"/><path d="M170 70 h90 l-12 18 h-66z" fill="' + LIGHT + '" stroke="' + INK + '" stroke-width="3"/>';
  b += '<line x1="40" y1="40" x2="40" y2="70" stroke="' + INK + '" stroke-width="2"/><line x1="90" y1="40" x2="90" y2="70" stroke="' + INK + '" stroke-width="2"/><line x1="190" y1="40" x2="190" y2="70" stroke="' + INK + '" stroke-width="2"/><line x1="240" y1="40" x2="240" y2="70" stroke="' + INK + '" stroke-width="2"/>';
  b += '<ellipse cx="65" cy="52" rx="34" ry="18" fill="' + GREEN + '" stroke="' + INK + '" stroke-width="2"/>' + T(65, 52, left, { s: 13, c: '#fff' });
  var x = 215 - (weights.length - 1) * 22;
  weights.forEach(function (w) { b += '<path d="M' + (x - 18) + ' 68 l6 -26 h24 l6 26z" fill="' + SUN + '" stroke="' + INK + '" stroke-width="2"/>' + T(x, 56, w + unit, { s: 12 }); x += 44; });
  return sv(280, 155, b, 280);
};
/* biểu đồ tranh: rows [[nhãn, số]] */
I.picChart = function (rows, color) {
  var b = '', y = 10;
  rows.forEach(function (r) { b += T(8, y + 16, r[0], { a: 'start', s: 15 }); for (var i = 0; i < r[1]; i++) b += '<circle cx="' + (110 + i * 30) + '" cy="' + (y + 16) + '" r="11" fill="' + (color || RED) + '" stroke="' + INK + '" stroke-width="1.5"/>'; y += 38; });
  var mx = Math.max.apply(null, rows.map(function (r) { return r[1]; }));
  return sv(130 + mx * 30, y + 4, b, 130 + mx * 30);
};
/* biểu đồ cột */
I.barChart = function (rows, unit) {
  var mx = Math.max.apply(null, rows.map(function (r) { return r[1]; })), H = 150, W = rows.length * 70 + 50, b = '<line x1="40" y1="10" x2="40" y2="' + (H + 10) + '" stroke="' + INK + '" stroke-width="2"/><line x1="40" y1="' + (H + 10) + '" x2="' + W + '" y2="' + (H + 10) + '" stroke="' + INK + '" stroke-width="2"/>';
  rows.forEach(function (r, i) { var h = r[1] / mx * (H - 20), x = 60 + i * 70; b += '<rect x="' + x + '" y="' + (H + 10 - h) + '" width="40" height="' + f(h) + '" fill="' + BLUE + '"/>' + T(x + 20, H + 2 - h, r[1], { s: 14 }) + T(x + 20, H + 26, r[0], { s: 13 }); });
  return sv(W + 10, H + 40, b, W + 10);
};
/* nhóm chấm: g nhóm, mỗi nhóm k chấm */
I.groups = function (g, k) {
  var b = '', W = 0;
  for (var i = 0; i < g; i++) { var cols = Math.min(k, 5), rows = Math.ceil(k / 5), w = cols * 22 + 14, x0 = 5 + i * (w + 10); b += '<rect x="' + x0 + '" y="5" width="' + w + '" height="' + (rows * 22 + 14) + '" rx="10" fill="' + LIGHT + '" stroke="' + BLUE + '" stroke-width="2"/>'; for (var j = 0; j < k; j++) b += '<circle cx="' + (x0 + 18 + (j % 5) * 22) + '" cy="' + (23 + Math.floor(j / 5) * 22) + '" r="8" fill="' + RED + '"/>'; W = x0 + w + 5; }
  return sv(W, Math.ceil(k / 5) * 22 + 24, b, Math.min(W, 640));
};
/* phân số dạng hình tròn chia đều */
I.fraction = function (n, d) {
  var b = '', cx = 75, cy = 75, r = 65;
  if (d === 1) return sv(150, 150, '<circle cx="75" cy="75" r="65" fill="' + SUN + '" stroke="' + INK + '" stroke-width="3"/>', 150);
  for (var i = 0; i < d; i++) { var a1 = i / d * 2 * Math.PI - Math.PI / 2, a2 = (i + 1) / d * 2 * Math.PI - Math.PI / 2; b += '<path d="M' + cx + ' ' + cy + ' L' + f(cx + r * Math.cos(a1)) + ' ' + f(cy + r * Math.sin(a1)) + ' A' + r + ' ' + r + ' 0 0 1 ' + f(cx + r * Math.cos(a2)) + ' ' + f(cy + r * Math.sin(a2)) + 'Z" fill="' + (i < n ? SUN : '#fff') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  return sv(150, 150, b, 150);
};
/* phân số dạng thanh */
I.fracBar = function (n, d) {
  var w = Math.min(36, Math.floor(300 / d)), b = '';
  for (var i = 0; i < d; i++) b += '<rect x="' + (5 + i * w) + '" y="5" width="' + w + '" height="40" fill="' + (i < n ? SUN : '#fff') + '" stroke="' + INK + '" stroke-width="2"/>';
  return sv(10 + d * w, 50, b, 10 + d * w);
};
/* góc */
I.angle = function (k) {
  var deg = { 'vuong': 90, 'nhon': 50, 'tu': 130, 'bet': 180 }[k], a = deg * Math.PI / 180, ox = 90, oy = 110, L = 80;
  var b = '<line x1="' + ox + '" y1="' + oy + '" x2="' + (ox + L) + '" y2="' + oy + '" stroke="' + BLUE + '" stroke-width="4"/><line x1="' + ox + '" y1="' + oy + '" x2="' + f(ox + L * Math.cos(a)) + '" y2="' + f(oy - L * Math.sin(a)) + '" stroke="' + BLUE + '" stroke-width="4"/>';
  b += deg === 90 ? '<path d="M' + (ox + 18) + ' ' + oy + ' v-18 h-18" fill="none" stroke="' + RED + '" stroke-width="3"/>' : '<path d="M' + (ox + 24) + ' ' + oy + ' A24 24 0 0 0 ' + f(ox + 24 * Math.cos(a)) + ' ' + f(oy - 24 * Math.sin(a)) + '" fill="none" stroke="' + RED + '" stroke-width="3"/>';
  b += '<circle cx="' + ox + '" cy="' + oy + '" r="5" fill="' + INK + '"/>' + T(ox, oy + 18, 'O', { s: 15 });
  return sv(180, 135, b, 180);
};
/* hình chữ nhật có số đo */
I.rect = function (w, h, unit, square) {
  var H = square ? 120 : Math.max(60, Math.min(130, 200 * h / w)), Wd = square ? 120 : 200, X = 75;
  var b = '<rect x="' + X + '" y="20" width="' + Wd + '" height="' + f(H) + '" fill="' + LIGHT + '" stroke="' + BLUE + '" stroke-width="4"/>' + T(X + Wd / 2, 36 + H, w + ' ' + unit, { s: 15, c: RED }) + T(X - 8, 20 + H / 2, h + ' ' + unit, { s: 15, c: RED, a: 'end' });
  return sv(Wd + X + 15, H + 50, b, Wd + X + 15);
};
/* tam giác có đáy, chiều cao */
I.triangle = function (a, h, unit) {
  var b = '<polygon points="20,130 220,130 90,20" fill="' + LIGHT + '" stroke="' + BLUE + '" stroke-width="4"/><line x1="90" y1="20" x2="90" y2="130" stroke="' + RED + '" stroke-width="2" stroke-dasharray="6 4"/><path d="M90 118 h12 v12" fill="none" stroke="' + RED + '" stroke-width="2"/>' + T(120, 146, a + ' ' + unit, { s: 15, c: RED }) + T(98, 84, h + ' ' + unit, { s: 15, c: RED, a: 'start' });
  return sv(240, 156, b, 240);
};
/* hình tròn có bán kính */
I.circleR = function (r, unit, dia) {
  var b = '<circle cx="90" cy="80" r="66" fill="' + LIGHT + '" stroke="' + BLUE + '" stroke-width="4"/><circle cx="90" cy="80" r="4" fill="' + INK + '"/>' + (dia ? '<line x1="24" y1="80" x2="156" y2="80" stroke="' + RED + '" stroke-width="3"/>' + T(90, 66, 'd = ' + r + ' ' + unit, { s: 15, c: RED }) : '<line x1="90" y1="80" x2="156" y2="80" stroke="' + RED + '" stroke-width="3"/>' + T(123, 66, 'r = ' + r + ' ' + unit, { s: 15, c: RED }));
  return sv(180, 160, b, 180);
};
/* hình hộp chữ nhật có kích thước */
I.box = function (a, b2, c, unit) {
  var st = 'stroke="' + INK + '" stroke-width="3"', X = 60, b = '<g transform="translate(' + X + ',0)"><polygon points="20,60 150,60 150,140 20,140" fill="#c9d5ff" ' + st + '/><polygon points="20,60 60,25 190,25 150,60" fill="#e6ecff" ' + st + '/><polygon points="150,60 190,25 190,105 150,140" fill="#a9b9f5" ' + st + '/></g>';
  b += T(X + 85, 158, a + ' ' + unit, { s: 14, c: RED }) + T(X + 178, 132, b2 + ' ' + unit, { s: 14, c: RED, a: 'start' }) + T(X + 12, 100, c + ' ' + unit, { s: 14, c: RED, a: 'end' });
  return sv(X + 250, 168, b, X + 250);
};
/* dãy đồ vật để đếm (dùng cho xác suất / so sánh): items [[màu, số]] trong hộp */
I.bag = function (items) {
  var b = '<path d="M20 30 h200 l-15 110 h-170z" fill="#fff6d6" stroke="' + INK + '" stroke-width="3"/>', k = 0;
  items.forEach(function (it) { for (var i = 0; i < it[1]; i++) { b += '<circle cx="' + (50 + (k % 6) * 28) + '" cy="' + (60 + Math.floor(k / 6) * 28) + '" r="11" fill="' + it[0] + '" stroke="' + INK + '" stroke-width="1.5"/>'; k++; } });
  return sv(240, 150, b, 240);
};
root.ILL = I;
})(typeof window !== 'undefined' ? window : globalThis);
