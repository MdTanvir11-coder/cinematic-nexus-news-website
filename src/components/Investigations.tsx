import Reveal from "./Reveal";
import { IMAGES } from "../data/media";

const INVESTIGATIONS = [
  {
    number: "01",
    title: "The cost of convenience",
    description: "How on-demand economies quietly shift risk onto the people who power them.",
    img: IMAGES.containers,
  },
  {
    number: "02",
    title: "Who owns the future?",
    description: "A small group of companies is shaping the infrastructure of tomorrow's economy.",
    img: IMAGES.corporate,
  },
  {
    number: "03",
    title: "The data we never see",
    description: "Inside the systems that collect, trade and profit from your everyday life.",
    img: IMAGES.dataCenter,
  },
];

export default function Investigations() {
  return (
    <section id="investigations" className="relative z-[1] bg-black text-white px-5 sm:px-8 md:px-10 py-24 md:py-32">
      <div className="max-w-[1400px] mx-auto">
        <Reveal>
          <p className="text-xs sm:text-sm uppercase tracking-[0.25em] text-white/50 mb-6">Investigations</p>
        </Reveal>

        <Reveal delay={80}>
          <h2
            className="font-heading uppercase leading-[0.98] mb-16 md:mb-24"
            style={{ fontSize: "clamp(34px,7vw,88px)" }}
          >
            We don't just
            <br />
            report the story.
            <br />
            We follow it.
          </h2>
        </Reveal>

        <div className="flex flex-col divide-y divide-white/15 border-t border-white/15">
          {INVESTIGATIONS.map((item, i) => (
            <Reveal key={item.number} delay={i * 100}>
              <div className="grid md:grid-cols-[80px_1fr_260px] gap-6 md:gap-10 items-center py-10 md:py-14 group">
                <span className="font-heading text-white/40 text-2xl">{item.number}</span>
                <div>
                  <h3
                    className="font-heading uppercase leading-tight mb-4"
                    style={{ fontSize: "clamp(24px,3.5vw,40px)" }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-white/60 max-w-[52ch] mb-5" style={{ lineHeight: 1.6 }}>
                    {item.description}
                  </p>
                  <a href="#" className="inline-flex items-center gap-2 uppercase text-sm tracking-widest underline-link w-fit">
                    Read investigation <span aria-hidden="true">→</span>
                  </a>
                </div>
                <div className="hover-zoom h-[160px] md:h-[180px] overflow-hidden order-first md:order-last">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
