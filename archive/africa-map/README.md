# Africa map (archived)

Removed from the homepage hero on 8 November 2026 at the organisation's
request. Kept here so it can come back without being rebuilt.

| File | What it is |
|---|---|
| `AfricaCutout.tsx` | The gold-rimmed Africa outline with the photo slideshow inside |
| (in `app/globals.css`) | Its styles — `.map-slide`, `.map-slide-b`, `.hero-map-in` — are still there, unused, so restoring needs no CSS work |
| `map-lion.webp`, `map-dance.webp` | The two pictures that played inside the outline |

Nothing in this folder is built or deployed: `tsconfig.json` excludes
`archive/`, and the images are no longer under `public/`.

To restore: move `AfricaCutout.tsx` to `components/`, the two `.webp` files to
`public/img/hero/`, re-add `MAP_SLIDES` and the
`<AfricaCutout />` block to the hero in `app/page.tsx` (see git history, the
commit before "Archive the Africa map").
