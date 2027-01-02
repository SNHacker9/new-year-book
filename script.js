const pages = [...document.querySelectorAll('.book-page')];
const pageImages = [
  'IMG-20240916-WA0070.JPG',
  'IMG-20250123-WA0051.JPG',
  'IMG-20250123-WA0059.JPG',
  'IMG-20250123-WA0060.JPG',
  'IMG-20250123-WA0139.JPG',
  'IMG-20250123-WA0146.JPG',
  'IMG-20250130-WA0030.JPG',
  'IMG_20241128_013939.JPG',
  'IMG_3493.JPG',
  'IMG_3695.JPG',
  'IMG_5671.JPG',
  'Snapchat-463925917.JPG'
];
document.querySelectorAll('.month-photo img').forEach((image, index) => {
  if (pageImages[index]) {
    image.src = `assets/${pageImages[index]}`;
    image.alt = `Photo memory ${String(index + 1).padStart(2, '0')}`;
    image.classList.add(`photo-${String(index + 1).padStart(2, '0')}`);
  }
});
const currentPage = document.querySelector('#current-page');
const totalPages = document.querySelector('#total-pages');
const dots = document.querySelector('#page-dots');
const bookStage = document.querySelector('.book-stage');
let active = 0;
let currentAudio = null;
let touchStartX = 0;
let touchStartY = 0;
let touchOnControl = false;
let backgroundEnabled = true;
const backgroundAudio = document.querySelector('#background-audio');
backgroundAudio.src = `assets/${encodeURIComponent('Valentine Mashup 2022remix By Dj Kiran Kamath Akhil Sachdeva 320 Kbps.mp3')}`;
backgroundAudio.loop = true;
backgroundAudio.volume = 0.08;
const backgroundToggle = document.querySelector('#background-toggle');

function syncBackgroundButton() {
  if (!backgroundToggle) return;
  const playing = !backgroundAudio.paused;
  backgroundToggle.classList.toggle('is-playing', playing);
  backgroundToggle.setAttribute('aria-label', playing ? 'Pause background music' : 'Play background music');
  backgroundToggle.title = playing ? 'Pause background music' : 'Play background music';
  backgroundToggle.textContent = playing ? '♫' : '♪';
}

function startBackground() {
  if (!backgroundEnabled) return;
  if (backgroundAudio.paused) backgroundAudio.play().then(syncBackgroundButton).catch(syncBackgroundButton);
  else syncBackgroundButton();
}

function pauseBackground() {
  if (!backgroundAudio.paused) backgroundAudio.pause();
  syncBackgroundButton();
}

backgroundToggle?.addEventListener('click', () => {
  if (currentAudio) return;
  if (backgroundAudio.paused) {
    backgroundEnabled = true;
    startBackground();
  } else {
    backgroundEnabled = false;
    pauseBackground();
  }
});

const audioAssignments = {
  1: '320kbps_Laila Majnu 2018 - O Meri Laila Radio Version.mp3',
  2: 'Dil Tu Jaan Tu Gurnazar 320 Kbps.mp3',
  3: 'Haan Ke Haan - Maharaj 128 Kbps.mp3',
  4: 'Jo Tum Mere Ho Anuv Jain 128 Kbps.mp3',
  5: 'Khairiyat Chhichhore 320 Kbps.mp3',
  6: 'Sang Rahiyo - Jasleen Royal (pagalall.com).mp3',
  7: 'Chaand Baaliyan Aditya A 320 Kbps.mp3',
  8: 'Tainu Khabar Nahi - Munjya (Original Motion Picture Soundtrack) (320 kbps).mp3',
  9: 'Tere Sang Yaara-(PaagalWorld.Com).mp3',
  10: 'Tu Hai Darshan Raval 320 Kbps.mp3',
  11: 'Tu Hain Toh Mr And Mrs Mahi 320 Kbps.mp3',
  12: 'Zaroor Aparshakti Khurana 320 Kbps.mp3',
  13: 'Dil Na Todunga Abhi Dutt 320 Kbps.mp3'
};

function stopAudio() {
  const audioToStop = currentAudio;
  currentAudio = null;
  if (!audioToStop) return;
  audioToStop.pause();
  audioToStop.currentTime = 0;
  audioToStop.button.classList.remove('is-playing');
  audioToStop.button.querySelector('.audio-label').textContent = 'Dedicated to you';
  audioToStop.button.querySelector('.audio-state').textContent = '▶';
  audioToStop.controls.classList.remove('expanded');
  audioToStop.slider.value = 0;
}

function addAudioControl(page, pageNumber) {
  const file = audioAssignments[pageNumber];
  if (!page || !file) return;
  const controls = document.createElement('div');
  controls.className = 'dedication-controls';
  const button = document.createElement('button');
  button.className = 'dedication-button';
  button.type = 'button';
  button.setAttribute('aria-label', `Play the song dedicated to you on page ${pageNumber}`);
  button.innerHTML = '<span class="audio-icon">♫</span><span class="audio-label">Dedicated to you</span><span class="audio-state">▶</span>';
  const slider = document.createElement('input');
  slider.className = 'audio-slider';
  slider.type = 'range';
  slider.min = '0';
  slider.max = '0';
  slider.step = '0.1';
  slider.value = '0';
  slider.setAttribute('aria-label', `Seek dedicated song on page ${pageNumber}`);
  controls.append(button, slider);
  const controlHost = page.classList.contains('letter-page')
    ? page.querySelector('.royal-letter') || page
    : page;
  controlHost.append(controls);
  const audio = document.createElement('audio');
  audio.src = `assets/${encodeURIComponent(file)}`;
  audio.preload = 'metadata';
  audio.setAttribute('playsinline', '');
  audio.setAttribute('aria-hidden', 'true');
  audio.style.display = 'none';
  document.body.append(audio);
  audio.load();
  audio.button = button;
  audio.controls = controls;
  audio.slider = slider;
  audio.addEventListener('loadedmetadata', () => { slider.max = String(audio.duration); });
  audio.addEventListener('timeupdate', () => { if (!slider.matches(':active')) slider.value = String(audio.currentTime); });
  slider.addEventListener('pointerdown', () => pauseBackground());
  slider.addEventListener('input', () => { pauseBackground(); audio.currentTime = Number(slider.value); });
  slider.addEventListener('change', () => { if (audio.paused) startBackground(); });
  button.addEventListener('click', async () => {
    controls.classList.add('expanded');
    if (currentAudio && currentAudio !== audio) stopAudio();
    if (!audio.paused) {
      audio.pause();
      button.classList.remove('is-playing');
      button.querySelector('.audio-label').textContent = 'Dedicated to you';
      button.querySelector('.audio-state').textContent = '▶';
      currentAudio = null;
      startBackground();
      return;
    }
    try {
      pauseBackground();
      await audio.play();
      currentAudio = audio;
      button.classList.add('is-playing');
      button.querySelector('.audio-label').textContent = 'Playing for you';
      button.querySelector('.audio-state').textContent = 'Ⅱ';
    } catch (error) {
      button.querySelector('.audio-label').textContent = 'Tap to play';
    }
  });
  audio.addEventListener('ended', () => {
    button.classList.remove('is-playing');
    button.querySelector('.audio-label').textContent = 'Dedicated to you';
    button.querySelector('.audio-state').textContent = '▶';
    controls.classList.remove('expanded');
    slider.value = '0';
    currentAudio = null;
    startBackground();
  });
  page.append(button);
}

document.querySelectorAll('.month-page').forEach((page, index) => addAudioControl(page, index + 1));
addAudioControl(document.querySelector('.letter-page'), 13);

totalPages.textContent = String(pages.length).padStart(2, '0');
pages.forEach((page, index) => {
  const dot = document.createElement('button');
  dot.className = 'page-dot';
  dot.type = 'button';
  dot.title = index === 0 ? 'Cover' : index === pages.length - 1 ? 'Message' : `Page ${index}`;
  dot.setAttribute('aria-label', dot.title);
  dot.addEventListener('click', () => showPage(index));
  dots.appendChild(dot);
});

bookStage?.addEventListener('touchstart', (event) => {
  touchOnControl = Boolean(event.target.closest('button, input, a, audio'));
  if (touchOnControl) return;
  const touch = event.changedTouches[0];
  touchStartX = touch.clientX;
  touchStartY = touch.clientY;
}, { passive: true });

bookStage?.addEventListener('touchend', (event) => {
  if (touchOnControl) return;
  const touch = event.changedTouches[0];
  const deltaX = touch.clientX - touchStartX;
  const deltaY = touch.clientY - touchStartY;
  if (Math.abs(deltaX) < 48 || Math.abs(deltaX) <= Math.abs(deltaY)) return;
  if (deltaX > 0) showPage(active + 1);
  else showPage(active - 1);
}, { passive: true });

function showPage(index, animate = true) {
  stopAudio();
  const nextPage = Math.max(0, Math.min(index, pages.length - 1));
  const direction = nextPage >= active ? 'turn-forward' : 'turn-back';
  const shouldAnimate = animate && nextPage !== active;
  if (nextPage !== active) startBackground();
  active = nextPage;
  pages.forEach((page, pageIndex) => {
    const isActive = pageIndex === active;
    page.classList.toggle('active', isActive);
    page.classList.toggle('turn-forward', isActive && shouldAnimate && direction === 'turn-forward');
    page.classList.toggle('turn-back', isActive && shouldAnimate && direction === 'turn-back');
    page.setAttribute('aria-hidden', String(!isActive));
  });
  [...dots.children].forEach((dot, dotIndex) => dot.classList.toggle('active', dotIndex === active));
  currentPage.textContent = String(active + 1).padStart(2, '0');
  document.querySelector('[data-action="prev"]').disabled = active === 0;
  document.querySelector('[data-action="next"]').disabled = active === pages.length - 1;
}

document.querySelectorAll('[data-action="prev"]').forEach((button) => button.addEventListener('click', () => showPage(active - 1)));
document.querySelectorAll('[data-action="next"]').forEach((button) => button.addEventListener('click', () => showPage(active + 1)));
document.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') showPage(active - 1);
  if (event.key === 'ArrowRight' || event.key === 'Enter') showPage(active + 1);
});

showPage(0, false);

const giftReveal = document.querySelector('#gift-reveal');
const royalLetter = document.querySelector('#royal-letter');
giftReveal?.addEventListener('click', () => {
  giftReveal.classList.add('opened');
  giftReveal.setAttribute('aria-expanded', 'true');
  setTimeout(() => {
    giftReveal.hidden = true;
    royalLetter.classList.add('revealed');
    royalLetter.setAttribute('aria-hidden', 'false');
    document.querySelector('.letter-page')?.classList.add('celebrate');
  }, 720);
});

const memoryPrompts = [
  'Picking you up after so much planning, then escaping everyone and going somewhere where it could feel like just us.',
  'Being an atheist and going to a temple for the first time, just so I could meet you and spend some time with you.',
  'Even an ordinary pond feels very special when you are around.',
  'Hugging you after making sure no one was around.',
  'Just us, escaping everyone else to be together.',
  'Love really makes people do anything just to meet—and this was our first time. We were so brave.',
  'My gorgeous, beautiful and wonderful wife 💙',
  'Hugs really are the best.',
  'Just looking at you when you are not noticing is my kind of thing.',
  'Spending alone time with you without any fear will always be among the most beautiful moments of my life.',
  'I will always love doing masti time with you.',
  'I love the care and passion you always give me. I want to be a child again whenever I am with you.'
];
document.querySelectorAll('.month-copy').forEach((copy, index) => {
  const prompt = document.createElement('small');
  prompt.className = 'memory-prompt';
  prompt.textContent = memoryPrompts[index];
  copy.appendChild(prompt);
});

const grandGift = document.querySelector('#grand-gift');
const grandGiftButton = document.querySelector('#grand-gift-button');
const bookApp = document.querySelector('#book-app');
grandGiftButton?.addEventListener('click', () => {
  startBackground();
  grandGiftButton.classList.add('opened');
  grandGiftButton.setAttribute('aria-expanded', 'true');
  setTimeout(() => {
    grandGift.classList.add('dismissed');
    setTimeout(() => {
      bookApp.classList.add('revealing');
      bookApp.classList.remove('locked');
      bookApp.setAttribute('aria-hidden', 'false');
      requestAnimationFrame(() => requestAnimationFrame(() => bookApp.classList.remove('revealing')));
    }, 180);
  }, 650);
});

document.querySelector('#replay-button')?.addEventListener('click', () => {
  bookApp.classList.add('locked');
  bookApp.setAttribute('aria-hidden', 'true');
  grandGift.classList.remove('dismissed');
  grandGiftButton.classList.remove('opened');
  grandGiftButton.setAttribute('aria-expanded', 'false');
  giftReveal.hidden = false;
  giftReveal.classList.remove('opened');
  giftReveal.setAttribute('aria-expanded', 'false');
  royalLetter.classList.remove('revealed');
  royalLetter.setAttribute('aria-hidden', 'true');
  document.querySelector('.letter-page')?.classList.remove('celebrate');
  showPage(0, false);
});
