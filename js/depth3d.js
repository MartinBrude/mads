/**
 * Mads — 3D Depth, Interactive Perspective Field & Card Tilt
 * Pure vanilla Canvas + CSS 3D transforms. Zero external libraries.
 */

const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const IS_TOUCH = window.matchMedia('(hover: none)').matches;

function initHero3DField() {
  const canvas = document.querySelector('[data-hero-canvas]');
  const hero = document.querySelector('.hero');
  if (!canvas || !hero || REDUCED_MOTION) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let visible = true;
  let rafId = 0;

  const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };

  const resize = () => {
    const rect = hero.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  resize();
  window.addEventListener('resize', resize, { passive: true });

  hero.addEventListener(
    'mousemove',
    (e) => {
      const rect = hero.getBoundingClientRect();
      mouse.tx = (e.clientX - rect.left) / Math.max(1, rect.width);
      mouse.ty = (e.clientY - rect.top) / Math.max(1, rect.height);
    },
    { passive: true }
  );

  hero.addEventListener('mouseleave', () => {
    mouse.tx = 0.5;
    mouse.ty = 0.5;
  });

  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.01 }
    );
    obs.observe(hero);
  }

  const COLS = 26;
  const ROWS = 14;
  let t = 0;

  const render = () => {
    rafId = window.requestAnimationFrame(render);
    if (!visible || width === 0 || height === 0) return;

    t += 0.014;
    mouse.x += (mouse.tx - mouse.x) * 0.06;
    mouse.y += (mouse.ty - mouse.y) * 0.06;

    ctx.clearRect(0, 0, width, height);

    const rotY = (mouse.x - 0.5) * 0.32;
    const rotX = 0.58 + (mouse.y - 0.5) * 0.18;
    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const cosX = Math.cos(rotX);
    const sinX = Math.sin(rotX);

    const fov = 560;
    const spacingX = width / (COLS - 4);
    const spacingZ = 42;
    const points = [];

    for (let r = 0; r < ROWS; r++) {
      const rowPts = [];
      const zBase = (r - ROWS / 2) * spacingZ;
      for (let c = 0; c < COLS; c++) {
        const xBase = (c - COLS / 2) * spacingX;
        const wave =
          Math.sin(c * 0.35 + t) * 16 +
          Math.cos(r * 0.45 + t * 0.85) * 14;

        // 3D rotation
        const x1 = xBase * cosY - zBase * sinY;
        const z1 = xBase * sinY + zBase * cosY;
        const y2 = wave * cosX - z1 * sinX;
        const z2 = wave * sinX + z1 * cosX + 380;

        const scale = fov / Math.max(120, fov + z2);
        const sx = width * 0.5 + x1 * scale;
        const sy = height * 0.62 + y2 * scale;
        rowPts.push({ sx, sy, scale, depth: r / ROWS });
      }
      points.push(rowPts);
    }

    // Subtle 3D contour lines
    ctx.lineWidth = 0.75;
    for (let r = 0; r < ROWS; r++) {
      const alpha = 0.045 + (1 - r / ROWS) * 0.075;
      ctx.strokeStyle = `rgba(47, 79, 70, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      for (let c = 0; c < COLS; c++) {
        const p = points[r][c];
        if (c === 0) ctx.moveTo(p.sx, p.sy);
        else ctx.lineTo(p.sx, p.sy);
      }
      ctx.stroke();
    }

    // Nodes at intersections
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const p = points[r][c];
        const alpha = 0.1 + (1 - p.depth) * 0.18;
        ctx.fillStyle = `rgba(47, 79, 70, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, Math.max(1, p.scale * 1.9), 0, Math.PI * 2);
        ctx.fill();
      }
    }
  };

  render();
  return () => window.cancelAnimationFrame(rafId);
}

function init3DCardTilt() {
  if (REDUCED_MOTION || IS_TOUCH) return;
  const card = document.querySelector('.ledger');
  if (!card) return;

  const MAX_TILT = 7;

  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * (MAX_TILT * 2);
    const rotateX = (0.5 - py) * (MAX_TILT * 2);

    card.style.setProperty('--rx', `${rotateX.toFixed(2)}deg`);
    card.style.setProperty('--ry', `${rotateY.toFixed(2)}deg`);
    card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
    card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
    card.classList.add('is-tilting');
  });

  card.addEventListener('mouseleave', () => {
    card.style.setProperty('--rx', '0deg');
    card.style.setProperty('--ry', '0deg');
    card.classList.remove('is-tilting');
  });
}

function initDarkSpotlight() {
  if (REDUCED_MOTION || IS_TOUCH) return;
  const darkSection = document.querySelector('.section-dark');
  if (!darkSection) return;

  darkSection.addEventListener(
    'mousemove',
    (e) => {
      const rect = darkSection.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      darkSection.style.setProperty('--spot-x', `${x.toFixed(1)}%`);
      darkSection.style.setProperty('--spot-y', `${y.toFixed(1)}%`);
    },
    { passive: true }
  );
}

export function initDepth3D() {
  initHero3DField();
  init3DCardTilt();
  initDarkSpotlight();
}
