"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Deliver from "./Deliver";
import Globe from "./Globe";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const pillars = [
  {
    n: "01",
    title: "Control",
    body: "You hold the keys. The constellation is built to your specification and governed by you for its entire operational life.",
  },
  {
    n: "02",
    title: "Speed",
    body: "Our team has delivered constellations at scale before. From contract to orbit is the shortest path to a sovereign capability.",
  },
  {
    n: "03",
    title: "Scale",
    body: "Serve a single territory or a global network. Start where you need to, and let the system grow with your program.",
  },
  {
    n: "04",
    title: "Reliability",
    body: "Every layer is designed and integrated by one team. Nothing fails between the gaps, because there is only one vendor.",
  },
];

export default function Segments() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Pillars: staggered rise.
        gsap.from(".pillar", {
          y: 70,
          opacity: 0,
          stagger: 0.12,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: ".pillars", start: "top 80%" },
        });
        gsap.from(".why-head", {
          y: 40,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: ".why-head", start: "top 85%" },
        });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      <section id="orbit" data-theme="light" className="orbit-section relative -mt-[20svh] h-svh bg-paper">
        <div className="relative h-full overflow-hidden">
          <Globe />
          <div className="pointer-events-none relative z-10 flex h-full items-end px-6 pb-[18svh] md:items-center md:px-10 md:pb-0">
            <h2 className="orbit-copy max-w-[22rem] text-[clamp(1.9rem,3.3vw,3.2rem)] font-bold leading-[1.08] tracking-tight text-ink md:max-w-[26rem]">
              A whole constellation you own outright. No dependencies. No conditions.
            </h2>
          </div>
        </div>
      </section>

      <Deliver />

      <section id="why" data-theme="light" className="bg-paper px-6 py-24 md:px-10 md:py-28">
        <div className="mx-auto grid w-full max-w-[90vw] gap-10 md:grid-cols-[2fr_3fr] md:gap-16">
          <div className="why-head md:sticky md:top-28 md:self-start">
            <p className="label mb-6 flex items-center gap-2 text-ink">
              <span className="h-2 w-2 rounded-full bg-[#4a7be0]" aria-hidden />
              What you get
            </p>
            <h2 className="max-w-xl text-[clamp(2rem,3.4vw,3.4rem)] font-bold leading-[1.05] tracking-tight text-ink">
              What changes when you own the infrastructure.
            </h2>
          </div>
          <div className="pillars grid gap-4 sm:grid-cols-2">
            {pillars.map((p) => (
              <article
                key={p.n}
                className="pillar flex min-h-[22rem] flex-col justify-between rounded-lg bg-[#ececec] p-7 transition-colors duration-300 hover:bg-[#e4e4e6] md:min-h-[min(48svh,26rem)]"
              >
                <div>
                  <span className="label text-[0.65rem] text-ink/70">{p.n}</span>
                  <h3 className="mt-6 text-[clamp(1.6rem,2.2vw,2.2rem)] font-semibold tracking-tight text-ink">
                    {p.title}
                  </h3>
                </div>
                <p className="max-w-sm text-[clamp(0.95rem,1.15vw,1.12rem)] leading-snug text-ink">
                  {p.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
