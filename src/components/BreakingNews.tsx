import Reveal from "./Reveal";
import { IMAGES } from "../data/media";

export default function BreakingNews() {
  return (
    <section id="breaking" className="relative z-[1] bg-[var(--color-bg)] px-5 sm:px-8 md:px-10 py-24 md:py-32">
      <div className="max-w-[1400px] mx-auto">
        <Reveal>
          <p className="text-xs sm:text-sm uppercase tracking-[0.25em] text-black/50 mb-6">
            Breaking News / 01
          </p>
        </Reveal>

        <Reveal delay={80}>
          <h2
            className="font-heading uppercase leading-[0.98] mb-16 md:mb-24"
            style={{ fontSize: "clamp(34px,7vw,88px)" }}
          >
            The world is moving.
            <br />
            The story is still developing.
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-8 md:gap-14 items-stretch">
          <Reveal variant="left" className="hover-zoom order-2 md:order-1">
            <img
              src={IMAGES.breaking}
              alt="Global leaders convening at an international summit"
              className="w-full h-[280px] sm:h-[380px] md:h-full object-cover"
              loading="lazy"
            />
          </Reveal>

          <Reveal variant="right" delay={120} className="order-1 md:order-2 flex flex-col justify-center">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-black/60 mb-5">
              <span className="live-dot" aria-hidden="true" />
              <span>Live</span>
              <span className="text-black/30">/</span>
              <span>World</span>
            </div>

            <h3
              className="font-heading leading-[1.05] mb-6"
              style={{ fontSize: "clamp(26px,4vw,44px)" }}
            >
              Global leaders meet as a new era of energy, technology and geopolitics begins.
            </h3>

            <p className="text-black/60 mb-8 max-w-[46ch]" style={{ lineHeight: 1.6 }}>
              A rare alignment of climate, capital and computing power is reshaping the balance of
              power between nations. NEXUS correspondents are tracking the talks from every
              continent as the agreements take shape overnight.
            </p>

            <div className="flex items-center gap-4 text-xs uppercase tracking-widest text-black/40 mb-8">
              <span>08:42 UTC</span>
              <span>/</span>
              <span>World Desk</span>
            </div>

            <a href="#world" className="inline-flex items-center gap-2 uppercase text-sm tracking-widest underline-link w-fit">
              Read full story <span aria-hidden="true">→</span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
