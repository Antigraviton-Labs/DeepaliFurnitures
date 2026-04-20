import { useEffect, useRef, useState } from "react";

export function useReveal<T extends HTMLElement = HTMLDivElement>(threshold = 0.18) {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold },
    );
    io.observe(el);
    el.querySelectorAll<HTMLElement>("[data-reveal]").forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, [threshold]);
  return ref;
}

export function useCounter(target: number, durationMs = 1800) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    let started = false;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !started) {
          started = true;
          const start = performance.now();
          const tick = (t: number) => {
            const p = Math.min(1, (t - start) / durationMs);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(Math.floor(eased * target));
            if (p < 1) raf = requestAnimationFrame(tick);
          };
          raf = requestAnimationFrame(tick);
          io.disconnect();
        }
      });
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, [target, durationMs]);
  return { ref, val };
}

/**
 * Global parallax engine — drives any element with [data-parallax="speed"] attribute.
 * speed: -1 (fast up) … 0 (none) … 1 (fast down). Smooth via lerp + rAF.
 */
export function useParallaxEngine() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    if (!els.length) return;

    const state = els.map((el) => ({
      el,
      speed: parseFloat(el.dataset.parallax || "0.2"),
      rotate: parseFloat(el.dataset.parallaxRotate || "0"),
      scale: parseFloat(el.dataset.parallaxScale || "0"),
      current: 0,
      target: 0,
    }));

    let raf = 0;
    const update = () => {
      const vh = window.innerHeight;
      state.forEach((s) => {
        const rect = s.el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const offset = (center - vh / 2) / vh; // -1..1 range roughly
        s.target = offset * s.speed * 120; // px
        s.current += (s.target - s.current) * 0.12;
        const r = s.rotate ? offset * s.rotate : 0;
        const sc = s.scale ? 1 + offset * s.scale : 1;
        s.el.style.transform = `translate3d(0, ${s.current.toFixed(2)}px, 0)${r ? ` rotate(${r.toFixed(2)}deg)` : ""}${sc !== 1 ? ` scale(${sc.toFixed(3)})` : ""}`;
      });
      raf = requestAnimationFrame(update);
    };
    raf = requestAnimationFrame(update);
    return () => cancelAnimationFrame(raf);
  }, []);
}

/** Smooth scroll-progress (0..1) of the page, used for global accents. */
export function useScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setP(h > 0 ? window.scrollY / h : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return p;
}
