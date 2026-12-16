const layers = [...document.querySelectorAll('.layer')];
const content = document.getElementById('heroContent');
const night = document.getElementById('night');
const stars = document.getElementById('stars');
const sun = document.getElementById('sun');
const moon = document.getElementById('moon');
const fireflies = document.getElementById('fireflies');
const leaves = document.getElementById('leaves');
const cabin = document.getElementById('cabin');
const cabinWins = document.querySelectorAll('.cabin .win');
const hint = document.getElementById('hint');
const nav = document.getElementById('nav');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

for (let i = 0; i < 130; i++) {
  const d = document.createElement('i');
  const sz = (Math.random() * 2.2 + 1).toFixed(1);
  d.style.cssText = `left:${(Math.random() * 100).toFixed(2)}%;top:${(Math.random() * 62).toFixed(2)}%;width:${sz}px;height:${sz}px;--o:${(Math.random() * .75 + .25).toFixed(2)};--d:${(Math.random() * 2.6 + 2.4).toFixed(2)}s;--dl:${(-Math.random() * 5).toFixed(2)}s`;
  stars.appendChild(d);
}
for (let i = 0; i < 26; i++) {
  const d = document.createElement('i');
  const r = (a, b) => (Math.random() * (b - a) + a).toFixed(0);
  d.style.cssText = `left:${(Math.random() * 96 + 2).toFixed(1)}%;top:${(Math.random() * 34 + 58).toFixed(1)}%;--d:${(Math.random() * 5 + 6).toFixed(1)}s;--b:${(Math.random() * 2.2 + 2.2).toFixed(1)}s;--dl:${(-Math.random() * 8).toFixed(1)}s;--x1:${r(-42, 42)}px;--y1:${r(-34, 10)}px;--x2:${r(-42, 42)}px;--y2:${r(-46, 4)}px;--x3:${r(-30, 30)}px;--y3:${r(-24, 12)}px`;
  fireflies.appendChild(d);
}
for (let i = 0; i < 11; i++) {
  const d = document.createElement('i');
  const sz = (Math.random() * 5 + 5.5).toFixed(0);
  d.style.cssText = `left:${(Math.random() * 98).toFixed(1)}%;width:${sz}px;height:${sz}px;background:${['#e8a35f', '#d97b4f', '#f2c184', '#c96f4a'][i % 4]};--d:${(Math.random() * 7 + 11).toFixed(1)}s;--dl:${(-Math.random() * 16).toFixed(1)}s;--sw:${(Math.random() * 70 - 35).toFixed(0)}px`;
  leaves.appendChild(d);
}

const clamp = v => Math.max(0, Math.min(1, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };

function update() {
  const vh = window.innerHeight;
  const max = Math.max(1, document.documentElement.scrollHeight - vh);
  const pr = reduced ? 0 : clamp(window.scrollY / max);
  const ranges = [2, 6, 11, 16];
  layers.forEach((el, i) => {
    el.style.transform = 'translateY(' + (-pr * ranges[i]).toFixed(2) + 'vh)';
    if (i > 0) el.style.filter = `brightness(${(1 - pr * 0.48).toFixed(3)}) saturate(${(1 - pr * 0.28).toFixed(3)})`;
  });
  const heroPr = clamp(window.scrollY / vh);
  content.style.transform = 'translateY(' + (-heroPr * 18).toFixed(2) + 'vh)';
  content.style.opacity = clamp(1 - heroPr * 1.15).toFixed(3);
  content.style.pointerEvents = heroPr > 0.55 ? 'none' : '';
  night.style.opacity = (smooth(0.04, 0.92, pr) * 0.94).toFixed(3);
  stars.style.opacity = smooth(0.3, 0.85, pr).toFixed(3);
  sun.style.transform = `translateY(${(smooth(0, 0.5, pr) * 54).toFixed(2)}vh)`;
  sun.style.opacity = clamp(1 - smooth(0.08, 0.46, pr) * 1.15).toFixed(3);
  moon.style.transform = `translateY(${((1 - smooth(0.38, 0.95, pr)) * 40).toFixed(2)}vh)`;
  moon.style.opacity = smooth(0.38, 0.85, pr).toFixed(3);
  fireflies.style.opacity = smooth(0.42, 0.9, pr).toFixed(3);
  leaves.style.opacity = (1 - pr * 0.62).toFixed(3);
  cabin.style.transform = 'translateY(' + (-pr * 13).toFixed(2) + 'vh)';
  cabinWins.forEach(w => w.style.opacity = (0.14 + smooth(0.25, 0.85, pr) * 0.86).toFixed(3));
  hint.style.opacity = clamp(1 - window.scrollY / (vh * 0.35)).toFixed(3);
  nav.classList.toggle('scrolled', window.scrollY > vh * 0.55);
  document.documentElement.style.setProperty('--pr', pr.toFixed(3));
}

let ticking = false;
addEventListener('scroll', () => {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(() => { update(); ticking = false; });
  }
}, { passive: true });
addEventListener('resize', update);
update();

const io = new IntersectionObserver(entries => {
  for (const e of entries) {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  }
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

document.getElementById('year').textContent = new Date().getFullYear();
