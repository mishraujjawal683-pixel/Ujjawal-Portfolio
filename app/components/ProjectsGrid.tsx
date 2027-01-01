"use client";
import { useState } from "react";
import { GitHubIcon, ExternalIcon } from "./Icons";

type Project = {
  title: string; category: string; stack: string[]; description?: string;
  details?: string[]; image: string; github: string; live: string;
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

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {shown.map((p) => (
          <article key={p.title} className="tab-in group flex flex-col overflow-hidden rounded-[2rem] border border-[#263750] bg-[#10243d] text-white shadow-xl shadow-slate-950/10 transition hover:-translate-y-1 hover:border-brand hover:shadow-2xl">
            <div className="relative aspect-[16/9] overflow-hidden bg-[#09111f]">
              {p.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.image} alt={`${p.title} project preview`} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              ) : (
                <div className="grid h-full place-items-center px-4 text-center text-lg font-extrabold tracking-tight text-white/90">{p.title}</div>
              )}
            </div>
            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">{p.title}</h3>
              {p.details ? (
                <ul className="mt-4 flex-1 list-disc space-y-2 pl-5 text-base leading-relaxed text-slate-300 marker:text-emerald-400 sm:text-lg">
                  {p.details.map((detail) => <li key={detail}>{detail}</li>)}
                </ul>
              ) : (
                <p className="mt-4 flex-1 text-base leading-relaxed text-slate-300 sm:text-lg">{p.description}</p>
              )}
              <ul className="mt-6 flex flex-wrap gap-3">
                {p.stack.map((t) => (
                  <li key={t} className="rounded-full border border-[#2b4364] px-4 py-2 font-mono text-sm text-slate-200 sm:text-base">{t}</li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-x-8 gap-y-4">
                {p.github && (
                  <a href={p.github} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} on GitHub`} className="inline-flex items-center gap-3 text-lg font-semibold text-emerald-400 transition hover:text-emerald-300 sm:text-xl">
                    <GitHubIcon /> <span>GitHub</span>
                  </a>
                )}
                {p.live && (
                  <a href={p.live} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} live demo`} className="inline-flex items-center gap-3 text-lg font-semibold text-emerald-400 transition hover:text-emerald-300 sm:text-xl">
                    <ExternalIcon /> <span>Live Demo</span>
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
