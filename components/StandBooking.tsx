"use client";

import { useState } from "react";
import FloorPicker from "@/components/FloorPicker";
import { FLOOR_PLAN, STAND_OPTIONS, TICKET_ACTION, usdFromKes } from "@/lib/event";

type Spot = { readonly id: string; readonly kind: string };

/**
 * The plan and the payment details, sharing one piece of state.
 *
 * They have to live in the same client component because picking a stand on
 * the plan has to reach the panel below it, and the page itself is a server
 * component. Everything else on this page stays static.
 *
 * Until 15 December 2026 this ended in an enquiry form. Then, for a day, it
 * showed the Paybill details. From 16 December 2026 TikoHub sells the stands
 * (ICL put the exhibition prices on the listing), so choosing a stand shows
 * its price and a "Pay now" button to TikoHub, the same button as the pass
 * buttons. The stand picked here is not carried to TikoHub: stands are
 * allocated in the order they are paid for.
 */
export default function StandBooking() {
  const [selected, setSelected] = useState("");

  const spot = FLOOR_PLAN
    .flatMap((f) => f.spots as readonly Spot[])
    .find((s) => s.id === selected);
  const stand = spot && STAND_OPTIONS.find((s) => s.name.toLowerCase().startsWith(spot.kind));

  return (
    <>
      <FloorPicker selected={selected} onSelect={setSelected} />

      {/* Always present so the layout does not jump. */}
      <div
        aria-live="polite"
        className={`mt-8 max-w-2xl border-l-2 pl-6 py-1 ${selected ? "border-marigold" : "border-line"}`}
      >
        {spot && stand ? (
          <>
            <p className="h-sm text-white text-xl">
              {spot.id} — {stand.name}
            </p>
            <p className="lede mt-2 text-[16px] text-white">
              {stand.currency} {stand.price} (about {usdFromKes(stand.price)}). Press Pay now to book and pay for the{" "}
              {stand.name} on TikoHub, our ticketing partner.
            </p>
            <a
              href={TICKET_ACTION.href}
              className="btn-gold mt-5 inline-flex rounded-lg px-6 py-3.5 text-[16px] font-medium"
            >
              {TICKET_ACTION.label}<span className="sr-only"> for stand {spot.id} on TikoHub</span>
            </a>
          </>
        ) : (
          <p className="lede text-[16px] text-white">
            No stand chosen yet. Pick one off the plan, then press Pay now to book it on TikoHub.
          </p>
        )}
      </div>
    </>
  );
}
