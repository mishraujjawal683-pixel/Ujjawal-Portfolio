"use client";
import { useState } from "react";
import { GitHubIcon, ExternalIcon } from "./Icons";

type Project = {
  title: string; category: string; stack: string[]; description: string;
  image: string; github: string; live: string;
};

export default function ProjectsGrid({ projects }: { projects: Project[] }) {
  const cats = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];
  const [active, setActive] = useState("All");
  const shown = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2">
        {cats.map((c) => (
          <button
            key={c} onClick={() => setActive(c)} aria-pressed={active === c}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
              active === c ? "border-brand bg-brand text-white" : "border-line text-muted hover:border-brand hover:text-brand"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <article key={p.title} className="tab-in group flex flex-col overflow-hidden rounded-2xl border border-line transition hover:-translate-y-1 hover:border-brand hover:shadow-lg">
            <div className="relative aspect-[16/9] overflow-hidden bg-gradient-to-br from-brand to-ink">
              {p.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.image} alt={`${p.title} screenshot`} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              ) : (
                <div className="grid h-full place-items-center px-4 text-center text-lg font-extrabold tracking-tight text-white/90">{p.title}</div>
              )}
              <span className="absolute left-3 top-3 rounded-full bg-surface/90 px-3 py-1 text-xs font-semibold text-brand">{p.category}</span>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-xl font-bold">{p.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{p.description}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {p.stack.map((t) => (
                  <li key={t} className="rounded-md bg-brand-tint px-2 py-1 font-mono text-xs text-brand">{t}</li>
                ))}
              </ul>
              <p className="mt-4 flex items-center gap-2 text-xs font-semibold text-muted">
                <span className={`h-2 w-2 rounded-full ${p.live ? "bg-green-500" : "bg-line"}`} />
                {p.live ? "Live" : "Built"}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                {p.github && (
                  <a href={p.github} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} on GitHub`} className="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2 text-sm font-semibold text-ink transition hover:border-brand hover:text-brand">
                    <GitHubIcon /> GitHub
                  </a>
                )}
                {p.live && (
                  <a href={p.live} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} live demo`} className="inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-dark">
                    <ExternalIcon /> Live Demo
                  </a>
                )}
                {!p.github && !p.live && <span className="text-sm text-muted">Project links unavailable</span>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
