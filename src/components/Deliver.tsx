"use client";

import { useEffect, useState } from "react";

const TABS = ["Satellites", "Ground infrastructure", "User terminal", "Launch"];
const CYCLE_MS = 3600;

/* ---------- original illustrated scenes (SVG, slice-fit to the panel) ---------- */

const svgProps = {
  viewBox: "120 0 560 800",
  preserveAspectRatio: "xMidYMid slice",
  className: "h-full w-full",
} as const;

function SatelliteScene() {
  return (
    <svg {...svgProps} aria-hidden>
      <defs>
        <linearGradient id="sc1-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#27487c" />
          <stop offset="0.55" stopColor="#5b86ad" />
          <stop offset="1" stopColor="#a9c3d6" />
        </linearGradient>
        <linearGradient id="sc1-panel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#32486a" />
          <stop offset="1" stopColor="#16233a" />
        </linearGradient>
        <pattern id="sc1-cells" width="22" height="22" patternUnits="userSpaceOnUse">
          <rect width="22" height="22" fill="none" stroke="#7da0cf" strokeOpacity="0.45" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="800" height="800" fill="url(#sc1-sky)" />
      <rect y="560" width="800" height="240" fill="#9ab6cb" opacity="0.55" />
      <g transform="translate(440 400) rotate(24)">
        <path d="M-120 -10 L-330 -40" stroke="#222c3a" strokeWidth="4" />
        <path d="M120 10 L330 40" stroke="#222c3a" strokeWidth="4" />
        <g transform="translate(-520 -150) skewY(-8)">
          <rect width="230" height="300" fill="url(#sc1-panel)" />
          <rect width="230" height="300" fill="url(#sc1-cells)" />
        </g>
        <rect x="-130" y="-150" width="260" height="300" rx="10" fill="#222b37" />
        <rect x="-130" y="-150" width="260" height="300" rx="10" fill="none" stroke="#4b5a6f" strokeWidth="3" />
        <path d="M0 -150 V150 M-130 0 H130" stroke="#0e141c" strokeWidth="5" />
        <rect x="-112" y="-132" width="104" height="124" rx="5" fill="#2d3846" />
        <rect x="8" y="-132" width="104" height="124" rx="5" fill="#2a3441" />
        <rect x="-112" y="8" width="104" height="124" rx="5" fill="#2a3441" />
        <rect x="8" y="8" width="104" height="124" rx="5" fill="#313d4c" />
        <circle cx="-150" cy="160" r="14" fill="#161c26" />
        <circle cx="148" cy="-160" r="12" fill="#161c26" />
        <rect x="-30" y="150" width="60" height="26" fill="#1a212c" />
      </g>
    </svg>
  );
}

function GroundScene() {
  const dome = (x: number, y: number, s: number) => (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-70" y="-6" width="140" height="14" fill="#cfc7c1" />
      <rect x="-58" y="-70" width="116" height="66" fill="url(#sc2-wall)" />
      <path d="M-58 -70 A58 70 0 0 1 58 -70 Z" fill="url(#sc2-dome)" />
      <rect x="-48" y="-48" width="14" height="40" rx="2" fill="#d8d2cf" stroke="#b9b0ab" />
    </g>
  );
  return (
    <svg {...svgProps} aria-hidden>
      <defs>
        <linearGradient id="sc2-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a9ccd2" />
          <stop offset="1" stopColor="#c5dcdb" />
        </linearGradient>
        <linearGradient id="sc2-dune" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e19c82" />
          <stop offset="1" stopColor="#a8493f" />
        </linearGradient>
        <linearGradient id="sc2-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9b3d36" />
          <stop offset="1" stopColor="#4a1316" />
        </linearGradient>
        <linearGradient id="sc2-dome" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f6efee" />
          <stop offset="1" stopColor="#c9bebd" />
        </linearGradient>
        <linearGradient id="sc2-wall" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#efe7e5" />
          <stop offset="1" stopColor="#bdb2b0" />
        </linearGradient>
      </defs>
      <rect width="800" height="800" fill="url(#sc2-sky)" />
      <path d="M0 360 L90 300 L170 340 L250 330 L300 370 L0 400Z" fill="#9db5c9" opacity="0.7" />
      <path d="M520 360 L640 295 L700 320 L800 300 V380 L520 380Z" fill="#a8b8cb" opacity="0.8" />
      <path d="M0 430 C150 360 300 360 430 400 C560 340 700 350 800 400 V800 H0Z" fill="url(#sc2-dune)" />
      <path d="M0 560 C220 510 480 560 800 540 V800 H0Z" fill="url(#sc2-front)" />
      {dome(210, 520, 1.3)}
      {dome(380, 510, 1.05)}
      {dome(520, 505, 0.85)}
      {dome(620, 500, 0.72)}
      <path d="M150 560 Q400 590 700 540 L700 560 Q400 620 150 585Z" fill="#6d5b55" opacity="0.8" />
    </svg>
  );
}

function TerminalScene() {
  return (
    <svg {...svgProps} aria-hidden>
      <defs>
        <linearGradient id="sc3-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4f6e91" />
          <stop offset="0.55" stopColor="#c58c86" />
          <stop offset="1" stopColor="#e9b08a" />
        </linearGradient>
        <linearGradient id="sc3-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6a6f88" />
          <stop offset="1" stopColor="#2f3347" />
        </linearGradient>
        <linearGradient id="sc3-dish" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8a929e" />
          <stop offset="1" stopColor="#2b323d" />
        </linearGradient>
      </defs>
      <rect width="800" height="800" fill="url(#sc3-sky)" />
      <rect y="520" width="800" height="280" fill="url(#sc3-water)" />
      <path d="M0 540 H800" stroke="#e3a98e" strokeOpacity="0.5" />
      <path d="M140 760 C130 640 230 560 330 565 C420 540 560 560 640 640 C690 700 660 770 620 790 H180Z" fill="#2f3a2b" />
      <path d="M200 640 C260 600 360 600 430 610 C380 650 300 690 220 700Z" fill="#4b5c3a" opacity="0.7" />
      <path d="M400 560 V400" stroke="#1f252d" strokeWidth="12" />
      <path d="M400 440 L290 565 M400 440 L520 560" stroke="#1f252d" strokeWidth="9" />
      <ellipse cx="400" cy="330" rx="190" ry="40" fill="url(#sc3-dish)" />
      <ellipse cx="400" cy="318" rx="170" ry="26" fill="#aeb5be" opacity="0.5" />
      <path d="M210 330 C230 360 570 360 590 330 L570 345 C480 375 320 375 230 345Z" fill="#1b2129" />
    </svg>
  );
}

function LaunchScene() {
  return (
    <svg {...svgProps} aria-hidden>
      <defs>
        <linearGradient id="sc4-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4c7fc4" />
          <stop offset="0.6" stopColor="#a9a6d0" />
          <stop offset="1" stopColor="#f0b9b8" />
        </linearGradient>
        <linearGradient id="sc4-hill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9a24d" />
          <stop offset="0.5" stopColor="#6f7b3e" />
          <stop offset="1" stopColor="#3b4a3a" />
        </linearGradient>
        <linearGradient id="sc4-lake" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d8a2b8" />
          <stop offset="1" stopColor="#6b5a86" />
        </linearGradient>
        <radialGradient id="sc4-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ff9aa6" stopOpacity="0.95" />
          <stop offset="1" stopColor="#ff9aa6" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="800" height="800" fill="url(#sc4-sky)" />
      <path d="M150 220 C300 90 520 110 780 230" fill="none" stroke="#ff6a5a" strokeWidth="5" strokeLinecap="round" />
      <path d="M150 220 C300 90 520 110 780 230" fill="none" stroke="#ffd2c8" strokeWidth="1.5" strokeLinecap="round" />
      <ellipse cx="210" cy="190" rx="90" ry="40" fill="url(#sc4-glow)" />
      <rect y="560" width="800" height="240" fill="url(#sc4-lake)" />
      <path d="M0 520 L110 470 L220 430 L300 470 L400 560 H0Z" fill="url(#sc4-hill)" />
      <path d="M500 560 L560 480 L660 400 L760 460 L800 440 V560Z" fill="url(#sc4-hill)" />
      <path d="M0 565 L110 620 L220 660 L300 620 L400 565Z" fill="#2f3b44" opacity="0.65" />
      <path d="M500 565 L560 640 L660 720 L760 660 L800 680 V565Z" fill="#2f3b44" opacity="0.65" />
    </svg>
  );
}

const SCENES = [SatelliteScene, GroundScene, TerminalScene, LaunchScene];

export default function Deliver() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % TABS.length), CYCLE_MS);
    return () => window.clearInterval(id);
  }, [paused, i]);

  return (
    <section
      id="deliver"
      data-theme="light"
      className="mx-auto grid min-h-svh w-[90%] max-w-[90vw] bg-paper md:h-svh md:grid-cols-2"
    >
      {/* image panel */}
      <div
        className="relative min-h-[70svh] overflow-hidden bg-[#27487c] md:min-h-0"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {SCENES.map((Scene, n) => (
          <div
            key={n}
            className="absolute inset-0 transition-[opacity,transform] duration-[1100ms] ease-out"
            style={{ opacity: n === i ? 1 : 0, transform: n === i ? "scale(1)" : "scale(1.05)" }}
          >
            <Scene />
          </div>
        ))}
        <div className="absolute left-5 top-24 z-10 flex flex-nowrap gap-1.5 md:left-6 md:top-28">
          {TABS.map((t, n) => (
            <button
              key={t}
              type="button"
              onClick={() => setI(n)}
              aria-pressed={n === i}
              className={`label rounded-[4px] px-2 py-[7px] text-[0.54rem] tracking-[0.08em] whitespace-nowrap backdrop-blur-sm transition-colors duration-300 ${
                n === i
                  ? "bg-white text-ink"
                  : "bg-white/20 text-white/70 hover:bg-white/35 hover:text-white"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* copy panel */}
      <div
        className="relative flex min-h-[60svh] flex-col justify-between px-6 pb-10 pt-24 md:min-h-0 md:px-10 md:pt-28"
        style={{
          background:
            "linear-gradient(135deg, #c3cbef 0%, #dfe2f2 32%, #ececec 62%, #eeeeee 100%)",
        }}
      >
        <div>
          <h2 className="max-w-lg text-[clamp(1.9rem,3vw,2.9rem)] font-bold leading-[1.06] tracking-tight text-ink">
            We deliver the system. <br />
            You operate it.
          </h2>
          <p className="mt-5 max-w-sm text-[clamp(1rem,1.3vw,1.2rem)] leading-snug text-ink">
            Built for the missions you&rsquo;re running. Integrated from day one.
          </p>
        </div>
        <a
          href="#contact"
          className="label ml-auto inline-flex items-center gap-3 rounded-md px-5 py-3 text-ink shadow-[0_6px_14px_rgba(0,0,0,0.22),inset_0_1px_0_rgba(255,255,255,0.9)] transition-transform duration-300 hover:-translate-y-0.5"
          style={{ background: "linear-gradient(180deg, #f4f4f4 0%, #cfcfcf 100%)" }}
        >
          Send us a message <span aria-hidden>→</span>
        </a>
      </div>
    </section>
  );
}
