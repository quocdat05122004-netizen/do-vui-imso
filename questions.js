module.exports = [
  { q: 'Số nào là số nguyên tố?', options: ['21', '27', '29', '33'], answer: 2,
    explain: '29 chỉ chia hết cho 1 và chính nó. Các số khác đều chia hết cho 3: 21 = 3 × 7, 27 = 3 × 9, 33 = 3 × 11.' },
  { q: 'Số nào KHÔNG phải là số nguyên tố?', options: ['2', '13', '51', '37'], answer: 2,
    explain: '51 = 3 × 17 (tổng chữ số 5 + 1 = 6 chia hết cho 3), nên 51 không phải số nguyên tố. 2, 13, 37 đều là số nguyên tố.' },
  { q: 'Có bao nhiêu số nguyên tố nhỏ hơn 20?', options: ['7', '8', '9', '10'], answer: 1,
    explain: 'Các số nguyên tố nhỏ hơn 20 là 2, 3, 5, 7, 11, 13, 17, 19: có 8 số. Nhớ rằng 1 không phải số nguyên tố.' },
  { q: 'Phân tích số 60 ra thừa số nguyên tố, ta được:', options: ['2 × 2 × 3 × 5', '2 × 3 × 10', '4 × 3 × 5', '2 × 2 × 15'], answer: 0,
    explain: '60 = 2 × 30 = 2 × 2 × 15 = 2 × 2 × 3 × 5. Các cách khác còn chứa 10, 4 hoặc 15, đó không phải số nguyên tố.' },
  { q: 'Số nào được phân tích ra thừa số nguyên tố là 2 × 3 × 3 × 5?', options: ['30', '45', '60', '90'], answer: 3,
    explain: '2 × 3 × 3 × 5 = 6 × 15 = 90.' },
  { q: 'Số nguyên tố chẵn duy nhất là số nào?', options: ['0', '1', '2', '4'], answer: 2,
    explain: '2 chỉ chia hết cho 1 và 2 nên là số nguyên tố. Mọi số chẵn lớn hơn 2 đều chia hết cho 2 nên không phải số nguyên tố. 0 và 1 không phải số nguyên tố.' },
  { q: 'Thử thách: Hai số nguyên tố có tổng bằng 15. Tích của hai số đó là bao nhiêu?', options: ['26', '50', '54', '56'], answer: 0,
    explain: 'Tổng 15 là số lẻ, nên phải có một số chẵn. Số nguyên tố chẵn duy nhất là 2, số còn lại là 15 − 2 = 13 (là số nguyên tố). Tích: 2 × 13 = 26.' }
];
