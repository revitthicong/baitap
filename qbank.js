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

var SUBJ = {
  'Toán': { topics: TOAN.map(function (t) { return t.n; }), q: function (ti, lv) { return toanQ(ti, lv); }, gen: true },
  'Tiếng Việt': { topics: TV.map(function (t) { return t.n; }), list: TV },
  'Tiếng Anh': { topics: EN.map(function (t) { return t.n; }), q: function (ti) { return enQ(ti); }, gen: true },
  'Tự nhiên và Xã hội': { topics: TNXH.map(function (t) { return t.n; }), list: TNXH },
  'Đạo đức': { topics: DD.map(function (t) { return t.n; }), list: DD }
};

/* ti = -1: tổng hợp cả môn */
function makeQuiz(mon, ti, n, lv) {
  var S = SUBJ[mon], out = [], seen = {};
  if (S.gen) {
    for (var k = 0, tries = 0; out.length < n && tries < n * 30; tries++) {
      var t = ti < 0 ? R(0, S.topics.length - 1) : ti, q = S.q(t, lv);
      if (seen[q.q]) continue; seen[q.q] = 1; out.push(q);
    }
  } else {
    var items = [];
    (ti < 0 ? S.list : [S.list[ti]]).forEach(function (t) { items = items.concat(t.bank); });
    SH(items).slice(0, n).forEach(function (b) { out.push(mc(b.q, b.a, b.o, b.e)); });
  }
  return out;
}
function norm(s) { return String(s == null ? '' : s).toLowerCase().normalize('NFC').replace(/[.,!?;:"'()\s]+/g, ' ').trim(); }
function check(q, a) {
  if (a === undefined || a === null || a === '') return false;
  if (q.type === 'mc') return +a === +q.answer;
  if (/^\d+$/.test(q.answer)) { var m = String(a).replace(/[.\s]/g, '').match(/\d+/); return !!m && String(+m[0]) === q.answer; }
  return norm(a) === norm(q.answer);
}
root.QB = { SUBJ: SUBJ, makeQuiz: makeQuiz, check: check, docso: docso };
})(typeof window !== 'undefined' ? window : globalThis);
