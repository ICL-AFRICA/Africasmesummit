import { PAYBILL } from "@/lib/event";

/**
 * How to pay for a stand or a partnership package, by M-Pesa Paybill.
 * Shown inside the pay dialog (<PayDialog />) and inline on /exhibit once a
 * stand is picked on the plan. Numbers come from PAYBILL in lib/event.ts, the
 * only place they are written; the amount is the item's fixed KES price.
 *
 * `tone` is the surface it sits on: "paper" (the dialog) or "dark" (a section
 * on the ink background). Nothing here is below 16px except the eyebrow label,
 * and no text uses opacity.
 */
export default function PaybillDetails({
  item,
  amount,
  currency = "KES",
  tone = "paper",
}: {
  /** What is being paid for, e.g. "Corporate Exhibition Booth" or "Gold — Track Partner". */
  item: string;
  /** The fixed price as written on the site, e.g. "50,000". */
  amount: string;
  currency?: string;
  tone?: "paper" | "dark";
}) {
  const dark = tone === "dark";
  const text = dark ? "text-white" : "text-ink";
  const rule = dark ? "border-line" : "border-rule";
  const accent = dark ? "text-marigold" : "text-ink";

  const rows: [string, string][] = [
    ["Business number (Paybill)", PAYBILL.number],
    ["Account number", PAYBILL.account],
    ["Amount", `${currency} ${amount}`],
  ];

  return (
    <div className={text}>
      <p className={`eyebrow ${accent}`}>Pay by M-Pesa</p>
      <h3 className="h-sm mt-2 text-2xl">{item}</h3>

      <dl className={`mt-6 divide-y ${dark ? "divide-line" : "divide-rule"} border-y ${rule}`}>
        {rows.map(([k, v]) => (
          <div key={k} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4">
            <dt className="text-[16px]">{k}</dt>
            <dd className="font-mono text-2xl font-medium tabular-nums">{v}</dd>
          </div>
        ))}
      </dl>

      <ol className="mt-6 list-decimal space-y-2 pl-6 text-[16px]">
        <li>Open M-Pesa and choose Lipa na M-Pesa, then Pay Bill.</li>
        <li>Enter the business number and the account number above.</li>
        <li>Enter the amount, then your M-Pesa PIN, and send.</li>
      </ol>

      {PAYBILL.name && (
        <p className="mt-5 text-[16px]">
          When you enter the business number, M-Pesa shows the name{" "}
          <strong className="font-semibold">{PAYBILL.name}</strong>. If it shows a different name, stop and do not pay.
        </p>
      )}

      {PAYBILL.isPlaceholder && (
        <p className={`mt-5 border-l-4 border-marigold pl-4 text-[16px] font-medium`}>
          These payment numbers are placeholders and cannot receive money yet. Do not pay.
        </p>
      )}
    </div>
  );
}
