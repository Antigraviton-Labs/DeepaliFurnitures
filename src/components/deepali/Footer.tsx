export const Footer = () => {
  return (
    <footer className="bg-parchment-dark grain pt-20 pb-10 relative">
      <div className="container">
        <div className="text-center">
          <p className="font-eyebrow text-[10px] text-gold mb-4">Est. 1981</p>
          <h3 className="font-serif text-offwhite text-4xl md:text-5xl">Deepali Furniture Mall</h3>
          <p className="font-eyebrow text-[10px] text-offwhite/50 mt-4">Crafting Comfort. Defining Luxury.</p>
        </div>

        <div className="mt-14 flex flex-col md:flex-row items-center justify-between gap-8 border-t border-offwhite/10 pt-8">
          <ul className="flex flex-wrap justify-center gap-6 md:gap-10">
            {["About", "Categories", "Collection", "Showroom", "Contact"].map((l) => (
              <li key={l}>
                <a href={`#${l.toLowerCase()}`} className="font-eyebrow text-[10px] text-offwhite/70 hover:text-gold transition-colors">{l}</a>
              </li>
            ))}
          </ul>
          <div className="flex gap-4">
<Social label="Instagram" href="https://www.instagram.com/deepali_furniture/" path="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm6-1a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" />
            <Social label="Facebook" href="#" path="M13 22v-9h3l1-4h-4V6.5c0-1 .3-1.5 1.7-1.5H17V1.2C16.6 1.1 15.4 1 14.1 1 11.4 1 9.5 2.6 9.5 5.7V9H6v4h3.5v9H13z" />
            <Social label="WhatsApp" href="https://wa.me/919130146677" path="M20 12a8 8 0 1 1-3.6-6.7L20 4l-1.3 3.7A8 8 0 0 1 20 12zM8 9c-.3 0-.7.1-1 .5-.4.4-1.4 1.4-1.4 3.4s1.4 4 1.6 4.2c.2.3 2.7 4.3 6.7 5.8 3.3 1.3 4 1 4.7 1 .7-.1 2.3-1 2.6-1.8.3-.9.3-1.7.2-1.9-.1-.2-.4-.3-.8-.5-.4-.2-2.3-1.1-2.7-1.3-.4-.1-.6-.2-.9.2-.3.4-1 1.3-1.2 1.5-.2.3-.4.3-.8.1-.4-.2-1.7-.6-3.2-2-1.2-1-2-2.4-2.2-2.8-.2-.4 0-.6.2-.8.2-.2.4-.5.6-.7.2-.2.3-.4.4-.7.1-.3.1-.5 0-.7l-1.2-2.9c-.3-.7-.6-.6-.8-.6h-.7z" />
          </div>
        </div>

        <div className="mt-10 flex flex-col md:flex-row items-center justify-between gap-3 text-center">
          <p className="font-eyebrow text-[9px] text-offwhite/40">© 2025 Deepali Furniture Mall · All rights reserved.</p>
          <p className="font-serif italic text-offwhite/50 text-sm">Crafted with pride in Narayangaon since 1981.</p>
<p className="font-eyebrow text-[9px] text-offwhite/40">Designed by <a href="https://anexuswebsolutions.vercel.app" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">Anexus Web Solutions</a></p>
        </div>
      </div>
    </footer>
  );
};

const Social = ({ label, href, path }: { label: string; href: string; path: string }) => (
  <a href={href} target="_blank" rel="noreferrer" aria-label={label} className="h-10 w-10 border border-offwhite/15 flex items-center justify-center text-offwhite/70 hover:text-gold hover:border-gold transition-colors">
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current"><path d={path} /></svg>
  </a>
);
