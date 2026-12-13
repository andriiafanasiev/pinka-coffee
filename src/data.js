// Menu, drink builder rules, beans and opening hours in English and Ukrainian.
import { lang } from './lib/i18n.js';

export const img = (id, w = 1200, h) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ''}&q=80`;

const i = (en, uk, price, descEn = '', descUk = '') => ({ name: { en, uk }, desc: { en: descEn, uk: descUk }, price });

export const menu = [
  { id: 'coffee', name: { en: 'Coffee', uk: 'Кава' }, photo: '1529892485617-25f63cd7b1e9', items: [
    i('Espresso', 'Еспресо', 55, 'Colombia Huila, 18 g in, 36 g out', 'Колумбія Уїла, 18 г на 36 г'),
    i('Americano', 'Американо', 60, 'Espresso and hot water', 'Еспресо і гаряча вода'),
    i('Cappuccino', 'Капучино', 75, '180 ml, dense foam', '180 мл, щільна пінка'),
    i('Flat white', 'Флет вайт', 85, 'Double ristretto, thin foam', 'Подвійний ристрето, тонка пінка'),
    i('Latte', 'Лате', 80, '300 ml, soft and milky', '300 мл, мʼякий і молочний'),
    i('Halva raf', 'Раф з халвою', 110, 'Cream and sunflower halva', 'Вершки, соняшникова халва'),
    i('Filter of the day', 'Фільтр дня, V60', 90, 'Ask the barista about the beans', 'Запитайте бариста про зерно'),
    i('Cold brew', 'Колд брю', 95, '18 hours of cold extraction', '18 годин холодної екстракції'),
  ] },
  { id: 'nocoffee', name: { en: 'Not coffee', uk: 'Без кави' }, photo: '1461023058943-07fcbe16d735', items: [
    i('Hot chocolate', 'Какао на молоці', 85, 'Belgian chocolate', 'Бельгійський шоколад'),
    i('Matcha latte', 'Матча лате', 110, 'Japanese ceremonial matcha', 'Японська церемоніальна матча'),
    i('Loose-leaf tea', 'Чай листовий', 90, 'A pot for two', 'Чайник на двох'),
    i('Sea buckthorn lemonade', 'Лимонад з обліпихою', 95, 'With rosemary, 400 ml', 'З розмарином, 400 мл'),
    i('Fresh orange juice', 'Апельсиновий фреш', 120, 'Squeezed to order', 'Вичавлюємо при вас'),
  ] },
  { id: 'food', name: { en: 'Breakfast & pastry', uk: 'Сніданки і випічка' }, photo: '1763207291761-e27bb059d851', items: [
    i('Syrnyky', 'Сирники з ваніллю', 165, 'Sour cream and berry jam', 'Сметана і ягідний джем'),
    i('Granola bowl', 'Гранола з йогуртом', 140, 'Seasonal fruit, honey', 'Сезонні фрукти, мед'),
    i('Avocado toast', 'Тост з авокадо', 195, 'Poached egg, chilli, sesame', 'Яйце пашот, чилі, кунжут'),
    i('Croissant', 'Круасан', 70, 'Baked every morning at 6:30', 'Печемо щоранку о 6:30'),
    i('Almond croissant', 'Круасан з мигдалем', 95, 'Frangipane and flaked almonds', 'Франжипан, мигдальні пелюстки'),
    i('Cinnamon roll', 'Синабон', 90, 'Cinnamon and cream cheese', 'Кориця, вершковий сир'),
  ] },
];

// Drink builder. Layers are fractions of the cup height: espresso, milk, foam
export const drinks = [
  { id: 'espresso', name: { en: 'Espresso', uk: 'Еспресо' }, price: 55, layers: [0.32, 0, 0.06], milk: false },
  { id: 'cappuccino', name: { en: 'Cappuccino', uk: 'Капучино' }, price: 75, layers: [0.18, 0.42, 0.28], milk: true },
  { id: 'flatwhite', name: { en: 'Flat white', uk: 'Флет вайт' }, price: 85, layers: [0.26, 0.5, 0.1], milk: true },
  { id: 'latte', name: { en: 'Latte', uk: 'Лате' }, price: 80, layers: [0.14, 0.62, 0.12], milk: true },
  { id: 'raf', name: { en: 'Raf', uk: 'Раф' }, price: 110, layers: [0.14, 0.58, 0.18], milk: true },
  { id: 'coldbrew', name: { en: 'Cold brew', uk: 'Колд брю' }, price: 95, layers: [0.78, 0, 0], milk: false, cold: true },
];
export const sizes = [
  { id: 's', name: 'S', ml: 200, add: 0, scale: 0.82 },
  { id: 'm', name: 'M', ml: 300, add: 15, scale: 0.92 },
  { id: 'l', name: 'L', ml: 400, add: 30, scale: 1 },
];
export const milks = [
  { id: 'cow', name: { en: 'Dairy', uk: 'Коровʼяче' }, on: { en: 'dairy milk', uk: 'на коровʼячому' }, color: '#fbf3e6' },
  { id: 'oat', name: { en: 'Oat', uk: 'Вівсяне' }, on: { en: 'oat milk', uk: 'на вівсяному' }, color: '#efe0c4' },
  { id: 'almond', name: { en: 'Almond', uk: 'Мигдальне' }, on: { en: 'almond milk', uk: 'на мигдальному' }, color: '#f3e7d6' },
];
export const extras = [
  { id: 'shot', name: { en: 'Extra shot', uk: 'Додатковий шот' }, add: 25 },
  { id: 'syrup', name: { en: 'Syrup', uk: 'Сироп' }, add: 20 },
  { id: 'cinnamon', name: { en: 'Cinnamon', uk: 'Кориця' }, add: 0 },
];

export const beans = [
  { name: { en: 'Ethiopia, Yirgacheffe', uk: 'Ефіопія, Іргачеффе' }, roast: { en: 'Light roast · filter', uk: 'Світла обсмажка · фільтр' }, notes: { en: 'Jasmine, bergamot, peach', uk: 'Жасмин, бергамот, персик' }, price: 420, color: '#f6b26b' },
  { name: { en: 'Colombia, Huila', uk: 'Колумбія, Уїла' }, roast: { en: 'Medium roast · espresso', uk: 'Середня обсмажка · еспресо' }, notes: { en: 'Milk chocolate, caramel, red apple', uk: 'Молочний шоколад, карамель, червоне яблуко' }, price: 380, color: '#c98a5a' },
  { name: { en: 'Kenya, Nyeri', uk: 'Кенія, Ньєрі' }, roast: { en: 'Light roast · filter', uk: 'Світла обсмажка · фільтр' }, notes: { en: 'Blackcurrant, grapefruit, tomato', uk: 'Чорна смородина, грейпфрут, томат' }, price: 460, color: '#ff8fb1' },
];

// Sunday first, [open, close] in hours (Kyiv time)
export const HOURS = [[9, 21], [7.5, 21], [7.5, 21], [7.5, 21], [7.5, 21], [7.5, 22], [9, 22]];

export const uah = (n) => n.toLocaleString(lang === 'uk' ? 'uk-UA' : 'en-GB') + ' ₴';
