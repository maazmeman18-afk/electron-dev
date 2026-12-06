import type { CSSProperties } from "react";
import type { ProjectPart } from "@/lib/projects";

/**
 * Stand-ins for back-office screens we can't show (a CRM, an admin panel).
 * They hold the client's sales, customers and enquiries, so the case study
 * draws the layout in code: menu and card names are real, every number and
 * entry is blanked out. Nothing here is data.
 */

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/** A grey bar where a figure would be. */
function Redacted({ w = "w-14", dark = false }: { w?: string; dark?: boolean }) {
  return <span className={`inline-block h-2.5 rounded-full ${w} ${dark ? "bg-ink/35" : "bg-ink/15"}`} />;
}

// Bar heights for the sample chart. Shape only, no scale.
const BARS = [62, 88, 45, 74, 56, 92, 68];

/**
 * A back-office window drawn in code from a project part: `modules` in the
 * menu, `stats` as cards, an optional `chart`, and `highlights` as recent
 * activity. `compact` is the small version inside the showcase card.
 */
export function ScreenMock({ part, compact = false }: { part: ProjectPart; compact?: boolean }) {
  const modules = part.modules ?? [];
  const stats = (part.stats ?? []).slice(0, compact ? 2 : 4);
  const items = part.highlights.slice(0, compact ? 3 : part.highlights.length);
  const showItems = !compact || !part.chart;

  return (
    <div
      className={`grid h-full overflow-hidden rounded-2xl border-2 border-ink bg-paper ${
        compact ? "grid-cols-[5.25rem_1fr]" : "grid-cols-[minmax(0,7rem)_1fr] sm:grid-cols-[minmax(0,8.5rem)_1fr]"
      }`}
    >
      <ul className={`space-y-1 border-r-2 border-ink bg-ink p-2 font-semibold text-paper/70 ${compact ? "text-[10px]" : "text-[11px] sm:p-2.5"}`}>
        <li className="mb-2 truncate font-display text-xs font-extrabold uppercase text-paper">{part.title.split(" ")[0]}</li>
        {modules.slice(0, compact ? 5 : modules.length).map((m, i) => (
          <li key={m} className={`truncate rounded-md px-2 py-1 ${i === 0 ? "bg-accent text-ink" : ""}`}>
            {m}
          </li>
        ))}
      </ul>

      <div className={`min-w-0 ${compact ? "space-y-2 p-2.5" : "space-y-3 p-3 sm:p-4"}`}>
        {stats.length > 0 && (
          <div className={`grid gap-2 ${compact ? "grid-cols-1" : "grid-cols-2"}`}>
            {stats.map((label) => (
              <div key={label} className="rounded-lg border border-line bg-sand px-2.5 py-2">
                <p className="truncate text-[10px] font-bold uppercase tracking-wide text-muted">{label}</p>
                <p className="mt-1.5">
                  <Redacted w="w-16" dark />
                </p>
              </div>
            ))}
          </div>
        )}

        {part.chart && (
          <div className="rounded-lg border border-line p-2.5">
            <div className="flex items-center justify-between gap-2">
              <p className="truncate text-[10px] font-bold uppercase tracking-wide text-muted">{part.chart}</p>
              {!compact && <Redacted w="w-10" />}
            </div>
            <div className={`mt-2 flex items-end gap-1.5 ${compact ? "h-16" : "h-24"}`}>
              {BARS.map((h, i) => (
                <span
                  key={i}
                  className="sc-in flex-1 rounded-t-sm bg-primary/70"
                  style={{ height: `${h}%`, ...delay(150 + i * 70) }}
                />
              ))}
            </div>
          </div>
        )}

        {showItems && (
          <ul className="space-y-1.5">
            {items.map((item, i) => (
              <li
                key={item}
                className="sc-in flex items-center gap-2 rounded-lg bg-sand px-2.5 py-1.5 text-[11px] font-semibold"
                style={delay(250 + i * 250)}
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span className="truncate">{item}</span>
                {!compact && (
                  <span className="ml-auto">
                    <Redacted w="w-10" />
                  </span>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

/**
 * Case study block for a product whose screens stay private: the redrawn
 * window, why the real one isn't shown, and what the product does.
 */
export function PrivateProduct({ part, client }: { part: ProjectPart; client: string }) {
  return (
    <section className="mt-10 first:mt-8">
      <h3 className="font-display text-lg font-extrabold uppercase tracking-tight sm:text-xl">{part.title}</h3>
      <div className="mt-4 grid gap-6 lg:grid-cols-12 lg:gap-10">
        <div className="card-outline overflow-hidden rounded-2xl bg-sand p-3 sm:p-4 lg:col-span-7">
          <ScreenMock part={part} />
        </div>
        <div className="flex flex-col gap-4 lg:col-span-5">
          <p className="inline-flex w-max items-center gap-2 rounded-full border-2 border-ink bg-paper px-3 py-1 text-xs font-bold uppercase tracking-wide">
            <svg aria-hidden="true" viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="7" width="10" height="7" rx="1.5" />
              <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" />
            </svg>
            Real screens kept private
          </p>
          <p className="text-base font-semibold leading-relaxed text-muted">
            {part.privateNote ??
              `The ${part.title} holds ${client}'s own business data, so we don't publish its screens. This is the layout redrawn with every figure blanked out.`}
          </p>
          <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
            {part.points.map((point) => (
              <li key={point} className="flex gap-2.5 text-sm font-semibold">
                <span aria-hidden="true" className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
