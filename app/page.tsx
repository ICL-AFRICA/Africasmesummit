import Link from "next/link";
import Btn from "@/components/Btn";
import TicketBtn from "@/components/TicketBtn";
import StickyBar from "@/components/StickyBar";
import TicketTicker from "@/components/TicketTicker";
import SummitCountdownBadge from "@/components/SummitCountdownBadge";
import Countdown from "@/components/Countdown";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import VenueHoverButton from "@/components/VenueHoverButton";
import Reveal from "@/components/Reveal";
import HeroVideo from "@/components/HeroVideo";
import EdgeMosaic from "@/components/EdgeMosaic";
import { HEADLINE, HOME_FIGURES, HOST_FIGURE, figure, figureCredit } from "@/lib/africa-data";
import RoadToTimeline from "@/components/RoadToTimeline";
import TicketSignupForm from "@/components/TicketSignupForm";
import {
  EVENT, FAQ, PARTNERS, PARTNER_LINE, PHOTOS, NEXT_SUMMIT, SUMMIT_PHOTOS, VENUE_SHORT,
  AWARDS_2026, VOICES_2026, COMMITMENTS_2026, PLAN_2026_2030, DATE_LONG,
  TICKETS_2027, EARLY_BIRD_SAVING_2027, usdFromKes, USD_NOTE,
  KEYNOTES, SPEAKERS, TRACKS, AGENDA, PROGRAMME_URL, PROGRAMME_MOMENTS, HOME_CHAPTERS,
} from "@/lib/event";

/**
 * The homepage, restructured 8 November 2026 as one spoken story, so that
 * someone can open it in a meeting and talk it through from the top:
 *
 *   01 What, when, where   the trailer, the headline, the date, the venue
 *   02 Who is behind it    the partner logos, directly under the trailer
 *   03 Why it matters      the figures, what you take home, proof from 2026
 *   04 Who is on stage     keynote speakers, then the panel
 *   05 What happens        the six tracks, how the day runs, the programme PDF
 *   06 Where               the venue, and last year in the same room
 *   07 How much            the two ticket prices, and the other ways to take part
 *   08 When to act         the countdown, the road to 2027, the sign-up form
 *
 * then the questions and a close. The words for each chapter's heading live
 * in HOME_CHAPTERS (lib/event.ts). Every ticket button follows the
 * TICKETING_OPEN switch. The Africa-map hero is archived in /archive.
 */

/* Section heading: mono eyebrow, then the line. */
function Head({ n, eyebrow, children, center = false, dark = false }: {
  n?: string; eyebrow: string; children: React.ReactNode; center?: boolean; dark?: boolean;
}) {
  return (
    <div className={center ? "text-center" : ""}>
      <p className={`eyebrow mb-5 ${dark ? "text-white" : "text-ink/45"}`}>{n ? `${n} · ${eyebrow}` : eyebrow}</p>
      <h2 className={`h-lg text-4xl sm:text-5xl lg:text-[3.4rem] ${dark ? "text-white" : "text-ink"} ${center ? "mx-auto max-w-3xl" : "max-w-3xl"}`}>
        {children}
      </h2>
    </div>
  );
}

const ICON = { width: 30, height: 30, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

/* The four benefits under the hero (copy verbatim from ICL's brief). Line
   icons drawn to one grid: 24px, 1.5 stroke, round caps. */
const VALUE_PROPS = [
  {
    title: "Grow Your Business",
    body: "Access new markets, partners and opportunities.",
    icon: <svg {...ICON}><path d="M4 20h16" /><rect x="5" y="13" width="3" height="7" /><rect x="10.500" y="10" width="3" height="10" /><rect x="16" y="7" width="3" height="13" /><path d="M5 9l5-4 3 2 6-4" /><path d="M16 3h3v3" /></svg>,
  },
  {
    title: "Meet Investors",
    body: "Connect with capital and strategic partners.",
    icon: <svg {...ICON}><path d="m11 17 2 2a1 1 0 1 0 3-3" /><path d="m14 14 2.500 2.500a1 1 0 1 0 3-3l-3.880-3.880a3 3 0 0 0-4.240 0l-.88.88a1 1 0 1 1-3-3l2.810-2.810a5.790 5.790 0 0 1 7.060-.87l.47.28a2 2 0 0 0 1.420.25L21 4" /><path d="m21 3 1 11h-2" /><path d="M3 3 2 14l6.500 6.500a1 1 0 1 0 3-3" /><path d="M3 4h8" /></svg>,
  },
  {
    title: "Share Ideas",
    body: "Learn from industry leaders and innovators.",
    icon: <svg {...ICON}><path d="M15 14c.2-1 .7-1.700 1.500-2.500 1-.9 1.500-2.200 1.500-3.500A6 6 0 0 0 6 8c0 1 .2 2.200 1.500 3.500.7.7 1.300 1.500 1.500 2.500" /><path d="M9 18h6" /><path d="M10 21h4" /></svg>,
  },
  {
    title: "Build Lasting Networks",
    body: "Be part of a vibrant African business community.",
    icon: <svg {...ICON}><circle cx="12" cy="5.500" r="2.500" /><circle cx="5.500" cy="17.500" r="2.500" /><circle cx="18.500" cy="17.500" r="2.500" /><path d="M10.500 7.800 6.600 15.200M13.500 7.800l3.900 7.400M8 17.500h8" /></svg>,
  },
] as const;

/* Accent for the six track numbers: three of the four brand colours in
   rotation. Clay is left out on purpose — it is reserved for deadlines. */
const TRACK_ACCENT = ["bg-marigold text-ink", "bg-indigo text-white", "bg-palm text-ink"] as const;

const TAKE_PART = [
  { href: "/exhibit", title: "Exhibit", body: "Put your product in front of the buyers, investors and government officials in the room." },
  { href: "/partner", title: "Partner", body: "Back the summit and the plan it launches — with your name where the delegates look." },
  { href: "/contact", title: "Propose a session", body: "Have a lesson Africa's small businesses should hear? Tell us what you would bring." },
] as const;

export default function Page() {
  const award = AWARDS_2026[0];
  const voice = VOICES_2026[0];
  const C = HOME_CHAPTERS;
  const stageCount = KEYNOTES.length + SPEAKERS.length;
  // The day's headline moments, looked up in the running order by time so a
  // re-timed programme can never show a time that no longer exists.
  const moments = PROGRAMME_MOMENTS.filter((m) => AGENDA.some((a) => a.time === m.time));
  return (
    <>
      <StickyBar mobileOnly />
      <TicketTicker />
      <SummitCountdownBadge afterHero />

      <SiteHeader variant="glass" current="/" />

      <main>
        {/* ── 01 · What, when, where: the trailer ───────────────────────
            The glass navigation is position:fixed and out of the flow, so
            this section starts at the very top edge. Layers, back to front:
            the trailer (muted, looping, poster as fallback); a navy wash; a
            centred darkening behind the text; a vignette; the faint gold
            edge mosaic; then the content, centred. */}
        <section className="relative isolate min-h-[100svh] overflow-hidden bg-ink lg:h-[100svh] lg:min-h-[40rem] lg:max-h-[60rem]">
          <HeroVideo cinema />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(10,12,42,0.6) 0%, rgba(12,14,46,0.5) 45%, rgba(12,14,46,0.62) 100%)" }} />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(60% 55% at 50% 50%, rgba(10,12,40,0.7) 0%, rgba(10,12,40,0.3) 100%)" }} />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(120% 90% at 50% 45%, rgba(6,8,30,0) 55%, rgba(6,8,30,0.55) 100%)" }} />
          <EdgeMosaic />

          <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-5xl flex-col items-center justify-center px-5 pb-16 pt-28 text-center sm:px-8 lg:h-full lg:min-h-0 lg:pb-14 lg:pt-24">
            <p className="hero-rise text-[16px] font-semibold uppercase tracking-[0.2em] text-gold sm:tracking-[0.3em]">
              Connect <span aria-hidden="true">•</span> Invest <span aria-hidden="true">•</span> Grow
            </p>
            <h1 className="hero-rise hero-serif mt-4 text-[clamp(2.9rem,12vw,4.5rem)] text-white md:text-[clamp(3rem,7.4vw,6.5rem)]" style={{ ["--d" as string]: "120ms" }}>
              <span className="block">Africa SME</span>
              <span className="block">Summit <span className="text-gold">{NEXT_SUMMIT.year}</span></span>
            </h1>
            <p className="hero-rise mt-6 max-w-[34rem] text-[19px] leading-snug text-white sm:text-[22px]" style={{ ["--d" as string]: "240ms" }}>
              {NEXT_SUMMIT.tagline}
            </p>
            <p className="hero-rise mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-[17px] text-white" style={{ ["--d" as string]: "340ms" }}>
              <span className="flex items-center gap-3">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="text-gold">
                  <rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4M8 14h.01M12 14h.01M16 14h.01M8 17.500h.01M12 17.500h.01" />
                </svg>
                {NEXT_SUMMIT.label}
              </span>
              <span aria-hidden="true" className="hidden h-6 w-px bg-white sm:block"></span>
              <span className="flex items-center gap-3">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="text-gold">
                  <path d="M12 21s7-6.200 7-11.500A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21z" /><circle cx="12" cy="9.500" r="2.500" />
                </svg>
                {NEXT_SUMMIT.venue}, {NEXT_SUMMIT.place}
              </span>
            </p>
            <div className="hero-rise mt-9 flex flex-wrap items-center justify-center gap-4" style={{ ["--d" as string]: "440ms" }}>
              <TicketBtn tone="gold" className="rounded-full px-8 text-[18px] font-semibold" />
              <VenueHoverButton
                images={SUMMIT_PHOTOS.slice(0, 5).map((p) => ({ src: p.thumb, alt: p.alt }))}
                href="/2026"
                tag="Recap"
                label={String(EVENT.year)}
              />
            </div>
          </div>
        </section>

        {/* ── 02 · Who is behind it: partner logos, directly under the trailer ── */}
        <section id="partners" aria-label="Partners" className="scroll-mt-24 bg-card">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
            <Reveal className="mx-auto max-w-3xl text-center">
              <p className="eyebrow mb-4 text-ink/45">{C.who.n} · {C.who.eyebrow}</p>
              <h2 className="h-lg text-3xl sm:text-4xl">{C.who.title}</h2>
              <p className="lede mt-4 text-[18px] text-ink/70">{PARTNER_LINE}</p>
            </Reveal>
            <ul className="mx-auto mt-10 grid max-w-6xl grid-cols-2 items-center gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
              {PARTNERS.map((p) => (
                <li key={p.name} className="flex h-24 items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.logo} alt={p.name} width={400} height={192} loading="lazy" decoding="async" className="h-auto w-full max-w-[190px] object-contain" />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── 03 · Why it matters ──────────────────────────────────────── */}
        <section id="about" className="scroll-mt-24 border-t border-rule bg-paper tint-marigold">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
            <Reveal className="text-center">
              <p className="eyebrow mb-6 text-ink/45">{C.why.n} · {C.why.eyebrow}</p>
              <h2 className="h-lg mx-auto max-w-4xl text-4xl sm:text-6xl lg:text-[4.2rem]">
                {figure(HEADLINE).value} businesses.<br />One of them is yours.
              </h2>
              <p className="lede mx-auto mt-6 max-w-3xl text-[18px] text-ink/70">{C.why.lede}</p>
            </Reveal>
            {/* Every figure below is read from lib/africa-data.ts, with its
                source and year printed under it. To update one, edit that file. */}
            <div className="mx-auto mt-14 grid max-w-6xl gap-x-8 gap-y-9 text-left sm:grid-cols-2 lg:grid-cols-4">
              {HOME_FIGURES.map((id) => {
                const f = figure(id);
                return (
                  <Reveal key={id} as="div" className="border-t-2 border-ink pt-5">
                    <p className="h-lg text-4xl text-ink sm:text-[2.6rem]">{f.value}</p>
                    <p className="mt-2 text-[17px] leading-snug text-ink">{f.label}</p>
                    <p className="mt-3 text-[16px] leading-snug text-ink/70">
                      {f.scope}.{" "}
                      <a href={f.url} target="_blank" rel="noopener noreferrer" className="underline decoration-ink/40 decoration-1 underline-offset-4 hover:decoration-ink">
                        {figureCredit(f)}
                      </a>
                    </p>
                  </Reveal>
                );
              })}
            </div>
            <p className="mx-auto mt-9 max-w-6xl text-[16px] leading-snug text-ink/70">
              Host country, for scale: {figure(HOST_FIGURE).value} {figure(HOST_FIGURE).label} in Kenya.{" "}
              <a href={figure(HOST_FIGURE).url} target="_blank" rel="noopener noreferrer" className="underline decoration-ink/40 decoration-1 underline-offset-4 hover:decoration-ink">
                {figureCredit(figure(HOST_FIGURE))}
              </a>
            </p>

            {/* What you take home: the four benefits. */}
            <div className="mx-auto mt-20 max-w-6xl">
              <p className="eyebrow mb-6 text-ink/45">What you take home</p>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {VALUE_PROPS.map((v, i) => (
                  <Reveal key={v.title} delay={i * 70} className="benefit panel-card flex h-full flex-col bg-card p-7">
                    <span className="benefit-icon flex h-[60px] w-[60px] flex-none items-center justify-center rounded-full border-[1.5px] border-gold text-gold">{v.icon}</span>
                    <h3 className="h-sm mt-5 text-[20px] font-semibold text-ink">{v.title}</h3>
                    <p className="mt-2 text-[16px] leading-snug text-ink/80">{v.body}</p>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Proof from 2026. */}
            <div className="mx-auto mt-20 max-w-6xl">
              <p className="eyebrow mb-3 text-ink/45">Proof from {EVENT.year}</p>
              <p className="lede max-w-2xl text-[18px] text-ink/70">
                {DATE_LONG}, {EVENT.venue}, {VENUE_SHORT}: an awards stage, {KEYNOTES.length} keynote voices and
                six commitments from county, industry and academia.
              </p>
              <div className="mt-8 grid gap-5 lg:grid-cols-3">
                <Reveal className="panel-card flex flex-col bg-ink p-7 text-white sm:p-8">
                  <p className="eyebrow text-marigold">{award.place} · Awards</p>
                  <h3 className="h-sm mt-4 text-3xl text-white">{award.brand}</h3>
                  <p className="mt-1 text-[16px] text-white">{award.who}</p>
                  <p className="mt-5 flex-1 text-[16px] leading-relaxed text-white">{award.line}</p>
                  <p className="mt-5 text-[16px] text-white">
                    Second: {AWARDS_2026[1].brand}. Third: {AWARDS_2026[2].brand}.
                  </p>
                </Reveal>
                <Reveal delay={80} className="panel-card flex flex-col bg-ink p-7 text-white sm:p-8">
                  <p className="eyebrow text-marigold">In their words</p>
                  <blockquote className="h-sm mt-4 flex-1 text-2xl leading-snug text-white">
                    &ldquo;{voice.quote}&rdquo;
                  </blockquote>
                  <p className="mt-6 border-t border-line pt-4 text-[16px] text-white">
                    <span className="font-semibold">{voice.name}</span><br />{voice.role}
                  </p>
                </Reveal>
                <Reveal delay={160} className="panel-card flex flex-col bg-ink p-7 text-white sm:p-8">
                  <p className="eyebrow text-marigold">What was agreed</p>
                  <h3 className="h-sm mt-4 text-3xl text-white">{COMMITMENTS_2026.length} commitments</h3>
                  <ul className="mt-5 flex-1 space-y-3">
                    {COMMITMENTS_2026.slice(0, 3).map((c) => (
                      <li key={c.what} className="flex gap-3 text-[16px] leading-snug text-white">
                        <span aria-hidden="true" className="flex-none text-marigold">✓</span>{c.what}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 text-[16px] text-white">…and {COMMITMENTS_2026.length - 3} more.</p>
                </Reveal>
              </div>
              <div className="mt-8">
                <Btn href="/2026" internal tone="outline">Read the full {EVENT.year} recap</Btn>
              </div>
            </div>
          </div>
        </section>

        {/* ── 04 · Who is on stage ─────────────────────────────────────── */}
        <section id="speakers" className="scroll-mt-24 bg-ink tint-clay">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
            <Reveal>
              <Head n={C.speakers.n} eyebrow={`${C.speakers.eyebrow} · ${EVENT.year} line-up`} dark>{C.speakers.title}</Head>
              <p className="lede mt-6 max-w-2xl text-[18px] text-white">{C.speakers.lede}</p>
            </Reveal>
            <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
              {KEYNOTES.map((k, i) => (
                <Reveal key={k.slug} delay={(i % 4) * 70}>
                  <Link href={`/speakers/#${k.slug}`} className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                    <span className="portrait-tint block aspect-[4/5] overflow-hidden rounded-xl bg-raise">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={k.photo} alt={k.name} loading="lazy" decoding="async" className="portrait h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                    </span>
                    <span className="mt-4 block text-[19px] font-semibold leading-snug text-white">{k.name}</span>
                    <span className="mt-1 block text-[16px] leading-snug text-white">{k.role}</span>
                    <span className="block text-[16px] leading-snug text-white">{k.org}</span>
                  </Link>
                </Reveal>
              ))}
              {/* The eighth tile: the panel speakers, with a way to meet them all. */}
              <Reveal delay={210}>
                <Link href="/speakers" className="group flex h-full min-h-[18rem] flex-col justify-between rounded-xl border border-line bg-raise p-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                  <span className="flex -space-x-3" aria-hidden="true">
                    {PHOTOS.speakers.slice(0, 5).map((src) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img key={src} src={src} alt="" loading="lazy" decoding="async" className="h-12 w-12 rounded-full border-2 border-raise object-cover" />
                    ))}
                  </span>
                  <span>
                    <span className="h-lg block text-4xl text-white">{SPEAKERS.length}</span>
                    <span className="mt-2 block text-[18px] leading-snug text-white">panel speakers across the six tracks, from banks and universities to founders.</span>
                    <span className="btn-glass mt-6 inline-flex items-center gap-2 rounded-lg px-5 py-3 text-[16px] font-medium">
                      Meet all {stageCount} <span aria-hidden="true" className="text-[12px]">→</span>
                    </span>
                  </span>
                </Link>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ── 05 · What happens: tracks, the day, the programme ─────────── */}
        <section id="agenda" className="scroll-mt-24 bg-paper tint-indigo">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
            <Reveal>
              <Head n={C.programme.n} eyebrow={C.programme.eyebrow}>{C.programme.title}</Head>
              <p className="lede mt-6 max-w-2xl text-[18px] text-ink/70">{C.programme.lede}</p>
            </Reveal>
            {/* Track anchors on /tracks are positional (#track-1…6), so the
                link is built from the array index, never from a slug. */}
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {TRACKS.map((t, i) => (
                <Reveal key={t.slug} delay={(i % 3) * 70}>
                  <Link href={`/tracks/#track-${i + 1}`} className="panel-card block h-full bg-card p-7 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">
                    <span className={`inline-flex h-11 w-11 items-center justify-center rounded-full font-mono text-[16px] font-semibold ${TRACK_ACCENT[i % TRACK_ACCENT.length]}`}>{t.n}</span>
                    <h3 className="h-sm mt-5 text-[22px] font-semibold text-ink">{t.name}</h3>
                    <p className="mt-3 text-[16px] leading-snug text-ink/80">{t.line}</p>
                    <p className="mt-5 text-[16px] font-medium text-ink">See the track <span aria-hidden="true">→</span></p>
                  </Link>
                </Reveal>
              ))}
            </div>

            <div className="mt-16 grid items-start gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
              <Reveal>
                <h3 className="h-lg text-3xl sm:text-4xl">{C.programme.dayTitle}</h3>
                <p className="lede mt-3 max-w-xl text-[17px] text-ink/70">{C.programme.dayLede}</p>
                <ol className="mt-8 border-l-2 border-rule">
                  {moments.map((m, i) => (
                    <li key={m.time} className="relative flex items-baseline gap-5 py-3 pl-6">
                      <span aria-hidden="true" className={`absolute -left-[7px] top-[1.15rem] h-3 w-3 rounded-full ${["bg-marigold", "bg-indigo", "bg-palm"][i % 3]}`} />
                      <span className="w-14 flex-none font-mono text-[16px] tabular-nums text-ink">{m.time}</span>
                      <span className="text-[17px] text-ink">{m.label}</span>
                    </li>
                  ))}
                </ol>
              </Reveal>
              <Reveal delay={100} className="panel-card bg-card p-8 sm:p-10">
                <p className="eyebrow text-ink/45">The full programme</p>
                <p className="h-sm mt-4 text-[24px] leading-snug text-ink">Every session, every facilitator, on one document you can share.</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href={PROGRAMME_URL} download className="btn-navy inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg px-6 py-3.5 text-[16px] font-medium">
                    {C.programme.download} <span aria-hidden="true" className="text-[12px]">↓</span>
                  </a>
                  <Btn href="/tracks" internal tone="outline">Explore the tracks</Btn>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ── 06 · Where ───────────────────────────────────────────────── */}
        <section id="venue" className="scroll-mt-24 border-t border-rule bg-paper tint-palm">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1fr_1.2fr]">
            <Reveal>
              <Head n={C.where.n} eyebrow={C.where.eyebrow}>{NEXT_SUMMIT.venue}, Nairobi.</Head>
              <p className="lede mt-6 max-w-lg text-[18px] text-ink/70">
                The summit returns on {NEXT_SUMMIT.label} to {EVENT.venue}, {EVENT.venueDetail},
                where the 2026 summit was held.
              </p>
            </Reveal>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {PHOTOS.venue.slice(0, 3).map((p, i) => (
                <Reveal key={p.src} delay={i * 90} className={i === 0 ? "col-span-2" : ""}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.src} alt={p.alt} loading="lazy" decoding="async" className={`w-full rounded-xl object-cover ${i === 0 ? "aspect-[16/8]" : "aspect-[4/3]"}`} />
                </Reveal>
              ))}
            </div>
          </div>
          <div className="bg-ink">
            <div className="mx-auto max-w-6xl px-5 pb-16 pt-12 sm:px-8">
              <Reveal>
                <p className="eyebrow mb-5 text-white">The same room, {EVENT.year}</p>
              </Reveal>
              <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-6">
                {SUMMIT_PHOTOS.slice(0, 6).map((p, i) => (
                  <Reveal key={p.src} delay={i * 50}>
                    <Link href="/2026" className="block aspect-[3/2] overflow-hidden rounded-xl bg-raise transition-transform duration-300 hover:scale-[1.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.thumb} alt={p.alt} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                    </Link>
                  </Reveal>
                ))}
              </div>
              <div className="mt-8">
                <Btn href="/2026" internal tone="onDark">See all {SUMMIT_PHOTOS.length} photos</Btn>
              </div>
            </div>
          </div>
        </section>

        {/* ── 07 · How much ────────────────────────────────────────────── */}
        {/* Planned prices only: nothing is on sale yet (TICKETING_OPEN in
            lib/event.ts), so both buttons go to the sign-up form. No closing
            date is shown for the early bird because none has been announced.
            Prices live in TICKETS_2027. */}
        <section id="tickets" className="scroll-mt-24 bg-paper tint-indigo">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
            <Reveal className="text-center" as="div">
              <p className="eyebrow mb-5 text-ink/45">{C.price.n} · {C.price.eyebrow} · {NEXT_SUMMIT.year}</p>
              <h2 className="h-lg mx-auto max-w-2xl text-4xl sm:text-5xl">
                Book early and save KES {EARLY_BIRD_SAVING_2027.toLocaleString("en-US")}
              </h2>
              <p className="lede mx-auto mt-6 max-w-xl text-[18px] text-ink/70">
                Planned delegate prices for {NEXT_SUMMIT.label}. Choose a ticket below and an Africa SME Summit associate will reach out to complete your booking.
              </p>
            </Reveal>
            <div className="mx-auto mt-14 grid max-w-4xl gap-6 md:grid-cols-2 lg:gap-8">
              {TICKETS_2027.map((t, i) => (
                <Reveal
                  key={t.tier}
                  as="div"
                  delay={i * 90}
                  className={`panel-card flex flex-col p-8 sm:p-10 ${t.urgent ? "bg-ink text-white" : "bg-card"}`}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <p className={`eyebrow ${t.urgent ? "text-marigold" : "text-ink/45"}`}>{t.tier}</p>
                    <p className={`font-mono text-[12px] font-semibold ${t.urgent ? "text-marigold" : "text-ink/45"}`}>{t.note}</p>
                  </div>
                  <p className={`h-lg mt-6 text-5xl ${t.urgent ? "text-white" : "text-ink"}`}>
                    <span className="mr-2 align-top text-lg font-normal">{t.currency}</span>
                    {t.price}
                  </p>
                  <p className={`mt-2 text-[16px] ${t.urgent ? "text-white" : "text-ink/70"}`}>≈ {usdFromKes(t.price)}</p>
                  <ul className={`mt-8 space-y-3 border-t pt-6 ${t.urgent ? "border-line" : "border-rule"}`}>
                    {t.includes.map((inc) => (
                      <li key={inc} className={`flex gap-3 text-[16px] ${t.urgent ? "text-white" : "text-ink/70"}`}>
                        <span className={t.urgent ? "text-marigold" : "text-ink/35"}>✓</span>
                        {inc}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-9">
                    <Link
                      href={`/?ticket=${t.slug}#updates`}
                      className={`inline-flex w-full justify-center rounded-lg px-6 py-3.5 text-[16px] font-medium ${t.urgent ? "btn-gold" : "btn-navy"}`}
                    >
                      Choose {t.tier.toLowerCase()}
                    </Link>
                  </div>
                </Reveal>
              ))}
            </div>
            <p className="mt-8 text-center text-[16px] text-ink/60">{USD_NOTE}</p>

            {/* The other ways to be in the room. */}
            <div className="mx-auto mt-16 max-w-6xl">
              <p className="eyebrow mb-5 text-ink/45">Or take part another way</p>
              <div className="grid gap-4 md:grid-cols-3">
                {TAKE_PART.map((t, i) => (
                  <Reveal key={t.href} delay={i * 80}>
                    <Link href={t.href} className="panel-card block h-full bg-card p-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">
                      <h3 className="h-sm text-[22px] font-semibold text-ink">{t.title} →</h3>
                      <p className="mt-3 text-[16px] leading-snug text-ink/80">{t.body}</p>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── 08 · When to act ─────────────────────────────────────────── */}
        <section id="when" className="scroll-mt-24 bg-ink tint-marigold">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
            <Reveal className="text-center">
              <Head n={C.when.n} eyebrow={C.when.eyebrow} center dark>{C.when.title}</Head>
              <p className="h-lg mt-8 text-4xl text-gold sm:text-5xl">{NEXT_SUMMIT.label}</p>
              <p className="mt-2 text-[18px] text-white">{NEXT_SUMMIT.venue}, {NEXT_SUMMIT.place}</p>
            </Reveal>
            <div className="mt-10 flex justify-center">
              <Countdown
                tone="dark"
                target={NEXT_SUMMIT.starts}
                activeLabel={`Until ${EVENT.name} ${NEXT_SUMMIT.year}`}
                endedLabel="The summit is under way."
              />
            </div>
            {!NEXT_SUMMIT.dateConfirmed && (
              <p className="mx-auto mt-5 max-w-md text-center text-[16px] text-white">
                Counting to the start of {NEXT_SUMMIT.label}. The exact date is still to be announced.
              </p>
            )}

            <Reveal className="mt-20">
              <p className="eyebrow mb-4 text-white">The road to {NEXT_SUMMIT.year}</p>
              <p className="lede max-w-2xl text-[18px] text-white">
                {PLAN_2026_2030.name}. {PLAN_2026_2030.aim} {NEXT_SUMMIT.label} is where the plan launches.
              </p>
            </Reveal>
            <Reveal className="mt-12"><RoadToTimeline /></Reveal>

            <div id="updates" className="mt-24 grid scroll-mt-24 gap-12 border-t border-line pt-16 lg:grid-cols-2">
              <Reveal>
                <Head eyebrow="Register" dark>Register for {NEXT_SUMMIT.year}.</Head>
                <p className="lede mt-6 max-w-lg text-[18px] text-white">
                  Tell us who you are, pick the tracks you care about and choose a ticket. You will see
                  your price straight away, and an Africa SME Summit associate will reach out to complete
                  your booking. We will also send you the date and tell you when tickets open.
                </p>
              </Reveal>
              <Reveal delay={100}>
                <TicketSignupForm />
              </Reveal>
            </div>
          </div>
        </section>

        {/* ── FAQ ──────────────────────────────────────────────────────── */}
        <section id="faq" className="bg-paper tint-marigold">
          <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
            <Reveal><Head eyebrow="Questions">What people ask</Head></Reveal>
            <dl className="mt-14 grid gap-x-16 border-t border-rule sm:grid-cols-2">
              {FAQ.map((f, i) => (
                <Reveal key={f.q} as="div" delay={Math.min(i, 5) * 60} className="border-b border-rule py-6">
                  <dt className="h-sm text-[18px]">{f.q}</dt>
                  <dd className="lede mt-2 text-[16px] text-ink/65">{f.a}</dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </section>

        {/* ── Close ────────────────────────────────────────────────────── */}
        <section className="bg-ink tint-clay">
          <div className="mx-auto max-w-6xl px-5 pb-16 pt-24 text-center sm:px-8">
            <Reveal>
              <h2 className="h-lg mx-auto max-w-3xl text-4xl text-white sm:text-6xl">
                One day. One room. Bring the business.
              </h2>
              <p className="lede mt-6 text-white">
                {NEXT_SUMMIT.label} · <span className="venue-float">{NEXT_SUMMIT.venue}</span>, {VENUE_SHORT}
              </p>
            </Reveal>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <TicketBtn tone="gold" />
              <Btn href="/exhibit" tone="onDark" internal>Exhibit</Btn>
            </div>
          </div>
          <div className="overflow-hidden border-t border-line">
            <p className="outline-type select-none whitespace-nowrap py-8 text-center text-[10vw] leading-[1.05]">
              #SMESUMMITKE
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
