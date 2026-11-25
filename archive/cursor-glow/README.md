# Cursor glow (archived)

The soft marigold light that followed the pointer, removed on 8 November 2026
at the organisation's request. Not built or deployed (`tsconfig.json` excludes
`archive/`).

To restore: move `CursorGlow.tsx` back to `components/`, mount `<CursorGlow />`
in `app/layout.tsx`, and add the `.cursor-glow` rules back to `app/globals.css`
(they are in git history, in the commit before this one was removed).
