import { useReveal } from "./hooks";

const CATS = [
  { name: "Living Room", count: "40+ pieces", desc: "Sofas, recliners, coffee tables", span: "md:col-span-2 md:row-span-2", icon: "M3 12l9-9 9 9v9a2 2 0 0 1-2 2h-4v-7H10v7H6a2 2 0 0 1-2-2v-9z", image: "/catelog%20images/livingroom.jpg" },
  { name: "Bedroom", count: "35+ pieces", desc: "Beds, wardrobes, dressers", span: "", icon: "M3 12V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6m-18 0v6a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-6m-18 0h18", image: "/catelog%20images/bedroom.jpg" },
  { name: "Dining", count: "25+ sets", desc: "4–8 seater dining sets", span: "", icon: "M4 6h16M6 6v14M18 6v14M4 12h16", image: "/catelog%20images/dinning.jpg" },
  { name: "Office", count: "30+ pieces", desc: "Desks, chairs, conference", span: "", icon: "M3 21h18M5 21V10l7-5 7 5v11M9 21v-6h6v6", image: "/catelog%20images/office.jpg" },
  { name: "Storage", count: "20+ pieces", desc: "Cupboards, racks, benches", span: "", icon: "M4 4h16v16H4zM4 10h16M10 4v16", image: "/catelog%20images/storage" },
  { name: "Custom", count: "Made to order", desc: "Your vision, our craft", span: "md:col-span-2", icon: "M12 2l2.6 6.4 6.9.5-5.3 4.5 1.7 6.7L12 16.6 6.1 20l1.7-6.7L2.5 8.9l6.9-.5L12 2z", image: "" },
];

export const Categories = () => {
  const ref = useReveal<HTMLElement>();
  return (
    <section id="categories" ref={ref} className="bg-parchment-dark grain py-28 md:py-40 relative">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
          <div>
            <p className="font-eyebrow text-[10px] text-gold mb-4 reveal" data-reveal>The Catalogue</p>
            <h2 className="font-serif text-offwhite text-5xl md:text-7xl leading-[0.95] reveal" data-reveal style={{ transitionDelay: "100ms" }}>
              Explore our<br /><em className="not-italic text-gold">six worlds</em> of furniture.
            </h2>
          </div>
          <p className="text-offwhite/60 max-w-sm reveal" data-reveal style={{ transitionDelay: "200ms" }}>
            From statement sofas to bespoke wooden creations — each category is curated for enduring craft.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 md:auto-rows-[220px] gap-4">
          {CATS.map((c, i) => (
            <a
              href="#contact"
              key={c.name}
              data-reveal
              aria-label={`Browse ${c.name} furniture category - ${c.desc}`}
              className={`reveal group relative overflow-hidden border border-offwhite/10 bg-walnut hover:border-gold/60 transition-all duration-700 p-8 flex flex-col justify-between ${c.span}`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {/* Background Image */}
              {c.image && (
                <div 
                  className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-700"
                  style={{ backgroundImage: `url('${c.image}')` }}
                />
              )}
              
              {/* Dark Overlay on Hover */}
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors duration-700" />
              
              {/* Default Gradient (visible when not hovering) */}
              <div className="absolute inset-0 gradient-wood opacity-60 group-hover:opacity-0 transition-opacity duration-700" />
              <div className="absolute inset-0 grain opacity-50" />
              
              {/* Gold Glow on Hover */}
              <div className="absolute -right-20 -bottom-20 w-72 h-72 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" style={{ background: "radial-gradient(circle, hsl(var(--gold)/0.25), transparent 70%)" }} />

              {/* Icon and Count - Hidden on hover */}
              <div className="relative opacity-100 group-hover:opacity-0 transition-opacity duration-500">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="h-10 w-10 text-gold">
                  <path d={c.icon} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <p className="font-eyebrow text-[9px] text-offwhite/50 mt-6">{c.count}</p>
              </div>

              {/* Content - Visible on Hover */}
              <div className="relative flex flex-col justify-center items-center text-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 absolute inset-0">
                <h3 className="font-serif text-3xl md:text-4xl text-offwhite">{c.name}</h3>
                <p className="text-offwhite/80 text-sm mt-3">{c.desc}</p>
              </div>

              {/* Default Bottom Content */}
              <div className="relative opacity-100 group-hover:opacity-0 transition-opacity duration-500">
                <h3 className="font-serif text-3xl md:text-4xl text-offwhite">{c.name}</h3>
                <p className="text-offwhite/60 text-sm mt-2">{c.desc}</p>
                <span className="mt-5 inline-flex items-center gap-2 font-eyebrow text-[10px] text-gold opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                  Browse <span>→</span>
                </span>
              </div>

              <span className="absolute bottom-0 left-0 h-px w-0 bg-gold group-hover:w-full transition-all duration-700 z-10" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
