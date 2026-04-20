import { useEffect, useState } from "react";

export const Loader = () => {
  const [gone, setGone] = useState(false);
  const [hide, setHide] = useState(false);
  useEffect(() => {
    const t1 = setTimeout(() => setGone(true), 2200);
    const t2 = setTimeout(() => setHide(true), 3000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);
  if (hide) return null;
  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-parchment-dark grain"
      style={{ transition: "opacity 800ms ease, visibility 800ms", opacity: gone ? 0 : 1, visibility: gone ? "hidden" : "visible" }}
      aria-hidden
    >
      <div className="text-center px-6">
        <p className="font-eyebrow text-[11px] text-gold mb-4 opacity-80">Est. 1981 · Narayangaon</p>
        <h1 className="font-serif text-offwhite text-4xl md:text-6xl tracking-tight">Deepali Furniture Mall</h1>
        <div className="mt-8 mx-auto h-px w-64 bg-offwhite/10 overflow-hidden">
          <div className="h-full bg-gold" style={{ animation: "gold-progress 2.1s cubic-bezier(0.65,0,0.35,1) forwards" }} />
        </div>
        <p className="mt-4 font-eyebrow text-[10px] text-offwhite/50">Crafting Comfort. Defining Luxury.</p>
      </div>
    </div>
  );
};
