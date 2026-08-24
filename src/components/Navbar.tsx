import { useEffect, useState } from "react";

const NAV_LINKS = ["World", "Technology", "Climate", "Culture"];

const MOBILE_LINKS = ["World", "Technology", "Climate", "Culture", "Investigations"];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-10 px-5 sm:px-8 py-4 sm:py-5 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2 group" aria-label="NEXUS NEWS home">
          <span
            className="text-black font-heading tracking-tight leading-none"
            style={{ fontSize: "21px" }}
          >
            <span className="hidden sm:inline" style={{ fontSize: "26px" }}>
              NEXUS
            </span>
            <span className="sm:hidden">NEXUS</span>
            <span className="ml-1 align-super text-[9px] sm:text-[10px] font-body tracking-[0.2em] text-black/60">
              NEWS
            </span>
          </span>
          <span aria-hidden="true" className="text-black/70 text-sm sm:text-base -mt-2">
            ✳︎
          </span>
        </a>

        <nav aria-label="Primary" className="hidden md:flex items-center text-[20px] sm:text-[23px] font-body text-black">
          {NAV_LINKS.map((link, i) => (
            <span key={link} className="flex items-center">
              <a href={`#${link.toLowerCase()}`} className="hover:opacity-60 transition-opacity">
                {link}
              </a>
              {i < NAV_LINKS.length - 1 && <span className="mr-0">,&nbsp;</span>}
            </span>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-6 text-sm uppercase tracking-wide">
          <span className="flex items-center gap-2">
            <span className="live-dot" aria-hidden="true" />
            Live
          </span>
          <a href="#newsletter" className="underline-link">
            Subscribe
          </a>
        </div>

        <button
          type="button"
          className="md:hidden relative w-8 h-6 flex flex-col justify-between"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((v) => !v)}
        >
          <span
            className="block h-[2px] w-full bg-black transition-transform duration-300 origin-center"
            style={{ transform: isOpen ? "translateY(9px) rotate(45deg)" : "none" }}
          />
          <span
            className="block h-[2px] w-full bg-black transition-opacity duration-300"
            style={{ opacity: isOpen ? 0 : 1 }}
          />
          <span
            className="block h-[2px] w-full bg-black transition-transform duration-300 origin-center"
            style={{ transform: isOpen ? "translateY(-9px) rotate(-45deg)" : "none" }}
          />
        </button>
      </header>

      <div
        className={`md:hidden fixed inset-0 z-[9] flex flex-col items-center justify-center transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        style={{ background: "rgba(243,241,236,0.97)", backdropFilter: "blur(12px)", zIndex: 9 }}
      >
        <nav aria-label="Mobile" className="flex flex-col items-center gap-6">
          {MOBILE_LINKS.map((link, i) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setIsOpen(false)}
              className="font-heading uppercase text-black transition-all duration-500"
              style={{
                fontSize: "32px",
                opacity: isOpen ? 1 : 0,
                transform: isOpen ? "translateY(0)" : "translateY(16px)",
                transitionDelay: isOpen ? `${100 + i * 70}ms` : "0ms",
              }}
            >
              {link}
            </a>
          ))}
          <a
            href="#newsletter"
            onClick={() => setIsOpen(false)}
            className="font-heading uppercase text-black mt-4 underline-link transition-all duration-500"
            style={{
              fontSize: "32px",
              opacity: isOpen ? 1 : 0,
              transform: isOpen ? "translateY(0)" : "translateY(16px)",
              transitionDelay: isOpen ? `${100 + MOBILE_LINKS.length * 70}ms` : "0ms",
            }}
          >
            Subscribe
          </a>
        </nav>
      </div>
    </>
  );
}
