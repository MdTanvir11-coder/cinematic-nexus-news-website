import { FormEvent, useState } from "react";
import Reveal from "./Reveal";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  return (
    <section id="newsletter" className="relative z-[1] bg-[var(--color-bg)] px-5 sm:px-8 md:px-10 py-24 md:py-36">
      <div className="max-w-[1400px] mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <Reveal variant="left">
          <h2
            className="font-heading uppercase leading-[0.98]"
            style={{ fontSize: "clamp(34px,6.5vw,72px)" }}
          >
            Know what
            <br />
            matters.
          </h2>
          <p className="mt-6 max-w-[46ch] text-black/60" style={{ lineHeight: 1.6 }}>
            One concise briefing every morning.
            <br />
            No noise. Just the stories worth knowing.
          </p>
        </Reveal>

        <Reveal variant="right" delay={120}>
          {submitted ? (
            <p className="font-heading text-2xl">You're subscribed. Welcome to NEXUS NEWS.</p>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-stretch gap-4 max-w-[520px]">
              <label htmlFor="newsletter-email" className="sr-only">
                Your email
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="YOUR EMAIL"
                className="flex-1 bg-transparent border-0 border-b border-black/30 focus:border-black outline-none py-3 uppercase tracking-widest text-sm placeholder:text-black/40 transition-colors"
              />
              <button
                type="submit"
                className="uppercase text-sm tracking-widest border-b border-black pb-3 sm:pb-0 sm:border-b-0 flex items-center gap-2 hover:opacity-60 transition-opacity shrink-0"
              >
                Subscribe <span aria-hidden="true">→</span>
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
