"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const LINE = "Designed by AX-XXI. Owned by you. ";

/** Huge faint line of text that slides right to left as the section scrolls through the screen. */
export default function ScrollMarquee() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".marquee-row",
          { xPercent: 1 },
          {
            xPercent: -8,
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 2,
            },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      data-theme="light"
      aria-label="Designed by AX-XXI. Owned by you."
      className="overflow-hidden bg-paper pb-12 pt-4 md:pb-20 md:pt-6"
    >
      <div
        aria-hidden
        className="marquee-row display flex w-max whitespace-nowrap text-[clamp(7rem,22vw,20rem)] font-extrabold leading-[0.9] text-[#e9e9e9] will-change-transform"
      >
        <span>{LINE}</span>
        <span>{LINE}</span>
        <span>{LINE}</span>
      </div>
    </section>
  );
}
