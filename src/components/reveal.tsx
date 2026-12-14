"use client";
import { useEffect, useRef } from "react";
let io: IntersectionObserver | undefined; // satu observer untuk seluruh halaman
export default function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    io ??= new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in"); io!.unobserve(e.target);
    }), { rootMargin: "0px 0px -8% 0px" });
    const el = ref.current!; io.observe(el);
    return () => io?.unobserve(el);
  }, []);
  return <div ref={ref} className={`rv ${className}`} style={delay ? { transitionDelay: `${delay}s` } : undefined}>{children}</div>;
}
