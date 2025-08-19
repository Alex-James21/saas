// Mobile navigation toggle
const navToggleButton = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('#site-nav');
if (navToggleButton && siteNav) {
  navToggleButton.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('open');
    navToggleButton.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });
}

// Footer year
const yearSpan = document.getElementById('year');
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear().toString();
}

// Lightbox (only on pages that include .gallery-grid)
(function setupLightbox() {
  const grid = document.querySelector('.gallery-grid');
  if (!grid) return;

  const images = Array.from(grid.querySelectorAll('img'));
  if (images.length === 0) return;

  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.innerHTML = `
    <button class="close" aria-label="Close">✕</button>
    <div class="controls">
      <button class="prev" aria-label="Previous">‹</button>
      <button class="next" aria-label="Next">›</button>
    </div>
    <img alt="Expanded image" />
  `;
  document.body.appendChild(lightbox);

  const imgEl = lightbox.querySelector('img');
  const prevBtn = lightbox.querySelector('.prev');
  const nextBtn = lightbox.querySelector('.next');
  const closeBtn = lightbox.querySelector('.close');

  let currentIndex = 0;

  function open(index) {
    currentIndex = index;
    const img = images[currentIndex];
    if (!img) return;
    imgEl.src = img.src;
    imgEl.alt = img.alt || 'Photo';
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  function next() {
    open((currentIndex + 1) % images.length);
  }

  function prev() {
    open((currentIndex - 1 + images.length) % images.length);
  }

  images.forEach((img, idx) => {
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', () => open(idx));
    img.addEventListener('keydown', (e) => { if (e.key === 'Enter') open(idx); });
    img.tabIndex = 0;
  });

  nextBtn?.addEventListener('click', next);
  prevBtn?.addEventListener('click', prev);
  closeBtn?.addEventListener('click', close);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) close(); });
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') prev();
  });
})();

