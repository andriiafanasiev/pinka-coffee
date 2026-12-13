// Drink builder: pick a drink, size, milk and extras, see the cup fill and the price.
import { drinks, sizes, milks, extras, uah } from './data.js';
import { gsap, reduced } from './lib/motion.js';
import { t, lang } from './lib/i18n.js';

const L = (en, uk) => (lang === 'uk' ? uk : en);

const CUP_TOP = 50;
const CUP_BOTTOM = 220;
const H = CUP_BOTTOM - CUP_TOP;

export function initBuilder() {
  const form = document.querySelector('#builder');
  if (!form) return;
  const group = (name, list, checked, label) =>
    list
      .map(
        (o) => `<label><input class="peer sr-only" type="${name === 'extra' ? 'checkbox' : 'radio'}" name="${name}" value="${o.id}" ${o.id === checked ? 'checked' : ''} />
        <span class="pill">${label(o)}</span></label>`,
      )
      .join('');
  form.querySelector('[data-drinks]').innerHTML = group('drink', drinks, 'cappuccino', (o) => t(o.name));
  form.querySelector('[data-sizes]').innerHTML = group('size', sizes, 'm', (o) => `${o.name} <span class="opacity-60">${o.ml} ${L('ml', 'мл')}</span>`);
  form.querySelector('[data-milks]').innerHTML = group('milk', milks, 'cow', (o) => t(o.name));
  form.querySelector('[data-extras]').innerHTML = group('extra', extras, '', (o) => `${t(o.name)}${o.add ? ` <span class="opacity-60">+${o.add} ₴</span>` : ''}`);

  const layers = {
    espresso: document.querySelector('#l-espresso'),
    milk: document.querySelector('#l-milk'),
    foam: document.querySelector('#l-foam'),
  };
  const cup = document.querySelector('#cup');
  const ice = document.querySelector('#ice');
  const priceEl = document.querySelector('#b-price');
  const summary = document.querySelector('#b-summary');
  const milkField = form.querySelector('[data-milk-field]');
  const shown = { v: 0 };

  const setLayer = (el, y, h) => {
    if (reduced) {
      el.setAttribute('y', y);
      el.setAttribute('height', h);
    } else gsap.to(el, { attr: { y, height: h }, duration: 0.9, ease: 'expo.out' });
  };

  function update() {
    const d = new FormData(form);
    const drink = drinks.find((x) => x.id === d.get('drink'));
    const size = sizes.find((x) => x.id === d.get('size'));
    const milk = milks.find((x) => x.id === d.get('milk'));
    const picked = extras.filter((x) => d.getAll('extra').includes(x.id));
    milkField.disabled = !drink.milk;
    milkField.classList.toggle('opacity-40', !drink.milk);

    // Cup layers from the bottom up
    const [e, m, f] = drink.layers;
    let y = CUP_BOTTOM;
    y -= e * H;
    setLayer(layers.espresso, y, e * H);
    y -= m * H;
    setLayer(layers.milk, y, m * H);
    layers.milk.setAttribute('fill', milk.color);
    y -= f * H;
    setLayer(layers.foam, y, f * H);
    ice.style.opacity = drink.cold ? 1 : 0;
    const s = size.scale;
    if (reduced) cup.setAttribute('transform', `translate(100 230) scale(${s}) translate(-100 -230)`);
    else gsap.to(cup, { attr: { transform: `translate(100 230) scale(${s}) translate(-100 -230)` }, duration: 0.8, ease: 'expo.out' });

    const total = drink.price + size.add + picked.reduce((a, x) => a + x.add, 0);
    const parts = [`${t(drink.name)} ${size.name}`];
    if (drink.milk && milk.id !== 'cow') parts.push(t(milk.on));
    if (picked.length) parts.push(picked.map((x) => t(x.name).toLowerCase()).join(', '));
    summary.textContent = parts.join(', ');
    if (reduced) priceEl.textContent = uah(total);
    else gsap.to(shown, { v: total, duration: 0.5, ease: 'power2.out', onUpdate: () => (priceEl.textContent = uah(Math.round(shown.v))) });
  }

  form.addEventListener('input', update);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const done = document.querySelector('#b-done');
    done.querySelector('[data-code]').textContent = String(Math.floor(Math.random() * 90) + 10);
    done.hidden = false;
    done.focus();
    if (!reduced) gsap.from(done, { y: 16, opacity: 0, duration: 0.6, ease: 'expo.out' });
  });
  update();
}
