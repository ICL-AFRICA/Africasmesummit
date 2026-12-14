"use client";

import { useRef } from "react";
import PaybillDetails from "@/components/PaybillDetails";
import { PAY_NOW_LABEL } from "@/lib/event";

/**
 * A "Pay now" button that opens the Paybill details for one stand or one
 * partnership package. Uses the browser's own <dialog>, so focus is trapped,
 * Escape closes it and the page behind cannot be tabbed into while it is open.
 * No form, no booking step: the person sees what to pay and where.
 */
export default function PayDialog({
  item,
  amount,
  currency = "KES",
  className = "",
}: {
  item: string;
  amount: string;
  currency?: string;
  /** Classes for the button, so it matches the card it sits on. */
  className?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button type="button" onClick={() => ref.current?.showModal()} className={className}>
        {PAY_NOW_LABEL}
      </button>
      <dialog
        ref={ref}
        aria-label={`How to pay for ${item}`}
        onClick={(e) => { if (e.target === ref.current) ref.current?.close(); }}
        className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-xl bg-paper p-0 text-ink shadow-2xl backdrop:bg-black/70"
      >
        <div className="max-h-[85vh] overflow-y-auto p-6 sm:p-8">
          <PaybillDetails item={item} amount={amount} currency={currency} />
          <button
            type="button"
            onClick={() => ref.current?.close()}
            className="btn-navy mt-7 inline-flex w-full justify-center rounded-lg px-6 py-3.5 text-[16px] font-medium"
          >
            Close
          </button>
        </div>
      </dialog>
    </>
  );
}
