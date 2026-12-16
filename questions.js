module.exports = [
  { q: 'Số nào chia hết cho cả 2 và 5?', options: ['125', '250', '252', '205'], answer: 1,
    explain: 'Số chia hết cho cả 2 và 5 phải có chữ số tận cùng là 0. Chỉ có 250.' },
  { q: 'Số nào chia hết cho 3?', options: ['241', '352', '513', '701'], answer: 2,
    explain: 'Số chia hết cho 3 khi tổng các chữ số chia hết cho 3. 5 + 1 + 3 = 9 chia hết cho 3. Các số khác có tổng 7, 10, 8.' },
  { q: 'Điền chữ số vào ô trống để số 4☐7 chia hết cho 9.', options: ['2', '5', '7', '0'], answer: 2,
    explain: 'Số chia hết cho 9 khi tổng các chữ số chia hết cho 9. 4 + ☐ + 7 = 11 + ☐ phải bằng 18, nên ☐ = 7. Số đó là 477.' },
  { q: 'Số nào chia hết cho 4?', options: ['314', '526', '732', '918'], answer: 2,
    explain: 'Số chia hết cho 4 khi hai chữ số cuối tạo thành số chia hết cho 4. 32 = 4 × 8, còn 14, 26, 18 không chia hết cho 4.' },
  { q: 'Có 47 cái kẹo chia đều cho 6 bạn. Mỗi bạn được nhiều nhất bao nhiêu cái và còn thừa mấy cái?', options: ['7 cái, thừa 5 cái', '8 cái, thừa 1 cái', '7 cái, thừa 4 cái', '6 cái, thừa 11 cái'], answer: 0,
    explain: '47 = 6 × 7 + 5. Mỗi bạn được 7 cái, thừa 5 cái (số thừa phải nhỏ hơn 6).' },
  { q: 'Thử thách: Một túi bi có từ 20 đến 40 viên. Chia đều cho 2 bạn thì thừa 1 viên, chia đều cho 5 bạn thì thừa 4 viên, chia đều cho 3 bạn thì vừa hết. Túi có bao nhiêu viên bi?', options: ['24 viên', '29 viên', '35 viên', '39 viên'], answer: 3,
    explain: 'Chia 5 thừa 4 nên chữ số tận cùng là 4 hoặc 9; chia 2 thừa 1 (số lẻ) nên tận cùng là 9: có thể là 29 hoặc 39. Chia hết cho 3: 2 + 9 = 11 (không), 3 + 9 = 12 (có). Vậy túi có 39 viên.' }
];
