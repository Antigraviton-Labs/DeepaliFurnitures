const ITEMS = [
  "Premium Furniture",
  "Custom Orders",
  "40+ Years of Excellence",
  "Handcrafted Quality",
  "Narayangaon's #1 Furniture Mall",
];

export const Marquee = () => {
  const row = [...ITEMS, ...ITEMS, ...ITEMS, ...ITEMS];
  return (
    <section className="bg-parchment-dark border-y border-offwhite/10 overflow-hidden py-8" aria-hidden>
      <div className="flex marquee-track whitespace-nowrap">
        {row.map((t, i) => (
          <span key={i} className="font-serif italic text-3xl md:text-5xl text-gold/90 px-10 flex items-center gap-10">
            {t}
            <span className="text-gold">✦</span>
          </span>
        ))}
      </div>
    </section>
  );
};
