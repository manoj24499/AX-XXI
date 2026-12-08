"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const TEXT =
  "For anyone with a mission to run. AX-XXI builds the system. You own it.";

/** Typewriter: letters switch on one by one (no fade), scrubbed to scroll position. */
export default function RevealHeadline() {
  const root = useRef<HTMLElement>(null);
  const words = TEXT.split(" ");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const chars = gsap.utils.toArray<HTMLElement>(".rc");
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top 20%",
            end: "bottom bottom",
            scrub: true,
          },
        });
        // each letter snaps to full opacity in turn; extra tail = hold at the end
        tl.to(chars, { opacity: 1, duration: 0.001, ease: "none", stagger: 1 }, 0).to(
          {},
          { duration: 3 },
          chars.length,
        );
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".rc", { opacity: 1 });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="solution" data-theme="light" className="relative -mt-[22svh] h-[440svh] bg-paper">
      <div className="sticky top-0 flex h-svh items-center pb-8 pt-28 md:pt-32">
        <h2 className="display mx-auto -translate-y-[10svh] max-w-6xl px-6 text-[clamp(2.6rem,8vw,7.5rem)] font-extrabold text-ink md:px-10">
          <span className="sr-only">{TEXT}</span>
          <span aria-hidden>
            {words.map((w, i) => (
              <span key={i} className="inline-block whitespace-nowrap pr-[0.22em]">
                {w.split("").map((c, j) => (
                  <span key={j} className="rc" style={{ opacity: 0.3 }}>
                    {c}
                  </span>
                ))}
              </span>
            ))}
          </span>
        </h2>
      </div>
    </section>
  );
}
