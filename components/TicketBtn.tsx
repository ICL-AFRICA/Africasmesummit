import Btn from "@/components/Btn";
import { TICKET_ACTION } from "@/lib/event";

/**
 * THE ticket button. Every page footer, hero and menu renders this instead of
 * a hand-written <Btn href={EVENT.ticketUrl}>. It reads "Pay now" and goes
 * straight to TikoHub (TICKET_ACTION in lib/event.ts). There is no sign-up
 * step any more (removed 15 December 2026).
 */
export default function TicketBtn({
  tone,
  className,
  children,
}: {
  tone?: "primary" | "outline" | "onDark" | "gold";
  className?: string;
  /** Overrides the label (never the destination). */
  children?: React.ReactNode;
}) {
  return (
    <Btn href={TICKET_ACTION.href} internal={TICKET_ACTION.internal} tone={tone} className={className}>
      {children ?? TICKET_ACTION.label}
    </Btn>
  );
}
