import Link from "next/link";
import Btn from "@/components/Btn";
import TicketBtn from "@/components/TicketBtn";
import TikoHubBtn from "@/components/TikoHubBtn";
import HeroVideo from "@/components/HeroVideo";
import StickyBar from "@/components/StickyBar";
import TicketTicker from "@/components/TicketTicker";
import SummitCountdownBadge from "@/components/SummitCountdownBadge";
import Countdown from "@/components/Countdown";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import VenueHoverButton from "@/components/VenueHoverButton";
import Reveal from "@/components/Reveal";
import Timetable from "@/components/Timetable";
import TicketSignupForm from "@/components/TicketSignupForm";
import { HEADLINE, figure } from "@/lib/africa-data";
import {
  EVENT, VENUE_SHORT, SPEAKERS, TRACKS, PATHS, FAQ, PARTNERS, PHOTOS, REASONS,
  SPEAKER_COUNT_CAP, KEYNOTES_2027, KEYNOTE_SUMMARY, NEXT_SUMMIT, SUMMIT_PHOTOS,
  TICKETS_2027, passPrice, programmeSpanLabel,
} from "@/lib/event";

/**
 * The homepage, returned on 26 November 2026 (at the CEO's request) to the
 * section order it had before the summit, filled with 2027 details:
 *
 *   hero → statement → keynote speakers → panel speaker wall → agenda →
 *   six tracks → three paths → five reasons → tickets → sign-up → partners →
 *   questions → close
 *
 * The sign-up form is the one section the old page did not have: every
 * Register button on the site goes to #updates, so it sits right after the
 * tickets. The eight-chapter "one story" version is kept in
 * archive/homepage-story. Speakers, the running order and the partner strip
 * are the 2026 ones and are labelled as such; prices, date and buttons are
 * 2027 and follow TICKETING_OPEN in lib/event.ts.
 */

/* Section heading: mono eyebrow, then the line. */
function Head({ eyebrow, children, center = false, dark = false }: {
  eyebrow: string; children: React.ReactNode; center?: boolean; dark?: boolean;
}) {
  return (
    <div className={center ? "text-center" : ""}>
      <p className={`eyebrow mb-5 ${dark ? "text-white" : "text-ink/45"}`}>{eyebrow}</p>
      <h2 className={`h-lg text-4xl sm:text-5xl lg:text-[3.4rem] ${dark ? "text-white" : "text-ink"} ${center ? "mx-auto max-w-3xl" : "max-w-3xl"}`}>
        {children}
      </h2>
    </div>
  );
}

/* Track accents: marigold, indigo and palm in rotation. Clay is left out on
   purpose — it is reserved for deadlines. Whole class strings, never built
   with template literals, so Tailwind can see them. */
/* Pass accents, in rotation: marigold, indigo, palm. Bars and ticks only. */
const PASS_BAR = ["bg-marigold", "bg-indigo", "bg-palm"] as const;
const PASS_TICK = ["text-marigold-t", "text-indigo-t", "text-palm-t"] as const;

const TRACK_TEXT = ["text-marigold", "text-indigo", "text-palm", "text-marigold", "text-indigo", "text-palm"] as const;
const TRACK_HOVER = [
  "border-line hover:border-marigold",
  "border-line hover:border-indigo",
  "border-line hover:border-palm",
  "border-line hover:border-marigold",
  "border-line hover:border-indigo",
  "border-line hover:border-palm",
] as const;

export default function Page() {
  return (
    <>
      <StickyBar mobileOnly />
      <TicketTicker />
      <SummitCountdownBadge afterHero />

      <SiteHeader variant="glass" current="/" />

      <main>
        {/* ── Hero: the trailer fills the whole first screen ──────────── */}
        <section className="relative bg-ink">
          <div className="relative h-[100svh] min-h-[640px] w-full overflow-hidden">
            <HeroVideo />
            <div className="absolute inset-x-0 bottom-0">
              <div className="mx-auto max-w-[1600px] px-5 pb-10 sm:px-8 sm:pb-14">
                <h1 className="h-xl text-[15vw] text-white sm:text-[9vw] lg:text-[7.5rem]">
                  {`${EVENT.name} ${NEXT_SUMMIT.year}`.split(" ").map((word, i) => (
                    <span key={word + i} className="hero-word" style={{ animationDelay: `${i * 140}ms` }}>
                      {word}
                    </span>
                  ))}
                </h1>
              </div>
            </div>
          </div>
          <div className="border-t border-line">
            <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-3 px-5 py-4 text-[16px] text-white sm:px-8">
              <p>{NEXT_SUMMIT.label} · {NEXT_SUMMIT.venue}, {NEXT_SUMMIT.place}</p>
              <div className="flex flex-wrap items-center gap-4">
                <VenueHoverButton
                  images={SUMMIT_PHOTOS.slice(0, 5).map((p) => ({ src: p.thumb, alt: p.alt }))}
                  href="/2026"
                  tag="Recap"
                  label={String(EVENT.year)}
                />
                <TikoHubBtn tone="onDark" />
                <TicketBtn tone="gold" />
              </div>
            </div>
          </div>
        </section>

        {/* ── The statement ─────────────────────────────────────────────── */}
        {/* Compact two-column block: the claim and the countdown on the left,
            the one-sentence purpose and the three actions on the right. */}
        <section className="bg-card tint-marigold">
          <div className="mx-auto grid max-w-[1600px] items-center gap-10 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
            <Reveal>
              <p className="eyebrow mb-4 flex items-center gap-3 text-ink/45">
                <span aria-hidden="true" className="inline-block h-2 w-2 rounded-full bg-marigold" />
                One day · {NEXT_SUMMIT.label}
              </p>
              <h2 className="h-lg text-4xl sm:text-5xl lg:text-[3.6rem]">
                {figure(HEADLINE).value} businesses.<br />One of them is yours.
              </h2>
              <div className="mt-7">
                <Countdown
                  tone="light"
                  target={NEXT_SUMMIT.starts}
                  activeLabel={`Until ${EVENT.name} ${NEXT_SUMMIT.year}`}
                  endedLabel="The summit is under way."
                />
              </div>
            </Reveal>
            <Reveal delay={100} className="border-l-2 border-marigold pl-6 sm:pl-8">
              <p className="lede text-[18px] text-ink/80">{NEXT_SUMMIT.purposeShort}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <TicketBtn />
                <Btn href="/exhibit" tone="outline" internal>Exhibit</Btn>
                <Btn href="/partner" tone="outline" internal>Partner with us</Btn>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ── Keynote speakers ──────────────────────────────────────────── */}
        <section className="border-t border-rule bg-card tint-clay">
          <div className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 sm:py-24">
            <Reveal className="mb-14 text-center" as="div">
              <p className="eyebrow mb-5 text-ink/45">Keynote · {NEXT_SUMMIT.year} line-up</p>
              <h2 className="h-lg mx-auto max-w-2xl text-4xl sm:text-5xl">Before the tracks open</h2>
              <p className="lede mx-auto mt-5 max-w-2xl text-[16px] text-ink/70">
                {KEYNOTE_SUMMARY} &mdash; setting the tone before the tracks open.
              </p>
            </Reveal>
            <div className="mx-auto grid max-w-5xl gap-12 sm:grid-cols-3">
              {KEYNOTES_2027.map((k, i) => (
                <Reveal key={k.slug} delay={Math.min(i, 5) * 80}>
                  <div className="keynote-frame portrait-tint aspect-[4/5] overflow-hidden bg-raise">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={k.photo} alt={k.name} loading="lazy" decoding="async" className="portrait h-full w-full object-cover" />
                  </div>
                  <p className="eyebrow mb-2 mt-5 text-ink/45">{k.label}</p>
                  <h3 className="h-sm text-2xl">{k.name}</h3>
                  {k.role && <p className="mt-2 text-[16px] text-ink/70">{k.role}</p>}
                  {k.org && <p className="text-[16px] font-medium text-ink">{k.org}</p>}
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── Speaker wall: every panel speaker ─────────────────────────── */}
        <section id="speakers" className="bg-ink tint-indigo">
          <div className="mx-auto max-w-[1600px] px-5 pb-14 pt-24 text-center sm:px-8">
            <Reveal>
              <p className="eyebrow mb-5 text-white">On stage · {EVENT.year} line-up</p>
              <h2 className="h-lg text-4xl text-white sm:text-5xl">The people you came to meet</h2>
              <p className="lede mx-auto mt-5 max-w-xl text-[16px] text-white">
                {SPEAKER_COUNT_CAP} panel speakers across six tracks, one day.
              </p>
            </Reveal>
          </div>
          <div className="mx-auto max-w-[1600px] px-5 pb-16 sm:px-8">
            <div className="grid grid-cols-2 gap-x-6 gap-y-11 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
              {SPEAKERS.map((s, i) => (
                <Reveal key={s.slug} delay={(i % 6) * 60}>
                  <Link href={`/speakers/#${s.slug}`} className="group block" aria-label={[s.name, s.role, s.org].filter(Boolean).join(", ")}>
                    <div className="portrait-tint aspect-[4/5] overflow-hidden bg-raise">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={PHOTOS.speakers[i]} alt={s.name} loading="lazy" decoding="async" className="portrait h-full w-full object-cover" />
                    </div>
                    <p className="h-sm mt-3 text-[17px] leading-snug text-white transition-colors group-hover:text-marigold">{s.name}</p>
                    {s.role && <p className="mt-0.5 text-[16px] leading-snug text-white">{s.role}</p>}
                    <p className="text-[16px] leading-snug text-white">{s.org}</p>
                  </Link>
                </Reveal>
              ))}
            </div>
            <p className="mt-12 text-center text-[16px] text-white">
              There is room on the programme for one more —{" "}
              <Link href="/contact" className="text-marigold underline underline-offset-4 transition-colors hover:text-white">propose a session</Link>.
            </p>
          </div>
          <div className="mx-auto flex max-w-[1600px] flex-wrap justify-center gap-3 px-5 pb-16 sm:px-8">
            <Btn href="/speakers" tone="onDark" internal>View all speakers</Btn>
            <TicketBtn tone="gold" />
          </div>
        </section>

        {/* ── Programme ─────────────────────────────────────────────────── */}
        {/* The 2027 timetable: five days, a tab per day, the summit day
            (Wednesday 10 March) open first, the programme PDF under them. */}
        <section id="agenda" className="scroll-mt-24 bg-card tint-clay">
          <div className="mx-auto max-w-[1600px] px-5 py-24 sm:px-8 sm:py-28">
            <Reveal>
              <Head center eyebrow={`${programmeSpanLabel()} · Nairobi`}>Five days in Nairobi</Head>
              <p className="mx-auto mt-6 max-w-2xl text-center text-lg text-ink">
                Two days of personal and business development, the main summit on {NEXT_SUMMIT.label},
                then industry visits and a game drive in Nairobi National Park.
              </p>
            </Reveal>
            <Reveal delay={80} className="mt-10">
              <Timetable />
            </Reveal>
          </div>
        </section>

        {/* ── Tracks over a photograph ──────────────────────────────────── */}
        <section id="tracks" className="relative border-t border-line bg-ink">
          <div className="absolute inset-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={PHOTOS.floor} alt="" className="h-full w-full object-cover opacity-25" />
          </div>
          <div className="relative mx-auto max-w-[1600px] px-5 py-24 sm:px-8 sm:py-28">
            <Reveal><Head eyebrow="Six tracks" dark>Pick what your business actually needs</Head></Reveal>
            <div className="mt-14 grid gap-x-14 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {TRACKS.map((t, i) => (
                <Reveal key={t.n} delay={Math.min(i, 5) * 70} className="h-full">
                  {/* Positional anchor: /tracks renders #track-1…6 from the array index. */}
                  <Link href={`/tracks/#track-${i + 1}`} className={`panel-card group flex h-full flex-col border-t-2 bg-raise p-6 sm:p-7 ${TRACK_HOVER[i]}`}>
                    <p className={`mb-3 font-mono text-[16px] ${TRACK_TEXT[i]}`}>{t.n} · {t.time}</p>
                    <h3 className="h-sm text-lg text-white transition-colors group-hover:text-marigold">{t.name}</h3>
                    {t.line && <p className="lede mt-2.5 text-[16px] text-white">{t.line}</p>}
                    {t.who && <p className="mt-3 text-[16px] font-light text-white">{t.who}</p>}
                    <p className="mt-auto pt-5 text-[16px] text-marigold">
                      About this track{" "}
                      <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                    </p>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── Three paths ───────────────────────────────────────────────── */}
        <section id="why" className="bg-paper tint-palm">
          <div className="mx-auto max-w-[1600px] px-5 py-24 sm:px-8 sm:py-28">
            <Reveal className="text-center" as="div">
              <p className="eyebrow mb-5 text-ink/45">One day to attend</p>
              <h2 className="h-lg mx-auto max-w-2xl text-4xl sm:text-5xl">Built differently for three kinds of visitor</h2>
              <p className="lede mx-auto mt-5 max-w-xl text-[16px] text-ink/70">
                Same summit, three different reasons to be here — pick the one that
                matches why you are coming.
              </p>
            </Reveal>
            <div className="mt-14 grid gap-6 lg:grid-cols-3 lg:gap-8">
              {PATHS.map((p, i) => (
                <Reveal key={p.who} delay={i * 90} className={`panel-card flex flex-col p-8 sm:p-10 ${i === 1 ? "bg-ink text-white" : "bg-card"}`}>
                  <p className={`eyebrow ${i === 1 ? "text-marigold" : "text-ink/45"}`}>{p.who}</p>
                  <h3 className={`h-sm mt-4 text-2xl ${i === 1 ? "text-white" : "text-ink"}`}>{p.lead}</h3>
                  <p className={`lede mt-4 text-[16px] ${i === 1 ? "text-white" : "text-ink/70"}`}>{p.body}</p>
                  <ul className={`mt-7 space-y-3 border-t pt-6 ${i === 1 ? "border-line" : "border-rule"}`}>
                    {p.points.map((pt) => (
                      <li key={pt} className={`flex gap-3 text-[16px] ${i === 1 ? "text-white" : "text-ink/75"}`}>
                        <span className={i === 1 ? "text-marigold" : "text-ink/35"}>✓</span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── Five reasons ──────────────────────────────────────────────── */}
        <section className="bg-ink tint-marigold">
          <div className="mx-auto max-w-[1600px] px-5 py-24 sm:px-8 sm:py-28">
            <Reveal className="text-center" as="div">
              <p className="eyebrow mb-5 text-white">Why people give up a working day</p>
              <h2 className="h-lg text-4xl text-white sm:text-5xl">Five reasons the summit is worth it</h2>
              <p className="lede mx-auto mt-5 max-w-xl text-[16px] text-white">
                Not five features — five things people actually leave with.
              </p>
            </Reveal>
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {REASONS.map((r, i) => (
                <Reveal key={r.n} as="div" delay={i * 70} className="panel-card bg-raise p-8">
                  <p className={`font-mono text-[16px] ${TRACK_TEXT[i]}`}>{r.n}</p>
                  <h3 className="h-sm mt-4 text-lg text-white">{r.t}</h3>
                  <p className="lede mt-3 text-[16px] text-white">{r.d}</p>
                </Reveal>
              ))}
              <div className="flex items-end p-8">
                <TicketBtn tone="gold" />
              </div>
            </div>
          </div>
        </section>

        {/* ── Tickets: the confirmed 2027 passes ───────────────────────── */}
        {/* Nothing is on sale yet (TICKETING_OPEN in lib/event.ts), so each
            button goes to the sign-up form below with the pass preselected.
            Prices come from TICKETS_2027; accents rotate, clay is left out. */}
        <section id="tickets" className="scroll-mt-24 bg-paper tint-indigo">
          <div className="mx-auto max-w-[1600px] px-5 py-24 sm:px-8 sm:py-28">
            <Reveal className="text-center" as="div">
              <p className="eyebrow mb-5 text-ink/45">Passes · {NEXT_SUMMIT.year}</p>
              <h2 className="h-lg mx-auto max-w-2xl text-4xl sm:text-5xl">
                Choose your pass
              </h2>
              <p className="lede mx-auto mt-6 max-w-xl text-[18px] text-ink">
                Delegate prices for {programmeSpanLabel()}. Non-Kenyans pay in USD; Kenyan residents pay in KES.
                Choose a pass below and register, then you are taken to TikoHub to book and pay.
              </p>
            </Reveal>
            <div className="mx-auto mt-14 grid max-w-6xl gap-6 md:grid-cols-3 lg:gap-8">
              {TICKETS_2027.map((t, i) => {
                return (
                  <Reveal key={t.slug} as="div" delay={i * 90} className="panel-card relative flex flex-col overflow-hidden bg-card p-8 sm:p-10">
                    <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-1.5 ${PASS_BAR[i % PASS_BAR.length]}`} />
                    <div className="flex items-baseline justify-between gap-4">
                      <p className="eyebrow text-ink/45">{t.tier}</p>
                    </div>
                    <p className="h-lg mt-6 text-5xl text-ink">{passPrice(t).main}</p>
                    <p className="mt-2 min-h-[1.75rem] text-xl font-semibold text-ink">{passPrice(t).kenya ?? ""}</p>
                    <ul className="mt-8 space-y-3 border-t border-rule pt-6">
                      {t.includes.map((inc) => (
                        <li key={inc} className="flex gap-3 text-[16px] text-ink">
                          <span aria-hidden="true" className={PASS_TICK[i % PASS_TICK.length]}>✓</span>
                          {inc}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-9">
                      <Link href={`/?ticket=${t.slug}#updates`} className={`inline-flex w-full justify-center rounded-lg px-6 py-3.5 text-[16px] font-medium ${i === 1 ? "btn-gold" : "btn-navy"}`}>
                        Choose {t.tier}
                      </Link>
                    </div>
                  </Reveal>
                );
              })}
            </div>
            <div className="mx-auto mt-12 flex max-w-6xl flex-col items-center gap-4 border-t border-rule pt-10 text-center">
              <p className="text-[16px] text-ink">
                Know which pass you want? Skip the form and book and pay directly on TikoHub.
              </p>
              <TikoHubBtn tone="primary" />
            </div>
            <p className="mt-8 text-center text-[16px] text-ink">
              Exhibiting or sponsoring?{" "}
              <Link href="/exhibit" className="underline underline-offset-4 hover:text-ink">Exhibit</Link> ·{" "}
              <Link href="/partner" className="underline underline-offset-4 hover:text-ink">Partner</Link>.
            </p>
          </div>
        </section>

        {/* ── Register: the sign-up form every Register button goes to ──── */}
        <section id="updates" className="scroll-mt-24 bg-ink tint-marigold">
          <div className="mx-auto grid max-w-[1600px] gap-12 px-5 py-24 sm:px-8 sm:py-28 lg:grid-cols-2">
            <Reveal>
              <Head eyebrow="Register" dark>Register for {NEXT_SUMMIT.year}.</Head>
              <p className="lede mt-6 max-w-lg text-[18px] text-white">
                Tell us who you are, pick the tracks you care about and choose a pass. You will see
                your price straight away. Once you register, you are taken to TikoHub, our ticketing
                partner, to book and pay.
              </p>
            </Reveal>
            <Reveal delay={100}>
              <TicketSignupForm />
            </Reveal>
          </div>
        </section>

        {/* ── Partners ──────────────────────────────────────────────────── */}
        <section className="overflow-hidden border-t border-rule bg-card tint-palm">
          <div className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8">
            <Reveal>
              <p className="eyebrow mb-4 text-ink/45">{EVENT.year} partners</p>
              <h2 className="h-lg max-w-2xl text-3xl sm:text-4xl">Convened alongside</h2>
            </Reveal>
          </div>
          {/* Full-bleed strip, duplicated once so it loops without a seam
              (.partner-track in globals.css); the second copy is aria-hidden. */}
          <div className="relative pb-16 [mask-image:linear-gradient(to_right,transparent,black_64px,black_calc(100%-64px),transparent)]">
            <div className="partner-track flex w-max items-center gap-16 py-4">
              {[...PARTNERS, ...PARTNERS].map((p, i) => (
                <div key={`${p.name}-${i}`} className="flex h-24 w-[190px] shrink-0 items-center justify-center" aria-hidden={i >= PARTNERS.length}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.logo} alt={i < PARTNERS.length ? p.name : ""} width={400} height={192} loading="lazy" decoding="async" className="h-auto w-full max-w-[190px]" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQ ───────────────────────────────────────────────────────── */}
        <section id="faq" className="bg-paper tint-marigold">
          <div className="mx-auto max-w-[1600px] px-5 py-24 sm:px-8 sm:py-28">
            <Reveal><Head eyebrow="Before you book">Questions</Head></Reveal>
            <dl className="mt-14 grid gap-x-16 border-t border-rule sm:grid-cols-2">
              {FAQ.map((f, i) => (
                <Reveal key={f.q} as="div" delay={Math.min(i, 5) * 60} className="border-b border-rule py-6">
                  <dt className="h-sm text-[18px]">{f.q}</dt>
                  <dd className="lede mt-2 text-[16px] text-ink/70">{f.a}</dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </section>

        {/* ── Close ─────────────────────────────────────────────────────── */}
        <section className="bg-ink tint-clay">
          <div className="mx-auto max-w-[1600px] px-5 pb-16 pt-24 text-center sm:px-8">
            <Reveal>
              <h2 className="h-lg mx-auto max-w-3xl text-4xl text-white sm:text-6xl">One day. One room. Bring the business.</h2>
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
            <p className="outline-type select-none whitespace-nowrap py-8 text-center text-[10vw] leading-[1.05]">#SMESUMMITKE</p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
