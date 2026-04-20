import { useReveal } from "./hooks";

const ITEMS = [
  { title: "40+ Years Legacy", desc: "Trusted by generations across Pune since 1981.", icon: "M12 2v20M2 12h20" },
  { title: "Custom Orders", desc: "Made-to-order in your wood, finish & dimensions.", icon: "M4 21l4-1 11-11-3-3L5 17l-1 4z" },
  { title: "Premium Materials", desc: "Sheesham, teak, oak & top-grade upholstery.", icon: "M12 2l9 4v8l-9 8-9-8V6l9-4z" },
  { title: "Affordable Luxury", desc: "Showroom-quality craft at honest prices.", icon: "M3 12h18M12 3v18" },
];

export const WhyUs = () => {
  const ref = useReveal<HTMLElement>();
  return (
    <section ref={ref} className="bg-parchment-dark grain py-28 md:py-36 relative overflow-hidden">
      {/* Parallax watermark */}
      <div className="absolute top-1/2 -translate-y-1/2 -right-20 font-serif italic text-[22vw] text-offwhite/[0.025] leading-none pointer-events-none select-none" data-parallax="-0.5">Craft</div>

      <div className="container relative">
        <div className="max-w-3xl mb-20">
          <p className="font-eyebrow text-[10px] text-gold mb-4 reveal" data-reveal>Why Deepali</p>
          <h2 className="font-serif text-offwhite text-5xl md:text-6xl leading-[0.95] reveal" data-reveal style={{ transitionDelay: "100ms" }}>
            Built on craft.<br/><em className="not-italic text-gold">Defined by trust.</em>
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-offwhite/10 border border-offwhite/10">
          {ITEMS.map((it, i) => (
            <div
              key={it.title}
              data-reveal
              data-parallax={(i % 2 === 0 ? -0.15 : 0.15).toString()}
              className="reveal bg-parchment-dark p-10 group hover:bg-walnut transition-colors duration-700"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="h-14 w-14 border border-gold/50 flex items-center justify-center mb-8 group-hover:bg-gold group-hover:text-parchment-dark transition-colors text-gold">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="h-6 w-6">
                  <path d={it.icon} strokeLinecap="round" />
                </svg>
              </div>
              <h3 className="font-serif text-2xl text-offwhite">{it.title}</h3>
              <p className="text-offwhite/60 text-sm mt-3 leading-relaxed">{it.desc}</p>
              <span className="mt-8 block font-eyebrow text-[9px] text-gold/70">0{i + 1} / 04</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
