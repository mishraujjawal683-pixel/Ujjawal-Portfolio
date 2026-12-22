"use client";
import { useEffect, useState } from "react";
import ThemeSwitcher from "./ThemeSwitcher";

export default function Header({ name, initials, nav }: { name: string; initials: string; nav: string[][] }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`sticky top-0 z-50 border-b backdrop-blur transition-all ${scrolled ? "border-line bg-surface/90 shadow-sm" : "border-transparent bg-transparent lg:border-line lg:bg-surface/90"}`}>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-8 sm:py-3">
        <a href="#" className="flex items-center gap-2 font-bold">
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-brand text-sm font-bold text-white shadow-lg shadow-brand/30 sm:h-10 sm:w-10">{initials}</span>
          <span className="hidden sm:inline">{name}</span>
        </a>
        <nav aria-label="Main" className="hidden gap-5 text-sm font-medium text-muted lg:flex">
          {nav.map(([label, href]) => (
            <a key={href} href={href} className="transition hover:text-brand">{label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <ThemeSwitcher />
          </div>
          <a href="#contact" className="hidden items-center rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand-dark md:inline-flex">Hire Me</a>
          <button
            aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}
            className="grid h-8 w-8 place-items-center rounded-lg lg:hidden sm:h-10 sm:w-10"
          >
            <span className="block h-0.5 w-5 bg-ink shadow-[0_6px_0_#0F1B33,0_-6px_0_#0F1B33] sm:w-6 sm:shadow-[0_7px_0_#0F1B33,0_-7px_0_#0F1B33]" />
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-line bg-surface px-5 py-3 lg:hidden">
          {nav.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="block py-2 text-sm font-medium text-muted hover:text-brand">{label}</a>
          ))}
          <div className="mt-2 border-t border-line pt-3 sm:hidden">
            <ThemeSwitcher />
          </div>
        </nav>
      )}
    </header>
  );
}
