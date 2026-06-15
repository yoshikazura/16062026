function showSection(id) {
  const sections = document.querySelectorAll('.section');
  sections.forEach(sec => {
    sec.classList.remove('active');
    sec.setAttribute('aria-hidden', 'true');
  });

  const target = document.getElementById(id);
  if (target) {
    target.classList.add('active');
    target.removeAttribute('aria-hidden');
  } else {
    console.warn('Section tidak ditemukan:', id);
  }
}

/* =========================
   🎧 MUSIC SYSTEM (TAMBAHAN BARU)
========================= */
const bgm = document.getElementById("bgm");

function startMusic() {
  if (!bgm) return;

  bgm.volume = 0;
  bgm.play();

  let v = 0;
  const fade = setInterval(() => {
    v += 0.02;
    if (v >= 0.4) {
      v = 0.4;
      clearInterval(fade);
    }
    bgm.volume = v;
  }, 100);
}

function tensionMusic() {
  if (!bgm) return;

  let v = bgm.volume;

  const interval = setInterval(() => {
    v -= 0.02;
    if (v <= 0.1) {
      v = 0.1;
      clearInterval(interval);
    }
    bgm.volume = v;
  }, 120);
}

/* =========================
   AUDIO CONTEXT (PUNYAMU)
========================= */
function getAudioCtx() {
  if (window.audioCtx === undefined) {
    const C = window.AudioContext || window.webkitAudioContext;
    try {
      window.audioCtx = C ? new C() : null;
    } catch (e) {
      window.audioCtx = null;
    }
  }
  return window.audioCtx;
}

/* =========================
   TRIGGER MUSIK
========================= */
document.addEventListener("DOMContentLoaded", () => {
  const openBtn = document.getElementById("open-letter");

  if (openBtn) {
    openBtn.addEventListener("click", () => {
      startMusic(); // 🎧 mulai musik pas buka surat
    });
  }
});

window.showSection = showSection;
window.getAudioCtx = getAudioCtx;