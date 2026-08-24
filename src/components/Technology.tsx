import Reveal from "./Reveal";
import { IMAGES } from "../data/media";

const TOPICS = ["AI", "Robotics", "Space", "Cybersecurity", "Digital Economy"];

export default function Technology() {
  return (
    <section id="technology" className="relative z-[1] bg-[var(--color-bg)] px-5 sm:px-8 md:px-10 py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-grid-drift opacity-40 pointer-events-none" aria-hidden="true" />

      <div className="relative max-w-[1400px] mx-auto">
        <Reveal>
          <p className="text-xs sm:text-sm uppercase tracking-[0.25em] text-black/50 mb-6">Technology</p>
        </Reveal>

        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-12 md:gap-16 items-center mb-16 md:mb-20">
          <Reveal variant="left">
            <h2
              className="font-heading uppercase leading-[0.98]"
              style={{ fontSize: "clamp(34px,6.5vw,80px)" }}
            >
              The machines
              <br />
              are getting
              <br />
              smarter.
            </h2>
            <p className="mt-8 max-w-[46ch] text-black/60" style={{ lineHeight: 1.6 }}>
              From foundation models to autonomous systems, the pace of technological change is
              rewriting the rules of industry, labor and creativity — often faster than
              regulation can follow.
            </p>
            <a href="#" className="inline-flex items-center gap-2 mt-8 uppercase text-sm tracking-widest underline-link w-fit">
              Read the technology briefing <span aria-hidden="true">→</span>
            </a>
          </Reveal>

          <Reveal variant="right" delay={120} className="hover-zoom">
            <img
              src={IMAGES.techMain}
              alt="A robotic hand reaching toward light, representing artificial intelligence"
              className="w-full h-[280px] sm:h-[420px] object-cover"
              loading="lazy"
            />
          </Reveal>
        </div>

        <div className="grid sm:grid-cols-3 lg:grid-cols-5 border-t border-l border-black/15">
          {TOPICS.map((topic, i) => (
            <Reveal key={topic} delay={i * 80} className="border-r border-b border-black/15 p-6 h-[140px] flex items-end">
              <span className="font-heading uppercase text-lg sm:text-xl">{topic}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
