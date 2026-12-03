"use client";

import { type CSSProperties, type KeyboardEvent as ReactKeyboardEvent, useEffect, useRef, useState } from "react";
import { BAR_PX, DOCK_APPS, DOCK_PX, type DockAppId } from "./desktopArt";
import { type CaseStudyCopy, type Experience, type ExperienceCopy, experiences } from "@/data/experiences";
import { useLanguage } from "@/i18n/language";
import { type Strings, strings } from "@/i18n/strings";

type View = "overview" | "architecture" | "decisions" | "results";
const VIEWS: View[] = ["overview", "architecture", "decisions", "results"];

const HEADING = "text-[11px] font-semibold tracking-[0.12em] text-white/50 uppercase";
const BODY = "text-[14px] leading-relaxed text-white/85";

/** A section's lines: a paragraph when there is one, a bullet list when there are several. */
function Lines({ lines }: { lines: string[] }) {
  if (lines.length === 1) return <p className={BODY}>{lines[0]}</p>;
  return (
    <ul className={`list-disc space-y-1 pl-5 marker:text-white/40 ${BODY}`}>
      {lines.map((line) => (
        <li key={line}>{line}</li>
      ))}
    </ul>
  );
}

/** The window's views as tabs, the way a GNOME app switches between its pages. */
function ViewSwitcher({ view, onChange, label, names, className, tabClassName }: {
  view: View;
  onChange: (view: View) => void;
  label: string;
  names: Record<View, string>;
  className: string;
  tabClassName: string;
}) {
  // Arrow keys move along the tabs, as in any tab list; Tab then goes on to the view itself.
  const onKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (VIEWS.indexOf(view) + step + VIEWS.length) % VIEWS.length;
    onChange(VIEWS[next]);
    (event.currentTarget.children[next] as HTMLElement).focus();
  };

  return (
    <div role="tablist" aria-label={label} onKeyDown={onKeyDown} className={className}>
      {VIEWS.map((name) => (
        <button
          key={name}
          type="button"
          role="tab"
          aria-selected={view === name}
          tabIndex={view === name ? 0 : -1}
          onClick={() => onChange(name)}
          className={`${tabClassName} ${view === name ? "bg-white/15 text-white" : "text-white/60 hover:bg-white/10 hover:text-white/90"} focus-visible:outline-white`}
        >
          {names[name]}
        </button>
      ))}
    </div>
  );
}

function Overview({ content, copy, icon, logoLabel }: { content: Experience; copy: ExperienceCopy; icon: string; logoLabel: string }) {
  return (
    <>
      <div className="mb-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={icon} alt={`${logoLabel} ${content.title}`} className="h-14 w-14 shrink-0 sm:h-20 sm:w-20" />
        <div>
          <h2 className="text-2xl leading-tight font-bold sm:text-[28px]">{content.title}</h2>
          <p className="mt-1 text-[15px] text-white/75">{copy.tagline}</p>
        </div>
      </div>

      <dl className="mb-6 grid gap-3 sm:grid-cols-3">
        {copy.facts.map(([label, text]) => (
          <div key={label} className="rounded-lg bg-white/5 px-3 py-2.5">
            <dt className={HEADING}>{label}</dt>
            <dd className="mt-0.5 text-[13px] text-white/90">{text}</dd>
          </div>
        ))}
      </dl>

      <div className="mb-6 flex flex-wrap gap-2">
        {content.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-full px-3 py-1 text-[12px] font-medium"
            style={{ color: content.accent, background: `color-mix(in srgb, ${content.accent} 15%, transparent)` }}
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="space-y-5">
        {copy.sections.map((section) => (
          <section key={section.title}>
            <h3 className={`mb-1.5 ${HEADING}`}>{section.title}</h3>
            <Lines lines={section.lines} />
          </section>
        ))}
      </div>

      <div className="mt-7 flex flex-wrap gap-3 text-[13px] font-medium">
        {content.links.map((href, i) => (
          <a
            key={href}
            href={href}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg px-4 py-2 text-[#1a1814] hover:brightness-110"
            style={{ background: content.accent }}
          >
            {copy.linkLabels[i]} ↗
          </a>
        ))}
      </div>
    </>
  );
}

/** The system as stacked layers, top to bottom, with what flows down from each one to the next. */
function Architecture({ study, accent }: { study: CaseStudyCopy; accent: string }) {
  const { intro, layers, notes } = study.architecture;
  return (
    <>
      <p className={`mb-6 ${BODY}`}>{intro}</p>

      <ol>
        {layers.map((layer, index) => (
          <li key={layer.title}>
            <h3 className={`mb-2 ${HEADING}`}>{layer.title}</h3>
            {/* As many boxes per row as fit: one on a phone, the whole layer side by side in a wide window. */}
            <ul className="grid gap-2" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(8.5rem, 1fr))" }}>
              {layer.nodes.map((node) => (
                <li key={node.name} className="rounded-lg bg-white/5 px-3 py-2.5 ring-1 ring-white/10">
                  <p className="text-[13px] font-semibold" style={{ color: accent }}>
                    {node.name}
                  </p>
                  <p className="mt-0.5 text-[12px] leading-snug text-white/70">{node.note}</p>
                </li>
              ))}
            </ul>
            {index < layers.length - 1 && (
              <div className="flex items-center justify-center gap-2 py-2.5 text-[11px] text-white/55">
                <svg viewBox="0 0 12 24" className="h-6 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M6 1v21M2 17.5 6 22l4-4.5" />
                </svg>
                {layer.flow && <span>{layer.flow}</span>}
              </div>
            )}
          </li>
        ))}
      </ol>

      <div className="mt-7 space-y-5">
        {notes.map((note) => (
          <section key={note.title}>
            <h3 className={`mb-1.5 ${HEADING}`}>{note.title}</h3>
            <p className={BODY}>{note.text}</p>
          </section>
        ))}
      </div>
    </>
  );
}

function Decisions({ study, accent, t }: { study: CaseStudyCopy; accent: string; t: Strings }) {
  return (
    <div className="space-y-4">
      {study.decisions.map((decision, index) => (
        <article key={decision.title} className="rounded-xl bg-white/5 px-4 py-4 sm:px-5">
          <h3 className="flex gap-3 text-[15px] leading-snug font-semibold">
            <span className="tabular-nums" style={{ color: accent }}>
              {String(index + 1).padStart(2, "0")}
            </span>
            {decision.title}
          </h3>
          <dl className="mt-3 grid gap-x-4 gap-y-2.5 sm:grid-cols-[7.5rem_1fr]">
            {(
              [
                [t.caseStudy.problem, decision.problem],
                [t.caseStudy.options, decision.options],
                [t.caseStudy.choice, decision.choice],
                [t.caseStudy.cost, decision.cost],
              ] as const
            ).map(([label, text]) => (
              <div key={label} className="contents">
                <dt className={`sm:pt-[3px] ${HEADING}`}>{label}</dt>
                <dd className="text-[13.5px] leading-relaxed text-white/85 max-sm:-mt-1.5">{text}</dd>
              </div>
            ))}
          </dl>
        </article>
      ))}
    </div>
  );
}

function Results({ study, accent, t }: { study: CaseStudyCopy; accent: string; t: Strings }) {
  const { metrics, limits, next } = study.results;
  return (
    <>
      <dl className="grid gap-3 sm:grid-cols-2">
        {metrics.map((metric) => (
          <div key={metric.label} className="flex flex-col rounded-lg bg-white/5 px-4 py-3">
            {/* The label is the term, the figure its value; the figure is shown first. */}
            <dt className="order-2 mt-0.5 text-[13px] text-white/90">{metric.label}</dt>
            <dd className="order-1 text-[22px] leading-tight font-bold" style={{ color: accent }}>
              {metric.value}
            </dd>
            <dd className="order-3 mt-1.5 text-[12px] leading-snug text-white/55">{metric.how}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-7 space-y-5">
        <section>
          <h3 className={`mb-1.5 ${HEADING}`}>{t.caseStudy.limits}</h3>
          <Lines lines={limits} />
        </section>
        {next.length > 0 && (
          <section>
            <h3 className={`mb-1.5 ${HEADING}`}>{t.caseStudy.next}</h3>
            <Lines lines={next} />
          </section>
        )}
      </div>
    </>
  );
}

/** GNOME-style app window describing one experience, opened from the dock. With a case study it has four views. */
export function AppWindow({ app, onClose }: { app: DockAppId; onClose: () => void }) {
  const lang = useLanguage();
  const t = strings[lang];
  const content = experiences[app];
  const copy = content.copy[lang];
  const study = copy.caseStudy;
  const icon = DOCK_APPS.find((dockApp) => dockApp.id === app)!.icon;
  const [view, setView] = useState<View>("overview");
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  // Runs once per opening: the desktop re-renders every second for its clock.
  useEffect(() => {
    closeRef.current?.focus();
    // Esc closes the window instead of leaving the screen.
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.stopImmediatePropagation();
      onCloseRef.current();
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, []);

  return (
    <div
      role="dialog"
      aria-label={content.title}
      // On a phone the window keeps only a thin margin, so the text gets nearly the whole width beside the dock.
      className="absolute top-[calc(var(--bar)+8px)] right-2 bottom-2 left-[calc(var(--dock)+8px)] z-10 flex flex-col overflow-hidden rounded-xl bg-[#242424] shadow-2xl ring-1 ring-white/10 sm:top-[calc(var(--bar)+24px)] sm:right-6 sm:bottom-6 sm:left-[calc(var(--dock)+24px)]"
      style={{ "--bar": `${BAR_PX}px`, "--dock": `${DOCK_PX}px`, maxWidth: 820, marginInline: "auto" } as CSSProperties}
    >
      {/* Header bar. The title is centred; where the view switcher takes the centre, it moves to the left. */}
      <header className={`relative flex h-11 shrink-0 items-center bg-[#303030] px-3 text-[13px] font-semibold ${study ? "justify-center md:justify-start" : "justify-center"}`}>
        <span className="flex items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={icon} alt="" className="h-5 w-5" />
          {content.title}
        </span>
        {study && (
          <ViewSwitcher
            view={view}
            onChange={setView}
            label={t.caseStudy.views}
            names={t.views}
            className="absolute left-1/2 hidden -translate-x-1/2 gap-1 md:flex"
            tabClassName="rounded-md px-3 py-1.5 text-[13px] font-semibold whitespace-nowrap transition-colors"
          />
        )}
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={t.close}
          // The ring around it widens what a finger can hit to 44px.
          className="absolute right-3 flex h-6 w-6 items-center justify-center rounded-full bg-white/10 before:absolute before:-inset-2.5 hover:bg-white/20 focus-visible:outline-white"
        >
          <svg viewBox="0 0 16 16" className="h-3 w-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
            <path d="M4 4l8 8M12 4l-8 8" />
          </svg>
        </button>
      </header>

      {/* Keyed by view, so each view opens at its top. */}
      <div key={view} role={study ? "tabpanel" : undefined} aria-label={study ? t.views[view] : undefined} className="min-h-0 flex-1 overflow-y-auto px-5 py-6 select-text sm:px-8 sm:py-7">
        {(!study || view === "overview") && <Overview content={content} copy={copy} icon={icon} logoLabel={t.logo} />}
        {study && view === "architecture" && <Architecture study={study} accent={content.accent} />}
        {study && view === "decisions" && <Decisions study={study} accent={content.accent} t={t} />}
        {study && view === "results" && <Results study={study} accent={content.accent} t={t} />}
      </div>

      {/* A narrow window has no room for the switcher in its header bar: it goes to a bar at the foot, as GNOME apps do. */}
      {study && (
        <ViewSwitcher
          view={view}
          onChange={setView}
          label={t.caseStudy.views}
          names={t.views}
          className="flex shrink-0 gap-1 border-t border-white/10 bg-[#303030] p-1 md:hidden"
          tabClassName="min-h-11 flex-1 rounded-md px-0.5 text-[11px] leading-tight font-semibold transition-colors"
        />
      )}
    </div>
  );
}
