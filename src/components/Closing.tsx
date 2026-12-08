"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const stats = [
  { v: 3, suffix: "", l: "Orbital planes delivered" },
  { v: 24, suffix: "/7", l: "Mission operations" },
  { v: 100, suffix: "%", l: "Customer owned" },
];

export default function Closing() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".close-head", {
          y: 50,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".close-head", start: "top 85%" },
        });
        gsap.from(".stat-card", {
          y: 70,
          opacity: 0,
          stagger: 0.12,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: ".stat-card", start: "top 88%" },
        });

        gsap.utils.toArray<HTMLElement>(".stat-num").forEach((el) => {
          const target = Number(el.dataset.v);
          const obj = { n: 0 };
          gsap.to(obj, {
            n: target,
            duration: 1.6,
            ease: "power2.out",
            onUpdate: () => {
              el.textContent = String(Math.round(obj.n));
            },
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          });
        });

        // Contact card opens up like a window.
        gsap.fromTo(
          ".contact-card",
          { clipPath: "inset(12% 8% 12% 8% round 12px)", opacity: 0.6 },
          {
            clipPath: "inset(0% 0% 0% 0% round 6px)",
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".contact-card",
              start: "top 95%",
              end: "top 35%",
              scrub: true,
            },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      <section data-theme="light" className="bg-paper px-6 py-24 md:px-10 md:py-28">
        <div className="mx-auto w-full max-w-[90vw]">
          <div className="close-head grid gap-8 md:grid-cols-[2fr_3fr] md:gap-16">
            <p className="label flex items-center gap-2 text-ink">
              <span className="h-2 w-2 rounded-full bg-[#4a7be0]" aria-hidden />
              Track record
            </p>
            <h2 className="max-w-3xl text-[clamp(2rem,4vw,4rem)] font-bold leading-[1.04] tracking-tight text-ink">
              We&rsquo;ve taken constellations from design to orbit.
            </h2>
          </div>
          <dl className="mt-14 grid gap-4 md:mt-20 md:grid-cols-3">
            {stats.map((s, i) => (
              <div
                key={s.l}
                className="stat-card flex min-h-[18rem] flex-col justify-between rounded-lg bg-[#ececec] p-7 transition-colors duration-300 hover:bg-[#e4e4e6] md:min-h-[min(44svh,24rem)]"
              >
                <dt className="label flex items-center justify-between text-[0.65rem] text-ink/70">
                  <span>0{i + 1}</span>
                  <span>{s.l}</span>
                </dt>
                <dd className="text-[clamp(4.5rem,9vw,9rem)] font-bold leading-none tracking-tighter text-ink">
                  <span className="stat-num" data-v={s.v}>
                    {s.v}
                  </span>
                  <span className="text-ink/35">{s.suffix}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="contact" data-theme="light" className="px-6 pb-10 md:px-10">
        <div className="contact-card mx-auto grid max-w-7xl overflow-hidden bg-void text-white md:grid-cols-2">
          <div
            aria-hidden
            className="min-h-64"
            style={{
              background:
                "radial-gradient(70% 90% at 30% 60%, rgba(106,164,255,0.45), transparent 70%), repeating-linear-gradient(90deg, rgba(255,255,255,0.08) 0 1px, transparent 1px 28px), repeating-linear-gradient(0deg, rgba(255,255,255,0.08) 0 1px, transparent 1px 28px)",
            }}
          />
          <div className="flex flex-col justify-between gap-10 p-8 md:p-12">
            <div>
              <h2 className="display text-[clamp(2.2rem,4.5vw,4rem)] font-extrabold">
                Own your own satellite constellation.
              </h2>
              <p className="mt-5 max-w-md text-white/75">
                We work with governments, national operators and commercial teams
                ready to own their space infrastructure.
              </p>
            </div>
            <a
              href="mailto:hello@ax-xxi.example"
              className="label inline-flex w-fit items-center gap-3 rounded-sm bg-white px-6 py-4 text-black transition-opacity hover:opacity-80"
            >
              Send us a message <span aria-hidden>→</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
