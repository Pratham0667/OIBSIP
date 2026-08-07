# Pratham Pai — Personal Portfolio

A single-page personal portfolio built with plain HTML5, CSS3, and a touch of vanilla JavaScript. No frameworks, no build step — open `index.html` and it runs.
--- 
### Live Demo :
  > [Pratham Pai](https://pratham0667.github.io/OIBSIP/WebDev-L1-Portfolio/)


---
## Live sections

- **Hero** — name, role, one-line pitch, primary CTAs
- **About** — background and current focus
- **Skills** — grouped by Frontend / Backend / Databases / Languages / Tools
- **Projects** — two placeholder project cards (swap in real work + GitHub links)
- **Contact** — email CTA + social icon links
- **Footer** — sitemap, contact links, Scalvio note

## Design system

The visual language is built entirely from a design-token analysis of Apple's site (`DESIGN.md`), adapted for a dev portfolio:

- **Color** — Action Blue (`#0066cc`) as the single interactive accent; near-black ink text; full-bleed sections alternate between white, parchment (`#f5f5f7`), and dark tiles (`#272729` / `#2a2a2c`) — the color change *is* the section divider, no borders needed.
- **Type** — Inter (Google Fonts) standing in for SF Pro, with the same weight ladder (300 / 400 / 600 — no 500), negative letter-spacing on headlines, and 17px body copy.
- **Shape** — pill-shaped buttons for every action, `18px` radius on cards, `0` radius on full-bleed tiles.
- **Depth** — exactly one shadow in the whole system, reserved for the avatar image (`rgba(0,0,0,0.22) 3px 5px 30px`). Cards and buttons stay flat; hierarchy comes from surface color instead.

## File structure

```
WebDev-L1-Portfolio/
│
├── index.html      → page structure & content
├── style.css        → design tokens + all styling
├── script.js         → mobile nav toggle + active-link highlighting
├── assets/
│   └── profile.png   → placeholder avatar (swap with a real photo, same 1:1 ratio)
└── README.md
```

## To personalize

1. Replace `assets/profile.png` with a real photo (keep it square, ~480×480px+).
2. Swap the two placeholder project cards in `index.html` (`#projects`) with real projects — title, description, live GitHub link.
3. Update the `mailto:` address and social links (GitHub / LinkedIn) in the Contact section and footer.
4. Update the footer copyright year if needed.

## Responsive behavior

Breakpoints match the reference system: nav collapses to a hamburger at `≤833px`, layout tightens at `≤1068px`, hero type steps down at `≤640px` and again at `≤419px`. Tested down to 375px width.

## Browser support

Works in all modern evergreen browsers. Uses CSS Grid, `aspect-ratio`, and `IntersectionObserver` — no polyfills included; drop IE11 support if you need it further back than that.
