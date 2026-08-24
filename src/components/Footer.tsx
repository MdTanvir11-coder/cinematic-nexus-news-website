const NAV = ["World", "Technology", "Climate", "Culture", "Investigations", "About"];
const SOCIAL = ["Instagram", "X", "YouTube", "LinkedIn"];

export default function Footer() {
  return (
    <footer className="relative z-[1] bg-[var(--color-dark)] text-white px-5 sm:px-8 md:px-10 pt-20 pb-14 md:pt-28 md:pb-16">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid md:grid-cols-[1.2fr_1fr_1fr] gap-12 md:gap-10 pb-16 border-b border-white/15">
          <div>
            <span className="font-heading uppercase text-2xl sm:text-3xl">Nexus News</span>
            <p className="mt-5 max-w-[36ch] text-white/60" style={{ lineHeight: 1.6 }}>
              Independent reporting for a changing world.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <p className="text-xs uppercase tracking-widest text-white/40 mb-5">Sections</p>
            <ul className="flex flex-col gap-3">
              {NAV.map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="uppercase text-sm tracking-widest hover:opacity-60 transition-opacity">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-xs uppercase tracking-widest text-white/40 mb-5">Follow</p>
            <ul className="flex flex-col gap-3">
              {SOCIAL.map((item) => (
                <li key={item}>
                  <a href="#" className="uppercase text-sm tracking-widest hover:opacity-60 transition-opacity">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-8 text-xs uppercase tracking-widest text-white/40">
          <span>© 2026 Nexus News</span>
          <span>Global News Network</span>
        </div>
      </div>
    </footer>
  );
}
