import { useEffect, useState } from "react";

const HEADLINE = ["Where", "Comfort", "Meets", "Craftsmanship"];
const SUB = "Premium furniture, handcrafted for Indian homes since 1981.";

export const Hero = () => {
  const [typed, setTyped] = useState("");
  useEffect(() => {
    let i = 0;
    const start = setTimeout(() => {
      const id = setInterval(() => {
        i++;
        setTyped(SUB.slice(0, i));
        if (i >= SUB.length) clearInterval(id);
      }, 28);
    }, 1500);
    return () => clearTimeout(start);
  }, []);

  return (
    <section id="top" className="relative min-h-screen flex items-center bg-parchment-dark overflow-hidden grain">
      {/* Parallax depth layers */}
      <div className="absolute inset-0 gradient-warm opacity-80" />
      <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full" style={{ background: "radial-gradient(circle, hsl(var(--gold)/0.12), transparent 70%)" }} />
      <div className="absolute -bottom-60 -right-40 w-[700px] h-[700px] rounded-full" style={{ background: "radial-gradient(circle, hsl(var(--brass)/0.18), transparent 70%)" }} />

      {/* Dust motes */}
      {Array.from({ length: 18 }).map((_, i) => (
        <span
          key={i}
          className="mote absolute rounded-full bg-gold"
          style={{
            width: 2 + (i % 4),
            height: 2 + (i % 4),
            top: `${(i * 53) % 100}%`,
            left: `${(i * 37) % 100}%`,
            opacity: 0.4,
            animationDelay: `${(i * 0.4) % 6}s`,
            animationDuration: `${6 + (i % 5)}s`,
            filter: "blur(0.5px)",
          }}
        />
      ))}

      <div className="container relative z-10 pt-32 pb-20">
        <div className="max-w-5xl">
          <div className="inline-flex items-center gap-3 mb-10 px-4 py-2 border border-gold/40 bg-parchment-dark/40 backdrop-blur-sm" style={{ animation: "fade-up 1s 0.2s both" }}>
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            <span className="font-eyebrow text-[10px] text-gold">Est. 1981 · Narayangaon, Pune</span>
          </div>

          <h1 className="font-serif text-offwhite text-[14vw] sm:text-[10vw] md:text-[7.5vw] leading-[0.95] tracking-tight">
            {HEADLINE.map((w, i) => (
              <span key={i} className="inline-block overflow-hidden align-bottom mr-[0.18em]">
                <span
                  className="inline-block"
                  style={{ animation: `word-rise 1s cubic-bezier(0.65,0,0.35,1) both`, animationDelay: `${0.4 + i * 0.12}s` }}
                >
                  {i === 1 || i === 3 ? <em className="not-italic text-gold font-light">{w}</em> : w}
                </span>
              </span>
            ))}
          </h1>

          <p className="mt-10 font-sans text-offwhite/75 text-base md:text-lg max-w-xl min-h-[3.5rem]">
            {typed}
            <span className="inline-block w-[2px] h-[1em] bg-gold ml-1 align-middle animate-pulse" />
          </p>

          <div className="mt-12 flex flex-wrap gap-4">
            <a href="#categories" className="group inline-flex items-center gap-3 px-8 py-4 bg-gold text-parchment-dark font-eyebrow text-[11px] hover:bg-offwhite transition-colors">
              Explore Collection
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a href="https://wa.me/919130146677" target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 px-8 py-4 border border-offwhite/30 text-offwhite font-eyebrow text-[11px] hover:border-gold hover:text-gold transition-colors">
              Book a Visit
            </a>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 breathe">
          <span className="font-eyebrow text-[9px] text-offwhite/60">Scroll</span>
          <span className="block h-10 w-px bg-gold/60" />
        </div>
      </div>
    </section>
  );
};
