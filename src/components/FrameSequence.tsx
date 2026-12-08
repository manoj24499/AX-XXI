"use client";

import { useEffect, useRef } from "react";
import { FRAME_COUNT, frameUrl } from "@/lib/frames";
import { scrollState } from "@/lib/scrollState";

/**
 * Scroll-scrubbed image sequence. The hero's ScrollTrigger writes its
 * progress to scrollState.hero; this canvas maps that to a frame index.
 */
export default function FrameSequence() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const images: HTMLImageElement[] = new Array(FRAME_COUNT);
    let current = -1;
    let raf = 0;
    let alive = true;

    const load = (i: number) => {
      const img = new Image();
      img.src = frameUrl(i);
      images[i] = img;
    };
    // First frame immediately, the rest in the background.
    load(0);
    for (let i = 1; i < FRAME_COUNT; i++) load(i);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      current = -1;
    };
    resize();
    window.addEventListener("resize", resize);

    const place = (img: HTMLImageElement) => {
      // object-fit: cover
      const s = Math.max(canvas.width / img.naturalWidth, canvas.height / img.naturalHeight);
      const w = img.naturalWidth * s;
      const h = img.naturalHeight * s;
      return [(canvas.width - w) / 2, (canvas.height - h) / 2, w, h] as const;
    };
    const ready = (img?: HTMLImageElement) => !!img && img.complete && img.naturalWidth > 0;

    // Draw a fractional frame position by cross-fading the two nearest frames.
    // Returns false if the base frame isn't loaded yet, so the loop retries.
    const draw = (pos: number) => {
      const i = Math.floor(pos);
      const t = pos - i;
      const a = images[i];
      if (!ready(a)) return false;
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(a, ...place(a));
      const b = images[Math.min(FRAME_COUNT - 1, i + 1)];
      if (t > 0.01 && b !== a && ready(b)) {
        ctx.globalAlpha = t;
        ctx.drawImage(b, ...place(b));
        ctx.globalAlpha = 1;
      }
      return true;
    };

    // Ease toward the scroll target so frames glide instead of stepping.
    let pos = 0;
    let drawn = -1;
    const loop = () => {
      if (!alive) return;
      const target = Math.min(1, Math.max(0, scrollState.hero)) * (FRAME_COUNT - 1);
      pos += (target - pos) * 0.12;
      if (Math.abs(target - pos) < 0.005) pos = target;
      if (Math.abs(pos - drawn) > 0.004 || current === -1) {
        if (draw(pos)) {
          drawn = pos;
          current = 0;
        }
      }
      raf = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="h-full w-full" aria-label="Satellite animation" />;
}
