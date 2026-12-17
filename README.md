<img src="public/logo.svg" alt="" width="80" />

# Scrapbook

A scrapbook of small scroll animation experiments, built with
[GSAP](https://gsap.com), ScrollTrigger and [Lenis](https://lenis.darkroom.engineering).
Each animation has its own page, and the home page lays them out like a
scrapbook, with a small looping preview of each one.

## The animations

| # | Animation | Route | What happens | Techniques |
|---|-----------|-------|--------------|------------|
| 01 | Line draw | `/line-draw` | An SVG line draws itself as you scroll down the page. | ScrollTrigger, SVG `stroke-dashoffset`, scrub |
| 02 | Window seat | `/window-seat` | The hero is pinned while an airplane window zooms toward you, clouds drift past, and then the text slides up. | pin, scale, parallax |
| 03 | Stacked cards | `/stacked-cards` | Each section swings upright from a tilt and pins in place, so the next one stacks on top. | pin, rotation, `pinSpacing: false` |
| 04 | Image tunnel | `/image-tunnel` | A 3D tunnel of photos you scroll through, with a blurred copy of the nearest photo behind it. | 3D perspective, `gsap.ticker`, lerp |

> The image tunnel moves with the mouse wheel and trackpad, so it doesn't
> respond to touch scrolling yet.

## Running it locally

You need Node.js 20 or newer.

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Adding a new animation

1. Create a page at `app/<animation-name>/page.tsx`.
2. Add an entry with the same `slug` to `shared/entries.ts`.

The home page card and the nav bar on each animation page both read from
that list, so nothing else needs to change. For a looping preview on the
card, add a case for the slug in `Preview` in `app/page.tsx` and its
keyframes in `app/scrapbook.module.css`. Without one, the card shows an
empty dark box.

## Project structure

```
app/
  page.tsx               scrapbook home page
  scrapbook.module.css   home page styles and preview animations
  layout.tsx             fonts, smooth scrolling and the nav bar
  line-draw/             one folder per animation
  window-seat/
  stacked-cards/
  image-tunnel/
shared/
  entries.ts             list of animations (titles, notes, techniques)
  ScrapbookNav.tsx       back, previous and next nav on each animation page
  smoothscroll.tsx       Lenis smooth scrolling linked to ScrollTrigger
public/images/           images used by the animations
```

## Built with

- [Next.js](https://nextjs.org) (App Router) and React
- [GSAP](https://gsap.com) and ScrollTrigger
- [Lenis](https://lenis.darkroom.engineering) for smooth scrolling
- [Tailwind CSS](https://tailwindcss.com)
