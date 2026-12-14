"use client";
import { useEffect, useState } from "react";
import { nav } from "@/config/site";
import { wrap } from "@/lib/ui";
import Logo from "./logo";
import ThemeToggle from "./theme-toggle";
export default function Navbar() {
  const [active, setActive] = useState("#home");
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)), { rootMargin: "-35% 0px -60% 0px" });
    nav.forEach((n) => { const el = document.querySelector(n.href); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg">
      <div className={`${wrap} flex flex-wrap items-center justify-between gap-x-6`}>
        <a href="#home" className="flex h-14 items-center gap-2 font-semibold"><Logo />VEYLUNE</a>
        <nav aria-label="Main" className="order-last flex w-full justify-between pb-2 md:order-none md:ml-auto md:w-auto md:gap-6 md:pb-0">
          {nav.map((n) => (
            <a key={n.href} href={n.href} aria-current={active === n.href ? "true" : undefined}
              className={`border-b-2 py-1 font-mono text-[11px] uppercase tracking-widest ${active === n.href ? "border-ink text-ink" : "border-transparent text-muted"}`}>{n.label}</a>
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
