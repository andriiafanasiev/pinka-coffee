# Pinka

One-page website concept for a coffee shop in Kyiv (Podil). Ukrainian copy, built mobile first.

**Live:** https://andriiafanasiev.github.io/pinka-coffee/

## How it is built

The page follows the [taste-skill](https://github.com/leonxlnx/taste-skill) design system (MIT): every section is exactly one or two screens tall, every block sits on one 12-column grid with equal edges, and motion is limited to three layers:

1. the hero enters once on load,
2. one scroll moment: photo-chapters (beans, pastry and the room, one photograph at a time),
3. hover and press feedback on every link, button and linked photo.

Nothing fades in on scroll, there is no smooth-scroll library and no parallax. With reduced motion the page is static.

Sections: a visit block, the menu with prices and a detail strip, the closing screen on the brand colour.

## Stack

Plain HTML and CSS with the kit's own scripts, no build step. The files in `assets/` are the taste-skill kit, copied unchanged; `page.css` holds the few rules specific to this page. Type: Nunito from Google Fonts. Photos: Unsplash.

```
index.html     the page
page.css       page-specific rules
assets/        taste-skill kit (system, motion, layout, moments)
favicon.svg
```

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

Deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Notes

This is a concept: prices and opening hours are placeholders marked with `data-assumed` in the markup, the booking form sends to a `.example` address, and the photographs stand in for the client's own.
