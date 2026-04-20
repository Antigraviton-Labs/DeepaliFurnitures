import { useReveal } from "./hooks";

export const Showroom = () => {
  const ref = useReveal<HTMLElement>();
  return (
    <section id="showroom" ref={ref} className="relative bg-parchment-dark py-28 md:py-36 overflow-hidden grain">
      <div className="absolute inset-0 gradient-warm opacity-100" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-[900px] max-h-[900px] rounded-full" data-parallax="0.5" data-parallax-scale="0.08" style={{ background: "radial-gradient(circle, hsl(var(--gold)/0.18), transparent 65%)" }} />

      {/* Parallax word */}
      <div className="absolute -top-10 left-1/2 -translate-x-1/2 font-serif italic text-[18vw] text-offwhite/[0.04] pointer-events-none select-none" data-parallax="-0.4">Visit</div>

      <div className="container relative grid lg:grid-cols-2 gap-12 items-center">
        <div className="reveal" data-reveal>
          <p className="font-eyebrow text-[10px] text-gold mb-4">Visit the Showroom</p>
          <h2 className="font-serif text-offwhite text-5xl md:text-7xl leading-[0.95]">
            Step into our<br /><em className="not-italic text-gold">world of craft.</em>
          </h2>
          <p className="mt-8 text-offwhite/70 max-w-md leading-relaxed">
            Touch the wood. Feel the upholstery. Discover pieces that will define your home for decades.
          </p>

          <dl className="mt-12 space-y-6">
            <Row icon="📍" label="Address">
              Pune-Nashik Highway, Behind Fulsundar Market,<br />
              Near Bus Stand, Bhorwadi, Narayangaon – 410504,<br />
              Pune, Maharashtra
            </Row>
            <Row icon="📞" label="Phone">
              <a href="tel:9130146677" className="hover:text-gold transition-colors">9130146677</a> ·{" "}
              <a href="tel:02132242095" className="hover:text-gold transition-colors">02132242095</a>
            </Row>
            <Row icon="✉️" label="Email">
              <a href="mailto:prasad_junnarkar@yahoo.com" className="hover:text-gold transition-colors">prasad_junnarkar@yahoo.com</a>
            </Row>
            <Row icon="🕐" label="Hours">Open Daily · 10:00 AM — 8:30 PM</Row>
          </dl>
        </div>

        <div className="reveal" data-reveal style={{ transitionDelay: "200ms" }}>
          <div className="relative aspect-[4/5] border border-gold/30 overflow-hidden bg-walnut" data-parallax="0.25">
            <iframe
              title="Deepali Furniture Mall location"
              src="https://www.google.com/maps?q=Deepali+Furniture+Mall+Narayangaon&output=embed"
              loading="lazy"
              className="absolute inset-0 w-full h-full grayscale contrast-125"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="absolute inset-0 pointer-events-none border-[12px] border-parchment-dark/0" />
          </div>
        </div>
      </div>
    </section>
  );
};

const Row = ({ icon, label, children }: { icon: string; label: string; children: React.ReactNode }) => (
  <div className="flex gap-5 border-l border-gold/30 pl-5">
    <span className="text-gold text-xl mt-0.5">{icon}</span>
    <div>
      <dt className="font-eyebrow text-[9px] text-gold/80 mb-1">{label}</dt>
      <dd className="text-offwhite/85 leading-relaxed">{children}</dd>
    </div>
  </div>
);
