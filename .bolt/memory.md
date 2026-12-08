# Project memory

## Product intent & audience

- Bilingual (Dutch/English) portfolio website for racing driver Naomi Veenema.
- Eight pages: home, biography, agenda, partners, news, photo gallery, merchandise, contact.
- Audience: fans, sponsors, partners, media; professional racing-driver presentation.
- NXTGP racing series context; TT Circuit Assen referenced.
- Home page features a countdown clock; as of Dec 2025 it highlights: "Into the dark" 6-hour race, 13 December 2026, TT Circuit Assen (race 12.45–18.45).
- Hidden standalone "Programma" page for Into the dark (not linked in nav): accessible only via "Programma" button in the race banner beside the home clock; contains full day schedule (08.30 inschrijven/keuring, 09.30 briefing, 10.30 tijdtraining, 11.30 pauze, 12.30 uitrijden startopstelling, 12.45–18.45 race) and a back-to-home button.
- Site is deployed on Vercel.

## Brand personality & voice

- Modern, sporty racing identity.
- User communicates in Dutch; assistant responses in Dutch unless context switches.
- News and program content available in Dutch and English.

## Visual design & UX direction

- Color palette: black, burgundy, white, gold.
- Sporty, premium aesthetic — production-quality, not generic.
- Responsive across all pages.
- Race announcement banner next to countdown clock: banner above clock on mobile, beside it on desktop; banner is the primary announcement spot and holds a "Programma"/"Program" CTA button.
- News articles support a hero/featured image plus inline photos within article body.
- Media files follow naming like `NXTGP_Assen-<number>.jpg`.

## Decisions, constraints & rationale

- Framework: vite-react with Tailwind CSS, React hooks, Lucide React icons.
- `@/` path alias maps to `src/`.
- No extra UI/icon packages beyond defaults unless explicitly requested.
- Language handled via a `useLang()` hook (language comes from `useLang()`, not a `t.lang` field) plus a central translation file; page strings reference translation keys.
- Race banner (home) and program page are now fully bilingual (NL + EN), including times in English notation (10:30–11:30 AM, 12:45 PM) and "Program"/"Back to home" buttons. Dutch text unchanged.
- News content is date-based with structured photo attachment; photos can serve as hero and first inline image; already bilingual.
- Program page is intentionally unlisted (no menu entry) — reachable only via banner button; needs updating if race details change.
- `vercel.json` added at project root with a catch-all rewrite (`/(.*)` → `/index.html`) so client-side routing works on Vercel for direct visits/refreshes of subpages; build verified afterward.
- Build verification performed after content edits.

## Open questions & assumptions

- Full EN/NL parity across the remaining pages is unconfirmed; banner, program page, and news are done, other pages may still be Dutch-only.
- News articles likely sourced from a data/content structure — exact storage mechanism not yet visible.
- Merchandise page scope (shop integration vs. display-only) unclear.
- Photo gallery organization and asset directory conventions need confirmation.
- Whether race announcements should sync between home banner, agenda page, and program page is unresolved.