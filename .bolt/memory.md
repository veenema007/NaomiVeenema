# Project memory

## Product intent & audience

- Bilingual (Dutch/English) portfolio website for racing driver Naomi Veenema.
- Eight pages: home, biography, agenda, partners, news, photo gallery, merchandise, contact.
- Audience: fans, sponsors, partners, media; needs professional racing-driver presentation.
- NXTGP racing series context; TT Circuit Assen referenced.
- Home page features a countdown clock; as of Dec 2025 it highlights the upcoming race: "Into the dark" 6-hour race, 13 December 2026, TT Circuit Assen (qualification 10.30–11.30, race start 12.45).

## Brand personality & voice

- Modern, sporty racing identity.
- User communicates in Dutch; assistant responses in Dutch unless context switches.
- News articles written in Dutch (English equivalents expected for bilingual support).

## Visual design & UX direction

- Color palette: black, burgundy, white, gold.
- Sporty, premium aesthetic — not generic; production-quality pages expected.
- Responsive across all eight pages.
- Race announcement banner next to countdown clock: eye-catching, responsive (banner above clock on mobile, beside it on desktop).
- News articles support a hero/featured image plus inline photos within article body.
- Media files follow naming like `NXTGP_Assen-<number>.jpg`.

## Decisions, constraints & rationale

- Framework: vite-react with Tailwind CSS, React hooks, Lucide React icons.
- `@/` path alias maps to `src/`.
- No extra UI/icon packages beyond defaults unless explicitly requested.
- News content is date-based (e.g., "1 november" article) with structured photo attachment.
- Photos can serve as both hero image and first inline image in a news article.
- Build verification performed after content edits.
- Upcoming-race banner placed beside the home clock section as primary announcement spot; may need updates as race dates change.

## Open questions & assumptions

- Bilingual toggle implementation and whether all eight pages have full EN/NL parity is unconfirmed.
- News articles likely sourced from a data structure or content file — exact storage mechanism not yet visible.
- Merchandise page scope (shop integration vs. display-only) unclear.
- Photo gallery organization and asset directory conventions need confirmation.
- Whether race announcements (agenda items) should sync between home banner and agenda page is unresolved.