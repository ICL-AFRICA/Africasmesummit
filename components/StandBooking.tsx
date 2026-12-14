"use client";

import { useState } from "react";
import FloorPicker from "@/components/FloorPicker";
import PaybillDetails from "@/components/PaybillDetails";
import { FLOOR_PLAN, STAND_OPTIONS, usdFromKes } from "@/lib/event";

type Spot = { readonly id: string; readonly kind: string };

/**
 * The plan and the payment details, sharing one piece of state.
 *
 * They have to live in the same client component because picking a stand on
 * the plan has to reach the panel below it, and the page itself is a server
 * component. Everything else on this page stays static.
 *
 * Until 15 December 2026 this ended in an enquiry form. Now choosing a stand
 * shows how to pay for it (PAYBILL in lib/event.ts); there is no form. Paying
 * does not need a stand chosen here to be reserved by anyone but the payer:
 * stands are allocated in the order they are paid for.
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
            <PaybillDetails
              tone="dark"
              item={`${spot.id} — ${stand.name}`}
              amount={stand.price}
              currency={stand.currency}
            />
            <p className="mt-5 text-[16px] text-white">About {usdFromKes(stand.price)}.</p>
          </>
        ) : (
          <p className="lede text-[16px] text-white">
            No stand chosen yet. Pick one off the plan to see how to pay for it.
          </p>
        )}
      </div>
    </>
  );
}
