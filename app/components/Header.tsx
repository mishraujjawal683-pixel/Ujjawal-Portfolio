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

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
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
            <ThemeSwitcher />
            <a href="#contact" className="hidden items-center rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand-dark md:inline-flex">Hire Me</a>
            <button
              aria-label="Menu" aria-expanded={open} aria-controls="mobile-navigation"
              onClick={() => setOpen((value) => !value)}
              className="grid h-8 w-8 place-items-center rounded-lg lg:hidden sm:h-10 sm:w-10"
            >
              <span className="block h-0.5 w-5 bg-ink shadow-[0_6px_0_#0F1B33,0_-6px_0_#0F1B33] sm:w-6 sm:shadow-[0_7px_0_#0F1B33,0_-7px_0_#0F1B33]" />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setOpen(false)}
            className="absolute inset-0 h-full w-full bg-ink/25 backdrop-blur-sm"
          />
          <aside
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="absolute inset-y-0 right-0 flex w-[min(86vw,420px)] flex-col border-l border-line bg-surface shadow-2xl"
          >
            <div className="flex h-[88px] shrink-0 items-center justify-between border-b border-line px-6">
              <div className="flex items-center gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand text-lg font-bold text-white shadow-lg shadow-brand/25">{initials}</span>
                <span className="text-xl font-semibold text-ink">Navigation</span>
              </div>
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-full text-muted transition hover:bg-brand-tint hover:text-brand"
              >
                <span aria-hidden="true" className="text-3xl leading-none">×</span>
              </button>
            </div>
            <nav className="flex-1 space-y-1 overflow-y-auto px-5 py-5">
              {nav.map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className="block rounded-2xl px-5 py-3.5 text-lg font-medium text-muted transition hover:bg-brand-tint hover:text-brand focus-visible:bg-brand-tint"
                >
                  {label}
                </a>
              ))}
            </nav>
            <div className="shrink-0 border-t border-line bg-surface-alt px-5 pb-6 pt-5">
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="flex w-full items-center justify-center rounded-2xl bg-brand px-5 py-4 text-lg font-bold text-white transition hover:bg-brand-dark"
              >
                Hire Me
              </a>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
