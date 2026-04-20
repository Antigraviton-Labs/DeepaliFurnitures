const REVIEWS = [
  { name: "Anita Deshmukh", text: "The craftsmanship of our dining set is exceptional. Mr. Junnarkar personally guided us — felt like family.", stars: 5 },
  { name: "Rajesh Patil", text: "Custom wardrobe delivered exactly to spec. 40 years of experience truly shows in every detail.", stars: 5 },
  { name: "Priya Kulkarni", text: "Visited 5 showrooms across Pune. Deepali had the best quality-to-price ratio. Our living room is now a dream.", stars: 5 },
  { name: "Sandeep Joshi", text: "Bought office furniture for our entire conference room. Sturdy, elegant, delivered on time.", stars: 4 },
  { name: "Meera Wagh", text: "Their teak bed is a showstopper. After 3 years it still looks brand new. Worth every rupee.", stars: 5 },
];

export const Testimonials = () => {
  const row = [...REVIEWS, ...REVIEWS];
  return (
    <section className="bg-cream py-28 md:py-36 overflow-hidden">
      <div className="container">
        <div className="max-w-2xl mb-16">
          <p className="font-eyebrow text-[10px] text-brass mb-4">Voices of Trust</p>
          <h2 className="font-serif text-espresso text-5xl md:text-6xl leading-[0.95]">
            Loved across <em className="not-italic text-brass">Pune.</em>
          </h2>
        </div>
      </div>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-cream to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-cream to-transparent z-10 pointer-events-none" />
        <div className="flex marquee-track gap-6 px-6" style={{ animationDuration: "60s" }}>
          {row.map((r, i) => (
            <figure key={i} className="shrink-0 w-[88vw] sm:w-[420px] bg-linen border border-espresso/10 p-8">
              <div className="flex gap-1 text-gold">
                {Array.from({ length: 5 }).map((_, s) => (
                  <span key={s} className={s < r.stars ? "text-gold" : "text-espresso/15"}>★</span>
                ))}
              </div>
              <blockquote className="font-serif text-2xl text-espresso mt-6 leading-snug">"{r.text}"</blockquote>
              <figcaption className="mt-6 font-eyebrow text-[10px] text-muted-foreground">— {r.name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
      <p className="container mt-16 font-eyebrow text-[10px] text-muted-foreground">
        ★ 3.8 / 5 · Based on 227+ verified Google reviews
      </p>
    </section>
  );
};
