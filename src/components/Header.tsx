"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const links = [
  { href: "#solution", label: "Solution" },
  { href: "#why", label: "Why AX-XXI" },
  { href: "#orbit", label: "Network" },
];

const WORD = "AX-XXI".split("");

/**
 * Fixed header with a time-based intro (plays on load, no scrolling needed):
 *  1. a dim veil fades away
 *  2. the huge wordmark rises in letter by letter
 *  3. after a short hold it shrinks into the corner logo, the hero labels fade
 *     out and the nav fades in. Scroll is locked until it lands.
 * The tick strip along the top is a page scroll-progress bar.
 */
export default function Header() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const brand = el.querySelector<HTMLElement>(".brand")!;
      const fill = el.querySelector<HTMLElement>(".progress-fill")!;
      const html = document.documentElement;

      // Pick white or dark header text from the section sitting behind the header.
      // Sections declare their background with data-theme="dark" | "light".
      const updateTone = () => {
        // Once the hero frame is half shrunk, the bar turns solid white (dark text).
        const heroEl = document.getElementById("top");
        const r = heroEl?.getBoundingClientRect();
        const solid =
          !!r && heroEl!.offsetHeight > window.innerHeight &&
          -r.top / (heroEl!.offsetHeight - window.innerHeight) > 0.5;
        if (el.dataset.solid !== String(solid)) el.dataset.solid = String(solid);
        if (solid) {
          if (el.dataset.tone !== "light") el.dataset.tone = "light";
          return;
        }
        const hit = document
          .elementsFromPoint(window.innerWidth / 2, 48)
          .find((n) => !el.contains(n) && n.closest("[data-theme]"));
        const theme = hit?.closest("[data-theme]")?.getAttribute("data-theme");
        if (theme === "light" || theme === "dark") {
          const tone = theme === "light" ? "light" : "dark";
          if (el.dataset.tone !== tone) el.dataset.tone = tone;
        }
      };

      // Scroll progress for the tick strip + tone check (always on).
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          fill.style.clipPath = `inset(0 ${100 - self.progress * 100}% 0 0)`;
          updateTone();
        },
      });
      ScrollTrigger.addEventListener("refresh", updateTone);
      updateTone();

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(".intro-veil", { display: "none" });
        return;
      }

      const pad = () => (window.innerWidth >= 768 ? 40 : 24);
      const startScale = () =>
        Math.max(1, (window.innerWidth - pad() * 2) / brand.offsetWidth);
      const publishHeight = () =>
        html.style.setProperty(
          "--brand-h",
          `${brand.offsetHeight * startScale() + 20}px`,
        );

      // Hide everything before first paint so there is no flash of the small logo.
      history.scrollRestoration = "manual";
      window.scrollTo(0, 0);
      html.style.overflow = "hidden";
      gsap.set(".lt", { yPercent: 115, opacity: 0.25 });
      gsap.set(".hdr-nav", { opacity: 0 });
      gsap.set(".intro-veil", { opacity: 0.9 });

      let cancelled = false;
      let tl: gsap.core.Timeline | undefined;
      const onResize = () => publishHeight();
      window.addEventListener("resize", onResize);

      const play = () => {
        if (cancelled) return;
        gsap.set(brand, { scale: startScale(), transformOrigin: "0% 0%" });
        publishHeight();

        tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          onComplete: () => {
            html.style.overflow = "";
            ScrollTrigger.refresh();
          },
        });
        tl.to(".intro-veil", { opacity: 0, duration: 1.4, ease: "power1.out" }, 0)
          .to(
            ".lt",
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.9,
              ease: "power4.out",
              stagger: 0.09,
            },
            0.15,
          )
          // hold, then shrink to the corner
          .to(brand, { scale: 1, duration: 1.2, ease: "power3.inOut" }, 2.1)
          .to(".hero-left, .hero-right", { opacity: 0, duration: 0.5, ease: "none" }, 2.1)
          .to(".hdr-nav", { opacity: 1, duration: 0.6, ease: "none" }, 3.0);
      };

      // Wait for the display font so the wordmark width is measured correctly.
      const fonts = document.fonts?.ready ?? Promise.resolve();
      Promise.race([fonts, new Promise((r) => setTimeout(r, 1500))]).then(play);

      return () => {
        cancelled = true;
        tl?.kill();
        html.style.overflow = "";
        window.removeEventListener("resize", onResize);
      };
    },
    { scope: root },
  );

  return (
    <header ref={root} data-tone="dark" className="hdr fixed inset-x-0 top-0 z-50">
      <div
        className="intro-veil pointer-events-none fixed inset-0 bg-[#2b2f36]"
        aria-hidden
      />

      {/* tick strip = scroll progress bar */}
      <div className="relative h-[14px] px-6 pt-1 md:px-10" aria-hidden>
        <div className="relative h-full w-full">
          <div className="ticks absolute inset-0 opacity-[0.16]" />
          <div
            className="progress-fill ticks absolute inset-0"
            style={{ clipPath: "inset(0 100% 0 0)" }}
          />
        </div>
      </div>

      <div className="relative flex items-start justify-between px-6 pb-4 pt-3 md:px-10">
        <a
          href="#top"
          className="brand display inline-flex text-3xl font-extrabold leading-[0.9] tracking-tight"
          aria-label="AX-XXI home"
        >
          {WORD.map((c, i) => (
            <span key={i} className="inline-block overflow-hidden pb-[0.06em]" aria-hidden>
              <span className="lt inline-block">{c}</span>
            </span>
          ))}
        </a>
        <nav className="hdr-nav flex items-center gap-6 md:gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="nav-link label hidden md:inline"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="nav-btn label rounded-sm px-5 py-3"
          >
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
