import Reveal from "./Reveal";

const FEATURED = {
  category: "Technology",
  headline: "Cities are becoming the next great technology platforms.",
  time: "6H AGO",
};

const SECONDARY = [
  {
    category: "Energy",
    headline: "Inside the race to build cleaner energy systems.",
    time: "4H AGO",
  },
  {
    category: "Economy",
    headline: "Why artificial intelligence is changing the global economy.",
    time: "3H AGO",
  },
  {
    category: "Climate",
    headline: "New satellite data reveals a rapidly changing planet.",
    time: "1H AGO",
  },
];

export default function TopStories() {
  return (
    <section id="stories" className="relative z-[1] bg-[var(--color-bg)] px-5 sm:px-8 md:px-10 pb-24 md:pb-32">
      <div className="max-w-[1400px] mx-auto">
        <Reveal>
          <h2 className="font-heading uppercase text-sm sm:text-base tracking-[0.25em] mb-10 md:mb-14 border-b border-black/15 pb-6">
            Top Stories
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-10 md:gap-14">
          <Reveal variant="left" className="md:pr-10 border-b md:border-b-0 md:border-r border-black/15 pb-10 md:pb-0">
            <span className="text-xs uppercase tracking-widest text-black/50">{FEATURED.category}</span>
            <h3
              className="font-heading leading-[1.06] my-6"
              style={{ fontSize: "clamp(28px,5vw,52px)" }}
            >
              {FEATURED.headline}
            </h3>
            <div className="flex items-center justify-between text-xs uppercase tracking-widest text-black/40">
              <span>{FEATURED.time}</span>
              <span aria-hidden="true" className="text-lg">→</span>
            </div>
          </Reveal>

          <div className="flex flex-col divide-y divide-black/15">
            {SECONDARY.map((story, i) => (
              <Reveal key={story.headline} variant="right" delay={i * 100} className="py-7 first:pt-0 last:pb-0">
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <span className="text-xs uppercase tracking-widest text-black/50">{story.category}</span>
                    <h4
                      className="font-heading leading-snug mt-3"
                      style={{ fontSize: "clamp(18px,2.4vw,26px)" }}
                    >
                      {story.headline}
                    </h4>
                    <span className="block mt-3 text-xs uppercase tracking-widest text-black/40">{story.time}</span>
                  </div>
                  <span aria-hidden="true" className="text-lg shrink-0 mt-1">→</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
