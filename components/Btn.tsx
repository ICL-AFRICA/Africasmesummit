import Link from "next/link";

/**
 * The one button in the system.
 *
 * Every call to action on every page routes through here, so the ticket
 * button looks and behaves identically in the nav, the hero, the speaker
 * section, the pricing block and the footer. Consistency is the point —
 * people should recognise the ticket action instantly wherever they meet it.
 */
type Tone = "primary" | "outline" | "onDark" | "gold";

const TONES: Record<Tone, string> = {
  primary: "btn-navy",
  outline: "btn-outline",
  onDark: "btn-glass",
  gold: "btn-gold",
};

export default function Btn({
  href, children, tone = "primary", internal = false, className = "",
}: {
  href: string;
  children: React.ReactNode;
  tone?: Tone;
  internal?: boolean;
  className?: string;
}) {
  // Gloss lives in app/globals.css (.btn-gold / .btn-navy / .btn-outline /
  // .btn-glass). The ambient pulse that used to sit here was removed on 8
  // November 2026: nothing on a button animates unless it is hovered.
  //
  // rounded-lg: added 20 September 2026 at ICL's request; every button in
  // the system uses the same curve so it reads as one rule.
  const cls = `rounded-lg inline-flex items-center gap-2 px-6 py-3.5 text-[16px] font-medium transition-all ${TONES[tone]} ${className}`;
  const arrow = <span aria-hidden="true" className="text-[12px]">{internal ? "→" : "↗"}</span>;

  if (internal) {
    return (
      <Link href={href} className={cls}>
        {children}
        {arrow}
      </Link>
    );
  }
  return (
    <a href={href} className={cls}>
      {children}
      {arrow}
    </a>
  );
}
