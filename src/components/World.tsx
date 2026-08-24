import Reveal from "./Reveal";

const HEADLINES = [
  { region: "Europe", headline: "Energy ministers finalize cross-border grid agreement.", time: "2H AGO" },
  { region: "Asia", headline: "Semiconductor alliance expands manufacturing capacity.", time: "3H AGO" },
  { region: "Americas", headline: "Central banks signal coordinated policy shift.", time: "5H AGO" },
  { region: "Africa", headline: "Continental trade corridor reaches new milestone.", time: "6H AGO" },
  { region: "Middle East", headline: "Regional talks reopen on shared water resources.", time: "8H AGO" },
];

const NODES = [
  { cx: 100, cy: 70, r: 3 },
  { cx: 220, cy: 60, r: 2.5 },
  { cx: 150, cy: 150, r: 3.5 },
  { cx: 260, cy: 160, r: 2.5 },
  { cx: 60, cy: 180, r: 2.5 },
  { cx: 200, cy: 220, r: 3 },
];

export default function World() {
  return (
    <section id="world" className="relative z-[1] bg-[var(--color-dark)] text-white px-5 sm:px-8 md:px-10 py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <Reveal>
          <p className="text-xs sm:text-sm uppercase tracking-[0.25em] text-white/50 mb-6">
            World / Global Desk
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-14 items-center mb-16 md:mb-24">
          <Reveal variant="left">
            <h2
              className="font-heading uppercase leading-[0.98]"
              style={{ fontSize: "clamp(34px,6.5vw,80px)" }}
            >
              Every border
              <br />
              is connected
              <br />
              to another story.
            </h2>
          </Reveal>

          <Reveal variant="scale" delay={150} className="flex justify-center lg:justify-end">
            <div className="relative w-[240px] h-[240px] sm:w-[300px] sm:h-[300px]">
              <svg viewBox="0 0 300 300" className="w-full h-full" role="img" aria-label="Abstract global network visualization">
                <g style={{ transformOrigin: "150px 150px", animation: "rotateGlobe 40s linear infinite" }}>
                  <circle cx="150" cy="150" r="120" stroke="rgba(255,255,255,0.18)" strokeWidth="1" fill="none" />
                  <ellipse cx="150" cy="150" rx="120" ry="45" stroke="rgba(255,255,255,0.18)" strokeWidth="1" fill="none" />
                  <ellipse cx="150" cy="150" rx="120" ry="85" stroke="rgba(255,255,255,0.14)" strokeWidth="1" fill="none" />
                  <ellipse cx="150" cy="150" rx="45" ry="120" stroke="rgba(255,255,255,0.14)" strokeWidth="1" fill="none" />
                  <ellipse cx="150" cy="150" rx="85" ry="120" stroke="rgba(255,255,255,0.1)" strokeWidth="1" fill="none" />
                  <line x1="30" y1="150" x2="270" y2="150" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
                  <line x1="150" y1="30" x2="150" y2="270" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
                  {NODES.map((n, i) => (
                    <circle key={i} cx={n.cx + 20} cy={n.cy + 20} r={n.r} fill="#D8FF3E" />
                  ))}
                </g>
                <circle cx="150" cy="150" r="120" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" fill="none" />
              </svg>
            </div>
          </Reveal>
        </div>

        <div className="border-t border-white/15">
          {HEADLINES.map((item, i) => (
            <Reveal key={item.region} delay={i * 80}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-6 border-b border-white/15">
                <span className="text-xs uppercase tracking-[0.25em] text-[#D8FF3E] w-full sm:w-40 shrink-0">
                  {item.region}
                </span>
                <span className="flex-1 text-lg sm:text-xl font-heading">{item.headline}</span>
                <span className="text-xs uppercase tracking-widest text-white/40">{item.time}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
