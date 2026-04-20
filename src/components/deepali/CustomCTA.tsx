import { useReveal } from "./hooks";

export const CustomCTA = () => {
  const ref = useReveal<HTMLElement>();
  return (
    <section ref={ref} className="relative bg-espresso py-32 md:py-44 overflow-hidden grain">
      <div className="absolute -top-40 right-0 w-[500px] h-[500px] rounded-full" data-parallax="-0.6" style={{ background: "radial-gradient(circle, hsl(var(--gold)/0.15), transparent 70%)" }} />
      <div className="absolute -bottom-40 left-0 w-[500px] h-[500px] rounded-full" data-parallax="0.6" style={{ background: "radial-gradient(circle, hsl(var(--brass)/0.18), transparent 70%)" }} />

      {/* Giant parallax watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none" data-parallax="0.4">
        <span className="font-serif italic text-[28vw] md:text-[18vw] text-offwhite/[0.03] leading-none">Bespoke</span>
      </div>

      <div className="container relative text-center max-w-4xl">
        <p className="font-eyebrow text-[10px] text-gold mb-6 reveal" data-reveal>Bespoke Creations</p>
        <h2 className="font-serif text-offwhite text-5xl md:text-8xl leading-[0.95] reveal" data-reveal style={{ transitionDelay: "100ms" }}>
          Design your<br /><em className="not-italic text-gold">dream space.</em>
        </h2>
        <p className="mt-8 text-offwhite/70 text-lg max-w-xl mx-auto reveal" data-reveal style={{ transitionDelay: "200ms" }}>
          Every piece can be tailored to your exact vision. From wood choice to finish — it's all yours.
        </p>
        <a
          href="https://wa.me/919130146677?text=Hi,%20I%27d%20like%20a%20custom%20furniture%20quote."
          target="_blank" rel="noreferrer"
          className="reveal mt-12 inline-flex items-center gap-3 px-10 py-5 bg-gold text-parchment-dark font-eyebrow text-[11px] hover:bg-offwhite transition-colors"
          data-reveal
          style={{ transitionDelay: "300ms" }}
        >
          Request a Custom Quote <span>→</span>
        </a>
      </div>
    </section>
  );
};
