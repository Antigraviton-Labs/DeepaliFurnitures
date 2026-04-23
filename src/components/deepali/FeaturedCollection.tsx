import { useEffect, useRef, useState } from "react";

const PIECES = [
  { name: "Milano Sofa Set", material: "Sheesham · Velvet", desc: "L-shaped, 5-seater with chaise lounge.", tone: "from-[hsl(22_45%_22%)] to-[hsl(22_55%_14%)]", image: "/images/1.jpg" },
  { name: "Regal King Bed", material: "Solid Teak", desc: "Hand-carved headboard, queen & king sizes.", tone: "from-[hsl(28_40%_28%)] to-[hsl(22_50%_16%)]", image: "/images/2.jpg" },
  { name: "Executive Throne", material: "Italian Leather", desc: "Ergonomic recline with brass detailing.", tone: "from-[hsl(20_30%_18%)] to-[hsl(22_50%_10%)]", image: "/images/3.jpg" },
  { name: "Heritage Dining", material: "Sheesham · 8-Seater", desc: "Live-edge top with classic turned legs.", tone: "from-[hsl(30_35%_26%)] to-[hsl(22_45%_18%)]", image: "/images/4.jpg" },
  { name: "Atelier Wardrobe", material: "Engineered Oak", desc: "4-door with full-length mirror, soft close.", tone: "from-[hsl(25_38%_22%)] to-[hsl(22_50%_12%)]", image: "/images/5.jpg" },
  { name: "Lumière Coffee Table", material: "Walnut · Brass", desc: "Sculpted base with tempered glass top.", tone: "from-[hsl(22_50%_24%)] to-[hsl(22_55%_14%)]", image: "/images/6.jpg" },
  { name: "Maharaja Diwan", material: "Rosewood", desc: "Traditional carved diwan with cushions.", tone: "from-[hsl(18_45%_24%)] to-[hsl(22_55%_12%)]", image: "/images/7.jpg" },
  { name: "Boardroom Console", material: "Burnished Oak", desc: "12-seater conference with cable management.", tone: "from-[hsl(28_30%_20%)] to-[hsl(22_50%_10%)]", image: "/images/8.jpg" },
];

export const FeaturedCollection = () => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    if (isMobile) return;

    const onScroll = () => {
      const wrap = wrapRef.current;
      const track = trackRef.current;
      if (!wrap || !track) return;
      const rect = wrap.getBoundingClientRect();
      const scrollable = wrap.offsetHeight - window.innerHeight;
      const passed = Math.min(Math.max(-rect.top, 0), scrollable);
      const p = scrollable > 0 ? passed / scrollable : 0;
      setProgress(p);
      const max = track.scrollWidth - window.innerWidth + 48;
      track.style.transform = `translate3d(${-p * max}px, 0, 0)`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section id="collection" className="bg-linen">
      {/* Pinned (desktop) */}
      <div ref={wrapRef} className="hidden md:block relative" style={{ height: `${PIECES.length * 60}vh` }}>
        <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center" data-cursor="drag">
          <div className="container flex items-end justify-between mb-10">
            <div>
              <p className="font-eyebrow text-[10px] text-brass mb-4">Featured Collection</p>
              <h2 className="font-serif text-5xl md:text-7xl text-espresso leading-[0.95]">
                Our <em className="not-italic text-brass">finest</em> pieces.
              </h2>
            </div>
            <div className="flex items-center gap-4">
              <div className="h-px w-40 bg-espresso/15 overflow-hidden">
                <div className="h-full bg-gold transition-[width]" style={{ width: `${progress * 100}%` }} />
              </div>
              <span className="font-eyebrow text-[10px] text-muted-foreground tabular-nums">
                {String(Math.round(progress * (PIECES.length - 1)) + 1).padStart(2, "0")} / {String(PIECES.length).padStart(2, "0")}
              </span>
            </div>
          </div>

          <div className="overflow-hidden">
            <div ref={trackRef} className="flex gap-6 will-change-transform pl-6" style={{ width: "max-content" }}>
              {PIECES.map((p, i) => <Card key={i} {...p} index={i} />)}
              <div className="w-[20vw]" />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile vertical */}
      <div className="md:hidden container py-20">
        <p className="font-eyebrow text-[10px] text-brass mb-4">Featured Collection</p>
        <h2 className="font-serif text-5xl text-espresso leading-[0.95] mb-10">
          Our <em className="not-italic text-brass">finest</em> pieces.
        </h2>
        <div className="grid gap-6">
          {PIECES.map((p, i) => <Card key={i} {...p} index={i} mobile />)}
        </div>
      </div>
    </section>
  );
};

const Card = ({ name, material, desc, tone, index, image, mobile = false }: { name: string; material: string; desc: string; tone: string; index: number; image: string; mobile?: boolean }) => {
  return (
    <article
      aria-label={`${name} - ${material}. ${desc}`}
      className={`group relative shrink-0 overflow-hidden bg-espresso ${mobile ? "w-full aspect-[4/5]" : "w-[58vw] md:w-[42vw] lg:w-[32vw] h-[72vh]"}`}
    >
      {/* Image background */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
        style={{ backgroundImage: `url('${image}')` }}
      />

      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-60 transition-opacity duration-700" style={{ background: "linear-gradient(135deg, rgba(0,0,0,0.7), rgba(0,0,0,0.5))" }} />

      {/* Default content - Top info */}
      <div className="absolute top-6 left-6 right-6 flex justify-between items-start text-offwhite/70 z-10">
        <span className="font-eyebrow text-[9px]">N° {String(index + 1).padStart(2, "0")}</span>
        <span className="font-eyebrow text-[9px] text-gold">{material}</span>
      </div>

      {/* Hover content - Text overlay */}
      <div className="absolute inset-0 flex flex-col justify-center items-center p-8 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-20">
        <h3 className="font-serif text-3xl md:text-4xl text-offwhite mb-3">{name}</h3>
        <p className="text-offwhite/90 text-sm max-w-xs mb-6">{desc}</p>
        <a
          href={`https://wa.me/919130146677?text=${encodeURIComponent(`Hi, I'd like to enquire about: ${name}`)}`}
          target="_blank" rel="noreferrer"
          className="inline-flex items-center gap-2 font-eyebrow text-[10px] text-gold border-b border-gold pb-1 hover:border-gold/60 transition-colors"
        >
          Enquire Now <span>→</span>
        </a>
      </div>

      {/* Bottom text for non-hover state (desktop fallback) */}
      <div className="hidden md:block absolute bottom-0 left-0 right-0 p-8 text-offwhite opacity-100 group-hover:opacity-0 transition-opacity duration-700 z-10 bg-gradient-to-t from-black/80 to-transparent">
        <h3 className="font-serif text-3xl md:text-4xl">{name}</h3>
        <p className="text-offwhite/65 text-sm mt-2 max-w-xs">{desc}</p>
        <a
          href={`https://wa.me/919130146677?text=${encodeURIComponent(`Hi, I'd like to enquire about: ${name}`)}`}
          target="_blank" rel="noreferrer"
          className="mt-6 inline-flex items-center gap-2 font-eyebrow text-[10px] text-gold border-b border-gold/40 pb-1 hover:border-gold transition-colors"
        >
          Enquire Now <span>→</span>
        </a>
      </div>
    </article>
  );
};
