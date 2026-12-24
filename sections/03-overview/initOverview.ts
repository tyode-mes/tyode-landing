/* Section 03: scroll-linked headline, moments and hero fade, staggered reveals,
   icon line-draws and a pointer sheen on the tiles.
   Runs once on mount and returns a cleanup function (safe under React Strict Mode). */

import { scrollBus } from "@/lib/scrollBus";

export function initOverview(sec: HTMLElement): () => void {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cleanups: Array<() => void> = [];

  /* 1. Reveal on enter */
  const io = new IntersectionObserver(
    (es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }),
    { threshold: 0.2, rootMargin: "0px 0px -8% 0px" }
  );
  sec.querySelectorAll<HTMLElement>(".ov-head, .ov-sub, .ov-floor, .ov-close").forEach((el) => io.observe(el));

  /* 2. Tiles: stagger by column, prepare icon strokes for a line-draw */
  const cols = window.innerWidth <= 620 ? 1 : window.innerWidth <= 1000 ? 2 : 4;
  sec.querySelectorAll<HTMLElement>(".ov-tile").forEach((tile, i) => {
    const d = (i % cols) * 0.1;
    tile.style.setProperty("--d", `${d}s`);
    tile.querySelectorAll<SVGGeometryElement>("svg path, svg rect, svg circle:not(.sig):not(.dot)").forEach((g, k) => {
      const len = Math.ceil(g.getTotalLength());
      g.classList.add("dr");
      g.style.strokeDasharray = `${len}`;
      g.style.strokeDashoffset = reduce ? "0" : `${len}`;
      g.style.transitionDelay = `${d + 0.35 + k * 0.12}s`;
    });
    io.observe(tile);

    /* pointer sheen */
    const move = (ev: PointerEvent) => {
      const r = tile.getBoundingClientRect();
      tile.style.setProperty("--mx", `${ev.clientX - r.left}px`);
      tile.style.setProperty("--my", `${ev.clientY - r.top}px`);
    };
    tile.addEventListener("pointermove", move);
    cleanups.push(() => tile.removeEventListener("pointermove", move));
  });

  /* 3. Scroll-linked motion, all in one place: the headline settles (--p), the three moments fill
     (--m), and the hero above drifts back and fades as this card slides over it. Positions are measured
     once and again on resize, never while scrolling, and only transform and opacity change, so every
     frame stays cheap on phones too. scrollBus calls this in the same frame it moves the page. */
  const head = sec.querySelector<HTMLElement>(".ov-head");
  const moments = sec.querySelector<HTMLElement>(".ov-moments");
  const hero = sec.previousElementSibling as HTMLElement | null;
  if (reduce) {
    head?.style.setProperty("--p", "1");
  } else {
    const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
    let secTop = 0, headTop = 0, momTop = 0, momH = 0;
    let lastP = "", lastM = "", lastH = "";
    const measure = () => {
      const y = window.scrollY;
      secTop = sec.getBoundingClientRect().top + y;
      if (head) headTop = head.getBoundingClientRect().top + y;
      if (moments) {
        const r = moments.getBoundingClientRect();
        momTop = r.top + y;
        momH = r.height;
      }
    };
    const update = (y: number, vh: number) => {
      const p = clamp01((y + vh - headTop) / (vh * 0.6)).toFixed(3);
      if (p !== lastP) head?.style.setProperty("--p", (lastP = p));
      const m = clamp01((y + vh * 0.9 - momTop) / (vh * 0.4 + momH * 0.5)).toFixed(3);
      if (m !== lastM) moments?.style.setProperty("--m", (lastM = m));
      if (!hero) return;
      const hp = clamp01((y + vh - secTop) / vh); // 0: overview below the fold, 1: overview at the top
      const h = hp.toFixed(3);
      if (h === lastH) return;
      lastH = h;
      const e = hp * hp * (3 - 2 * hp); // smoothstep
      hero.style.transform = `translate3d(0, ${(hp * vh * 0.55).toFixed(1)}px, 0)`;
      hero.style.opacity = (1 - e * 0.65).toFixed(3);
    };
    measure();
    if (hero) hero.style.willChange = "transform, opacity";
    cleanups.push(scrollBus.onResize(measure));
    cleanups.push(scrollBus.subscribe((s) => update(s.y, s.vh)));
    cleanups.push(() => ["transform", "opacity", "will-change"].forEach((k) => hero?.style.removeProperty(k)));
  }

  return () => { io.disconnect(); cleanups.forEach((f) => f()); };
}
