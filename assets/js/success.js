const countdownDate = new Date('2026-06-16T00:00:00');

function updateCountdown(elements) {
  const now = new Date();
  const diff = Math.abs(countdownDate - now);
  const seconds = Math.max(0, Math.floor(diff / 1000));
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  if (!elements) return;
  const { daysEl, hoursEl, minutesEl, secondsEl } = elements;
  if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
  if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
  if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
  if (secondsEl) secondsEl.textContent = String(secs).padStart(2, '0');
}

document.addEventListener('DOMContentLoaded', () => {
  const daysEl = document.getElementById('days');
  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');
  const elements = { daysEl, hoursEl, minutesEl, secondsEl };
  if (daysEl || hoursEl || minutesEl || secondsEl) {
    updateCountdown(elements);
    setInterval(() => updateCountdown(elements), 1000);
  }
});
