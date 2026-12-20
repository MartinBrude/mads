/**
 * Mads — Editorial Motion & Micro-interactions
 * Scroll progress hairline, staggered scroll-reveal, and Hero live flow highlight.
 */

const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function initScrollProgress() {
  const bar = document.querySelector('[data-scroll-progress]');
  if (!bar) return;

  let ticking = false;
  const update = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
    bar.style.transform = `scaleX(${ratio})`;
    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    },
    { passive: true }
  );
  update();
}

function initScrollReveal() {
  const targets = document.querySelectorAll('[data-reveal]');
  if (!targets.length) return;

  if (REDUCED_MOTION || !('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const delay = entry.target.getAttribute('data-reveal-delay');
        if (delay) {
          entry.target.style.transitionDelay = `${delay}ms`;
        }
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
  );

  targets.forEach((el) => observer.observe(el));
}

function initLedgerFlow() {
  const ledger = document.querySelector('.ledger');
  if (!ledger) return;

  const rows = Array.from(ledger.querySelectorAll('.metric-row'));
  if (!rows.length) return;

  let activeIndex = 0;
  let paused = false;

  const setActive = (idx) => {
    activeIndex = idx;
    rows.forEach((row, i) => {
      row.classList.toggle('is-active', i === activeIndex);
    });
  };

  setActive(0);

  rows.forEach((row, idx) => {
    row.addEventListener('mouseenter', () => {
      paused = true;
      setActive(idx);
    });
    row.addEventListener('click', () => {
      paused = true;
      setActive(idx);
    });
  });

  ledger.addEventListener('mouseleave', () => {
    paused = false;
  });

  if (REDUCED_MOTION) return;

  window.setInterval(() => {
    if (paused) return;
    setActive((activeIndex + 1) % rows.length);
  }, 2600);
}

export function initMotion() {
  initScrollProgress();
  initScrollReveal();
  initLedgerFlow();
}
