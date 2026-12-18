"use client";

import { useEffect, useState } from "react";

const themes = [
  { id: "ocean", label: "Ocean", color: "#1D4ED8" },
  { id: "midnight", label: "Midnight", color: "#60A5FA" },
  { id: "emerald", label: "Emerald", color: "#059669" },
  { id: "sunset", label: "Sunset", color: "#EA580C" },
] as const;

type ThemeId = (typeof themes)[number]["id"];

export default function ThemeSwitcher() {
  const [theme, setTheme] = useState<ThemeId>("ocean");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("portfolio-theme");
    const valid = themes.find((item) => item.id === saved);
    const current = valid?.id ?? "ocean";
    setTheme(current);
    document.documentElement.dataset.theme = current;
  }, []);

  const chooseTheme = (next: ThemeId) => {
    setTheme(next);
    document.documentElement.dataset.theme = next;
    window.localStorage.setItem("portfolio-theme", next);
    setOpen(false);
  };

  const active = themes.find((item) => item.id === theme) ?? themes[0];

  return (
    <div className="relative">
      <button
        type="button"
        aria-label={`Theme: ${active.label}`}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="flex h-10 items-center gap-2 rounded-full border border-line bg-surface px-3 text-sm font-semibold text-muted shadow-sm transition hover:border-brand hover:text-brand"
      >
        <span className="h-3 w-3 rounded-full ring-2 ring-surface" style={{ backgroundColor: active.color }} />
        <span className="hidden sm:inline">{active.label}</span>
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-40 rounded-xl border border-line bg-surface p-2 shadow-xl">
          {themes.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={theme === item.id}
              onClick={() => chooseTheme(item.id)}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-semibold transition ${
                theme === item.id ? "bg-brand-tint text-brand" : "text-muted hover:bg-brand-tint hover:text-brand"
              }`}
            >
              <span className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
