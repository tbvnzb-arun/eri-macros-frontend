const menuButton = document.querySelector('[data-menu-toggle]');
const mobileMenu = document.querySelector('[data-mobile-menu]');
const header = document.querySelector('[data-header]');

if (menuButton && mobileMenu) {
  const setMenu = (open) => {
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mobileMenu.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
  };
  menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
  mobileMenu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') setMenu(false); });
}

const slides = [...document.querySelectorAll('.hero-slide')];
if (slides.length > 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const index = document.querySelector('[data-slide-index]');
  const showNextSlide = (current) => {
    if (!current.classList.contains('is-active')) return;
    const currentScale = current.style.getPropertyValue('--scale-to') || '1.08';
    const nextScale = currentScale === '1.08' ? '1' : '1.08';
    const next = slides[(slides.indexOf(current) + 1) % slides.length];

    // Freeze the outgoing frame at its final scale so the incoming frame can
    // continue from the same scale without a one-frame snap.
    current.style.transform = getComputedStyle(current).transform;
    current.classList.remove('is-active');
    current.classList.add('is-leaving');

    next.classList.remove('is-leaving');
    next.style.transform = '';
    next.style.setProperty('--scale-from', currentScale);
    next.style.setProperty('--scale-to', nextScale);
    next.classList.add('is-active');

    if (index) {
      const slideNumber = slides.indexOf(next) + 1;
      index.innerHTML = `${String(slideNumber).padStart(2, '0')} <span>/</span> ${String(slides.length).padStart(2, '0')}`;
    }
  };

  slides.forEach((slide) => slide.addEventListener('animationend', (event) => {
    if (event.animationName === 'hero-breathe') showNextSlide(slide);
  }));
}

const updateHeader = () => header?.classList.toggle('is-scrolled', window.scrollY > 30);
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

const marquee = document.querySelector('[data-marquee]');
const track = marquee?.querySelector('.marquee-track');
if (marquee && track) {
  let startX = 0;
  let startTime = 0;
  let animation;
  marquee.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    animation = track.getAnimations()[0];
    if (!animation) return;
    animation.pause();
    startTime = Number(animation.currentTime) || 0;
    startX = event.clientX;
    marquee.classList.add('is-dragging');
    marquee.setPointerCapture(event.pointerId);
  });
  marquee.addEventListener('pointermove', (event) => {
    if (!marquee.hasPointerCapture(event.pointerId) || !animation) return;
    const cycleWidth = track.scrollWidth / 2;
    const duration = Number(animation.effect.getTiming().duration);
    const offset = (event.clientX - startX) / cycleWidth * duration;
    animation.currentTime = startTime - offset;
  });
  const finishDrag = (event) => {
    if (!marquee.hasPointerCapture(event.pointerId)) return;
    marquee.releasePointerCapture(event.pointerId);
    marquee.classList.remove('is-dragging');
    animation?.play();
  };
  marquee.addEventListener('pointerup', finishDrag);
  marquee.addEventListener('pointercancel', finishDrag);
}

const journey = document.querySelector('[data-journey]');
if (journey) {
  const journeyPaths = [...journey.querySelectorAll('[data-draw-path]')];
  journeyPaths.forEach((path) => {
    const length = path.getTotalLength();
    path.style.strokeDasharray = `${length}`;
    path.style.strokeDashoffset = `${length}`;
  });

  const revealJourney = () => {
    journey.classList.add('is-visible');
    journeyPaths.forEach((path) => { path.style.strokeDashoffset = '0'; });
  };

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    revealJourney();
  } else {
    const journeyObserver = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        revealJourney();
        journeyObserver.disconnect();
      }
    }, { threshold: 0.18, rootMargin: '0px 0px -8% 0px' });
    journeyObserver.observe(journey);
  }
}
