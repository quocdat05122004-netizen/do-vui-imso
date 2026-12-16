module.exports = [
  { q: 'Tìm số tiếp theo của dãy: 3, 7, 11, 15, …', options: ['17', '18', '19', '20'], answer: 2,
    explain: 'Mỗi số hơn số đứng trước 4 đơn vị, nên số tiếp theo là 15 + 4 = 19.' },
  { q: 'Dãy số 2, 4, 6, 8, …, 40 có bao nhiêu số?', options: ['19 số', '20 số', '21 số', '38 số'], answer: 1,
    explain: 'Hai số liền nhau cách nhau 2. Số các số = (40 − 2) : 2 + 1 = 20.' },
  { q: 'Lan xâu hạt cườm theo thứ tự: đỏ, xanh, vàng, đỏ, xanh, vàng, … Hạt thứ 20 màu gì?', options: ['Đỏ', 'Xanh', 'Vàng', 'Không biết được'], answer: 1,
    explain: 'Cứ 3 hạt lặp lại một lần. 20 = 3 × 6 + 2, nên hạt thứ 20 giống hạt thứ 2: màu xanh.' },
  { q: 'Có 23 cái kẹo chia đều cho 4 bạn. Mỗi bạn được nhiều nhất bao nhiêu cái và còn thừa mấy cái?', options: ['5 cái, thừa 3 cái', '6 cái, thừa 1 cái', '5 cái, thừa 2 cái', '4 cái, thừa 7 cái'], answer: 0,
    explain: '23 = 4 × 5 + 3. Mỗi bạn được 5 cái, thừa 3 cái (số kẹo thừa phải ít hơn 4).' },
  { q: 'Lớp có 30 bạn. Cô muốn xếp thành các hàng có số bạn bằng nhau, không thừa ai. Cách nào KHÔNG làm được?', options: ['Mỗi hàng 3 bạn', 'Mỗi hàng 4 bạn', 'Mỗi hàng 5 bạn', 'Mỗi hàng 6 bạn'], answer: 1,
    explain: '30 = 3 × 10 = 5 × 6 = 6 × 5, đều vừa đủ. Còn 30 = 4 × 7 + 2: xếp hàng 4 thì thừa 2 bạn.' },
  { q: 'Minh có một túi bi. Chia đều cho 3 bạn thì thừa 1 viên. Túi bi của Minh có thể có bao nhiêu viên?', options: ['15 viên', '17 viên', '19 viên', '21 viên'], answer: 2,
    explain: '19 = 3 × 6 + 1, thừa 1 viên. Thử các số khác: 15 = 3 × 5 và 21 = 3 × 7 vừa hết; 17 = 3 × 5 + 2 thừa 2 viên.' }
];
