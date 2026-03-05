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
