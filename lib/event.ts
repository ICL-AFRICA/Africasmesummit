/**
 * Every fact about the summit lives here.
 *
 * The old ICL page drifted out of sync with the poster — three names, two
 * early-bird dates, tracks in different words. One file fixes that: change a
 * value here and it changes everywhere on the site at once.
 */

/**
 * The one date. Every way the site says it derives from this line.
 *
 * The summit moved from 30 September to Thursday 15 October 2026, and the
 * move is what proved the point: the old date had been typed out in fifteen
 * separate places — three fields here, four headings, six search
 * descriptions and two docs — every one of which had to be found by hand.
 * That is precisely the drift this file exists to prevent, and the date had
 * quietly become the worst offender in it.
 *
 * Change DATE_ISO and the whole site follows: labels, headings, search
 * snippets and the schema.org start and end times.
 */
const DATE_ISO = "2026-10-15";
const DAY = new Date(`${DATE_ISO}T09:00:00+03:00`);
const fmtDate = (o: Intl.DateTimeFormatOptions) =>
  DAY.toLocaleDateString("en-GB", { timeZone: "Africa/Nairobi", ...o });

export const EVENT = {
  name: "Africa SME Summit",
  year: 2026,
  tagline: "Accelerating business growth through industry–academia collaboration",
  dateISO: DATE_ISO,
  /* en-GB puts a comma after the weekday; the house style has never had one. */
  dateLabel: fmtDate({ weekday: "long", day: "numeric", month: "long", year: "numeric" })
    .replace(",", ""),
  dateShort: fmtDate({ day: "numeric", month: "short", year: "numeric" }),
  venue: "Ole Sereni",
  venueDetail: "Mombasa Road, Nairobi",
  city: "Nairobi, Kenya",
  /* TikoHub, chosen 8 December 2026: the 2027 event's listing, where a
     registered visitor books and pays. TICKETING_OPEN stays false, so no
     button on the site links here directly — every "Register" button goes to
     the sign-up form (/#updates), and the form's confirmation is what sends
     the person on to this URL (components/TicketSignupForm.tsx). If
     TICKETING_OPEN is ever flipped, the ticket buttons would skip the form and
     come straight here: see its checklist. BOOKING_URL is deliberately not
     set to this, since the listing has no stand or sponsorship options. */
  ticketUrl: "https://tikohub.com/events/africa-sme-summit-2027",
  /* ONE email address for the whole site. Everything that invites a reply
     uses it: the footer, the contact page, the exhibit and partner pages,
     the privacy page's contact for exercising data rights, and the enquiry
     form's failure message.

     BEFORE CHANGING IT, CONFIRM THE MAILBOX RECEIVES MAIL. This has already
     gone wrong once: the site shipped with `info@africasmesummit.com`, which
     was only ever aspirational and was never created, so the two places that
     could least afford a dead address — the form's failure path and the
     privacy page's data-rights contact — both pointed at nothing.
     africasmesummit.com now has MX records (Porkbun forwarding), which means
     the domain accepts mail; it does not prove any particular alias in front
     of the @ has been set up.

     Phone is still two entries, which is deliberate but not sacred.
     `conferencePhone` is the single number the footer and contact page
     publish; `phone` is the pair the exhibit and partner pages print, and
     the form quotes `phone[0]`. Collapse them if one number everywhere is
     wanted — nothing depends on there being two. */
  email: "sharon@africasmesummit.com",
  conferencePhone: "+254 724 255822",
  phone: ["+254 717 605151", "+254 724 255822"],
  host: "I Choose Life – Africa",
} as const;

/**
 * Prices are set in Kenya shillings. For visitors elsewhere in Africa and
 * beyond, every price on the site also shows an approximate US-dollar figure
 * worked out HERE, from one rate, so changing the rate changes them all.
 *
 *   KES_PER_USD       the rate used. 129.93 on 26 October 2026 (valutafx.com),
 *                     rounded to 130 so the dollar figures are not falsely precise.
 *   KES_PER_USD_DATE  the day that rate was checked. Update both together.
 *
 * `usdFromKes("125,000")` -> "USD 960". Rounded to the nearest 5 under USD 1,000
 * and the nearest 10 above, because "USD 961" would claim a precision a moving
 * exchange rate does not have. USD_NOTE is the sentence to print beside prices.
 */
export const KES_PER_USD = 130;
export const KES_PER_USD_DATE = "26 October 2026";
export function usdFromKes(price: string): string {
  const kes = Number(price.replace(/[^\d.]/g, ""));
  const usd = kes / KES_PER_USD;
  const step = usd < 1000 ? 5 : 10;
  const n = Math.max(step, Math.round(usd / step) * step);
  return `USD ${n.toLocaleString("en-US")}`;
}
export const USD_NOTE = `US-dollar amounts are approximate, at KES ${KES_PER_USD} to the dollar (checked ${KES_PER_USD_DATE}). Prices are set in Kenya shillings.`;

/**
 * The country field on every form: the 54 African Union member states that
 * the UN recognises, alphabetical, then "Outside Africa". Kept here so every
 * form shows the same list.
 */
export const COUNTRIES = [
  "Algeria", "Angola", "Benin", "Botswana", "Burkina Faso", "Burundi", "Cabo Verde", "Cameroon",
  "Central African Republic", "Chad", "Comoros", "Congo (Republic)", "Côte d'Ivoire",
  "DR Congo", "Djibouti", "Egypt", "Equatorial Guinea", "Eritrea", "Eswatini", "Ethiopia",
  "Gabon", "Gambia", "Ghana", "Guinea", "Guinea-Bissau", "Kenya", "Lesotho", "Liberia", "Libya",
  "Madagascar", "Malawi", "Mali", "Mauritania", "Mauritius", "Morocco", "Mozambique", "Namibia",
  "Niger", "Nigeria", "Rwanda", "São Tomé and Príncipe", "Senegal", "Seychelles", "Sierra Leone",
  "Somalia", "South Africa", "South Sudan", "Sudan", "Tanzania", "Togo", "Tunisia", "Uganda",
  "Zambia", "Zimbabwe", "Outside Africa",
] as const;

/**
 * The NEXT summit — Africa SME Summit 2027 (19 October 2026, at ICL's
 * request, four days after the 2026 summit at Ole Sereni).
 *
 * Declared up here, straight after EVENT, because the share description,
 * the FAQ and the metadata all read it — a const cannot be read before the
 * line that declares it.
 *
 * Everything the site says about "the next summit" reads from here: the
 * homepage hero, the "One day" eyebrow, both countdowns, the loading
 * screen, the search and share text, the schema.org event.
 *
 * WHAT IS CONFIRMED, and where it comes from: month, venue and city, and the
 * purpose, are from the Summit Dispatch Issue 01 (October 2026): "March 2027
 * · Ole Sereni, Nairobi. Launch of the Nairobi County Entrepreneurship
 * Ecosystem Strengthening Strategic Plan 2026–2030 and a first look at
 * progress since 2026. Exact date to be announced." The DAY was then set by
 * ICL on 27 October 2026: 9 March (2027 — the message said "2026", which is
 * already past, so 2027 is assumed; confirm). No opening time has been given,
 * so `starts` is the first moment of 9 March in East Africa Time and the
 * countdowns run to the start of that day. When the opening time is known,
 * change `starts` to it. See also TICKETING_OPEN below.
 *
 * The 2026 constants (EVENT.year, DATE_ISO, SUMMIT_STARTS, the AGENDA, the
 * tickets and the early bird) deliberately stay as the 2026 record: the
 * recap page and the press page use them. They are not the next summit.
 */
export const NEXT_SUMMIT = {
  year: 2027,
  label: "10 March 2027",
  /** True once a day has been announced; until then the label is month-only
   *  and the schema.org start date is left at the month. */
  dateConfirmed: true,
  starts: "2027-03-10T00:00:00+03:00",
  venue: "Ole Sereni",
  place: "Nairobi, Kenya",
  tagline: "Connecting African businesses, capital, markets and ideas.",
  /* Rewritten 28 October 2026: the 2027 theme is Africa. The summit is hosted
     in Nairobi; its agenda is African business. The Nairobi County plan launch
     (from the Summit Dispatch Issue 01) stays, as one item in the programme,
     in the last sentence — it is no longer the purpose. */
  /** The one-sentence version, for the homepage statement. */
  purposeShort:
    "Founders, investors, banks, universities and governments in one room in Nairobi, to open markets across borders and close the gap between African SMEs and the capital they need.",
  purpose:
    "Africa SME Summit 2027 brings together the people who build, finance and serve Africa's small and medium businesses — founders, investors, banks, universities and governments — to open markets across borders and close the gap between African SMEs and the capital they need. Nairobi hosts; the agenda is Africa's. The programme also carries the launch of the Nairobi County Entrepreneurship Ecosystem Strengthening Strategic Plan 2026–2030.",
} as const;

/**
 * THE PHASE SWITCH. false = nothing is for sale; true = tickets are on sale.
 *
 * Added 19 October 2026, when the 2026 summit was over and the 2027 one had a
 * month but no date and no ticket listing. Until 2027 tickets exist, every
 * "Get a ticket" button on the site (hero, nav, mobile menu, every page
 * footer, the sticky bar and the ticker) becomes "Register" and goes
 * to the sign-up form on the homepage (#updates); the early-bird bars and
 * the ticket prices stop showing; the exhibit and partner booking buttons
 * become enquiries; and the schema.org event carries no price.
 *
 * WHEN 2027 TICKETING OPENS — the whole checklist:
 *   1. Choose the ticketing provider, create the 2027 event there and put its
 *      URL in EVENT.ticketUrl and BOOKING_URL — both point at the sign-up
 *      form for now, deliberately: no provider link may appear until then.
 *   2. Set the 2027 prices in TICKETS and the early-bird deadline in
 *      EARLY_BIRD_ENDS (still 15 September 2026).
 *   3. Set NEXT_SUMMIT.starts, .label and .dateConfirmed, above.
 *   4. Flip this to true.
 *   5. Put a pricing section back on the homepage: it was removed when
 *      selling stopped (the page was rebuilt around the 2027 announcement),
 *      so restore it from git history — the app/page.tsx from before the
 *      "stop selling 2026" change — and reprice it from TICKETS.
 * Every button, bar, label and schema field follows from steps 1-4.
 */
export const TICKETING_OPEN = false;


/**
 * Where the sponsorship tiers and the exhibition booths send people.
 *
 * A literal, not derived. It used to be `${EVENT.ticketUrl}/booking`, which
 * skipped the event page and landed on TikoHub's booking step — one click
 * closer to paying for someone who had already chosen. This slug has no
 * /booking path (it 404s), so that shortcut is gone: these buttons now land
 * on the event page, the same place the general "Grab a ticket" buttons go,
 * reached by a different URL.
 *
 * Both URLs are live and serve the same event — /events/562 and this slug —
 * so the two constants are aliases rather than different destinations. If the
 * extra click matters, https://tikohub.com/events/562/booking still works.
 *
 * The odd-looking "sme-s" is correct: the listing is titled "Africa SME's
 * Summit". Verified — the tidier africa-sme-summit returns 404.
 */
export const BOOKING_URL = "/#updates";

/**
 * The sponsorship/partnership brochure, downloadable from /partner.
 *
 * A static asset — no server, so no download-tracking beyond whatever the
 * host provides. Compressed from a 42MB Illustrator export to ~160KB with
 * Ghostscript's /ebook preset (150dpi images); visually unchanged, checked
 * page by page against the original before the compressed file replaced it.
 */
export const BROCHURE_URL = "/brochure/africa-sme-summit-brochure.pdf";

/**
 * The 2027 programme, downloadable from the homepage Programme section:
 * "Africa SME Summit 2027 Programme of Events 1.0.1", the updated file
 * received 11 December 2026, which replaced the 7 December version.
 * TIMETABLE_2027 and TRACKS below are transcribed from this file, and the
 * file stays the source of truth. Note it is Sustainable World
 * Corporation-branded, lists ian.wangari@ichooselife.or.ke as the contact,
 * and carries a "Scan to pay" QR for the USD 695 full-week ticket. Same
 * static-asset pattern as BROCHURE_URL just above: no server, no
 * download-tracking.
 */
export const PROGRAMME_URL = "/programme/africa-sme-summit-2027-programme.pdf";

/** Last year's running order (13 October 2026 version) — the PDF that goes
 *  with AGENDA below, kept for the 2026 record and AgendaPreview. */
export const PROGRAMME_2026_URL = "/programme/africa-sme-summit-2026-programme.pdf";

/**
 * "Mombasa Road" — everything after the first comma in `venueDetail`
 * dropped.
 *
 * `venueDetail` is "Mombasa Road, Nairobi", which is right on a directions
 * line or the contact page but too long for a share preview, the OG card, or
 * a one-line mention next to `EVENT.venue`. All three derive the short form
 * the same way; `scripts/build-og.mjs` applies the same rule when it reads
 * venueDetail out of this file.
 *
 * Also used directly in JSX (the 404 page, the homepage, /press, /speakers)
 * next to `EVENT.venue` — those spots used to hardcode "University of
 * Nairobi" as a literal string instead of deriving it, which is exactly the
 * drift this file exists to prevent. Fixed when the venue moved to Ole
 * Sereni, 23 September 2026.
 */
export const VENUE_SHORT = EVENT.venueDetail.replace(/,.*$/, "");

/**
 * The line under the title when someone shares the link.
 *
 * Leads with the date on purpose. The share card carries the date only inside
 * the picture, so a client that does not load images — or loads it slowly —
 * showed the summit's name and its tagline and no date at all. This is the
 * text half of the same fact.
 */
export const SHARE_DESCRIPTION =
  `${NEXT_SUMMIT.label} · ${NEXT_SUMMIT.venue}, Nairobi. ${NEXT_SUMMIT.tagline}`;

/** "15 October" — for prose that names the day without the year. */
export const DATE_DAY_MONTH = fmtDate({ day: "numeric", month: "long" });

/** "15 October 2026" — for search descriptions and anywhere the year is wanted. */
export const DATE_LONG = fmtDate({ day: "numeric", month: "long", year: "numeric" });

/** Early bird closes 15 Sept 2026, 23:59 East Africa Time (UTC+3).
    Independent of DATE_ISO on purpose — the deadline and the summit date
    move separately, and have.

    Extended from 31 August on 26 August 2026, so that a live deadline sits
    inside the paid campaign window rather than expiring before the spend
    starts. A countdown to a date that has already passed sells nothing.

    TWO THINGS THIS DATE NO LONGER MATCHES, both outside the repo:

      - The printed flyer says 31 August. Until it is reprinted, print and
        web disagree about when the price rises.
      - The press release dated 14 August says "through August 31, 2026,
        rising to KES 6,800 from September 1". It is stale and is NOT edited
        here: a release is a dated document, and correcting one that has gone
        out means issuing a second release, not rewriting the first. See
        PRESS_RELEASE below. */
export const EARLY_BIRD_ENDS = "2026-09-15T23:59:00+03:00";

/** Derived label — never type the deadline anywhere else. The old ICL page
    drifted because the date lived in several places at once. */
export const EARLY_BIRD_LABEL = new Date(EARLY_BIRD_ENDS).toLocaleDateString(
  "en-GB", { day: "numeric", month: "long", timeZone: "Africa/Nairobi" }
);

/** The day the standard rate begins. */
export const STANDARD_FROM = new Date(
  new Date(EARLY_BIRD_ENDS).getTime() + 60_000
).toLocaleDateString("en-GB", { day: "numeric", month: "long", timeZone: "Africa/Nairobi" });

/**
 * Delegate tickets, matching what is actually purchasable on TikoHub.
 *
 * WARNING: there is currently no Standard Delegate Pass on the ticketing
 * page. The site promises KES 6,800 from 16 September (the flyer still says
 * 1 September, and is stale until reprinted), and the only
 * 6,800 item on TikoHub is the Papers Call ticket, which is a different
 * thing. Create the standard pass before 15 September, or the site will be
 * advertising a ticket nobody can buy.
 */
export const TICKETS = [
  {
    tier: "Early bird",
    price: "5,800",
    currency: "KES",
    note: `Until ${EARLY_BIRD_LABEL}`,
    urgent: true,
    includes: [
      "Full-day access to all six tracks",
      "Innovation Expo and gallery walk",
      "Lunch and refreshments",
      "Delegate pack and certificate",
    ],
  },
  {
    tier: "Standard",
    price: "6,800",
    currency: "KES",
    note: `From ${STANDARD_FROM}`,
    urgent: false,
    includes: [
      "Full-day access to all six tracks",
      "Innovation Expo and gallery walk",
      "Lunch and refreshments",
      "Delegate pack and certificate",
    ],
  },
  {
    tier: "Student",
    price: "2,000",
    currency: "KES",
    note: "Valid student ID required",
    urgent: false,
    includes: [
      "Full-day access to all six tracks",
      "Innovation Expo and gallery walk",
      "Lunch and refreshments",
      "Bring your student ID to registration",
    ],
  },
] as const;

/**
 * 2027 PASSES — the confirmed prices, from the "Africa SME Summit 2027
 * Booking Poster" (v8 received 1 December 2026; v9, 2 December). They replace the two KES
 * cards (early bird 9,000 / standard 10,000) set on 29 October 2026; there is
 * no early-bird tier any more. TICKETS above stays as the 2026 record.
 *
 * Both currencies are shown per pass, matching the poster and the TikoHub
 * listing ("Non-Kenyans pay in USD · Kenyan residents pay in KES"):
 * 1 Day USD 76 / KES 9,500; 5 Day USD 695 / KES 90,500; Student KES 8,000.
 * The KES figures are typed, not derived from a rate: TikoHub's 5 Day
 * "Seasonal Pass" is KES 90,500 (checked 9 December 2026), which is not USD
 * 695 at the 125 that gives the 1 Day pass its 9,500. If a price changes,
 * change it here and on TikoHub together. The Student pass has no dollar
 * price on the poster or on TikoHub, only KES 8,000 (TikoHub names it
 * "1 Day Student Pass"), so that is all it carries: do not invent one.
 *
 * Nothing can be bought on the site yet (TICKETING_OPEN): the buttons lead to
 * the sign-up form with the pass preselected. v8 of the poster gave Paybill
 * 880100 and two bank accounts; v9 drops them ("Book online"), so no payment
 * details are published on the site.
 */
const num = (n: number) => n.toLocaleString("en-US");
type Pass = {
  slug: string;
  tier: string;
  /** US-dollar price, for non-Kenyans. Absent where the pass is KES only. */
  usd?: number;
  /** Kenya-shilling price, for Kenyan residents. */
  kes: number;
  includes: readonly string[];
};
export const TICKETS_2027: readonly Pass[] = [
  {
    slug: "one-day",
    tier: "1 Day Delegate Pass",
    usd: 76,
    kes: 9500,
    includes: ["Africa SME Summit entrance and conference package", "No accommodation"],
  },
  {
    slug: "five-day",
    tier: "5 Day Delegate Pass",
    usd: 695,
    kes: 90500,
    includes: [
      "Conference package",
      "Half-board accommodation",
      "Company visits",
      "Personal Development · Sustainability Competitiveness",
      "Business Sustainability Competitiveness",
      "Konza Technopolis visit",
    ],
  },
  {
    slug: "student",
    tier: "Student Pass",
    usd: 65,
    kes: 8000,
    includes: ["Special rate for students", "Book online"],
  },
];
/** The price a pass is quoted at: main is "USD 76" (or "KES 8,000" for the
 *  Student pass), kenya is "KES 9,500" where there is a dollar price too. */
export function passPrice(t: Pass): { main: string; kenya?: string } {
  return t.usd
    ? { main: `USD ${num(t.usd)}`, kenya: `KES ${num(t.kes)}` }
    : { main: `KES ${num(t.kes)}` };
}
/** One-line text for prose: "USD 76 (KES 9,500 for Kenyan residents)". */
export function passPriceText(t: Pass): string {
  const p = passPrice(t);
  return p.kenya ? `${p.main} (${p.kenya} for Kenyan residents)` : p.main;
}

/**
 * The ticket price, derived — never typed anywhere else.
 *
 * These live here rather than beside EARLY_BIRD_LABEL only because they read
 * from TICKETS, which is declared above them.
 *
 * ── Which tier is quoted, and the one thing to know about it ─────────────
 *
 * TICKET_CTA follows the deadline: early bird until EARLY_BIRD_ENDS, standard
 * after it. Quoting 5,800 on 16 September would advertise a price that has
 * expired, which is worse than any alternative here.
 *
 * BUT: this site is a static export, so the line below runs at BUILD time,
 * not in the visitor's browser. The deployed HTML carries whatever was true
 * when it was built. Passing the deadline does NOT change a page already on
 * the CDN — only a rebuild does.
 *
 * So unlike the countdown and the early-bird bar, which are client-side and
 * genuinely need nothing done on the day, THIS NEEDS A REDEPLOY ON OR AFTER
 * 16 SEPTEMBER. Any push to main does it; there is nothing to edit. Until then
 * every ticket button still reads 5,800.
 *
 * Making it client-side instead was the alternative and was rejected: it
 * would put JavaScript on ten static buttons and let the most important
 * price on the site visibly change after paint.
 */
export const EARLY_BIRD_ACTIVE = Date.now() < new Date(EARLY_BIRD_ENDS).getTime();

/** The tier the site should be quoting right now. */
export const ACTIVE_TICKET = EARLY_BIRD_ACTIVE ? TICKETS[0] : TICKETS[1];

/** "KES 5,800" — the currently correct price, for prose. */
export const TICKET_PRICE = `${ACTIVE_TICKET.currency} ${ACTIVE_TICKET.price}`;

/** "5800" — digits only, for the schema.org offer. */
export const TICKET_PRICE_PLAIN = ACTIVE_TICKET.price.replace(/,/g, "");

/**
 * "Grab a ticket — KES 5,800". The label on every ticket button on the site.
 *
 * One string in one place, because a landing page whose ticket button says
 * one price in the hero and another in the footer stops being believed.
 *
 * Changed from "Get a ticket" to "Grab a ticket" 18 September 2026 as part
 * of a punchier copy pass — a more active verb, and one that reads
 * consistently with the "sold out" framing the early-bird messaging now
 * uses elsewhere on the site.
 */
export const TICKET_CTA = `Grab a ticket — ${TICKET_PRICE}`;

/**
 * What every ticket button actually does RIGHT NOW. Components never choose
 * between "ticket" and "updates" themselves — they render <TicketBtn /> (or
 * read this) and the switch above decides. Selling: the price label and the
 * TikoHub listing. Not selling: "Register" and the sign-up form.
 */
export const TICKET_ACTION = TICKETING_OPEN
  ? ({ label: TICKET_CTA, href: EVENT.ticketUrl, internal: false } as const)
  : ({ label: "Register", href: "/#updates", internal: true } as const);

/**
 * Where a stand or sponsorship "Book" button goes. Selling: the TikoHub
 * listing. Not selling: the enquiry form on the same page (the 2026 listing
 * must not take 2027 bookings), and the button says so.
 */
export const BOOKING_ACTION = TICKETING_OPEN
  ? ({ href: BOOKING_URL, book: "Book this booth", pay: "Book and pay online →" } as const)
  : ({ href: "#enquire", book: "Enquire about this booth", pay: "Ask about a 2027 stand →" } as const);

/** Shown above 2026 price lists while TICKETING_OPEN is false. */
export const RATES_NOTE_2026 =
  `These are the 2026 rates, shown for reference. 2027 terms will be confirmed once the date is fixed — send an enquiry and you will hear first. ${USD_NOTE}`;

/** The nav bar's short form (the nav is the one place the full label does not fit). */
export const NAV_CTA = TICKETING_OPEN ? "Get ticket" : "Register";

/**
 * "KES 5,800" — always the early-bird price, whatever the date.
 *
 * Separate from TICKET_PRICE on purpose: this is for copy that names the
 * early bird explicitly ("Early bird — KES 5,800"), where the standard price
 * would make the sentence contradict itself.
 */
export const EARLY_BIRD_PRICE = `${TICKETS[0].currency} ${TICKETS[0].price}`;

/**
 * Student tickets sold out — set manually, 2 October 2026, at ICL's
 * request. Unlike EARLY_BIRD_ACTIVE above, there is no date this flips on
 * automatically: the Student tier has a fixed allocation rather than a
 * deadline, so a batch can sell out at any point with no build-time
 * calculation to drive it. This stays `true` until ICL releases more
 * student tickets (flip to `false`) or the tier is retired outright.
 *
 * Drives the exact same "sold out" treatment on the ticket tile that
 * EARLY_BIRD_ACTIVE drives for Early bird (see the `justClosed` check in
 * app/page.tsx) — struck-through price, "Sold out" badge, muted
 * checklist, and a CTA that points at Standard instead of a tier that is
 * no longer sellable. Nothing else on the site (the sticky bar, the
 * floating ticker, SUMMIT_UPDATES) singles out Student the way those
 * surfaces single out Early bird, since none of them were built to
 * reference a specific tier by name — this flag only touches the one
 * place that is.
 */
export const STUDENT_SOLD_OUT = true;

/**
 * Titles exactly as they appear on the printed poster.
 *
 * `bio` is an array of paragraphs, not a string. Five of the seven are
 * supplied biographies that run to two and three paragraphs, and joining
 * them into one block would run twelve lines without a break.
 *
 * All seven bios now come from the speakers themselves, via
 * `Marketing/speaker-bios-cleaned.md`, and are reproduced verbatim — do not
 * copy-edit someone's approved biography, including the American spellings,
 * without asking them first.
 *
 * `draft` stays even though every entry is now `false`. It is the flag that
 * says whether a line is that person's own words or something written for
 * them, and a speaker added later with a bio drafted from a job title must
 * be marked `draft: true` and approved before launch. Nothing published may
 * assert biography about a named individual that they have not signed off.
 */
export const SPEAKERS = [
  {
    slug: "michael-maddy",
    name: "Mr. Michael Maddy",
    role: "CEO and Co-Founder",
    org: "Fleet Planner",
    /* Moved from Market access & Cross-border trade to this track on the
       speaker's own correction (title and focus both updated at the same
       time) — confirmed with I Choose Life – Africa communications,
       16 September 2026. */
    topic: "Cultural Transformation Through Adopting AI and Technology for Business Growth",
    draft: false,
    bio: [
      "Michael Maddy is Chief Executive Officer and Co-Founder of Fleet Planner, a Kenya-based logistics technology company using AI to transform fleet management and supply chain operations across East Africa. The platform improves fleet efficiency, real-time logistics visibility, and operational optimization. In his role, Michael leads revenue growth, market expansion, and customer adoption across a diverse portfolio of logistics and transport clients.",
      "He brings cross-industry experience spanning fintech, healthtech, mortgage banking, and logistics, and has driven business development, strategic partnerships, and market-entry initiatives with global organizations including Wells Fargo, Boeing, and Warner Bros. Discovery, with a focus on systems integration and operational efficiency.",
      "Michael is recognized for his expertise in technology commercialization, revenue strategy, and logistics innovation. He holds a Master's degree and a Bachelor of Science in Education, and serves as a lecturer at Africa International University (AIU).",
    ],
  },
  {
    slug: "henry-yatich",
    name: "Dr. Henry K. Yatich",
    role: "Principal, College of Graduate Studies and Research",
    org: "Mount Kenya University",
    topic: "Industry and Academia Collaboration for Workforce Development",
    draft: false,
    bio: [
      "Dr. Henry Yatich is a senior research fellow and the Principal, College of Graduate Studies and Research at Mount Kenya University specializing in research governance and innovation management. He is a Certified Innovation Manager with over 15 years of experience in leading high-impact donor-funded projects, with focus on university-business linkages, employability, and SME growth. He has been recognized for Improving the quality of business education by Association to Advance Collegiate Schools of Business (AACSB) and awarded the Leading EU-AU Research and Innovation Success Story-2024 by Strengthening the Europe-Africa Digital Ecosystem (SEADE) under the ACCESS project 2020-2029.",
    ],
  },
  {
    slug: "victor-sila",
    name: "Mr. Victor Sila",
    role: "Founder",
    org: "JuaPath",
    topic: "Cultural Transformation Through Adopting AI and Technology for Business Growth",
    draft: false,
    bio: [
      "Victor Sila is a Kenyan-born, San Francisco-based product builder and Founder of JuaPath, a voice-first, kid-safe AI learning platform for K–12 students. He has helped deploy AI shopping assistance at scale — at Amazon, he worked on Rufus, an AI shopping assistant that reached over 300 million customers and drove nearly $12 billion in incremental annualized sales. He currently leads AI-powered search experiences at Walmart, including the Sparky assistant.",
      "In Kenya, JuaPath is running a live pilot across six schools with 600 Grade 12 students, focused on math, reading, and science exam readiness, built to function in low-connectivity environments. Victor believes the fastest path to AI-powered jobs is AI-powered skills, and brings a practical, on-the-ground perspective to help MSMEs and Kenya build the talent, trust, and economic value a strong national AI framework makes possible.",
    ],
  },
  {
    slug: "hilda-muteshi",
    name: "Dr. Hilda Muteshi",
    role: "Design & Inclusive Business Modeling Expert",
    org: "SUS-AFRIC",
    topic: "Market Access and Cross Border Trade",
    draft: false,
    bio: [
      "Dr. Hilda Muteshi is an expert in design and inclusive business modeling, holding a PhD in Business Administration (Marketing) and an MBA in Marketing. With more than 15 years of experience across the private sector and development, including 10 years in cross-sector research and consultancy, she focuses on human-centered and behavioral design, creating inclusive business models and scalable solutions that improve livelihoods, create jobs, and increase income for the Base of the Pyramid, while empowering youth and women economically.",
      "Dr. Muteshi has led projects funded by GIZ, UNHCR, the EU, FCDO, FAO, BMZ, and GFFO, building the capacity of local structures to improve community resilience. She currently serves as lead consultant for lean innovation and entrepreneurship on the Somali Women Market Access Challenge, and previously worked as a public innovation consultant for the GovTech Kenya Innovation Challenge. She is committed to applied research, using co-creation and evidence-based, user-centric design thinking to build sustainable, shared-prosperity models across Africa.",
    ],
  },
  {
    slug: "salome-ayugi",
    name: "Salome Ayugi",
    role: "Associate Director, Special Projects & Kenya Operations",
    org: "Sinapis",
    topic: "Policy & African Entrepreneurship Ecosystem Strengthening",
    draft: false,
    bio: [
      "Salome Ayugi serves as Associate Director of Special Projects and Kenya Operations at Sinapis, where she leads strategic partnerships, manages multi-country initiatives, and oversees operations across Kenya. She brings over 9 years of experience supporting startup growth, investment readiness, and business acceleration programs, including her prior role as Sinapis's Kenya Country Manager, where she managed large-scale entrepreneurship programs and drove regional strategy.",
      "Salome holds a Bachelor's degree in Communication and Media Technology from Maseno University, with project management and leadership training from the Kenya Institute of Project Management and Strathmore Business School. She contributes to the startup ecosystem through mentorship, governance, and leadership, currently serving as Board Vice Chairperson of the Association of Startup and SME Enablers of Kenya (ASSEK).",
    ],
  },
  /* Thirteen speakers added 16 September 2026, confirmed by name, role, org
     and track by I Choose Life – Africa communications, one at a time.
     Every bio below is a single factual sentence built only from the name,
     role and org supplied — no biography beyond that has been signed off,
     so every entry here is `draft: true` per the rule above. Replace with
     the speaker's own words, and flip to `draft: false`, once supplied. */
  {
    slug: "mercyline-binsari",
    name: "Mercyline Binsari",
    role: "Finance Manager",
    org: "I Choose Life – Africa",
    topic: "Finance, Capital & Investment",
    draft: true,
    bio: ["Mercyline Binsari is Finance Manager at I Choose Life – Africa."],
  },
  {
    slug: "thomas-ondigi",
    name: "Thomas Ondigi",
    role: "Managing Partner",
    org: "Nolands Kenya",
    topic: "Finance, Capital & Investment",
    draft: true,
    bio: ["Thomas Ondigi is Managing Partner at Nolands Kenya."],
  },
  {
    slug: "wanjau-nduba",
    name: "Wanjau Nduba",
    role: "Chairperson",
    org: "Child's Mission Africa",
    topic: "Finance, Capital & Investment",
    draft: true,
    bio: ["Wanjau Nduba is Chairperson of Child's Mission Africa."],
  },
  {
    slug: "nils-lindh",
    name: "Nils Lindh",
    role: "Founder",
    org: "Naventure Nordic",
    topic: "Finance, Capital & Investment",
    draft: true,
    bio: ["Nils Lindh is Founder of Naventure Nordic."],
  },
  {
    slug: "jonathan-asena",
    name: "Jonathan Asena",
    role: "Marketing Manager",
    org: "Kimisitu DT Sacco",
    topic: "Finance, Capital & Investment",
    draft: true,
    bio: ["Jonathan Asena is Marketing Manager at Kimisitu DT Sacco."],
  },
  {
    slug: "daniel-huba",
    name: "Daniel Huba",
    role: "Head of Markets and Partnership Execution for Growth Segments",
    org: "Mastercard",
    topic: "Industry and Academia Collaboration for Workforce Development",
    draft: true,
    bio: ["Daniel Huba is Head of Markets and Partnership Execution for Growth Segments at Mastercard."],
  },
  {
    slug: "duncan-levisohn",
    name: "Duncan Levisohn",
    role: "Associate Professor, Sustainable Enterprise",
    org: "Jönköping International Business School, Jönköping University, Sweden",
    topic: "Industry and Academia Collaboration for Workforce Development",
    draft: true,
    bio: ["Duncan Levisohn is Associate Professor in Sustainable Enterprise at Jönköping International Business School, Jönköping University, Sweden."],
  },
  {
    slug: "eric-nyamwaro",
    name: "Mr. Eric Nyamwaro",
    role: "Partnerships Advisor",
    org: "STEM Impact Center",
    topic: "Industry and Academia Collaboration for Workforce Development",
    draft: true,
    bio: ["Eric Nyamwaro is Partnerships Advisor at STEM Impact Center."],
  },
  {
    slug: "ruth-mawia",
    name: "Ruth Mawia",
    role: "CEO",
    org: "Koola Waters",
    topic: "Industry and Academia Collaboration for Workforce Development",
    draft: true,
    bio: ["Ruth Mawia is CEO of Koola Waters."],
  },
  {
    slug: "kelvin-waihura",
    name: "Kelvin Waihura",
    role: "Director",
    org: "Biztimam Ventures Limited",
    topic: "Industry and Academia Collaboration for Workforce Development",
    draft: true,
    bio: ["Kelvin Waihura is Director of Biztimam Ventures Limited."],
  },
  {
    slug: "jacqueline-tsuma",
    name: "Ms. Jacqueline Tsuma",
    role: "Chief Innovation Officer",
    org: "Timbuktoo Foundation (UNDP)",
    topic: "Cultural Transformation Through Adopting AI and Technology for Business Growth",
    draft: true,
    bio: ["Jacqueline Tsuma is Chief Innovation Officer at Timbuktoo Foundation (UNDP)."],
  },
  {
    slug: "njeri-ngaruiya",
    name: "Dr. Njeri Ngaruiya",
    role: "Lecturer, School of Computing and Engineering Science",
    org: "Strathmore University",
    topic: "Cultural Transformation Through Adopting AI and Technology for Business Growth",
    draft: true,
    bio: ["Dr. Njeri Ngaruiya is a Lecturer in the School of Computing and Engineering Science at Strathmore University."],
  },
  {
    slug: "esther-mwangi",
    name: "Esther Mwangi",
    role: "Director of Research & Innovation",
    org: "Zetech University",
    topic: "Cultural Transformation Through Adopting AI and Technology for Business Growth",
    draft: true,
    bio: ["Esther Mwangi is Director of Research & Innovation at Zetech University."],
  },
  {
    slug: "catherine-odhiambo",
    name: "CPA Catherine Odhiambo",
    role: "Acting Chief Executive Officer",
    org: "Kimisitu DT Sacco",
    /* Added 24 September 2026 at ICL's request, placed at the end of the
       array next to Esther Mwangi (no track order was specified). Topic
       set to Finance, Capital & Investment as the closest fit to a SACCO/
       banking background, but this is an inference, not an organiser-
       confirmed placement; correct it once one is given. bio is drafted
       from public reporting (Kimisitu Sacco's own leadership page, Co-op
       News, ZoomInfo), not her own submitted words — hence draft: true,
       per the rule at the top of this array: nothing here may be
       presented as her approved biography until she has signed off on
       it. */
    topic: "Finance, Capital & Investment",
    draft: true,
    bio: [
      "Catherine Odhiambo is the Acting Chief Executive Officer of Kimisitu DT Sacco, appointed by the board in October 2025 to steer the organisation following the departure of the previous CEO. She brings more than 20 years of experience in Kenya's co-operative movement, including eleven years at Vest Sacco, before returning to Kimisitu Sacco as Credit Manager overseeing its credit operations.",
      "She holds a Bachelor's degree in Business Administration (Finance) from Kenya Methodist University and a Diploma in Co-operative Management from the Co-operative College of Kenya, and is a Certified Public Accountant (CPA-K).",
    ],
  },
  {
    /* Added 12 December 2026 at ICL's request: a panelist from Sustainable
       World Corporation. Only a name, the organisation and a photograph
       have been supplied (the surname was added the same day), so `role`, `topic`
       and `bio` are empty rather than guessed, and the pages skip them. An
       empty `topic` matches no track on /tracks. Fill in the title, track and
       bio when they arrive. */
    slug: "nabintu-mujambere",
    name: "Nabintu Mujambere",
    role: "",
    org: "Sustainable World Corporation",
    topic: "",
    draft: false,
    bio: [],
  },
] as const;

/**
 * The line-up count, written out, for the prose that counts the speakers.
 *
 * Three headlines say how many people are on the programme. Hardcoding the
 * word is how the copy ends up claiming five when the array holds seven —
 * the roster has already changed twice. Derive it and the sentence cannot
 * drift from the data.
 */
const COUNT_WORDS = [
  "zero", "one", "two", "three", "four", "five", "six",
  "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen",
  "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen",
  "twenty",
] as const;

export const SPEAKER_COUNT = COUNT_WORDS[SPEAKERS.length] ?? String(SPEAKERS.length);
export const SPEAKER_COUNT_CAP =
  SPEAKER_COUNT.charAt(0).toUpperCase() + SPEAKER_COUNT.slice(1);

const countWord = (n: number): string => COUNT_WORDS[n] ?? String(n);
const countWordCap = (n: number): string => {
  const w = countWord(n);
  return w.charAt(0).toUpperCase() + w.slice(1);
};

/**
 * Delegate passes included with each exhibition booth.
 *
 * Declared here, above both the places that talk about it, because this is
 * precisely where the site contradicted itself: the FAQ promised every
 * exhibitor two passes while the Corporate booth promised four, so anyone
 * who paid KES 50,000 and then read the FAQ was told they got half of what
 * they had bought.
 *
 * The booth bullets and the FAQ answer both derive from these numbers now.
 * Change one here and both sentences follow. Do not type "two" or "four"
 * into either place again.
 */
export const BOOTH_PASSES = { startup: 2, corporate: 4 } as const;

/**
 * The 2026 tracks, frozen as the record: the names and numbers the papers
 * page lists as the tracks 2026 submissions came in against. Not used for
 * anything live — TRACKS below is the 2027 set.
 */
export const TRACKS_2026 = [
  { n: "01", name: "Finance, Capital & Investment" },
  { n: "02", name: "Market access & Cross-border trade" },
  { n: "03", name: "Climate action and sustainability" },
  { n: "04", name: "Adopting AI and Technology" },
  { n: "05", name: "Industry and Academia collaboration" },
  { n: "06", name: "Kenya Entrepreneurship Ecosystem strengthening" },
] as const;

export type Track = {
  n: string;
  slug: string;
  name: string;
  /** When it runs on summit day, as the programme prints it. */
  time: string;
  line: string;
  who: string;
  format: string;
  outcomes: readonly string[];
};

/** The two breakout blocks on summit day, as the programme times them: three
 *  sessions after the 11:00 AM plenary, three more after lunch. */
const TRACK_AM = "11:30 AM";
const TRACK_PM = "2:00 PM";

/**
 * The six 2027 tracks, in the order the Wednesday (summit day) programme
 * lists them: three breakout sessions from 11:30 AM, three from 2:00 PM.
 * Reset on 11 December 2026 from "Africa SME Summit 2027 Programme of Events
 * 1.0.1" (the updated file), which replaced the five-track version of 7
 * December. The names below are the programme's own wording.
 *
 * `name` is the linking key: a speaker's `topic` matches it exactly, which is
 * how /tracks lists who is on each track without a second copy of that
 * mapping. Change a name here and change the matching topics with it (this
 * is the rename that has bitten before). Speakers are attached only where
 * the subject is the same as the 2026 track they were confirmed on: finance,
 * market access and trade, AI and technology, industry and academia, and the
 * entrepreneurship ecosystem. Enterprise Support is new and has nobody.
 *
 * Copy (`who`, `outcomes`, `format`) is carried only where the 2026 copy
 * described the same session: Finance, Capital & Investment, Market Access
 * and Cross Border Trade, and Industry and Academia Collaboration. The AI
 * track now has a cultural-transformation angle and the ecosystem track now
 * covers policy across Africa rather than Kenya, so their 2026 copy would
 * promise something nobody has confirmed; Enterprise Support is new. Those
 * three are empty (not "TBC") until the team supplies it. The /tracks AI
 * use-case block (TRACK_EXTRAS, keyed "adopting-ai-technology") is therefore
 * not shown.
 *
 * The programme does not say whether the three sessions in a block run in
 * parallel; the copy on the site does not claim it either way.
 *
 * `/tracks` anchors are positional (#track-1 \u2026 #track-6), from this order.
 */
export const TRACKS: readonly Track[] = [
  {
    n: "01", slug: "finance-capital-investment",
    name: "Finance, Capital & Investment",
    time: TRACK_AM,
    line: "Where the money actually is, and what lenders need to see from you.",
    who: "Business owners ready to raise capital, or fix the finances they already have.",
    format: "Panel discussion + Q&A",
    outcomes: [
      "A clear map of Africa's financing options today \u2014 grants, debt, equity, and digital lending \u2014 and which one actually fits your stage",
      "What investors and lenders are really evaluating before they say yes",
      "The financing mistakes that quietly stall growth-stage businesses, and how to avoid them",
    ],
  },
  {
    n: "02", slug: "market-access-cross-border-trade",
    name: "Market Access and Cross Border Trade",
    time: TRACK_AM,
    line: "Getting your product across a border and into a new market, and building the partners to keep it there.",
    who: "Businesses ready to expand beyond their local market, within Africa and under the African Continental Free Trade Area.",
    format: "Panel discussion + Q&A",
    outcomes: [
      "Opportunities and requirements under AfCFTA and EAC trade frameworks",
      "Export documentation, compliance, and logistics essentials",
      "Case studies of African SMEs that successfully scaled cross-border",
      "Building distributor and partner networks abroad",
    ],
  },
  {
    n: "03", slug: "cultural-transformation-ai-technology",
    name: "Cultural Transformation Through Adopting AI and Technology for Business Growth",
    time: TRACK_AM,
    line: "",
    who: "",
    format: "",
    outcomes: [],
  },
  {
    n: "04", slug: "industry-academia-collaboration",
    name: "Industry and Academia Collaboration for Workforce Development",
    time: TRACK_PM,
    line: "Putting a university research team on a problem in your business.",
    who: "Researchers, institutions and entrepreneurs ready to turn research into revenue.",
    format: "Panel discussion",
    outcomes: [
      "How MSMEs can tap into university research, talent pipelines, and innovation hubs",
      "Concrete examples of industry-academia partnerships that have worked in Africa",
      "Where the real doors are \u2014 internships, incubation, applied-research partnerships",
      "Confirmed academic partners: Mount Kenya University",
    ],
  },
  {
    n: "05", slug: "policy-entrepreneurship-ecosystem",
    name: "Policy & African Entrepreneurship Ecosystem Strengthening",
    time: TRACK_PM,
    line: "",
    who: "",
    format: "",
    outcomes: [],
  },
  {
    n: "06", slug: "enterprise-support",
    name: "Enterprise Support",
    time: TRACK_PM,
    line: "",
    who: "",
    format: "",
    outcomes: [],
  },
];

/**
 * Three buyers, three reasons. The old page spoke to one.
 *
 * Regrouped 19 September 2026 at ICL's request: the original three were
 * "Corporates & county" / "Universities" / "Business owners", which put two
 * quite different audiences — corporates and county government — in one
 * card and split "business owner" and "corporate" (both really the SME
 * sector, from opposite sides of it) into different ones. Now it's SMEs and
 * the corporates who serve them together in one card, county government
 * broken out into its own (it is a distinct audience with its own reasons
 * to attend — MSMEs registered in their jurisdiction, not a market to
 * exhibit to), and universities unchanged in the middle. Array order IS
 * display order, and the middle card keeps the dark treatment regardless of
 * which audience sits there (see the i === 1 check in app/page.tsx).
 */
export const PATHS = [
  {
    who: "SMEs & corporates",
    lead: "You run an SME, or you serve one",
    body: "Meet lenders and investors who back African SMEs. Put a university research team on a problem in your business, exhibit, speak, or sponsor a track — and meet enterprises already screened through the ICL programme, whichever side of that table you're on.",
    points: ["Capital and market access", "Research support at no cost to you", "Exhibition and speaking slots", "Profile to 10,000+ across ICL platforms"],
  },
  {
    who: "Universities",
    lead: "You teach or research",
    body: "Submit a paper through the call. Place your students on live enterprise problems that count towards their qualification. Join the universities already in the programme.",
    points: ["Papers call and publishing", "Student placement into real businesses", "Industry partners for ongoing research"],
  },
  {
    who: "Governments & agencies",
    lead: "You govern where they operate",
    body: "National and local governments and trade bodies meet the people building enterprises in their jurisdiction — and the corporates who procure from them.",
    points: ["Direct access to the MSMEs in your jurisdiction", "Buyers, banks and business owners in one room", "Policy conversations grounded in real businesses"],
  },
] as const;

export const BENEFITS = [
  { t: "Publish your research", d: "Papers call open to academics and practitioners." },
  { t: "Show what you have built", d: "Innovation Expo and gallery walk for products and services." },
  { t: "Take the stage", d: "Speaking and panel opportunities across six tracks." },
  { t: "Get seen after the day", d: "Profile across ICL platforms and newsletters reaching over 10,000." },
  { t: "Meet the universities", d: "Research teams and student groups looking for live business problems." },
  { t: "Meet government", d: "Governments and public agencies in the room." },
] as const;

/**
 * The Guest of Honour, filling the running order's Welcome Remarks slot
 * below (08:50 in the confirmed programme).
 *
 * A separate export rather than a SPEAKERS entry on purpose: he is not
 * speaking on a track, so folding him into SPEAKERS would either invent a
 * `topic` that puts him on a track he isn't on, or leave `topic` untyped as
 * an exception every other entry has to special-case around. Declared here,
 * above AGENDA, so the agenda note below can read his name and title from one
 * place rather than typing them a second time.
 *
 * Corrected 19 September 2026 against the confirmed programme: the
 * placeholder running order had him in an invented 10:45 "Guest of Honour"
 * slot with no such title in the real programme. The confirmed programme
 * has him opening the day with Welcome Remarks at 08:50 — read from this
 * export in AGENDA below, so this stays the one place his facts live. He
 * also chaired a midday "University Vice Chancellors and Industry
 * Roundtable" in the 16 September programme; the 30 September confirmed
 * programme drops that session, so AGENDA no longer has a second slot
 * pointing at this export.
 *
 * `bio` added 18 September 2026, drafted from his University of Nairobi
 * profile page (see the source CV linked from profiles.uonbi.ac.ke) rather
 * than supplied directly, unlike the speakers in KEYNOTES/SPEAKERS whose
 * bios come from the person themselves — flag for review if a fuller,
 * speaker-supplied version becomes available.
 */
export const GUEST_OF_HONOUR = {
  name: "Prof. Eng. Ayub Gitau",
  // Was "Vice Chancellor" (no hyphen) until 3 October 2026, when the
  // keynote titles were normalised sitewide — Munene's own "Vice-Chancellor"
  // entry in KEYNOTES below was already hyphenated, so the two matching VC
  // titles read as two different job titles until this was caught.
  role: "Vice-Chancellor",
  org: "University of Nairobi",
  photo: "/img/guest-ayub-gitau.jpg",
  bio: [
    "Prof. Ayub Gitau is a professor of Agricultural and Biosystems Engineering at the University of Nairobi, where he has built his career across both academic and administrative roles before becoming Vice-Chancellor. He holds a PhD in Agricultural Engineering from the University of Nairobi and has been involved in significant research projects and institutional initiatives throughout his tenure there, combining academic depth with practical engineering experience.",
  ],
} as const;

/**
 * The keynote speakers, shown above the panel roster on the homepage and
 * /speakers — promoted out of the panel grid on 18 September 2026 at ICL's
 * request, so visitors meet the summit's biggest names before the panel
 * wall rather than finding them mixed into it.
 *
 * Gitau is spread from GUEST_OF_HONOUR rather than repeated, so his facts
 * stay declared in one place (he still fills the running order's Welcome
 * Remarks slot via that export — corrected 19 September 2026 from an
 * earlier, invented 10:45 "Guest of Honour" slot; see AGENDA and the note
 * on GUEST_OF_HONOUR above). Mike Mutungi moved here FROM `SPEAKERS` on
 * the same date — he is no longer a panel speaker and no longer appears on
 * the Kenya Entrepreneurship Ecosystem strengthening track page, which now
 * lists Salome Ayugi alone. His photo path (`/img/speaker-2.jpg`) is
 * unchanged; only which array points at it moved.
 *
 * Njenga Munene is new as of 18 September 2026: his bio is supplied (from I
 * Choose Life – Africa communications), his photo is a small source image
 * (264×270) upscaled to the site's 800×1000 headshot convention — ask for a
 * higher-resolution original if one becomes available, same as the two
 * softer panel photos flagged in PHOTOS above.
 *
 * Evaleen Mitei is new as of 21 September 2026, added at ICL's request from
 * a photo and biographical detail ICL supplied. She already had a
 * standalone session in AGENDA ("Transforming education through technology"
 * at 10:00) before this addition — her name and title here are kept
 * spelled exactly as AGENDA already had them (transcribed from the
 * confirmed summit programme), which ICL confirmed over a differently
 * spelled/titled version from a secondary source. Her photo, like Munene's,
 * is a small source image (265×265) upscaled to the 800×1000 convention.
 *
 * Display order is Gitau, then Mutungi, then Munene, then Mitei, then
 * Nyalita, then Ololtuaa (Munene/Mitei set 19–21 September 2026 at ICL's
 * request — UoN's VC, the convener, Zetech's VC, then TSC's CEO; Nyalita
 * added 24 September 2026 — Nairobi County's CECM for Business and Hustler
 * Opportunities. Bio supplied by ICL communications; her photo is a
 * supplied portrait (506×605) cropped and upscaled to the site's
 * 800×1000 headshot convention, same treatment as Munene's and Mitei's
 * smaller source photos above). Array order IS display order on both the
 * homepage and /speakers, so reordering this array is the only thing
 * needed to change it. Whenever this array's length changes, KEYNOTE_COUNT
 * below and the hardcoded speaker-count copy on the homepage and /speakers
 * need a look — see the comment there.
 *
 * John Lekakeny Ololtuaa was added 2 October 2026 — Principal Secretary for
 * Basic Education in Kenya's Ministry of Education. Unlike Munene, Mitei
 * and Nyalita, whose bios came from ICL communications essentially in their
 * own words, his bio is condensed from public biographical research
 * supplied alongside the request that added him (his Ministry and
 * Transition Authority career history), since no first-person bio was
 * supplied — flag for ICL to confirm before the printed programme goes to
 * press. His photo is a small supplied portrait (436×374, not the house
 * 4:5 ratio) — centre-cropped narrower rather than taller, then upscaled to
 * the site's 800×1000 convention, the same treatment as Munene's, Mitei's
 * and Nyalita's smaller source photos above.
 *
 * Prof. Shaukat Abdulrazak was added 3 October 2026, at ICL's request, from
 * public biographical research the same way Ololtuaa's bio was (no
 * first-person bio supplied — flag for ICL to confirm before print) — he is
 * Principal Secretary for the State Department for Science, Research and
 * Innovation, a department hived off under the Ministry of Education the
 * same way Basic Education is, which is why his `org` below matches
 * Ololtuaa's ("Ministry of Education") rather than naming the department
 * as if it were its own ministry. Former Director for Africa at the IAEA
 * and former CEO of NACOSTI. His photo is a supplied 593×593 square
 * headshot, centre-cropped to the house 4:5 ratio and upscaled to 800×1000,
 * same treatment as every other keynote whose source wasn't already that
 * shape.
 *
 * Display order and every role/org string were overhauled the same day,
 * both at ICL's explicit request:
 *
 * Order is now Abdulrazak, Ololtuaa, Mutungi, Gitau, Munene, Mitei, Nyalita
 * — the two Principal Secretaries first (Research, then Basic Education),
 * then the summit's own convener, then the three Vice-Chancellor/CEO
 * institutional heads, Nyalita last. This replaces every previous ordering
 * rule in this comment's older paragraphs above (Gitau-first existed only
 * because he opens the agenda, not because of seniority) — array order IS
 * display order on both the homepage and /speakers, so this reordering is
 * the only change needed to move someone.
 *
 * Titles were uniformed at the same time — several had drifted to visibly
 * different lengths and styles on the keynote cards (one spelled-out
 * "Chief Executive Officer" next to another's abbreviated "Founder & CEO";
 * one "County Executive Committee Member, Business and Hustler
 * Opportunities" running two or three times longer than "Vice-Chancellor"
 * next to it). Every role here now follows the same house shorthand:
 * standard abbreviations over spelled-out titles (CEO, CECM), "&" over
 * "and" inside a title, "Principal Secretary, <department>" as one shared
 * shape for both PS roles. This is scoped to the KEYNOTES role/org fields
 * specifically — the card title a visitor actually reads — not to prose
 * mentions of these same people elsewhere (AGENDA notes, SUMMIT_UPDATES),
 * which keep their own full phrasing and were not part of this request.
 *
 * Two keynotes now share "Ministry of Education" as `org` with different
 * `role` strings (the department name lives in the role, same shape
 * Ololtuaa already used alone) — this is intentional, not a duplicate.
 *
 * Adding Abdulrazak is also what pushed the homepage keynote grid from a
 * clean six-up to seven-up at desktop, with the tablet step widened from
 * 3-up to 4-up to avoid orphaning the seventh card alone on its own row —
 * see the comment on that grid in app/page.tsx.
 */
export const KEYNOTES = [
  {
    slug: "shaukat-abdulrazak",
    name: "Prof. Shaukat Abdulrazak",
    role: "Principal Secretary, Science, Research & Innovation",
    org: "Ministry of Education",
    photo: "/img/keynote-shaukat-abdulrazak.jpg",
    label: "Keynote speaker",
    bio: [
      "Prof. Shaukat Abdulrazak is Principal Secretary for the State Department for Science, Research and Innovation in Kenya's Ministry of Education, appointed by President William Ruto on 17 April 2025 to lead a department hived off specifically to drive science, technology, research and innovation. He previously served as Director for Africa at the International Atomic Energy Agency (IAEA) and as Chief Executive Officer of the Kenya National Commission for Science, Technology and Innovation (NACOSTI).",
      "He has led the launch of Kenya's National Bioeconomy Strategy (2026–2036), an integrated framework for harnessing biological resources across agriculture, health, forestry, fisheries and manufacturing, and is pushing universities and research bodies toward research-to-commercialisation — lifting the share of research output that reaches the market from under 10% while scaling national R&D investment toward 2% of GDP.",
    ],
  },
  {
    slug: "john-ololtuaa",
    name: "John Lekakeny Ololtuaa",
    role: "Principal Secretary, Basic Education",
    org: "Ministry of Education",
    photo: "/img/keynote-john-ololtuaa.jpg",
    label: "Keynote speaker",
    bio: [
      "John Lekakeny Ololtuaa is Principal Secretary for Basic Education in Kenya's Ministry of Education, appointed to the role in June 2026. Born in Kilgoris, Narok County, he holds a Bachelor of Education (Arts) and a Master's degree in Education Administration, both from Kenyatta University.",
      "He began his career in the education sector as a teacher in 1993, later serving as a school principal and as a district and county director of education. He went on to serve in the Transition Authority as County Transition Coordinator for Narok County, helping oversee Kenya's shift to a devolved system of governance, and was appointed Principal Secretary in the State Department of Tourism in September 2022 before his transfer to Basic Education.",
    ],
  },
  {
    slug: "mike-mutungi",
    name: "Eng. Mike Mutungi",
    role: "Founder & CEO",
    org: "I Choose Life – Africa",
    photo: "/img/speaker-2.jpg",
    label: "Keynote speaker",
    bio: [
      "Eng. Mike Mutungi is Founder and CEO of I Choose Life – Africa (ICL) and Chairman of the Association of Startup and SME Enablers of Kenya (ASSEK). He holds a Bachelor of Science in Geospatial and Space Technology from the University of Nairobi and a Master of Divinity from NIST.",
      "For over 20 years, Mike has designed programs spanning health, education, economic empowerment, leadership and governance, and institutional strengthening. He currently chairs the NGOs Network (HENNET) and sits on the boards of several organizations, including Planning Interiors and Jiinue Microcredit. He has overseen the development of strategic plans for programs and organizations across Africa, Europe, and the Middle East, and is the author of Kenya Mpya: Selecting and Holding Leaders to Account.",
    ],
  },
  {
    slug: "ayub-gitau",
    ...GUEST_OF_HONOUR,
    // Was "Welcome remarks · 8:50" until 3 October 2026 (itself corrected
    // 19 September 2026 from an invented "Guest of Honour · 10:45" that
    // didn't exist in the confirmed programme). ICL's request this time was
    // to label him a keynote speaker like everyone else in this array,
    // rather than call out his specific agenda slot on the card — he still
    // opens the day with Welcome Remarks at 08:50 in the real running
    // order (AGENDA below reads that straight from GUEST_OF_HONOUR, not
    // from this label), this only changes what the card itself displays.
    label: "Keynote speaker",
  },
  {
    slug: "njenga-munene",
    name: "Prof. Njenga Munene",
    role: "Vice-Chancellor",
    org: "Zetech University",
    photo: "/img/keynote-njenga-munene.jpg",
    label: "Keynote speaker",
    bio: [
      "Prof. Njenga Munene is Vice-Chancellor of Zetech University and a Professor of Clinical Veterinary Medicine. Before joining Zetech, he spent many years at Egerton University in teaching and administration, including a full five-year term as Deputy Vice-Chancellor for Administration and Finance, a period marked by significant improvement in the university's physical facilities and webometric ranking. He also served as Dean of the Faculty of Veterinary Medicine at the University of Nairobi.",
      "He is a Kenya Veterinary Board–registered veterinary surgeon and a trustee of the Kenya Veterinary Association. Over his career he has chaired numerous university committees and the Joint Negotiation Committee of the Inter-Public Universities Council Consultative Forum, and has authored more than 50 scientific publications. He holds a PhD and MSc in Clinical Studies and a Bachelor's degree in Veterinary Medicine from the University of Nairobi, with advanced studies in protozoan diseases at Obihiro University in Japan.",
    ],
  },
  {
    slug: "evaleen-mitei",
    name: "Evaleen Mitei",
    role: "CEO",
    org: "Teachers Service Commission",
    photo: "/img/keynote-evaleen-mitei.jpg",
    label: "Keynote speaker",
    bio: [
      "Evaleen Mitei is Chief Executive Officer of the Teachers Service Commission (TSC), the constitutional body responsible for registering, employing, deploying and managing the conduct of Kenya's teaching service. She has spent 31 years at the Commission, rising through senior leadership including Senior Deputy Director and Deputy Director in TSC's Human Resource Directorate.",
      "She has also served at the Ministry of Public Service, where she worked on the implementation of national public service reforms — institutional reform experience she now brings to managing and supporting Kenya's teachers.",
    ],
  },
  {
    slug: "anastasia-nyalita",
    name: "Dr. Anastasia Mutethya Nyalita",
    role: "CECM, Business & Hustler Opportunities",
    org: "Nairobi City County Government",
    photo: "/img/keynote-anastasia-nyalita.jpg",
    label: "Keynote speaker",
    bio: [
      "Dr. Anastasia Mutethya Nyalita is a distinguished Kenyan pharmacist, healthcare specialist, and public administrator who serves as the Nairobi City County Government's County Executive Committee Member (CECM) for Business and Hustler Opportunities. With over 20 years of senior leadership experience spanning multinational corporations, trade associations, and public service, she has built a reputation as a highly efficient, action-oriented corporate governance expert.",
    ],
  },
  {
    /* Added 12 December 2026 at ICL's request, for the 2027 programme: a
       keynote from Sustainable World Corporation, the summit's co-host.
       Name, organisation and photograph are all that has been supplied.
       `role` and `bio` are deliberately empty rather than guessed: the SWC
       website does not list him, and nothing published may assert
       biography the person has not signed off. The pages skip an empty role
       and bio. Fill both in when they arrive.

       `since: 2027` keeps him out of the 2026 recap, which derives from
       KEYNOTES_2026 below: seven keynotes took the stage in 2026. */
    slug: "charles-white",
    name: "Charles White",
    role: "",
    org: "Sustainable World Corporation",
    photo: "/img/keynote-charles-white.jpg",
    label: "Keynote speaker",
    since: 2027,
    bio: [],
  },
  {
    /* Added 12 December 2026 at ICL's request, same terms as Charles White
       above: a photograph and a name are all that has been supplied, so
       `role`, `org` and `bio` are empty rather than guessed (nothing found
       online confirms her organisation). The pages skip empty fields. Fill
       them in when they arrive. Supplied photo was 480x384 landscape,
       cropped to 4:5 around the face and enlarged, so it is soft. */
    slug: "jenny-jacobsson",
    name: "Jenny Jacobsson",
    role: "",
    org: "",
    photo: "/img/keynote-jenny-jacobsson.jpg",
    label: "Keynote speaker",
    since: 2027,
    bio: [],
  },
] as const;

/** The keynotes who took the stage in 2026, for the recap's records. */
export const KEYNOTES_2026 = KEYNOTES.filter((k) => !("since" in k));

/**
 * The 2027 keynote line-up: what the homepage and /speakers show. On
 * 12 December 2026 ICL asked for the 2026 keynotes to come off the live
 * line-up and leave only the new additions, Charles White and Jenny
 * Jacobsson. KEYNOTES above stays whole because it is also the 2026 record
 * (the recap's photographs and the press item read it); only these pages
 * switched to this list.
 */
export const KEYNOTES_2027 = KEYNOTES.filter((k) => "since" in k);

/**
 * One sentence that says who the keynote speakers are, in words.
 *
 * Exists because the homepage and /press described the same lineup in two
 * hand-typed paragraphs that drifted apart (19 October 2026, ICL spotted it):
 * the homepage listed all seven keynotes while the /press Speakers card
 * still said "Four names" and described four of them. Both now read this
 * line, and /press takes its COUNT from KEYNOTES.length, so the next speaker
 * added or dropped changes the number there on its own. The roles below still
 * have to be kept true by hand when KEYNOTES changes — the count is derived,
 * the description of who they are is not.
 */
export const KEYNOTE_SUMMARY_2026 =
  "Two Vice-Chancellors, the summit\u2019s own convener, the CEO of the Teachers Service Commission, Nairobi County\u2019s CECM for Business and Hustler Opportunities, and two Principal Secretaries \u2014 Basic Education, and Science, Research & Innovation";

/** The 2027 keynote line-up in words. Update it when a keynote is added. */
export const KEYNOTE_SUMMARY =
  "Charles White of Sustainable World Corporation and Jenny Jacobsson";

/**
 * Written-out keynote count, same "derive, don't retype" reasoning as
 * SPEAKER_COUNT above: the homepage and /speakers both say how many
 * keynote speakers there are in prose ("Two Vice-Chancellors and the
 * summit's own convener…", "Three keynote speakers…"), and that copy is
 * hardcoded English rather than a template around this — a fourth keynote
 * (Evaleen Mitei, 21 September 2026) already forced both files open to fix
 * the sentences by hand. Use these two exports for the *count* going
 * forward; the *description* of who they are still needs a human sentence,
 * since "two Vice-Chancellors, the convener and the TSC CEO" isn't
 * something `countWord` can write.
 */
export const KEYNOTE_COUNT = countWord(KEYNOTES_2027.length);
export const KEYNOTE_COUNT_CAP = countWordCap(KEYNOTES_2027.length);

/**
 * A slot in the running order.
 *
 * Most slots are one activity and one facilitator line (`note`). A few —
 * the 10:30 launches and the two blocks of concurrent tracks — are several
 * things happening under one shared time, which `sessions` exists for
 * rather than flattening them into separate top-level rows at the same
 * time (that would break `AGENDA.map`'s one-row-per-time assumption and
 * duplicate the time label). `quiet` marks logistics — arrivals, breaks,
 * prayers, the photo session — so the page can render them smaller and
 * dimmer than the actual programme content, which is what "hour by hour"
 * should read as busy with.
 */
type AgendaSession = { title: string; note: string };
type AgendaSlot = {
  time: string;
  title: string;
  note?: string;
  sessions?: readonly AgendaSession[];
  quiet?: true;
};

/**
 * The confirmed running order, transcribed from the programme I Choose Life
 * – Africa published 13 October 2026 ("Africa SME Summit 2026 Programme
 * 13.10.2026"), which supersedes the 30 September version this array held
 * before. What changed:
 *
 * - The 09:00 slot is now two linked sessions — the Quadra Helix approach
 *   (video and panel) and the Juapath and Zetech University case study —
 *   instead of the case study alone.
 * - Two morning slots are gone: Eng. Mike Mutungi's "The money exists. The
 *   problem is the meeting." (09:40) and Evaleen Mitei's TSC session
 *   (10:00). Nothing replaces them, so the Nyalita slot at 09:30 now runs
 *   straight into the 10:10 Competency Based Curriculum slot.
 * - The 2027 summit launch at 10:30 is now introduced by Nils Lindh (it was
 *   Jenny Jakobsson), with the 2027 theme reworded to "digital and green
 *   transition" in place of "cross-border trade".
 * - Every parallel track now names a moderator and a different panel; the
 *   AI and technology track is moderated by Esther Mwangi.
 * - The afternoon from networking onward moved earlier: networking and tea
 *   15:00, SEALS commissioning 15:30 (was 16:00), the Africa SME Award
 *   ceremony 15:45 (was 16:30 — see SIGNATURE_OPPORTUNITIES below, which
 *   names that same slot and moved with it). Closing remarks at 17:00 are
 *   now given by Prof. Walter Jaoko, Board Chairman, and departure is still
 *   17:30.
 *
 * Wording is the programme's own, with obvious typos corrected (see the
 * 14 October 2026 commit message for the list). Where the programme says
 * "Fleet Man" for Michael Maddy's company the site's existing "Fleet
 * Planner" is used. See AGENDA_SOURCE below for how sure this is.
 */
export const AGENDA: readonly AgendaSlot[] = [
  { time: "07:30", title: "Arrival and registration", note: "Allan Manthi, Master SEAL, I Choose Life – Africa", quiet: true },
  { time: "08:30", title: "National & East Africa anthem", note: "Led by the Master of Ceremony, Ian Muiga, Program Manager, I Choose Life – Africa", quiet: true },
  { time: "08:35", title: "Opening prayer", note: "Comfort Mwanga, student, University of Nairobi", quiet: true },
  { time: "08:40", title: "Introductions and acknowledgements", note: "Master of Ceremony, Ian Muiga, Program Manager, I Choose Life – Africa, and Neema Sere", quiet: true },
  { time: "08:50", title: "Welcome remarks", note: `${GUEST_OF_HONOUR.name}, ${GUEST_OF_HONOUR.role}, ${GUEST_OF_HONOUR.org}` },
  {
    time: "09:00",
    title: "Industry – academia collaboration: the Quadra Helix approach, and the Juapath and Zetech University case study",
    sessions: [
      { title: "The Quadra Helix approach: video and panel", note: "Moderator: Eng. Mike Mutungi, I Choose Life – Africa. Panel: Julius Karina, Director, MSMEs, Nairobi County; Dr. Henry Yatich, Mount Kenya University; Doris Wanjiku, WetBlu Luxury Leather; a student participant of the Africa SME Award; James Gachiri, Acting CEO, ASSEK" },
      { title: "Case study: Juapath and Zetech University collaboration", note: "Moderator: Eng. Mike Mutungi, I Choose Life – Africa. Panel: Kathiani Girls (Mr. Tom, Felista Mumo, Florence Chelule); Esther Mwangi, Zetech University; Mr. Sila; Dr. Tom Mboya, KICD" },
    ],
  },
  { time: "09:30", title: "Strengthening Kenya's entrepreneurship ecosystem for MSME growth, investment and job creation — a Nairobi County case study", note: "Dr. Anastasia Nyalita, County Executive Committee Member — Business and Hustler Opportunities, Nairobi City County Government" },
  { time: "10:10", title: "Competency Based Curriculum (CBE), from classroom to economy: building future-ready skills for employability, entrepreneurship and economic growth", note: "John Lekakeny Ololtuaa, CBS, Principal Secretary, State Department for Basic Education, Ministry of Education" },
  { time: "10:20", title: "From innovation to enterprise: unlocking capital and markets for Africa's next generation of innovators", note: "Prof. Abdulrazak Shaukat, Principal Secretary, State Department for Science, Research & Innovation, Kenya" },
  {
    time: "10:30",
    title: "Launches",
    sessions: [
      { title: "Juapath Research study", note: "Prof. Njenga Munene, Vice Chancellor, Zetech University" },
      { title: "Jiinue Business Accelerator platform", note: "Prof. Abdulrazak Shaukat, Principal Secretary, State Department for Science, Research & Innovation, Kenya" },
      { title: "SLP Project", note: "Tom Owour, Mission Leader, Children's Mission Africa" },
      { title: "Africa SME Summit 2027 — accelerating sustainable business growth, digital and green transition through AI and technology adoption", note: "Nils Lindh, Co-Founder, Sustainable World Corporation" },
    ],
  },
  { time: "11:20", title: "Photo session", note: "All", quiet: true },
  { time: "11:30", title: "Tea break", quiet: true },
  {
    time: "12:00",
    title: "Parallel sessions — four tracks",
    sessions: [
      { title: "Finance, Capital & Investment", note: "Moderator: Salome Ayugi, Associate Director, Sinapis. Panel: CPA Catherine Odhiambo, Chief Executive Officer, Kimisitu SACCO; Wanjau Nduba, Board Chairperson, Children's Mission Africa; Nils Lindh, Naventure; Ruth Mawia, Director, Koola Waters; CPA Patrick Maina, Intellect Illumini Advisory; CPA Thomas Ondigi, Nolands Kenya" },
      { title: "Climate action and sustainability", note: "Moderator: Salome Temba, Norex. Panel: Habib Lukaya, Country Manager, Roam Electric; Equity Bank of Kenya; Vincent Sila, CEO, Datalock; Dennis Ochieng, Chairperson, Council of SACCOs" },
      { title: "Industry and academia collaboration", note: "Moderator: Dr. Henry Yatich, Principal, Graduate Studies and Research, Mount Kenya University. Panel: Dr. Faith Yator, Kabarak University; Eric Nyamwaro, Partnerships Advisor, STEM Impact Center Kenya; Mini Muthoni, Smartcom Traders" },
      { title: "Paper presentations", note: "Dr. Hilda Muteshi, Expert Design Inclusive Business Model Consultant" },
    ],
  },
  { time: "13:00", title: "Lunch", quiet: true },
  {
    time: "14:00",
    title: "Parallel sessions — three tracks",
    sessions: [
      { title: "Adopting AI and technology for business growth and efficiency", note: "Moderator: Esther Mwangi, Director, Research and Postgraduate Studies, Zetech University. Panel: Zainabu Muti, Strathmore University; Michael Maddy, Co-Founder, Fleet Planner; David Ger, Salato; Dr. George Musumba, Dedan Kimathi University of Science and Technology; Allan Manthi, Juapath" },
      { title: "Market access and cross-border trade", note: "Moderator: Dr. Hilda Muteshi, Expert Design Inclusive Business Model Consultant. Panel: Dr. Susan Chege, Daystar University; Mercy Kimalat, CEO, ASSEK; Caroline Njeri, Digi Greens Holdings Limited; Daniel Juma, Africa Regional Representative, Global Peace Foundation; Julius Karina, Director, MSMEs, Nairobi County" },
      { title: "Kenya entrepreneurship ecosystem strengthening", note: "Moderator: Eng. Mike Mutungi, I Choose Life – Africa. Panel: Dr. Anastasia Nyalita, CECM, MSMEs, Nairobi City County; Phillip Kabii, Regional Coordinator, Children's Mission Africa; Dr. Ruth Ruhiu, Technical University of Kenya; Dr. Roselyn Kariithi, Allan Gray Philanthropy; James Gachiri, Acting CEO, ASSEK" },
    ],
  },
  { time: "15:00", title: "Tea, networking, deal making, pitching, exhibition & poster presentations", note: "Track business clinics" },
  { time: "15:30", title: "SEALS commissioning", note: "Ian Muiga, Program Manager, I Choose Life – Africa" },
  { time: "15:45", title: "Africa SME Award 2026 winners ceremony", note: "Eng. Mike Mutungi, Chief Executive Officer, I Choose Life – Africa" },
  { time: "17:00", title: "Closing remarks", note: "Prof. Walter Jaoko, Board Chairman, I Choose Life – Africa" },
  { time: "17:30", title: "Closing prayers & departure", quiet: true },
] as const;

/**
 * Where the running order came from, and how sure it is.
 *
 * Rendered under the agenda. Replaces the 14 August indicative draft: this
 * one is transcribed from a programme I Choose Life – Africa itself
 * published and dated, "AFRICA_SME_SUMMIT_2026_Program_16.09.2026", not
 * the placeholder running order it replaced. Still worth a source line
 * rather than silence — a programme this detailed, with facilitators named
 * against every slot, is the kind of thing that gets a late substitution.
 */
export const AGENDA_SOURCE = "Confirmed programme, published 13 October 2026.";

/**
 * When the day starts and ends, taken from the running order itself.
 *
 * The schema.org event times and the parking answer in the FAQ both used to
 * carry their own hardcoded 08:00, from the placeholder agenda that had
 * registration at eight. The real programme opens at 07:30, so both were
 * wrong the moment it landed. Derived here so the next programme change
 * carries them along.
 */
export const AGENDA_START = AGENDA[0].time;
export const AGENDA_END = AGENDA[AGENDA.length - 1].time;

/**
 * THE 2027 TIMETABLE — five days, 8–12 March 2027, transcribed from
 * "SWC 2027 Programme of Events 1.0.1" (received 7 December 2026), which
 * replaces the 27.11.2026 timetable. The summit day is Wednesday 10 March
 * (NEXT_SUMMIT); Monday and Tuesday are at Woodmere Grand Hotel; Thursday is
 * industry visits and Friday excursions and departure.
 *
 * Dates are not typed here: each day carries `offset`, its distance in days
 * from NEXT_SUMMIT.starts (the summit day), so moving the summit date moves
 * the whole week and the weekday names follow — which also means the offsets
 * must be changed if the five-day span ever moves relative to the summit day.
 *
 * Times are as printed on a row. Where the PDF draws one session across
 * several merged rows with its text centred, the session takes the time of
 * the first row of that block, or "Morning" where the first row belongs to
 * another line of the same block (opening prayers, then the day's topic). The
 * PDF's 5:00 PM "Departure" bar runs Tuesday to Thursday here; Monday has no
 * departure and Friday has its own at 2:00 PM. The 8:00 AM arrivals banner
 * runs across all five days, Friday included, as printed.
 *
 * `kind` only changes how a row looks: "break" rows are quiet, "arrival"
 * and "departure" are the day's bookends. `note` is the programme's own
 * one-line description under a session; `list` is parallel sub-items.
 */
export type TimetableItem = {
  time: string;
  title: string;
  /** The programme's one-line description of the session. */
  note?: string;
  /** Sub-items listed under the title. */
  list?: readonly string[];
  kind?: "break" | "arrival" | "departure";
};
export type TimetableDay = {
  id: string;
  /** Days from NEXT_SUMMIT.starts (Wednesday 10 March): Monday −2 … Friday +2. */
  offset: number;
  /** The day's heading in the programme. */
  theme: string;
  /** Where it is, where the programme names a place. */
  place?: string;
  /** True for the summit day — the tab that opens first. */
  main?: true;
  items: readonly TimetableItem[];
};

const T_ARRIVE: TimetableItem = { time: "8:00 AM", title: "Arrivals and registration", kind: "arrival" };
const T_TEA_AM: TimetableItem = { time: "10:30 AM", title: "Tea break", kind: "break" };
const T_LUNCH: TimetableItem = { time: "1:00 PM", title: "Lunch break", kind: "break" };
const T_TEA_PM: TimetableItem = { time: "4:00 PM", title: "Tea break", kind: "break" };
const T_DEPART: TimetableItem = { time: "5:00 PM", title: "Departure", kind: "departure" };
const T_PD: TimetableItem = { time: "11:00 AM", title: "Personal Development", list: ["Sustainability"] };
/** The summit day's breakout sessions, read from TRACKS so the timetable and
 *  /tracks cannot disagree about which session runs when. */
const BREAKOUTS_AM = TRACKS.filter((t) => t.time === TRACK_AM).map((t) => t.name);
const BREAKOUTS_PM = TRACKS.filter((t) => t.time === TRACK_PM).map((t) => t.name);

export const TIMETABLE_2027: readonly TimetableDay[] = [
  {
    id: "mon",
    offset: -2,
    theme: "Personal Development",
    place: "Woodmere Grand Hotel",
    items: [
      T_ARRIVE,
      { time: "8:30 AM", title: "Opening prayers" },
      { time: "9:00 AM", title: "Personal Development", list: ["Sustainability"] },
      T_TEA_AM,
      T_PD,
      T_LUNCH,
      { ...T_PD, time: "2:00 PM" },
      T_TEA_PM,
    ],
  },
  {
    id: "tue",
    offset: -1,
    theme: "Business Development",
    place: "Woodmere Grand Hotel",
    items: [
      T_ARRIVE,
      { time: "8:30 AM", title: "Opening prayer, welcome and purpose of the day" },
      { time: "8:50 AM", title: "Leader or follower? Competing in the sustainability transition" },
      { time: "9:10 AM", title: "Kenya\u2019s move to IFRS S1 and S2: what it means for SMEs" },
      { time: "9:30 AM", title: "Sustainability reporting: what it means for business" },
      { time: "10:00 AM", title: "Where do you stand? Live SME readiness assessment" },
      T_TEA_AM,
      {
        time: "11:00 AM",
        title: "Training clinics: three parallel tracks",
        list: [
          "A \u00b7 From compliance to competitiveness",
          "B \u00b7 Designing a sustainable business strategy",
          "C \u00b7 AI-powered SMEs",
        ],
      },
      { time: "12:15 PM", title: "Roadmap lab: my 90-day action plan" },
      T_LUNCH,
      { time: "2:00 PM", title: "Panel: financing the transition" },
      { time: "2:45 PM", title: "Matchmaking hub: advisers, universities and financiers" },
      { time: "3:30 PM", title: "Tracking the journey: 10 \u2192 20 \u2192 100" },
      T_TEA_PM,
      { time: "4:30 PM", title: "Day 2 wrap-up: commitments, evaluation and main summit preview" },
      T_DEPART,
    ],
  },
  {
    id: "wed",
    offset: 0,
    theme: "Main Summit",
    place: "Emara Ole Sereni",
    main: true,
    items: [
      T_ARRIVE,
      { time: "8:30 AM", title: "National Anthem and Opening Prayer" },
      { time: "9:00 AM", title: "Introductions and Acknowledgements" },
      { time: "9:10 AM", title: "Sustainable World Corporation Global" },
      { time: "9:15 AM", title: "State of African SMEs" },
      { time: "9:30 AM", title: "Scaling the Growth of Africa\u2019s SMEs" },
      { time: "10:00 AM", title: "Keynote Address" },
      {
        time: "10:15 AM",
        title: "Launches",
        list: [
          "Nairobi City County MSMEs Policy",
          "Kenya ESOs Assessment Report",
          "Scaling Sustainable SMEs Growth in Africa Baseline Report",
          "KBIT Curriculum",
        ],
      },
      T_TEA_AM,
      { time: "11:00 AM", title: "Sustainable Business Competitiveness" },
      { time: "11:30 AM", title: "Breakout sessions", list: BREAKOUTS_AM },
      T_LUNCH,
      { time: "2:00 PM", title: "Breakout sessions", list: BREAKOUTS_PM },
      { time: "3:30 PM", title: "SWC 2027 Awards", list: ["Best ESOs", "Best SMEs", "Best University"] },
      T_TEA_PM,
      { time: "4:30 PM", title: "Networking, deal making, pitching and exhibition" },
      T_DEPART,
    ],
  },
  {
    id: "thu",
    offset: 1,
    theme: "Industry Visits",
    items: [
      T_ARRIVE,
      { time: "8:30 AM", title: "Opening prayers" },
      { time: "9:00 AM", title: "Visit to Spring Valley Coffee" },
      T_TEA_AM,
      { time: "11:00 AM", title: "Visit to Safaricom" },
      T_LUNCH,
      { time: "2:30 PM", title: "Visit to Konza Technopolis, Machakos County" },
      T_TEA_PM,
      { time: "4:30 PM", title: "Evaluation & Feedback" },
      T_DEPART,
    ],
  },
  {
    id: "fri",
    offset: 2,
    theme: "Excursions & Departure",
    items: [
      T_ARRIVE,
      { time: "8:30 AM", title: "Game Safari Drive at the Nairobi National Park" },
      T_TEA_AM,
      { time: "11:00 AM", title: "Shopping at the Maasai Market" },
      T_LUNCH,
      { time: "2:00 PM", title: "Departure", kind: "departure" },
    ],
  },
];

/** One programme day's calendar parts, from NEXT_SUMMIT.starts plus the
 *  day's offset. Fixed to Nairobi time so server and browser agree. */
export function programmeDay(offset: number) {
  const d = new Date(Date.parse(NEXT_SUMMIT.starts) + offset * 86_400_000);
  const f = (o: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Nairobi", ...o }).format(d);
  return {
    weekday: f({ weekday: "long" }),
    weekdayShort: f({ weekday: "short" }),
    day: f({ day: "numeric" }),
    month: f({ month: "long" }),
    monthShort: f({ month: "short" }),
    year: f({ year: "numeric" }),
  };
}

/** "8–12 March 2027" — the five-day span, derived from the first and last
 *  day offsets above, so it cannot drift from the timetable. */
export function programmeSpanLabel(): string {
  const first = programmeDay(TIMETABLE_2027[0].offset);
  const last = programmeDay(TIMETABLE_2027[TIMETABLE_2027.length - 1].offset);
  return `${first.day}–${last.day} ${last.month} ${last.year}`;
}

/** Full ISO timestamp for the summit's own countdown (see Countdown.tsx),
 *  built from DATE_ISO and the agenda's own opening time rather than a
 *  second typed date — registration opens at AGENDA_START, so that is the
 *  moment the homepage counts down to. */
export const SUMMIT_STARTS = `${DATE_ISO}T${AGENDA_START}:00+03:00`;


export const FAQ = [
  { q: `When is the Africa SME Summit ${NEXT_SUMMIT.year}?`, a: `${NEXT_SUMMIT.label}, at ${NEXT_SUMMIT.venue}, ${NEXT_SUMMIT.place}.${NEXT_SUMMIT.dateConfirmed ? "" : " The exact date is not set yet — it will be announced on this site and sent to everyone on the updates list."}` },
  { q: "How do I book?", a: TICKETING_OPEN ? "Tickets are on sale now. Use the ticket button on any page." : `Register on this site, and you are sent straight on to TikoHub, our ticketing partner, to choose and pay for your pass. The 2027 passes are ${TICKETS_2027.map((t) => `${t.tier} ${passPriceText(t)}`).join(", ")}. Non-Kenyans pay in USD and Kenyan residents in KES.` },
  { q: `What is the ${NEXT_SUMMIT.year} summit for?`, a: NEXT_SUMMIT.purpose },
  { q: "What happened in 2026?", a: `The 2026 summit took place on ${DATE_LONG} at ${EVENT.venue}. The recap has the photographs, the award winners, what the speakers said and the six commitments made on the day.` },
  { q: `Can I exhibit, sponsor or speak in ${NEXT_SUMMIT.year}?`, a: "Tell us. Stand, partnership and session enquiries are open now through the exhibit, partner and contact pages, and the team will confirm 2027 terms as the date is fixed." },
] as const;

/**
 * Partners, in the order they appear on the homepage.
 *
 * `logo` files are built from the supplied originals by the pipeline
 * described in README under "Partner logos". They are all 400x192 WebP with
 * transparency, each scaled to roughly equal optical area rather than equal
 * height — nine logos ranging from a 5.6:1 wordmark to a 0.66:1 crest look
 * nothing alike if you match their heights. Because every file is the same
 * size, one CSS rule sizes all of them and the balance holds at every
 * breakpoint. Drop in a replacement at the same dimensions and it will sit
 * correctly without touching the markup.
 *
 * `name` is the accessible name, so it must read as the organisation would
 * write it.
 */
export const PARTNERS = [
  /* The convener leads. Everything below it is a partner alongside; ICL is
     the organisation doing the convening, so it reads first rather than
     alphabetically or by tier. */
  { name: "I Choose Life – Africa",        logo: "/img/partners/i-choose-life.webp" },
  { name: "Government of Kenya",           logo: "/img/partners/government-of-kenya.webp" },
  { name: "Sverige",                       logo: "/img/partners/sverige.webp" },
  { name: "University of Nairobi",         logo: "/img/partners/university-of-nairobi.webp" },
  { name: "Sustainable World Corporation", logo: "/img/partners/sustainable-world-corporation.webp" },
  { name: "Children's Mission",            logo: "/img/partners/childrens-mission.webp" },
  { name: "Access",                        logo: "/img/partners/access.webp" },
  { name: "Mount Kenya University",        logo: "/img/partners/mount-kenya-university.webp" },
  { name: "ASSEK",                         logo: "/img/partners/assek.webp" },
  { name: "Zetech University",             logo: "/img/partners/zetech-university.webp" },
  { name: "JuaPath",                       logo: "/img/partners/juapath.webp" },
  { name: "Build & Restore",               logo: "/img/partners/build-and-restore.webp" },
] as const;

/**
 * The SME network — real businesses ICL works alongside, shown on /network.
 *
 * NOT the same thing as PARTNERS above. PARTNERS is the convening/sponsor
 * lockup that scrolls on the homepage (government, universities, corporate
 * sponsors). This is a directory of small and growing Kenyan businesses —
 * the kind of company the summit itself exists to support — each with its
 * own story, not just a logo. Do not merge the two lists: a university
 * crest and a fencing-post manufacturer's logo do not belong in the same
 * rotation, and this list is meant to be read, not skimmed past.
 *
 * Every fact below is transcribed from the company's own profile/brochure
 * as supplied to ICL (28-30 September 2026) — nothing here is estimated or
 * invented. `highlight` is always a stated fact about where the business is
 * TODAY (traction), never a target, projection or 2030 ambition, even when
 * a source PDF's own headline number is a target — check the source before
 * changing one. `links` includes only contact details the source actually
 * lists; a company with no public website (e.g. WhatsApp-only) simply has
 * fewer entries, never an invented one.
 *
 * `sector` must be a key from SME_SECTORS below. Logos are cropped from
 * each company's own PDF cover (see scripts/ if this ever needs redoing)
 * and sit on a white card in the UI regardless of a logo's own background,
 * so mismatched source-file backgrounds (photo, dark, white) all read
 * consistently — see components/SmeDirectory.tsx.
 *
 * SME_SECTORS' `blurb` is a short, sector-level line written from the
 * companies actually grouped under it (never generic category copy) — it
 * fronts that sector's own card on /network, before any business appears.
 * /network was redesigned 1 October 2026 at ICL's (boss's) request, renamed
 * from "Network" to "SMEs" and rebuilt sector-cards-first: visitors pick a
 * sector card, then see its businesses — there is no "All" filter sitting
 * above a flat list of all ten any more, by explicit request. See
 * components/SmeDirectory.tsx.
 *
 * Every entry carries a `profile`: the company's own profile PDF, served
 * from /public/profiles/<slug>.pdf and offered as a download button on its
 * card (components/SmeDirectory.tsx). Added 8 October 2026 from the PDFs
 * ICL supplied that day (Digigreens, Bumblebee, Biztimam Technologies,
 * WetBlu, Salato, Emon, Smartcom, Kibs, Pivot Point) plus the profiles
 * supplied earlier for everyone else. Floyd Line Investment and MC Stanley
 * Ndeto Entertainment have never supplied a PDF, so theirs are one-page
 * summaries generated from the text on their card here. Drop a real PDF
 * over the same filename when they send one. Smartcom Traders and Pivot
 * Point also have no logo of their own in their profiles, so their tiles
 * are plain typographic name tiles, not logos; swap in the real file at
 * the same path (/img/network/smartcom.webp, /img/network/pivotpoint.webp)
 * when supplied.
 *
 * 8 October 2026: Biztimam Ventures Limited replaced by Biztimam
 * Technologies from its new profile. Same company as far as the site is
 * concerned, but its new profile is software and systems only, so it moved
 * from "services" to "tech". Emon Authentic Foods (spices) and Smartcom
 * Traders (tallow and personal care) joined agribusiness; Kibs Auto Works
 * and Pivot Point Consulting & Logistics joined services, whose blurb was
 * reworded to stay true with them in it. Digigreens, Bumblebee and WetBlu
 * copy refreshed from their new profiles; Salato's new profile matched
 * what was already here.
 *
 * 1 October 2026: added MikeLabs, Serene Global Healthcare Consultant and
 * Salato from newly supplied profiles, after checking each against what
 * was already here (Vigingi Africa and WetBlu by Misshiks had already been
 * added earlier and were left alone). MikeLabs and Salato are both
 * software companies with no existing sector that fit them, so this added
 * a fifth sector, "tech" — label "Technology & Innovation" — rather than
 * force-fitting them into "services". Its card reuses marigold (see
 * components/SmeDirectory.tsx's colour maps): five sectors and four
 * brand colours means one colour repeats, and marigold (already on
 * "services", card 4) is never adjacent to or stacked on tech (card 5,
 * alone in its own row) in the two-column grid, so the repeat doesn't
 * read as a mix-up.
 */
export const SME_SECTORS = [
  {
    key: "agribusiness", label: "Agribusiness & Food",
    blurb: "Growers, processors and food brands turning Kenyan produce, spices and livestock by-products into market-ready products.",
  },
  {
    key: "products", label: "Products & Manufacturing",
    blurb: "Leather goods and recycled-plastic manufacturing, built to outlast what they replace.",
  },
  {
    key: "health", label: "Health, Sport & Youth",
    blurb: "Mental health care and youth sport, building resilience on and off the field.",
  },
  {
    key: "services", label: "Services & Events",
    blurb: "Hands-on service businesses — events, vehicle repair, logistics and advisory — that keep other businesses running.",
  },
  {
    key: "tech", label: "Technology & Innovation",
    blurb: "Software, systems and AI builders turning real operations — from the back office to the ticket gate — into working digital systems.",
  },
] as const;

export const SME_NETWORK = [
  {
    slug: "digigreens-holdings",
    name: "Digigreens Holdings Ltd",
    sector: "agribusiness",
    logo: "/img/network/digigreens.webp",
    profile: "/profiles/digigreens-holdings.pdf",
    tagline: "Value addition to cut post-harvest losses",
    blurb: "Grew from a fresh-produce grower into a value-addition agribusiness — cold-pressed avocado, macadamia and castor oils, roasted nuts, coffee and herbs — connecting farm, processing, packaging and market so raw Kenyan produce earns more before it leaves the country.",
    highlight: "Partners with KEPROBA and KAM, and backs women's and youth groups along its value chain to stabilise farmer incomes and cut post-harvest losses.",
    location: "Nairobi, Kenya",
    links: [
      { label: "Website", href: "https://www.digigreensholdings.co.ke" },
      { label: "Email", href: "mailto:digigreens1@gmail.com" },
      { label: "Call", href: "tel:+254722918706" },
      { label: "Instagram", href: "https://www.instagram.com/digigreensholdings/" },
    ],
  },
  {
    slug: "gfarm-aqua-solutions",
    name: "G-FARM Aqua Solutions",
    sector: "agribusiness",
    logo: "/img/network/gfarm.webp",
    profile: "/profiles/gfarm-aqua-solutions.pdf",
    tagline: "Climate-smart aquaculture, youth-led",
    blurb: "A Kisumu-based, youth-led social enterprise building hatcheries, pond systems and clean-water innovation, paired with green-blue skills training for young people entering aquaculture.",
    highlight: "100+ youth trained; one operational hatchery already running its own clean-water system.",
    location: "Kisumu County, Kenya",
    since: 2021,
    links: [
      { label: "Email", href: "mailto:nueragroup042@gmail.com" },
      { label: "Call", href: "tel:+254712996561" },
    ],
  },
  {
    slug: "jilly-and-tilly-comidas",
    name: "Jilly & Tilly Comidas",
    sector: "agribusiness",
    logo: "/img/network/jillytilly.webp",
    profile: "/profiles/jilly-and-tilly-comidas.pdf",
    tagline: "Quality food, at your doorstep, on the go",
    blurb: "A women-led Nairobi food enterprise delivering farm-fresh chicken, eggs, artisan granola and fresh juices straight to households, offices and events — founded in 2019 on personal savings.",
    highlight: "220 customers served and KES 1.2M in sales processed, Aug 2025 to Sep 2026.",
    location: "Nairobi, Kenya",
    since: 2019,
    links: [
      { label: "WhatsApp", href: "https://wa.me/254713822604" },
    ],
  },
  {
    slug: "floyd-line-investment",
    name: "Floyd Line Investment Ltd",
    sector: "agribusiness",
    logo: "/img/network/floydline.webp",
    profile: "/profiles/floyd-line-investment.pdf",
    tagline: "Healthy soils. Abundant food. A cooler planet.",
    blurb: "An integrated organic and regenerative food-production platform building climate-resilient agriculture — from crops, livestock and agroforestry through to carbon and nature credits.",
    highlight: "Work advances 11 of the UN's 17 Sustainable Development Goals.",
    location: "Kenya",
    links: [],
  },
  {
    slug: "emon-authentic-foods",
    name: "Emon Authentic Foods Enterprise",
    sector: "agribusiness",
    logo: "/img/network/emon.webp",
    profile: "/profiles/emon-authentic-foods.pdf",
    tagline: "Pure. Natural. Fresh.",
    blurb: "A Nairobi spice maker trading as Mannu's Spices, producing pure ground spices and masalas — pilau, tea, chicken, meat and curry blends, plus ginger, cumin, turmeric and paprika — free of additives and preservatives, for retail shops, franchises, wholesalers, schools and hotels across Nairobi and Mombasa.",
    highlight: "Reports sales growing from KSh 800,000 in 2023/24 to KSh 1.6 million in 2025/26.",
    location: "Embakasi Central, Nairobi",
    since: 2023,
    links: [
      { label: "Email", href: "mailto:em.ngonga@gmail.com" },
      { label: "Call", href: "tel:+254723614201" },
    ],
  },
  {
    slug: "smartcom-traders",
    name: "Smartcom Traders",
    sector: "agribusiness",
    logo: "/img/network/smartcom.webp",
    profile: "/profiles/smartcom-traders.pdf",
    tagline: "Natural wellness crafted with purpose",
    blurb: "A woman-owned Nairobi enterprise turning responsibly sourced animal fats into packaged consumer products — Smartcom Signature Tallow for cooking, plus tallow body butter, lip balm and beard oil — and adding value to the livestock chain locally.",
    highlight: "Signature Tallow reached the market in 2025; B2B partnerships, retail and regional reach are next.",
    location: "Nairobi, Kenya",
    since: 2012,
    links: [
      { label: "Email", href: "mailto:signaturetallow@gmail.com" },
      { label: "Call", href: "tel:+254721823532" },
    ],
  },
  {
    slug: "wetblu-by-misshiks",
    name: "WetBlu by Misshiks",
    sector: "products",
    logo: "/img/network/wetblu.webp",
    profile: "/profiles/wetblu-by-misshiks.pdf",
    tagline: "Statement leather, made to keep",
    blurb: "A women-owned Nairobi leather brand, founded by Doris Wanjiku, crafting premium bags and accessories — work and executive bags, travel duffels, laptop sleeves, eyewear cases and sandals — designed as pieces to use for years, not replace every season.",
    highlight: "Lean, design-led model: WetBlu keeps design and quality control while cutting, stitching and assembly go to local specialists.",
    location: "Nairobi, Kenya",
    links: [
      { label: "Email", href: "mailto:wetblubymisshiks26@gmail.com" },
      { label: "WhatsApp", href: "https://wa.me/254704108810" },
    ],
  },
  {
    slug: "vigingi-africa",
    name: "Vigingi Africa Limited",
    sector: "products",
    logo: "/img/network/vigingi.webp",
    profile: "/profiles/vigingi-africa.pdf",
    tagline: "Recycled plastic, built to outlast timber",
    blurb: "Turns hard-to-recycle waste plastic into rot-proof, termite-proof fencing posts for farms, homes, ranches and commercial sites — no tree cut down to fence sustainably.",
    highlight: "20+ year life expectancy, with zero rot or termite risk.",
    location: "Buruburu, Nairobi",
    links: [
      { label: "Website", href: "https://www.vigingi.co.ke" },
      { label: "Email", href: "mailto:vigingiafrika@gmail.com" },
      { label: "Call", href: "tel:+254740692271" },
    ],
  },
  {
    slug: "build-and-restore",
    name: "Build & Restore Counselling Services",
    sector: "health",
    logo: "/img/network/bnr.webp",
    profile: "/profiles/build-and-restore.pdf",
    tagline: "Your well-being is in safe hands",
    blurb: "A Nairobi team of counselling and clinical psychologists with 20+ years of combined experience, offering individual, couples, family and workplace mental health care across two locations.",
    highlight: "Accepts UAP (Old Mutual), CIC and MINET-administered corporate insurance.",
    location: "Westlands & Karen, Nairobi",
    links: [
      { label: "Website", href: "https://bnrcouns.com" },
      { label: "Email", href: "mailto:info@bnrcouns.com" },
      { label: "Call", href: "tel:+254738785466" },
    ],
  },
  {
    slug: "bumblebee-sports-academy",
    name: "Bumblebee Sports Academy",
    sector: "health",
    logo: "/img/network/bumblebee.webp",
    profile: "/profiles/bumblebee-sports-academy.pdf",
    tagline: "From tennis roots to multi-sport powerhouse",
    blurb: "A Karen-based sports development company, established 2011. Tennis is the flagship, and the academy is growing into a multi-sport home for school programmes, holiday camps and talent development that build discipline and character alongside athletic skill.",
    highlight: "1,000+ children introduced to sport across Nairobi's leading schools, with 15+ years of programme delivery.",
    location: "Karen, Nairobi",
    since: 2011,
    links: [
      { label: "Website", href: "https://www.bumblebeesports.co.ke" },
      { label: "Email", href: "mailto:info@bumblebeesports.co.ke" },
      { label: "Call", href: "tel:+254725795305" },
    ],
  },
  {
    slug: "serene-global-healthcare-consultant",
    name: "Serene Global Healthcare Consultant",
    sector: "health",
    logo: "/img/network/serene.webp",
    profile: "/profiles/serene-global-healthcare-consultant.pdf",
    tagline: "Transforming Healthcare Across Africa",
    blurb: "A healthcare consultancy partnering with hospitals and health institutions to strengthen how they operate — facility design, patient journeys, staffing, insurance claims and revenue-process flow.",
    highlight: "Partners with hospitals on everything from facility design to insurance-claims recovery and revenue-process optimisation.",
    location: "Kenya",
    links: [
      { label: "Website", href: "https://sereneconsultancies.manus.space/" },
      { label: "Email", href: "mailto:info@sereneconsultancies.co.ke" },
      { label: "Call", href: "tel:+254729616026" },
    ],
  },
  {
    slug: "mc-stanley-ndeto-entertainment",
    name: "MC Stanley Ndeto Entertainment",
    sector: "services",
    logo: "/img/network/mcstanley.webp",
    profile: "/profiles/mc-stanley-ndeto-entertainment.pdf",
    tagline: "Making your events memorable",
    blurb: "A full-service event planning, MC, DJ and sound company covering weddings, dowry ceremonies, corporate functions and community events across Kenya.",
    highlight: "One-stop service: planning, MC, DJ and sound, under a single team.",
    location: "Kenya",
    links: [
      { label: "Email", href: "mailto:mcstanleyndeto@gmail.com" },
      { label: "Call", href: "tel:+254721743065" },
    ],
  },
  {
    slug: "kibs-auto-works",
    name: "Kibs Auto Works Ltd",
    sector: "services",
    logo: "/img/network/kibs.webp",
    profile: "/profiles/kibs-auto-works.pdf",
    tagline: "We restore, maintain and keep you moving",
    blurb: "A full-service motor workshop on Southern Bypass, off Lang'ata Road — mechanical repairs, servicing, auto electrical, panel beating, spray painting and spare parts for Toyota, Nissan, Mazda, Mercedes-Benz, BMW, Land Rover and more, with an itemised quotation on every job.",
    highlight: "10 technicians serving around 300 customers a year, all under one roof.",
    location: "Southern Bypass, Nairobi",
    since: 2010,
    links: [
      { label: "Email", href: "mailto:kibsautoworks@gmail.com" },
      { label: "Call", href: "tel:+254724311034" },
    ],
  },
  {
    slug: "pivot-point-consulting-logistics",
    name: "Pivot Point Consulting & Logistics",
    sector: "services",
    logo: "/img/network/pivotpoint.webp",
    profile: "/profiles/pivot-point-consulting-logistics.pdf",
    tagline: "Sustainable value chains, climate-smart logistics",
    blurb: "A Kenyan advisory and operations enterprise working across circular-economy business models, clean-energy integration and climate-aligned logistics, partnering with agribusinesses, non-profits, social enterprises and communities on supply chains, market research and field data systems.",
    highlight: "Has built circular business models and solar-energy integration for agricultural partners across Western Kenya and Nairobi.",
    location: "Nairobi & Kisumu, Kenya",
    links: [
      { label: "Call", href: "tel:+254799919163" },
    ],
  },
  {
    slug: "mikelabs",
    name: "MikeLabs",
    sector: "tech",
    logo: "/img/network/mikelabs.webp",
    profile: "/profiles/mikelabs.pdf",
    tagline: "Build. Break. Secure.",
    blurb: "An AI-first technology company based in Nairobi, engineering practical digital systems — AI assistants, websites, databases, dashboards, automation and cloud deployments — for schools, SMEs and service businesses that want to operate digitally.",
    highlight: "One team covering AI systems, web apps, databases, automation, cloud and security — not six separate vendors.",
    location: "Shujaa Mall, Kayole, Kenya",
    links: [
      { label: "Website", href: "https://mikelabs.co.ke" },
      { label: "WhatsApp", href: "https://wa.me/254792805340" },
    ],
  },
  {
    slug: "salato",
    name: "Salato",
    sector: "tech",
    logo: "/img/network/salato.webp",
    profile: "/profiles/salato.pdf",
    tagline: "Events. Tickets. Experiences.",
    blurb: "A Nairobi event-ticketing platform where organisers sell tickets online, take payment securely through Paystack, and issue every ticket as a PDF with its own QR code — delivered by email and WhatsApp, and scanned at the gate.",
    highlight: "A flat 6% per ticket sold, with payouts paid directly to each organiser's own Paystack subaccount.",
    location: "Nairobi, Kenya",
    since: 2026,
    links: [
      { label: "Website", href: "https://salato.app" },
      { label: "Email", href: "mailto:hello@salato.app" },
      { label: "Call", href: "tel:+254701450691" },
    ],
  },
  {
    slug: "biztimam-technologies",
    name: "Biztimam Technologies",
    sector: "tech",
    logo: "/img/network/biztimam.webp",
    profile: "/profiles/biztimam-technologies.pdf",
    tagline: "Technology that moves business forward",
    blurb: "A Nairobi software and systems company building its own SaaS platforms — EasyQnA for live event questions and polls, Malipay for property management and GamiKonnect for grassroots esports — alongside systems integration and managed IT support for enterprises and public-sector bodies.",
    highlight: "Three in-house platforms, each built for a different sector, plus end-to-end delivery from solution design to support.",
    location: "Koinange Street, Nairobi",
    links: [
      { label: "Website", href: "https://www.biztimamtechnologies.com" },
      { label: "Email", href: "mailto:tech@biztimamtechnologies.africa" },
      { label: "Call", href: "tel:+254780405211" },
    ],
  },
] as const;

/**
 * Service provider categories, shown on /providers — the finance, legal,
 * talent, tech and growth-support partners SMEs need, browsed the same
 * sector-cards-first way SME_NETWORK is on /network (see
 * components/ServiceProviderDirectory.tsx). Added 1 October 2026 at ICL's
 * (boss's) request.
 *
 * Colour comes from `colourOf` in ServiceProviderDirectory.tsx, which
 * indexes a category's position in this array modulo 4 into the same
 * four brand colours TRACKS and /tracks use (marigold, clay, indigo,
 * palm) — never a fifth colour of its own, and it keeps working
 * correctly at any array length, seven included.
 *
 * `blurb` fronts that category's own card, same job SME_SECTORS' blurb
 * does on /network.
 *
 * 2 October 2026: "AI & Technology" relabelled "AI, Technology &
 * Innovations" and "Climate Action & Sustainability" added as a seventh
 * category, both at ICL's (boss's) request — climate/clean-energy
 * partners (solar, waste, water, carbon) didn't fit any of the other six.
 */
export const SERVICE_PROVIDER_CATEGORIES = [
  {
    key: "finance", label: "Finance, Capital & Investment",
    blurb: "Lenders, investors and structured-finance partners who fund SME growth.",
  },
  {
    key: "market-access", label: "Market Access & Cross-Border Trade",
    blurb: "Partners who help a business sell beyond its own market, and across Africa.",
  },
  {
    key: "talent", label: "Talent Management",
    blurb: "Recruitment, HR and workforce partners who help a growing business hire well.",
  },
  {
    key: "ai-technology", label: "AI, Technology & Innovations",
    blurb: "Tech vendors and AI tools built for the African MSME context, not enterprise budgets.",
  },
  {
    key: "legal", label: "Legal Services",
    blurb: "Lawyers and compliance partners who keep a growing business on the right side of the law.",
  },
  {
    key: "incubators-accelerators", label: "Incubators & Accelerators",
    blurb: "Programmes that take a business from early traction to investment-ready.",
  },
  {
    key: "climate-action-sustainability", label: "Climate Action & Sustainability",
    blurb: "Partners helping SMEs adopt cleaner energy, cut waste and build climate-resilient operations.",
  },
] as const;

/**
 * The service-provider profile template, downloadable from /providers —
 * same static-asset pattern as BROCHURE_URL, PROGRAMME_URL and
 * PARTNERSHIP_PROPOSAL_URL above: no server, no download-tracking beyond
 * whatever the host provides.
 *
 * Built 1 October 2026, revised into a full professional template (cover
 * page, story, mission/vision/values, products, target market, team,
 * achievements, portfolio, contact, worked example) 2 October 2026, and
 * its category checklist corrected the same day to match
 * SERVICE_PROVIDER_CATEGORIES above exactly (seven categories now, "AI,
 * Technology & Innovations" rather than the stale "AI & Technology") —
 * the template and the live category list must never drift apart, since a
 * provider picks their category straight off this sheet.
 *
 * SERVICE_PROVIDER_EMAIL below is the address the template itself already
 * tells providers to send it back to; the "Email your profile" button on
 * /providers just opens the same address with a pre-filled subject, so
 * clicking it and emailing the completed template are the same action.
 */
export const SERVICE_PROVIDER_TEMPLATE_URL = "/templates/africa-sme-summit-service-provider-template.docx";

/**
 * Where a filled-in service-provider template gets sent — ICL's own
 * communications inbox, not EVENT.email (the named event-coordinator
 * address used for ticketing, sponsorship and general contact). Kept
 * deliberately separate: this is the first intake for /providers, so
 * completed templates should land wherever ICL actually triages them,
 * rather than through the main contact line alongside everything else.
 */
export const SERVICE_PROVIDER_EMAIL = "communications@ichooselife.or.ke";

type ServiceProviderLink = { label: string; href: string };
type ServiceProvider = {
  slug: string;
  name: string;
  category: (typeof SERVICE_PROVIDER_CATEGORIES)[number]["key"];
  logo: string;
  tagline: string;
  blurb: string;
  highlight: string;
  location: string;
  since?: number;
  links: readonly ServiceProviderLink[];
};

/**
 * Service providers themselves — empty at launch, 1 October 2026.
 * /providers ships with the six categories above and zero providers
 * listed: ICL is distributing a profile template (same field shape as
 * ServiceProvider above) to companies for the first intake, so this fills
 * in after that comes back — populate it the same way SME_NETWORK was
 * populated, transcribing only facts the provider's own submission states,
 * nothing invented. components/ServiceProviderDirectory.tsx handles the
 * zero-providers-per-category state explicitly (an invitation to apply,
 * not a broken-looking empty grid), so this staying empty for a while is
 * an expected state, not a bug.
 */
export const SERVICE_PROVIDERS: readonly ServiceProvider[] = [];

/**
 * Site photography.
 *
 * Every key here is rendered by something. Do not add one speculatively —
 * `hero` and `heroVideo` both sat here unused, the second promising a video
 * hero that was never built, and the instructions attached to them described
 * work that would have changed nothing on the page.
 *
 * The seven headshots are real. `floor` is the one placeholder left.
 */
export const PHOTOS = {
  /* Speaker headshots, 800x1000, INDEXED IN THE SAME ORDER AS `SPEAKERS`.
     Adding a speaker without adding a photo at the matching index puts the
     wrong face under a person's name, so change the two together.

     1 is extracted from the printed flyer — adequate but not ideal, ask the
     speaker for the original if a sharper result turns up. 3 and 4 were
     replaced 16 September 2026 with supplied originals (Michael Maddy,
     Henry Yatich); 5, 6 and 7 are already supplied originals. 8-20 are
     the thirteen speakers added the same day. Every one of 3-20 is cropped
     to 4:5, face-anchored, by hand — never automatically — following the
     convention `scripts/build-speaker-headshots.py` set out. Two of them
     (Henry Yatich, now at index 2, and Eric Nyamwaro, now at index 13) come
     from a small supplied photo and are visibly softer once enlarged to
     800x1000; ask each for a higher-resolution original when one is
     available.

     21 (Catherine Odhiambo, added 24 September 2026) is the same situation
     as Anastasia Nyalita in KEYNOTES: a supplied 500x500 photo, centre-
     cropped to 4:5 (400x500) and upscaled to 800x1000 rather than the
     original-pixels crop the rest of this comment describes — there was no
     source large enough for a no-resampling crop.

     speaker-2.jpg (Mike Mutungi) is deliberately absent from this array —
     he moved to KEYNOTES on 18 September 2026 and is no longer one of the
     panel speakers this array backs. The file itself was not deleted or
     renumbered; KEYNOTES below points at it directly by its existing path.

     floor.jpg is still a placeholder — it sits behind the closing section at
     25% opacity. Replace it with photography from last year's conference
     under the same filename and no code changes.

     For a quick comp while you wait for the real photo, swap the value for a
     seeded Picsum URL, e.g.
       floor: "https://picsum.photos/seed/asm-floor/1600/900"                */
  speakers: [
    "/img/speaker-3.jpg",
    "/img/speaker-4.jpg",
    "/img/speaker-5.jpg",
    "/img/speaker-6.jpg",
    "/img/speaker-7.jpg",
    "/img/speaker-8.jpg",
    "/img/speaker-9.jpg",
    "/img/speaker-10.jpg",
    "/img/speaker-11.jpg",
    "/img/speaker-12.jpg",
    "/img/speaker-13.jpg",
    "/img/speaker-14.jpg",
    "/img/speaker-15.jpg",
    "/img/speaker-16.jpg",
    "/img/speaker-17.jpg", // Kelvin Waihura (ex "Kelvin Karobio" — name
                           // corrected and photo replaced 1 October 2026,
                           // supplied portrait already 4:5, resized not cropped)
    "/img/speaker-18.jpg",
    "/img/speaker-19.jpg",
    "/img/speaker-20.jpg",
    "/img/speaker-21.jpg",
    "/img/speaker-22.jpg", // Nabintu (SWC), supplied portrait 659x824 resized to 800x1000
  ],
  floor: "/img/floor.jpg",

  /* Venue photography, added 24 September 2026 at ICL's request for the
     homepage header's new venue button (see VenueHoverButton.tsx and the
     "Inside Ole Sereni" gallery section on /press) — nine photos supplied
     by ICL: the building from outside, the entrance, the lobby, and five
     of the function spaces the summit will actually use. Resized to a
     1400px long edge and re-encoded as WEBP (quality 82), the same
     treatment as the /press flyer image, since these are full photographs
     rather than face-cropped headshots and don't need the speakers'
     800x1000 convention.

     The header's hover preview uses `PHOTOS.venue.slice(0, 5)` — the
     first five entries below — as a quick orientation lap; the /press
     gallery renders the full array, same order.

     `venueLogo` (added 25 September 2026) is Emara Ole Sereni's own
     roundel — the ostrich-and-sun mark, cropped square from the supplied
     logo file with its wordmark dropped (illegible at the ~18px it renders
     at in the homepage header's "Venue" segment) and padded back to a
     square on white. It is a brand mark, not a photo, so it stays out of
     the `venue` gallery array below and is referenced on its own. */
  venueLogo: "/img/venue/venue-logo.webp",
  venue: [
    /* First five are also the header hover-preview's set, in this exact
       order — a quick orientation lap (outside, in, hall, view), not the
       whole tour. Keep any newly curated preview photos in the first five
       slots if this array is ever reordered. */
    { src: "/img/venue/venue-exterior.webp", alt: "Aerial view of the Ole Sereni hotel on Mombasa Road, its red entrance tower rising above open grassland" },
    { src: "/img/venue/venue-entrance.webp", alt: "Ole Sereni's red-and-cream entrance tower and covered driveway" },
    { src: "/img/venue/venue-lobby.webp", alt: "Ole Sereni's reception desk beneath woven pendant lights" },
    { src: "/img/venue/venue-hall.webp", alt: "Ole Sereni's Pride Hall laid out banquet-style with round tables for a conference" },
    { src: "/img/venue/venue-terrace.webp", alt: "Ole Sereni's rooftop terrace, dining tables looking out over the plains" },
    { src: "/img/venue/venue-stairs.webp", alt: "A seating area overlooking Ole Sereni's double-height lobby, lit by a chandelier" },
    { src: "/img/venue/venue-boardroom.webp", alt: "A long boardroom table set for a meeting, overlooking Ole Sereni's gardens" },
    { src: "/img/venue/venue-buffet-1.webp", alt: "A buffet spread at Ole Sereni, chafing dishes of roasted vegetables" },
    { src: "/img/venue/venue-buffet-2.webp", alt: "A buffet spread at Ole Sereni, rice and vegetable dishes" },
  ],
} as const;

/**
 * Photographs from the summit itself, 15 October 2026 at Ole Sereni — the
 * set supplied by ICL on 19 October 2026, shown at the very top of /press
 * as a full-width slideshow with a sliding rail of enlarged thumbnails
 * beneath it (see SummitHero.tsx), above the pre-summit updates.
 *
 * Each photo is two files made from the supplied JPEG: `src` at a 2000px
 * long edge for the large frame, `thumb` at 720px for the rail and the
 * "see all" grid, both WEBP. Order is a deliberate tour rather than
 * filename order: the hall and the stage first, then discussions, the
 * partnership moment on stage, the exhibition, the SEALS commissioning and
 * the students' candle moment, and the certificate presentations last.
 *
 * `fit: "contain"` is for the portrait photograph, which would be cut to
 * a thin slice by the wide frame; it is shown whole over a blurred copy
 * of itself instead.
 * Alt text describes the scene only — nobody is named, since we do not
 * have a verified caption list. Add a name here only once ICL has
 * confirmed it.
 *
 * DUPLICATES REMOVED, 19 October 2026, at ICL's request ("a few pictures
 * where the same person appears twice"): the 46 supplied frames held ten
 * near-identical second shots of the same moment, and were thinned to 36
 * by dropping the weaker of each pair — the second mint-green-jacket
 * speaker (8266, kept 8263), the second shot of the speaker at the mic
 * with the seated panel (8234, kept 8232), three of the five frames of
 * the on-stage handshake group (8304, 8309, 8311; kept 8310 and 8312),
 * the second cake-cutting (8557, kept 8555), the second certificate
 * handover to the same student (8550, kept 8549), the second identical
 * group of students with certificates (8590, kept 8589), the repeat of
 * the exhibition stand (8420, kept 8419) and the repeat hall view (8320,
 * kept 8321). The files are still in public/img/summit/; to bring one
 * back, restore its line here.
 *
 * The photographer's mark sits in the bottom-right corner of every image,
 * as supplied.
 */
export const SUMMIT_PHOTOS: readonly {
  src: string; thumb: string; alt: string; fit?: "contain";
}[] = [
  { src: "/img/summit/8326.webp", thumb: "/img/summit/thumb/8326.webp", alt: "Panellists seated on stage in front of the screen listing the summit's keynote speakers" },
  { src: "/img/summit/8321.webp", thumb: "/img/summit/thumb/8321.webp", alt: "The conference hall lit in pink and gold, delegates at round tables and a speaker on the large screen" },
  { src: "/img/summit/8317.webp", thumb: "/img/summit/thumb/8317.webp", alt: "The stage and large screen at the front of the hall, with delegates seated at round tables" },
  { src: "/img/summit/8297.webp", thumb: "/img/summit/thumb/8297.webp", alt: "Delegates seated at round tables listening during a session" },
  { src: "/img/summit/8281.webp", thumb: "/img/summit/thumb/8281.webp", alt: "Guests at a round table in the hall, listening to a speaker" },
  { src: "/img/summit/8232.webp", thumb: "/img/summit/thumb/8232.webp", alt: "A speaker addressing the hall from the stage, with panellists seated beside the Africa SME Summit backdrop" },
  { src: "/img/summit/8263.webp", thumb: "/img/summit/thumb/8263.webp", alt: "A speaker in a mint-green jacket speaking beside the podium", fit: "contain" },
  { src: "/img/summit/8257.webp", thumb: "/img/summit/thumb/8257.webp", alt: "Panellists seated in a row on stage, listening to a colleague speak" },
  { src: "/img/summit/8241.webp", thumb: "/img/summit/thumb/8241.webp", alt: "Two panellists in conversation on stage, one speaking into a microphone" },
  { src: "/img/summit/8387.webp", thumb: "/img/summit/thumb/8387.webp", alt: "Three panellists on stage in front of the Africa SME Summit 2026 screen, one speaking" },
  { src: "/img/summit/8282.webp", thumb: "/img/summit/thumb/8282.webp", alt: "A speaker presenting from the podium in front of a large slide" },
  { src: "/img/summit/8339.webp", thumb: "/img/summit/thumb/8339.webp", alt: "Students and delegates in discussion around a table" },
  { src: "/img/summit/8348.webp", thumb: "/img/summit/thumb/8348.webp", alt: "Delegates and students in a group discussion" },
  { src: "/img/summit/8310.webp", thumb: "/img/summit/thumb/8310.webp", alt: "Two men shaking hands on stage as a woman in a blue dress looks on" },
  { src: "/img/summit/8312.webp", thumb: "/img/summit/thumb/8312.webp", alt: "A group posing together on stage in front of the screen" },
  { src: "/img/summit/8316.webp", thumb: "/img/summit/thumb/8316.webp", alt: "A large group posing together across the stage" },
  { src: "/img/summit/8418.webp", thumb: "/img/summit/thumb/8418.webp", alt: "Delegates, students and guests gathered for a group photograph in the hall" },
  { src: "/img/summit/8419.webp", thumb: "/img/summit/thumb/8419.webp", alt: "Visitors at the Jiinue Business Accelerator and JuaPath exhibition stand" },
  { src: "/img/summit/8468.webp", thumb: "/img/summit/thumb/8468.webp", alt: "An exhibitor showing jars of natural products to a visitor" },
  { src: "/img/summit/8444.webp", thumb: "/img/summit/thumb/8444.webp", alt: "Three delegates wearing summit lanyards, smiling for the camera" },
  { src: "/img/summit/8455.webp", thumb: "/img/summit/thumb/8455.webp", alt: "Delegates gathered around a phone, talking" },
  { src: "/img/summit/8577.webp", thumb: "/img/summit/thumb/8577.webp", alt: "Two delegates seated at a table during a session" },
  { src: "/img/summit/8477.webp", thumb: "/img/summit/thumb/8477.webp", alt: "The SEALS Commissioning 2026 cake, with partner logos behind it" },
  { src: "/img/summit/8555.webp", thumb: "/img/summit/thumb/8555.webp", alt: "Guests and students cutting the SEALS Commissioning cake together" },
  { src: "/img/summit/8515.webp", thumb: "/img/summit/thumb/8515.webp", alt: "School students in uniform standing together, one speaking into a microphone" },
  { src: "/img/summit/8525.webp", thumb: "/img/summit/thumb/8525.webp", alt: "Students standing with their hands on their hearts" },
  { src: "/img/summit/8534.webp", thumb: "/img/summit/thumb/8534.webp", alt: "Two men lighting a candle on stage" },
  { src: "/img/summit/8539.webp", thumb: "/img/summit/thumb/8539.webp", alt: "Students passing candlelight from one to another" },
  { src: "/img/summit/8666.webp", thumb: "/img/summit/thumb/8666.webp", alt: "Delegates seated around a table" },
  { src: "/img/summit/8549.webp", thumb: "/img/summit/thumb/8549.webp", alt: "A student receiving a certificate on stage in front of the Africa SME Summit backdrop" },
  { src: "/img/summit/8553.webp", thumb: "/img/summit/thumb/8553.webp", alt: "A student receiving a certificate from a young woman on stage" },
  { src: "/img/summit/8578.webp", thumb: "/img/summit/thumb/8578.webp", alt: "A school student receiving a certificate from a guest of honour" },
  { src: "/img/summit/8589.webp", thumb: "/img/summit/thumb/8589.webp", alt: "Students in school uniform holding certificates and posing with a guest on stage" },
  { src: "/img/summit/8603.webp", thumb: "/img/summit/thumb/8603.webp", alt: "A group of students and teachers holding certificates on stage" },
  { src: "/img/summit/8616.webp", thumb: "/img/summit/thumb/8616.webp", alt: "Four students holding certificates beside a guest of honour" },
  { src: "/img/summit/8625.webp", thumb: "/img/summit/thumb/8625.webp", alt: "A student holding her certificate of excellence" },
];

/** Why people actually give up a working day. Not features — reasons. */
export const REASONS = [
  { n: "01", t: "Capital", d: "Banks, funds and guarantee schemes that finance African SMEs, and people who will walk you through what they look for." },
  { n: "02", t: "Research", d: "Universities looking for live enterprise problems. Bring yours and leave with a team on it." },
  { n: "03", t: "Buyers", d: "Corporates and public buyers who procure from businesses this size, in more than one market." },
  { n: "04", t: "Proof", d: "The gallery walk puts your product in front of people who can place an order, not just admire it." },
  { n: "05", t: "The room", d: "Everyone here runs or serves a small business in Africa. No tourists." },
] as const;

/**
 * Meta Pixel.
 *
 * The id is config, not content, but it lives here for the same reason
 * everything else does: one file to look in. Empty string disables the pixel
 * entirely — `components/MetaPixel.tsx` renders nothing without it, which is
 * how you turn tracking off for a preview deploy without deleting code.
 *
 * NOTE: this is the first third-party request the site makes. /privacy tells
 * visitors the site runs no tracking; that claim does not survive this and
 * has to be rewritten before launch. See docs/privacy-review-notes.md.
 */
export const META_PIXEL_ID = "1700326121192587";

/**
 * LinkedIn Insight Tag partner id, from Campaign Manager → Analytics →
 * Insight Tag.
 *
 * Blank disables the tag entirely — `components/LinkedInInsight.tsx` renders
 * nothing and the site makes no LinkedIn request — which is how a preview
 * deploy runs without it.
 *
 * Never guess this value. A wrong partner id sends this site's traffic into
 * somebody else's advertising account, and nothing here would look broken.
 */
export const LINKEDIN_PARTNER_ID = "9923012";

/**
 * Form endpoint.
 *
 * The site is a static export, so there is no server to receive a form POST.
 * Every form here submits to an external form service — create a form at
 * Formspree (or Tally, or Basin), paste the endpoint below, and submissions
 * land in an inbox and a dashboard.
 *
 * Until this is set, forms fall back to a mailto so nothing is ever a dead
 * end — but set it before launch. A mailto loses you roughly half of the
 * people who would otherwise have filled the form in.
 */
export const FORM_ENDPOINT = "https://formspree.io/f/xeajeyqa";

/**
 * Where every website form is saved: a Google Sheet, through a small Google
 * Apps Script web app (scripts/google-sheet-signups.gs has the script and the
 * 5-minute setup). Added 29 October 2026 because the Formspree form above
 * failed for visitors ("That did not send") and gave ICL no place to read the
 * sign-ups.
 *
 * Paste the web app URL (it ends in /exec) between the quotes. While it is
 * empty: the ticket sign-up opens a pre-filled email instead of saving, and
 * the other forms keep using FORM_ENDPOINT above. Once it is set, ALL forms
 * save to the sheet, each form on its own tab, and Formspree is not used.
 */
export const SIGNUP_ENDPOINT = "https://script.google.com/macros/s/AKfycbyNMFw8ZTcY709B1OJbHyTxfOcXoA3VvKLClYTRy8xaK7HyyQz_VwlPyhPOxEGR9WSI/exec";

/**
 * The partnership proposal PDF, downloadable from /partner — the actual
 * rate card SPONSOR_TIERS below is now sourced from (see that comment).
 * Same static-asset pattern as BROCHURE_URL and PROGRAMME_URL: no server,
 * no download-tracking beyond whatever the host provides.
 *
 * This is a different document from BROCHURE_URL — that one is the general
 * summit overview (date, tracks, speakers); this one is specifically the
 * sponsorship rate card and the two signature opportunities below. Both
 * stay downloadable from /partner; neither replaces the other.
 */
export const PARTNERSHIP_PROPOSAL_URL = "/partnership/africa-sme-summit-2026-partnership-proposal.pdf";

/**
 * Sponsorship packages. Tier names (`tier`) and prices are unchanged since
 * the 21 September 2026 partnership-proposal sourcing; every `includes`
 * list below was replaced 5 October 2026 with the four exact package
 * lists ICL shared directly in chat (its own current, authoritative
 * version — not the proposal PDF's wording, which this supersedes for
 * `includes` only; PARTNERSHIP_PROPOSAL_URL above still links the PDF
 * itself and was not asked to change).
 *
 * `title` is the proposal's own name for the tier ("Associate Partner" for
 * Bronze, and so on) — shown alongside the metal name on /partner, not in
 * place of it, since both appear on the proposal.
 *
 * `cta` is the proposal's own button copy per tier, and it is not uniform
 * on purpose: Bronze/Silver/Gold are a direct booking ("Secure", "Claim a
 * track"), Platinum is not — the proposal calls it a negotiated enquiry,
 * not a checkout, so its button points at the enquiry form on this page
 * rather than BOOKING_URL. See the tier === "Platinum" check on /partner.
 *
 * MODEL CHANGED 5 October 2026. `includes` USED TO hold only what was
 * genuinely new at each tier, with /partner flattening every tier up to
 * and including a card's own to build its full list
 * (`SPONSOR_TIERS.slice(0, i + 1)`). That broke under the new lists: ICL
 * gave each tier a different, absolute delegate-pass count (4, 5, 6, 8)
 * and Gold/Platinum different speaking-slot lengths (7 min, 10 min), and
 * flattening those as "new" bullets on top of lower tiers would show two
 * contradictory counts on one card (e.g. Platinum reading "Six delegate
 * passes" AND "Eight delegate passes"). `includes` now holds each tier's
 * complete, standalone list, exactly as shared and in the order given,
 * and /partner reads `t.includes` directly with no flattening — see the
 * matching comment there. Reordering this array no longer changes what
 * any other tier claims to include; each tier's card is just its own
 * array now.
 */
export const SPONSOR_TIERS = [
  {
    tier: "Bronze", title: "Associate Partner", price: "125,000", currency: "KES",
    limit: "Open", cta: "Secure Associate", featured: false,
    includes: [
      "3×3m exhibition booth",
      "Four delegate passes",
      "Materials in the delegate bag",
      "Logo on the website, delegate pack and any related Summit communication",
      "Copy of the post-summit report",
      "Named in the post-summit report",
    ],
  },
  {
    tier: "Silver", title: "Platform Partner", price: "250,000", currency: "KES",
    limit: "Open", cta: "Secure Platform", featured: false,
    includes: [
      "45-minute track panel slot",
      "3×3m exhibition booth",
      "Five delegate passes",
      "Materials in the delegate bag",
      "Logo on the website, delegate pack and any related Summit communication",
      "Copy of the post-summit report",
      "Named in the post-summit report",
    ],
  },
  {
    tier: "Gold", title: "Track Partner", price: "500,000", currency: "KES",
    limit: "6 — one per track", cta: "Claim a track", featured: false,
    includes: [
      "7-minute speaking opportunity to all delegates",
      "45-minute track panel slot",
      "Track chair or co-chair",
      "3×3m exhibition booth",
      "Six delegate passes",
      "Materials in the delegate bag",
      "Logo on the website, delegate pack and any related Summit communication",
      "Copy of the post-summit report",
      "Named in the post-summit report",
    ],
  },
  {
    tier: "Platinum", title: "Convening Partner", price: "1,000,000", currency: "KES",
    limit: "1 only", cta: "Enquire", featured: true,
    includes: [
      "10-minute speaking opportunity to all delegates",
      "45-minute track panel slot",
      "Track chair or co-chair",
      "3×3m exhibition booth",
      "Eight delegate passes",
      "Materials in the delegate bag",
      "Logo on the website, delegate pack and any related Summit communication",
      "Copy of the post-summit report",
      "Named in the post-summit report",
    ],
  },
] as const;

/**
 * Two opportunities the proposal keeps outside the four tiers entirely —
 * each goes to a single partner, by application, negotiated directly with
 * the convener rather than booked off a price list. Added to /partner
 * 21 September 2026, as its own section after the tier grid, so they read
 * as a different kind of offer rather than a fifth row bolted onto the
 * table above.
 *
 * The Award's `time` here must match its AGENDA slot above — moved from
 * 16:00 to 16:30 on 30 September 2026, when the confirmed programme
 * shifted the whole afternoon, then from 16:30 to 15:45 on 14 October 2026
 * with the 13 October programme (SEALS commissioning now precedes it at
 * 15:30).
 */
export const SIGNATURE_OPPORTUNITIES = [
  {
    time: "15:45",
    moment: "The peak of the day",
    name: "The Africa SME Award 2026",
    body: "The winners are announced from the stage in front of the entire summit, at the emotional high point of the programme. Naming rights place a partner's brand permanently against Kenyan enterprise achievement — the most photographed, most reported moment of the day.",
  },
  {
    time: "10:30",
    moment: "The platform launch",
    name: "The Jiinue Business Accelerator",
    body: "Kenya's new enterprise assessment and investor-matching platform launches from this stage, introduced by the Principal Secretary for Science, Research & Innovation. Association with the launch positions a partner at the origin of national infrastructure, not merely at an event.",
  },
] as const;

/**
 * /accelerator — a new page for the Jiinue Business Accelerator Platform,
 * added 5 October 2026 at Mike's (ICL CEO's) request, in five sections:
 * Faculty, Sessions, Graduants, Certification, and Africa SME Award
 * winners.
 *
 * CORRECTED 5 October 2026, same day: the platform is not a future
 * project — it is already built and live at jiinuehub.com, and already
 * handles assessments, capacity-building, matching businesses to service
 * providers and investors, and certifying attendees. The page's job
 * changed from "describe something not built yet" to "get the right
 * people (businesses, service providers, academia) to click through and
 * start" — ACCELERATOR.url, .ctaLine and .ctaButton below exist for that,
 * and ACCELERATOR_CERTIFICATION now states the real mechanism (certified
 * on the platform itself) rather than holding the detail back.
 *
 * 8 October 2026: ICL supplied the programme's real curriculum, so
 * ACCELERATOR_SESSIONS (an empty list) became ACCELERATOR_MONTHS below —
 * twelve sessions in three months, each with its learning objective and
 * key deliverables, in the order ICL wrote them. Deliberately NOT stated
 * anywhere, because the curriculum doesn't say: how sessions are
 * delivered (online, in person, hybrid), cohort dates, eligibility, cost,
 * places, or what it takes to earn the certificate beyond reaching
 * Session 12. Add those here when ICL confirms them, never from
 * assumption. Session 11 ends with the top three enterprises advancing to
 * present at "the Africa SME Award" — no edition or year, on purpose: a
 * 12-session programme can't finish before 15 October 2026, so this must
 * not read as feeding the Award held the day of the summit.
 *
 * What is still unconfirmed is the summit-day specifics: who is on the
 * faculty roster, who the actual graduates and Africa SME Award winners are — the
 * platform launches live from the summit stage at 10:30 on
 * EVENT.dateLabel (see the matching AGENDA slot and the "platform launch"
 * entry in SIGNATURE_OPPORTUNITIES above, both reused rather than
 * retyped), and the Award's winners aren't named until the 15:45 ceremony
 * the same day. Rather than invent placeholder names, every list below
 * (ACCELERATOR_FACULTY, _GRADUATES, _AWARD_WINNERS) starts
 * empty and /accelerator shows an honest "to be announced"-style notice
 * in its place — the same convention SUMMIT_UPDATES/TAG_ORDER already
 * uses on /press ("a tag with nothing posted to it yet simply renders no
 * section at all"). Add real entries here once the programme actually has
 * a faculty roster, a session list, graduates or named winners, in the
 * same shape KEYNOTES/SPEAKERS already use, and the matching notice on
 * /accelerator disappears on its own.
 */
export const ACCELERATOR = {
  name: "Jiinue Business Accelerator",
  url: "https://jiinuehub.com",
  tagline: "Kenya's enterprise assessment and investor-matching platform",
  launchTime: "10:30",
  launchIntroRole: "Principal Secretary, State Department for Science, Research & Innovation",
  body: "Jiinue assesses a business, then matches it with the investors, lenders and service providers most likely to actually back it — built to shorten the distance between a business that is ready to grow and the capital that could get it there. The platform is live today at jiinuehub.com; the summit stage is where it's introduced to the room, not where it begins.",
  ctaLine: "If you're a business, a service provider or in academia — click to start today.",
  ctaButton: "Start on Jiinue Hub",
} as const;

/**
 * The four sections of /accelerator that the nav's dropdown links to, in the
 * order the boss asked for (13 October 2026). They are jump links down the
 * one page, not separate routes: `id` must match the `id` on the matching
 * <section> in app/accelerator/page.tsx. "Africa SMEs Award Winners" is the
 * boss's label for the dropdown; the section's own on-page eyebrow still
 * reads "Africa SME Award winners".
 */
export const ACCELERATOR_SECTIONS = [
  { id: "faculty", label: "Faculty" },
  { id: "sessions", label: "Sessions" },
  { id: "graduants", label: "Graduants" },
  { id: "award-winners", label: "Africa SMEs Award Winners" },
] as const;

export const ACCELERATOR_FACULTY: readonly {
  name: string; role: string; org: string; photo: string; bio: readonly string[];
}[] = [];

/**
 * The programme's curriculum, supplied by ICL 8 October 2026: three months,
 * four sessions each, every session with one learning objective and its key
 * deliverables, in ICL's own wording (trailing full stops dropped from the
 * deliverables so they read as a list; nothing else reworded). Rendered on
 * /accelerator and, from the same data, in the downloadable syllabus PDF
 * (scripts/build-accelerator-syllabus.mjs) — change a session here and
 * rebuild the PDF, never edit the two separately.
 *
 * `number` is the session's position across all twelve, not within its
 * month. `subtitle` is the parenthetical ICL gave only Session 1.
 */
export const ACCELERATOR_MONTHS: readonly {
  month: number;
  title: string;
  sessions: readonly {
    number: number;
    title: string;
    subtitle?: string;
    objective: string;
    deliverables: readonly string[];
  }[];
}[] = [
  {
    month: 1,
    title: "Foundation & Business Fundamentals",
    sessions: [
      {
        number: 1,
        title: "Stepping In Session",
        subtitle: "Orientation & Baseline Assessment",
        objective: "Align expectations, establish baseline performance metrics, and introduce participants to the accelerator journey and peer network.",
        deliverables: [
          "Completed enterprise baseline diagnostic scorecard",
          "Signed accelerator participation agreement and milestone roadmap",
        ],
      },
      {
        number: 2,
        title: "Financial Literacy & Cash Flow Management",
        objective: "Master cash flow forecasting, decode financial statements, and understand working capital requirements for scaling SMEs.",
        deliverables: [
          "12-month rolling cash flow projection template",
          "Unit economics and break-even analysis calculator for each enterprise",
        ],
      },
      {
        number: 3,
        title: "Market Access & Value Proposition Refinement",
        objective: "Sharpen customer segmentation, articulate a clear unique value proposition (UVP), and map out scalable distribution channels.",
        deliverables: [
          "Completed Business Model Canvas or Lean Canvas",
          "Market entry or expansion strategy brief",
        ],
      },
      {
        number: 4,
        title: "Operations, Governance, & Compliance",
        objective: "Identify regulatory bottlenecks, implement robust internal controls, and establish solid legal and corporate governance foundations.",
        deliverables: [
          "Legal and regulatory compliance checklist",
          "Core Standard Operating Procedures (SOPs) manual outline",
        ],
      },
    ],
  },
  {
    month: 2,
    title: "Growth, Technology, & Scaling",
    sessions: [
      {
        number: 5,
        title: "Digital Transformation & AI Adoption",
        objective: "Identify cost-effective digital tools and AI applications to automate workflows, streamline marketing, and improve customer service.",
        deliverables: [
          "Enterprise digital audit report",
          "Customized tech-stack and automation implementation plan",
        ],
      },
      {
        number: 6,
        title: "Talent Acquisition, Leadership, & Team Building",
        objective: "Transition from founder-led sales and operations to building empowered, high-performing teams with clear Key Performance Indicators (KPIs).",
        deliverables: [
          "Organizational chart and core job description templates",
          "Performance management and goal-setting framework",
        ],
      },
      {
        number: 7,
        title: "Strategic Partnerships & Industry-Academia Collaboration",
        objective: "Leverage institutional research, talent pipelines, and innovation ecosystems to fuel business growth.",
        deliverables: [
          "University-SME collaboration brief or R&D partnership concept note",
        ],
      },
      {
        number: 8,
        title: "Product Development & Innovation Strategy",
        objective: "Systematically gather customer feedback, manage product lifecycles, and iterate on core offerings to capture higher margins.",
        deliverables: [
          "Product roadmap and customer feedback loop framework",
        ],
      },
    ],
  },
  {
    month: 3,
    title: "Investment Readiness & Culmination",
    sessions: [
      {
        number: 9,
        title: "Investment Readiness & Pitch Deck Masterclass",
        objective: "Understand investor psychology, valuation metrics, and how to structure a compelling, data-backed funding request.",
        deliverables: [
          "A polished 12-slide investor pitch deck",
          "Executive summary and one-pager for investors",
        ],
      },
      {
        number: 10,
        title: "Mock Pitching & Feedback Round",
        objective: "Test the pitch under simulated pressure, refine storytelling, and address tough questions regarding unit economics and risk.",
        deliverables: [
          "Individualized mentor feedback report with actionable critique",
          "Refined script and Q&A defense playbook",
        ],
      },
      {
        number: 11,
        title: "Final Pitching Competition",
        objective: "Showcase business growth, strategic vision, and market traction before an expert judging panel.",
        deliverables: [
          "Live pitch presentation",
          "Selection and announcement of the top three enterprises advancing to present at the Africa SME Award",
        ],
      },
      {
        number: 12,
        title: "Graduation & Networking Showcase",
        objective: "Celebrate milestone completion, establish enduring industry connections, and interface directly with prospective investors and partners.",
        deliverables: [
          "Jiinue Business Accelerator Certificate of Completion",
          "Investor and stakeholder networking directory",
        ],
      },
    ],
  },
];

/** The curriculum as a download — built by scripts/build-accelerator-syllabus.mjs. */
export const ACCELERATOR_SYLLABUS = {
  url: "/programme/jiinue-business-accelerator-syllabus.pdf",
  label: "Download the syllabus (PDF)",
} as const;

export const ACCELERATOR_GRADUATES: readonly {
  name: string; business: string; photo?: string;
}[] = [];

/**
 * Unlike the other four ACCELERATOR_* lists, this one isn't "to be
 * announced" — certification is a real, already-live mechanism of the
 * platform itself (confirmed by ICL 5 October 2026), not a detail waiting
 * on the first cohort. `body` says so plainly; see the ACCELERATOR doc
 * comment above for why this differs from the others.
 */
export const ACCELERATOR_CERTIFICATION = {
  body: "Your Jiinue Business Accelerator Certificate of Completion is issued at Session 12, the Graduation & Networking Showcase. Certification is handled on Jiinue Hub itself, so there's no separate process to chase.",
} as const;

export const ACCELERATOR_AWARD_WINNERS: readonly {
  name: string; business: string; category?: string; photo?: string;
}[] = [];

/**
 * The proposal's own deadline: a partner confirmed by this date appears in
 * the printed programme, on delegate badges and across the remaining
 * campaign; one confirmed after it still gets everything their tier
 * promises, just not in print — materials have already gone. Derived
 * label, never typed elsewhere, same rule as every other date in this file.
 */
export const PARTNER_PRINT_DEADLINE = "2026-10-01T23:59:00+03:00";
export const PARTNER_PRINT_LABEL = new Date(PARTNER_PRINT_DEADLINE).toLocaleDateString(
  "en-GB", { weekday: "long", day: "numeric", month: "long" }
);

/**
 * Press release, issued 12 August 2026.
 *
 * DO NOT TEMPLATE LIVE VALUES INTO THIS. Everywhere else on the site, a
 * price or a date must derive from the constants above — that rule exists so
 * the site cannot contradict itself. Here it is inverted: a press release is
 * a dated document that went out to journalists. If `EARLY_BIRD_LABEL` were
 * interpolated into the body, the release would silently rewrite itself on
 * 16 September and no longer match the copy anyone was sent.
 *
 * So the prose is frozen and the numbers are literal, on purpose.
 * `PRESS_RELEASE.checked` records what was true when it was written, so a
 * reader can see whether the release has aged.
 *
 * Frozen from the moment it is sent, not from the moment it is written. Four
 * details were corrected against `SPEAKERS` and `EVENT` before issue: Susan
 * Ndungu's employer, Henry Yatich's title, the venue's full name, and the
 * omission of the convener from the speaker list. Once journalists have the
 * text, corrections mean a second release with its own date — editing a
 * quote someone has already filed is how a newsroom stops trusting you.
 *
 * Changed 20 September 2026: /press no longer renders this release — the
 * page is now the SUMMIT_UPDATES feed below. PRESS_RELEASE stays here,
 * unrendered, because it is still the correct thing to paste into an email
 * or hand a journalist directly; it just isn't the page anymore.
 */
export const PRESS_RELEASE = {
  kicker: "For immediate release",
  /* The issue date, and it must be the day the release actually goes out.
     Still unsent as of 14 August. If it slips further, move this — a release
     whose dateline predates the facts in it reads as recycled. */
  dateline: "NAIROBI, KENYA — August 14, 2026",
  headline:
    "Africa SME Summit Will Bring Capital, Academia, and Enterprise Into the Same Room This October",
  standfirst:
    "Kenya has 7.4 million small businesses. On October 15, the people who can help them grow will meet them halfway.",
  /* What the body asserts, as at the issue date. Check against the live
     constants before sending; do not rewrite the body to match. */
  checked: { earlyBird: "5,800", standard: "6,800", earlyBirdEnds: "August 31, 2026", eventDate: "October 15, 2026" },
  body: [
    "The Africa SME Summit, a new one-day convening for Kenya's small business economy, will take place October 15, 2026, at the Chandaria Centre for Performing Arts, University of Nairobi. The summit is convened by I Choose Life – Africa in partnership with the University of Nairobi, and brings investors, banks, universities, and government together with the enterprises they exist to serve — for one day, in one room.",
    "Kenya is home to 7.4 million micro, small, and medium enterprises. Most of them operate informally, cut off from capital, from markets beyond their own county, and from the research being done about them at universities down the road. The Africa SME Summit was built to close that distance.",
    "The summit is organized around four constituencies — industry, academia, capital, and enterprise — meeting across six tracks: finance and investment, market access and cross-border trade, talent and human resources, AI and technology adoption, industry-academia collaboration, and strengthening Kenya's entrepreneurship ecosystem.",
    "Confirmed speakers include Michael Maddy, CRO and Co-Founder of Fleet Planner; Dr. Henry K. Yatich, Principal of the College of Graduate Studies and Research at Mount Kenya University; Dr. Hilda Muteshi of SUS-AFRIC; Salome Ayugi, Associate Director at Sinapis; Victor Sila, founder of the AI learning platform JuaPath, who leads the summit's AI and Technology track; and Eng. Mike Mutungi, who convenes the summit and speaks on strengthening Kenya's entrepreneurship ecosystem.",
    "Attendees will leave with more than information: mentor and investor matching within their track, templates and tools they can put to use immediately, and access to a papers call for those doing original research on the sector. The summit's institutional partners include the University of Nairobi, Mount Kenya University, Zetech University, and the Association of Startup and SME Enablers of Kenya (ASSEK), alongside county and international partners.",
  ],
  quotes: [
    {
      text: "We kept seeing the same gap from every direction. A bank with capital to lend and no pipeline of ready businesses. A university with research no one in industry has seen. A business owner with a good idea and no way into either room. This summit puts all four in one room, on purpose, for one day.",
      who: "Eng. Mike Mutungi",
      role: "Founder and CEO of I Choose Life – Africa, and convener of the summit",
    },
    {
      text: "Every SME owner I talk to has already heard that AI matters. What they don't have is fifteen minutes with someone who's actually shipped it. This track isn't theory. It's what to use, what to ignore, and what to do Monday morning.",
      who: "Victor Sila",
      role: "Founder of JuaPath, previously building AI shopping systems at Amazon and Walmart",
    },
  ],
  tickets:
    "Early-bird tickets are KES 5,800 through August 31, 2026, rising to KES 6,800 from September 1. Registration is open now at africasmesummit.com.",
  about: [
    {
      h: "About Africa SME Summit",
      p: "The Africa SME Summit is a one-day convening in Nairobi, Kenya, bringing together small and medium enterprises, investors, financial institutions, universities, and government to close the gap between Kenya's 7.4 million SMEs and the capital, markets, and research that can help them grow. The inaugural summit takes place October 15, 2026, at the Chandaria Centre for Performing Arts, University of Nairobi. Learn more at africasmesummit.com.",
    },
    {
      h: "About I Choose Life – Africa",
      p: "I Choose Life – Africa (ICL) is a Kenyan organization working across health, education, and economic empowerment for young people. Founded and led by Eng. Mike Mutungi, ICL convenes the Africa SME Summit in partnership with the University of Nairobi.",
    },
  ],
} as const;

/** Media contact. The phone is EVENT.phone[0] in international form. Still
 *  shown on /press, in a smaller form, below the updates feed — a working
 *  journalist should still find it there even though the page's main job
 *  has changed. */
export const PRESS_CONTACT = {
  name: "Ian Muiga Wangari",
  org: "I Choose Life – Africa",
  email: "ian.wangari@ichooselife.or.ke",
  phone: "+254 717 605151",
  address: "Nine Planets Apartments HSE No. S3, Nairobi",
} as const;

/** Exhibition booths, priced as listed on TikoHub. */
export const STAND_OPTIONS = [
  {
    name: "Startup Exhibition Booth", price: "30,000", currency: "KES",
    who: "For small and growing businesses",
    includes: [
      "Booth for the full day",
      "Your products on the lunchtime gallery walk",
      `${countWordCap(BOOTH_PASSES.startup)} delegate passes`,
      "Listed in the delegate pack",
    ],
  },
  {
    name: "Corporate Exhibition Booth", price: "50,000", currency: "KES",
    who: "For established companies and institutions",
    includes: [
      "Larger booth on the main circulation route",
      "Your products on the lunchtime gallery walk",
      `${countWordCap(BOOTH_PASSES.corporate)} delegate passes`,
      "Listed in the delegate pack and on the website",
    ],
  },
] as const;

/**
 * Detail that belongs to one track rather than all six.
 *
 * Kept out of TRACKS on purpose. `who`, `outcomes` and `format` are things
 * every track has — track 02's were simply unknown for a while. A named list
 * of tools is not: it exists because of how this particular session is being
 * run. Giving the other five an empty `useCases` array to keep the shape
 * uniform would be inventing a field they do not have.
 *
 * The tools are named by the speaker and reproduced as supplied. They are
 * claims about third-party products on a public page, so change them only
 * with whoever is presenting.
 */
type TrackExtra = {
  intro: string;
  useCases: { n: string; name: string; fixes: string; tools: string }[];
  note: { lead: string; body: string; who: string };
};

export const TRACK_EXTRAS: Record<string, TrackExtra> = {
  "adopting-ai-technology": {
    intro: "Four use cases, with named tools",
    useCases: [
      {
        n: "01",
        name: "Customer response",
        fixes: "Orders and questions lost in an unread WhatsApp inbox",
        tools: "WhatsApp Business (free) + Meta AI catalog tools draft replies to common questions — you still review and hit send",
      },
      {
        n: "02",
        name: "Marketing content",
        fixes: "No time or budget for an agency",
        tools: "Canva AI design tools turn one product photo into a shot, poster, and social post; ChatGPT or Claude (free tier) write captions and descriptions from a one-line product description",
      },
      {
        n: "03",
        name: "Financial records",
        fixes: "Cash problems discovered only after they're a crisis",
        tools: "Google Sheets + your own M-Pesa/bank statement export, reviewed for 15 minutes a week, turns transaction history into a simple cash-in/cash-out picture",
      },
      {
        n: "04",
        name: "Access to finance",
        fixes: "Cash-only income is invisible to lenders",
        tools: "A clean, consistent digital transaction trail (M-Pesa/bank + formal registration) is increasingly what lenders and investors score first — this is the same data investor-matching tracks are built to reward",
      },
    ],
    note: {
      lead: "Before you adopt anything",
      body: "A simple three-question filter, walked through live — the kind of thing that sounds obvious once you hear it, and saves most businesses from buying tools they didn't need.",
      who: "Victor Sila",
    },
  },
};

/**
 * The hall, and every stand in it.
 *
 * Generated by `scripts/build-floorplan.py` from the venue PDF — the x/y are
 * read out of the plan's own text layer, where each "EB3" and "T17" label
 * already carries a bounding box, so the hotspots sit exactly on the printed
 * labels rather than being eyeballed. Re-run the script when the plan changes.
 *
 * `kind` maps a stand to what is sold: the ten EB stands are the Corporate
 * booth, the twenty-one tables are the Startup booth.
 *
 * NOTE: nothing here knows what has already been taken. The site is a static
 * export with no database, and TikoHub has no per-stand link, so picking a
 * stand states a preference on the enquiry form — it does not reserve
 * anything, and the page must not imply that it does.
 */
/**
 * Mara Hall, Ole Sereni — replaced 30 September 2026 when ICL supplied the
 * final, approved floor plan ("Final. Mara Hall Ole Sereni Floor Plan.pdf"),
 * confirming the single-hall layout that replaced the old Pride Hall mock-up
 * (which was itself a placeholder standing in for the real plan while the
 * venue's actual drawing was pending — see git history for both prior
 * versions). This PDF is a real architectural drawing: EB1-EB8 and T11 sit
 * on live vector text (read via `pdftotext -bbox`, exact), and the
 * remaining stands (T1-T10, T12-T14) are part of a flattened background
 * layer with no text boxes, so those were read off the rendered page with a
 * fine pixel grid and confirmed by overlaying markers back onto the image
 * and checking each one lands on its label. Re-derive by the same means if
 * this plan changes; do not eyeball it fresh.
 * Legend is 8 corporate (EB1-EB8) + 14 startup (T1-T14) = 22 spots total.
 *
 * Restored 9 October 2026 at ICL's request, reverting the 30 September
 * return to Pride Hall (commit d26c9be). Same plan, same coordinates as
 * the 30 September Mara Hall version (commit 84a60f6) — nothing was
 * re-derived. pride-hall.webp stays in the repo, unused, so the swap can
 * go either way again.
 */
export const FLOOR_PLAN = [
  {
    slug: "mara-hall", name: "Mara Hall",
    image: "/img/floorplan/mara-hall.webp", w: 1500, h: 1500,
    spots: [
      { id: "EB1", kind: "corporate", x: 72.4, y: 41.7 },
      { id: "EB2", kind: "corporate", x: 64.7, y: 41.7 },
      { id: "EB3", kind: "corporate", x: 49.5, y: 41.7 },
      { id: "EB4", kind: "corporate", x: 43.1, y: 41.7 },
      { id: "EB5", kind: "corporate", x: 35.5, y: 41.7 },
      { id: "EB6", kind: "corporate", x: 29.6, y: 41.7 },
      { id: "EB7", kind: "corporate", x: 21.9, y: 41.8 },
      { id: "EB8", kind: "corporate", x: 18.3, y: 41.7 },
      { id: "T1", kind: "startup", x: 45.0, y: 66.7 },
      { id: "T2", kind: "startup", x: 46.2, y: 60.9 },
      { id: "T3", kind: "startup", x: 46.2, y: 53.8 },
      { id: "T4", kind: "startup", x: 46.7, y: 46.2 },
      { id: "T5", kind: "startup", x: 66.7, y: 46.2 },
      { id: "T6", kind: "startup", x: 74.7, y: 46.2 },
      { id: "T7", kind: "startup", x: 74.7, y: 51.7 },
      { id: "T8", kind: "startup", x: 74.7, y: 57.6 },
      { id: "T9", kind: "startup", x: 74.7, y: 63.4 },
      { id: "T10", kind: "startup", x: 74.7, y: 67.8 },
      { id: "T11", kind: "startup", x: 68.7, y: 70.6 },
      { id: "T12", kind: "startup", x: 64.2, y: 71.0 },
      { id: "T13", kind: "startup", x: 59.2, y: 71.0 },
      { id: "T14", kind: "startup", x: 54.2, y: 71.0 },
    ],
  },
] as const;

/** The papers call has its own ticket on TikoHub. */
export const PAPERS_TICKET = { price: "6,800", currency: "KES" } as const;

/**
 * Call-for-papers submission window.
 *
 * Extended 20 September 2026 at ICL's request. Originally supplied 18
 * September, after the fact, as already-closed: submissions due 14
 * September 23:59 EAT, notifications 21 September 23:59 EAT. The window is
 * now reopened instead — submissions extended to 21 September 23:59 EAT
 * (midnight at the end of the day after this change was made), and
 * notifications pushed back a week to match, 28 September 23:59 EAT.
 *
 * This is the first time PAPERS_SUBMISSION_DEADLINE has been in the
 * future rather than the past, so /papers (and its STEPS list) now
 * actually branches on PAPERS_SUBMISSIONS_OPEN below instead of assuming
 * "closed" unconditionally the way it could get away with before.
 */
/* Extended again 21 September 2026 at ICL's request: submissions now run
   to 30 September. The notify date moves with it — it was 28 September,
   which the extension would otherwise have left BEFORE the new submission
   deadline (notifying people before the window that decides who gets
   notified has even closed). Kept the same 7-day review gap the previous
   dates used (21→28) rather than inventing a new one: 30 September + 7
   days = 7 October. */
/* Notify date moved in again, 1 October 2026 at ICL's (boss's) request:
   confirmations now go out 2 October 23:59 EAT, not 7 October — the
   submission deadline itself (30 September) is unchanged and has already
   passed as of this edit, so PAPERS_SUBMISSIONS_OPEN is already false;
   only the notify date moved. */
export const PAPERS_SUBMISSION_DEADLINE = "2026-09-30T23:59:00+03:00";
export const PAPERS_NOTIFY_DATE = "2026-10-02T23:59:00+03:00";

/** Build-time flags, same mechanism as EARLY_BIRD_ACTIVE above — true only
 *  if the site is rebuilt before the date in question. A redeploy on or
 *  after 22 September flips PAPERS_SUBMISSIONS_OPEN to false; one on or
 *  after 29 September flips PAPERS_NOTIFY_PENDING to false. Nothing to
 *  edit by hand when either day comes — only if a deadline moves again. */
export const PAPERS_SUBMISSIONS_OPEN =
  Date.now() < new Date(PAPERS_SUBMISSION_DEADLINE).getTime();
export const PAPERS_NOTIFY_PENDING =
  Date.now() < new Date(PAPERS_NOTIFY_DATE).getTime();

/** Derived labels — never type either date anywhere else. */
export const PAPERS_SUBMISSION_LABEL = new Date(PAPERS_SUBMISSION_DEADLINE).toLocaleDateString(
  "en-GB", { day: "numeric", month: "long", timeZone: "Africa/Nairobi" }
);
export const PAPERS_NOTIFY_LABEL = new Date(PAPERS_NOTIFY_DATE).toLocaleDateString(
  "en-GB", { day: "numeric", month: "long", timeZone: "Africa/Nairobi" }
);

/**
 * SUMMIT_UPDATES — added 20 September 2026, replacing the single press
 * release as the content of /press. Rather than one static document, the
 * page is now a running feed of what is actually happening on the way to
 * the summit: papers reopening, new partners, speakers confirmed, ticket
 * milestones — the things that build anticipation between now and
 * October 15. Add a new entry at the TOP of the array as things happen;
 * nothing else on the page needs to change.
 *
 * Declared down here, after PAPERS_SUBMISSION_LABEL / PAPERS_NOTIFY_LABEL,
 * because the first entry below quotes them — module-level consts can only
 * reference what has already been declared above them in the file.
 *
 * `date` is an ISO date; the page derives its display label from it at
 * render time (same "derive, don't retype" rule as EARLY_BIRD_LABEL and
 * PAPERS_SUBMISSION_LABEL above) — never add a separate display string.
 *
 * `tag` drives the card's accent colour and deliberately reuses the site's
 * existing four-colour system (see AGENDA_ACCENT_BG / the /tracks page)
 * rather than inventing a fifth: marigold = Speakers (the spotlight
 * colour, same as the ticket action), clay = Tickets (urgency and
 * deadlines), indigo = Partners (capital and institutions), palm = Papers
 * (growth — universities and research). A future fifth category should be
 * folded into whichever of these four it resembles rather than getting a
 * new colour of its own.
 *
 * No entries below are placeholders any more as of 21 September 2026 — the
 * last one ("[Placeholder] Another name is added to the stage") was
 * replaced with the real keynote-lineup teaser. If a new placeholder is
 * ever added for a not-yet-confirmed announcement, mark it "[Placeholder]"
 * in the title the same way and swap it for the real thing before it goes
 * live; do not publish a placeholder as-is.
 *
 * `link` is a plain underlined text link by default — right for "read
 * more" style references to another page. Give it `style: "button"` when
 * the update itself IS the call to action (a ticket push, a booking
 * deadline) and it should render as the site's one shared gold, glowing
 * button (components/Btn.tsx) instead — added 21 September 2026 for the
 * early-bird-sold-out update below, at ICL's request ("a button linking to
 * TikoHub, gold in colour and glowing"), rather than inventing a one-off
 * button style just for this card.
 *
 * `media` is optional — a text-only update is fine — but when a card has a
 * photo or clip from the activity, it goes here rather than inline in
 * `body`. Three shapes, all rooted in the same two drop-zones, so nobody
 * has to guess a path:
 *   - One photo → public/img/updates/, referenced as "/img/updates/<file>.webp"
 *     (or .jpg). Always give real `alt` text — it is the only description
 *     a screen reader gets. Defaults to filling the card's fixed 16:9 box
 *     edge-to-edge (`object-cover`, cropping whatever overflows) like every
 *     other card's media — right for a photo. Set `fit: "contain"` instead
 *     for a designed graphic that has to be seen whole and uncropped (a
 *     flyer, a poster) — added 21 September 2026 for the early-bird-sold-out
 *     flyer below, at ICL's request ("display fully, not just half of it").
 *     `contain` letterboxes into the box's own bg-raise background rather
 *     than stretching or cropping, so use it for graphics, not photos.
 *   - Several photos from the same activity → `gallery`, same folder and
 *     naming rule, rendered in-card as a slow auto-advancing slideshow
 *     (components/UpdateGallery.tsx) rather than four separate cards for
 *     one event. Every image still needs its own real `alt` text — the
 *     gallery does not fall back to a shared caption. Each image can also
 *     carry its own `caption`, shown as a bottom scrim bar that crossfades
 *     in lockstep with its photo (added 21 September 2026 for the keynote
 *     lineup card below, so the name on screen always matches the face) —
 *     omit it for a gallery where the images don't need individual labels,
 *     like the Zetech MoU photos below. Like the single-image case, a
 *     gallery defaults to filling the card's fixed portrait frame
 *     (`object-cover`) — fine for photos shot to roughly match it, but a
 *     landscape event photo cropped into that frame can lose a third of
 *     its width. Set `fit: "contain"` on the gallery itself (not per
 *     image) to letterbox every photo in the set uncropped instead —
 *     added 25 September 2026 for the Zetech MoU gallery below, at ICL's
 *     request ("they need to be visible for this post").
 *   - Clips → public/video/updates/, referenced as "/video/updates/<file>.mp4",
 *     with a `poster` still frame from the same folder so the card never
 *     shows a black box before someone presses play.
 * See public/img/updates/README.md and public/video/updates/README.md for
 * the exact format/size guidance.
 */
export type SummitUpdate = {
  date: string; // ISO, e.g. "2026-09-20"
  tag: "Speakers" | "Papers" | "Partners" | "Tickets";
  title: string;
  body: string;
  /** True for the one card that should carry the clay-red urgency glow —
   *  currently just the early-bird-sold-out update. Not tied to `tag`: a
   *  future Tickets update ("tickets now open", say) should not glow, so
   *  this is its own explicit flag rather than inferred from the tag.
   *  Added 23 September 2026, alongside the same glow on the ticket tile,
   *  the sticky bar and the floating ticker — everywhere the site already
   *  says the early bird is gone. */
  urgent?: boolean;
  link?: { href: string; text: string; style?: "button" };
  media?:
    | { type: "image"; src: string; alt: string; fit?: "cover" | "contain" }
    | { type: "video"; src: string; poster: string }
    | { type: "gallery"; images: readonly { src: string; alt: string; caption?: string }[]; fit?: "cover" | "contain" };
};

export const SUMMIT_UPDATES: readonly SummitUpdate[] = [
  {
    date: "2026-09-21",
    tag: "Tickets",
    urgent: true,
    title: "Early bird sold out. The room is filling fast.",
    body: `The first release is gone — thank you for showing up for this the way you did. Standard tickets are live now at ${TICKET_PRICE}, and if the early bird's pace is anything to go by, this batch won't last long either. 7.4 million Kenyan SMEs are represented in that room on October 15 — don't be the one still deciding when it sells out again.`,
    // No ticket link: this is a 2026 archive entry and 2026 tickets are over
    // (19 October 2026). The link used to be a "Grab a ticket" button.
    media: {
      type: "image",
      src: "/img/updates/early-bird-sold-out.webp",
      alt: "Africa SME Summit 2026 flyer: the early bird ticket pass is sold out, with standard tickets available at africasmesummit.com for KES 6,800.",
      fit: "contain",
    },
  },
  {
    date: "2026-09-20",
    tag: "Papers",
    title: "The call for papers is open again",
    body: `Submissions reopened and now run until ${PAPERS_SUBMISSION_LABEL}, with every submitter hearing back by ${PAPERS_NOTIFY_LABEL}. If you already sent an abstract before the original deadline, it's still in — no need to resend.`,
    link: { href: "/papers", text: "Read the call for papers" },
  },
  {
    date: "2026-09-16",
    tag: "Partners",
    title: "From partnership to action: Zetech University signs on",
    body: "Eng. Mike Mutungi, CEO of I Choose Life – Africa, and Prof. Njenga Munene, Vice Chancellor of Zetech University, have signed an MoU bringing academia and industry together on the road to the summit. It opens the door to student internships and placements, collaborative research and innovation, and two-way knowledge and resource sharing — starting with a joint research focus on artificial intelligence in education technology, alongside Victor Sila, founder of JuaPath, an AI tutor piloting in Kenya with a reach of 12.6 million learners.",
    link: { href: "/partner", text: "See partnership packages" },
    media: {
      type: "gallery",
      fit: "contain",
      images: [
        {
          src: "/img/updates/zetech-mou-handshake-document.webp",
          alt: "Eng. Mike Mutungi and Prof. Njenga Munene shake hands while holding the signed memorandum of understanding between I Choose Life – Africa and Zetech University.",
        },
        {
          src: "/img/updates/zetech-mou-signing-closeup.webp",
          alt: "Eng. Mike Mutungi and Prof. Njenga Munene each hold open folders containing the signed MoU in front of the Zetech University event backdrop.",
        },
        {
          src: "/img/updates/zetech-mou-group-photo.webp",
          alt: "Leaders from I Choose Life – Africa, Zetech University and JuaPath gather together after the MoU signing, including Victor Sila in a red JuaPath cap.",
        },
        {
          src: "/img/updates/zetech-mou-working-session.webp",
          alt: "Delegates from I Choose Life – Africa, Zetech University and JuaPath in a working session around the table, with the Zetech University banner in the background.",
        },
      ],
    },
  },
  {
    /* Rewritten 19 October 2026 (ICL: the press page and the homepage
       reported the speakers differently). This card used to say "Four names"
       and describe four people, written when four were confirmed; the
       lineup grew to seven and the homepage followed, this card did not.
       The count and the description now come from KEYNOTES and
       KEYNOTE_SUMMARY, the same sources the homepage reads. Dated 3 October,
       the day the seventh keynote joined. Past tense, because the summit
       has been held. */
    date: "2026-10-03",
    tag: "Speakers",
    title: `${countWordCap(KEYNOTES_2026.length)} keynote speakers took the stage before the tracks opened`,
    body: `${KEYNOTE_SUMMARY_2026}: the keynote lineup that set the tone for everything that followed.`,
    link: { href: "/speakers", text: "Meet the full keynote lineup" },
    // Images and alt text pulled straight from KEYNOTES rather than
    // retyped — added 21 September 2026 at ICL's request, replacing the
    // last "[Placeholder]" card with a teaser of the confirmed keynote
    // portraits instead of one more named announcement. Because this
    // derives from KEYNOTES, it stays correct on its own if a fifth
    // keynote is ever added or the order changes — nothing here needs a
    // hand edit the way the other cards' media does.
    media: {
      type: "gallery",
      images: KEYNOTES_2026.map((k) => ({
        src: k.photo,
        alt: `${k.name}, ${k.role}, ${k.org}`,
        // Shown as the crossfading caption under the portrait — kept short
        // (name + role/org, not the full bio) since it has to fit a
        // two-line scrim bar on a phone-width card. Same derive-don't-
        // retype reasoning as `alt` above.
        caption: `${k.name} — ${k.role}, ${k.org}`,
      })),
    },
  },
] as const;


/** Hero mosaic photography — East African enterprises at work.
    Order matters: the first two of each column load eagerly.

    Superseded as the hero background 3 October 2026 (see HERO_VIDEO below
    and components/HeroVideo.tsx) — kept here, still exported, still fully
    wired into components/HeroMosaic.tsx, purely so a revert back to the
    photo mosaic is a one-line import swap in app/page.tsx rather than a
    rebuild. Do not delete either side while that's true. */
export const HERO_IMAGES = [
  "/img/hero/basket-weaver.webp",
  "/img/hero/shopkeeper.webp",
  "/img/hero/tailor.webp",
  "/img/hero/juice-bar.webp",
  "/img/hero/belt-seller.webp",
  "/img/hero/grocer.webp",
  "/img/hero/produce-stall.webp",
  "/img/hero/boda-delivery.webp",
  "/img/hero/denim-brand.webp",
  "/img/hero/tea-pickers.webp",
  "/img/hero/beadwork.webp",
  "/img/hero/photographer.webp",
  "/img/hero/market-stall.webp",
  "/img/hero/nairobi-street.webp",
  "/img/hero/studio.webp",
  "/img/hero/fruit-seller.webp",
] as const;

/**
 * The hero background video — the summit's own trailer, muted and looping
 * behind the headline, replacing HERO_IMAGES/HeroMosaic above as the
 * homepage's hero visual. Added 3 October 2026 at ICL's (boss's) explicit
 * request: the trailer IS the landing-page video now, not a separate
 * "Watch" section further down the page (an earlier pass built it as that
 * separate section first, on a literal read of "add this video" — this
 * replaces that with what was actually meant).
 *
 * This is the one place on the site that resolves the old `heroVideo` key
 * the PHOTOS comment above still warns about — that key sat unused for
 * weeks because no video existed yet to point it at. It is not revived
 * here: a video isn't a photo, so it gets its own export instead of a slot
 * inside PHOTOS.
 *
 * `src` is the exact file committed for the earlier "Watch" section
 * (1280x720 h264/aac, re-encoded from a 1920x1080/60MB source — see the
 * compression note that used to live here), with one change: its audio
 * track has been stripped (`ffmpeg -an -c:v copy`, video stream untouched,
 * 5.56MB → 4.97MB). "No audio" was explicit in ICL's request, and a muted
 * <video> element still ships the silent audio track to every visitor's
 * device unless the file itself has none — removing it is both the more
 * literal fix and the smaller download.
 *
 * `poster` is unchanged — the same clean pre-logo-wipe frame the standalone
 * player used, now doing double duty as the paint-before-video-loads frame
 * AND as the entire visual for anyone with prefers-reduced-motion set (see
 * .hero-video / .hero-video-poster in globals.css — swapped with CSS only,
 * no JavaScript pausing a video element).
 */
export const HERO_VIDEO = {
  src: "/video/hero/africa-sme-summit-trailer.mp4",
  poster: "/video/hero/africa-sme-summit-trailer-poster.webp",
} as const;

/* ───────────────────────────────────────────────────────────────────────────
 * THE 2026 RECAP — /2026/ and the homepage's "2026 in review".
 *
 * Added 19 October 2026 from "The Summit Dispatch", Issue 01 (October 2026,
 * Post-summit edition), the newsletter ICL supplied. Every fact, figure and
 * quotation below is from that issue and nothing is added to it: there are no
 * attendance, exhibitor or satisfaction numbers because the newsletter does
 * not give any and none have been supplied. The two figures it does give —
 * 7.4M MSMEs, and the 75% closure rate — are shown with the newsletter's own
 * caveat. When real 2026 numbers arrive, add them to RECAP_NUMBERS.
 *
 * The newsletter calls the hall "Emara, Ole Sereni". The summit was on
 * 15 October 2026 (EVENT.dateISO).
 * ─────────────────────────────────────────────────────────────────────────── */

export const NEWSLETTER = {
  title: "The Summit Dispatch",
  issue: "Issue 01 · October 2026",
  blurb: "The post-summit newsletter: the awards, the five keynote voices, the six commitments, the road to 2027.",
  /** Copied from the file ICL supplied, to public/newsletter/. */
  pdf: "/newsletter/the-summit-dispatch-issue-01.pdf",
} as const;

/** The Africa SME Summit 2026 Awards, first to third. */
export const AWARDS_2026 = [
  {
    place: "First place",
    brand: "WetBlu by Misshiks",
    who: "Doris Wanjiku",
    line: "A women-owned Nairobi leather brand making premium, functional bags and accessories designed to last.",
    detail:
      "WetBlu keeps design, specifications, quality, branding and customer experience in-house and outsources specialist cutting, stitching and assembly — a lean model built to scale with control from Kenya into Rwanda and wider East Africa. The win comes as Kenya pushes for more value addition in leather: KIRDI notes that about 89% of the country's leather exports in 2023 were partially processed wet-blue leather.",
    next: "Next, it says, is finding its ideal customer and reaching them well — support in market research, pricing and digital marketing.",
  },
  {
    place: "Second place",
    brand: "EMON Authentic Foods",
    who: "Maker of Mannu's Spices",
    line: "Natural ground spices and masalas, from pilau and tea to curry blends, without additives or preservatives.",
    detail:
      "Founded in 2023 in Embakasi Central. Revenue grew from KSh 800,000 in 2023/24 to KSh 1.6 million in 2025/26.",
    next: null as string | null,
  },
  {
    place: "Third place",
    brand: "Smartcom Traders",
    who: "A woman-owned firm, founded 2012",
    line: "Turns tallow into a wellness range: camel tallow, body butter, lip balm and beard oil.",
    detail:
      "Launched Smartcom Signature Tallow in 2025. It is seeking working capital and partners to scale.",
    next: null as string | null,
  },
] as const;

/** Five voices from the main stage, quoted as printed in the newsletter. */
export const VOICES_2026 = [
  {
    name: "Prof. Shaukat Abdulrazak",
    role: "Principal Secretary, Research & Innovation, Ministry of Education",
    quote: "Industry and academia must become strategic partners rather than occasional collaborators.",
    gist: "Africa has no shortage of talent or ideas; the challenge is getting knowledge to market and to scale. He called for a financing continuum from research grant and proof of concept through seed capital, credit guarantees and blended finance to patient long-term investment.",
  },
  {
    name: "Dr. Anastasia Mutethya",
    role: "CECM, Business and Hustler Opportunities, Nairobi City County",
    quote: "Success will not be measured by the number of programmes announced, but by the businesses that grow.",
    gist: "Declaring the Summit open, she backed a tripartite technical working group of county, industry and academia. Trade is a devolved function, she said, so MSME development sits with the counties — and Nairobi will lead.",
  },
  {
    name: "Prof. Njenga Munene",
    role: "Vice Chancellor, Zetech University",
    quote: "Universities should be measured not only by the graduates we produce, but by the enterprises our graduates and research help to grow.",
    gist: "Ushered in by Zetech University students, he spoke on behalf of the vice chancellors, following the universities' week-long industry–academia residential training that prepared students and staff to work on real MSME challenges.",
  },
  {
    name: "Mr. Philip Kabii, CMA",
    role: "Coordinator, Sustainable Livelihoods Programme",
    quote: "Programmes come and go, but the institutions that carry the function will remain.",
    gist: "He described a programme built on income, resilience, food security and strong institutions, with proposals on enterprise ecosystems, peer learning, market linkages beyond borders, climate-smart enterprise and practical AI for small firms.",
  },
  {
    name: "Eng. Mike Mutungi",
    role: "Chief Executive Officer, I Choose Life – Africa",
    quote: "I now charge you to carry the SEALs mission forward in your community and world.",
    gist: "As convener, I Choose Life – Africa brought the four constituencies to one table with its partners. Eng. Mutungi closed the day by delivering the SEALs Charge and conferring the SEALs Certificate on a new cohort of young leaders.",
  },
] as const;

/** What was agreed on the day — the six commitments, with who carries each. */
export const COMMITMENTS_2026 = [
  { what: "Set up the tripartite working group right after the Summit", who: "County, industry, academia" },
  { what: "Name the county director as point of contact", who: "Nairobi City County" },
  { what: "Map MSMEs on one platform; track growth yearly", who: "Working group, delivery partners" },
  { what: "Build monitoring and evaluation into every intervention", who: "Working group, researchers" },
  { what: "Link young entrepreneurs to SACCOs and affordable credit", who: "SACCOs, County" },
  { what: "Explore subsidised, single-digit credit for qualifying SMEs", who: "County, financial partners" },
] as const;

/** The plan the 2027 summit launches, and the road to it. */
export const PLAN_2026_2030 = {
  name: "Nairobi County Entrepreneurship Ecosystem Strengthening Strategic Plan 2026–2030",
  aim: "50 in every 100 supported MSMEs reaching a third year by 2030, up from 25 today.",
  partner: "I Choose Life – Africa is delivery partner.",
  /** The newsletter's own caveat, kept attached to the figure. */
  stats: [
    { value: "7.4M", label: "MSMEs power Kenya's economy." },
    { value: "75%", label: "of Nairobi MSMEs close within two years. A planning figure from the County and ICL, to be tested in the 2027 baseline." },
  ],
} as const;

export const ROAD_TO_2027 = [
  { when: "15 Oct 2026", what: "Process starts at the Summit" },
  { when: "Nov 2026", what: "Partnership agreement; steering committee" },
  { when: "Jan 2027", what: "Diagnostic and baseline" },
  { when: "Mar 2027", what: "Plan launch, Africa SME Summit 2027" },
  { when: "Jun 2027", what: "Platform pilot; first 100-SME cohort" },
  { when: "Sep–Oct 2027", what: "Borås exchange; first scorecard" },
] as const;

/** Track 04, AI & Technology — the one practical takeaway the newsletter ran. */
export const AI_TRACK_INSIGHT = {
  title: "Sell the savings, not the software",
  body: "The AI and technology side track opened with a business visible on any Nairobi street: electric motorcycles. With trackers on the battery and the bike, fleet owners can manage riders, set geofences and switch off a battery when payments lapse. Leasing at around KES 550 a day is turning that into a business young people can start. The pitch to Kenyan firms, the panel argued, should lead with savings, then better service, then growth.",
  quote: "Don't tell me how much you're going to make; tell me how much I'm going to save.",
  quoteBy: "AI & Technology panel",
  checklistTitle: "Before you buy tech, ask",
  checklist: ["What problem does it solve?", "What does it really cost?", "Who owns my data?", "Can I exit if it fails?"],
} as const;

/** The close of the day: the SEALs commissioning. */
export const SEALS_2026 = {
  title: "Sealed for greatness",
  body: "The Summit closed with the commissioning of a new cohort of SEALs, I Choose Life – Africa's youth leadership programme, supported by Children's Mission, Sweden (Sverige) and the Sustainable Livelihood Programme. Each SEAL pledged to lead by example, serve others and empower their peers — a channel for the goal of empowering one million young people. The ceremony ended with the song Go Light Your World, certificates and cake.",
  values: ["Diversity", "Innovation", "Collaboration", "Excellence"],
  charge: ["To live a healthy lifestyle", "To learn and innovate", "To be employable and entrepreneurial", "To be a responsible citizen"],
} as const;

/**
 * THE HOMEPAGE NARRATIVE — added 8 November 2026.
 *
 * The homepage is written to be talked through, top to bottom, in a meeting:
 * what, who, why, who is on stage, what happens, where, how much, when. Each
 * chapter has a number, a question-shaped eyebrow and one sentence. The copy
 * lives here (CLAUDE.md: all content in lib/event.ts) so the page and the
 * design note cannot drift apart. The order is fixed by the page itself —
 * these are only the words.
 */
export const HOME_CHAPTERS = {
  who: {
    n: "02", eyebrow: "Who is behind it",
    title: "Convened by I Choose Life – Africa, with the partners who back it.",
  },
  why: {
    n: "03", eyebrow: "Why it matters",
    lede: "Small businesses are most of Africa's economy and most of its jobs, and most of them cannot reach the capital, markets or skills to grow. The summit exists to close that gap.",
  },
  speakers: {
    n: "04", eyebrow: "Who is on stage",
    title: "The people you came to meet.",
    lede: "Ministers and principal secretaries, vice-chancellors, investors and founders, in one room for one day.",
  },
  programme: {
    n: "05", eyebrow: "What happens",
    title: "Six tracks, one day.",
    lede: "Pick the tracks that fit your business. Each one ends with something you can act on the next morning.",
    dayTitle: "How the day runs",
    dayLede: "The running order from last year's summit, as a guide to the shape of the day.",
    download: "Download the programme (PDF)",
  },
  where: {
    n: "06", eyebrow: "Where",
  },
  price: {
    n: "07", eyebrow: "How much",
  },
  when: {
    n: "08", eyebrow: "When to act",
    title: "Register now. Here is what happens next.",
  },
} as const;

/** Who is behind it, in one line for the logo strip. */
export const PARTNER_LINE =
  "Delivered with government, universities and development partners.";

/**
 * Eight moments that tell the shape of the day, picked from AGENDA by time.
 * `time` must match an AGENDA slot: the homepage looks each one up and drops
 * any that no longer exists, so a re-timed programme can never show a wrong
 * time. `label` is a short plain-English summary of that slot.
 */
export const PROGRAMME_MOMENTS = [
  { time: "07:30", label: "Arrival and registration" },
  { time: "08:50", label: "Welcome remarks" },
  { time: "09:00", label: "Industry and academia on one stage" },
  { time: "10:30", label: "Launches" },
  { time: "12:00", label: "Parallel sessions across the tracks" },
  { time: "15:00", label: "Networking, deal making and exhibition" },
  { time: "15:45", label: "Africa SME Award ceremony" },
  { time: "17:00", label: "Closing remarks" },
] as const;
