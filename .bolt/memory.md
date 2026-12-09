# Project memory

## Product intent & audience

- Bilingual (Dutch/English) portfolio website for racing driver Naomi Veenema.
- Eight pages: home, biography, agenda, partners, news, photo gallery, merchandise, contact.
- Audience: fans, sponsors, partners, media; professional racing-driver presentation.
- NXTGP racing series context; TT Circuit Assen referenced.
- Home page features a countdown clock; as of Dec 2025 it highlights: "Into the dark" 6-hour race, 13 December 2026, TT Circuit Assen (race 12.45–18.45).
- Hidden standalone "Programma" page for Into the dark (not linked in nav): accessible only via "Programma" button in the race banner beside the home clock; contains full day schedule (08.30 inschrijven/keuring, 09.30 briefing, 10.30 tijdtraining, 11.30 pauze, 12.30 uitrijden startopstelling, 12.45–18.45 race) and a back-to-home button.
- News items include FinaLeaseCup announcement (Nov 13: karting → autosport in 2027), dubbel podium Assen, Women's Only-finale, GT World Challenge bezoek, racedag 7 met Esmee Kosterman, sponsorevent, Women's Only Shootout, podium Emmen, racedag 6 met Laura van den Hengel, racelicentie behaald, DRS GP 7 in Lelystad (13 september).
- Site is deployed on Vercel.

## Brand personality & voice

- Modern, sporty racing identity.
- User communicates in Dutch; assistant responses in Dutch unless context switches.
- All news items consistently use first person (ik-vorm) in title, summary, and body — in both NL ("ik") and EN ("I"). Two passes (Dec 2025) rewrote items still using "Naomi/ze": first pass covered eight items' summaries (two also body text); second pass fixed the last two summaries (racelicentie, DRS GP 7 Lelystad) in NL and EN. News ik-vorm is now complete.
- Partner messaging leans into "join the team" narrative: "Je staat niet langs de zijlijn", "Stap jij in?", "snelheid, beleving en resultaat".
- No emdashes (—) in any site copy; en dashes in time ranges (e.g. "12.45 – 18.45") are acceptable.

## Visual design & UX direction

- Color palette: black, burgundy, white, gold.
- Sporty, premium aesthetic — production-quality, not generic.
- Responsive across all pages.
- Hero pattern (photo as full-bleed background with dark overlay, text on top) established on home page; also applied to partners intro ("Bouw mee aan mijn race-avontuur" over a sponsor-event photo).
- Race announcement banner next to countdown clock: banner above clock on mobile, beside it on desktop; primary announcement spot with "Programma"/"Program" CTA.
- Home CTA section "Klaar voor het avontuur?" carries join-the-team partner copy ending in "Stap jij in?".
- News articles support a hero/featured image plus inline photos in the body.
- Media files follow naming like `NXTGP_Assen-<number>.jpg`.

## Decisions, constraints & rationale

- Framework: vite-react with Tailwind CSS, React hooks, Lucide React icons.
- `@/` path alias maps to `src/`.
- No extra UI/icon packages beyond defaults unless explicitly requested.
- Language handled via a `useLang()` hook plus a central translation file; page strings reference translation keys (e.g. `t.partners.intro`).
- News content is date-based with structured photo attachment (hero + first inline); bilingual.
- Program page is intentionally unlisted (no menu entry) — reachable only via banner button; needs updating if race details change.
- `vercel.json` with catch-all rewrite (`/(.*)` → `/index.html`) for client-side routing on Vercel.
- Partner CTA buttons standardized to "Word nu partner" (EN: "Become a partner now"); biography and home buttons link to partners page.
- Emdash cleanup (Dec 2025) applied in EN biography, EN partner intro, agenda date separator, hidden merchandise SEO description.
- Build verification performed after content edits (also after both ik-vorm news passes).

## Open questions & assumptions

- Full EN/NL parity across remaining pages unconfirmed; banner, program page, news, partners intro, home CTA, and partner CTA buttons are done.
- News articles likely sourced from a data/content structure — exact storage mechanism not yet visible.
- Merchandise page scope (shop integration vs. display-only) unclear; page contains a hidden SEO description.
- Photo gallery organization and asset directory conventions need confirmation.
- Whether race announcements should sync between home banner, agenda page, and program page is unresolved.
- Whether the hero-with-background-photo pattern should extend to other pages (e.g. news, biography) is not yet requested.