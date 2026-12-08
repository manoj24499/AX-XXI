const cols = [
  { h: "Company", items: ["About", "Contact", "Careers"] },
  { h: "Technology", items: ["Solution", "Satellites", "Ground infrastructure"] },
  { h: "Connect", items: ["LinkedIn"] },
];

export default function Footer() {
  return (
    <footer data-theme="dark" className="overflow-hidden bg-void px-6 pt-16 text-white md:px-10 md:pt-20">
      <div className="mx-auto w-full max-w-[90vw]">
        <div className="grid gap-14 md:grid-cols-[2fr_3fr] md:gap-16">
          <div>
            <p className="label mb-6 flex items-center gap-2 text-white/70">
              <span className="h-2 w-2 rounded-full bg-signal" aria-hidden />
              Start a conversation
            </p>
            <p className="max-w-md text-[clamp(1.5rem,2.2vw,2.1rem)] font-semibold leading-tight tracking-tight">
              Ready to own your orbital infrastructure?
            </p>
            <a
              href="#contact"
              className="label mt-8 inline-flex items-center gap-3 rounded-md bg-white px-5 py-3 text-ink transition-transform duration-300 hover:-translate-y-0.5"
            >
              Send us a message <span aria-hidden>→</span>
            </a>
          </div>

          <div className="grid gap-10 sm:grid-cols-3">
            {cols.map((c) => (
              <div key={c.h}>
                <h3 className="label mb-5 text-white/50">{c.h}</h3>
                <ul className="space-y-3 text-[0.95rem]">
                  {c.items.map((i) => (
                    <li key={i}>
                      <a href="#top" className="nav-link">
                        {i}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="label mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 py-6 text-white/55 md:mt-24">
          <span>© AX-XXI 2026. All rights reserved.</span>
          <span className="flex gap-6">
            <a href="#top" className="transition-colors hover:text-white">
              Privacy policy
            </a>
            <a href="#top" className="transition-colors hover:text-white">
              Terms of use
            </a>
          </span>
        </div>
      </div>

      {/* oversized wordmark, cropped by the bottom edge */}
      <p
        aria-hidden
        className="display -mb-[0.16em] select-none text-center text-[clamp(6rem,26vw,28rem)] font-extrabold leading-[0.8] text-white/[0.2]"
      >
        AX-XXI
      </p>
    </footer>
  );
}
