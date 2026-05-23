// =============================================
// Client-side JavaScript
// =============================================
(function () {
  'use strict';

  // --- DOM Elements ---
  const elHours    = document.getElementById('hours');
  const elMinutes  = document.getElementById('minutes');
  const elSeconds  = document.getElementById('seconds');
  const elDate     = document.getElementById('current-date');
  const inputName  = document.getElementById('input-name');
  const btnLog     = document.getElementById('btn-log');
  const logsList   = document.getElementById('logs-list');
  const logsEmpty  = document.getElementById('logs-empty');
  const toastBox   = document.getElementById('toast-container');

  // --- Restore saved name from localStorage ---
  const savedName = localStorage.getItem('time_logger_name');
  if (savedName) inputName.value = savedName;

  // --- Utility: pad number to 2 digits ---
  const pad = (n) => String(n).padStart(2, '0');

  // --- Vietnamese day names ---
  const dayNames = [
    'Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư',
    'Thứ năm', 'Thứ sáu', 'Thứ bảy',
  ];

  // =========================================
  // CLOCK — cập nhật mỗi giây
  // =========================================
  function updateClock() {
    const now = new Date();
    elHours.textContent   = pad(now.getHours());
    elMinutes.textContent = pad(now.getMinutes());
    elSeconds.textContent = pad(now.getSeconds());

    const day   = dayNames[now.getDay()];
    const date  = pad(now.getDate());
    const month = pad(now.getMonth() + 1);
    const year  = now.getFullYear();
    elDate.textContent = `${day}, ${date}/${month}/${year}`;
  }

  updateClock();
  setInterval(updateClock, 1000);

  // =========================================
  // TOAST NOTIFICATION
  // =========================================
  function showToast(message, type = 'success') {
    const icons = {
      success: `<svg class="toast__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`,
      error:   `<svg class="toast__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`,
    };

    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.innerHTML = `${icons[type] || ''}<span>${message}</span>`;
    toastBox.appendChild(toast);

    // Auto-dismiss after 3.5 seconds
    setTimeout(() => {
      toast.style.animation = 'toastOut 0.3s var(--ease-out) forwards';
      toast.addEventListener('animationend', () => toast.remove());
    }, 3500);
  }

  // =========================================
  // FORMAT DATETIME from ISO / MySQL string
  // =========================================
  function formatLogTime(raw) {
    const d = new Date(raw);
    if (isNaN(d.getTime())) return raw;
    return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}  —  ${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
  }

  // =========================================
  // RENDER LOG ITEM
  // =========================================
  function createLogItem(log, prepend = false) {
    const li = document.createElement('li');
    li.className = 'log-item';
    li.innerHTML = `
      <span class="log-item__id">#${log.id}</span>
      <span class="log-item__name">${log.full_name || ''}</span>
      <span class="log-item__time">${formatLogTime(log.log_time)}</span>
    `;
    if (prepend) {
      logsList.prepend(li);
    } else {
      logsList.appendChild(li);
    }
    logsEmpty.classList.remove('visible');
  }

  // =========================================
  // FETCH RECENT LOGS ON PAGE LOAD
  // =========================================
  async function loadLogs() {
    try {
      const res  = await fetch('/api/logs');
      const json = await res.json();
      if (json.success && json.data.length > 0) {
        json.data.forEach((log) => createLogItem(log));
      } else {
        logsEmpty.classList.add('visible');
      }
    } catch {
      // Silently ignore — server may not be connected
      logsEmpty.classList.add('visible');
    }
  }

  loadLogs();

  // =========================================
  // BUTTON CLICK — Save time log
  // =========================================
  btnLog.addEventListener('click', async () => {
    // Validate name input
    const nameValue = inputName.value.trim();
    if (!nameValue) {
      inputName.classList.add('input--error');
      inputName.focus();
      showToast('Vui lòng nhập họ tên trước khi ghi nhận!', 'error');
      setTimeout(() => inputName.classList.remove('input--error'), 600);
      return;
    }

    // Prevent double-click
    if (btnLog.disabled) return;
    btnLog.disabled = true;

    // Save name to localStorage
    localStorage.setItem('time_logger_name', nameValue);

    // Show spinner
    const originalHTML = btnLog.innerHTML;
    btnLog.innerHTML = `<div class="spinner"></div> Đang lưu...`;

    try {
      const res  = await fetch('/api/log-time', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ full_name: nameValue }),
      });
      const json = await res.json();

      if (json.success) {
        showToast(json.message, 'success');
        createLogItem(json.data, true);
      } else {
        showToast(json.message || 'Lỗi không xác định', 'error');
      }
    } catch (err) {
      showToast('Không thể kết nối đến server!', 'error');
    } finally {
      btnLog.innerHTML  = originalHTML;
      btnLog.disabled   = false;
    }
  });
})();
