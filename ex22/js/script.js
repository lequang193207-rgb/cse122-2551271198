'use strict';

const toggleBtn = document.getElementById('themeToggle');
const statusText = document.getElementById('statusText');

if (toggleBtn && statusText) {
  toggleBtn.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('toi');
    toggleBtn.setAttribute('aria-checked', String(isDark));
    statusText.textContent = isDark
      ? 'Đây là giao diện ở chế độ TỐI (đang bật).'
      : 'Đây là giao diện ở chế độ SÁNG (mặc định).';
  });
}
