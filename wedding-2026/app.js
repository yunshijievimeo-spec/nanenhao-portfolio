const revealItems = document.querySelectorAll('.reveal-on-scroll');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-visible');
    observer.unobserve(entry.target);
  });
}, { threshold: 0.16 });

revealItems.forEach((item) => observer.observe(item));

const backgroundMusic = document.querySelector('#background-music');
const musicToggle = document.querySelector('#music-toggle');
const musicControl = document.querySelector('.music-control');
const musicHint = document.querySelector('#music-hint');
const secretGate = document.querySelector('#secret-gate');
const openInvitation = document.querySelector('#open-invitation');
const invitationContent = document.querySelector('main');
const heartBurst = document.querySelector('#heart-burst');

if (backgroundMusic && musicToggle) {
  backgroundMusic.volume = 0.3;

  const syncMusicToggle = (isPlaying) => {
    musicToggle.classList.toggle('is-playing', isPlaying);
    musicControl?.classList.toggle('is-playing', isPlaying);
    musicToggle.setAttribute('aria-pressed', String(isPlaying));
    musicToggle.setAttribute('aria-label', isPlaying ? '暂停背景音乐' : '开启背景音乐');
    musicToggle.title = isPlaying ? '暂停背景音乐' : '开启背景音乐';
    if (musicHint) musicHint.textContent = isPlaying ? '音乐已开启' : '点击开启音乐';
  };

  musicToggle.addEventListener('click', async () => {
    if (backgroundMusic.paused) {
      try {
        await backgroundMusic.play();
      } catch {
        syncMusicToggle(false);
      }
      return;
    }

    backgroundMusic.pause();
  });

  backgroundMusic.addEventListener('play', () => syncMusicToggle(true));
  backgroundMusic.addEventListener('pause', () => syncMusicToggle(false));
}

if (secretGate && openInvitation) {
  openInvitation.addEventListener('click', () => {
    openInvitation.disabled = true;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (heartBurst && !reduceMotion) {
      heartBurst.replaceChildren();
      for (let index = 0; index < 24; index += 1) {
        const heart = document.createElement('span');
        const angle = (Math.PI * 2 * index) / 24 + (Math.random() - .5) * .22;
        const distance = 72 + Math.random() * 118;
        heart.textContent = '♥';
        heart.style.setProperty('--heart-x', `${Math.cos(angle) * distance}px`);
        heart.style.setProperty('--heart-y', `${Math.sin(angle) * distance - 25}px`);
        heart.style.setProperty('--heart-turn', `${(Math.random() - .5) * 85}deg`);
        heart.style.setProperty('--heart-size', `${14 + Math.round(Math.random() * 13)}px`);
        heart.style.setProperty('--heart-color', index % 3 === 0 ? '#ffd1df' : index % 3 === 1 ? '#ff8eae' : '#f8b4c5');
        heart.style.setProperty('--heart-delay', `${Math.round(Math.random() * 90)}ms`);
        heartBurst.append(heart);
      }
      heartBurst.classList.add('is-active');
    }

    if (backgroundMusic?.paused) {
      backgroundMusic.play().catch(() => {
        if (musicHint) musicHint.textContent = '点击开启音乐';
      });
    }

    const revealDelay = reduceMotion ? 0 : 540;
    const removeDelay = reduceMotion ? 20 : 1250;
    window.setTimeout(() => {
      secretGate.classList.add('is-opening');
      secretGate.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('intro-active');
      document.body.classList.add('intro-opened');
      invitationContent?.removeAttribute('inert');
      invitationContent?.removeAttribute('aria-hidden');
      musicControl?.removeAttribute('aria-hidden');
    }, revealDelay);
    window.setTimeout(() => secretGate.remove(), removeDelay);
  });
}
