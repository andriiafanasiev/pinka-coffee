# Pinka · coffee shop website

Two-page website for a fictional specialty coffee shop on Podil, Kyiv. Built mobile first as a portfolio piece for small-business sites.

**Live:** https://andriiafanasiev.github.io/pinka-coffee/

## Pages

- **Home** (`index.html`): hero, drink builder, beans of the week, photo strip, hours and location
- **Menu** (`menu.html`): full menu with sticky section navigation and a bean subscription form

## Highlights

- Drink builder: choose a drink, size, milk and extras, watch the SVG cup fill layer by layer, get a pickup number
- Taste radar for every coffee, drawn in SVG from the bean profile
- "Open now" badge calculated in Kyiv time, today's row highlighted in the schedule
- Cup that turns as you scroll, marquee strips, subscription price calculator
- Smooth scrolling (Lenis), heading reveals (GSAP + SplitText), `prefers-reduced-motion` respected

## Stack

Vite (multi-page), Tailwind CSS v4, GSAP, Lenis, vanilla JS modules. Fonts: Yeseva One and Rubik. Photos: Unsplash.

Menu, drinks and opening hours live in `src/data.js`.

## Run locally

```bash
npm install
npm run dev
```

`npm run build` outputs a static site to `dist/`. Every push to `main` deploys to GitHub Pages via `.github/workflows/deploy.yml`.

## Notes

The coffee shop, address and prices are made up. Orders are not sent anywhere. Content is in Ukrainian.
