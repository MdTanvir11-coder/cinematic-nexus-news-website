import Reveal from "./Reveal";
import { IMAGES } from "../data/media";

const TOPICS = [
  { label: "Film", img: IMAGES.film },
  { label: "Music", img: IMAGES.music },
  { label: "Design", img: IMAGES.design },
  { label: "Art", img: IMAGES.art },
  { label: "Fashion", img: IMAGES.fashion },
  { label: "Architecture", img: IMAGES.architecture },
];

export default function Culture() {
  return (
    <section id="culture" className="relative z-[1] bg-[var(--color-bg)] px-5 sm:px-8 md:px-10 py-24 md:py-32">
      <div className="max-w-[1400px] mx-auto">
        <Reveal>
          <p className="text-xs sm:text-sm uppercase tracking-[0.25em] text-black/50 mb-6">Culture</p>
        </Reveal>

        <Reveal delay={80}>
          <h2
            className="font-heading uppercase leading-[0.98] mb-16 md:mb-20"
            style={{ fontSize: "clamp(34px,7vw,88px)" }}
          >
            The ideas
            <br />
            that shape
            <br />
            how we live.
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {TOPICS.map((topic, i) => (
            <Reveal key={topic.label} variant="scale" delay={(i % 3) * 100} className="hover-zoom relative group">
              <div className="relative h-[320px] sm:h-[380px] overflow-hidden">
                <img
                  src={topic.img}
                  alt={`Editorial coverage of ${topic.label.toLowerCase()}`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/25 group-hover:bg-black/35 transition-colors duration-500" />
                <span className="absolute bottom-5 left-5 text-white font-heading uppercase text-xl sm:text-2xl">
                  {topic.label}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
