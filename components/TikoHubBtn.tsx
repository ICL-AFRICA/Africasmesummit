import Btn from "@/components/Btn";
import { TIKOHUB_ACTION } from "@/lib/event";

/**
 * The direct-to-TikoHub button. Deliberately a different button from
 * <TicketBtn />: that one says "Register" and goes through our sign-up form
 * first; this one skips the form and opens the TikoHub booking page, for
 * people who already know which pass they want. Label and destination come
 * from TIKOHUB_ACTION in lib/event.ts, never typed here.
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
