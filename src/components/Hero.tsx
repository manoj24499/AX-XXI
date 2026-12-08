"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import LocalTime from "./LocalTime";
import SatelliteStage from "./SatelliteStage";
import { scrollState } from "@/lib/scrollState";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Pinned hero. As you scroll, the full-bleed space scene shrinks into a
 * rounded frame on the paper background, the corner labels drift apart and
 * the satellite eases back.
 */
export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.6,
              onUpdate: (self) => {
                scrollState.hero = self.progress;
                // header text flips once the stage has faded toward paper
                const stage = root.current?.querySelector<HTMLElement>(".hero-stage");
                const theme = self.progress > 0.5 ? "light" : "dark";
                if (stage && stage.dataset.theme !== theme) stage.dataset.theme = theme;
              },
            },
          })
          .to(".hero-stage", { backgroundColor: "#f6f6f6", ease: "none" }, 0)
          // footage shrinks into a rounded frame, offset right to make room for copy
          .to(
            ".hero-frame",
            {
              clipPath: "inset(18% 22% 26% 30% round 8px)",
              ease: "power2.inOut",
            },
            0,
          )
          // ...and drifts upward as it shrinks
          .to(".hero-sat", { scale: 0.75, yPercent: -9, ease: "none" }, 0)
          .to(".hero-meta", { opacity: 0, ease: "none", duration: 0.5 }, 0)
          // copy slides in beside the frame
          .fromTo(
            ".hero-copy",
            { opacity: 0, x: -48 },
            { opacity: 1, x: 0, ease: "power2.out", duration: 0.45 },
            0.45,
          );
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="top" className="relative h-[420svh]">
      <div data-theme="dark" className="hero-stage sticky top-0 h-svh overflow-hidden bg-void text-white">
        <div
          className="hero-frame absolute inset-0 bg-void"
          style={{ clipPath: "inset(0% 0% 0% 0% round 0px)" }}
        >
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(60% 50% at 50% 55%, rgba(106,164,255,0.18), transparent 70%), radial-gradient(1px 1px at 20% 30%, #fff 50%, transparent 51%), radial-gradient(1px 1px at 75% 20%, #fff 50%, transparent 51%), radial-gradient(1.5px 1.5px at 60% 70%, #fff 50%, transparent 51%), radial-gradient(1px 1px at 35% 80%, #fff 50%, transparent 51%), radial-gradient(1px 1px at 88% 62%, #fff 50%, transparent 51%)",
            }}
          />
          <div className="hero-sat absolute inset-0">
            <SatelliteStage />
          </div>
        </div>

        <div
          className="absolute inset-x-0 top-0 flex justify-between px-6 md:px-10"
          style={{ paddingTop: "calc(var(--brand-h, 9rem) + 1rem)" }}
        >
          <span className="hero-left label text-white/70">Designed by us</span>
          <span className="hero-right label text-white/70">Owned by you</span>
        </div>

        <p className="hero-copy absolute left-6 top-[46%] max-w-[15rem] text-lg font-medium leading-snug text-ink opacity-0 md:left-10 md:text-xl">
          A constellation of your own, built end to end.
        </p>

        <div className="hero-meta absolute inset-x-0 bottom-0 mx-auto flex max-w-7xl items-end justify-between px-6 pb-8 md:px-10">
          <LocalTime />
          <div className="label max-w-[11rem] text-right leading-relaxed text-white/80">
            Designed on Earth, built for orbit · 2026
          </div>
        </div>
      </div>
    </section>
  );
}
