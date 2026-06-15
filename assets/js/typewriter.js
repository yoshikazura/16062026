let letterTextElement;
let continueButton;
let countdownWrap;
let countdownNumber;
let autoNextText;
let autoNextCount;

const letterContent = `hai ndiii...

aku gak tau harus mulai dari mana, jadi aku ngomong aja ya

akhir-akhir ini kamu sering banget ada di pikiran aku

hal-hal kecil tentang kamu

cara kamu ketawa
cara kamu bales chat
cara kamu merhatiin hal-hal kecil tanpa sadar

itu bikin aku nyaman banget

sama kamu tuh rasanya ringan
kayak semuanya jalan aja tanpa dipaksa

dan kamu punya cara sendiri bikin aku ngerasa tenang

aku suka kamu

beneran suka

aku pengen kita tetep deket

bukan cuma sekarang, tapi juga ke depannya

jadi...
kalau kamu juga ngerasa nyaman sama aku

mau jadi justfriend aja? atau......`;

let currentIndex = 0;
let typingInterval;
let autoTimer = null;

function playTypingTone() {
  const audio = window.getAudioCtx && window.getAudioCtx();
  if (!audio) return;

  const oscillator = audio.createOscillator();
  const gain = audio.createGain();

  oscillator.type = 'triangle';
  oscillator.frequency.value = 520;
  gain.gain.value = 0.02;

  oscillator.connect(gain);
  gain.connect(audio.destination);

  oscillator.start();
  oscillator.stop(audio.currentTime + 0.04);
}

function startTypewriter() {
  if (!letterTextElement) return;

  letterTextElement.textContent = '';
  currentIndex = 0;
  clearInterval(typingInterval);

  const container = document.querySelector('.letter-page');

  typingInterval = setInterval(() => {
    if (currentIndex >= letterContent.length) {
      clearInterval(typingInterval);
      revealContinueButton();
      startLetterCountdown(10);
      return;
    }

    const nextChar = letterContent[currentIndex];
    letterTextElement.textContent += nextChar;

    if (nextChar.trim().length) playTypingTone();

    currentIndex++;

    if (container) {
      container.scrollTo({
        top: container.scrollHeight,
        behavior: "smooth"
      });
    }

  }, 35);
}

/* =========================
   SHOW BUTTON (LETTER → QUESTION)
========================= */
function revealContinueButton() {
  if (!continueButton) return;

  continueButton.hidden = false;
  continueButton.style.opacity = 0;
  continueButton.style.transform = "translateY(10px)";

  setTimeout(() => {
    continueButton.style.transition = "0.5s ease";
    continueButton.style.opacity = 1;
    continueButton.style.transform = "translateY(0)";
  }, 100);

  continueButton.onclick = () => {
    stopAutoCountdown();
    showSection('section-question');
  };
}

/* =========================
   COUNTDOWN (AUTO MOVE → QUESTION)
========================= */
function startLetterCountdown(seconds) {
  if (!countdownWrap || !countdownNumber) return;

  stopAutoCountdown();

  countdownNumber.textContent = String(seconds);
  countdownWrap.hidden = false;

  let remaining = seconds;

  autoTimer = setInterval(() => {
    remaining--;

    countdownNumber.textContent = String(remaining);

    if (remaining <= 0) {
      stopAutoCountdown();
      showSection('section-question');
    }

  }, 1000);
}

function stopAutoCountdown() {
  if (autoTimer) {
    clearInterval(autoTimer);
    autoTimer = null;
  }

  if (countdownWrap) {
    countdownWrap.hidden = true;
  }
}

/* =========================
   INIT
========================= */
document.addEventListener('DOMContentLoaded', () => {
  letterTextElement = document.getElementById('letter-text');
  continueButton = document.getElementById('continue-to-question');
  countdownWrap = document.getElementById('letter-countdown');
  countdownNumber = document.getElementById('letter-count-number');

  window.startTypewriter = startTypewriter;
});