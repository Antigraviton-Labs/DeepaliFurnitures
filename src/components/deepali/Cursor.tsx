import { useEffect, useRef, useState } from "react";

export const Cursor = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState(false);
  const [drag, setDrag] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setEnabled(true);
    let rx = 0, ry = 0, x = 0, y = 0;
    const onMove = (e: MouseEvent) => {
      x = e.clientX; y = e.clientY;
      if (dotRef.current) dotRef.current.style.transform = `translate3d(${x - 4}px, ${y - 4}px, 0)`;
      const t = e.target as HTMLElement;
      const interactive = t?.closest("a, button, input, textarea, select, [data-cursor='hover']");
      setHover(!!interactive);
      const isDrag = !!t?.closest("[data-cursor='drag']");
      setDrag(isDrag);
    };
    const tick = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      if (ringRef.current) ringRef.current.style.transform = `translate3d(${rx - 18}px, ${ry - 18}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    let raf = requestAnimationFrame(tick);
    window.addEventListener("mousemove", onMove);
    return () => { window.removeEventListener("mousemove", onMove); cancelAnimationFrame(raf); };
  }, []);

  if (!enabled) return null;
  return (
    <>
      <div ref={dotRef} className="pointer-events-none fixed left-0 top-0 z-[90] h-2 w-2 rounded-full bg-gold mix-blend-difference" />
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[90] flex h-9 w-9 items-center justify-center rounded-full border border-gold/70 transition-[width,height,background] duration-300"
        style={{
          width: drag ? 72 : hover ? 56 : 36,
          height: drag ? 72 : hover ? 56 : 36,
          marginLeft: drag ? -18 : hover ? -10 : 0,
          marginTop: drag ? -18 : hover ? -10 : 0,
          background: drag ? "hsl(var(--gold) / 0.18)" : hover ? "hsl(var(--gold) / 0.08)" : "transparent",
        }}
      >
        {drag && <span className="font-eyebrow text-[9px] text-gold">DRAG</span>}
      </div>
    </>
  );
};
