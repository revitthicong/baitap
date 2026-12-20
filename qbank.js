/* Ngân hàng đề lớp 2 – bộ sách Kết nối tri thức với cuộc sống (Tiếng Anh: Global Success).
   Toán sinh đề ngẫu nhiên nên làm mãi không hết đề; các môn khác chọn ngẫu nhiên từ ngân hàng câu hỏi. */
(function (root) {
'use strict';
var R = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); };
var P = function (a) { return a[R(0, a.length - 1)]; };
function SH(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = R(0, i), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function uniq(a) { var s = [], o = []; a.forEach(function (x) { var k = String(x); if (s.indexOf(k) < 0) { s.push(k); o.push(x); } }); return o; }

function mc(q, correct, others, explain) {
  correct = String(correct);
  var o = uniq(others.map(String)).filter(function (x) { return x !== correct; }).slice(0, 3);
  var opts = SH([correct].concat(o));
  return { type: 'mc', q: q, options: opts, answer: opts.indexOf(correct), explain: explain || '' };
}
function mcn(q, n, explain, unit) {
  unit = unit || '';
  var d = SH(uniq([n + 1, n - 1, n + 10, n - 10, n + 2, n - 2].filter(function (x) { return x >= 0 && x !== n; }))).slice(0, 3);
  return mc(q, n + unit, d.map(function (x) { return x + unit; }), explain);
}
function fill(q, ans, explain) { return { type: 'fill', q: q, answer: String(ans), explain: explain || '' }; }

var NAMES = ['Lan', 'Minh', 'Hoa', 'Nam', 'Mai', 'An', 'Bình', 'Hà', 'Tú', 'Linh', 'Khôi', 'Ngọc'];
var ITEMS = ['quả cam', 'cái kẹo', 'quyển vở', 'bông hoa', 'viên bi', 'cái bút chì', 'con tem', 'quả táo', 'cái nhãn vở'];
function two() { var a = P(NAMES), b; do { b = P(NAMES); } while (b === a); return [a, b]; }

function wp(op, a, b, x) {
  var n = two(), A = n[0], B = n[1]; x = x || P(ITEMS);
  var q, res, ex, lg, tip = '';
  if (op === 'add') { q = A + ' có ' + a + ' ' + x + ', ' + B + ' có ' + b + ' ' + x + '. Hỏi cả hai bạn có tất cả bao nhiêu ' + x + '?'; res = a + b; ex = a + ' + ' + b; lg = 'Cả hai bạn có số ' + x + ' là:'; tip = '"Tất cả" thì làm phép cộng.'; }
  if (op === 'sub') { q = A + ' có ' + a + ' ' + x + '. ' + A + ' cho ' + B + ' ' + b + ' ' + x + '. Hỏi ' + A + ' còn lại bao nhiêu ' + x + '?'; res = a - b; ex = a + ' - ' + b; lg = A + ' còn lại số ' + x + ' là:'; tip = '"Cho đi, còn lại" thì làm phép trừ.'; }
  if (op === 'more') { q = A + ' có ' + a + ' ' + x + '. ' + B + ' có nhiều hơn ' + A + ' ' + b + ' ' + x + '. Hỏi ' + B + ' có bao nhiêu ' + x + '?'; res = a + b; ex = a + ' + ' + b; lg = B + ' có số ' + x + ' là:'; tip = '"Nhiều hơn" thì làm phép cộng.'; }
  if (op === 'less') { q = A + ' có ' + a + ' ' + x + '. ' + B + ' có ít hơn ' + A + ' ' + b + ' ' + x + '. Hỏi ' + B + ' có bao nhiêu ' + x + '?'; res = a - b; ex = a + ' - ' + b; lg = B + ' có số ' + x + ' là:'; tip = '"Ít hơn" thì làm phép trừ.'; }
  return fill(q, res, tip + '\nBài giải\n' + lg + '\n' + ex + ' = ' + res + ' (' + x + ')\nĐáp số: ' + res + ' ' + x + '.');
}
function wpBig(op, a, b) {
  var q, res, ex, lg;
  if (op === 'add') { q = 'Đội Một trồng được ' + a + ' cây, đội Hai trồng được ' + b + ' cây. Hỏi cả hai đội trồng được bao nhiêu cây?'; res = a + b; ex = a + ' + ' + b; lg = 'Cả hai đội trồng được số cây là:'; }
  if (op === 'sub') { q = 'Một cửa hàng có ' + a + ' quyển sách, đã bán ' + b + ' quyển. Hỏi cửa hàng còn lại bao nhiêu quyển sách?'; res = a - b; ex = a + ' - ' + b; lg = 'Cửa hàng còn lại số quyển sách là:'; }
  if (op === 'more') { q = 'Trường Tiểu học Hoa Sen có ' + a + ' học sinh. Trường Tiểu học Ánh Dương có nhiều hơn ' + b + ' học sinh. Hỏi trường Ánh Dương có bao nhiêu học sinh?'; res = a + b; ex = a + ' + ' + b; lg = 'Trường Ánh Dương có số học sinh là:'; }
  if (op === 'less') { q = 'Bao gạo thứ nhất nặng ' + a + ' kg. Bao gạo thứ hai nhẹ hơn bao thứ nhất ' + b + ' kg. Hỏi bao thứ hai nặng bao nhiêu ki-lô-gam?'; res = a - b; ex = a + ' - ' + b; lg = 'Bao thứ hai nặng là:'; }
  var unit = op === 'less' ? 'kg' : op === 'add' ? 'cây' : op === 'sub' ? 'quyển sách' : 'học sinh';
  return fill(q, res, 'Bài giải\n' + lg + '\n' + ex + ' = ' + res + ' (' + unit + ')\nĐáp số: ' + res + ' ' + unit + '.');
}

var DG = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];
function docso(n) {
  if (n === 1000) return 'một nghìn';
  var h = Math.floor(n / 100), t = Math.floor(n / 10) % 10, u = n % 10, s = DG[h] + ' trăm';
  if (t === 0 && u === 0) return s;
  if (t === 0) return s + ' linh ' + DG[u];
  if (t === 1) return s + ' mười' + (u === 0 ? '' : u === 5 ? ' lăm' : ' ' + DG[u]);
  return s + ' ' + DG[t] + ' mươi' + (u === 0 ? '' : u === 1 ? ' mốt' : u === 4 ? ' tư' : u === 5 ? ' lăm' : ' ' + DG[u]);
}

/* ---------- các dạng Toán ---------- */
function add20() { var a = R(2, 9), b = R(Math.max(2, 11 - a), 9); return fill(a + ' + ' + b + ' = ?', a + b, 'Tách ' + b + ' = ' + (10 - a) + ' + ' + (b - 10 + a) + '.\n' + a + ' + ' + (10 - a) + ' = 10, 10 + ' + (b - 10 + a) + ' = ' + (a + b) + '.'); }
function sub20() { var s = R(11, 18), b = R(s - 9, 9); return fill(s + ' - ' + b + ' = ?', s - b, 'Tách ' + b + ' = ' + (s - 10) + ' + ' + (b - s + 10) + '.\n' + s + ' - ' + (s - 10) + ' = 10, 10 - ' + (b - s + 10) + ' = ' + (s - b) + '.'); }
function wp20() { var op = P(['add', 'sub', 'more', 'less']), a, b; if (op === 'add' || op === 'more') { a = R(3, 9); b = R(Math.max(2, 11 - a), 9); } else { a = R(11, 18); b = R(a - 9, 9); } return wp(op, a, b); }
function nums100c() { var au = R(1, 9), bu = R(10 - au, 9), at = R(1, 7), bt = R(0, 8 - at); return [at * 10 + au, bt * 10 + bu, at, au, bt, bu]; }
function nums100b() { var au = R(0, 8), bu = R(au + 1, 9), at = R(2, 9), bt = R(0, at - 1); return [at * 10 + au, bt * 10 + bu, at, au, bt, bu]; }
function add100() {
  var n = nums100c(), a = n[0], b = n[1];
  return fill(a + ' + ' + b + ' = ?', a + b, 'Đặt tính thẳng cột, cộng từ phải sang trái:\n' + n[3] + ' + ' + n[5] + ' = ' + (n[3] + n[5]) + ', viết ' + ((n[3] + n[5]) % 10) + ' nhớ 1.\n' + n[2] + ' + ' + n[4] + ' = ' + (n[2] + n[4]) + ', thêm 1 bằng ' + (n[2] + n[4] + 1) + ', viết ' + (n[2] + n[4] + 1) + '.\nVậy ' + a + ' + ' + b + ' = ' + (a + b) + '.');
}
function sub100() {
  var n = nums100b(), a = n[0], b = n[1];
  return fill(a + ' - ' + b + ' = ?', a - b, 'Đặt tính thẳng cột, trừ từ phải sang trái:\n' + n[3] + ' không trừ được ' + n[5] + ', lấy ' + (n[3] + 10) + ' trừ ' + n[5] + ' bằng ' + (n[3] + 10 - n[5]) + ', viết ' + (n[3] + 10 - n[5]) + ' nhớ 1.\n' + n[4] + ' thêm 1 bằng ' + (n[4] + 1) + ', ' + n[2] + ' trừ ' + (n[4] + 1) + ' bằng ' + (n[2] - n[4] - 1) + '.\nVậy ' + a + ' - ' + b + ' = ' + (a - b) + '.');
}
function wp100() { var op = P(['add', 'sub', 'more', 'less']), n = (op === 'add' || op === 'more') ? nums100c() : nums100b(); return wp(op, n[0], n[1]); }
function add1000() { var a = R(100, 800), b = R(10, 999 - a); return fill(a + ' + ' + b + ' = ?', a + b, 'Đặt tính thẳng cột: đơn vị thẳng đơn vị, chục thẳng chục, trăm thẳng trăm. Cộng từ hàng đơn vị, nhớ 1 sang hàng bên trái nếu tổng từ 10 trở lên.\n' + a + ' + ' + b + ' = ' + (a + b) + '.'); }
function sub1000() { var a = R(200, 999), b = R(100, a - 1); return fill(a + ' - ' + b + ' = ?', a - b, 'Đặt tính thẳng cột rồi trừ từ hàng đơn vị. Chữ số trên nhỏ hơn thì mượn 1 chục (hoặc 1 trăm) rồi trả ở hàng bên trái.\n' + a + ' - ' + b + ' = ' + (a - b) + '.'); }
function wp1000() { var op = P(['add', 'sub', 'more', 'less']), a, b; if (op === 'add' || op === 'more') { a = R(120, 600); b = R(50, 999 - a > 350 ? 350 : 999 - a); } else { a = R(300, 999); b = R(50, a - 100); } return wpBig(op, a, b); }

var TOAN = [
  { n: 'Chủ đề 1: Ôn tập và bổ sung (số đến 100, tia số, đề-xi-mét)', hk: 1, g: [
    function () { var n = R(11, 98); return R(0, 1) ? fill('Số liền sau của ' + n + ' là số nào?', n + 1, 'Số liền sau thì thêm 1: ' + n + ' + 1 = ' + (n + 1) + '.') : fill('Số liền trước của ' + n + ' là số nào?', n - 1, 'Số liền trước thì bớt 1: ' + n + ' - 1 = ' + (n - 1) + '.'); },
    function () { var a = R(10, 99), b = R(0, 2) ? R(10, 99) : a, s = a > b ? '>' : a < b ? '<' : '='; return mc('Chọn dấu thích hợp: ' + a + ' … ' + b, s, ['>', '<', '='], 'So sánh chữ số hàng chục trước, nếu bằng nhau thì so sánh hàng đơn vị.\n' + a + ' ' + s + ' ' + b + '.'); },
    function () { var c = R(1, 9), d = R(0, 9); return fill('Số gồm ' + c + ' chục và ' + d + ' đơn vị là số nào?', c * 10 + d, c + ' chục là ' + c * 10 + ', thêm ' + d + ' đơn vị được ' + (c * 10 + d) + '.'); },
    function () { var n = R(1, 9); return fill(n + ' dm = … cm', n * 10, '1 dm = 10 cm, nên ' + n + ' dm = ' + n * 10 + ' cm.'); },
    function () { var n = R(12, 97); return fill('Trên tia số, số đứng ngay giữa ' + (n - 1) + ' và ' + (n + 1) + ' là số nào?', n, 'Các số trên tia số cách đều nhau 1 đơn vị: ' + (n - 1) + ', ' + n + ', ' + (n + 1) + '.'); },
    function () { var au = R(0, 5), bu = R(0, 9 - au), at = R(1, 7), bt = R(1, 9 - at), a = at * 10 + au, b = bt * 10 + bu; return fill(a + ' + ' + b + ' = ?', a + b, 'Cộng hàng đơn vị: ' + au + ' + ' + bu + ' = ' + (au + bu) + '. Cộng hàng chục: ' + at + ' + ' + bt + ' = ' + (at + bt) + '.\nVậy ' + a + ' + ' + b + ' = ' + (a + b) + '.'); }
  ], w: [function () { var a = R(10, 50), b = R(10, 40); return wp('add', a, b - (a + b > 99 ? 20 : 0)); }] },
  { n: 'Chủ đề 2: Phép cộng, phép trừ trong phạm vi 20', hk: 1, g: [add20, sub20, add20, sub20,
    function () { var a = R(2, 9), b = R(Math.max(2, 11 - a), 9); return mcn(a + ' + ' + b + ' = ?', a + b, a + ' + ' + b + ' = ' + (a + b) + '.'); },
    function () { var s = R(11, 18), b = R(s - 9, 9); return fill('… + ' + b + ' = ' + s, s - b, 'Muốn tìm số hạng chưa biết, lấy tổng trừ số hạng kia: ' + s + ' - ' + b + ' = ' + (s - b) + '.'); }
  ], w: [wp20] },
  { n: 'Chủ đề 3: Làm quen với khối lượng, dung tích (ki-lô-gam, lít)', hk: 1, g: [
    function () { return mc('Đơn vị dùng để đo độ nặng (khối lượng) là:', 'ki-lô-gam', ['lít', 'đề-xi-mét', 'xăng-ti-mét'], 'Ki-lô-gam (kg) dùng để đo độ nặng. Lít (l) dùng để đo nước, sữa, dầu…'); },
    function () { return mc('Đơn vị dùng để đo lượng nước trong can là:', 'lít', ['ki-lô-gam', 'mét', 'giờ'], 'Lượng nước, sữa, dầu đo bằng lít (l).'); },
    function () { var a = R(2, 40), b = R(2, 40); return fill(a + ' kg + ' + b + ' kg = … kg', a + b, 'Cộng các số như bình thường rồi viết đơn vị kg: ' + a + ' + ' + b + ' = ' + (a + b) + '.'); },
    function () { var a = R(10, 20), b = R(2, 9); return fill(a + ' l - ' + b + ' l = … l', a - b, a + ' - ' + b + ' = ' + (a - b) + ', viết thêm đơn vị l.'); },
    function () { var a = R(2, 5), b = a + R(1, 4); return mc('Quả bí nặng ' + b + ' kg, quả dưa nặng ' + a + ' kg. Quả nào nặng hơn?', 'Quả bí', ['Quả dưa', 'Hai quả nặng bằng nhau'], b + ' kg > ' + a + ' kg nên quả bí nặng hơn.'); }
  ], w: [
    function () { var a = R(5, 45), b = R(3, 40); return fill('Bao gạo nặng ' + a + ' kg, bao đường nặng ' + b + ' kg. Hỏi cả hai bao nặng bao nhiêu ki-lô-gam?', a + b, 'Bài giải\nCả hai bao nặng là:\n' + a + ' + ' + b + ' = ' + (a + b) + ' (kg)\nĐáp số: ' + (a + b) + ' kg.'); },
    function () { var a = R(10, 20), b = R(2, 9); return fill('Can to có ' + a + ' l nước. Mẹ rót ra ' + b + ' l để nấu canh. Hỏi can còn lại bao nhiêu lít nước?', a - b, 'Bài giải\nCan còn lại số lít nước là:\n' + a + ' - ' + b + ' = ' + (a - b) + ' (l)\nĐáp số: ' + (a - b) + ' l.'); }
  ] },
  { n: 'Chủ đề 4: Phép cộng, phép trừ (có nhớ) trong phạm vi 100', hk: 1, g: [add100, sub100, add100, sub100,
    function () { var n = nums100c(); return mcn(n[0] + ' + ' + n[1] + ' = ?', n[0] + n[1], 'Cộng có nhớ: ' + n[0] + ' + ' + n[1] + ' = ' + (n[0] + n[1]) + '.'); },
    function () { var n = nums100b(); return mcn(n[0] + ' - ' + n[1] + ' = ?', n[0] - n[1], 'Trừ có nhớ: ' + n[0] + ' - ' + n[1] + ' = ' + (n[0] - n[1]) + '.'); }
  ], w: [wp100] },
  { n: 'Chủ đề 5: Làm quen với hình phẳng (điểm, đoạn thẳng, đường gấp khúc, tứ giác)', hk: 1, g: [
    function () { var a = R(2, 9), b = R(2, 9), c = R(2, 9); return fill('Một đường gấp khúc gồm 3 đoạn thẳng dài ' + a + ' cm, ' + b + ' cm và ' + c + ' cm. Đường gấp khúc dài bao nhiêu xăng-ti-mét?', a + b + c, 'Độ dài đường gấp khúc bằng tổng độ dài các đoạn thẳng:\n' + a + ' + ' + b + ' + ' + c + ' = ' + (a + b + c) + ' (cm).'); },
    function () { return fill('Hình tứ giác có mấy cạnh?', 4, 'Hình tứ giác có 4 cạnh và 4 đỉnh.'); },
    function () { return mc('Ba điểm thẳng hàng là ba điểm cùng nằm trên một …', 'đường thẳng', ['đường cong', 'đường gấp khúc', 'hình tròn'], 'Ba điểm thẳng hàng thì cùng nằm trên một đường thẳng.'); },
    function () { return mc('Hình nào có 3 cạnh?', 'Hình tam giác', ['Hình tứ giác', 'Hình tròn', 'Hình chữ nhật'], 'Hình tam giác có 3 cạnh. Hình tứ giác và hình chữ nhật có 4 cạnh.'); },
    function () { return mc('Hình chữ nhật có mấy cạnh?', '4 cạnh', ['3 cạnh', '5 cạnh', '2 cạnh'], 'Hình chữ nhật là một hình tứ giác nên có 4 cạnh.'); },
    function () { var k = R(3, 5), x = R(2, 5), s = []; for (var i = 0; i < k; i++) s.push(x); return fill('Một đường gấp khúc gồm ' + k + ' đoạn thẳng, mỗi đoạn dài ' + x + ' cm. Đường gấp khúc dài bao nhiêu xăng-ti-mét?', k * x, s.join(' + ') + ' = ' + k * x + ' (cm).'); }
  ], w: [] },
  { n: 'Chủ đề 6: Ngày – giờ, giờ – phút, ngày – tháng', hk: 1, g: [
    function () { var h = R(1, 12); return fill('Kim ngắn chỉ số ' + h + ', kim dài chỉ số 12. Đồng hồ chỉ mấy giờ?', h, 'Kim dài chỉ số 12 là giờ đúng. Kim ngắn chỉ số ' + h + ' nên đồng hồ chỉ ' + h + ' giờ.'); },
    function () { var h = R(1, 11); return mc('Kim ngắn chỉ vào giữa số ' + h + ' và số ' + (h + 1) + ', kim dài chỉ số 6. Đồng hồ chỉ mấy giờ?', h + ' giờ 30 phút', [(h + 1) + ' giờ 30 phút', h + ' giờ 6 phút', '6 giờ ' + h + ' phút'], 'Kim dài chỉ số 6 là 30 phút (còn gọi là "rưỡi"). Kim ngắn đã qua số ' + h + ' nên là ' + h + ' giờ 30 phút.'); },
    function () { var h = R(1, 11); return mc('Kim ngắn chỉ quá số ' + h + ' một chút, kim dài chỉ số 3. Đồng hồ chỉ mấy giờ?', h + ' giờ 15 phút', [h + ' giờ 3 phút', '3 giờ ' + h + ' phút', h + ' giờ 30 phút'], 'Kim dài chỉ số 3 là 15 phút. Vậy đồng hồ chỉ ' + h + ' giờ 15 phút.'); },
    function () { return fill('Một ngày có bao nhiêu giờ?', 24, 'Một ngày có 24 giờ.'); },
    function () { return fill('1 giờ bằng bao nhiêu phút?', 60, '1 giờ = 60 phút.'); },
    function () { var h = R(13, 21), b = h < 18 ? 'chiều' : 'tối'; return mc(h + ' giờ còn gọi là mấy giờ?', (h - 12) + ' giờ ' + b, [(h - 10) + ' giờ ' + b, (h - 12) + ' giờ sáng', (h - 2) + ' giờ ' + b], 'Lấy ' + h + ' - 12 = ' + (h - 12) + '. Vậy ' + h + ' giờ là ' + (h - 12) + ' giờ ' + b + '.'); },
    function () { var d = R(1, 20); return fill('Thứ Hai tuần này là ngày ' + d + '. Thứ Hai tuần sau là ngày bao nhiêu?', d + 7, 'Một tuần có 7 ngày: ' + d + ' + 7 = ' + (d + 7) + '.'); },
    function () { return fill('Một tuần lễ có mấy ngày?', 7, 'Một tuần có 7 ngày: thứ Hai, thứ Ba, thứ Tư, thứ Năm, thứ Sáu, thứ Bảy, Chủ nhật.'); },
    function () { var t = P([['Một', 31], ['Ba', 31], ['Năm', 31], ['Tư', 30], ['Sáu', 30], ['Mười hai', 31]]); return mcn('Tháng ' + t[0] + ' có bao nhiêu ngày?', t[1], 'Tháng ' + t[0] + ' có ' + t[1] + ' ngày. Xem tờ lịch để biết số ngày của mỗi tháng.'); }
  ], w: [] },
  { n: 'Chủ đề 7: Ôn tập học kỳ 1', hk: 1, mix: [0, 1, 2, 3, 4, 5] },
  { n: 'Chủ đề 8: Phép nhân, phép chia (bảng nhân, bảng chia 2 và 5)', hk: 2, g: [
    function () { var a = P([2, 5]), b = R(1, 10); return fill(a + ' × ' + b + ' = ?', a * b, 'Bảng nhân ' + a + ': ' + a + ' × ' + b + ' = ' + a * b + '.'); },
    function () { var a = P([2, 5]), b = R(1, 10); return fill(a * b + ' : ' + a + ' = ?', b, 'Vì ' + a + ' × ' + b + ' = ' + a * b + ' nên ' + a * b + ' : ' + a + ' = ' + b + '.'); },
    function () { var a = P([2, 5]), b = R(2, 10); return mcn(a + ' × ' + b + ' = ?', a * b, a + ' × ' + b + ' = ' + a * b + '.'); },
    function () { return mc('Trong phép nhân 2 × 4 = 8, số 8 được gọi là gì?', 'Tích', ['Thừa số', 'Thương', 'Số bị chia'], '2 và 4 là thừa số, 8 là tích.'); },
    function () { return mc('Trong phép chia 10 : 5 = 2, số 2 được gọi là gì?', 'Thương', ['Tích', 'Số chia', 'Thừa số'], '10 là số bị chia, 5 là số chia, 2 là thương.'); },
    function () { var a = P([2, 5]), b = R(2, 5), s = []; for (var i = 0; i < b; i++) s.push(a); return mc('Tổng ' + s.join(' + ') + ' viết thành phép nhân là:', a + ' × ' + b, [b + ' × ' + b, a + ' + ' + b, a + ' × ' + (b + 1)], 'Số ' + a + ' được lấy ' + b + ' lần nên viết là ' + a + ' × ' + b + '.'); }
  ], w: [
    function () { var a = P([2, 5]), b = R(2, 10), x = P(['cái bút', 'quả cam', 'cái bánh', 'bông hoa']); return fill('Mỗi bạn có ' + a + ' ' + x + '. Hỏi ' + b + ' bạn có tất cả bao nhiêu ' + x + '?', a * b, 'Bài giải\n' + b + ' bạn có số ' + x + ' là:\n' + a + ' × ' + b + ' = ' + a * b + ' (' + x + ')\nĐáp số: ' + a * b + ' ' + x + '.'); },
    function () { var a = P([2, 5]), b = R(2, 10); return fill('Có ' + a * b + ' cái kẹo chia đều cho ' + a + ' bạn. Hỏi mỗi bạn được mấy cái kẹo?', b, 'Bài giải\nMỗi bạn được số cái kẹo là:\n' + a * b + ' : ' + a + ' = ' + b + ' (cái kẹo)\nĐáp số: ' + b + ' cái kẹo.'); },
    function () { var b = R(2, 10); return fill('Mỗi con gà có 2 chân. Hỏi ' + b + ' con gà có bao nhiêu chân?', 2 * b, 'Bài giải\n' + b + ' con gà có số chân là:\n2 × ' + b + ' = ' + 2 * b + ' (chân)\nĐáp số: ' + 2 * b + ' chân.'); }
  ] },
  { n: 'Chủ đề 9: Làm quen với hình khối (khối trụ, khối cầu)', hk: 2, bank: [
    ['Quả bóng có dạng khối gì?', 'Khối cầu'], ['Lon nước ngọt có dạng khối gì?', 'Khối trụ'], ['Viên bi có dạng khối gì?', 'Khối cầu'], ['Khúc gỗ tròn có dạng khối gì?', 'Khối trụ'],
    ['Hộp sữa giấy (hình hộp) có dạng khối gì?', 'Khối hộp chữ nhật'], ['Con xúc xắc có dạng khối gì?', 'Khối lập phương'], ['Quả địa cầu có dạng khối gì?', 'Khối cầu'], ['Hộp bút tròn, dài có dạng khối gì?', 'Khối trụ']
  ].map(function (x) { return { q: x[0], a: x[1], o: ['Khối cầu', 'Khối trụ', 'Khối hộp chữ nhật', 'Khối lập phương'], e: 'Khối cầu tròn đều như quả bóng; khối trụ có hai mặt tròn hai đầu như lon nước.' }; }) },
  { n: 'Chủ đề 10: Các số trong phạm vi 1000', hk: 2, g: [
    function () { var a = R(1, 9), b = R(0, 9), c = R(0, 9), n = a * 100 + b * 10 + c; return fill('Số gồm ' + a + ' trăm, ' + b + ' chục và ' + c + ' đơn vị là số nào?', n, a + ' trăm, ' + b + ' chục, ' + c + ' đơn vị viết là ' + n + '.'); },
    function () { var n = R(101, 999), h = Math.floor(n / 100), t = Math.floor(n / 10) % 10, u = n % 10; return mc('Số "' + docso(n) + '" viết là:', n, [h * 10 + u, n + 10 > 999 ? n - 10 : n + 10, u * 100 + t * 10 + h, h * 1000 + t * 10 + u].filter(function (x) { return x !== n; }), 'Đọc lần lượt: ' + h + ' trăm, ' + t + ' chục, ' + u + ' đơn vị → ' + n + '.'); },
    function () { var a = R(100, 999), b = R(0, 2) ? R(100, 999) : a, s = a > b ? '>' : a < b ? '<' : '='; return mc('Chọn dấu thích hợp: ' + a + ' … ' + b, s, ['>', '<', '='], 'So sánh hàng trăm trước, rồi đến hàng chục, cuối cùng hàng đơn vị.\n' + a + ' ' + s + ' ' + b + '.'); },
    function () { var n = R(100, 998); return fill('Số liền sau của ' + n + ' là số nào?', n + 1, n + ' + 1 = ' + (n + 1) + '.'); },
    function () { var n = R(101, 999), h = Math.floor(n / 100), t = Math.floor(n / 10) % 10, u = n % 10; return mc('Số ' + n + ' viết thành tổng các trăm, chục, đơn vị là:', h * 100 + ' + ' + t * 10 + ' + ' + u, [h + ' + ' + t + ' + ' + u, h * 100 + ' + ' + t + ' + ' + u, h * 10 + ' + ' + t * 10 + ' + ' + u], n + ' gồm ' + h + ' trăm, ' + t + ' chục, ' + u + ' đơn vị.'); },
    function () { var a = SH(uniq([R(100, 999), R(100, 999), R(100, 999), R(100, 999)])); var m = Math.max.apply(null, a); return mc('Số lớn nhất trong các số ' + a.join(', ') + ' là:', m, a, 'So sánh từ hàng trăm: số nào có hàng trăm lớn hơn thì lớn hơn.'); }
  ], w: [] },
  { n: 'Chủ đề 11: Độ dài và đơn vị đo độ dài (mét, ki-lô-mét). Tiền Việt Nam', hk: 2, g: [
    function () { var c = P([['1 m = … dm', 10], ['1 m = … cm', 100], ['1 km = … m', 1000], ['1 dm = … cm', 10]]); return fill(c[0], c[1], '1 km = 1000 m; 1 m = 10 dm = 100 cm; 1 dm = 10 cm.'); },
    function () { return mc('Chiều dài của cái bảng lớp khoảng bao nhiêu?', '3 m', ['3 cm', '3 km', '3 dm'], 'Bảng lớp dài khoảng 3 mét.'); },
    function () { return mc('Quãng đường từ Hà Nội đến Hải Phòng dài khoảng 100 …', 'km', ['m', 'dm', 'cm'], 'Quãng đường dài giữa các tỉnh, thành phố đo bằng ki-lô-mét (km).'); },
    function () { var t = [100, 200, 500], a = P(t), b = P([200, 500, 1000].filter(function (x) { return x !== a; })); return fill('Mẹ có một tờ ' + a + ' đồng và một tờ ' + b + ' đồng. Hỏi mẹ có tất cả bao nhiêu tiền?', a + b, a + ' + ' + b + ' = ' + (a + b) + ' (đồng).'); },
    function () { var p = P([200, 300, 400, 500, 600, 700, 800]); return fill('Một cái bút giá ' + p + ' đồng. Em đưa cô bán hàng tờ 1000 đồng. Cô trả lại em bao nhiêu tiền?', 1000 - p, '1000 - ' + p + ' = ' + (1000 - p) + ' (đồng).'); }
  ], w: [
    function () { var a = R(10, 60), b = R(5, 35); return fill('Đoạn đường thứ nhất dài ' + a + ' km, đoạn thứ hai dài ' + b + ' km. Hỏi cả hai đoạn đường dài bao nhiêu ki-lô-mét?', a + b, 'Bài giải\nCả hai đoạn đường dài là:\n' + a + ' + ' + b + ' = ' + (a + b) + ' (km)\nĐáp số: ' + (a + b) + ' km.'); }
  ] },
  { n: 'Chủ đề 12: Phép cộng, phép trừ trong phạm vi 1000', hk: 2, g: [add1000, sub1000, add1000, sub1000,
    function () { var a = R(1, 8) * 100, b = R(1, 9 - a / 100) * 100; return fill(a + ' + ' + b + ' = ?', a + b, a / 100 + ' trăm + ' + b / 100 + ' trăm = ' + (a + b) / 100 + ' trăm. Vậy ' + a + ' + ' + b + ' = ' + (a + b) + '.'); }
  ], w: [wp1000] },
  { n: 'Chủ đề 13: Làm quen với yếu tố thống kê, xác suất', hk: 2, g: [
    function () { var s = P([['Trong hộp chỉ có bi đỏ. Bạn An lấy 1 viên bi. An … lấy được bi đỏ.', 'chắc chắn', 'Hộp chỉ có bi đỏ nên chắc chắn lấy được bi đỏ.'], ['Trong hộp chỉ có bi đỏ. Bạn An lấy 1 viên bi. An … lấy được bi xanh.', 'không thể', 'Hộp không có bi xanh nên không thể lấy được bi xanh.'], ['Trong hộp có bi đỏ và bi xanh. Bạn An lấy 1 viên bi. An … lấy được bi xanh.', 'có thể', 'Hộp có cả bi đỏ và bi xanh nên có thể lấy được bi xanh, cũng có thể lấy được bi đỏ.'], ['Hôm nay là thứ Hai. Ngày mai … là thứ Ba.', 'chắc chắn', 'Sau thứ Hai luôn là thứ Ba.'], ['Con mèo … biết bay.', 'không thể', 'Mèo không có cánh nên không thể bay.']]); return mc('Chọn từ thích hợp: ' + s[0], s[1], ['chắc chắn', 'có thể', 'không thể'], s[2]); },
    function () { var m = R(5, 9), c = R(2, m - 1), t = R(1, 8); return fill('Lớp 2A bình chọn con vật yêu thích: mèo ' + m + ' bạn, chó ' + c + ' bạn, thỏ ' + t + ' bạn. Số bạn chọn mèo nhiều hơn số bạn chọn chó là bao nhiêu bạn?', m - c, m + ' - ' + c + ' = ' + (m - c) + ' (bạn).'); },
    function () { var v = { 'mèo': R(2, 9), 'chó': R(2, 9), 'thỏ': R(2, 9) }; var k = Object.keys(v); while (v[k[0]] === v[k[1]] || v[k[0]] === v[k[2]] || v[k[1]] === v[k[2]]) { v['thỏ'] = R(2, 9); v['chó'] = R(2, 9); } var best = k.reduce(function (a, b) { return v[a] > v[b] ? a : b; }); return mc('Biểu đồ tranh: mèo ' + v['mèo'] + ' hình, chó ' + v['chó'] + ' hình, thỏ ' + v['thỏ'] + ' hình (mỗi hình là 1 bạn chọn). Con vật nào được chọn nhiều nhất?', 'Con ' + best, ['Con mèo', 'Con chó', 'Con thỏ'], 'Con ' + best + ' có ' + v[best] + ' hình, nhiều nhất.'); },
    function () { var a = R(3, 9), b = R(3, 9), c = R(3, 9); return fill('Kiểm đếm trái cây trong giỏ: ' + a + ' quả cam, ' + b + ' quả táo, ' + c + ' quả lê. Trong giỏ có tất cả bao nhiêu quả?', a + b + c, a + ' + ' + b + ' + ' + c + ' = ' + (a + b + c) + ' (quả).'); }
  ], w: [] },
  { n: 'Chủ đề 14: Ôn tập cuối năm', hk: 2, mix: [1, 3, 4, 5, 7, 9, 10, 11, 12] },
  { n: 'Toán có lời văn tổng hợp', hk: 0, words: true }
];

function toanQ(ti, lv) {
  var t = TOAN[ti];
  if (t.mix) return toanQ(P(t.mix), lv);
  if (t.words) { var ws = []; TOAN.forEach(function (x) { if (x.w) ws = ws.concat(x.w); }); return P(ws)(); }
  if (t.bank) { var b = P(t.bank); return mc(b.q, b.a, b.o, b.e); }
  var pool = t.g.slice();
  if (lv >= 2) pool = pool.concat(t.w);
  if (lv >= 3) pool = pool.concat(t.w, t.w);
  return P(pool)();
}

/* ---------- Tiếng Việt ---------- */
function ct(pairs, choices, rule) { return pairs.map(function (p) { return { q: 'Điền ' + choices.join(' hay ') + ' vào chỗ trống: ' + p[0], a: p[1], o: choices, e: rule + ' Từ đúng: ' + p[0].replace('…', p[1]) + '.' }; }); }
var TV = [
  { n: 'Đọc hiểu đoạn văn ngắn', bank: (function () {
    var P1 = 'Đọc đoạn văn:\n"Nhà Lan có một khu vườn nhỏ. Trong vườn có cây bưởi, cây ổi và một luống rau cải. Sáng nào Lan cũng ra vườn tưới cây cùng ông. Ông bảo: Cây cũng như người, được chăm sóc thì mới lớn nhanh."\n\n';
    var P2 = 'Đọc đoạn văn:\n"Chú gà trống nhà em có bộ lông màu đỏ tía, cái đuôi cong vồng lên như chiếc cầu vồng. Mỗi sáng sớm, chú đứng trên đống rơm, vươn cổ gáy ò ó o để đánh thức cả nhà dậy."\n\n';
    var P3 = 'Đọc đoạn văn:\n"Giờ ra chơi, sân trường thật nhộn nhịp. Các bạn nam đá cầu, các bạn nữ nhảy dây. Dưới gốc cây bàng, mấy bạn ngồi đọc truyện. Tiếng cười nói vang khắp sân."\n\n';
    var P4 = 'Đọc đoạn văn:\n"Mùa hè, bé Hà về quê thăm bà. Bà dẫn Hà ra cánh đồng lúa vàng óng. Gió thổi mát rượi. Tối đến, hai bà cháu ngồi ngoài hiên nghe tiếng ếch kêu và ngắm trăng tròn."\n\n';
    return [
      { q: P1 + 'Trong vườn nhà Lan có những gì?', a: 'Cây bưởi, cây ổi và luống rau cải', o: ['Cây cam, cây chanh', 'Cây xoài và cây mít', 'Hoa hồng và hoa cúc'], e: 'Câu thứ hai: "Trong vườn có cây bưởi, cây ổi và một luống rau cải."' },
      { q: P1 + 'Lan tưới cây cùng ai?', a: 'Ông', o: ['Bố', 'Mẹ', 'Em bé'], e: '"Sáng nào Lan cũng ra vườn tưới cây cùng ông."' },
      { q: P1 + 'Ông bảo cây cũng như gì?', a: 'Như người', o: ['Như con vật', 'Như ngôi nhà', 'Như dòng sông'], e: 'Ông bảo: "Cây cũng như người, được chăm sóc thì mới lớn nhanh."' },
      { q: P2 + 'Bộ lông của chú gà trống màu gì?', a: 'Đỏ tía', o: ['Trắng muốt', 'Đen nhánh', 'Vàng óng'], e: '"…có bộ lông màu đỏ tía."' },
      { q: P2 + 'Cái đuôi của chú gà được so sánh với gì?', a: 'Chiếc cầu vồng', o: ['Cái quạt', 'Ngọn lửa', 'Cánh diều'], e: '"…cái đuôi cong vồng lên như chiếc cầu vồng."' },
      { q: P2 + 'Mỗi sáng chú gà gáy để làm gì?', a: 'Đánh thức cả nhà dậy', o: ['Gọi đàn gà con', 'Đuổi con mèo', 'Xin thóc ăn'], e: '"…vươn cổ gáy ò ó o để đánh thức cả nhà dậy."' },
      { q: P3 + 'Các bạn nữ chơi trò gì?', a: 'Nhảy dây', o: ['Đá cầu', 'Đọc truyện', 'Đá bóng'], e: '"…các bạn nữ nhảy dây."' },
      { q: P3 + 'Mấy bạn ngồi đọc truyện ở đâu?', a: 'Dưới gốc cây bàng', o: ['Trong lớp học', 'Ở thư viện', 'Trên bậc thềm'], e: '"Dưới gốc cây bàng, mấy bạn ngồi đọc truyện."' },
      { q: P3 + 'Từ nào tả sân trường giờ ra chơi?', a: 'Nhộn nhịp', o: ['Vắng vẻ', 'Yên lặng', 'Buồn bã'], e: '"Giờ ra chơi, sân trường thật nhộn nhịp."' },
      { q: P4 + 'Hà về quê vào mùa nào?', a: 'Mùa hè', o: ['Mùa xuân', 'Mùa thu', 'Mùa đông'], e: '"Mùa hè, bé Hà về quê thăm bà."' },
      { q: P4 + 'Cánh đồng lúa có màu gì?', a: 'Vàng óng', o: ['Xanh mướt', 'Đỏ thắm', 'Trắng xoá'], e: '"…cánh đồng lúa vàng óng."' },
      { q: P4 + 'Buổi tối hai bà cháu làm gì?', a: 'Nghe tiếng ếch kêu và ngắm trăng', o: ['Xem ti vi', 'Đi chợ đêm', 'Đọc truyện trong nhà'], e: '"…ngồi ngoài hiên nghe tiếng ếch kêu và ngắm trăng tròn."' }
    ]; })() },
  { n: 'Chính tả: c/k, g/gh, ng/ngh', bank: [].concat(
    ct([['…ái kéo', 'k'], ['…on cá', 'c'], ['…ì cọ', 'k'], ['cái …ẹo', 'k'], ['…ây cầu', 'c'], ['…ể chuyện', 'k'], ['…ua đồng', 'c'], ['…ính mắt', 'k']], ['c', 'k'], 'Viết k trước e, ê, i; viết c trước các âm còn lại.'),
    ct([['cái …ế gỗ', 'gh'], ['…à trống', 'g'], ['…i nhớ', 'gh'], ['…ấu bông', 'g'], ['con …ẹ', 'gh'], ['…ọn gàng', 'g'], ['…é thăm', 'gh']], ['g', 'gh'], 'Viết gh trước e, ê, i; viết g trước các âm còn lại.'),
    ct([['…ỉ ngơi', 'ngh'], ['…ày mai', 'ng'], ['…ệ sĩ', 'ngh'], ['…ôi nhà', 'ng'], ['suy …ĩ', 'ngh'], ['…ựa vằn', 'ng'], ['lắng …e', 'ngh']], ['ng', 'ngh'], 'Viết ngh trước e, ê, i; viết ng trước các âm còn lại.')) },
  { n: 'Chính tả: s/x, ch/tr, r/d/gi', bank: [].concat(
    ct([['hoa …en', 's'], ['…e đạp', 'x'], ['…ân trường', 's'], ['…anh biếc', 'x'], ['quả …oài', 'x'], ['buổi …áng', 's'], ['…ách vở', 's']], ['s', 'x'], 'Hãy đọc to từ và nhớ cách viết đúng.'),
    ct([['…ăng sáng', 'tr'], ['…ú mèo', 'ch'], ['quả …anh', 'ch'], ['cây …e', 'tr'], ['…ạy nhảy', 'ch'], ['con …âu', 'tr'], ['…ường học', 'tr']], ['ch', 'tr'], 'Hãy đọc to từ và nhớ cách viết đúng.'),
    ct([['…a đình', 'gi'], ['cơn …ó', 'gi'], ['…ổ rá', 'r'], ['con …ê', 'd'], ['…ừng cây', 'r'], ['…ạy học', 'd'], ['…ọt mưa', 'gi']], ['r', 'd', 'gi'], 'Hãy đọc to từ và nhớ cách viết đúng.')) },
  { n: 'Từ chỉ sự vật, hoạt động, đặc điểm', bank: (function () {
    var w = { 'sự vật': ['cái bàn', 'cô giáo', 'con mèo', 'quyển sách', 'cây bàng', 'ông mặt trời', 'ngôi nhà', 'chiếc xe đạp'], 'hoạt động': ['chạy', 'đọc', 'viết', 'nhảy dây', 'quét nhà', 'hát', 'tưới cây', 'bơi'], 'đặc điểm': ['xanh biếc', 'cao', 'chăm chỉ', 'ngoan', 'đỏ thắm', 'tròn xoe', 'thơm ngát', 'nhanh nhẹn'] };
    var out = [], K = Object.keys(w);
    K.forEach(function (k) { w[k].forEach(function (x) { out.push({ q: 'Từ "' + x + '" là từ chỉ gì?', a: 'Từ chỉ ' + k, o: K.map(function (z) { return 'Từ chỉ ' + z; }), e: 'Từ chỉ sự vật là tên người, con vật, đồ vật, cây cối… Từ chỉ hoạt động là việc làm. Từ chỉ đặc điểm là màu sắc, hình dáng, tính nết.' }); }); });
    K.forEach(function (k) { for (var i = 0; i < 2; i++) { var c = P(w[k]), oth = K.filter(function (z) { return z !== k; }).map(function (z) { return P(w[z]); }); oth.push(P(w[P(K.filter(function (z) { return z !== k; }))])); out.push({ q: 'Từ nào là từ chỉ ' + k + '?', a: c, o: oth, e: '"' + c + '" là từ chỉ ' + k + '.' }); } });
    return out; })() },
  { n: 'Câu giới thiệu, câu nêu hoạt động, câu nêu đặc điểm', bank: (function () {
    var s = { 'Câu giới thiệu': ['Bố em là bác sĩ.', 'Lan là học sinh lớp 2A.', 'Đây là ngôi trường của em.', 'Mèo Mướp là bạn thân của em.'], 'Câu nêu hoạt động': ['Em đang tưới cây.', 'Các bạn nhảy dây ở sân trường.', 'Mẹ nấu cơm trong bếp.', 'Chú chim hót líu lo trên cành.'], 'Câu nêu đặc điểm': ['Bông hoa hồng rất đỏ.', 'Bạn Nam rất chăm chỉ.', 'Bầu trời xanh trong.', 'Chú mèo nhà em mập mạp.'] };
    var out = []; Object.keys(s).forEach(function (k) { s[k].forEach(function (x) { out.push({ q: 'Câu "' + x + '" thuộc kiểu câu nào?', a: k, o: Object.keys(s), e: 'Câu giới thiệu trả lời câu hỏi "là gì?". Câu nêu hoạt động trả lời "làm gì?". Câu nêu đặc điểm trả lời "thế nào?".' }); }); });
    return out; })() },
  { n: 'Dấu chấm, dấu chấm hỏi, dấu chấm than, dấu phẩy', bank: [['Bạn tên là gì…', '?'], ['Ôi, bông hoa đẹp quá…', '!'], ['Em đi học lúc 6 giờ sáng…', '.'], ['Em có mấy quyển vở…', '?'], ['Chà, con diều bay cao quá…', '!'], ['Hôm nay trời nắng đẹp…', '.'], ['Vườn nhà em có cam… bưởi và ổi.', ','], ['Bạn có thích đọc truyện không…', '?'], ['Trên bàn có sách… vở và bút.', ',']].map(function (p) { return { q: 'Chọn dấu câu thích hợp cho chỗ "…": ' + p[0], a: p[1], o: ['.', '?', '!', ','], e: 'Dấu chấm (.) cuối câu kể; dấu chấm hỏi (?) cuối câu hỏi; dấu chấm than (!) cuối câu bộc lộ cảm xúc; dấu phẩy (,) ngăn cách các từ cùng loại.' }; }) },
  { n: 'Từ cùng nghĩa, từ trái nghĩa', bank: (function () {
    var tr = [['cao', 'thấp'], ['to', 'nhỏ'], ['nóng', 'lạnh'], ['chăm chỉ', 'lười biếng'], ['vui', 'buồn'], ['nhanh', 'chậm'], ['sáng', 'tối'], ['dài', 'ngắn'], ['mới', 'cũ'], ['khoẻ', 'yếu']];
    var cn = [['siêng năng', 'chăm chỉ'], ['to', 'lớn'], ['đẹp', 'xinh'], ['bé', 'nhỏ'], ['bố', 'ba'], ['mẹ', 'má'], ['vui', 'mừng']];
    var all = []; tr.forEach(function (p) { all.push(p[0], p[1]); });
    var out = tr.map(function (p) { return { q: 'Từ trái nghĩa với "' + p[0] + '" là:', a: p[1], o: SH(all.filter(function (x) { return x !== p[0] && x !== p[1]; })).slice(0, 3), e: '"' + p[0] + '" và "' + p[1] + '" có nghĩa trái ngược nhau.' }; });
    cn.forEach(function (p) { out.push({ q: 'Từ cùng nghĩa với "' + p[0] + '" là:', a: p[1], o: SH(all.filter(function (x) { return x !== p[0] && x !== p[1]; })).slice(0, 3), e: '"' + p[0] + '" và "' + p[1] + '" có nghĩa giống nhau.' }); });
    return out; })() },
  { n: 'Viết hoa tên riêng', bank: [['Hà Nội', 'hà nội', 'Hà nội', 'hà Nội'], ['Nguyễn Văn An', 'nguyễn văn an', 'Nguyễn văn an', 'Nguyễn Văn an'], ['sông Hồng', 'sông hồng', 'Sông hồng', 'Sông Hông'], ['Đà Nẵng', 'đà nẵng', 'Đà nẵng', 'đà Nẵng'], ['Trần Thị Mai', 'trần thị mai', 'Trần thị Mai', 'Trần Thị mai'], ['Phú Quốc', 'phú quốc', 'Phú quốc', 'phú Quốc'], ['Hạ Long', 'hạ long', 'Hạ long', 'hạ Long']].map(function (x) { return { q: 'Cách viết nào đúng?', a: x[0], o: x.slice(1), e: 'Tên riêng của người, địa danh phải viết hoa chữ cái đầu của mỗi tiếng: ' + x[0] + '.' }; }) }
];

/* ---------- Tiếng Anh ---------- */
var EN = [
  { n: 'Animals – con vật', w: [['cat', 'con mèo'], ['dog', 'con chó'], ['bird', 'con chim'], ['fish', 'con cá'], ['duck', 'con vịt'], ['chicken', 'con gà'], ['cow', 'con bò'], ['pig', 'con lợn']] },
  { n: 'In the classroom – lớp học', w: [['book', 'quyển sách'], ['pen', 'cái bút mực'], ['pencil', 'bút chì'], ['ruler', 'thước kẻ'], ['bag', 'cái cặp'], ['desk', 'cái bàn học'], ['board', 'cái bảng'], ['eraser', 'cục tẩy']] },
  { n: 'Food and drinks – đồ ăn, đồ uống', w: [['rice', 'cơm'], ['bread', 'bánh mì'], ['milk', 'sữa'], ['apple', 'quả táo'], ['banana', 'quả chuối'], ['egg', 'quả trứng'], ['water', 'nước'], ['cake', 'bánh ngọt']] },
  { n: 'Clothes – quần áo', w: [['shirt', 'áo sơ mi'], ['hat', 'cái mũ'], ['shoes', 'đôi giày'], ['dress', 'váy liền'], ['socks', 'đôi tất'], ['skirt', 'chân váy'], ['jacket', 'áo khoác']] },
  { n: 'Family – gia đình', w: [['father', 'bố'], ['mother', 'mẹ'], ['brother', 'anh / em trai'], ['sister', 'chị / em gái'], ['grandfather', 'ông'], ['grandmother', 'bà'], ['baby', 'em bé']] },
  { n: 'Colours and numbers – màu sắc, con số', w: [['red', 'màu đỏ'], ['blue', 'màu xanh dương'], ['green', 'màu xanh lá'], ['yellow', 'màu vàng'], ['black', 'màu đen'], ['white', 'màu trắng'], ['one', 'số 1'], ['three', 'số 3'], ['five', 'số 5'], ['seven', 'số 7'], ['ten', 'số 10']] },
  { n: 'At home – ở nhà', w: [['bed', 'cái giường'], ['table', 'cái bàn'], ['chair', 'cái ghế'], ['door', 'cửa ra vào'], ['window', 'cửa sổ'], ['kitchen', 'nhà bếp'], ['lamp', 'cái đèn']] },
  { n: 'Mẫu câu hỏi – đáp đơn giản', s: [["What's your name?", 'My name is Nam.', ["I'm seven.", "It's red.", 'Thank you.'], 'Hỏi tên: "What\'s your name?" – trả lời "My name is …".'], ['How old are you?', "I'm seven.", ['My name is Mai.', "It's a book.", 'Goodbye.'], 'Hỏi tuổi: "How old are you?" – trả lời "I\'m … (years old)".'], ["What's this?", "It's a book.", ["I'm fine.", 'Yes, I do.', 'My name is An.'], 'Hỏi đồ vật: "What\'s this?" – trả lời "It\'s a/an …".'], ['What colour is it?', "It's red.", ["It's a pen.", "I'm eight.", 'Hello!'], 'Hỏi màu: "What colour is it?" – trả lời "It\'s + màu".'], ['How are you?', "I'm fine, thank you.", ["I'm seven.", "It's a cat.", 'My name is Ha.'], 'Hỏi thăm sức khoẻ: "How are you?" – trả lời "I\'m fine, thank you."'], ['Do you like milk?', 'Yes, I do.', ["It's blue.", "I'm nine.", 'Good morning.'], 'Hỏi thích: "Do you like …?" – trả lời "Yes, I do." hoặc "No, I don\'t."']] }
];
function enQ(ti) {
  var t = EN[ti];
  if (t.s) { var s = P(t.s); return mc('Chọn câu trả lời đúng cho câu hỏi: "' + s[0] + '"', s[1], s[2], s[3]); }
  var p = P(t.w), oth = t.w.filter(function (x) { return x !== p; });
  if (R(0, 1)) return mc('Từ "' + p[0] + '" có nghĩa là gì?', p[1], SH(oth).slice(0, 3).map(function (x) { return x[1]; }), '"' + p[0] + '" nghĩa là ' + p[1] + '.');
  if (R(0, 2)) return mc('"' + p[1] + '" trong tiếng Anh là:', p[0], SH(oth).slice(0, 3).map(function (x) { return x[0]; }), p[1] + ' – ' + p[0] + '.');
  return fill('Viết từ tiếng Anh nghĩa là "' + p[1] + '":', p[0], p[1] + ' – ' + p[0] + '.');
}

/* ---------- Tự nhiên và Xã hội ---------- */
function bk(list) { return list.map(function (x) { return { q: x[0], a: x[1], o: x[2], e: x[3] || '' }; }); }
var TNXH = [
  { n: 'Gia đình: nghề nghiệp, an toàn khi ở nhà, giữ vệ sinh nhà ở', bank: bk([
    ['Khi ở nhà một mình, có người lạ gõ cửa, em nên làm gì?', 'Không mở cửa, gọi điện báo bố mẹ', ['Mở cửa mời vào nhà', 'Nói cho người lạ biết bố mẹ đi vắng', 'Ra mở cổng xem là ai'], 'Để an toàn, không mở cửa cho người lạ khi ở nhà một mình.'],
    ['Việc làm nào giúp giữ nhà ở sạch sẽ?', 'Quét nhà, lau bàn ghế', ['Vứt rác ra sàn', 'Để quần áo bừa bãi', 'Vẽ lên tường'], 'Quét nhà, lau dọn thường xuyên giúp nhà sạch, phòng bệnh.'],
    ['Thức ăn để lâu ngày, có mùi lạ thì em nên…', 'Không ăn và báo người lớn', ['Ăn hết cho đỡ phí', 'Cho em bé ăn', 'Ăn một chút thử xem'], 'Thức ăn ôi thiu có thể gây ngộ độc.'],
    ['Nghề nào khám và chữa bệnh cho mọi người?', 'Bác sĩ', ['Nông dân', 'Thợ xây', 'Lái xe'], 'Bác sĩ làm việc ở bệnh viện, khám chữa bệnh.'],
    ['Đồ vật nào có thể gây bỏng, em không được tự ý dùng?', 'Ấm nước đang sôi', ['Quyển sách', 'Cái gối', 'Hộp bút'], 'Nước sôi, bếp, bàn là nóng có thể gây bỏng.']]) },
  { n: 'Trường học: hoạt động, an toàn, giữ vệ sinh trường', bank: bk([
    ['Khi chơi ở sân trường, trò chơi nào an toàn?', 'Nhảy dây', ['Trèo cây', 'Đuổi nhau trên cầu thang', 'Ném đá vào nhau'], 'Nhảy dây là trò chơi an toàn, vui khoẻ.'],
    ['Em nên bỏ rác ở đâu?', 'Vào thùng rác', ['Dưới gầm bàn', 'Ra sân trường', 'Vào bồn hoa'], 'Bỏ rác đúng nơi quy định để giữ trường lớp sạch đẹp.'],
    ['Ai là người dạy học sinh ở trường?', 'Thầy cô giáo', ['Bác bảo vệ', 'Cô lao công', 'Bác sĩ'], 'Thầy cô giáo dạy học; bác bảo vệ giữ an toàn; cô lao công giữ vệ sinh.'],
    ['Việc nào giúp lớp học sạch đẹp?', 'Trực nhật, xếp bàn ghế ngay ngắn', ['Viết bậy lên bàn', 'Vứt giấy xuống sàn', 'Dẫm lên ghế']]]) },
  { n: 'Cộng đồng địa phương: mua bán hàng hoá, đường giao thông', bank: bk([
    ['Khi đi bộ trên đường, em đi ở đâu?', 'Trên vỉa hè, phía bên phải', ['Giữa lòng đường', 'Trên làn xe máy', 'Bất cứ chỗ nào'], 'Đi bộ trên vỉa hè; nơi không có vỉa hè thì đi sát mép đường bên phải.'],
    ['Đèn tín hiệu giao thông màu đỏ có nghĩa là gì?', 'Dừng lại', ['Được đi', 'Đi nhanh lên', 'Rẽ trái'], 'Đèn đỏ: dừng lại; đèn vàng: đi chậm lại; đèn xanh: được đi.'],
    ['Nơi mua bán nhiều loại hàng hoá là…', 'Chợ, siêu thị', ['Bệnh viện', 'Trường học', 'Công viên'], 'Chợ, siêu thị, cửa hàng là nơi mua bán hàng hoá.'],
    ['Khi ngồi sau xe máy, em cần…', 'Đội mũ bảo hiểm và ngồi ngay ngắn', ['Đứng lên yên xe', 'Buông tay ra', 'Ngồi quay ngược'], 'Đội mũ bảo hiểm giúp bảo vệ đầu khi đi xe máy.'],
    ['Phương tiện nào đi trên đường thuỷ?', 'Tàu thuỷ', ['Ô tô', 'Máy bay', 'Tàu hoả'], 'Tàu thuỷ, thuyền đi trên sông, biển (đường thuỷ).']]) },
  { n: 'Thực vật và động vật: môi trường sống, bảo vệ', bank: bk([
    ['Con cá sống ở đâu?', 'Dưới nước', ['Trên cạn', 'Trên cây', 'Trong lòng đất'], 'Cá sống dưới nước.'],
    ['Cây sen sống ở đâu?', 'Trong ao, hồ', ['Trên sa mạc', 'Trên núi đá', 'Trên mái nhà'], 'Sen là cây sống dưới nước, trong ao hồ.'],
    ['Con vật nào sống trên cạn?', 'Con hổ', ['Con cá', 'Con tôm', 'Con mực'], 'Hổ sống trong rừng, trên cạn.'],
    ['Việc làm nào giúp bảo vệ cây xanh?', 'Tưới nước, không bẻ cành', ['Ngắt hoa, bẻ cành', 'Khắc tên lên thân cây', 'Đốt lá cây'], 'Chăm sóc, không làm hại cây.'],
    ['Con ếch có thể sống ở đâu?', 'Cả trên cạn và dưới nước', ['Chỉ trên cây', 'Chỉ trong lòng đất', 'Chỉ trên sa mạc'], 'Ếch sống được cả trên cạn và dưới nước.'],
    ['Việc làm nào giúp bảo vệ động vật?', 'Không bắt chim, không phá tổ chim', ['Bắn chim bằng súng cao su', 'Bắt cá bằng điện', 'Phá rừng'], 'Bảo vệ môi trường sống của con vật.']]) },
  { n: 'Con người và sức khoẻ: cơ quan vận động, hô hấp, bài tiết nước tiểu', bank: bk([
    ['Cơ quan nào giúp chúng ta thở?', 'Cơ quan hô hấp', ['Cơ quan vận động', 'Cơ quan bài tiết nước tiểu', 'Cơ quan tiêu hoá'], 'Cơ quan hô hấp gồm mũi, khí quản, phế quản và phổi.'],
    ['Bộ phận nào giúp cơ thể cử động được?', 'Xương và cơ', ['Phổi', 'Thận', 'Mũi'], 'Xương và cơ là cơ quan vận động.'],
    ['Cơ quan bài tiết nước tiểu gồm: thận, ống dẫn nước tiểu, bóng đái và…', 'ống đái', ['phổi', 'tim', 'dạ dày'], 'Thận lọc máu tạo nước tiểu, nước tiểu đi xuống bóng đái rồi thải ra qua ống đái.'],
    ['Để bảo vệ cơ quan hô hấp, em nên…', 'Đeo khẩu trang khi ra đường nhiều bụi', ['Chơi ở nơi nhiều khói bụi', 'Ở trong phòng kín có khói', 'Đốt rác gần nhà'], 'Khẩu trang ngăn bụi vào mũi, họng.'],
    ['Uống đủ nước mỗi ngày giúp bảo vệ cơ quan nào?', 'Cơ quan bài tiết nước tiểu', ['Cơ quan vận động', 'Mắt', 'Tai'], 'Uống đủ nước, không nhịn tiểu giúp thận khoẻ.'],
    ['Ngồi học sai tư thế lâu ngày có thể làm…', 'Cong vẹo cột sống', ['Khoẻ phổi hơn', 'Cao nhanh hơn', 'Đẹp da hơn'], 'Ngồi thẳng lưng khi học để bảo vệ xương.']]) },
  { n: 'Trái Đất và bầu trời: thời tiết, thiên tai, các mùa', bank: bk([
    ['Khi trời có sấm sét, em nên…', 'Vào trong nhà, không đứng dưới gốc cây', ['Ra đồng chơi', 'Đứng dưới gốc cây to', 'Đi tắm sông'], 'Sét dễ đánh vào cây cao và nơi trống trải.'],
    ['Thời tiết nắng nóng, em cần…', 'Đội mũ, uống nhiều nước', ['Chơi ngoài nắng thật lâu', 'Mặc áo ấm', 'Không uống nước'], 'Đội mũ và uống nước để không bị say nắng.'],
    ['Bão, lũ lụt, sạt lở đất được gọi chung là…', 'Thiên tai', ['Thời tiết đẹp', 'Lễ hội', 'Mùa xuân'], 'Thiên tai gây nguy hiểm cho con người và nhà cửa.'],
    ['Mặt Trời mọc ở hướng nào?', 'Hướng đông', ['Hướng tây', 'Hướng nam', 'Hướng bắc'], 'Mặt Trời mọc ở hướng đông và lặn ở hướng tây.'],
    ['Trời lạnh, em nên mặc…', 'Áo ấm, đội mũ len, đi tất', ['Áo cộc tay', 'Quần đùi', 'Không mặc áo khoác'], 'Giữ ấm cơ thể khi trời lạnh.']]) }
];
var DD = [
  { n: 'Quý trọng thời gian', bank: bk([['Bạn nào biết quý trọng thời gian?', 'Nam làm bài xong rồi mới đi chơi', ['Hoa xem ti vi đến khuya', 'Minh ngủ dậy muộn nên đi học trễ', 'Lan để đến sát giờ mới soạn sách vở'], 'Biết sắp xếp công việc hợp lí là quý trọng thời gian.'], ['Em nên làm gì để không đi học muộn?', 'Ngủ sớm, dậy đúng giờ', ['Thức khuya xem điện thoại', 'Chờ mẹ gọi nhiều lần mới dậy', 'Vừa đi vừa chơi'], 'Ngủ sớm, dậy đúng giờ giúp em không bị muộn.']]) },
  { n: 'Nhận lỗi và sửa lỗi', bank: bk([['Em lỡ làm vỡ cốc của mẹ. Em nên…', 'Nhận lỗi với mẹ', ['Giấu mảnh vỡ đi', 'Đổ lỗi cho em bé', 'Im lặng không nói'], 'Dũng cảm nhận lỗi và sửa lỗi là việc làm tốt.'], ['Khi làm sai, em nên nói câu nào?', 'Con xin lỗi, lần sau con sẽ cẩn thận hơn', ['Không phải tại con', 'Tại bạn ấy', 'Kệ nó'], 'Xin lỗi và hứa sửa lỗi.']]) },
  { n: 'Bảo quản đồ dùng cá nhân và gia đình', bank: bk([['Việc làm nào là bảo quản đồ dùng học tập?', 'Bọc sách vở, cất bút vào hộp', ['Vẽ bậy vào sách', 'Bẻ thước kẻ', 'Để cặp sách dưới nền ướt'], 'Giữ gìn đồ dùng giúp đồ bền, đẹp.'], ['Chơi xong đồ chơi, em nên…', 'Cất gọn vào chỗ cũ', ['Để bừa ra nhà', 'Vứt ra sân', 'Cho vào thùng rác'], 'Cất gọn sau khi dùng.']]) },
  { n: 'Kính trọng thầy cô, yêu quý bạn bè', bank: bk([['Gặp thầy cô giáo, em nên…', 'Lễ phép chào thầy cô', ['Quay đi chỗ khác', 'Chạy vụt qua', 'Gọi trống không'], 'Chào hỏi lễ phép thể hiện sự kính trọng.'], ['Trong giờ học, muốn phát biểu em cần…', 'Giơ tay xin phép', ['Nói to ngay lập tức', 'Đứng lên bục giảng', 'Nói chuyện riêng'], 'Giơ tay và chờ cô cho phép.'], ['Bạn bị ngã trên sân trường, em nên…', 'Đỡ bạn dậy và báo thầy cô', ['Đứng cười bạn', 'Bỏ đi chỗ khác', 'Trêu bạn'], 'Giúp đỡ bạn khi bạn gặp khó khăn.'], ['Có bạn mới chuyển đến lớp, em nên…', 'Làm quen, rủ bạn cùng chơi', ['Không chơi với bạn', 'Trêu chọc bạn', 'Giấu đồ của bạn'], 'Thân thiện với bạn mới.']]) },
  { n: 'Thể hiện cảm xúc bản thân', bank: bk([['Khi tức giận, cách nào giúp em bình tĩnh lại?', 'Hít thở sâu và đếm từ 1 đến 10', ['Ném đồ đạc', 'La hét thật to', 'Đánh bạn'], 'Hít thở sâu giúp em bình tĩnh.'], ['Khi vui vì được điểm tốt, em có thể…', 'Chia sẻ niềm vui với bố mẹ', ['Chê bạn bị điểm kém', 'Khoe khoang, trêu bạn', 'Xé bài của bạn'], 'Chia sẻ niềm vui nhưng không làm bạn buồn.']]) },
  { n: 'Tìm kiếm sự hỗ trợ', bank: bk([['Khi bị lạc ở chỗ đông người, em nên…', 'Đứng yên, nhờ chú bảo vệ hoặc công an giúp', ['Đi theo người lạ cho kẹo', 'Chạy lung tung tìm bố mẹ', 'Ra đường lớn một mình'], 'Nhờ người có trách nhiệm giúp và nhớ số điện thoại của bố mẹ.'], ['Gặp bài khó không làm được, em nên…', 'Hỏi thầy cô hoặc bố mẹ', ['Bỏ trống, không làm', 'Chép bài của bạn', 'Xé vở'], 'Biết hỏi khi cần giúp đỡ.']]) },
  { n: 'Tuân thủ quy định nơi công cộng', bank: bk([['Ở thư viện, em cần…', 'Giữ trật tự, nói nhỏ', ['Chạy nhảy', 'Nói to', 'Ăn quà, xả rác'], 'Giữ yên lặng để mọi người đọc sách.'], ['Khi xếp hàng, em nên…', 'Xếp hàng theo thứ tự', ['Chen lên trước', 'Đẩy người khác', 'Đứng ngang hàng'], 'Xếp hàng trật tự, lần lượt.'], ['Đi chơi công viên, em nên…', 'Bỏ rác đúng nơi quy định', ['Ngắt hoa', 'Giẫm lên cỏ có biển cấm', 'Viết lên ghế đá'], 'Giữ gìn nơi công cộng sạch đẹp.']]) }
];


/* ================== MỞ RỘNG NGÂN HÀNG CÂU HỎI ================== */
function add(list, extra) { list.bank = list.bank.concat(extra); }
function addG(i, gens, words) { TOAN[i].g = TOAN[i].g.concat(gens); if (words) TOAN[i].w = TOAN[i].w.concat(words); }
function docso2(n) { var t = Math.floor(n / 10), u = n % 10; if (t === 1) return 'mười' + (u === 0 ? '' : u === 5 ? ' lăm' : ' ' + DG[u]); return DG[t] + ' mươi' + (u === 0 ? '' : u === 1 ? ' mốt' : u === 4 ? ' tư' : u === 5 ? ' lăm' : ' ' + DG[u]); }

/* bài toán có lời văn: nhiều bối cảnh hơn */
var WPC = [
  { x: 'con chim', add: 'Trên cành có {a} con chim, có thêm {b} con chim bay đến. Hỏi trên cành có tất cả bao nhiêu con chim?', sub: 'Trên cành có {a} con chim, có {b} con chim bay đi. Hỏi trên cành còn lại bao nhiêu con chim?', la: 'Trên cành có tất cả số con chim là:', ls: 'Trên cành còn lại số con chim là:' },
  { x: 'bạn', add: 'Lớp 2A có {a} bạn nam và {b} bạn nữ. Hỏi lớp 2A có tất cả bao nhiêu bạn?', sub: 'Lớp 2A có {a} bạn, trong đó có {b} bạn nam. Hỏi lớp 2A có bao nhiêu bạn nữ?', la: 'Lớp 2A có tất cả số bạn là:', ls: 'Lớp 2A có số bạn nữ là:' },
  { x: 'quả trứng', add: 'Đàn gà nhà bà đẻ được {a} quả trứng vào buổi sáng và {b} quả trứng vào buổi chiều. Hỏi cả ngày đàn gà đẻ được bao nhiêu quả trứng?', sub: 'Rổ có {a} quả trứng, mẹ lấy ra {b} quả để làm bánh. Hỏi rổ còn lại bao nhiêu quả trứng?', la: 'Cả ngày đàn gà đẻ được số quả trứng là:', ls: 'Rổ còn lại số quả trứng là:' },
  { x: 'cây', add: 'Tổ Một trồng được {a} cây, tổ Hai trồng được {b} cây. Hỏi cả hai tổ trồng được bao nhiêu cây?', sub: 'Vườn trường có {a} cây, trong đó có {b} cây bàng. Hỏi vườn trường có bao nhiêu cây không phải cây bàng?', la: 'Cả hai tổ trồng được số cây là:', ls: 'Số cây không phải cây bàng là:' },
  { x: 'trang', add: 'Hôm qua Mai đọc được {a} trang sách, hôm nay Mai đọc được {b} trang. Hỏi cả hai ngày Mai đọc được bao nhiêu trang sách?', sub: 'Quyển truyện có {a} trang, Mai đã đọc {b} trang. Hỏi Mai còn phải đọc bao nhiêu trang nữa?', la: 'Cả hai ngày Mai đọc được số trang là:', ls: 'Mai còn phải đọc số trang là:' },
  { x: 'con vịt', add: 'Dưới ao có {a} con vịt, trên bờ có {b} con vịt. Hỏi có tất cả bao nhiêu con vịt?', sub: 'Đàn vịt có {a} con, có {b} con đã lên bờ. Hỏi dưới ao còn bao nhiêu con vịt?', la: 'Có tất cả số con vịt là:', ls: 'Dưới ao còn lại số con vịt là:' },
  { x: 'cái bánh', add: 'Mẹ làm {a} cái bánh nhân đậu và {b} cái bánh nhân thịt. Hỏi mẹ làm tất cả bao nhiêu cái bánh?', sub: 'Mẹ làm {a} cái bánh, cả nhà đã ăn {b} cái. Hỏi còn lại bao nhiêu cái bánh?', la: 'Mẹ làm tất cả số cái bánh là:', ls: 'Còn lại số cái bánh là:' },
  { x: 'quả bóng', add: 'Cửa hàng có {a} quả bóng xanh và {b} quả bóng đỏ. Hỏi cửa hàng có tất cả bao nhiêu quả bóng?', sub: 'Cửa hàng có {a} quả bóng, đã bán {b} quả. Hỏi cửa hàng còn lại bao nhiêu quả bóng?', la: 'Cửa hàng có tất cả số quả bóng là:', ls: 'Cửa hàng còn lại số quả bóng là:' }
];
var wpBase = wp;
wp = function (op, a, b, x) {
  if ((op === 'add' || op === 'sub') && R(0, 1)) {
    var c = P(WPC), q = c[op].replace('{a}', a).replace('{b}', b), res = op === 'add' ? a + b : a - b;
    return fill(q, res, (op === 'add' ? 'Gộp lại, "tất cả" thì làm phép cộng.' : 'Bớt đi, "còn lại" thì làm phép trừ.') + '\nBài giải\n' + (op === 'add' ? c.la : c.ls) + '\n' + a + (op === 'add' ? ' + ' : ' - ') + b + ' = ' + res + ' (' + c.x + ')\nĐáp số: ' + res + ' ' + c.x + '.');
  }
  return wpBase(op, a, b, x);
};

/* Chủ đề 1 */
addG(0, [
  function () { var n = R(10, 99); return mc('Số "' + docso2(n) + '" viết là:', n, [Math.floor(n / 10) + (n % 10) * 10 === n ? n + 1 : Math.floor(n / 10) + (n % 10) * 10, n + 10 > 99 ? n - 10 : n + 10, n + 1 > 99 ? n - 1 : n + 1], 'Đọc chục trước, đơn vị sau: ' + docso2(n) + ' = ' + n + '.'); },
  function () { return P([fill('Số lớn nhất có hai chữ số là số nào?', 99, 'Số có hai chữ số lớn nhất là 99.'), fill('Số bé nhất có hai chữ số là số nào?', 10, 'Số có hai chữ số bé nhất là 10.'), fill('Số tròn chục lớn nhất có hai chữ số là số nào?', 90, 'Các số tròn chục: 10, 20, …, 90. Lớn nhất là 90.')]); },
  function () { var t = R(1, 8), u = R(1, 9), n = t * 10 + u; return fill('Số tròn chục liền sau của ' + n + ' là số nào?', (t + 1) * 10, n + ' nằm giữa ' + t * 10 + ' và ' + (t + 1) * 10 + ', nên số tròn chục liền sau là ' + (t + 1) * 10 + '.'); },
  function () { return P([mc('Trong phép cộng 25 + 14 = 39, số 39 được gọi là gì?', 'Tổng', ['Số hạng', 'Hiệu', 'Số trừ'], '25 và 14 là số hạng, 39 là tổng.'), mc('Trong phép trừ 48 - 15 = 33, số 33 được gọi là gì?', 'Hiệu', ['Tổng', 'Số bị trừ', 'Số trừ'], '48 là số bị trừ, 15 là số trừ, 33 là hiệu.'), mc('Trong phép trừ 48 - 15 = 33, số 48 được gọi là gì?', 'Số bị trừ', ['Số trừ', 'Hiệu', 'Tổng'], '48 là số bị trừ, 15 là số trừ, 33 là hiệu.')]); },
  function () { var a = R(1, 9), b = a * 10 + P([-10, 0, 10]); if (b <= 0) b = a * 10; var s = a * 10 > b ? '>' : a * 10 < b ? '<' : '='; return mc('Chọn dấu thích hợp: ' + a + ' dm … ' + b + ' cm', s, ['>', '<', '='], a + ' dm = ' + a * 10 + ' cm, so với ' + b + ' cm ta được dấu ' + s + '.'); },
  function () { var a = R(1, 6), b = R(1, 9 - a); return fill(a + ' dm + ' + b + ' dm = … dm', a + b, 'Cộng các số rồi viết đơn vị dm.'); },
  function () { var au = R(2, 9), bu = R(0, au), at = R(2, 9), bt = R(1, at - 1), a = at * 10 + au, b = bt * 10 + bu; return fill(a + ' - ' + b + ' = ?', a - b, 'Trừ hàng đơn vị: ' + au + ' - ' + bu + ' = ' + (au - bu) + '. Trừ hàng chục: ' + at + ' - ' + bt + ' = ' + (at - bt) + '.'); }
]);
/* Chủ đề 2 */
addG(1, [
  function () { var a = R(2, 9), b = R(Math.max(2, 11 - a), 9); return fill(a + ' + … = ' + (a + b), b, 'Lấy ' + (a + b) + ' - ' + a + ' = ' + b + '.'); },
  function () { var s = R(11, 18), b = R(s - 9, 9); return fill(s + ' - … = ' + (s - b), b, 'Lấy ' + s + ' - ' + (s - b) + ' = ' + b + '.'); },
  function () { var a = R(2, 9), b = R(Math.max(2, 11 - a), 9), c = R(10, 18), s = a + b > c ? '>' : a + b < c ? '<' : '='; return mc('Chọn dấu thích hợp: ' + a + ' + ' + b + ' … ' + c, s, ['>', '<', '='], a + ' + ' + b + ' = ' + (a + b) + ', so với ' + c + ' ta được dấu ' + s + '.'); },
  function () { var a = R(6, 9), b = R(11 - a, 9), c = R(1, 3); return fill(a + ' + ' + b + ' - ' + c + ' = ?', a + b - c, 'Tính từ trái sang phải: ' + a + ' + ' + b + ' = ' + (a + b) + ', ' + (a + b) + ' - ' + c + ' = ' + (a + b - c) + '.'); }
]);
/* Chủ đề 3 */
addG(2, [
  function () { var a = R(2, 5), b = R(1, 4); return fill('Cân thăng bằng: đĩa bên trái có quả bí, đĩa bên phải có quả cân ' + a + ' kg và quả cân ' + b + ' kg. Quả bí nặng mấy ki-lô-gam?', a + b, 'Cân thăng bằng nên quả bí nặng bằng hai quả cân: ' + a + ' + ' + b + ' = ' + (a + b) + ' (kg).'); },
  function () { var a = R(1, 5), b = R(1, 5); return fill('Bình có ' + a + ' l nước. Mẹ rót thêm ' + b + ' l nữa. Bình có tất cả bao nhiêu lít nước?', a + b, a + ' + ' + b + ' = ' + (a + b) + ' (l).'); },
  function () { var a = R(2, 9), b = R(2, 9); while (b === a) b = R(2, 9); return mc('Túi cam nặng ' + a + ' kg, túi táo nặng ' + b + ' kg. Túi nào nhẹ hơn?', a < b ? 'Túi cam' : 'Túi táo', ['Túi cam', 'Túi táo', 'Hai túi nặng bằng nhau'], 'So sánh: số ki-lô-gam nhỏ hơn thì nhẹ hơn.'); },
  function () { var a = R(10, 50), b = R(2, 9); return fill(a + ' kg - ' + b + ' kg = … kg', a - b, a + ' - ' + b + ' = ' + (a - b) + ', viết thêm đơn vị kg.'); },
  function () { return P([mc('Em muốn biết con gà nặng bao nhiêu thì dùng gì?', 'Cái cân', ['Cái thước kẻ', 'Cái ca 1 lít', 'Đồng hồ'], 'Dùng cân để đo khối lượng.'), mc('Em muốn biết cái xô chứa được bao nhiêu nước thì dùng gì?', 'Ca 1 lít', ['Cái cân', 'Thước kẻ', 'Đồng hồ'], 'Dùng ca 1 lít để đong nước.')]); }
]);
/* Chủ đề 4 */
addG(3, [
  function () { var n = nums100c(); return fill('… + ' + n[1] + ' = ' + (n[0] + n[1]), n[0], 'Số hạng chưa biết = tổng - số hạng kia: ' + (n[0] + n[1]) + ' - ' + n[1] + ' = ' + n[0] + '.'); },
  function () { var n = nums100b(); return fill(n[0] + ' - … = ' + (n[0] - n[1]), n[1], 'Số trừ = số bị trừ - hiệu: ' + n[0] + ' - ' + (n[0] - n[1]) + ' = ' + n[1] + '.'); },
  function () { var n = nums100c(), c = n[0] + n[1] + P([-5, 0, 3, 7]), s = n[0] + n[1] > c ? '>' : n[0] + n[1] < c ? '<' : '='; return mc('Chọn dấu thích hợp: ' + n[0] + ' + ' + n[1] + ' … ' + c, s, ['>', '<', '='], n[0] + ' + ' + n[1] + ' = ' + (n[0] + n[1]) + ', nên ' + (n[0] + n[1]) + ' ' + s + ' ' + c + '.'); },
  function () { var a = R(1, 9) * 10, b = R(1, 9); return fill(a + ' - ' + b + ' = ?', a - b, 'Đặt tính: 0 không trừ được ' + b + ', lấy 10 - ' + b + ' = ' + (10 - b) + ', viết ' + (10 - b) + ' nhớ 1; ' + a / 10 + ' - 1 = ' + (a / 10 - 1) + '. Vậy ' + a + ' - ' + b + ' = ' + (a - b) + '.'); }
]);
/* Chủ đề 5 */
addG(4, [
  function () { var k = R(2, 5), L = 'ABCDEF'.slice(0, k + 1); return fill('Đường gấp khúc ' + L + ' gồm mấy đoạn thẳng?', k, 'Đường gấp khúc ' + L + ' có ' + (k + 1) + ' điểm nên có ' + k + ' đoạn thẳng.'); },
  function () { var a = R(2, 9), b = R(2, 9); return fill('Ba điểm A, B, C thẳng hàng, B ở giữa. Đoạn AB dài ' + a + ' cm, đoạn BC dài ' + b + ' cm. Đoạn AC dài bao nhiêu xăng-ti-mét?', a + b, 'AC = AB + BC = ' + a + ' + ' + b + ' = ' + (a + b) + ' (cm).'); },
  function () { return P([mc('Mép của cái thước kẻ là đường gì?', 'Đường thẳng', ['Đường cong', 'Đường gấp khúc', 'Hình tròn'], 'Mép thước kẻ thẳng tắp.'), mc('Cầu vồng có dạng đường gì?', 'Đường cong', ['Đường thẳng', 'Đường gấp khúc', 'Đoạn thẳng'], 'Cầu vồng cong như hình vòng cung.'), mc('Hình tứ giác có mấy đỉnh?', '4 đỉnh', ['3 đỉnh', '5 đỉnh', '2 đỉnh'], 'Tứ giác có 4 đỉnh, 4 cạnh.'), mc('Hình tam giác có mấy đỉnh?', '3 đỉnh', ['4 đỉnh', '2 đỉnh', '5 đỉnh'], 'Tam giác có 3 đỉnh, 3 cạnh.'), mc('Mặt bàn học hình chữ nhật có dạng hình gì?', 'Hình tứ giác', ['Hình tam giác', 'Hình tròn', 'Đường gấp khúc'], 'Hình chữ nhật có 4 cạnh nên là một hình tứ giác.')]); },
  function () { var a = R(5, 9), b = R(2, a - 1); return fill('Một sợi dây dài ' + a + ' dm. Bố cắt đi ' + b + ' dm. Sợi dây còn lại dài bao nhiêu đề-xi-mét?', a - b, a + ' - ' + b + ' = ' + (a - b) + ' (dm).'); }
]);
/* Chủ đề 6 */
addG(5, [
  function () { var h = R(1, 8), k = R(1, 4); return fill('Bây giờ là ' + h + ' giờ. Sau ' + k + ' giờ nữa là mấy giờ?', h + k, h + ' + ' + k + ' = ' + (h + k) + '. Vậy là ' + (h + k) + ' giờ.'); },
  function () { var h = R(1, 11); return mc('Kim ngắn gần đến số ' + (h + 1) + ', kim dài chỉ số 9. Đồng hồ chỉ mấy giờ?', h + ' giờ 45 phút', [h + ' giờ 9 phút', (h + 1) + ' giờ 45 phút', '9 giờ ' + h + ' phút'], 'Kim dài chỉ số 9 là 45 phút. Kim ngắn chưa đến số ' + (h + 1) + ' nên vẫn là ' + h + ' giờ 45 phút.'); },
  function () { var D = ['thứ Hai', 'thứ Ba', 'thứ Tư', 'thứ Năm', 'thứ Sáu', 'thứ Bảy', 'Chủ nhật'], i = R(0, 6); return R(0, 1) ? mc('Hôm nay là ' + D[i] + '. Ngày mai là thứ mấy?', D[(i + 1) % 7], D, 'Sau ' + D[i] + ' là ' + D[(i + 1) % 7] + '.') : mc('Hôm nay là ' + D[i] + '. Hôm qua là thứ mấy?', D[(i + 6) % 7], D, 'Trước ' + D[i] + ' là ' + D[(i + 6) % 7] + '.'); },
  function () { return P([mc('Ngày 1 tháng 6 là ngày gì?', 'Ngày Quốc tế Thiếu nhi', ['Ngày Nhà giáo Việt Nam', 'Ngày Tết Trung thu', 'Ngày Quốc khánh'], '1/6 là Ngày Quốc tế Thiếu nhi.'), mc('Ngày 20 tháng 11 là ngày gì?', 'Ngày Nhà giáo Việt Nam', ['Ngày Quốc tế Thiếu nhi', 'Ngày Quốc khánh', 'Ngày Tết Dương lịch'], '20/11 là Ngày Nhà giáo Việt Nam.'), mc('Ngày 2 tháng 9 là ngày gì?', 'Ngày Quốc khánh', ['Ngày Nhà giáo Việt Nam', 'Ngày Quốc tế Thiếu nhi', 'Ngày Tết Trung thu'], '2/9 là Ngày Quốc khánh nước Việt Nam.')]); },
  function () { var m = P([15, 30]); return fill('Em ra khỏi nhà lúc 6 giờ 30 phút và đến trường lúc 6 giờ ' + (30 + m) + ' phút. Em đi hết bao nhiêu phút?', m, (30 + m) + ' - 30 = ' + m + ' (phút).'); }
]);
/* Chủ đề 8 */
addG(7, [
  function () { var a = P([2, 5]), b = R(2, 10); return fill(a + ' × … = ' + a * b, b, 'Nhẩm bảng nhân ' + a + ': ' + a + ' × ' + b + ' = ' + a * b + '.'); },
  function () { var a = P([2, 5]), b = R(2, 10); return mc('Chọn dấu thích hợp: ' + a + ' × ' + b + ' … ' + b + ' × ' + a, '=', ['>', '<', '='], 'Đổi chỗ các thừa số thì tích không thay đổi.'); },
  function () { var b = R(2, 9); return fill('Mỗi bàn tay có 5 ngón. Hỏi ' + b + ' bàn tay có bao nhiêu ngón?', 5 * b, '5 × ' + b + ' = ' + 5 * b + ' (ngón tay).'); },
  function () { var b = R(2, 8); return fill('Có ' + 5 * b + ' bạn chia đều thành các nhóm, mỗi nhóm 5 bạn. Hỏi có mấy nhóm?', b, Math.round(5 * b) + ' : 5 = ' + b + ' (nhóm).'); },
  function () { var a = P([2, 5]), b = R(2, 10), c = a * b + P([-2, 0, 3]), s = a * b > c ? '>' : a * b < c ? '<' : '='; return mc('Chọn dấu thích hợp: ' + a + ' × ' + b + ' … ' + c, s, ['>', '<', '='], a + ' × ' + b + ' = ' + a * b + ', nên ' + a * b + ' ' + s + ' ' + c + '.'); }
], [
  function () { var b = R(2, 9); return fill('Mỗi túi có 2 kg gạo. Hỏi ' + b + ' túi như thế có bao nhiêu ki-lô-gam gạo?', 2 * b, 'Bài giải\n' + b + ' túi có số ki-lô-gam gạo là:\n2 × ' + b + ' = ' + 2 * b + ' (kg)\nĐáp số: ' + 2 * b + ' kg.'); },
  function () { var b = R(2, 8); return fill('Có ' + 2 * b + ' quả cam xếp đều vào các đĩa, mỗi đĩa 2 quả. Hỏi xếp được mấy đĩa?', b, 'Bài giải\nSố đĩa xếp được là:\n' + 2 * b + ' : 2 = ' + b + ' (đĩa)\nĐáp số: ' + b + ' đĩa.'); }
]);
/* Chủ đề 9 */
TOAN[8].bank = TOAN[8].bank.concat([['Quả cam có dạng gần giống khối gì?', 'Khối cầu'], ['Cái trống có dạng khối gì?', 'Khối trụ'], ['Viên pin có dạng khối gì?', 'Khối trụ'], ['Quả bóng bàn có dạng khối gì?', 'Khối cầu'], ['Hộp quà hình hộp có dạng khối gì?', 'Khối hộp chữ nhật'], ['Khối rubik có dạng khối gì?', 'Khối lập phương'], ['Viên đá lạnh hình vuông có dạng khối gì?', 'Khối lập phương'], ['Quyển sách có dạng khối gì?', 'Khối hộp chữ nhật'], ['Ống nước có dạng khối gì?', 'Khối trụ'], ['Quả dưa hấu tròn có dạng gần giống khối gì?', 'Khối cầu']].map(function (x) { return { q: x[0], a: x[1], o: ['Khối cầu', 'Khối trụ', 'Khối hộp chữ nhật', 'Khối lập phương'], e: 'Khối cầu tròn đều như quả bóng; khối trụ có hai mặt tròn ở hai đầu như lon nước.' }; }), [
  { q: 'Khối nào có thể lăn được về mọi phía?', a: 'Khối cầu', o: ['Khối trụ', 'Khối hộp chữ nhật', 'Khối lập phương'], e: 'Khối cầu tròn đều nên lăn được về mọi phía.' },
  { q: 'Khối trụ có mấy mặt hình tròn?', a: '2 mặt', o: ['1 mặt', '3 mặt', 'Không có mặt nào'], e: 'Khối trụ có 2 mặt tròn ở hai đầu.' }
]);
/* Chủ đề 10 */
addG(9, [
  function () { return P([fill('Số lớn nhất có ba chữ số là số nào?', 999, 'Số có ba chữ số lớn nhất là 999.'), fill('Số bé nhất có ba chữ số là số nào?', 100, 'Số có ba chữ số bé nhất là 100.'), mc('Số 1000 đọc là:', 'Một nghìn', ['Một trăm', 'Mười nghìn', 'Một trăm nghìn'], '1000 đọc là một nghìn; 10 trăm bằng 1 nghìn.')]); },
  function () { var h = R(1, 8); return fill('Số tròn trăm liền sau của ' + h * 100 + ' là số nào?', (h + 1) * 100, 'Các số tròn trăm: 100, 200, …, 900, 1000.'); },
  function () { var n = R(111, 999), h = Math.floor(n / 100), t = Math.floor(n / 10) % 10, u = n % 10; var k = R(0, 2), d = [h, t, u][k], name = ['hàng trăm', 'hàng chục', 'hàng đơn vị'][k]; if (h === t || t === u || h === u) return fill('Số ' + n + ' gồm mấy trăm?', h, n + ' gồm ' + h + ' trăm, ' + t + ' chục, ' + u + ' đơn vị.'); return mc('Chữ số ' + d + ' trong số ' + n + ' thuộc hàng nào?', name, ['hàng trăm', 'hàng chục', 'hàng đơn vị'], n + ': ' + h + ' ở hàng trăm, ' + t + ' ở hàng chục, ' + u + ' ở hàng đơn vị.'); },
  function () { var a = uniq([R(100, 999), R(100, 999), R(100, 999)]); if (a.length < 3) a = [215, 251, 512]; var s = a.slice().sort(function (x, y) { return x - y; }); return mc('Các số ' + a.join(', ') + ' xếp theo thứ tự từ bé đến lớn là:', s.join(', '), [s.slice().reverse().join(', '), [s[1], s[0], s[2]].join(', '), [s[0], s[2], s[1]].join(', ')], 'So sánh hàng trăm trước, rồi hàng chục, hàng đơn vị.'); },
  function () { var n = R(101, 999); return fill('Số liền trước của ' + n + ' là số nào?', n - 1, n + ' - 1 = ' + (n - 1) + '.'); }
]);
/* Chủ đề 11 */
addG(10, [
  function () { return P([mc('Chiếc bút chì dài khoảng 15 …', 'cm', ['m', 'km', 'kg'], 'Đồ vật nhỏ đo bằng xăng-ti-mét.'), mc('Cột cờ ở sân trường cao khoảng 10 …', 'm', ['cm', 'km', 'l'], 'Vật cao lớn đo bằng mét.'), mc('Gang tay của em dài khoảng 1 …', 'dm', ['m', 'km', 'kg'], 'Gang tay của trẻ em dài khoảng 1 đề-xi-mét.'), mc('Bạn Lan cao khoảng 120 …', 'cm', ['m', 'km', 'dm'], 'Chiều cao của em đo bằng xăng-ti-mét.')]); },
  function () { var a = R(10, 60), b = R(5, 35); return fill(a + ' m + ' + b + ' m = … m', a + b, a + ' + ' + b + ' = ' + (a + b) + ', viết thêm đơn vị m.'); },
  function () { var a = P([200, 300, 500]), b = P([100, 200, 300]); return fill('Một quyển vở giá ' + a + ' đồng, một cái thước giá ' + b + ' đồng. Mua cả hai thứ hết bao nhiêu tiền?', a + b, a + ' + ' + b + ' = ' + (a + b) + ' (đồng).'); },
  function () { return P([mc('Tờ tiền nào có mệnh giá lớn nhất?', '1000 đồng', ['500 đồng', '200 đồng', '100 đồng'], '1000 > 500 > 200 > 100.'), fill('Tờ 1000 đồng đổi được mấy tờ 500 đồng?', 2, '500 + 500 = 1000.'), fill('Tờ 200 đồng đổi được mấy tờ 100 đồng?', 2, '100 + 100 = 200.')]); }
]);
/* Chủ đề 12 */
addG(11, [
  function () { var a = R(100, 600), b = R(100, 999 - a); return fill('… - ' + b + ' = ' + a, a + b, 'Số bị trừ = hiệu + số trừ: ' + a + ' + ' + b + ' = ' + (a + b) + '.'); },
  function () { var a = R(100, 800), b = R(10, 999 - a); return mcn(a + ' + ' + b + ' = ?', a + b, a + ' + ' + b + ' = ' + (a + b) + '.'); },
  function () { var a = R(300, 999), b = R(100, a - 100), c = a - b + P([-20, 0, 15]), s = a - b > c ? '>' : a - b < c ? '<' : '='; return mc('Chọn dấu thích hợp: ' + a + ' - ' + b + ' … ' + c, s, ['>', '<', '='], a + ' - ' + b + ' = ' + (a - b) + ', nên ' + (a - b) + ' ' + s + ' ' + c + '.'); },
  function () { var a = R(2, 9) * 100, b = R(1, a / 100 - 1) * 100; return fill(a + ' - ' + b + ' = ?', a - b, a / 100 + ' trăm - ' + b / 100 + ' trăm = ' + (a - b) / 100 + ' trăm.'); }
], [
  function () { var a = R(150, 500), b = R(100, 400); return fill('Thư viện có ' + a + ' quyển truyện và ' + b + ' quyển sách khoa học. Hỏi thư viện có tất cả bao nhiêu quyển?', a + b, 'Bài giải\nThư viện có tất cả số quyển là:\n' + a + ' + ' + b + ' = ' + (a + b) + ' (quyển)\nĐáp số: ' + (a + b) + ' quyển.'); },
  function () { var a = R(300, 900), b = R(100, a - 100); return fill('Trang trại có ' + a + ' con gà, trong đó có ' + b + ' con gà trống. Hỏi trang trại có bao nhiêu con gà mái?', a - b, 'Bài giải\nTrang trại có số con gà mái là:\n' + a + ' - ' + b + ' = ' + (a - b) + ' (con)\nĐáp số: ' + (a - b) + ' con gà mái.'); }
]);
/* Chủ đề 13 */
addG(12, [
  function () { var s = P([['Mặt Trời … mọc vào buổi sáng.', 'chắc chắn', 'Ngày nào Mặt Trời cũng mọc vào buổi sáng.'], ['Ngày mai trời … mưa.', 'có thể', 'Trời có thể mưa hoặc không mưa.'], ['Gieo một con xúc xắc, … được mặt 7 chấm.', 'không thể', 'Xúc xắc chỉ có từ 1 đến 6 chấm.'], ['Gieo một con xúc xắc, … được mặt 3 chấm.', 'có thể', 'Xúc xắc có mặt 3 chấm nên có thể ra.'], ['Con cá … sống trên cây.', 'không thể', 'Cá sống dưới nước.'], ['Tháng sau … có ngày sinh nhật của bạn Hà.', 'có thể', 'Có thể có hoặc không.'], ['Sau thứ Bảy … là Chủ nhật.', 'chắc chắn', 'Sau thứ Bảy luôn là Chủ nhật.']]); return mc('Chọn từ thích hợp: ' + s[0], s[1], ['chắc chắn', 'có thể', 'không thể'], s[2]); },
  function () { var a = R(3, 9), b = R(3, 9), c = R(3, 9); return fill('Lớp 2B bình chọn môn thể thao yêu thích: bóng đá ' + a + ' bạn, cầu lông ' + b + ' bạn, bơi ' + c + ' bạn. Có tất cả bao nhiêu bạn tham gia bình chọn?', a + b + c, a + ' + ' + b + ' + ' + c + ' = ' + (a + b + c) + ' (bạn).'); }
]);

/* ---------- Tiếng Việt mở rộng ---------- */
add(TV[1], [].concat(
  ct([['…ỉ niệm', 'k'], ['quả …am', 'c'], ['…ênh rạch', 'k'], ['…ô giáo', 'c'], ['…im khâu', 'k'], ['cái …ốc', 'c']], ['c', 'k'], 'Viết k trước e, ê, i; viết c trước các âm còn lại.'),
  ct([['…ồ ghề', 'g'], ['…ồ ghề (chữ thứ hai)', 'gh'], ['…ạo nếp', 'g'], ['…ềnh thác', 'gh'], ['con …à', 'g'], ['…i chép', 'gh']], ['g', 'gh'], 'Viết gh trước e, ê, i; viết g trước các âm còn lại.'),
  ct([['…e nhạc', 'ngh'], ['…ọn núi', 'ng'], ['…ỉ hè', 'ngh'], ['…ủ ngon', 'ng'], ['bắp …ô', 'ng'], ['củ …ệ', 'ngh']], ['ng', 'ngh'], 'Viết ngh trước e, ê, i; viết ng trước các âm còn lại.')).filter(function (x) { return x.q.indexOf('chữ thứ hai') < 0; }));
TV[2].n = 'Chính tả: s/x, ch/tr, r/d/gi, l/n';
add(TV[2], [].concat(
  ct([['…ao sáng', 's'], ['…ôi gà', 'x'], ['cây …ung', 's'], ['…ếp hàng', 'x'], ['…ông suối', 's'], ['màu …ám', 'x']], ['s', 'x'], 'Hãy đọc to từ và nhớ cách viết đúng.'),
  ct([['…ò chơi', 'tr'], ['…ợ quê', 'ch'], ['…ong lành', 'tr'], ['…ăm chỉ', 'ch'], ['bầu …ời', 'tr'], ['con …ó', 'ch']], ['ch', 'tr'], 'Hãy đọc to từ và nhớ cách viết đúng.'),
  ct([['…ộn ràng', 'r'], ['…ạy dỗ', 'd'], ['…ờ học', 'gi'], ['…ung rinh', 'r'], ['…òng sông', 'd'], ['…ữ gìn', 'gi']], ['r', 'd', 'gi'], 'Hãy đọc to từ và nhớ cách viết đúng.'),
  ct([['…o lắng', 'l'], ['…ăm học', 'n'], ['…á cây', 'l'], ['…ước mắt', 'n'], ['…àng xóm', 'l'], ['…óng nực', 'n'], ['…ung linh', 'l'], ['…ông dân', 'n']], ['l', 'n'], 'Đọc to, chú ý uốn lưỡi với âm l.')));
TV.splice(3, 0, { n: 'Chính tả: vần an/ang, ai/ay, ui/uy, iu/ưu, ăc/ăt', bank: [].concat(
  [['cây b…', 'àng', 'àn'], ['h… xóm', 'àng', 'àn'], ['cái b…', 'àn', 'àng'], ['buổi s…', 'áng', 'án'], ['l… gió', 'àn', 'àng'], ['s… nhà', 'àn', 'àng']].map(function (p) { return { q: 'Chọn vần đúng: ' + p[0], a: p[1], o: [p[1], p[2]], e: 'Từ đúng: ' + p[0].replace('…', p[1]) + '.' }; }),
  [['cái ch…', 'ai', 'ay'], ['bàn t…', 'ay', 'ai'], ['m… mắn', 'ay', 'ai'], ['con n…', 'ai', 'ay'], ['nhảy d…', 'ây', 'ai'], ['ngày m…', 'ai', 'ay']].map(function (p) { return { q: 'Chọn vần đúng: ' + p[0], a: p[1], o: [p[1], p[2]], e: 'Từ đúng: ' + p[0].replace('…', p[1]) + '.' }; }),
  [['v… vẻ', 'ui', 'uy'], ['h… hiệu', 'uy', 'ui'], ['t… xách', 'úi', 'úy'], ['tàu th…', 'ủy', 'ủi']].map(function (p) { return { q: 'Chọn vần đúng: ' + p[0], a: p[1], o: [p[1], p[2]], e: 'Từ đúng: ' + p[0].replace('…', p[1]) + '.' }; }),
  [['quả l…', 'ựu', 'ịu'], ['cái r…', 'ìu', 'ừu'], ['b… điện', 'ưu', 'iu'], ['nhỏ x…', 'íu', 'ứu']].map(function (p) { return { q: 'Chọn vần đúng: ' + p[0], a: p[1], o: [p[1], p[2]], e: 'Từ đúng: ' + p[0].replace('…', p[1]) + '.' }; }),
  [['m… áo', 'ặc', 'ặt'], ['rửa m…', 'ặt', 'ặc'], ['đ… sắc', 'ặc', 'ặt'], ['b… tay', 'ắt', 'ắc'], ['phương b…', 'ắc', 'ắt']].map(function (p) { return { q: 'Chọn vần đúng: ' + p[0], a: p[1], o: [p[1], p[2]], e: 'Từ đúng: ' + p[0].replace('…', p[1]) + '.' }; })) });
/* Từ loại (TV[4]) thêm */
(function () {
  var w = { 'sự vật': ['bác nông dân', 'con trâu', 'cái cặp', 'dòng sông', 'quả bóng', 'chú bộ đội', 'bông sen', 'cái đồng hồ', 'con đường', 'mặt trăng'], 'hoạt động': ['múa', 'chơi đùa', 'giặt quần áo', 'lau bàn', 'vẽ tranh', 'đá bóng', 'trồng cây', 'nấu cơm', 'kể chuyện', 'leo núi'], 'đặc điểm': ['hiền lành', 'vàng óng', 'thấp bé', 'mềm mại', 'dũng cảm', 'trắng tinh', 'thông minh', 'ngọt lịm', 'vuông vức', 'siêng năng'] };
  var K = Object.keys(w), out = [];
  K.forEach(function (k) { w[k].forEach(function (x) { out.push({ q: 'Từ "' + x + '" là từ chỉ gì?', a: 'Từ chỉ ' + k, o: K.map(function (z) { return 'Từ chỉ ' + z; }), e: 'Từ chỉ sự vật: người, con vật, đồ vật, cây cối… Từ chỉ hoạt động: việc làm. Từ chỉ đặc điểm: màu sắc, hình dáng, tính nết.' }); }); });
  var S = [['Chú mèo đang rình chuột.', 'rình', 'hoạt động', ['chú mèo', 'chuột', 'đang']], ['Bông hoa cúc vàng tươi.', 'vàng tươi', 'đặc điểm', ['bông hoa', 'cúc', 'hoa']], ['Bạn Minh đọc sách trong thư viện.', 'đọc', 'hoạt động', ['bạn Minh', 'sách', 'thư viện']], ['Cô giáo em rất hiền.', 'hiền', 'đặc điểm', ['cô giáo', 'em', 'rất']], ['Đàn cò trắng bay trên cánh đồng.', 'đàn cò', 'sự vật', ['trắng', 'bay', 'trên']], ['Mẹ em quét sân.', 'quét', 'hoạt động', ['mẹ', 'em', 'sân']]];
  S.forEach(function (s) { out.push({ q: 'Trong câu "' + s[0] + '", từ nào là từ chỉ ' + s[2] + '?', a: s[1], o: s[3], e: '"' + s[1] + '" là từ chỉ ' + s[2] + '.' }); });
  add(TV[4], out);
})();
add(TV[5], [['Đây là bạn Hùng, lớp trưởng lớp em.', 'Câu giới thiệu'], ['Ông em là bộ đội.', 'Câu giới thiệu'], ['Hà Nội là thủ đô của nước ta.', 'Câu giới thiệu'], ['Bà đang kể chuyện cổ tích.', 'Câu nêu hoạt động'], ['Đàn bướm bay lượn trong vườn.', 'Câu nêu hoạt động'], ['Bố em sửa xe đạp.', 'Câu nêu hoạt động'], ['Dòng sông quê em rất trong.', 'Câu nêu đặc điểm'], ['Em bé rất đáng yêu.', 'Câu nêu đặc điểm'], ['Quả cam chín vàng.', 'Câu nêu đặc điểm']].map(function (x) { return { q: 'Câu "' + x[0] + '" thuộc kiểu câu nào?', a: x[1], o: ['Câu giới thiệu', 'Câu nêu hoạt động', 'Câu nêu đặc điểm'], e: 'Câu giới thiệu trả lời "là gì?". Câu nêu hoạt động trả lời "làm gì?". Câu nêu đặc điểm trả lời "thế nào?".' }; }).concat([
  { q: 'Bộ phận in đậm trong câu "Bạn Lan rất chăm chỉ." trả lời câu hỏi nào nếu ta hỏi về "rất chăm chỉ"?', a: 'Thế nào?', o: ['Là gì?', 'Làm gì?', 'Ở đâu?'], e: '"Rất chăm chỉ" nói về tính nết, trả lời câu hỏi "Thế nào?".' },
  { q: 'Câu hỏi cho bộ phận "đang tưới cây" trong câu "Ông em đang tưới cây." là:', a: 'Ông em làm gì?', o: ['Ông em là gì?', 'Ông em thế nào?', 'Ai đang tưới cây?'], e: '"Đang tưới cây" là hoạt động, ta hỏi "làm gì?".' }
]));
add(TV[6], [['Hôm nay là ngày sinh nhật của em…', '.'], ['Bạn đã làm bài tập chưa…', '?'], ['A, mẹ về rồi…', '!'], ['Ai là người trực nhật hôm nay…', '?'], ['Em thích ăn táo… lê và nho.', ','], ['Ôi, quả cam ngọt quá…', '!'], ['Ở nhà em… em giúp mẹ nhặt rau.', ','], ['Chủ nhật này em về quê thăm ông bà…', '.']].map(function (p) { return { q: 'Chọn dấu câu thích hợp cho chỗ "…": ' + p[0], a: p[1], o: ['.', '?', '!', ','], e: 'Dấu chấm (.) cuối câu kể; dấu chấm hỏi (?) cuối câu hỏi; dấu chấm than (!) cuối câu bộc lộ cảm xúc; dấu phẩy (,) ngăn cách các từ cùng loại hoặc các bộ phận trong câu.' }; }));
(function () {
  var tr = [['đen', 'trắng'], ['ngày', 'đêm'], ['trên', 'dưới'], ['béo', 'gầy'], ['đúng', 'sai'], ['hiền', 'dữ'], ['xa', 'gần'], ['nhiều', 'ít'], ['đầy', 'vơi'], ['khóc', 'cười'], ['trước', 'sau'], ['ngọt', 'đắng']];
  var cn = [['thông minh', 'sáng dạ'], ['nhanh nhẹn', 'lanh lợi'], ['yêu thương', 'thương yêu'], ['xinh đẹp', 'xinh xắn'], ['gọn gàng', 'ngăn nắp'], ['chăm sóc', 'chăm nom']];
  var all = []; tr.forEach(function (p) { all.push(p[0], p[1]); });
  var out = tr.map(function (p) { return { q: 'Từ trái nghĩa với "' + p[0] + '" là:', a: p[1], o: SH(all.filter(function (x) { return x !== p[0] && x !== p[1]; })).slice(0, 3), e: '"' + p[0] + '" và "' + p[1] + '" có nghĩa trái ngược nhau.' }; });
  cn.forEach(function (p) { out.push({ q: 'Từ cùng nghĩa với "' + p[0] + '" là:', a: p[1], o: SH(all).slice(0, 3), e: '"' + p[0] + '" và "' + p[1] + '" có nghĩa gần giống nhau.' }); });
  add(TV[7], out);
})();
add(TV[8], [['Lê Văn Tám', 'lê văn tám', 'Lê văn Tám', 'Lê Văn tám'], ['Sa Pa', 'sa pa', 'Sa pa', 'sa Pa'], ['Huế', 'huế', 'hUế'], ['Cần Thơ', 'cần thơ', 'Cần thơ', 'cần Thơ'], ['núi Bà Đen', 'núi bà đen', 'Núi bà đen', 'núi Bà đen'], ['Phạm Minh Châu', 'phạm minh châu', 'Phạm minh Châu', 'Phạm Minh châu'], ['hồ Gươm', 'hồ gươm', 'Hồ gươm']].map(function (x) { return { q: 'Cách viết nào đúng?', a: x[0], o: x.slice(1), e: 'Tên riêng của người, địa danh phải viết hoa chữ cái đầu của mỗi tiếng: ' + x[0] + '.' }; }));
/* Đọc hiểu thêm */
(function () {
  var Ps = [
    ['"Bé Na có một chú cún tên là Bông. Bông có bộ lông trắng muốt và đôi mắt tròn xoe. Mỗi chiều đi học về, Bông chạy ra cổng vẫy đuôi đón Na. Na thường chia cho Bông một miếng bánh nhỏ."', [['Chú cún của Na tên là gì?', 'Bông', ['Mướp', 'Vàng', 'Mực']], ['Bộ lông của chú cún màu gì?', 'Trắng muốt', ['Đen nhánh', 'Vàng óng', 'Nâu đỏ']], ['Mỗi chiều, chú cún làm gì?', 'Chạy ra cổng vẫy đuôi đón Na', ['Nằm ngủ trong nhà', 'Đi chơi với bạn', 'Sủa ầm ĩ']]]],
    ['"Sáng chủ nhật, cả nhà Minh cùng dọn dẹp. Bố lau cửa kính, mẹ quét nhà, còn Minh xếp lại giá sách. Chỉ một lúc sau, ngôi nhà đã sạch sẽ, gọn gàng. Mẹ khen Minh rất ngoan."', [['Cả nhà Minh dọn dẹp vào lúc nào?', 'Sáng chủ nhật', ['Chiều thứ bảy', 'Tối thứ hai', 'Sáng thứ năm']], ['Minh làm việc gì?', 'Xếp lại giá sách', ['Lau cửa kính', 'Quét nhà', 'Nấu cơm']], ['Vì sao mẹ khen Minh?', 'Vì Minh giúp đỡ việc nhà', ['Vì Minh được điểm 10', 'Vì Minh hát hay', 'Vì Minh dậy sớm']]]],
    ['"Mùa xuân, cây gạo đầu làng nở hoa đỏ rực. Từng đàn chim sáo, chim chào mào bay về ríu rít trên cành. Dưới gốc cây, các bạn nhỏ nhặt hoa gạo rơi để chơi trò bày hàng."', [['Cây gạo nở hoa vào mùa nào?', 'Mùa xuân', ['Mùa hè', 'Mùa thu', 'Mùa đông']], ['Hoa gạo có màu gì?', 'Đỏ rực', ['Trắng tinh', 'Vàng tươi', 'Tím biếc']], ['Các bạn nhỏ nhặt hoa gạo để làm gì?', 'Chơi trò bày hàng', ['Đem về cắm', 'Tặng cô giáo', 'Làm thức ăn']]]],
    ['"Trên đường đi học, Tuấn thấy một bà cụ đang lúng túng muốn sang đường. Tuấn liền chạy lại, nắm tay bà, cẩn thận dắt bà qua đường. Bà cụ cảm ơn và xoa đầu Tuấn."', [['Tuấn gặp ai trên đường đi học?', 'Một bà cụ', ['Một em bé', 'Cô giáo', 'Chú công an']], ['Tuấn đã làm gì?', 'Dắt bà cụ qua đường', ['Chạy thật nhanh đến trường', 'Gọi bố mẹ đến', 'Đứng nhìn']], ['Em học được điều gì từ bạn Tuấn?', 'Biết giúp đỡ người già', ['Biết chạy nhanh', 'Biết đi học sớm', 'Biết sang đường một mình']]]],
    ['"Con ong chăm chỉ bay từ bông hoa này sang bông hoa khác để hút mật. Ong mang mật về tổ, làm thành những giọt mật vàng óng, thơm ngọt. Nhờ có ong, cây cối cũng ra nhiều quả hơn."', [['Con ong bay đi đâu để hút mật?', 'Từ bông hoa này sang bông hoa khác', ['Vào trong nhà', 'Xuống dòng sông', 'Lên ngọn núi']], ['Giọt mật ong có đặc điểm gì?', 'Vàng óng, thơm ngọt', ['Trắng, chua', 'Đen, đắng', 'Đỏ, mặn']], ['Từ nào tả con ong?', 'Chăm chỉ', ['Lười biếng', 'Nhút nhát', 'Chậm chạp']]]],
    ['"Tết Trung thu, Hoa được bố mua cho chiếc đèn ông sao năm cánh. Tối rằm, Hoa cùng các bạn rước đèn quanh xóm. Trăng tròn sáng vằng vặc, tiếng trống múa lân rộn ràng khắp nơi."', [['Bố mua cho Hoa đồ chơi gì?', 'Đèn ông sao', ['Con búp bê', 'Quả bóng', 'Chiếc diều']], ['Hoa cùng các bạn làm gì vào tối rằm?', 'Rước đèn quanh xóm', ['Đi ngủ sớm', 'Xem ti vi', 'Đi học thêm']], ['Trăng đêm Trung thu thế nào?', 'Tròn, sáng vằng vặc', ['Khuyết, mờ', 'Không có trăng', 'Bị mây che kín']]]]
  ];
  var out = [];
  Ps.forEach(function (p) { p[1].forEach(function (x) { out.push({ q: 'Đọc đoạn văn:\n' + p[0] + '\n\n' + x[0], a: x[1], o: x[2], e: 'Đọc lại đoạn văn để tìm câu trả lời: ' + x[1] + '.' }); }); });
  add(TV[0], out);
})();
TV.push({ n: 'Mở rộng vốn từ: tìm từ không cùng nhóm', bank: [
  ['bố, mẹ, ông, cái bàn', 'cái bàn', 'Bố, mẹ, ông là từ chỉ người thân trong gia đình.'], ['bút, thước, vở, con mèo', 'con mèo', 'Bút, thước, vở là đồ dùng học tập.'], ['con gà, con vịt, con ngan, cái ghế', 'cái ghế', 'Gà, vịt, ngan là vật nuôi trong nhà.'], ['đỏ, xanh, vàng, chạy', 'chạy', 'Đỏ, xanh, vàng là từ chỉ màu sắc.'], ['cam, chuối, xoài, bánh mì', 'bánh mì', 'Cam, chuối, xoài là các loại quả.'], ['bác sĩ, giáo viên, nông dân, quả táo', 'quả táo', 'Bác sĩ, giáo viên, nông dân là từ chỉ nghề nghiệp.'], ['xe máy, ô tô, xe đạp, ngôi nhà', 'ngôi nhà', 'Xe máy, ô tô, xe đạp là phương tiện giao thông.'], ['mùa xuân, mùa hè, mùa thu, buổi sáng', 'buổi sáng', 'Xuân, hè, thu là các mùa trong năm.'], ['đọc, viết, nghe, bàn học', 'bàn học', 'Đọc, viết, nghe là từ chỉ hoạt động học tập.'], ['hoa hồng, hoa cúc, hoa sen, con bướm', 'con bướm', 'Hồng, cúc, sen là các loài hoa.']
].map(function (x) { var ws = x[0].split(', '); return { q: 'Từ nào không cùng nhóm với các từ còn lại: ' + x[0] + '?', a: x[1], o: ws, e: x[2] }; }) });
TV.push({ n: 'Sắp xếp từ thành câu', bank: [
  ['em / yêu / bà / rất', 'Em rất yêu bà.', ['Bà rất em yêu.', 'Yêu em rất bà.', 'Rất bà yêu em.']], ['đi học / Lan / đúng giờ', 'Lan đi học đúng giờ.', ['Đúng giờ đi học Lan.', 'Đi học Lan đúng giờ.', 'Lan đúng giờ học đi.']], ['mèo / chú / bắt chuột / giỏi', 'Chú mèo bắt chuột giỏi.', ['Bắt chuột chú mèo giỏi.', 'Giỏi chú mèo bắt chuột.', 'Mèo chú giỏi bắt chuột.']], ['trường / em / rất đẹp / ngôi', 'Ngôi trường em rất đẹp.', ['Em ngôi trường rất đẹp.', 'Rất đẹp ngôi em trường.', 'Trường ngôi em rất đẹp.']], ['nấu cơm / mẹ / trong bếp', 'Mẹ nấu cơm trong bếp.', ['Trong mẹ bếp nấu cơm.', 'Nấu cơm bếp trong mẹ.', 'Bếp mẹ trong nấu cơm.']], ['bay / đàn chim / trên bầu trời', 'Đàn chim bay trên bầu trời.', ['Bay đàn chim trên trời bầu.', 'Trên đàn chim bầu trời bay.', 'Chim đàn bay trên bầu trời.']]
].map(function (x) { return { q: 'Sắp xếp các từ thành câu đúng: ' + x[0], a: x[1], o: x[2], e: 'Câu đúng: ' + x[1] }; }) });

/* ---------- Tiếng Anh mở rộng ---------- */
EN[0].w = EN[0].w.concat([['horse', 'con ngựa'], ['rabbit', 'con thỏ'], ['monkey', 'con khỉ'], ['elephant', 'con voi'], ['tiger', 'con hổ'], ['frog', 'con ếch']]);
EN[1].w = EN[1].w.concat([['school', 'trường học'], ['teacher', 'giáo viên'], ['crayon', 'bút sáp màu'], ['notebook', 'quyển vở'], ['pencil case', 'hộp bút']]);
EN[2].w = EN[2].w.concat([['orange', 'quả cam'], ['juice', 'nước ép'], ['chicken', 'thịt gà'], ['noodles', 'mì'], ['ice cream', 'kem'], ['grapes', 'quả nho']]);
EN[3].w = EN[3].w.concat([['T-shirt', 'áo phông'], ['trousers', 'quần dài'], ['shorts', 'quần đùi'], ['coat', 'áo choàng'], ['boots', 'đôi ủng']]);
EN[4].w = EN[4].w.concat([['grandma', 'bà (cách gọi thân mật)'], ['grandpa', 'ông (cách gọi thân mật)'], ['uncle', 'chú / bác / cậu'], ['aunt', 'cô / dì'], ['cousin', 'anh chị em họ']]);
EN[5].w = EN[5].w.concat([['pink', 'màu hồng'], ['brown', 'màu nâu'], ['purple', 'màu tím'], ['two', 'số 2'], ['four', 'số 4'], ['six', 'số 6'], ['eight', 'số 8'], ['nine', 'số 9']]);
EN[6].w = EN[6].w.concat([['bathroom', 'phòng tắm'], ['bedroom', 'phòng ngủ'], ['living room', 'phòng khách'], ['garden', 'khu vườn'], ['sofa', 'ghế sô-pha'], ['TV', 'ti vi']]);
EN.splice(7, 0,
  { n: 'Body – cơ thể', w: [['head', 'cái đầu'], ['eye', 'con mắt'], ['ear', 'cái tai'], ['nose', 'cái mũi'], ['mouth', 'cái miệng'], ['hand', 'bàn tay'], ['leg', 'cái chân'], ['hair', 'mái tóc'], ['foot', 'bàn chân']] },
  { n: 'Toys and weather – đồ chơi, thời tiết', w: [['ball', 'quả bóng'], ['doll', 'búp bê'], ['kite', 'cái diều'], ['robot', 'người máy'], ['teddy bear', 'gấu bông'], ['sunny', 'trời nắng'], ['rainy', 'trời mưa'], ['windy', 'trời có gió'], ['cloudy', 'trời nhiều mây']] });
EN[EN.length - 1].s = EN[EN.length - 1].s.concat([
  ['Where is the cat?', "It's under the table.", ["It's black.", "I'm ten.", 'Yes, it is.'], 'Hỏi vị trí: "Where is …?" – trả lời "It\'s in/on/under …".'],
  ['What do you want?', 'I want an apple.', ['My name is Lan.', "It's sunny.", "I'm fine."], 'Hỏi muốn gì: "What do you want?" – trả lời "I want …".'],
  ["What's the weather like?", "It's sunny.", ["It's a ball.", "I'm seven.", 'I like milk.'], 'Hỏi thời tiết: "What\'s the weather like?" – trả lời "It\'s sunny/rainy…".'],
  ['Who is she?', "She's my mother.", ["It's a dog.", "I'm fine.", 'Yes, I can.'], 'Hỏi người: "Who is she/he?" – trả lời "She\'s/He\'s my …".'],
  ['Can you swim?', 'Yes, I can.', ["It's red.", 'My name is Bin.', "I'm eight."], 'Hỏi khả năng: "Can you …?" – trả lời "Yes, I can." hoặc "No, I can\'t."'],
  ['How many cats are there?', 'There are three cats.', ["It's a cat.", 'I like cats.', 'The cat is black.'], 'Hỏi số lượng: "How many …?" – trả lời "There are + số + …".'],
  ['Goodbye!', 'Bye! See you later.', ['Good morning!', 'Nice to meet you.', "I'm seven."], 'Chào tạm biệt: "Goodbye!" – đáp "Bye! See you later."'],
  ['Nice to meet you.', 'Nice to meet you, too.', ['Goodbye.', "It's blue.", 'Yes, I do.'], 'Khi làm quen: "Nice to meet you." – đáp "Nice to meet you, too."']
]);

/* ---------- Tự nhiên và Xã hội mở rộng ---------- */
add(TNXH[0], bk([
  ['Thành viên trong gia đình em gồm những ai?', 'Ông bà, bố mẹ, anh chị em', ['Cô giáo và các bạn', 'Bác bảo vệ', 'Hàng xóm'], 'Gia đình gồm những người thân ruột thịt sống cùng nhau.'],
  ['Em không nên chơi gần chỗ nào trong nhà?', 'Ổ cắm điện, bếp đang đun', ['Phòng khách', 'Giá sách', 'Bàn học'], 'Ổ điện và bếp có thể gây điện giật, bỏng.'],
  ['Thuốc của người lớn để trong tủ, em nên…', 'Không tự ý lấy uống', ['Lấy uống thử', 'Cho em bé uống', 'Lấy ra chơi'], 'Chỉ dùng thuốc khi có người lớn hướng dẫn.'],
  ['Nghề nào làm ra lúa gạo?', 'Nông dân', ['Bác sĩ', 'Thợ may', 'Công an'], 'Bác nông dân trồng lúa, rau, nuôi gà vịt.'],
  ['Nghề nào giữ gìn trật tự, an ninh?', 'Công an', ['Thợ xây', 'Đầu bếp', 'Giáo viên'], 'Chú công an giữ gìn trật tự, an toàn cho mọi người.'],
  ['Sau khi ăn xong, em có thể giúp bố mẹ việc gì?', 'Dọn bát đũa, lau bàn', ['Bỏ đi chơi ngay', 'Xem ti vi', 'Ngủ trưa luôn'], 'Làm việc nhà vừa sức để giúp đỡ bố mẹ.']]));
add(TNXH[1], bk([
  ['Khi lên xuống cầu thang ở trường, em nên…', 'Đi từ từ, bám tay vịn', ['Chạy thật nhanh', 'Xô đẩy bạn', 'Trượt tay vịn'], 'Đi cầu thang cẩn thận để không bị ngã.'],
  ['Ngày khai giảng năm học mới thường vào ngày nào?', 'Ngày 5 tháng 9', ['Ngày 1 tháng 6', 'Ngày 20 tháng 11', 'Ngày 1 tháng 1'], 'Lễ khai giảng thường tổ chức ngày 5/9.'],
  ['Sau khi đi vệ sinh, em cần…', 'Rửa tay bằng xà phòng', ['Lau tay vào áo', 'Chạy ra chơi ngay', 'Không cần rửa tay'], 'Rửa tay sạch để phòng bệnh.'],
  ['Hoạt động nào là hoạt động ở trường?', 'Chào cờ đầu tuần', ['Đi chợ', 'Đi khám bệnh', 'Đi siêu thị'], 'Chào cờ, học tập, vui chơi, trực nhật là hoạt động ở trường.'],
  ['Thấy bạn trèo lên lan can, em nên…', 'Khuyên bạn xuống và báo thầy cô', ['Trèo cùng bạn', 'Đứng xem', 'Cổ vũ bạn'], 'Trèo lan can rất nguy hiểm.']]));
add(TNXH[2], bk([
  ['Khi sang đường, em cần…', 'Đi trên vạch kẻ cho người đi bộ, có người lớn dắt', ['Chạy thật nhanh qua đường', 'Vừa đi vừa chơi', 'Sang đường ở chỗ khúc cua'], 'Sang đường ở vạch kẻ, quan sát xe và đi cùng người lớn.'],
  ['Máy bay đi trên đường nào?', 'Đường hàng không', ['Đường bộ', 'Đường thuỷ', 'Đường sắt'], 'Máy bay bay trên bầu trời – đường hàng không.'],
  ['Tàu hoả chạy trên đường nào?', 'Đường sắt', ['Đường bộ', 'Đường thuỷ', 'Đường hàng không'], 'Tàu hoả chạy trên đường ray – đường sắt.'],
  ['Biển báo hình tròn, viền đỏ thường là loại biển gì?', 'Biển báo cấm', ['Biển chỉ dẫn', 'Biển quảng cáo', 'Biển tên đường'], 'Biển hình tròn viền đỏ là biển cấm.'],
  ['Khi mua hàng, em cần…', 'Trả tiền cho người bán', ['Lấy hàng rồi đi', 'Mặc cả rồi bỏ đi', 'Lấy thêm không trả tiền'], 'Mua hàng thì phải trả tiền.'],
  ['Người bán rau, bán cá ở chợ làm nghề gì?', 'Buôn bán', ['Dạy học', 'Chữa bệnh', 'Xây nhà'], 'Người bán hàng làm nghề buôn bán.']]));
add(TNXH[3], bk([
  ['Cây xương rồng sống được ở đâu?', 'Nơi khô hạn, sa mạc', ['Dưới đáy biển', 'Trong ao', 'Dưới sông'], 'Xương rồng chịu được khô hạn.'],
  ['Con vật nào sống dưới nước?', 'Con cá heo', ['Con sư tử', 'Con thỏ', 'Con gà'], 'Cá heo sống ở biển.'],
  ['Con vật nào là vật nuôi trong nhà?', 'Con chó', ['Con hổ', 'Con voi rừng', 'Con cá mập'], 'Chó, mèo, gà, vịt là vật nuôi.'],
  ['Cây cần gì để sống và lớn lên?', 'Nước, ánh sáng, không khí, đất', ['Chỉ cần bóng tối', 'Không cần gì', 'Chỉ cần gió'], 'Cây cần nước, ánh sáng, không khí và chất dinh dưỡng.'],
  ['Cây nào sống trên cạn?', 'Cây bàng', ['Cây sen', 'Cây súng', 'Rong biển'], 'Cây bàng sống trên cạn.'],
  ['Việc làm nào gây hại cho môi trường sống của cá?', 'Vứt rác xuống sông, hồ', ['Thả cá con xuống ao', 'Nhặt rác bên bờ hồ', 'Trồng cây ven sông'], 'Rác làm bẩn nước, cá không sống được.']]));
add(TNXH[4], bk([
  ['Khi hít vào, không khí đi vào cơ thể qua đâu đầu tiên?', 'Mũi', ['Tai', 'Mắt', 'Tay'], 'Không khí đi vào qua mũi, xuống khí quản rồi vào phổi.'],
  ['Cơ quan nào lọc máu để tạo thành nước tiểu?', 'Thận', ['Phổi', 'Tim', 'Mũi'], 'Thận lọc máu, tạo ra nước tiểu.'],
  ['Để xương và cơ phát triển tốt, em nên…', 'Ăn uống đủ chất, tập thể dục', ['Ngồi xem ti vi cả ngày', 'Bỏ bữa sáng', 'Mang cặp quá nặng'], 'Ăn đủ chất và vận động giúp cơ thể khoẻ mạnh.'],
  ['Em nên làm gì để không bị nhịn tiểu lâu?', 'Đi vệ sinh khi buồn tiểu', ['Cố nhịn đến tối', 'Uống ít nước', 'Không đi vệ sinh ở trường'], 'Nhịn tiểu lâu có hại cho cơ quan bài tiết.'],
  ['Khi bị sổ mũi, ho, em nên…', 'Che miệng khi ho, báo bố mẹ', ['Ho vào mặt bạn', 'Đi tắm mưa', 'Ăn kem lạnh'], 'Che miệng khi ho để không lây bệnh cho người khác.'],
  ['Mang cặp sách quá nặng có thể làm…', 'Cong vẹo cột sống', ['Khoẻ mắt hơn', 'Thở tốt hơn', 'Ăn ngon hơn'], 'Chỉ mang đủ sách vở cần thiết.']]));
add(TNXH[5], bk([
  ['Khi có bão, em nên…', 'Ở trong nhà, tránh xa cửa kính', ['Ra ngoài xem gió', 'Đi tắm biển', 'Trèo lên cây'], 'Ở nơi an toàn khi có bão.'],
  ['Mặt Trời lặn ở hướng nào?', 'Hướng tây', ['Hướng đông', 'Hướng nam', 'Hướng bắc'], 'Mặt Trời mọc ở hướng đông, lặn ở hướng tây.'],
  ['Trời nhiều mây đen, gió mạnh là dấu hiệu sắp…', 'Mưa', ['Nắng to', 'Có cầu vồng', 'Có tuyết'], 'Mây đen kéo đến thường báo sắp mưa.'],
  ['Khi có lũ lụt, em không được…', 'Chơi gần chỗ nước chảy xiết', ['Nghe lời người lớn', 'Ở nơi cao, an toàn', 'Mặc áo phao khi cần'], 'Nước lũ chảy xiết rất nguy hiểm.'],
  ['Mùa nào thường nóng nhất trong năm?', 'Mùa hè', ['Mùa đông', 'Mùa xuân', 'Mùa thu'], 'Mùa hè trời nắng nóng.']]));

/* ---------- Đạo đức mở rộng ---------- */
add(DD[0], bk([['Việc nào nên làm trước khi đi ngủ?', 'Soạn sách vở cho ngày mai', ['Chơi điện thoại đến khuya', 'Xem ti vi thật muộn', 'Ăn kẹo'], 'Chuẩn bị trước giúp sáng mai không vội vàng.'], ['Đến giờ học bài mà phim hoạt hình đang hay, em nên…', 'Tắt ti vi đi học bài', ['Xem hết phim rồi tính', 'Vừa xem vừa học', 'Bỏ không học bài'], 'Làm việc đúng giờ là quý trọng thời gian.'], ['Câu nào nói về quý trọng thời gian?', 'Việc hôm nay chớ để ngày mai', ['Ăn chậm nhai kĩ', 'Có công mài sắt có ngày nên kim', 'Uống nước nhớ nguồn'], 'Làm xong việc đúng hạn, không trì hoãn.']]));
add(DD[1], bk([['Bạn Hà lỡ làm rách sách của bạn Mai. Hà nên…', 'Xin lỗi Mai và dán lại sách', ['Giấu sách đi', 'Nói là sách tự rách', 'Trả sách rồi chạy đi'], 'Biết nhận lỗi và sửa lỗi.'], ['Biết nhận lỗi sẽ giúp em…', 'Được mọi người yêu quý, tin tưởng', ['Bị mọi người ghét', 'Bị phạt nhiều hơn', 'Không có bạn'], 'Người biết nhận lỗi được mọi người tin yêu.'], ['Em quên làm bài tập về nhà. Em nên…', 'Thành thật nói với cô và làm bù', ['Nói dối là bị ốm', 'Chép bài của bạn', 'Xé vở đi'], 'Thành thật và sửa lỗi.']]));
add(DD[2], bk([['Đồ chơi bị hỏng nhẹ, em nên…', 'Nhờ bố mẹ sửa lại', ['Vứt đi luôn', 'Đập cho hỏng hẳn', 'Giấu vào gầm giường'], 'Sửa lại để dùng tiếp, tiết kiệm.'], ['Việc nào giúp giữ gìn đồ dùng trong nhà?', 'Dùng xong cất đúng chỗ', ['Ném đồ lung tung', 'Dẫm lên ghế', 'Viết lên tường'], 'Giữ gìn đồ dùng gia đình.'], ['Quần áo bẩn, em nên…', 'Bỏ vào giỏ đồ giặt', ['Vứt dưới gầm giường', 'Mặc tiếp', 'Treo lên bàn học'], 'Gọn gàng, giữ gìn quần áo.']]));
add(DD[3], bk([['Ngày 20 tháng 11, em có thể làm gì để thể hiện lòng biết ơn thầy cô?', 'Làm thiệp chúc mừng tặng thầy cô', ['Nghỉ học đi chơi', 'Không làm gì', 'Trêu thầy cô'], 'Biết ơn thầy cô bằng lời chúc, bằng việc học tốt.'], ['Bạn chưa hiểu bài, em nên…', 'Giảng lại cho bạn', ['Chê bạn kém', 'Không chơi với bạn', 'Cho bạn chép bài'], 'Giúp bạn hiểu bài là việc tốt.'], ['Khi cô giáo đang giảng bài, em nên…', 'Chú ý lắng nghe', ['Nói chuyện riêng', 'Vẽ bậy', 'Ngủ gật'], 'Lắng nghe là tôn trọng thầy cô.'], ['Bạn có đồ chơi mới, em muốn mượn thì nên…', 'Hỏi mượn lịch sự', ['Giật lấy', 'Lấy khi bạn không để ý', 'Khóc ầm lên'], 'Hỏi mượn lịch sự và trả lại cẩn thận.']]));
add(DD[4], bk([['Khi buồn, em có thể…', 'Chia sẻ với bố mẹ hoặc thầy cô', ['Giữ trong lòng, không nói với ai', 'Đập phá đồ đạc', 'Bỏ ăn'], 'Chia sẻ giúp em nhẹ lòng hơn.'], ['Bạn đang buồn vì bị điểm kém, em nên…', 'An ủi, động viên bạn', ['Cười chê bạn', 'Kể cho cả lớp biết', 'Mặc kệ bạn'], 'Biết quan tâm đến cảm xúc của bạn.'], ['Cảm xúc nào là cảm xúc tích cực?', 'Vui vẻ', ['Tức giận', 'Sợ hãi', 'Buồn bã'], 'Vui vẻ, hào hứng là cảm xúc tích cực.']]));
add(DD[5], bk([['Số điện thoại gọi cứu hoả là số nào?', '114', ['113', '115', '111'], '114: cứu hoả; 113: công an; 115: cấp cứu.'], ['Số điện thoại gọi cấp cứu y tế là số nào?', '115', ['113', '114', '119'], '115 là số cấp cứu.'], ['Có người lạ rủ đi chơi, cho quà, em nên…', 'Từ chối và báo ngay cho người lớn', ['Đi theo ngay', 'Nhận quà rồi đi', 'Giữ bí mật'], 'Không đi theo người lạ.'], ['Bị bạn bắt nạt, em nên…', 'Kể với thầy cô và bố mẹ', ['Im lặng chịu đựng', 'Đánh lại bạn thật đau', 'Nghỉ học'], 'Tìm người lớn tin cậy để được giúp đỡ.']]));
add(DD[6], bk([['Trên xe buýt, gặp người già đứng, em nên…', 'Nhường chỗ ngồi', ['Giả vờ ngủ', 'Ngồi im không để ý', 'Để đồ lên ghế bên cạnh'], 'Nhường chỗ cho người già, phụ nữ có thai, em nhỏ.'], ['Ở bệnh viện, em cần…', 'Giữ yên lặng', ['Nói to, cười đùa', 'Chạy nhảy trên hành lang', 'Bật nhạc to'], 'Giữ yên lặng để người bệnh nghỉ ngơi.'], ['Đi tham quan bảo tàng, em nên…', 'Không sờ vào hiện vật khi chưa được phép', ['Sờ vào mọi hiện vật', 'Chạy đuổi nhau', 'Viết tên lên tường'], 'Tuân thủ nội quy nơi công cộng.']]));

add(DD[0], bk([['Em nên làm gì vào buổi sáng để kịp giờ học?', 'Dậy đúng giờ, vệ sinh cá nhân nhanh gọn', ['Nằm thêm trên giường', 'Vừa ăn vừa xem ti vi', 'Chơi đồ chơi trước'], 'Làm việc nhanh gọn, đúng giờ.'], ['Bạn Nam hẹn đi đá bóng lúc 4 giờ nhưng 5 giờ mới đến. Nam chưa biết…', 'Giữ đúng giờ hẹn', ['Đá bóng giỏi', 'Chơi với bạn', 'Mặc quần áo thể thao'], 'Đúng giờ là tôn trọng người khác.']]));
add(DD[1], bk([['Em lỡ va vào bạn làm bạn ngã. Em nên…', 'Đỡ bạn dậy và xin lỗi bạn', ['Chạy đi chỗ khác', 'Cười bạn', 'Nói tại bạn đứng sai chỗ'], 'Xin lỗi khi mình gây ra lỗi.'], ['Khi bạn xin lỗi em, em nên…', 'Vui vẻ tha lỗi cho bạn', ['Giận bạn mãi', 'Mách cả lớp', 'Đòi bạn đền'], 'Biết tha thứ khi bạn đã nhận lỗi.']]));
add(DD[2], bk([['Mượn sách thư viện, em cần…', 'Giữ sách cẩn thận, trả đúng hẹn', ['Gập đôi trang sách', 'Vẽ lên sách', 'Giữ luôn không trả'], 'Đồ dùng chung cũng phải giữ gìn.'], ['Bút chì bị gãy ngòi, em nên…', 'Gọt lại để dùng tiếp', ['Vứt đi mua cái mới', 'Bẻ đôi', 'Ném vào bạn'], 'Tiết kiệm, giữ gìn đồ dùng.']]));
add(DD[4], bk([['Khi sợ hãi vì trời tối, em có thể…', 'Nói với bố mẹ để được ở bên cạnh', ['Khóc mãi không nói', 'Chạy ra đường', 'Trốn vào tủ'], 'Nói ra cảm xúc để được giúp đỡ.'], ['Được bạn tặng quà, em nên nói gì?', 'Cảm ơn bạn', ['Không nói gì', 'Chê quà xấu', 'Đòi quà khác'], 'Nói lời cảm ơn khi nhận quà.']]));

/* ---------- hình minh hoạ lớp 2 ---------- */
var IL = root.ILL;
function wsv(q, svg) { q.svg = svg; return q; }
function fm(h, m) { return m ? h + ' giờ ' + m + ' phút' : h + ' giờ'; }
function clockQ() {
  var h = R(1, 12), m = P([0, 0, 30, 15, 45]), ans = fm(h, m);
  var oth = [fm(h % 12 + 1, m), fm(h, (m + 30) % 60), fm(m / 5 || 12, (h * 5) % 60), fm(h, m === 15 ? 45 : 15)];
  return wsv(mc('Đồng hồ trong hình chỉ mấy giờ?', ans, oth, 'Kim ngắn (màu xanh đậm) chỉ giờ, kim dài (màu đỏ) chỉ phút. Kim dài chỉ số 12: giờ đúng; số 3: 15 phút; số 6: 30 phút; số 9: 45 phút.\nĐồng hồ chỉ ' + ans + '.'), IL.clock(h, m));
}
TOAN[5].g = TOAN[5].g.concat([clockQ, clockQ, clockQ, clockQ]);
TOAN[0].g = TOAN[0].g.concat([
  function () { var st = R(10, 90), lab = [], k = R(1, 4); for (var i = 0; i < 6; i++) lab.push(st + i <= 100 ? String(st + i) : null); if (st + 5 > 100) st = 90; lab = []; for (i = 0; i < 6; i++) lab.push(String(st + i)); var ans = st + k; lab[k] = null; return wsv(fill('Số thích hợp thay cho dấu "?" trên tia số là số nào?', ans, 'Trên tia số, các số tăng dần thêm 1: ' + (ans - 1) + ', ' + ans + ', ' + (ans + 1) + '.'), IL.numberLine(lab)); },
  function () { var lab = [], k = R(1, 6); for (var i = 0; i <= 8; i++) lab.push(String(i * 10 + 10)); var ans = k * 10 + 10; lab[k] = null; return wsv(fill('Số tròn chục thích hợp thay cho dấu "?" là số nào?', ans, 'Các số tròn chục tăng thêm 10: ' + (ans - 10) + ', ' + ans + ', ' + (ans + 10) + '.'), IL.numberLine(lab)); }
]);
TOAN[4].g = TOAN[4].g.concat([
  function () { var k = R(2, 4), L = []; for (var i = 0; i < k; i++) L.push(R(2, 9)); var s = L.reduce(function (a, b) { return a + b; }, 0); return wsv(fill('Tính độ dài đường gấp khúc ' + 'ABCDE'.slice(0, k + 1) + ' trong hình (đơn vị cm).', s, 'Cộng độ dài các đoạn thẳng: ' + L.join(' + ') + ' = ' + s + ' (cm).'), IL.polyline(L, 'cm')); },
  function () { var K = [['tamgiac', 'Hình tam giác'], ['tugiac', 'Hình tứ giác'], ['tron', 'Hình tròn'], ['chunhat', 'Hình chữ nhật'], ['vuong', 'Hình vuông']], k = P(K); return wsv(mc('Hình bên là hình gì?', k[1], K.map(function (x) { return x[1]; }).filter(function (x) { return !(k[0] === 'tugiac' && (x === 'Hình chữ nhật' || x === 'Hình vuông')); }), 'Đếm số cạnh: tam giác có 3 cạnh, tứ giác có 4 cạnh. Hình chữ nhật và hình vuông cũng là tứ giác đặc biệt.'), IL.shape(k[0])); },
  function () { var k = P(['tamgiac', 'tugiac', 'chunhat']), n = k === 'tamgiac' ? 3 : 4; return wsv(fill('Hình bên có mấy cạnh?', n, 'Đếm các cạnh của hình: có ' + n + ' cạnh.'), IL.shape(k)); }
]);
(function () {
  var bank = TOAN[8].bank; delete TOAN[8].bank;
  var SK = [['cau', 'Khối cầu'], ['tru', 'Khối trụ'], ['hop', 'Khối hộp chữ nhật'], ['lapphuong', 'Khối lập phương']];
  function solidQ() { var k = P(SK); return wsv(mc('Hình bên là khối gì?', k[1], SK.map(function (x) { return x[1]; }), 'Khối cầu tròn đều; khối trụ có hai mặt tròn hai đầu; khối hộp chữ nhật và khối lập phương có các mặt phẳng (khối lập phương có các mặt là hình vuông bằng nhau).'), IL.solid(k[0])); }
  TOAN[8].g = [function () { var b = P(bank); return mc(b.q, b.a, b.o, b.e); }, function () { var b = P(bank); return mc(b.q, b.a, b.o, b.e); }, solidQ, solidQ];
  TOAN[8].w = [];
})();
TOAN[2].g = TOAN[2].g.concat([
  function () { var w = [R(1, 5), R(1, 5)], v = P(['quả bí', 'quả dưa', 'bao gạo', 'túi cam']), s = w[0] + w[1]; return wsv(fill('Cân thăng bằng. Hỏi ' + v + ' nặng bao nhiêu ki-lô-gam?', s, 'Cân thăng bằng nên ' + v + ' nặng bằng các quả cân: ' + w[0] + ' + ' + w[1] + ' = ' + s + ' (kg).'), IL.scale(v, w)); },
  function () { var w = [R(1, 5), R(2, 5), R(1, 3)], v = P(['quả bí', 'quả dưa', 'bao gạo']), s = w[0] + w[1] + w[2]; return wsv(fill('Cân thăng bằng. Hỏi ' + v + ' nặng bao nhiêu ki-lô-gam?', s, w.join(' + ') + ' = ' + s + ' (kg).'), IL.scale(v, w)); }
]);
TOAN[10].g = TOAN[10].g.concat([
  function () { var v; do { v = [P([100, 200, 500]), P([100, 200, 500])]; if (R(0, 1)) v.push(P([100, 200])); } while (v.reduce(function (a, b) { return a + b; }, 0) > 1000); var s = v.reduce(function (a, b) { return a + b; }, 0); return wsv(fill('Trong hình có tất cả bao nhiêu tiền? (đơn vị: đồng)', s, v.join(' + ') + ' = ' + s + ' (đồng).'), IL.money(v)); }
]);
TOAN[12].g = TOAN[12].g.concat([
  function () { var r = [['Mèo', R(2, 7)], ['Chó', R(2, 7)], ['Thỏ', R(2, 7)]]; while (r[0][1] === r[1][1] || r[1][1] === r[2][1] || r[0][1] === r[2][1]) r[2][1] = R(2, 7), r[1][1] = R(2, 7); var best = r.slice().sort(function (a, b) { return b[1] - a[1]; })[0]; return wsv(mc('Biểu đồ tranh cho biết số bạn chọn con vật yêu thích (mỗi chấm là 1 bạn). Con vật nào được chọn nhiều nhất?', 'Con ' + best[0].toLowerCase(), ['Con mèo', 'Con chó', 'Con thỏ'], 'Hàng ' + best[0] + ' có nhiều chấm nhất (' + best[1] + ' chấm).'), IL.picChart(r)); },
  function () { var r = [['Cam', R(2, 8)], ['Táo', R(2, 8)], ['Chuối', R(2, 8)]], i = R(0, 2); return wsv(fill('Biểu đồ tranh cho biết số quả mỗi loại (mỗi chấm là 1 quả). Có bao nhiêu quả ' + r[i][0].toLowerCase() + '?', r[i][1], 'Đếm số chấm ở hàng ' + r[i][0] + ': ' + r[i][1] + '.'), IL.picChart(r, '#ffa53a')); },
  function () { var only = R(0, 2), items = only === 0 ? [['#ff5a5f', 6]] : only === 1 ? [['#ff5a5f', 4], ['#1d3fbb', 3]] : [['#1d3fbb', 5]]; var q = only === 1 ? ['có thể', 'Trong hộp có cả bi đỏ và bi xanh nên có thể lấy được bi đỏ.'] : only === 0 ? ['chắc chắn', 'Trong hộp chỉ có bi đỏ nên chắc chắn lấy được bi đỏ.'] : ['không thể', 'Trong hộp không có bi đỏ nên không thể lấy được bi đỏ.']; return wsv(mc('Nhìn hình, lấy 1 viên bi trong hộp. Em … lấy được viên bi đỏ.', q[0], ['chắc chắn', 'có thể', 'không thể'], q[1]), IL.bag(items)); }
]);
TOAN[7].g = TOAN[7].g.concat([
  function () { var k = P([2, 5]), g = R(2, 5); return wsv(mc('Hình vẽ có ' + g + ' nhóm, mỗi nhóm ' + k + ' chấm. Phép nhân nào phù hợp?', k + ' × ' + g, [k + ' + ' + g, k + ' × ' + (g + 1), g + ' + ' + g], k + ' được lấy ' + g + ' lần, viết là ' + k + ' × ' + g + ' = ' + k * g + '.'), IL.groups(g, k)); },
  function () { var k = P([2, 5]), g = R(2, 5); return wsv(fill('Trong hình có tất cả bao nhiêu chấm?', k * g, k + ' × ' + g + ' = ' + k * g + ' (chấm).'), IL.groups(g, k)); }
]);

var SUBJ = {
  'Toán': genSubj(TOAN),
  'Tiếng Việt': { topics: TV.map(function (t) { return t.n; }), list: TV },
  'Tiếng Anh': { topics: EN.map(function (t) { return t.n; }), q: function (ti) { return enQ(ti); }, gen: true },
  'Tự nhiên và Xã hội': { topics: TNXH.map(function (t) { return t.n; }), list: TNXH },
  'Đạo đức': { topics: DD.map(function (t) { return t.n; }), list: DD }
};

/* ti = -1: tổng hợp cả môn */
function qkey(q) { return q.q + '|' + (q.type === 'mc' ? q.options[q.answer] : q.answer); }
function topicQ(TT, ti, lv) {
  var t = TT[ti];
  if (t.mix) return topicQ(TT, P(t.mix), lv);
  if (t.words) { var ws = []; TT.forEach(function (x) { if (x.w) ws = ws.concat(x.w); }); return P(ws)(); }
  var pool = (t.g || []).slice();
  if (t.bank) t.bank.forEach(function (b) { pool.push(function () { return mc(b.q, b.a, b.o, b.e); }); });
  if (t.w && t.w.length) { if (lv >= 2) pool = pool.concat(t.w); if (lv >= 3) pool = pool.concat(t.w, t.w); }
  if (!pool.length) pool = t.w;
  return P(pool)();
}
function genSubj(TT) { return { topics: TT.map(function (t) { return t.n; }), q: function (ti, lv) { return topicQ(TT, ti, lv); }, gen: true, lv: true }; }
function bankSubj(L) { return { topics: L.map(function (t) { return t.n; }), list: L }; }
var GR = { 2: SUBJ };
function makeQuiz(grade, mon, ti, n, lv, recent) {
  var S = GR[grade][mon], out = [], seen = {}; recent = recent || {};
  if (S.gen) {
    for (var tries = 0; out.length < n && tries < n * 60; tries++) {
      var t = ti < 0 ? R(0, S.topics.length - 1) : ti, q = S.q(t, lv);
      var kq = qkey(q); if (seen[kq]) continue;
      if (recent[kq] && tries < n * 40) continue;
      seen[kq] = 1; out.push(q);
    }
  } else {
    var items = [];
    (ti < 0 ? S.list : [S.list[ti]]).forEach(function (t) { items = items.concat(t.bank); });
    var fresh = SH(items.filter(function (b) { return !recent[b.q + '|' + b.a]; })), old = SH(items.filter(function (b) { return recent[b.q + '|' + b.a]; }));
    fresh.concat(old).slice(0, n).forEach(function (b) { out.push(mc(b.q, b.a, b.o, b.e)); });
  }
  return SH(out);
}
function norm(s) { return String(s == null ? '' : s).toLowerCase().normalize('NFC').replace(/[.,!?;:"'()\s]+/g, ' ').trim(); }
function check(q, a) {
  if (a === undefined || a === null || a === '') return false;
  if (q.type === 'mc') return +a === +q.answer;
  var ans = q.answer, k = String(a).trim();
  if (/^\d+$/.test(ans)) { var m = k.replace(/[.\s]/g, '').match(/\d+/); return !!m && String(+m[0]) === ans; }
  if (/^\d+,\d+$/.test(ans)) { var d = k.replace(/\s/g, '').replace(',', '.').match(/\d+(\.\d+)?/); return !!d && Math.abs(parseFloat(d[0]) - parseFloat(ans.replace(',', '.'))) < 1e-9; }
  if (/^\d+\/\d+$/.test(ans)) { var fa = ans.split('/'), fk = k.replace(/\s/g, '').match(/^(\d+)\/(\d+)$/); if (!fk) { var w = k.replace(/\s/g, ''); return /^\d+$/.test(w) && +w * +fa[1] === +fa[0]; } return +fk[2] > 0 && +fk[1] * +fa[1] === +fk[2] * +fa[0]; }
  return norm(a) === norm(ans);
}
function gcd(a, b) { return b ? gcd(b, a % b) : Math.abs(a); }
function fmt(n) { var s = String(n).split('.'); s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.'); return s.join(','); }
root.QB = {
  qkey: qkey, check: check, docso: docso, GR: GR, SUBJ: SUBJ, makeQuiz: makeQuiz,
  addGrade: function (g, subj) { GR[g] = subj; },
  count: function (g, mon, ti) { var S = GR[g][mon]; if (S.gen) return Infinity; var c = 0; (ti < 0 ? S.list : [S.list[ti]]).forEach(function (t) { c += t.bank.length; }); return c; },
  h: { R: R, P: P, SH: SH, uniq: uniq, mc: mc, mcn: mcn, fill: fill, bk: bk, wsv: wsv, genSubj: genSubj, bankSubj: bankSubj, gcd: gcd, fmt: fmt, docso: docso, ct: ct, ILL: IL }
};
})(typeof window !== 'undefined' ? window : globalThis);
