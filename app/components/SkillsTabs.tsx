"use client";
import { useState } from "react";

export default function SkillsTabs({ groups }: { groups: { group: string; items: string[] }[] }) {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2" role="tablist">
        {groups.map((g, i) => (
          <button
            key={g.group} role="tab" aria-selected={active === i} onClick={() => setActive(i)}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
              active === i ? "border-brand bg-brand text-white" : "border-line text-muted hover:border-brand hover:text-brand"
            }`}
          >
            {g.group}
          </button>
        ))}
      </div>
      <ul key={active} className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {groups[active].items.map((item, i) => (
          <li
            key={item} style={{ animationDelay: `${i * 50}ms` }}
            className="tab-in rounded-2xl border border-line p-5 text-center font-semibold transition hover:-translate-y-1 hover:border-brand hover:shadow-md"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
