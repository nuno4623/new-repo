const modeButtons = document.querySelectorAll('.mode-btn');
const panels = document.querySelectorAll('.mode-panel');
const storySteps = document.querySelectorAll('.story-step');
const heroTitleInput = document.querySelector('#heroTitleInput');
const heroSubtitleInput = document.querySelector('#heroSubtitleInput');
const heroTitle = document.querySelector('.hero h1');
const heroSubtitle = document.querySelector('.hero .subtitle');

modeButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const selectedMode = button.dataset.mode;

    modeButtons.forEach((btn) => {
      const isActive = btn === button;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });

    panels.forEach((panel) => {
      panel.classList.toggle('active', panel.id === selectedMode);
    });
  });
});

heroTitleInput?.addEventListener('input', (event) => {
  heroTitle.textContent = event.target.value || 'NUNO studio';
});

heroSubtitleInput?.addEventListener('input', (event) => {
  heroSubtitle.textContent = event.target.value || '작품 세계관을 한눈에 보여주는 전시 페이지';
});

const accentObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const accent = entry.target.dataset.accent;
        if (accent) {
          document.documentElement.style.setProperty('--primary', accent);
        }
      }
    });
  },
  { threshold: 0.6 }
);

storySteps.forEach((step) => accentObserver.observe(step));

document.querySelectorAll('[data-video-input]').forEach((input) => {
  input.addEventListener('change', (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const card = input.closest('[data-editable-card]');
    const mediaWrap = card?.querySelector('[data-media-wrap]');
    if (!mediaWrap) return;

    const oldEmbed = mediaWrap.querySelector('[data-embed], video');
    if (oldEmbed) oldEmbed.remove();

    const video = document.createElement('video');
    video.src = URL.createObjectURL(file);
    video.controls = true;
    video.playsInline = true;
    video.dataset.embed = 'true';

    mediaWrap.appendChild(video);
  });
});


const doodleField = document.querySelector('#doodleField');
const doodles = [];
const DOODLE_TYPES = ['sphere', 'cube', 'heart'];

function createDoodleProps() {
  if (!doodleField) return;

  const count = 14;
  for (let i = 0; i < count; i += 1) {
    const el = document.createElement('button');
    el.type = 'button';

    const type = DOODLE_TYPES[i % DOODLE_TYPES.length];
    const size = 26 + Math.random() * 34;
    const originX = Math.random() * window.innerWidth;
    const originY = Math.random() * window.innerHeight;
    const speed = 0.08 + Math.random() * 0.14;
    const spin = 0.12 + Math.random() * 0.35;
    const sway = 18 + Math.random() * 62;

    el.className = `doodle-prop ${type}`;
    el.style.setProperty('--size', `${size}px`);
    el.setAttribute('aria-label', '핑크 소품');

    const baseRotate = type === 'heart' ? -45 : 0;
    const item = { el, originX, originY, speed, spin, sway, seed: Math.random() * 999, baseRotate };
    doodles.push(item);

    el.addEventListener('click', () => {
      el.classList.add('is-popping');
      setTimeout(() => {
        el.remove();
      }, 420);
    });

    doodleField.appendChild(el);
  }
}

function updateDoodles() {
  const scrollY = window.scrollY;
  const viewportH = window.innerHeight;

  doodles.forEach((item, idx) => {
    if (!item.el.isConnected) return;

    const driftY = (scrollY * item.speed + item.originY) % (viewportH + 160) - 80;
    const driftX = item.originX + Math.sin((scrollY * 0.003) + item.seed + idx) * item.sway;
    const rot = scrollY * (item.spin + idx * 0.003);
    const tilt = Math.cos((scrollY * 0.0025) + item.seed) * 18;

    item.el.style.transform = `translate3d(${driftX}px, ${driftY}px, 0) rotateX(${tilt}deg) rotateY(${rot * 0.9}deg) rotateZ(${rot + item.baseRotate}deg)`;
  });
}

createDoodleProps();
updateDoodles();
window.addEventListener('scroll', updateDoodles, { passive: true });
window.addEventListener('resize', updateDoodles);
