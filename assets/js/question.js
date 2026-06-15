let noButton;
let yesButton;
let noCount = 0;

const noMessages = [
  'Yakin?',
  'Coba pikir lagi 🥺',
  'Serius nih?',
  'Aku sedih loh 😭',
  'Aku kasih kesempatan terakhir...'
];

function updateNoButton() {
  if (!noButton) return;
  if (noCount < noMessages.length) {
    noButton.textContent = noMessages[noCount];
  } else {
    noButton.textContent = 'TIDAK';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  noButton = document.getElementById('no-button');
  yesButton = document.getElementById('yes-button');

  if (!noButton || !yesButton) return;

  updateNoButton();

  noButton.addEventListener('click', () => {
    noCount += 1;
    updateNoButton();
    yesButton.classList.add('active');
    setTimeout(() => yesButton.classList.remove('active'), 700);
  });

  yesButton.addEventListener('click', () => {
    window.showSection && window.showSection('section-success');
    yesButton.disabled = true;
    noButton.disabled = true;
    playRomanticTone();
    createSuccessHearts();
  });
});

function playRomanticTone() {
  const audio = window.getAudioCtx && window.getAudioCtx();
  if (!audio) return;
  const oscillator = audio.createOscillator();
  const gain = audio.createGain();
  oscillator.type = 'sine';
  oscillator.frequency.value = 440;
  gain.gain.value = 0.05;
  oscillator.connect(gain);
  gain.connect(audio.destination);
  oscillator.start();
  oscillator.frequency.setValueAtTime(660, audio.currentTime + 0.12);
  oscillator.stop(audio.currentTime + 0.45);
}

// yesButton listener attached on DOMContentLoaded above

function createSuccessHearts() {
  for (let i = 0; i < 14; i++) {
    const heart = document.createElement('div');
    heart.className = 'heart-float';
    heart.style.left = `${Math.random() * 85 + 5}%`;
    heart.style.animationDuration = `${4 + Math.random() * 3}s`;
    heart.style.animationDelay = `${Math.random() * 1.5}s`;
    document.querySelector('.success-shell').appendChild(heart);
  }
}
