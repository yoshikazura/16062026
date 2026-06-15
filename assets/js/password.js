document.addEventListener('DOMContentLoaded', () => {
  const openLetterBtn = document.getElementById('open-letter');
  const keypad = document.getElementById('keypad');
  const passwordDots = document.getElementById('password-dots');
  const passwordMessage = document.getElementById('password-message');
  const correctCode = '160626';
  let inputCode = '';

  function updateDots() {
    if (!passwordDots) return;
    passwordDots.innerHTML = '';
    for (let i = 0; i < 6; i++) {
      const dot = document.createElement('div');
      dot.className = 'password-dot';
      if (i < inputCode.length) dot.classList.add('filled');
      passwordDots.appendChild(dot);
    }
  }

  function showError() {
    if (!passwordMessage) return;
    passwordMessage.textContent = 'Hmm... kayaknya kamu lupa sesuatu 🥺';
    passwordMessage.classList.add('error');
    const card = document.querySelector('.glass-card');
    if (card) card.classList.add('shake');
    setTimeout(() => {
      if (passwordMessage) passwordMessage.classList.remove('error');
      if (card) card.classList.remove('shake');
      if (passwordMessage) passwordMessage.textContent = '160626 adalah kunci untuk membuka hatimu.';
    }, 1200);
  }

  function createKeypad() {
    if (!keypad) return;
    const keys = ['1','2','3','4','5','6','7','8','9','←','0','✓'];
    keys.forEach(label => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'keypad-button';
      button.textContent = label;
      button.addEventListener('click', () => handleKey(label, button));
      keypad.appendChild(button);
    });
  }

  function handleKey(label, button) {
    if (!button) return;
    button.animate([
      { transform: 'scale(1)' },
      { transform: 'scale(0.94)' },
      { transform: 'scale(1)' }
    ], { duration: 180, easing: 'ease-out' });

    if (label === '←') {
      inputCode = inputCode.slice(0, -1);
      updateDots();
      return;
    }

    if (label === '✓') {
      if (inputCode === correctCode) {
        if (passwordMessage) {
          passwordMessage.textContent = 'Kunci cocok. Buka hatimu...';
          passwordMessage.style.color = '#F9F2EA';
        }
        const card = document.querySelector('.glass-card');
        if (card) card.classList.add('pulse-glow');
        setTimeout(() => window.showSection && window.showSection('section-envelope'), 900);
      } else {
        showError();
      }
      return;
    }

    if (inputCode.length < 6) {
      inputCode += label;
      updateDots();
    }
  }

  if (openLetterBtn) {
    openLetterBtn.addEventListener('click', () => {
      window.showSection && window.showSection('section-password');
    });
  }

  createKeypad();
  updateDots();
});
