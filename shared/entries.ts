// Every page in the scrapbook, in order. To add one, create
// app/<animation-name>/page.tsx and add an entry here with the same slug; the home page and the nav bar both read this list.

export type Entry = {
  slug: string;
  title: string;
  note: string;
  tools: string[];
  tape: string;
};

export const entries: Entry[] = [
  {
    slug: "line-draw",
    title: "Line draw",
    note: "An SVG path whose stroke gets drawn in as you scroll down the page.",
    tools: ["ScrollTrigger", "SVG stroke-dashoffset", "scrub"],
    tape: "#f2c94c",
  },
  {
    slug: "window-seat",
    title: "Window seat",
    note: "A pinned hero: the airplane window zooms toward you, clouds drift past, then the copy slides up.",
    tools: ["pin", "scale", "parallax"],
    tape: "#8ec5e8",
  },
  {
    slug: "stacked-cards",
    title: "Stacked cards",
    note: "Each section swings upright from a tilt and pins in place, so the next one stacks on top.",
    tools: ["pin", "rotation", "pinSpacing: false"],
    tape: "#e8a0c8",
  },
  {
    slug: "image-tunnel",
    title: "Image tunnel",
    note: "A 3D tunnel of photos you scroll through. The background is a blurred copy of the photo nearest you.",
    tools: ["3D perspective", "gsap.ticker", "lerp"],
    tape: "#a8d5a2",
  },
];

export const pad = (n: number) => String(n).padStart(2, "0");
