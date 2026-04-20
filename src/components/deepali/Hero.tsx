import { useEffect, useRef, useState } from "react";

const HEADLINE = ["Where", "Comfort", "Meets", "Craftsmanship"];
const SUB = "Premium furniture, handcrafted for Indian homes since 1981.";

export const Hero = () => {
  const [typed, setTyped] = useState("");
  const heroRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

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

  // Inner hero parallax — ties scroll to title rise + bg shift, faster than global engine.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const tick = () => {
      const y = window.scrollY;
      if (titleRef.current) {
        titleRef.current.style.transform = `translate3d(0, ${y * 0.35}px, 0)`;
        titleRef.current.style.opacity = `${Math.max(0, 1 - y / 600)}`;
      }
      if (bgRef.current) {
        bgRef.current.style.transform = `translate3d(0, ${y * 0.18}px, 0) scale(${1 + y / 6000})`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section ref={heroRef} id="top" className="relative min-h-screen flex items-center bg-parchment-dark overflow-hidden grain">
      {/* Parallax depth layers */}
      <div ref={bgRef} className="absolute inset-0 will-change-transform">
        <div className="absolute inset-0 gradient-warm opacity-80" />
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full" style={{ background: "radial-gradient(circle, hsl(var(--gold)/0.12), transparent 70%)" }} />
        <div className="absolute -bottom-60 -right-40 w-[700px] h-[700px] rounded-full" style={{ background: "radial-gradient(circle, hsl(var(--brass)/0.18), transparent 70%)" }} />
      </div>

      {/* Floating decorative gold lines (parallax engine driven) */}
      <div className="absolute top-[20%] left-[8%] h-40 w-px bg-gold/20" data-parallax="-0.6" />
      <div className="absolute top-[60%] right-[10%] h-56 w-px bg-gold/15" data-parallax="0.8" />
      <div className="absolute bottom-[15%] left-[20%] h-px w-40 bg-gold/20" data-parallax="0.4" />

      {/* Dust motes */}
      {Array.from({ length: 22 }).map((_, i) => (
        <span
          key={i}
          data-parallax={(((i % 5) - 2) * 0.3).toFixed(2)}
          className="mote absolute rounded-full bg-gold pointer-events-none"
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

          <h1 ref={titleRef} className="font-serif text-offwhite text-[14vw] sm:text-[10vw] md:text-[7.5vw] leading-[0.95] tracking-tight will-change-transform">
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
