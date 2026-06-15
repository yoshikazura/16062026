const particleLayer = document.querySelector('.particle-layer');

function createParticle() {
  if (!particleLayer) return;

  const particle = document.createElement('span');
  particle.className = 'particle';

  const size = Math.random() * 4 + 2;
  particle.style.width = `${size}px`;
  particle.style.height = `${size}px`;
  particle.style.left = `${Math.random() * 100}%`;
  particle.style.animationDuration = `${Math.random() * 8 + 6}s`;

  particleLayer.appendChild(particle);

  particle.addEventListener('animationend', () => particle.remove());
}

function createHeart() {
  const heartLayer = document.querySelector('.heart-rain');
  if (!heartLayer) return;

  const heart = document.createElement('span');
  heart.className = 'heart';

  heart.style.left = `${Math.random() * 100}%`;
  heart.style.animationDuration = `${Math.random() * 6 + 5}s`;

  heartLayer.appendChild(heart);

  heart.addEventListener('animationend', () => heart.remove());
}

setInterval(createParticle, 240);
setInterval(createHeart, 900);