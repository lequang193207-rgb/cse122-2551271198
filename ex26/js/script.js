'use strict';

const frmClb = document.getElementById('frmClb');
const ketQua = document.getElementById('ketQua');

if (frmClb && ketQua) {
  frmClb.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!frmClb.checkValidity()) {
      frmClb.reportValidity();
      frmClb.querySelector(':invalid')?.focus();
      return;
    }
    const hoTen = document.getElementById('hoTen').value.trim();
    const maSv = document.getElementById('maSv').value.trim();
    const lop = document.getElementById('lop').value;
    const kn = frmClb.querySelector('input[name="kn"]:checked')?.value || 'HTML5 / CSS3';

    ketQua.textContent = `Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kn}`;
    ketQua.classList.remove('d-none');
  });

  frmClb.addEventListener('reset', () => {
    ketQua.textContent = '';
    ketQua.classList.add('d-none');
  });
}
