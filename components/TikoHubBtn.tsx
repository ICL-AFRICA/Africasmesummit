import Btn from "@/components/Btn";
import { TIKOHUB_ACTION } from "@/lib/event";

/**
 * No longer rendered anywhere. "Pay now" is now the ticket button itself
 * (<TicketBtn />), so a separate direct-to-TikoHub button is redundant. Kept
 * only so the file does not vanish under someone's feet: delete it with
 * `git rm components/TikoHubBtn.tsx` when convenient.
 */
export default function TikoHubBtn({
  tone,
  className,
}: {
  tone?: "primary" | "outline" | "onDark" | "gold";
  className?: string;
}) {
  return (
    <Btn href={TIKOHUB_ACTION.href} tone={tone} className={className}>
      {TIKOHUB_ACTION.label}
    </Btn>
  );
}
