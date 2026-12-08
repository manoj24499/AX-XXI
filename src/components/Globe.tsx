"use client";

import { useEffect, useRef } from "react";

type Sat = { plane: number; lat: number; lon: number; alt: number; name: string; tag: string; label: boolean };

// Deterministic pseudo-random so the layout is stable between renders.
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

const SATS: Sat[] = (() => {
  const r = rng(7);
  return Array.from({ length: 44 }, (_, i) => ({
    plane: 1 + (i % 3),
    lat: (r() - 0.5) * 120,
    lon: r() * 360,
    alt: 1.06 + r() * 0.06,
    name: `AXSAT-${String(i + 1).padStart(2, "0")}`,
    tag: `PLANE ${1 + (i % 3)} · ${520 + Math.round(r() * 80)} KM`,
    label: i % 3 !== 2,
  }));
})();

const TILT = 0.34; // camera looks slightly down on the north pole
const INK = "11,13,18";

/**
 * Wireframe globe drawn on a canvas: latitude/longitude lines (back side
 * faint), a soft blue haze and satellites with tiny labels. It turns slowly
 * on its own (no scroll trigger).
 */
export default function Globe() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let W = 0;
    let H = 0;
    let dpr = 1;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
    };
    resize();
    window.addEventListener("resize", resize);

    const cosT = Math.cos(TILT);
    const sinT = Math.sin(TILT);

    const draw = (time: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      const small = W < 768;
      const R = small ? Math.min(W * 0.46, H * 0.34) : Math.min(H * 0.36, W * 0.21);
      const cx = small ? W / 2 : W * 0.72;
      const cy = small ? H * 0.64 : H / 2;
      const rot = reduce ? 0.6 : -time * 0.00006; // globe grid turns one way
      const satRot = reduce ? 0 : time * 0.0005; // satellites orbit the other way, faster

      // lat/lon (radians, lon already offset by rotation) -> screen + depth
      const project = (lat: number, lon: number, rad = 1) => {
        const x = Math.cos(lat) * Math.sin(lon) * rad;
        const y = Math.sin(lat) * rad;
        const z = Math.cos(lat) * Math.cos(lon) * rad;
        const y2 = y * cosT - z * sinT;
        const z2 = y * sinT + z * cosT;
        return { x: cx + x * R, y: cy - y2 * R, z: z2 };
      };

      // soft haze bands, clipped to the sphere
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.clip();
      ctx.fillStyle = "rgba(106,164,255,0.05)";
      ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
      for (let i = 0; i < 3; i++) {
        const off = ((i * 0.55 + rot * 0.35) % 1.6) - 0.8;
        ctx.save();
        ctx.translate(cx, cy + off * R);
        ctx.rotate(-0.18);
        const g = ctx.createLinearGradient(0, -R * 0.22, 0, R * 0.22);
        g.addColorStop(0, "rgba(120,150,255,0)");
        g.addColorStop(0.5, "rgba(120,150,255,0.17)");
        g.addColorStop(1, "rgba(120,150,255,0)");
        ctx.fillStyle = g;
        ctx.fillRect(-R * 1.3, -R * 0.22, R * 2.6, R * 0.44);
        ctx.restore();
      }
      ctx.restore();

      // grid: draw a polyline, front part dark and back part faint
      const line = (pts: { x: number; y: number; z: number }[]) => {
        for (const front of [false, true]) {
          ctx.beginPath();
          let pen = false;
          for (const p of pts) {
            if (p.z >= 0 === front) {
              if (!pen) ctx.moveTo(p.x, p.y);
              else ctx.lineTo(p.x, p.y);
              pen = true;
            } else pen = false;
          }
          ctx.strokeStyle = front ? `rgba(${INK},0.85)` : `rgba(${INK},0.14)`;
          ctx.lineWidth = front ? 1.3 : 1;
          ctx.stroke();
        }
      };

      for (const latDeg of [-75, -55, -35, -15, 15, 35, 55, 75]) {
        const lat = (latDeg * Math.PI) / 180;
        const pts = [];
        for (let k = 0; k <= 120; k++) pts.push(project(lat, (k / 120) * Math.PI * 2 + rot));
        line(pts);
      }
      for (let m = 0; m < 24; m++) {
        const lon = (m / 24) * Math.PI * 2 + rot;
        const pts = [];
        for (let k = 0; k <= 80; k++) pts.push(project(-Math.PI / 2 + (k / 80) * Math.PI, lon));
        line(pts);
      }

      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${INK},0.95)`;
      ctx.lineWidth = 2.2;
      ctx.stroke();

      // satellites (back ones first so front ones sit on top)
      const placed = SATS.map((s) => {
        const p = project((s.lat * Math.PI) / 180, (s.lon * Math.PI) / 180 + rot + satRot * (1 + (s.plane - 1) * 0.3), s.alt);
        return { s, p };
      }).sort((a, b) => a.p.z - b.p.z);

      for (const { s, p } of placed) {
        const outside = Math.hypot(p.x - cx, p.y - cy) > R; // behind the globe but past its edge
        const a = p.z > 0 ? 1 : outside ? 0.3 : 0.12;
        const k = Math.max(0.55, Math.min(1, R / 340));
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.globalAlpha = a;
        ctx.strokeStyle = `rgb(${INK})`;
        ctx.fillStyle = `rgb(${INK})`;
        // solar panels
        ctx.lineCap = "butt";
        ctx.lineWidth = 4 * k;
        ctx.beginPath();
        ctx.moveTo(-9 * k, 9 * k);
        ctx.lineTo(9 * k, -9 * k);
        ctx.stroke();
        // body
        ctx.beginPath();
        ctx.arc(0, 0, 3.6 * k, 0, Math.PI * 2);
        ctx.fill();
        // tiny pixels
        ctx.fillRect(11 * k, 6 * k, 2 * k, 2 * k);
        ctx.fillRect(15 * k, 6 * k, 2 * k, 2 * k);
        if (s.label && p.z > 0.15 && R > 200) {
          ctx.font = `${7.5 * k + 1}px var(--font-geist-mono), monospace`;
          ctx.textBaseline = "top";
          ctx.fillText(s.name, 14 * k, -9 * k);
          ctx.globalAlpha = a * 0.55;
          ctx.font = `${6 * k + 1}px var(--font-geist-mono), monospace`;
          ctx.fillText(s.tag, 14 * k, 3 * k);
          ctx.fillText("STATUS NOMINAL", 14 * k, 12 * k);
        }
        ctx.restore();
      }
    };

    const loop = (t: number) => {
      draw(t);
      raf = requestAnimationFrame(loop);
    };
    if (reduce) draw(0);
    else raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      className="globe absolute inset-0 h-full w-full"
      role="img"
      aria-label="Wireframe globe with satellites in orbit"
    />
  );
}
