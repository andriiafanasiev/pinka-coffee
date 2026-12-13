# Pinka · coffee shop demo

A demo website for a fictional specialty coffee shop on Podil, Kyiv.

**Live:** https://andriiafanasiev.github.io/pinka-coffee/

## Features

- English by default with a Ukrainian switch (`?lang=uk` or the EN / UA toggle, remembered in localStorage)
- Menu tabs with keyboard support and a photo that follows the selected section
- Drink builder: pick a drink, size, milk and extras, the SVG cup fills and the price updates
- "Open now" badge and today's row computed in Kyiv time
- Roastery section with bean profiles, photo strip, visit card with opening hours
- GSAP + ScrollTrigger + Lenis motion, fully disabled under `prefers-reduced-motion`
- Mobile first, sticky order button on phones

## Stack

Vite, Tailwind CSS v4, GSAP, Lenis, vanilla JS modules. Deployed to GitHub Pages by `.github/workflows/deploy.yml`.

```bash
npm install
npm run dev
npm run build
```

Pinka is not a real business. Photos are from Unsplash.
