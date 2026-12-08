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
- News, program, home CTA, and partners-intro content available in Dutch and English.
- Partner messaging leans into "join the team" narrative: not standing on the sideline, visibility on track, partner circuit day, business network — key phrases: "Je staat niet langs de zijlijn", "Stap jij in?", "snelheid, beleving en resultaat".
- User has an explicit typographic preference: no emdashes (—) in any site copy; en dashes in time ranges (e.g. "12.45 – 18.45") are acceptable.

## Visual design & UX direction

- Color palette: black, burgundy, white, gold.
- Sporty, premium aesthetic — production-quality, not generic.
- Responsive across all pages.
- Hero pattern (photo as full-bleed background with dark overlay, text on top) established on the home page; Dec 2025 applied to the partners intro section too ("Bouw mee aan mijn race-avontuur" + paragraphs over a sponsor-event photo background).
- Race announcement banner next to countdown clock: banner above clock on mobile, beside it on desktop; banner is the primary announcement spot and holds a "Programma"/"Program" CTA button.
- Home page CTA section "Klaar voor het avontuur?" carries the join-the-team partner copy ending in "Stap jij in?".
- News articles support a hero/featured image plus inline photos within article body.
- Media files follow naming like `NXTGP_Assen-<number>.jpg`.

## Decisions, constraints & rationale

- Framework: vite-react with Tailwind CSS, React hooks, Lucide React icons.
- `@/` path alias maps to `src/`.
- No extra UI/icon packages beyond defaults unless explicitly requested.
- Language handled via a `useLang()` hook plus a central translation file; page strings reference translation keys (e.g. `t.partners.intro`).
- Partners-page intro: heading "Bouw mee aan mijn race-avontuur" / EN "Help build my racing adventure"; now rendered as hero-style section with photo background + dark overlay for readability (mirrors home hero).
- Race banner (home) and program page are fully bilingual (NL + EN), including English time notation and "Program"/"Back to home" buttons.
- News content is date-based with structured photo attachment; photos can serve as hero and first inline image; bilingual.
- Program page is intentionally unlisted (no menu entry) — reachable only via banner button; needs updating if race details change.
- `vercel.json` at project root with catch-all rewrite (`/(.*)` → `/index.html`) so client-side routing works on Vercel for direct visits/refreshes of subpages.
- Partner CTA buttons standardized to "Word nu partner" (EN: "Become a partner now"): biography page button links to partners page (previously contact); home button renamed accordingly.
- Emdash cleanup (Dec 2025) applied in four spots: EN biography, EN partner intro, agenda multi-day date separator (comma instead of dash), and the hidden merchandise page description (SEO text). Build verified after edits.
- Build verification performed after content edits.

## Open questions & assumptions

- Full EN/NL parity across remaining pages unconfirmed; banner, program page, news, partners intro, home CTA, and partner CTA buttons are done, other pages may still be Dutch-only.
- News articles likely sourced from a data/content structure — exact storage mechanism not yet visible.
- Merchandise page scope (shop integration vs. display-only) unclear; page contains a hidden SEO description.
- Photo gallery organization and asset directory conventions need confirmation.
- Whether race announcements should sync between home banner, agenda page, and program page is unresolved.
- Whether the hero-with-background-photo pattern should extend to other pages (e.g. news, biography) is not yet requested.