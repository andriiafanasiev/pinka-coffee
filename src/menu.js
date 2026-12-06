import './style.css';
import { menu, uah } from './data.js';
import { initHours } from './hours.js';
import { initMotion } from './lib/motion.js';
import { initUI } from './lib/ui.js';

const nav = document.querySelector('#menu-nav');
const list = document.querySelector('#menu-list');

nav.innerHTML = menu.map((c) => `<a href="#${c.id}" class="chip" data-nav="${c.id}">${c.name}</a>`).join('');
list.innerHTML = menu
  .map(
    (c) => `
  <section id="${c.id}" class="scroll-mt-36 border-t-2 border-espresso/10 py-10 md:grid md:grid-cols-12 md:gap-8 md:py-14">
    <h2 class="text-4xl md:col-span-4 md:text-5xl">${c.name}</h2>
    <ul class="mt-6 grid gap-6 md:col-span-8 md:mt-0">
      ${c.items
        .map(
          ([name, desc, price]) => `
        <li>
          <p class="flex items-baseline gap-3 text-lg font-medium"><span>${name}</span><span class="leader"></span><span>${uah(price)}</span></p>
          <p class="mt-1 text-sm text-espresso/60">${desc}</p>
        </li>`,
        )
        .join('')}
    </ul>
  </section>`,
  )
  .join('');

const io = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      nav.querySelectorAll('[data-nav]').forEach((a) => a.setAttribute('aria-pressed', String(a.dataset.nav === e.target.id)));
    }),
  { rootMargin: '-45% 0px -50% 0px' },
);
list.querySelectorAll('section').forEach((s) => io.observe(s));

// Bean subscription price
const sub = document.querySelector('#sub');
const subPrice = document.querySelector('#sub-price');
const updateSub = () => {
  const d = new FormData(sub);
  const perPack = 380;
  const packs = Number(d.get('weight')) / 250;
  const deliveries = d.get('freq') === 'week' ? 4 : 2;
  const total = Math.round(perPack * packs * deliveries * 0.9);
  subPrice.textContent = `${uah(total)} на місяць`;
};
sub.addEventListener('input', updateSub);
updateSub();

initHours();
initUI();
initMotion();
