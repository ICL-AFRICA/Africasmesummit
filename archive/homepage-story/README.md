# Homepage, "one story" version (archived)

The eight-chapter homepage shipped on 26 November 2026 (what, who, why, who is
on stage, what happens, where, how much, when). Replaced on request by the
homepage's pre-summit section order, filled with 2027 details.

`page.tsx` is that page exactly as it ran. It is not built or deployed
(`tsconfig.json` excludes `archive/`). Its chapter copy is still in
`lib/event.ts` (`HOME_CHAPTERS`, `PARTNER_LINE`, `PROGRAMME_MOMENTS`).

To restore it: copy `page.tsx` over `app/page.tsx`.
