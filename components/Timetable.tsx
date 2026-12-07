"use client";

import { useRef, useState } from "react";
import { NEXT_SUMMIT, PROGRAMME_URL, TIMETABLE_2027, programmeDay } from "@/lib/event";

/* One accent per day, in rotation. Clay is left out on purpose — it is
   reserved for deadlines. Accents are bars and dots only; every word is ink
   on white, so contrast never depends on the accent. Whole class strings so
   Tailwind can see them. */
const ACCENT_BAR = ["bg-indigo", "bg-marigold", "bg-palm", "bg-indigo", "bg-marigold"] as const;
const ACCENT_BORDER = ["border-indigo", "border-marigold", "border-palm", "border-indigo", "border-marigold"] as const;
const ACCENT_DOT = ["bg-indigo", "bg-marigold", "bg-palm", "bg-indigo", "bg-marigold"] as const;

/**
 * The homepage programme block for 2027: five day tabs (Monday 8 to Friday
 * 12 March) over one timetable panel, with the programme PDF beneath. The
 * summit day (Wednesday 10 March) is the tab that opens first, marked with a
 * dot, so a visitor lands on the day most of them are coming for.
 *
 * A real tablist: arrow keys, Home and End move between days; only the
 * selected tab is in the tab order. Everything is rendered for the selected
 * day only, but all five days' text is in TIMETABLE_2027 and the PDF.
 */
export default function Timetable() {
  const mainIndex = Math.max(0, TIMETABLE_2027.findIndex((d) => d.main));
  const [sel, setSel] = useState(mainIndex);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const go = (i: number) => {
    const n = (i + TIMETABLE_2027.length) % TIMETABLE_2027.length;
    setSel(n);
    tabs.current[n]?.focus();
  };
  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(i + 1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); go(i - 1); }
    else if (e.key === "Home") { e.preventDefault(); go(0); }
    else if (e.key === "End") { e.preventDefault(); go(TIMETABLE_2027.length - 1); }
  };

  const day = TIMETABLE_2027[sel];
  const dd = programmeDay(day.offset);

  return (
    <div className="mx-auto w-full max-w-4xl">
      <div role="tablist" aria-label="Programme days" className="grid grid-cols-5 gap-2 sm:gap-3">
        {TIMETABLE_2027.map((d, i) => {
          const p = programmeDay(d.offset);
          const on = i === sel;
          return (
            <button
              key={d.id}
              ref={(el) => { tabs.current[i] = el; }}
              role="tab"
              id={`tt-tab-${d.id}`}
              aria-selected={on}
              aria-controls="tt-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => setSel(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={`relative overflow-hidden rounded-xl border px-1 pb-3 pt-4 text-center transition-colors sm:px-3 ${
                on ? "border-ink bg-ink text-white" : "border-rule bg-paper text-ink hover:border-ink"
              }`}
            >
              <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-1.5 ${ACCENT_BAR[i]}`} />
              <span className="block text-[16px] font-medium">{p.weekdayShort}</span>
              <span className="block font-mono text-[16px] tabular-nums">
                {p.day}<span className="hidden sm:inline"> {p.monthShort}</span>
              </span>
              {d.main && <span className="sr-only"> main summit</span>}
              {d.main && (
                <span aria-hidden="true" className={`mx-auto mt-2 block h-2 w-2 rounded-full ${on ? "bg-marigold" : "bg-ink"}`} />
              )}
            </button>
          );
        })}
      </div>

      <div
        id="tt-panel"
        role="tabpanel"
        aria-labelledby={`tt-tab-${day.id}`}
        tabIndex={0}
        className={`mt-5 rounded-2xl border-t-4 border-x border-b border-x-rule border-b-rule bg-white ${ACCENT_BORDER[sel]}`}
      >
        <div className="px-5 pb-2 pt-6 sm:px-8">
          <h3 className="text-2xl font-semibold text-ink sm:text-3xl">
            {dd.weekday} {dd.day} {dd.month} {dd.year}
          </h3>
          <p className="mt-1 text-[16px] font-medium text-ink">
            {day.theme}{day.place ? ` · ${day.place}` : ""}{day.main ? `, ${NEXT_SUMMIT.place.split(",")[0]}` : ""}
          </p>
        </div>

        <ol className="px-5 pb-6 sm:px-8">
          {day.items.map((it, i) => {
            const quiet = it.kind === "break" || it.kind === "arrival";
            return (
              <li
                key={`${day.id}-${i}`}
                className="flex gap-4 border-t border-rule py-3 first:border-t-0 sm:grid sm:grid-cols-[9rem_1fr] sm:gap-5"
              >
                <span aria-hidden="true" className={`mt-2 h-2 w-2 shrink-0 rounded-full sm:hidden ${quiet ? "bg-ink" : ACCENT_DOT[sel]}`} />
                <span className="hidden font-mono text-[16px] tabular-nums text-ink sm:block">{it.time}</span>
                <div className="min-w-0">
                  <span className="block font-mono text-[16px] tabular-nums text-ink sm:hidden">{it.time}</span>
                  <p className={`text-[16px] text-ink ${quiet ? "" : "font-semibold"}`}>{it.title}</p>
                  {it.note && <p className="mt-0.5 text-[16px] text-ink">{it.note}</p>}
                  {it.list && (
                    <ul className="mt-1.5 space-y-1">
                      {it.list.map((l) => (
                        <li key={l} className="flex gap-2 text-[16px] text-ink">
                          <span aria-hidden="true" className={`mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full ${ACCENT_DOT[sel]}`} />
                          {l}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-4 text-center">
        <p className="text-[16px] text-ink">The approved five-day timetable, as one page.</p>
        <a
          href={PROGRAMME_URL}
          download
          className="btn-outline inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg px-6 py-3.5 text-[16px] font-medium"
        >
          Download the programme (PDF) <span aria-hidden="true" className="text-[12px]">↓</span>
        </a>
      </div>
    </div>
  );
}
