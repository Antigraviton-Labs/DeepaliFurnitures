import { useEffect, useState } from "react";

const links = [
  { label: "About", href: "#about" },
  { label: "Categories", href: "#categories" },
  { label: "Collection", href: "#collection" },
  { label: "Showroom", href: "#showroom" },
  { label: "Contact", href: "#contact" },
];

export const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "bg-parchment-dark/70 backdrop-blur-xl border-b border-offwhite/10" : "bg-transparent"
        }`}
      >
        <nav className="container flex items-center justify-between py-5">
          <a href="#top" className="group flex flex-col leading-none">
            <span className="font-serif text-xl md:text-2xl text-offwhite tracking-wide">Deepali</span>
            <span className="font-eyebrow text-[9px] text-gold mt-1 group-hover:tracking-[0.32em] transition-all duration-500">
              Furniture Mall · Est. 1981
            </span>
          </a>
          <ul className="hidden md:flex items-center gap-10">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="font-eyebrow text-[11px] text-offwhite/85 gold-underline hover:text-gold transition-colors">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="https://wa.me/919130146677"
            target="_blank" rel="noreferrer"
            className="hidden md:inline-flex font-eyebrow text-[11px] px-5 py-3 border border-gold text-gold hover:bg-gold hover:text-parchment-dark transition-colors"
          >
            Book a Visit
          </a>
          <button
            aria-label="Open menu"
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setOpen((o) => !o)}
          >
            <span className={`block h-px w-6 bg-offwhite transition-transform ${open ? "translate-y-[7px] rotate-45" : ""}`} />
            <span className={`block h-px w-6 bg-offwhite transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`block h-px w-6 bg-offwhite transition-transform ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
          </button>
        </nav>
      </header>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-40 bg-parchment-dark grain md:hidden transition-all duration-700 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex h-full flex-col items-center justify-center gap-8">
          {links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="font-serif text-4xl text-offwhite hover:text-gold transition-colors"
              style={{
                transform: open ? "translateY(0)" : "translateY(40px)",
                opacity: open ? 1 : 0,
                transition: `transform 700ms cubic-bezier(0.65,0,0.35,1) ${i * 80 + 200}ms, opacity 700ms ease ${i * 80 + 200}ms`,
              }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://wa.me/919130146677"
            target="_blank" rel="noreferrer"
            className="mt-6 font-eyebrow text-xs px-8 py-4 border border-gold text-gold"
          >
            Book a Visit
          </a>
        </div>
      </div>
    </>
  );
};
