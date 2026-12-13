import './style.css';
import { applyDict, langSwitch, t, lang } from './lib/i18n.js';
import { uk } from './uk.js';
import { menu, beans, HOURS, img, uah } from './data.js';
import { initUI } from './lib/ui.js';
import { initMotion, gsap, reduced } from './lib/motion.js';
import { initBuilder } from './builder.js';
import { initHours } from './hours.js';

applyDict(uk);
const L = (en, ukText) => (lang === 'uk' ? ukText : en);

// Marquee
const words = [L('Fresh roast every Monday', 'Свіже обсмаження щопонеділка'), L('Croissants at 7:30', 'Круасани о 7:30'), L('Plant milk at no extra cost', 'Рослинне молоко без доплати'), L('Breakfast all day', 'Сніданки весь день'), L('Bring your cup, get 10 ₴ off', 'Своя чашка, мінус 10 ₴')];
const bean = '<svg class="size-7 shrink-0" viewBox="0 0 40 40" aria-hidden="true"><ellipse cx="20" cy="20" rx="9" ry="13" fill="#ff4f8b" transform="rotate(28 20 20)"/><path d="M24.5 9.8c-5 3.6-1.4 9-4.6 11.6-2.6 2.1-1.3 6.2-4.6 8.6" fill="none" stroke="#2b1712" stroke-width="2" stroke-linecap="round"/></svg>';
document.querySelectorAll('[data-marquee]').forEach((el) => (el.innerHTML = words.map((w) => `<span class="flex items-center gap-8 whitespace-nowrap">${w}${bean}</span>`).join('')));

// Menu tabs
document.querySelector('[data-menu-tabs]').innerHTML = menu
  .map((c, i) => `<button type="button" role="tab" id="tab-${c.id}" aria-controls="panel-${c.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" class="tab">${t(c.name)}<span class="hidden text-sm opacity-60 lg:inline">${c.items.length}</span></button>`)
  .join('');
document.querySelector('[data-menu-panels]').innerHTML = menu
  .map(
    (c, i) => `<div role="tabpanel" id="panel-${c.id}" aria-labelledby="tab-${c.id}" ${i ? 'hidden' : ''} class="border-t-2 border-dashed border-choco/12">
      ${c.items.map((it) => `<div class="menu-item"><p class="m-name">${t(it.name)}</p><p class="m-price">${it.price} ₴</p>${t(it.desc) ? `<p class="col-span-2 text-choco/60">${t(it.desc)}</p>` : ''}</div>`).join('')}
    </div>`,
  )
  .join('');
const menuPhoto = document.querySelector('[data-menu-photo]');
document.querySelector('[data-tabs]').addEventListener('tabchange', (e) => {
  const cat = menu.find((c) => `tab-${c.id}` === e.detail.id);
  if (!cat || !menuPhoto) return;
  menuPhoto.style.opacity = 0;
  setTimeout(() => {
    menuPhoto.src = img(cat.photo, 700, 700);
    menuPhoto.style.opacity = 1;
  }, reduced ? 0 : 250);
});

// Beans
document.querySelector('[data-beans]').innerHTML = beans
  .map(
    (b) => `<article class="bean" style="--c:${b.color}">
      <span class="b-dot" aria-hidden="true"><svg class="size-8" viewBox="0 0 40 40"><ellipse cx="20" cy="20" rx="9" ry="13" fill="#2b1712" transform="rotate(28 20 20)"/><path d="M24.5 9.8c-5 3.6-1.4 9-4.6 11.6-2.6 2.1-1.3 6.2-4.6 8.6" fill="none" stroke="${b.color}" stroke-width="2" stroke-linecap="round"/></svg></span>
      <div><h3 class="text-xl font-semibold">${t(b.name)}</h3><p class="mt-1 text-sm text-milk/55">${t(b.roast)}</p><p class="mt-2 text-milk/85">${t(b.notes)}</p></div>
      <p class="b-price font-display text-xl">${uah(b.price)} <span class="font-sans text-sm text-milk/50">/ ${L('250 g', '250 г')}</span></p>
    </article>`,
  )
  .join('');

// Gallery strip
const shots = ['1548051072-b34898021f8b', '1541167760496-1628856ab772', '1534432182912-63863115e106', '1718791985055-e1b06ef5961d', '1545418314-7ce0b9b53901', '1461023058943-07fcbe16d735'];
const galleryHTML = shots.map((id, i) => `<img src="${img(id, 600, 760)}" alt="" loading="lazy" class="h-72 w-60 shrink-0 rounded-[28px] object-cover md:h-96 md:w-80 ${i % 2 ? 'translate-y-6' : ''}" />`).join('');
document.querySelectorAll('[data-gallery]').forEach((el) => (el.innerHTML = galleryHTML));

// Hours, Monday first
const dayNames = lang === 'uk' ? ['Неділя', 'Понеділок', 'Вівторок', 'Середа', 'Четвер', 'Пʼятниця', 'Субота'] : ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const fmt = (h) => `${Math.floor(h)}:${h % 1 ? '30' : '00'}`;
document.querySelector('[data-hours]').innerHTML = [1, 2, 3, 4, 5, 6, 0]
  .map((d) => `<li data-day="${d}" class="hours-row flex justify-between rounded-full px-4 py-2"><span>${dayNames[d]}</span><span class="tabular-nums">${fmt(HOURS[d][0])} – ${fmt(HOURS[d][1])}</span></li>`)
  .join('');

initUI();
langSwitch();
initHours();
initBuilder();
initMotion();

if (!reduced) {
  gsap.to('.hero-in', { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.1, delay: 0.5 });
  gsap.from('.collage-a', { scale: 0.7, opacity: 0, duration: 1.4, ease: 'expo.out', delay: 0.2 });
  gsap.from('.collage-b', { y: 80, rotate: -18, opacity: 0, duration: 1.3, ease: 'expo.out', delay: 0.45 });
  gsap.from('.sticker', { scale: 0, duration: 0.9, ease: 'back.out(2)', stagger: 0.15, delay: 1 });
  gsap.to('.collage-a', { yPercent: -10, ease: 'none', scrollTrigger: { trigger: '[data-hero]', start: 'top top', end: 'bottom top', scrub: true } });
} else document.querySelectorAll('.hero-in').forEach((el) => (el.style.opacity = 1));
