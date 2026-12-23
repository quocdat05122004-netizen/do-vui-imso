module.exports = [
  { q: 'Phép chia 38 : 5 có kết quả là:', options: ['7 dư 3', '6 dư 8', '7 dư 2', '8 dư 2'], answer: 0,
    explain: '5 × 7 = 35, 38 − 35 = 3. Vậy 38 : 5 = 7 dư 3. (6 dư 8 sai vì số dư 8 lớn hơn số chia 5; 8 × 5 = 40 lớn hơn 38.)' },
  { q: 'Trong phép chia cho 6, số dư lớn nhất có thể là bao nhiêu?', options: ['4', '5', '6', '7'], answer: 1,
    explain: 'Số dư luôn nhỏ hơn số chia. Chia cho 6 thì số dư chỉ có thể là 0, 1, 2, 3, 4, 5. Lớn nhất là 5.' },
  { q: 'Một số chia cho 4 được thương là 9 và số dư là 3. Số đó là:', options: ['36', '39', '33', '40'], answer: 1,
    explain: 'Số bị chia = số chia × thương + số dư = 4 × 9 + 3 = 39.' },
  { q: 'Có 50 học sinh đi tham quan, mỗi xe chở được 8 em. Cần ít nhất bao nhiêu xe để chở hết các em?', options: ['5 xe', '6 xe', '7 xe', '8 xe'], answer: 2,
    explain: '50 : 8 = 6 dư 2. 6 xe chở được 48 em, còn 2 em cần thêm 1 xe nữa. Vậy cần 7 xe.' },
  { q: 'An có 23 viên bi, Bình có 19 viên bi. Hai bạn gộp bi lại rồi chia đều cho 5 bạn. Còn thừa mấy viên?', options: ['2 viên', '3 viên', '4 viên', '7 viên'], answer: 0,
    explain: '23 + 19 = 42, 42 : 5 = 8 dư 2. Cách khác: 23 chia 5 dư 3, 19 chia 5 dư 4; 3 + 4 = 7, mà 7 chia 5 dư 2.' },
  { q: 'Một túi kẹo chia đều cho 6 bạn thì thừa 5 cái. Nếu chia đều túi kẹo đó cho 3 bạn thì thừa mấy cái?', options: ['0 cái', '1 cái', '2 cái', '5 cái'], answer: 2,
    explain: 'Số kẹo = 6 × (một số) + 5. Phần 6 × (một số) chia hết cho 3, còn 5 chia 3 dư 2. Vậy thừa 2 cái. Thử: 11 kẹo chia 3 dư 2, 17 kẹo chia 3 dư 2.' },
  { q: 'Thử thách: Một đoàn có từ 40 đến 70 học sinh. Xếp hàng 3, hàng 4 hay hàng 5 đều thừa đúng 1 bạn. Đoàn có bao nhiêu học sinh?', options: ['49', '59', '61', '65'], answer: 2,
    explain: 'Bớt 1 bạn thì xếp hàng 3, 4, 5 đều vừa đủ, nên số đó chia hết cho 3, 4 và 5, tức chia hết cho 60. Từ 39 đến 69 chỉ có 60. Vậy đoàn có 60 + 1 = 61 học sinh.' }
];
