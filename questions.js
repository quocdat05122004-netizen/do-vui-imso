module.exports = [
  { q: 'Số nào chia hết cho 5?', options: ['342', '405', '551', '128'], answer: 1,
    explain: 'Số chia hết cho 5 có chữ số tận cùng là 0 hoặc 5. Chỉ có 405.' },
  { q: 'Số nào chia hết cho 9?', options: ['345', '621', '704', '532'], answer: 1,
    explain: 'Số chia hết cho 9 khi tổng các chữ số chia hết cho 9. 6 + 2 + 1 = 9. Các số khác có tổng 12, 11, 10.' },
  { q: 'Số nào chia hết cho cả 2 và 3?', options: ['135', '246', '254', '333'], answer: 1,
    explain: '246 có tận cùng 6 (chẵn) nên chia hết cho 2, và 2 + 4 + 6 = 12 chia hết cho 3. Số 135 và 333 lẻ; 254 có tổng 11.' },
  { q: 'Điền chữ số vào ô trống để số 3☐5 chia hết cho 3.', options: ['0', '2', '4', '6'], answer: 2,
    explain: 'Tổng các chữ số 3 + ☐ + 5 = 8 + ☐ phải chia hết cho 3. Thử: 8, 10, 12, 14, chỉ có 12 được, nên ☐ = 4. Số đó là 345.' },
  { q: 'Có 17 cái bánh chia đều cho 5 bạn. Mỗi bạn được nhiều nhất mấy cái, còn thừa mấy cái?', options: ['3 cái, thừa 2 cái', '3 cái, thừa 1 cái', '2 cái, thừa 7 cái', '4 cái, thừa 3 cái'], answer: 0,
    explain: 'Mỗi bạn 3 cái thì hết 5 × 3 = 15 cái, còn thừa 17 − 15 = 2 cái (2 cái không đủ chia thêm cho 5 bạn). Phần thừa này sắp học có tên là số dư.' },
  { q: 'Lớp có 26 bạn xếp thành các hàng, mỗi hàng 4 bạn. Hàng cuối cùng không đủ 4 bạn. Hàng cuối có mấy bạn?', options: ['1 bạn', '2 bạn', '3 bạn', '4 bạn'], answer: 1,
    explain: '6 hàng đủ thì có 4 × 6 = 24 bạn. Còn 26 − 24 = 2 bạn đứng ở hàng cuối.' },
  { q: 'Thử thách: Có 20 cái kẹo chia đều cho 6 bạn. Cần thêm ít nhất mấy cái kẹo để chia đều cho 6 bạn mà không thừa cái nào?', options: ['1 cái', '2 cái', '4 cái', '6 cái'], answer: 2,
    explain: 'Số kẹo chia đều được cho 6 bạn là 6, 12, 18, 24, … Số gần nhất lớn hơn 20 là 24, nên cần thêm 24 − 20 = 4 cái.' }
];
