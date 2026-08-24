import { useEffect, useState } from "react";
import { useTypewriter } from "../hooks/useTypewriter";
import { useVideoScrub } from "../hooks/useVideoScrub";

const VIDEO_SRC =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260530_042513_df96a13b-6155-4f6e-8b93-c9dee66fba08.mp4";

const PILLS = ["Read today's briefing", "Watch live", "Explore investigations", "Listen to the daily report"];

const STRIP = [
  { label: "WORLD", value: "12 STORIES" },
  { label: "MARKETS", value: "LIVE" },
  { label: "CLIMATE", value: "07 UPDATES" },
  { label: "TECH", value: "18 STORIES" },
];

export default function Hero() {
  const videoRef = useVideoScrub<HTMLVideoElement>();
  const { output, isDone } = useTypewriter(
    "Stories move fast. We slow down long enough to understand what they mean.",
    { speed: 38, startDelay: 600 }
  );
  const [showPills, setShowPills] = useState(false);

  useEffect(() => {
    const timeout = window.setTimeout(() => setShowPills(true), 400);
    return () => window.clearTimeout(timeout);
  }, []);

  return (
    <section
      id="top"
      className="relative min-h-[100svh] z-[1] flex flex-col justify-end md:justify-center px-5 sm:px-8 md:px-10 pb-20 md:pb-0 overflow-hidden"
    >
      <video
        ref={videoRef}
        className="fixed inset-0 w-full h-full object-cover z-0"
        style={{ objectPosition: "70% center" }}
        muted
        playsInline
        preload="auto"
        src={VIDEO_SRC}
        aria-hidden="true"
      />
      <div className="fixed inset-0 z-0 bg-black/10 pointer-events-none" aria-hidden="true" />

      <div className="relative z-[1] max-w-[640px]">
        <p
          className="mb-5 sm:mb-6 select-none pointer-events-none text-black"
          style={{
            fontSize: "clamp(18px,4vw,26px)",
            lineHeight: 1.3,
            filter: "blur(4px)",
          }}
        >
          Good morning, this is NEXUS NEWS.
          <br />
          NEXUS NEWS — independent reporting for a changing world.
        </p>

        <p
          className="font-body text-black"
          style={{ fontSize: "clamp(20px,4vw,30px)", lineHeight: 1.35, minHeight: "60px" }}
        >
          {output}
          {!isDone && <span className="typewriter-cursor" aria-hidden="true" />}
        </p>

        <div className="mt-5 flex items-center gap-2 text-[11px] sm:text-xs uppercase tracking-widest text-black/70">
          <span className="live-dot" aria-hidden="true" />
          <span>Live</span>
          <span className="text-black/30">/</span>
          <span>World Desk</span>
          <span className="text-black/30">/</span>
          <span>08:42 UTC</span>
        </div>

        <div
          className="mt-7 flex flex-wrap gap-x-2 gap-y-2"
          style={{
            opacity: showPills ? 1 : 0,
            transform: showPills ? "translateY(0)" : "translateY(8px)",
            transition: "opacity 400ms cubic-bezier(0.16,1,0.3,1), transform 400ms cubic-bezier(0.16,1,0.3,1)",
          }}
        >
          {PILLS.map((label) => (
            <button key={label} type="button" className="pill">
              {label}
            </button>
          ))}
          <button type="button" className="pill pill-outline">
            <span className="live-dot" aria-hidden="true" />
            Live: Global Desk
          </button>
        </div>
      </div>

      <div className="relative z-[1] mt-10 md:mt-14 md:absolute md:bottom-10 md:left-10 md:right-10">
        <div className="flex flex-wrap md:flex-nowrap items-center gap-x-6 gap-y-2 text-[11px] sm:text-xs uppercase tracking-widest text-black/80 border-t border-black/15 pt-3">
          {STRIP.map((item, i) => (
            <div key={item.label} className="flex items-center gap-2">
              {i > 0 && <span className="hidden sm:inline text-black/20">|</span>}
              <span className="text-black/50">{item.label}</span>
              <span className="text-black">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
