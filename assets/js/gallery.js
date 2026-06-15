const galleryPhotos = [
  {
    image: "linear-gradient(135deg, rgba(201,162,39,0.15), rgba(90,15,28,0.95))",
    caption: 'Aku suka foto ini. Karena di sini aku mulai sadar kalau aku mulai suka kamu.'
  },
  {
    image: "linear-gradient(135deg, rgba(255,214,153,0.16), rgba(59,8,18,0.92))",
    caption: 'Momen kecilnya terasa besar karena kamu ada di sana.'
  },
  {
    image: "linear-gradient(135deg, rgba(255,232,176,0.18), rgba(90,15,28,0.88))",
    caption: 'Setiap sudut foto ini selalu mengingatkan aku pada senyummu.'
  }
];

document.addEventListener('DOMContentLoaded', () => {
  const photoCard = document.getElementById('photo-card');
  const galleryCaption = document.getElementById('gallery-caption');
  const prevPhotoBtn = document.getElementById('prev-photo');
  const nextPhotoBtn = document.getElementById('next-photo');
  const galleryIndicators = document.getElementById('gallery-indicators');
  const galleryContinueBtn = document.getElementById('gallery-continue');
  let currentPhotoIndex = 0;
  let lastPhotoIndex = 0;

  function renderGallery(direction = 'right') {
    if (!photoCard || !galleryCaption || !galleryIndicators) return;
    photoCard.style.backgroundImage = galleryPhotos[currentPhotoIndex].image;
    galleryCaption.textContent = galleryPhotos[currentPhotoIndex].caption;
    galleryIndicators.innerHTML = '';

    galleryPhotos.forEach((_, index) => {
      const indicator = document.createElement('div');
      indicator.className = 'indicator' + (index === currentPhotoIndex ? ' active' : '');
      galleryIndicators.appendChild(indicator);
    });

    photoCard.classList.remove('slide-left', 'slide-right');
    void photoCard.offsetWidth;
    photoCard.classList.add(direction === 'left' ? 'slide-left' : 'slide-right');

    if (galleryContinueBtn) {
      galleryContinueBtn.hidden = !(currentPhotoIndex === galleryPhotos.length - 1);
    }
  }

  function showPhoto(index) {
    // If attempting to move next from the last photo, go to question
    if (index === currentPhotoIndex + 1 && currentPhotoIndex === galleryPhotos.length - 1) {
      window.showSection && window.showSection('section-question');
      return;
    }

    const normalizedIndex = (index + galleryPhotos.length) % galleryPhotos.length;
    const direction = normalizedIndex < currentPhotoIndex ? 'left' : 'right';
    lastPhotoIndex = currentPhotoIndex;
    currentPhotoIndex = normalizedIndex;
    renderGallery(direction);
  }

  if (prevPhotoBtn) prevPhotoBtn.addEventListener('click', () => showPhoto(currentPhotoIndex - 1));
  if (galleryContinueBtn) galleryContinueBtn.addEventListener('click', () => window.showSection && window.showSection('section-question'));
  if (nextPhotoBtn) nextPhotoBtn.addEventListener('click', () => showPhoto(currentPhotoIndex + 1));

  renderGallery();
});
