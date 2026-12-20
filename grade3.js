/* Lớp 3 – Toán (Kết nối tri thức với cuộc sống) */
(function () {
'use strict';
var H = QB.h, R = H.R, P = H.P, SH = H.SH, mc = H.mc, mcn = H.mcn, fill = H.fill, wsv = H.wsv, IL = H.ILL, fmt = H.fmt;
function sgn(a, b) { return a > b ? '>' : a < b ? '<' : '='; }
function cmp(q, a, b, ex) { var s = sgn(a, b); return mc(q, s, ['>', '<', '='], ex + (ex ? '\n' : '') + fmt(a) + ' ' + s + ' ' + fmt(b) + '.'); }
var ROM = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX'];
function sol(lg, ex, res, u) { return 'Bài giải\n' + lg + '\n' + ex + ' = ' + fmt(res) + ' (' + u + ')\nĐáp số: ' + fmt(res) + ' ' + u + '.'; }

var T = [
 { n: 'Chủ đề 1: Ôn tập và bổ sung (số đến 1000, cộng trừ, tìm thành phần chưa biết)', g: [
  function () { var a = R(100, 800), b = R(50, 999 - a); return fill(a + ' + ' + b + ' = ?', a + b, 'Đặt tính thẳng cột, cộng từ hàng đơn vị, nhớ sang hàng bên trái khi tổng từ 10 trở lên.\n' + a + ' + ' + b + ' = ' + (a + b) + '.'); },
  function () { var a = R(200, 999), b = R(50, a - 10); return fill(a + ' - ' + b + ' = ?', a - b, 'Đặt tính thẳng cột, trừ từ hàng đơn vị, mượn khi chữ số trên nhỏ hơn.\n' + a + ' - ' + b + ' = ' + (a - b) + '.'); },
  function () { var a = R(100, 500), b = R(100, 400); return fill('… + ' + b + ' = ' + (a + b), a, 'Muốn tìm số hạng, lấy tổng trừ số hạng kia: ' + (a + b) + ' - ' + b + ' = ' + a + '.'); },
  function () { var c = R(100, 500), b = R(100, 400); return fill('… - ' + b + ' = ' + c, b + c, 'Muốn tìm số bị trừ, lấy hiệu cộng số trừ: ' + c + ' + ' + b + ' = ' + (b + c) + '.'); },
  function () { var a = R(400, 999), c = R(100, a - 100); return fill(a + ' - … = ' + c, a - c, 'Muốn tìm số trừ, lấy số bị trừ trừ hiệu: ' + a + ' - ' + c + ' = ' + (a - c) + '.'); },
  function () { var a = R(100, 999), b = R(0, 2) ? R(100, 999) : a; return cmp('Chọn dấu thích hợp: ' + a + ' … ' + b, a, b, 'So sánh từ hàng trăm.'); }
 ], w: [
  function () { var a = R(200, 600), b = R(50, 300); return fill('Thùng thứ nhất có ' + a + ' l dầu, thùng thứ hai có nhiều hơn thùng thứ nhất ' + b + ' l. Hỏi thùng thứ hai có bao nhiêu lít dầu?', a + b, sol('Thùng thứ hai có số lít dầu là:', a + ' + ' + b, a + b, 'l')); },
  function () { var a = R(300, 900), b = R(50, a - 100); return fill('Một trường có ' + a + ' học sinh, trong đó có ' + b + ' học sinh lớp 3. Hỏi trường có bao nhiêu học sinh không học lớp 3?', a - b, sol('Số học sinh không học lớp 3 là:', a + ' - ' + b, a - b, 'học sinh')); }
 ] },
 { n: 'Chủ đề 2: Bảng nhân, bảng chia (2 đến 9), một phần mấy', g: [
  function () { var a = R(3, 9), b = R(1, 10); return fill(a + ' × ' + b + ' = ?', a * b, 'Bảng nhân ' + a + ': ' + a + ' × ' + b + ' = ' + a * b + '.'); },
  function () { var a = R(3, 9), b = R(1, 10); return fill(a * b + ' : ' + a + ' = ?', b, 'Vì ' + a + ' × ' + b + ' = ' + a * b + ' nên ' + a * b + ' : ' + a + ' = ' + b + '.'); },
  function () { var a = R(3, 9), b = R(2, 10); return fill('… × ' + a + ' = ' + a * b, b, 'Muốn tìm thừa số, lấy tích chia cho thừa số kia: ' + a * b + ' : ' + a + ' = ' + b + '.'); },
  function () { var a = R(3, 9), b = R(2, 10); return fill('… : ' + a + ' = ' + b, a * b, 'Muốn tìm số bị chia, lấy thương nhân với số chia: ' + b + ' × ' + a + ' = ' + a * b + '.'); },
  function () { var d = R(2, 6), N = ['', '', 'hai', 'ba', 'tư', 'năm', 'sáu']; return wsv(mc('Đã tô màu vào một phần mấy của hình tròn?', '1/' + d, ['1/2', '1/3', '1/4', '1/5', '1/6'], 'Hình tròn được chia thành ' + d + ' phần bằng nhau, tô màu 1 phần: một phần ' + N[d] + ' (1/' + d + ').'), IL.fraction(1, d)); },
  function () { var d = R(2, 9), k = R(2, 9); return fill('1/' + d + ' của ' + d * k + ' là bao nhiêu?', k, 'Muốn tìm 1/' + d + ' của một số, lấy số đó chia cho ' + d + ': ' + d * k + ' : ' + d + ' = ' + k + '.'); },
  function () { var k = R(3, 9), g = R(2, 5); return wsv(mc('Hình vẽ có ' + g + ' nhóm, mỗi nhóm ' + k + ' chấm. Phép nhân nào phù hợp?', k + ' × ' + g, [k + ' + ' + g, (k + 1) + ' × ' + g, k + ' × ' + (g + 1)], k + ' được lấy ' + g + ' lần: ' + k + ' × ' + g + ' = ' + k * g + '.'), IL.groups(g, k)); }
 ], w: [
  function () { var a = R(3, 9), b = R(3, 9); return fill('Mỗi hộp có ' + a + ' cái bánh. Hỏi ' + b + ' hộp như thế có bao nhiêu cái bánh?', a * b, sol(b + ' hộp có số cái bánh là:', a + ' × ' + b, a * b, 'cái bánh')); },
  function () { var a = R(3, 9), b = R(3, 9); return fill('Có ' + a * b + ' học sinh xếp đều thành ' + a + ' hàng. Hỏi mỗi hàng có bao nhiêu học sinh?', b, sol('Mỗi hàng có số học sinh là:', a * b + ' : ' + a, b, 'học sinh')); },
  function () { var d = P([2, 3, 4, 5]), k = R(3, 9); return fill('Mẹ có ' + d * k + ' quả cam, mẹ biếu bà 1/' + d + ' số cam. Hỏi mẹ biếu bà bao nhiêu quả cam?', k, sol('Mẹ biếu bà số quả cam là:', d * k + ' : ' + d, k, 'quả')); }
 ] },
 { n: 'Chủ đề 3: Hình phẳng, hình khối (trung điểm, hình tròn, góc vuông, hình chữ nhật, hình vuông)', g: [
  function () { var k = R(2, 9); return fill('M là trung điểm của đoạn thẳng AB. AB dài ' + 2 * k + ' cm. Đoạn AM dài bao nhiêu xăng-ti-mét?', k, 'Trung điểm chia đoạn thẳng thành hai phần bằng nhau: ' + 2 * k + ' : 2 = ' + k + ' (cm).'); },
  function () { var r = R(2, 9); return wsv(fill('Hình tròn có bán kính ' + r + ' cm. Đường kính của hình tròn dài bao nhiêu xăng-ti-mét?', 2 * r, 'Đường kính dài gấp 2 lần bán kính: ' + r + ' × 2 = ' + 2 * r + ' (cm).'), IL.circleR(r, 'cm')); },
  function () { var r = R(2, 9); return wsv(fill('Hình tròn có đường kính ' + 2 * r + ' cm. Bán kính dài bao nhiêu xăng-ti-mét?', r, 'Bán kính bằng một nửa đường kính: ' + 2 * r + ' : 2 = ' + r + ' (cm).'), IL.circleR(2 * r, 'cm', true)); },
  function () { var k = P(['vuong', 'nhon', 'tu']); return wsv(mc('Góc trong hình là góc vuông hay góc không vuông?', k === 'vuong' ? 'Góc vuông' : 'Góc không vuông', ['Góc vuông', 'Góc không vuông'], 'Dùng ê ke để kiểm tra: góc vuông khớp đúng với góc của ê ke.'), IL.angle(k)); },
  function () { return P([fill('Hình chữ nhật có mấy góc vuông?', 4, 'Hình chữ nhật có 4 góc vuông.'), mc('Hình vuông có 4 cạnh như thế nào?', 'Bằng nhau', ['Khác nhau', 'Hai cạnh dài, hai cạnh ngắn', 'Ba cạnh bằng nhau'], 'Hình vuông có 4 góc vuông và 4 cạnh bằng nhau.'), mc('Hình chữ nhật có đặc điểm gì?', '4 góc vuông, hai cạnh dài bằng nhau, hai cạnh ngắn bằng nhau', ['4 cạnh bằng nhau và không có góc vuông', '3 góc vuông', 'Chỉ có 2 góc vuông'], 'Hình chữ nhật có 4 góc vuông, 2 chiều dài bằng nhau, 2 chiều rộng bằng nhau.')]); },
  function () { var q = P([['Khối lập phương có mấy mặt?', 6], ['Khối lập phương có mấy đỉnh?', 8], ['Khối lập phương có mấy cạnh?', 12], ['Khối hộp chữ nhật có mấy mặt?', 6]]); return wsv(fill(q[0], q[1], 'Khối lập phương và khối hộp chữ nhật đều có 6 mặt, 8 đỉnh, 12 cạnh.'), IL.solid(q[0].indexOf('lập phương') > 0 ? 'lapphuong' : 'hop')); }
 ], w: [] },
 { n: 'Chủ đề 4: Nhân, chia trong phạm vi 100 (chia có dư, gấp, giảm một số lần)', g: [
  function () { var b = R(2, 9), a = R(11, Math.floor(99 / b) > 11 ? Math.floor(99 / b) : 12); return fill(a + ' × ' + b + ' = ?', a * b, 'Nhân từ hàng đơn vị: ' + (a % 10) + ' × ' + b + ' = ' + (a % 10) * b + '; rồi nhân hàng chục, cộng phần nhớ.\n' + a + ' × ' + b + ' = ' + a * b + '.'); },
  function () { var b = R(2, 9), q = R(11, Math.max(11, Math.floor(99 / b))); return fill(q * b + ' : ' + b + ' = ?', q, 'Chia từ hàng chục. Thử lại: ' + q + ' × ' + b + ' = ' + q * b + '.'); },
  function () { var b = R(2, 9), q = R(2, 15), r = R(1, b - 1), a = q * b + r; return mc(a + ' : ' + b + ' = ?', q + ' (dư ' + r + ')', [(q + 1) + ' (dư ' + r + ')', q + ' (dư ' + (r + b) + ')', q + ' (dư ' + (r === 1 ? 2 : r - 1) + ')'], 'Thử lại: ' + q + ' × ' + b + ' + ' + r + ' = ' + a + '. Số dư ' + r + ' bé hơn số chia ' + b + '.'); },
  function () { var b = R(2, 9), q = R(2, 11), r = R(1, b - 1), a = q * b + r; return fill('Phép chia ' + a + ' : ' + b + ' có số dư là bao nhiêu?', r, a + ' : ' + b + ' = ' + q + ' (dư ' + r + ') vì ' + q + ' × ' + b + ' = ' + q * b + ', ' + a + ' - ' + q * b + ' = ' + r + '.'); },
  function () { var a = R(3, 12), k = R(2, 8); return fill('Gấp ' + a + ' lên ' + k + ' lần được bao nhiêu?', a * k, 'Muốn gấp một số lên nhiều lần, ta nhân số đó với số lần: ' + a + ' × ' + k + ' = ' + a * k + '.'); },
  function () { var a = R(3, 12), k = R(2, 8); return fill('Giảm ' + a * k + ' đi ' + k + ' lần được bao nhiêu?', a, 'Muốn giảm một số đi nhiều lần, ta chia số đó cho số lần: ' + a * k + ' : ' + k + ' = ' + a + '.'); },
  function () { var b = R(2, 9), k = R(2, 9); return fill('Số ' + b * k + ' gấp mấy lần số ' + b + '?', k, 'Muốn biết số lớn gấp mấy lần số bé, ta lấy số lớn chia cho số bé: ' + b * k + ' : ' + b + ' = ' + k + '.'); }
 ], w: [
  function () { var c = R(5, 9), k = R(3, 5); return fill('Năm nay con ' + c + ' tuổi, tuổi mẹ gấp ' + k + ' lần tuổi con. Hỏi năm nay mẹ bao nhiêu tuổi?', c * k, sol('Tuổi mẹ năm nay là:', c + ' × ' + k, c * k, 'tuổi')); },
  function () { var b = R(3, 9), k = R(2, 6); return fill('Đoạn dây xanh dài ' + b * k + ' m, đoạn dây đỏ dài ' + b + ' m. Hỏi đoạn dây xanh dài gấp mấy lần đoạn dây đỏ?', k, sol('Đoạn dây xanh dài gấp đoạn dây đỏ số lần là:', b * k + ' : ' + b, k, 'lần')); },
  function () { var b = P([4, 5, 6]), q = R(5, 12), r = R(1, b - 1), n = q * b + r; return fill('Có ' + n + ' học sinh, mỗi bàn ngồi ' + b + ' bạn. Cần ít nhất bao nhiêu bàn để tất cả đều có chỗ ngồi?', q + 1, n + ' : ' + b + ' = ' + q + ' (dư ' + r + '). Còn ' + r + ' bạn chưa có chỗ nên cần thêm 1 bàn: ' + q + ' + 1 = ' + (q + 1) + ' (bàn).'); }
 ] },
 { n: 'Chủ đề 5: Đơn vị đo: mi-li-mét, gam, mi-li-lít, nhiệt độ', g: [
  function () { var c = P([['1 cm = … mm', 10], ['1 m = … mm', 1000], ['1 kg = … g', 1000], ['1 l = … ml', 1000], ['1 dm = … mm', 100]]); return fill(c[0], c[1], '1 m = 1000 mm; 1 dm = 100 mm; 1 cm = 10 mm; 1 kg = 1000 g; 1 l = 1000 ml.'); },
  function () { var a = R(2, 9); return P([fill(a + ' cm = … mm', a * 10, '1 cm = 10 mm nên ' + a + ' cm = ' + a * 10 + ' mm.'), fill(a + ' kg = … g', a * 1000, '1 kg = 1000 g nên ' + a + ' kg = ' + a * 1000 + ' g.'), fill(a + ' l = … ml', a * 1000, '1 l = 1000 ml nên ' + a + ' l = ' + a * 1000 + ' ml.')]); },
  function () { var x = P([['Quả trứng gà nặng khoảng 50 …', 'g', ['kg', 'ml', 'mm']], ['Chai nước nhỏ chứa khoảng 500 …', 'ml', ['l', 'g', 'kg']], ['Nhiệt độ cơ thể người khoẻ mạnh khoảng 37 …', '°C', ['kg', 'ml', 'cm']], ['Chiếc kim khâu dài khoảng 30 …', 'mm', ['m', 'km', 'g']], ['Bao gạo nặng khoảng 25 …', 'kg', ['g', 'ml', 'mm']]]); return mc(x[0], x[1], x[2], 'Chọn đơn vị phù hợp với độ lớn của vật.'); },
  function () { var a = R(1, 4), b = a * 1000 + P([-200, 0, 300]); return cmp('Chọn dấu thích hợp: ' + a + ' kg … ' + b + ' g', a * 1000, b, a + ' kg = ' + a * 1000 + ' g.'); },
  function () { var a = R(100, 500), b = R(100, 400); return fill(a + ' g + ' + b + ' g = … g', a + b, a + ' + ' + b + ' = ' + (a + b) + ', viết thêm đơn vị g.'); }
 ], w: [
  function () { var a = P([200, 250, 300, 350]), b = P([150, 200, 400, 450]); return fill('Gói kẹo cân nặng ' + a + ' g, gói bánh cân nặng ' + b + ' g. Hỏi cả hai gói cân nặng bao nhiêu gam?', a + b, sol('Cả hai gói cân nặng là:', a + ' + ' + b, a + b, 'g')); },
  function () { var c = P([200, 250, 300]), n = R(2, 4); return fill('Mỗi cốc chứa ' + c + ' ml sữa. Hỏi ' + n + ' cốc như thế chứa bao nhiêu mi-li-lít sữa?', c * n, sol(n + ' cốc chứa số mi-li-lít sữa là:', c + ' × ' + n, c * n, 'ml')); }
 ] },
 { n: 'Chủ đề 6: Nhân, chia trong phạm vi 1000', g: [
  function () { var b = R(2, 9), a = R(100, Math.floor(999 / b)); if (a < 100) a = 100; return fill(a + ' × ' + b + ' = ?', a * b, 'Đặt tính, nhân lần lượt từ hàng đơn vị, hàng chục, hàng trăm và cộng phần nhớ.\n' + a + ' × ' + b + ' = ' + a * b + '.'); },
  function () { var b = R(2, 9), q = R(Math.ceil(100 / b), Math.floor(999 / b)); return fill(q * b + ' : ' + b + ' = ?', q, 'Chia lần lượt từ trái sang phải. Thử lại: ' + q + ' × ' + b + ' = ' + q * b + '.'); },
  function () { var b = R(2, 9), q = R(20, Math.floor(990 / b)), r = R(1, b - 1), a = q * b + r; return fill('Phép chia ' + a + ' : ' + b + ' có thương là bao nhiêu?', q, a + ' : ' + b + ' = ' + q + ' (dư ' + r + ').'); },
  function () { var b = R(2, 9), a = R(20, 110); return mcn(a + ' × ' + b + ' = ?', a * b, a + ' × ' + b + ' = ' + a * b + '.'); }
 ], w: [
  function () { var a = R(105, 245), b = R(2, 4); return fill('Mỗi chuyến xe chở ' + a + ' kg hàng. Hỏi ' + b + ' chuyến xe chở được bao nhiêu ki-lô-gam hàng?', a * b, sol(b + ' chuyến chở được số ki-lô-gam hàng là:', a + ' × ' + b, a * b, 'kg')); },
  function () { var b = R(3, 8), q = R(25, Math.floor(999 / b)); return fill('Có ' + q * b + ' quyển vở chia đều cho ' + b + ' lớp. Hỏi mỗi lớp được bao nhiêu quyển vở?', q, sol('Mỗi lớp được số quyển vở là:', q * b + ' : ' + b, q, 'quyển')); }
 ] },
 { n: 'Chủ đề 7: Biểu thức số, tính giá trị biểu thức', g: [
  function () { var a = R(10, 90), b = R(2, 9), c = R(2, 9); return fill('Tính giá trị biểu thức: ' + a + ' + ' + b + ' × ' + c, a + b * c, 'Nhân, chia trước; cộng, trừ sau: ' + b + ' × ' + c + ' = ' + b * c + '; ' + a + ' + ' + b * c + ' = ' + (a + b * c) + '.'); },
  function () { var a = R(2, 20), b = R(2, 20), c = R(2, 9); return fill('Tính giá trị biểu thức: (' + a + ' + ' + b + ') × ' + c, (a + b) * c, 'Tính trong ngoặc trước: ' + a + ' + ' + b + ' = ' + (a + b) + '; ' + (a + b) + ' × ' + c + ' = ' + (a + b) * c + '.'); },
  function () { var b = R(2, 9), c = R(2, 9), a = b * c + R(5, 80); return fill('Tính giá trị biểu thức: ' + a + ' - ' + b + ' × ' + c, a - b * c, b + ' × ' + c + ' = ' + b * c + '; ' + a + ' - ' + b * c + ' = ' + (a - b * c) + '.'); },
  function () { var b = R(2, 9), q = R(2, 12), c = R(5, 60); return fill('Tính giá trị biểu thức: ' + b * q + ' : ' + b + ' + ' + c, q + c, b * q + ' : ' + b + ' = ' + q + '; ' + q + ' + ' + c + ' = ' + (q + c) + '.'); },
  function () { var a = R(20, 90), b = R(5, 19), c = R(2, 5); return fill('Tính giá trị biểu thức: ' + a + ' - ' + b + ' + ' + c, a - b + c, 'Chỉ có cộng, trừ thì tính từ trái sang phải: ' + a + ' - ' + b + ' = ' + (a - b) + '; ' + (a - b) + ' + ' + c + ' = ' + (a - b + c) + '.'); },
  function () { var a = R(2, 9), b = R(2, 9), c = R(2, 9); return mc('Biểu thức nào có giá trị lớn hơn?', '(' + a + ' + ' + b + ') × ' + c, [a + ' + ' + b + ' × ' + c], '(' + a + ' + ' + b + ') × ' + c + ' = ' + (a + b) * c + '; ' + a + ' + ' + b + ' × ' + c + ' = ' + (a + b * c) + '.'); }
 ], w: [] },
 { n: 'Chủ đề 8: Các số đến 10 000 (so sánh, làm tròn, số La Mã)', g: [
  function () { var d = [R(1, 9), R(0, 9), R(0, 9), R(0, 9)], n = d[0] * 1000 + d[1] * 100 + d[2] * 10 + d[3]; return fill('Số gồm ' + d[0] + ' nghìn, ' + d[1] + ' trăm, ' + d[2] + ' chục và ' + d[3] + ' đơn vị là số nào?', n, 'Viết lần lượt từ hàng nghìn: ' + n + '.'); },
  function () { var a = R(1000, 9999), b = R(0, 2) ? R(1000, 9999) : a; return cmp('Chọn dấu thích hợp: ' + a + ' … ' + b, a, b, 'So sánh từ hàng nghìn, rồi hàng trăm, hàng chục, hàng đơn vị.'); },
  function () { var n = R(1001, 9989); if (n % 10 === 5) n++; var r = Math.round(n / 10) * 10; return fill('Làm tròn số ' + n + ' đến hàng chục được số nào?', r, 'Chữ số hàng đơn vị là ' + (n % 10) + (n % 10 < 5 ? ' (bé hơn 5) nên làm tròn xuống' : ' (từ 5 trở lên) nên làm tròn lên') + ': ' + r + '.'); },
  function () { var n = R(1001, 9949), r = Math.round(n / 100) * 100; return fill('Làm tròn số ' + n + ' đến hàng trăm được số nào?', r, 'Xét chữ số hàng chục là ' + Math.floor(n / 10) % 10 + (Math.floor(n / 10) % 10 < 5 ? ': bé hơn 5 nên làm tròn xuống' : ': từ 5 trở lên nên làm tròn lên') + ' → ' + r + '.'); },
  function () { var n = R(1, 20); return R(0, 1) ? mc('Số La Mã ' + ROM[n] + ' là số nào?', n, [n + 1, n === 1 ? 3 : n - 1, n + 5 > 20 ? n - 5 : n + 5], 'I = 1, V = 5, X = 10. Chữ số I đứng trước V hoặc X thì bớt 1; đứng sau thì thêm 1.\n' + ROM[n] + ' = ' + n + '.') : mc('Số ' + n + ' viết bằng chữ số La Mã là:', ROM[n], [ROM[n === 20 ? 19 : n + 1], ROM[n === 1 ? 2 : n - 1], n <= 10 ? ROM[n + 10] : ROM[n - 10]], 'I = 1, V = 5, X = 10.\n' + n + ' = ' + ROM[n] + '.'); },
  function () { var n = R(1000, 9998); return R(0, 1) ? fill('Số liền sau của ' + n + ' là số nào?', n + 1, n + ' + 1 = ' + (n + 1) + '.') : fill('Số liền trước của ' + n + ' là số nào?', n - 1, n + ' - 1 = ' + (n - 1) + '.'); },
  function () { var k = R(1, 9) * 1000; return wsv(fill('Số thích hợp thay cho dấu "?" trên tia số là số nào?', k, 'Các số tròn nghìn tăng thêm 1000.'), IL.numberLine([String(k - 1000), null, String(k + 1000), String(k + 2000)].map(function (x, i) { return i === 0 && k === 1000 ? '0' : x; }))); }
 ], w: [] },
 { n: 'Chủ đề 9: Chu vi, diện tích hình chữ nhật, hình vuông', g: [
  function () { var a = R(4, 15), b = R(2, a - 1); return wsv(fill('Tính chu vi hình chữ nhật trong hình (đơn vị cm).', (a + b) * 2, 'Chu vi hình chữ nhật = (chiều dài + chiều rộng) × 2 = (' + a + ' + ' + b + ') × 2 = ' + (a + b) * 2 + ' (cm).'), IL.rect(a, b, 'cm')); },
  function () { var a = R(4, 12), b = R(2, a - 1); return wsv(fill('Tính diện tích hình chữ nhật trong hình (đơn vị cm²).', a * b, 'Diện tích hình chữ nhật = chiều dài × chiều rộng = ' + a + ' × ' + b + ' = ' + a * b + ' (cm²).'), IL.rect(a, b, 'cm')); },
  function () { var a = R(2, 12); return wsv(fill('Tính chu vi hình vuông có cạnh ' + a + ' cm.', a * 4, 'Chu vi hình vuông = cạnh × 4 = ' + a + ' × 4 = ' + a * 4 + ' (cm).'), IL.rect(a, a, 'cm', true)); },
  function () { var a = R(2, 9); return wsv(fill('Tính diện tích hình vuông có cạnh ' + a + ' cm (đơn vị cm²).', a * a, 'Diện tích hình vuông = cạnh × cạnh = ' + a + ' × ' + a + ' = ' + a * a + ' (cm²).'), IL.rect(a, a, 'cm', true)); },
  function () { var a = R(3, 12), b = R(3, 12), c = R(3, 12); return fill('Hình tam giác có độ dài ba cạnh là ' + a + ' cm, ' + b + ' cm, ' + c + ' cm. Chu vi hình tam giác là bao nhiêu xăng-ti-mét?', a + b + c, 'Chu vi = tổng độ dài các cạnh: ' + a + ' + ' + b + ' + ' + c + ' = ' + (a + b + c) + ' (cm).'); },
  function () { var k = R(2, 10); return fill('Hình vuông có chu vi ' + 4 * k + ' cm. Cạnh hình vuông dài bao nhiêu xăng-ti-mét?', k, 'Cạnh = chu vi : 4 = ' + 4 * k + ' : 4 = ' + k + ' (cm).'); }
 ], w: [
  function () { var a = R(10, 30), b = R(5, a - 2); return fill('Một mảnh vườn hình chữ nhật có chiều dài ' + a + ' m, chiều rộng ' + b + ' m. Tính chu vi mảnh vườn.', (a + b) * 2, sol('Chu vi mảnh vườn là:', '(' + a + ' + ' + b + ') × 2', (a + b) * 2, 'm')); },
  function () { var b = R(3, 9), k = R(2, 3); return fill('Một tấm bìa hình chữ nhật có chiều rộng ' + b + ' cm, chiều dài gấp ' + k + ' lần chiều rộng. Tính diện tích tấm bìa (đơn vị cm²).', b * b * k, 'Chiều dài: ' + b + ' × ' + k + ' = ' + b * k + ' (cm).\nDiện tích: ' + b * k + ' × ' + b + ' = ' + b * b * k + ' (cm²).'); }
 ] },
 { n: 'Chủ đề 10: Cộng, trừ, nhân, chia trong phạm vi 100 000', g: [
  function () { var a = R(10000, 60000), b = R(1000, 99999 - a > 39999 ? 39999 : 99999 - a); return fill(fmt(a) + ' + ' + fmt(b) + ' = ?', a + b, 'Đặt tính thẳng cột, cộng từ hàng đơn vị.\n' + fmt(a) + ' + ' + fmt(b) + ' = ' + fmt(a + b) + '.'); },
  function () { var a = R(20000, 99999), b = R(1000, a - 1000); return fill(fmt(a) + ' - ' + fmt(b) + ' = ?', a - b, 'Đặt tính thẳng cột, trừ từ hàng đơn vị.\n' + fmt(a) + ' - ' + fmt(b) + ' = ' + fmt(a - b) + '.'); },
  function () { var b = R(2, 9), a = R(1000, Math.floor(99999 / b) > 20000 ? 20000 : Math.floor(99999 / b)); return fill(fmt(a) + ' × ' + b + ' = ?', a * b, fmt(a) + ' × ' + b + ' = ' + fmt(a * b) + '.'); },
  function () { var b = R(2, 9), q = R(1000, Math.floor(99999 / b)); return fill(fmt(q * b) + ' : ' + b + ' = ?', q, 'Chia lần lượt từ hàng cao nhất. Thử lại: ' + fmt(q) + ' × ' + b + ' = ' + fmt(q * b) + '.'); },
  function () { var a = R(1, 9) * 1000, b = R(1, 9) * 1000; return fill(fmt(a) + ' + ' + fmt(b) + ' = ? (tính nhẩm)', a + b, a / 1000 + ' nghìn + ' + b / 1000 + ' nghìn = ' + (a + b) / 1000 + ' nghìn.'); }
 ], w: [
  function () { var a = R(10000, 40000), b = R(5000, 30000); return fill('Một nhà máy tháng Một sản xuất được ' + fmt(a) + ' sản phẩm, tháng Hai sản xuất được ' + fmt(b) + ' sản phẩm. Hỏi cả hai tháng sản xuất được bao nhiêu sản phẩm?', a + b, sol('Cả hai tháng sản xuất được số sản phẩm là:', fmt(a) + ' + ' + fmt(b), a + b, 'sản phẩm')); },
  function () { var p = P([5000, 8000, 12000, 15000]), n = R(2, 5); return fill('Mỗi quyển truyện giá ' + fmt(p) + ' đồng. Mua ' + n + ' quyển truyện hết bao nhiêu tiền?', p * n, sol('Mua ' + n + ' quyển truyện hết số tiền là:', fmt(p) + ' × ' + n, p * n, 'đồng')); }
 ] },
 { n: 'Chủ đề 11: Các số đến 100 000; xem đồng hồ, tháng – năm, tiền Việt Nam', g: [
  function () { var d = [R(1, 9), R(0, 9), R(0, 9), R(0, 9), R(0, 9)], n = +d.join(''); return fill('Số gồm ' + d[0] + ' chục nghìn, ' + d[1] + ' nghìn, ' + d[2] + ' trăm, ' + d[3] + ' chục và ' + d[4] + ' đơn vị là số nào?', n, 'Viết lần lượt từ hàng chục nghìn: ' + fmt(n) + '.'); },
  function () { var a = R(10000, 99999), b = R(0, 2) ? R(10000, 99999) : a; return cmp('Chọn dấu thích hợp: ' + fmt(a) + ' … ' + fmt(b), a, b, 'So sánh từ hàng chục nghìn.'); },
  function () { var n = R(10001, 99499), r = Math.round(n / 1000) * 1000; return fill('Làm tròn số ' + fmt(n) + ' đến hàng nghìn được số nào?', r, 'Xét chữ số hàng trăm là ' + Math.floor(n / 100) % 10 + ': ' + (Math.floor(n / 100) % 10 < 5 ? 'bé hơn 5 nên làm tròn xuống' : 'từ 5 trở lên nên làm tròn lên') + ' → ' + fmt(r) + '.'); },
  function () { var h = R(1, 12), m = R(1, 11) * 5; return wsv(mc('Đồng hồ trong hình chỉ mấy giờ?', h + ' giờ ' + m + ' phút', [h + ' giờ ' + (m === 55 ? 50 : m + 5) + ' phút', (h % 12 + 1) + ' giờ ' + m + ' phút', (m / 5) + ' giờ ' + (h * 5 % 60) + ' phút'], 'Kim dài chỉ số ' + m / 5 + ' nên là ' + m + ' phút (mỗi số cách nhau 5 phút).\nĐồng hồ chỉ ' + h + ' giờ ' + m + ' phút.'), IL.clock(h, m)); },
  function () { var x = P([['Tháng Tư có bao nhiêu ngày?', 30], ['Tháng Bảy có bao nhiêu ngày?', 31], ['Tháng Chín có bao nhiêu ngày?', 30], ['Tháng Mười có bao nhiêu ngày?', 31], ['Một năm có bao nhiêu tháng?', 12], ['Tháng Mười một có bao nhiêu ngày?', 30]]); return fill(x[0], x[1], 'Tháng có 31 ngày: 1, 3, 5, 7, 8, 10, 12. Tháng có 30 ngày: 4, 6, 9, 11. Tháng 2 có 28 hoặc 29 ngày.'); },
  function () { var v; do { v = [P([2000, 5000, 10000]), P([1000, 2000, 5000])]; if (R(0, 1)) v.push(P([500, 1000, 2000])); } while (false); var s = v.reduce(function (a, b) { return a + b; }, 0); return wsv(fill('Trong hình có tất cả bao nhiêu tiền? (đơn vị: đồng)', s, v.map(fmt).join(' + ') + ' = ' + fmt(s) + ' (đồng).'), IL.money(v)); }
 ], w: [
  function () { var p = P([3000, 4000, 6000, 7000]), c = P([10000, 20000]); return fill('Em mua một cái bút giá ' + fmt(p) + ' đồng và đưa cô bán hàng tờ ' + fmt(c) + ' đồng. Cô trả lại em bao nhiêu tiền?', c - p, sol('Cô trả lại em số tiền là:', fmt(c) + ' - ' + fmt(p), c - p, 'đồng')); }
 ] },
 { n: 'Chủ đề 12: Thống kê, xác suất', g: [
  function () { var rows = [['Toán', R(4, 12)], ['T.Việt', R(4, 12)], ['T.Anh', R(4, 12)], ['Mĩ thuật', R(4, 12)]], i = R(0, 3); return wsv(fill('Biểu đồ cột cho biết số bạn lớp 3A thích mỗi môn học. Có bao nhiêu bạn thích môn ' + rows[i][0] + '?', rows[i][1], 'Đọc số ghi trên đầu cột ' + rows[i][0] + ': ' + rows[i][1] + ' bạn.'), IL.barChart(rows)); },
  function () { var rows = [['Cam', R(3, 15)], ['Xoài', R(3, 15)], ['Ổi', R(3, 15)]]; var s = rows.reduce(function (a, r) { return a + r[1]; }, 0); return wsv(fill('Biểu đồ cột cho biết số cây trong vườn. Vườn có tất cả bao nhiêu cây?', s, rows.map(function (r) { return r[1]; }).join(' + ') + ' = ' + s + ' (cây).'), IL.barChart(rows)); },
  function () { var only = R(0, 2), items = only === 0 ? [['#ff5a5f', 6]] : only === 1 ? [['#ff5a5f', 4], ['#ffd23f', 3]] : [['#ffd23f', 6]]; var q = only === 1 ? ['có thể', 'Trong túi có cả bi đỏ và bi vàng nên có thể lấy được bi vàng.'] : only === 0 ? ['không thể', 'Trong túi chỉ có bi đỏ nên không thể lấy được bi vàng.'] : ['chắc chắn', 'Trong túi chỉ có bi vàng nên chắc chắn lấy được bi vàng.']; return wsv(mc('Lấy 1 viên bi trong túi. Em … lấy được viên bi vàng.', q[0], ['chắc chắn', 'có thể', 'không thể'], q[1]), IL.bag(items)); },
  function () { var a = R(5, 15), b = R(5, 15), c = R(5, 15); return fill('Bảng số liệu: Lớp 3A thu được ' + a + ' kg giấy vụn, lớp 3B thu được ' + b + ' kg, lớp 3C thu được ' + c + ' kg. Cả ba lớp thu được bao nhiêu ki-lô-gam giấy vụn?', a + b + c, a + ' + ' + b + ' + ' + c + ' = ' + (a + b + c) + ' (kg).'); }
 ], w: [] },
 { n: 'Ôn tập cuối năm', mix: [0, 1, 3, 4, 5, 6, 7, 8, 9, 10] },
 { n: 'Toán có lời văn tổng hợp', words: true }
];
T.forEach(function (t) { if (!t.w) t.w = []; });
QB.L3 = QB.L3 || {};
QB.L3['Toán'] = H.genSubj(T);
})();
