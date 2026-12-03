// "Open now" badge and today's row, always in Kyiv time
import { HOURS } from './data.js';

const fmt = (h) => `${Math.floor(h)}:${h % 1 ? '30' : '00'}`;

function tz() {
  try {
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Kyiv' });
    return 'Europe/Kyiv';
  } catch {
    return 'Europe/Kiev';
  }
}

function kyivNow() {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: tz(), weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
  const get = (t) => parts.find((p) => p.type === t).value;
  return { day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday')), time: Number(get('hour')) + Number(get('minute')) / 60 };
}

export function initHours() {
  const { day, time } = kyivNow();
  const [open, close] = HOURS[day];
  const isOpen = time >= open && time < close;
  const next = time < open ? `сьогодні о ${fmt(open)}` : `завтра о ${fmt(HOURS[(day + 1) % 7][0])}`;
  document.querySelectorAll('[data-status]').forEach((el) => (el.textContent = isOpen ? `Відчинено до ${fmt(close)}` : `Зачинено, відчинимося ${next}`));
  document.querySelectorAll('[data-status-dot]').forEach((el) => el.classList.add(isOpen ? 'bg-green-400' : 'bg-crema'));
  document.querySelector(`[data-day="${day}"]`)?.classList.add('is-today');
}
