const ITEMS = [
  "BREAKING",
  "GLOBAL MARKETS MOVE HIGHER",
  "NEW CLIMATE REPORT RELEASED",
  "AI INDUSTRY ENTERS NEW PHASE",
  "WORLD LEADERS CONVENE FOR ENERGY SUMMIT",
  "INVESTIGATION: THE DATA WE NEVER SEE",
];

export default function Ticker() {
  const content = ITEMS.join("   •   ");
  const mobileContent = ITEMS.slice(0, 3).join("   •   ");

  return (
    <>
      <div
        className="hidden md:flex fixed bottom-0 left-0 w-full z-[8] items-center h-9 bg-black/85 backdrop-blur-sm overflow-hidden border-t border-white/10"
        aria-hidden="true"
      >
        <div className="ticker-track text-white text-[11px] uppercase tracking-[0.2em]">
          <span className="px-4">{content}&nbsp;&nbsp;&nbsp;•&nbsp;&nbsp;&nbsp;</span>
          <span className="px-4">{content}&nbsp;&nbsp;&nbsp;•&nbsp;&nbsp;&nbsp;</span>
        </div>
      </div>

      <div
        className="md:hidden fixed bottom-0 left-0 w-full z-[8] flex items-center h-6 bg-black/85 overflow-hidden border-t border-white/10"
        aria-hidden="true"
      >
        <div className="ticker-track text-white text-[9px] uppercase tracking-[0.15em]">
          <span className="px-3">{mobileContent}&nbsp;&nbsp;•&nbsp;&nbsp;</span>
          <span className="px-3">{mobileContent}&nbsp;&nbsp;•&nbsp;&nbsp;</span>
        </div>
      </div>
    </>
  );
}
