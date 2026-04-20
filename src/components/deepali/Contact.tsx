import { useState } from "react";
import { toast } from "sonner";
import { useReveal } from "./hooks";

export const Contact = () => {
  const ref = useReveal<HTMLElement>();
  const [loading, setLoading] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Thank you! We'll be in touch within 24 hours.", { description: "Or reach us instantly on WhatsApp at 9130146677." });
      (e.target as HTMLFormElement).reset();
    }, 900);
  };

  return (
    <section id="contact" ref={ref} className="bg-linen py-28 md:py-36">
      <div className="container grid lg:grid-cols-5 gap-16">
        <div className="lg:col-span-2 reveal" data-reveal>
          <p className="font-eyebrow text-[10px] text-brass mb-4">Get in Touch</p>
          <h2 className="font-serif text-espresso text-5xl md:text-6xl leading-[0.95]">
            Let's craft<br/>your <em className="not-italic text-brass">next piece.</em>
          </h2>
          <p className="mt-6 text-muted-foreground max-w-md">
            Tell us a little about what you're looking for. We'll respond personally — usually within a day.
          </p>

          <ul className="mt-12 space-y-5 text-espresso">
            <li className="flex gap-4 items-start">
              <span className="text-gold">📍</span>
              <span>Bhorwadi, Narayangaon – 410504, Pune</span>
            </li>
            <li className="flex gap-4 items-start">
              <span className="text-gold">📞</span>
              <a href="tel:9130146677" className="gold-underline">9130146677</a>
            </li>
            <li className="flex gap-4 items-start">
              <span className="text-gold">✉️</span>
              <a href="mailto:prasad_junnarkar@yahoo.com" className="gold-underline">prasad_junnarkar@yahoo.com</a>
            </li>
            <li className="flex gap-4 items-start">
              <span className="text-gold">🕐</span>
              <span>Open Daily · 10:00 AM — 8:30 PM</span>
            </li>
          </ul>
        </div>

        <form onSubmit={onSubmit} className="lg:col-span-3 reveal space-y-8" data-reveal style={{ transitionDelay: "150ms" }}>
          <Field label="Your Name" name="name" required />
          <Field label="Phone Number" name="phone" type="tel" required />
          <Field label="Product of Interest" name="product" placeholder="e.g. Sofa, Bed, Custom wardrobe" />
          <Field label="Message" name="message" textarea />

          <button
            type="submit"
            disabled={loading}
            className="group inline-flex items-center gap-3 px-10 py-4 bg-espresso text-offwhite font-eyebrow text-[11px] hover:bg-gold hover:text-parchment-dark transition-colors disabled:opacity-60"
          >
            {loading ? (
              <>
                <span className="h-3 w-3 border-2 border-current border-t-transparent rounded-full animate-spin" />
                Sending…
              </>
            ) : (
              <>Send Enquiry <span className="transition-transform group-hover:translate-x-1">→</span></>
            )}
          </button>
        </form>
      </div>
    </section>
  );
};

const Field = ({ label, name, type = "text", textarea = false, placeholder, required }: {
  label: string; name: string; type?: string; textarea?: boolean; placeholder?: string; required?: boolean;
}) => {
  const [focused, setFocused] = useState(false);
  const Tag = textarea ? "textarea" : "input";
  return (
    <label className="block group">
      <span className="font-eyebrow text-[10px] text-muted-foreground">{label}{required && " *"}</span>
      <div className="relative mt-2">
        <Tag
          name={name}
          type={textarea ? undefined : type}
          required={required}
          placeholder={placeholder}
          rows={textarea ? 4 : undefined}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="w-full bg-transparent border-0 border-b border-espresso/25 py-3 text-espresso placeholder:text-muted-foreground/60 focus:outline-none focus:ring-0 focus:border-transparent resize-none font-sans"
        />
        <span className={`absolute bottom-0 left-0 h-px bg-gold transition-all duration-500 ${focused ? "w-full" : "w-0"}`} />
      </div>
    </label>
  );
};
