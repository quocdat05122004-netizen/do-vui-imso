module.exports = [
  { q: 'Số nào chia hết cho cả 2 và 5?', options: ['125', '250', '252', '205'], answer: 1,
    explain: 'Số chia hết cho cả 2 và 5 phải có chữ số tận cùng là 0. Chỉ có 250.' },
  { q: 'Số nào chia hết cho 3?', options: ['241', '352', '513', '701'], answer: 2,
    explain: 'Số chia hết cho 3 khi tổng các chữ số chia hết cho 3. 5 + 1 + 3 = 9 chia hết cho 3. Các số khác có tổng 7, 10, 8.' },
  { q: 'Điền chữ số vào ô trống để số 4☐7 chia hết cho 9.', options: ['2', '5', '7', '0'], answer: 2,
    explain: 'Số chia hết cho 9 khi tổng các chữ số chia hết cho 9. 4 + ☐ + 7 = 11 + ☐ phải bằng 18, nên ☐ = 7. Số đó là 477.' },
  { q: 'Số nào chia hết cho 4?', options: ['314', '526', '732', '918'], answer: 2,
    explain: 'Số chia hết cho 4 khi hai chữ số cuối tạo thành số chia hết cho 4. 32 = 4 × 8, còn 14, 26, 18 không chia hết cho 4.' },
  { q: 'Số nào chia hết cho cả 2 và 3?', options: ['235', '234', '321', '142'], answer: 1,
    explain: 'Chia hết cho 2: chữ số tận cùng chẵn. Chia hết cho 3: tổng các chữ số chia hết cho 3. 234 có tận cùng 4 (chẵn) và 2 + 3 + 4 = 9. Số 235 và 321 lẻ; 142 có tổng 7.' },
  { q: 'Thử thách: Số nhỏ nhất có 3 chữ số chia hết cho cả 2, 3 và 5 là số nào?', options: ['100', '105', '120', '150'], answer: 2,
    explain: 'Chia hết cho cả 2 và 5 thì tận cùng là 0: thử 100, 110, 120, … Cần thêm tổng các chữ số chia hết cho 3: 100 (tổng 1), 110 (tổng 2), 120 (tổng 3, được). Vậy số cần tìm là 120.' }
];
