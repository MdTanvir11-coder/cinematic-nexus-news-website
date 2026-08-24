import Reveal from "./Reveal";
import Counter from "./Counter";
import { IMAGES } from "../data/media";

const STATS = [
  { value: 1.5, decimals: 1, prefix: "+", suffix: "°C", label: "Global Temperature Target" },
  { value: 2050, decimals: 0, prefix: "", suffix: "", label: "Net Zero Deadline" },
  { value: 78, decimals: 0, prefix: "", suffix: "%", label: "Renewable Energy Growth" },
];

export default function Climate() {
  return (
    <section id="climate" className="relative z-[1] min-h-[90vh] flex items-center px-5 sm:px-8 md:px-10 py-24 md:py-32 overflow-hidden text-white">
      <img
        src={IMAGES.climateBg}
        alt="Dramatic storm clouds gathering over the ocean"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ animation: "softDrift 22s ease-in-out infinite" }}
        loading="lazy"
      />
      <div className="absolute inset-0 bg-black/55" aria-hidden="true" />

      <div className="relative max-w-[1400px] mx-auto w-full">
        <Reveal>
          <p className="text-xs sm:text-sm uppercase tracking-[0.25em] text-white/70 mb-6">Climate</p>
        </Reveal>

        <Reveal delay={80}>
          <h2
            className="font-heading uppercase leading-[0.98] mb-14 md:mb-20"
            style={{ fontSize: "clamp(34px,7vw,88px)" }}
          >
            The planet
            <br />
            is changing.
            <br />
            So must we.
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-3 gap-8 sm:gap-6 border-t border-white/25 pt-10">
          {STATS.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 120}>
              <div className="font-heading" style={{ fontSize: "clamp(36px,5vw,56px)" }}>
                <Counter to={stat.value} prefix={stat.prefix} suffix={stat.suffix} decimals={stat.decimals} />
              </div>
              <p className="mt-3 text-xs sm:text-sm uppercase tracking-widest text-white/70">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
