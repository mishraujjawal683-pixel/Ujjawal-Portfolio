import type { ReactNode } from "react";
import {
  profile, texts, about, stats, coreTech, skills, projects,
  experience, certifications, education, activities,
} from "@/lib/data";
import Header from "./components/Header";
import Reveal from "./components/Reveal";
import SkillsTabs from "./components/SkillsTabs";
import ProjectsGrid from "./components/ProjectsGrid";
import TypingText from "./components/TypingText";
import { GitHubIcon, LinkedInIcon, MailIcon, PhoneIcon, DownloadIcon, ArrowIcon } from "./components/Icons";

const nav = [
  ["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"],
  ["Experience", "#experience"], ["Certs", "#certifications"],
  ["Education", "#education"], ["Activities", "#activities"], ["Contact", "#contact"],
];

const btnPrimary =
  "inline-flex items-center justify-center rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark";
const btnGhost =
  "inline-flex items-center justify-center rounded-lg border border-line px-5 py-3 text-sm font-semibold text-ink transition hover:border-brand hover:text-brand";
const card = "rounded-2xl border border-line p-6 transition hover:border-brand hover:shadow-md";

function Section({ id, title, intro, alt, children }: {
  id: string; title: string; intro?: string; alt?: boolean; children: ReactNode;
}) {
  return (
    <section id={id} className={alt ? "bg-brand-tint/40" : ""}>
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <Reveal className="text-center">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h2>
          {intro && <p className="mx-auto mt-3 max-w-xl text-muted">{intro}</p>}
        </Reveal>
        <Reveal className="mt-12" delay={80}>{children}</Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  const skillCount = skills.reduce((n, g) => n + g.items.length, 0);
  const phoneSocial = {
    href: `tel:${profile.phone.replace(/\s/g, "")}`,
    label: "Phone",
    icon: <PhoneIcon />,
    ext: false,
  };
  const social = [
    { href: profile.github, label: "GitHub", icon: <GitHubIcon />, ext: true },
    { href: profile.linkedin, label: "LinkedIn", icon: <LinkedInIcon />, ext: true },
    { href: `mailto:${profile.email}`, label: "Email", icon: <MailIcon />, ext: false },
    phoneSocial,
  ];

  return (
    <>
      <Header name={profile.name} initials={profile.initials} nav={nav} />

      <main>
        {/* Hero (mobile) */}
        <section className="relative mx-auto flex min-h-[calc(100svh_-_64px)] max-w-3xl md:hidden flex-col items-center justify-evenly px-5 py-6 text-center sm:px-8 max-[700px]:py-4">
          <div className="hero-in-2 aspect-square w-[51vw] max-w-[260px] shrink-0">
            <div className="rounded-full bg-surface p-2 shadow-xl shadow-slate-300/70 ring-1 ring-line">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={profile.photo} alt={`${profile.name}, portrait`}
                className="aspect-square w-full rounded-full bg-surface object-contain"
              />
            </div>
          </div>

          <div className="hero-in mt-[3svh] flex flex-col items-center max-[700px]:mt-[2svh]">
            <p className="inline-flex items-center gap-2 rounded-full bg-surface px-3 py-1.5 text-xs font-medium text-muted shadow-md ring-1 ring-line">
              <span className="pulse-dot h-2 w-2 rounded-full bg-green-400" /> {profile.availability}
            </p>
            <h1 className="mt-[2.5svh] text-3xl font-extrabold leading-tight tracking-tight">{profile.name}</h1>
            <p className="mt-[0.6svh] font-mono text-base font-semibold text-brand">
              <TypingText words={profile.roles} />
            </p>
            <p className="mt-[1.5svh] max-w-xs text-[15px] leading-relaxed text-muted">{profile.tagline}</p>

            <div className="mt-[1.5svh] flex flex-col items-center gap-2.5">
              <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition hover:-translate-y-0.5 hover:bg-brand-dark">
                View My Work <ArrowIcon />
              </a>
              <a href={profile.resume} download className="inline-flex items-center gap-2 rounded-full bg-surface px-5 py-3 text-sm font-semibold shadow-md ring-1 ring-line transition hover:-translate-y-0.5 hover:text-brand">
                <DownloadIcon /> Download Resume
              </a>
            </div>

            <div className="mt-[1.5svh] flex flex-wrap justify-center gap-3">
              {social.map((s) => (
                <a
                  key={s.label} href={s.href} aria-label={s.label}
                  {...(s.ext ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="grid h-10 w-10 place-items-center rounded-full bg-surface text-muted shadow-md ring-1 ring-line transition hover:-translate-y-1 hover:text-brand"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <a href="#about" aria-label="Scroll down" className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-xs font-medium text-muted hidden">
            Scroll
            <span className="flex h-7 w-4 justify-center rounded-full border border-line pt-1.5">
              <span className="scroll-dot h-1.5 w-1 rounded-full bg-brand" />
            </span>
          </a>
        </section>

        {/* Hero (laptop / tablet) */}
        <section className="relative mx-auto hidden min-h-[calc(100vh-57px)] max-w-6xl items-center gap-12 px-8 pb-20 pt-12 md:grid md:grid-cols-[1.2fr_1fr]">
          <div className="hero-in">
            <p className="inline-flex items-center gap-2 rounded-full bg-brand-tint px-3 py-1 text-sm font-medium text-brand">
              <span className="pulse-dot h-2 w-2 rounded-full bg-brand" /> {profile.availability}
            </p>
            <h1 className="mt-5 text-6xl font-extrabold leading-[1.05] tracking-tight">{profile.name}</h1>
            <p className="mt-3 text-xl font-semibold text-brand">{profile.role}</p>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">{profile.tagline}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className={btnPrimary}>View My Work</a>
              <a href={profile.resume} download className={btnGhost}>Download Resume</a>
            </div>
            <div className="mt-7 flex gap-3">
              {social.map((s) => (
                <a
                  key={s.label} href={s.href} aria-label={s.label}
                  {...(s.ext ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition hover:border-brand hover:text-brand"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="hero-in-2 relative mx-auto w-full max-w-sm">
            <div className="absolute -inset-4 rounded-full bg-brand-tint blur-2xl" />
            <div className="relative rounded-full bg-brand-tint p-3 ring-1 ring-line">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={profile.photo} alt={`${profile.name}, portrait`}
                className="aspect-square w-full rounded-full bg-surface object-cover"
              />
            </div>
            <span className="float-a absolute -left-3 top-10 rounded-xl bg-surface px-3 py-2 text-sm font-semibold shadow-lg ring-1 ring-line">{profile.badges[0]}</span>
            <span className="float-b absolute -right-3 bottom-16 rounded-xl bg-surface px-3 py-2 text-sm font-semibold shadow-lg ring-1 ring-line">{profile.badges[1]}</span>
            <span className="absolute -bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-surface px-4 py-2 text-xs font-semibold shadow-lg ring-1 ring-line">
              <span className="pulse-dot h-2 w-2 rounded-full bg-green-500" /> {profile.availability}
            </span>
          </div>

          <a href="#about" aria-label="Scroll down" className="absolute bottom-4 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 text-xs font-medium text-muted">
            Scroll
            <span className="flex h-7 w-4 justify-center rounded-full border border-line pt-1.5">
              <span className="scroll-dot h-1.5 w-1 rounded-full bg-brand" />
            </span>
          </a>
        </section>

        {/* About */}
        <Section id="about" title="About Me" intro="A little about who I am and what I build" alt>
          <div className="grid items-start gap-10 md:grid-cols-2">
            <div className="overflow-hidden rounded-2xl border border-line bg-[#0F1B33] shadow-lg">
              <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-white/25" />
                <span className="h-3 w-3 rounded-full bg-white/25" />
                <span className="h-3 w-3 rounded-full bg-white/25" />
                <span className="ml-3 font-mono text-xs text-white/60">{texts.codeFile}</span>
              </div>
              <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-6 text-blue-100">
{`${texts.codeVar} = {
    "name": "${profile.name}",
    "role": "${profile.role}",
    "tools": [${texts.codeTools.map((t) => `"${t}"`).join(", ")}],
    "focus": "${texts.codeFocus}",
    "location": "${texts.codeLocation}",
    "open_to_work": True,
}`}
              </pre>
            </div>
            <div>
              <h3 className="text-2xl font-bold">{texts.aboutHeading}</h3>
              <div className="mt-4 space-y-4 leading-relaxed text-muted">
                {about.map((p) => <p key={p}>{p}</p>)}
              </div>
              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {stats.map((s) => (
                  <div key={s.label} className="rounded-xl border border-line bg-surface p-4 text-center">
                    <p className="text-2xl font-extrabold text-brand">{s.value}</p>
                    <p className="mt-1 text-xs text-muted">{s.label}</p>
                  </div>
                ))}
              </div>
              <p className="mt-8 text-sm font-semibold">Core Technologies</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {coreTech.map((t) => (
                  <li key={t} className="rounded-full bg-brand-tint px-3 py-1 text-sm font-medium text-brand">{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        {/* Skills */}
        <Section id="skills" title="My Skills" intro={texts.skillsIntro}>
          <SkillsTabs groups={skills} />
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              [`${skillCount}+`, "Skills"], [`${skills.length}`, "Areas"],
              [`${projects.length}`, "Projects"], [`${certifications.length}`, "Certifications"],
            ].map(([v, l]) => (
              <div key={l} className="rounded-xl bg-brand-tint p-4 text-center">
                <p className="text-2xl font-extrabold text-brand">{v}</p>
                <p className="mt-1 text-sm text-muted">{l}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* Projects */}
        <Section id="projects" title="Projects Showcase" intro={texts.projectsIntro} alt>
          <ProjectsGrid projects={projects} />
          <div className="mt-10 text-center">
            <a href={profile.github} target="_blank" rel="noreferrer" className={btnGhost}>View All Projects on GitHub</a>
          </div>
        </Section>

        {/* Experience */}
        <Section id="experience" title="Experience" intro={texts.experienceIntro}>
          <div className="mx-auto max-w-3xl space-y-6 border-l-2 border-line pl-6">
            {experience.map((e) => (
              <div key={e.role} className="relative">
                <span className="absolute -left-[33px] top-7 h-3 w-3 rounded-full bg-brand ring-4 ring-surface-alt" />
                <div className={card}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-xl font-bold">{e.role}</h3>
                    <span className="rounded-full bg-brand-tint px-3 py-1 text-xs font-semibold capitalize text-brand">{e.type}</span>
                  </div>
                  <p className="mt-1 text-muted">{e.org}, {e.place}</p>
                  <p className="text-sm font-medium text-brand">{e.period}</p>
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-muted marker:text-brand">
                    {e.points.map((pt) => <li key={pt}>{pt}</li>)}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Certifications */}
        <Section id="certifications" title="Certifications" intro={texts.certificationsIntro} alt>
          <p className="mb-8 text-center"><span className="rounded-full bg-brand px-4 py-1.5 text-sm font-semibold text-white">{certifications.length} Earned</span></p>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((c) => (
              <li key={c.name} className={card + " bg-surface"}>
                <h3 className="font-bold">{c.name}</h3>
                {c.issuer && <p className="mt-1 text-sm text-muted">{c.issuer}</p>}
                {c.year && <p className="text-sm text-muted">{c.year}</p>}
                {c.url && (
                  <a href={c.url} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm font-semibold text-brand hover:underline">View Credential</a>
                )}
              </li>
            ))}
          </ul>
        </Section>

        {/* Education */}
        <Section id="education" title="Education" intro={texts.educationIntro}>
          <div className="mx-auto max-w-3xl space-y-5">
            {education.map((e) => (
              <div key={e.title} className={card}>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h3 className="text-lg font-bold">{e.title}</h3>
                  {e.score && <span className="rounded-full bg-brand-tint px-3 py-1 text-sm font-semibold text-brand">{e.score}</span>}
                </div>
                <p className="mt-1 text-muted">{e.place}</p>
                <p className="text-sm font-medium text-brand">{e.period}</p>
                {e.detail && <p className="mt-2 text-sm text-muted">{e.detail}</p>}
              </div>
            ))}
          </div>
        </Section>

        {/* Activities */}
        <Section id="activities" title="Activities & Achievements" intro={texts.activitiesIntro} alt>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {activities.map((a) => (
              <div key={a.title} className={card + " bg-surface"}>
                <h3 className="font-bold">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{a.text}</p>
                {a.link && (
                  <a href={a.link} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm font-semibold text-brand hover:underline">{a.linkLabel || "View"}</a>
                )}
              </div>
            ))}
          </div>
        </Section>

        {/* Contact */}
        <Section id="contact" title="Get In Touch" intro={texts.contactIntro}>
          <div className="grid gap-6 md:grid-cols-2">
            <div className={card}>
              <h3 className="text-lg font-bold">Contact Details</h3>
              <dl className="mt-5 space-y-4">
                <div><dt className="text-sm text-muted">Email</dt><dd><a href={`mailto:${profile.email}`} className="break-words font-semibold hover:text-brand">{profile.email}</a></dd></div>
                <div><dt className="text-sm text-muted">Phone</dt><dd><a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="font-semibold hover:text-brand">{profile.phone}</a></dd></div>
                <div><dt className="text-sm text-muted">Location</dt><dd className="font-semibold">{profile.location}</dd></div>
              </dl>
            </div>
            <div className={card}>
              <h3 className="text-lg font-bold">Connect With Me</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">I'm always open to discussing new projects, ideas, or opportunities to work with data. Feel free to reach out.</p>
              <div className="mt-5 flex gap-3">
                {social.map((s) => (
                  <a key={s.label} href={s.href} aria-label={s.label} {...(s.ext ? { target: "_blank", rel: "noreferrer" } : {})}
                    className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition hover:border-brand hover:text-brand">{s.icon}</a>
                ))}
              </div>
              <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-tint px-3 py-1 text-sm font-medium text-brand">
                <span className="pulse-dot h-2 w-2 rounded-full bg-green-500" /> Available for work
              </p>
              <p className="mt-3 text-sm text-muted">Prefer a direct message? Reach out via email.</p>
              <a href={`mailto:${profile.email}`} className={btnPrimary + " mt-4"}>Send an Email</a>
            </div>
          </div>
        </Section>
      </main>

      <footer className="border-t border-line bg-brand-tint/40">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:px-8 md:grid-cols-3">
          <div>
            <p className="flex items-center gap-2 font-bold">
              <span className="grid h-8 w-8 place-items-center rounded-md bg-brand text-sm text-white">{profile.initials}</span>
              {profile.name}
            </p>
            <p className="mt-3 text-sm text-muted">{profile.role} building clear, useful data work.</p>
            <p className="mt-3 text-sm font-medium text-brand">Open to Opportunities</p>
          </div>
          <div>
            <p className="font-bold">Quick Links</p>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm text-muted">
              {nav.map(([l, h]) => <li key={h}><a href={h} className="hover:text-brand">{l}</a></li>)}
            </ul>
          </div>
          <div>
            <p className="font-bold">Connect</p>
            <div className="mt-3 flex gap-3">
              {social.map((s) => (
                <a key={s.label} href={s.href} aria-label={s.label} {...(s.ext ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface text-muted transition hover:border-brand hover:text-brand">{s.icon}</a>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-line">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-5 text-sm text-muted sm:px-8">
            <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
            <p>Built with Next.js & Tailwind CSS</p>
            <a href="#" className="hover:text-brand">Back to top</a>
          </div>
        </div>
      </footer>
    </>
  );
}
