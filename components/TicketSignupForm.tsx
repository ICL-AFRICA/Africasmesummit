"use client";

import { useEffect, useRef, useState } from "react";
import { COUNTRIES, EVENT, NEXT_SUMMIT, SIGNUP_ENDPOINT, TICKETS_2027, TRACKS, passPrice, passPriceText } from "@/lib/event";
import { saveToSheet } from "@/lib/submit";

/**
 * The homepage's ticket sign-up (rebuilt 29 October 2026). Collects full name,
 * phone, email, organisation, country, the summit tracks the person cares
 * about, and the ticket type; shows the checkout price for the ticket chosen,
 * and, once the details are saved, sends the person on to the event's TikoHub
 * listing (EVENT.ticketUrl) to choose a pass and pay.
 *
 * Nothing is charged here: payment happens on TikoHub. The redirect waits a
 * few seconds, with a button to go now and one to stay, so the confirmation is
 * read and nobody is moved without warning. TikoHub's page has no way to
 * preselect a pass, so the person chooses it again there. Each submission is
 * saved to the Google Sheet
 * behind SIGNUP_ENDPOINT (scripts/google-sheet-signups.gs). While that is not
 * set, the form opens a pre-filled email instead, so no one is ever stuck.
 *
 * Tracks come from TRACKS and prices from TICKETS_2027 (lib/event.ts), so a
 * rename or a price change there reaches this form without editing it.
 */
const REDIRECT_SECONDS = 6;
const FORM_NAME = `Ticket sign-up ${NEXT_SUMMIT.year}`;

const input =
  "w-full bg-transparent border border-line px-4 py-3 text-[16px] text-white placeholder:text-white focus:border-gold outline-none transition-colors";

export default function TicketSignupForm() {
  const [ticket, setTicket] = useState<string>(TICKETS_2027[0].slug);
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [done, setDone] = useState<{ name: string; email: string; phone: string; tier: string; price: string; tracks: string[]; mailto?: boolean } | null>(null);

  const doneRef = useRef<HTMLDivElement>(null);
  const [secs, setSecs] = useState(REDIRECT_SECONDS);
  const [stay, setStay] = useState(false);

  // The form is replaced by the confirmation, which is shorter, so bring it back into view.
  useEffect(() => {
    if (state === "sent") doneRef.current?.scrollIntoView({ block: "center", behavior: "smooth" });
  }, [state]);

  // After a saved sign-up, count down and then go to TikoHub. Not for the
  // email-fallback path, where the person still has to press send in their mail app.
  useEffect(() => {
    if (state !== "sent" || !done || done.mailto || stay) return;
    if (secs <= 0) { window.location.assign(EVENT.ticketUrl); return; }
    const id = setTimeout(() => setSecs((n) => n - 1), 1000);
    return () => clearTimeout(id);
  }, [state, done, stay, secs]);

  // A ticket button elsewhere on the page links here as /?ticket=five-day#updates.
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("ticket");
    if (t && TICKETS_2027.some((x) => x.slug === t)) setTicket(t);
  }, []);

  const chosen = TICKETS_2027.find((t) => t.slug === ticket) ?? TICKETS_2027[0];
  const price = passPrice(chosen);
  // USD for non-Kenyans, KES for Kenyan residents, on every pass including Student.
  const priceText = passPriceText(chosen);
  const kesText = price.kenya ?? price.main;
  const usdText = chosen.usd ? price.main : "n/a";

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("_gotcha")) return;
    const tracks = data.getAll("tracks").map(String);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const values = {
      "Full name": get("fullName"),
      "Phone": get("phone"),
      "Email": get("email"),
      "Organisation": get("organisation"),
      "Country": get("country"),
      "Tracks of interest": tracks,
      "Ticket type": chosen.tier,
      "Checkout price (KES)": kesText,
      "Approx. USD": usdText,
      "Page": window.location.href,
    };
    const summary = {
      name: values["Full name"], email: values["Email"], phone: values["Phone"],
      tier: chosen.tier, price: priceText, tracks,
    };

    if (!SIGNUP_ENDPOINT) {
      // Not wired to the sheet yet: hand the details to the person's mail app.
      const body = Object.entries(values).map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(", ") : v}`).join("\n");
      window.location.href = `mailto:${EVENT.email}?subject=${encodeURIComponent(`${FORM_NAME}: ${values["Full name"]}`)}&body=${encodeURIComponent(body)}`;
      setDone({ ...summary, mailto: true });
      setState("sent");
      return;
    }

    setState("sending");
    const ok = await saveToSheet(FORM_NAME, values);
    if (ok) { setDone(summary); setState("sent"); form.reset(); } else setState("error");
  }

  if (state === "sent" && done) {
    return (
      <div ref={doneRef} tabIndex={-1} className="scroll-mt-32 border border-line bg-raise p-8" role="status">
        <p className="h-sm text-xl text-white">Thank you, {done.name.split(" ")[0]}.</p>
        <dl className="mt-5 space-y-3 text-[16px] text-white">
          <div>
            <dt className="eyebrow text-white">Your ticket</dt>
            <dd className="mt-1">{done.tier} — <strong>{done.price}</strong></dd>
          </div>
          {done.tracks.length > 0 && (
            <div>
              <dt className="eyebrow text-white">Tracks you chose</dt>
              <dd className="mt-1">{done.tracks.join(" · ")}</dd>
            </div>
          )}
        </dl>
        {done.mailto ? (
          <p className="lede mt-6 text-[16px] text-white">
            Your email app has opened with your details ready. Press send to finish — we cannot see them until you do.
            Then book your pass on TikoHub.
          </p>
        ) : (
          <p className="lede mt-6 text-[16px] text-white">
            You are registered. Next, choose your pass and pay on TikoHub, our ticketing partner.
            {!stay && <> Taking you there in <span aria-hidden="true">{secs}</span><span className="sr-only">a few</span> seconds.</>}
          </p>
        )}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a href={EVENT.ticketUrl} className="btn-gold inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3.5 text-[16px] font-medium">
            Continue to TikoHub <span aria-hidden="true">→</span>
          </a>
          {!done.mailto && !stay && (
            <button type="button" onClick={() => setStay(true)} className="btn-glass inline-flex items-center justify-center rounded-lg px-6 py-3.5 text-[16px] font-medium">
              Stay on this page
            </button>
          )}
        </div>
        <p className="mt-5 text-[16px] text-white">
          Trouble booking? Call {EVENT.phone[0]} or email {EVENT.email}. Nothing has been charged on this site.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <Field id="fullName" label="Full name" required><input id="fullName" name="fullName" required autoComplete="name" className={input} /></Field>
      <Field id="phone" label="Phone number (with country code)" required>
        <input id="phone" name="phone" type="tel" required autoComplete="tel" inputMode="tel" pattern="\+?[0-9 ()\-]{7,}" title="Include your country code, for example +254 700 000000" className={input} />
      </Field>
      <Field id="email" label="Email" required><input id="email" name="email" type="email" required autoComplete="email" className={input} /></Field>
      <Field id="organisation" label="Organisation" required><input id="organisation" name="organisation" required autoComplete="organization" className={input} /></Field>
      <Field id="country" label="Country" required>
        <select id="country" name="country" required className={`${input} appearance-none`} defaultValue="">
          <option value="">Choose one</option>
          {COUNTRIES.map((c) => <option key={c} value={c} className="bg-ink">{c}</option>)}
        </select>
      </Field>

      <fieldset>
        <legend className="eyebrow mb-2 block text-white">Tracks you are interested in</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {TRACKS.map((t) => (
            <label key={t.slug} className="flex cursor-pointer items-start gap-3 border border-line px-4 py-3 text-[16px] text-white has-[:checked]:border-gold has-[:checked]:bg-raise">
              <input type="checkbox" name="tracks" value={t.name} className="mt-1 h-4 w-4 flex-none accent-[#E3A428]" />
              <span>{t.name}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="eyebrow mb-2 block text-white">Ticket type <span className="text-marigold-t">*</span></legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {TICKETS_2027.map((t) => (
            <label key={t.slug} className="flex cursor-pointer items-start gap-3 border border-line px-4 py-3 text-[16px] text-white has-[:checked]:border-gold has-[:checked]:bg-raise">
              <input type="radio" name="ticket" value={t.slug} checked={ticket === t.slug} onChange={() => setTicket(t.slug)} className="mt-1 h-4 w-4 flex-none accent-[#E3A428]" />
              <span><strong>{t.tier}</strong><br />{passPriceText(t)}</span>
            </label>
          ))}
        </div>
        <p className="mt-4 border-l-2 border-gold pl-4 text-[16px] text-white" aria-live="polite">
          Your price: <strong>{priceText}</strong>
        </p>
      </fieldset>

      {/* Honeypot — bots fill it, people never see it. */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="absolute left-[-9999px]" aria-hidden="true" />

      <button type="submit" disabled={state === "sending"} className="btn-gold rounded-lg px-7 py-3.5 text-[16px] font-medium disabled:opacity-60">
        {state === "sending" ? "Sending…" : "Register and continue to TikoHub"}
      </button>
      <p className="text-[16px] text-white">After you register, you go straight to TikoHub to choose your pass and pay. Nothing is charged on this page.</p>

      {state === "error" && (
        <p role="alert" className="border border-gold bg-raise px-4 py-3 text-[16px] text-white">
          That did not send, and nothing has been lost from the form. Please try again, or email {EVENT.email} or call {EVENT.phone[0]} and we will take your details.
        </p>
      )}
    </form>
  );
}

function Field({ id, label, required, children }: { id: string; label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="eyebrow mb-2 block text-white">
        {label}{required && <span className="text-marigold-t"> *</span>}
      </label>
      {children}
    </div>
  );
}
