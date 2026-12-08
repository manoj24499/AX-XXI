"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const HOVER = "a, button, [role='button'], summary, [data-cursor]";
const BASE = 30; // idle square size (px)

/**
 * Square target cursor for mouse devices. Idle: a small square with corner
 * brackets and a centre dot. Over a link or button the square grows and snaps
 * around the element so its brackets land on the element's outer corners.
 */
export default function Cursor() {
  const pos = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const html = document.documentElement;
    const posEl = pos.current!;
    const boxEl = box.current!;
    const dotEl = dot.current!;

    html.classList.add("has-cursor");
    gsap.set(posEl, { xPercent: -50, yPercent: -50, opacity: 0 });
    gsap.set(boxEl, { width: BASE, height: BASE });
    const opts = { duration: 0.3, ease: "power3.out" } as const;
    const qx = gsap.quickTo(posEl, "x", opts);
    const qy = gsap.quickTo(posEl, "y", opts);
    const qw = gsap.quickTo(boxEl, "width", opts);
    const qh = gsap.quickTo(boxEl, "height", opts);

    let mx = -100;
    let my = -100;
    let shown = false;
    let snapped = false;

    const tick = () => {
      if (!shown) return;
      const hit = document.elementFromPoint(mx, my)?.closest(HOVER) ?? null;
      if (hit) {
        const r = hit.getBoundingClientRect();
        qx(r.left + r.width / 2);
        qy(r.top + r.height / 2);
        qw(Math.max(BASE, r.width + 14));
        qh(Math.max(BASE, r.height + 12));
        if (!snapped) gsap.to(dotEl, { opacity: 0, duration: 0.15 });
        snapped = true;
      } else {
        qx(mx);
        qy(my);
        qw(BASE);
        qh(BASE);
        if (snapped) gsap.to(dotEl, { opacity: 1, duration: 0.2 });
        snapped = false;
      }
    };

    const move = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (!shown) {
        shown = true;
        gsap.set(posEl, { x: mx, y: my });
        gsap.to(posEl, { opacity: 1, duration: 0.2 });
      }
    };
    const down = () => gsap.to(boxEl, { scale: 0.9, duration: 0.1, yoyo: true, repeat: 1 });
    const leave = () => {
      shown = false;
      gsap.to(posEl, { opacity: 0, duration: 0.2 });
    };

    gsap.ticker.add(tick);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", down);
    document.addEventListener("pointerleave", leave);
    return () => {
      html.classList.remove("has-cursor");
      gsap.ticker.remove(tick);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      document.removeEventListener("pointerleave", leave);
    };
  }, []);

  const corner = "absolute h-2 w-2 border-white";
  return (
    <div
      ref={pos}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[100] mix-blend-difference"
    >
      <div ref={box} className="relative">
        <span className={`${corner} left-0 top-0 border-l-[1.5px] border-t-[1.5px]`} />
        <span className={`${corner} right-0 top-0 border-r-[1.5px] border-t-[1.5px]`} />
        <span className={`${corner} bottom-0 left-0 border-b-[1.5px] border-l-[1.5px]`} />
        <span className={`${corner} bottom-0 right-0 border-b-[1.5px] border-r-[1.5px]`} />
        <span
          ref={dot}
          className="absolute left-1/2 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 bg-white"
        />
      </div>
    </div>
  );
}
