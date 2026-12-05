import './style.css';
import { beans, uah } from './data.js';
import { initBuilder } from './builder.js';
import { initHours } from './hours.js';
import { initMotion, gsap, reduced, cursor } from './lib/motion.js';
import { initUI } from './lib/ui.js';

// Bean cards with a taste radar drawn from the profile numbers (0 to 5)
function radar(profile, color) {
  const keys = Object.keys(profile);
  const cx = 100;
  const cy = 100;
  const r = 70;
  const pt = (i, v) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / keys.length;
    return [cx + Math.cos(a) * r * (v / 5), cy + Math.sin(a) * r * (v / 5)];
  };
  const ring = (v) => keys.map((_, i) => pt(i, v).join(',')).join(' ');
  const shape = keys.map((k, i) => pt(i, profile[k]).join(',')).join(' ');
  const labels = keys
    .map((k, i) => {
      const [x, y] = pt(i, 6.4);
      return `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle" font-size="10" fill="currentColor" opacity=".7">${k}</text>`;
    })
    .join('');
  return `<svg viewBox="-34 -6 268 212" class="w-full max-w-[260px]" role="img" aria-label="${keys.map((k) => `${k} ${profile[k]} з 5`).join(', ')}">
    ${[1, 2, 3, 4, 5].map((v) => `<polygon points="${ring(v)}" fill="none" stroke="currentColor" stroke-opacity=".12"/>`).join('')}
    <polygon class="radar-shape" points="${shape}" fill="${color}" fill-opacity=".55" stroke="${color}" stroke-width="2"/>
    ${labels}
  </svg>`;
}

document.querySelector('#beans-track').innerHTML = beans
  .map(
    (b) => `
  <article class="flex w-[84vw] max-w-[400px] flex-col rounded-[2rem] bg-white p-6">
    <p class="text-sm text-espresso/55">${b.process}</p>
    <h3 class="mt-2 text-3xl">${b.name}</h3>
    <p class="mt-2 text-espresso/75">${b.notes}</p>
    <div class="my-6 grid place-items-center text-espresso">${radar(b.profile, b.color)}</div>
    <div class="mt-auto flex items-center justify-between border-t-2 border-espresso/8 pt-4">
      <span class="text-sm">Найкраще: <b class="font-medium">${b.best}</b></span>
      <span class="text-xl font-medium">${uah(b.price)}</span>
    </div>
  </article>`,
  )
  .join('');

initHours();
initUI();
initMotion();
initBuilder();
cursor();

if (!reduced) {
  // Hero: wordmark rises, the cup slides in and keeps turning with the scroll
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.from('.wordmark', { yPercent: 50, opacity: 0, duration: 1.4 })
    .fromTo('.cup', { xPercent: 40, rotate: -60, opacity: 0 }, { xPercent: 0, rotate: 0, opacity: 1, duration: 1.8 }, 0.2)
    .from('.hero-fade', { y: 20, opacity: 0, duration: 1, stagger: 0.1 }, 0.8);
  gsap.to('.cup', { rotate: 140, ease: 'none', scrollTrigger: { trigger: '[data-hero]', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.wordmark', { yPercent: -25, ease: 'none', scrollTrigger: { trigger: '[data-hero]', start: 'top top', end: 'bottom top', scrub: true } });

  // Radar shapes grow from the centre when the beans come into view
  gsap.from('.radar-shape', { scale: 0, svgOrigin: '100 100', duration: 1.2, stagger: 0.15, ease: 'expo.out', scrollTrigger: { trigger: '#beans', start: 'top 70%', once: true } });
}
