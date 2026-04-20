import { useReveal, useCounter } from "./hooks";

const Stat = ({ to, suffix, label }: { to: number; suffix: string; label: string }) => {
  const { ref, val } = useCounter(to);
  return (
    <div className="border-l border-gold/30 pl-6">
      <div className="font-serif text-5xl md:text-6xl text-espresso">
        <span ref={ref}>{val}</span>
        <span className="text-gold">{suffix}</span>
      </div>
      <p className="font-eyebrow text-[10px] text-muted-foreground mt-3">{label}</p>
    </div>
  );
};

export const About = () => {
  const ref = useReveal<HTMLElement>();
  return (
    <section id="about" ref={ref} className="bg-linen py-28 md:py-40 relative overflow-hidden">
      {/* Decorative parallax accents */}
      <div className="absolute top-20 right-10 font-serif text-[20rem] text-espresso/[0.04] leading-none pointer-events-none select-none" data-parallax="-0.5">1981</div>

      <div className="container grid md:grid-cols-2 gap-16 items-center relative">
        <div className="reveal" data-reveal>
          <div className="relative aspect-[4/5] wood-grain overflow-hidden" data-parallax="0.3" data-parallax-scale="0.05">
            <div className="absolute inset-0 grain" />
            <div className="absolute inset-8 border border-gold/40" />
            <div className="absolute bottom-8 left-8 right-8 text-offwhite">
              <p className="font-eyebrow text-[10px] text-gold">Our Heritage</p>
              <p className="font-serif text-3xl mt-2 leading-tight">Four decades<br/>of craft.</p>
            </div>
          </div>
        </div>

        <div className="reveal" data-reveal style={{ transitionDelay: "150ms" }}>
          <p className="font-eyebrow text-[10px] text-brass mb-6">About Deepali</p>
          <h2 className="font-serif text-4xl md:text-6xl text-espresso leading-[1.05]">
            A legacy of <em className="not-italic text-brass">comfort</em>,<br />curated since 1981.
          </h2>
          <p className="mt-8 text-muted-foreground leading-relaxed max-w-lg">
            Since 1981, Deepali Furniture Mall has been Narayangaon's most trusted furniture destination.
            Led by Mr. Prasad Junnarkar, we blend traditional craftsmanship with modern design sensibility.
            From living rooms to boardrooms, every piece is a statement of quality, durability, and style.
          </p>

          <div className="mt-14 grid grid-cols-3 gap-4">
            <Stat to={40} suffix="+" label="Years" />
            <Stat to={1000} suffix="+" label="Customers" />
            <Stat to={200} suffix="+" label="Products" />
          </div>
        </div>
      </div>
    </section>
  );
};
