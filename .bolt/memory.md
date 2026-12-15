# Project memory

## Product intent & audience

- Bilingual (Dutch/English) portfolio website for racing driver Naomi Veenema.
- Eight pages: home, biography, agenda, partners, news, photo gallery, merchandise, contact.
- Audience: fans, sponsors, partners, media; professional racing-driver presentation.
- NXTGP racing series context; TT Circuit Assen referenced.
- Home page features a countdown clock; the featured race "Into the dark" 6-hour race (13 December 2026, TT Circuit Assen, 12.45–18.45) is marked as finished.
- Hidden standalone "Programma" page for Into the dark (not linked in nav): accessible only via "Programma" button in the race banner beside the home clock; contains full day schedule (08.30 inschrijven/keuring, 09.30 briefing, 10.30 tijdtraining, 11.30 pauze, 12.30 uitrijden startopstelling, 12.45–18.45 race) and a back-to-home button.
- News items include FinaLeaseCup announcement (Nov 13: karting → autosport in 2027), dubbel podium Assen, Women's Only-finale, GT World Challenge bezoek, racedag 7 met Esmee Kosterman, sponsorevent, Women's Only Shootout, podium Emmen, racedag 6 met Laura van den Hengel, racelicentie behaald, DRS GP 7 in Lelystad (13 september).
- Naomi positioned as racing talent from Friesland, Noord-Nederland (footer tagline).
- Site is deployed on Vercel.

## Brand personality & voice

- Modern, sporty racing identity.
- User communicates in Dutch; assistant responses in Dutch unless context switches.
- All news items consistently use first person (ik-vorm) in title, summary, and body — in both NL ("ik") and EN ("I").
- Partner messaging leans into "join the team" narrative: "Je staat niet langs de zijlijn", "Stap jij in?", "snelheid, beleving en resultaat".
- Footer tagline under logo: "Trots racetalent uit Friesland, Noord-Nederland" (EN: "Proud racing talent from Friesland, Northern Netherlands").
- No emdashes (—) in any site copy; en dashes in time ranges (e.g. "12.45 – 18.45") are acceptable.

## Visual design & UX direction

- Color palette: black, burgundy, white, gold.
- Sporty, premium aesthetic; responsive across all pages.
- Hero pattern (full-bleed photo background with dark overlay, text on top) established on home page; also applied to partners intro.
- Home hero: buttons "Ontdek mijn verhaal" + "Bekijk schema"; beneath them a gold, semibold, uppercase highlight line: "Op weg naar de FinaLeaseCup 2027: word partner van mijn debuutseizoen in de autosport" (EN equivalent present).
- Footer layout: logo with tagline text directly beneath it.
- Race announcement banner next to countdown clock: above clock on mobile, beside it on desktop; carries "Afgelopen" badge (EN "Finished") and label "Laatste race" (EN "Last race").
- Under the home clock: banner with placeholder text "Binnenkort hier een impressie van mijn eerste race in de autosport tijdens de 6 uur van Assen; Into the Dark!" — spot for a future race-impression media item.
- Agenda page: races can be marked finished; 2027 notice banner at top.
- Home CTA section "Klaar voor het avontuur?" carries join-the-team partner copy ending in "Stap jij in?".
- News articles support a hero/featured image plus inline photos in the body.
- Media files follow naming like `NXTGP_Assen-<number>.jpg`.
- Contact form "Onderwerp" is now a required dropdown (select) with three bilingual options: "Ik heb interesse in sponsoring" / "Persaanvraag" / "Algemene vraag" (EN: sponsorship interest, press inquiry, general question) — replaces the free-text subject field.

## Decisions, constraints & rationale

- Framework: vite-react with Tailwind CSS, React hooks, Lucide React icons; `@/` alias maps to `src/`; no extra UI/icon packages unless requested.
- Language via `useLang()` hook plus central translation file; page strings use translation keys (e.g. `t.partners.intro`).
- Contact form option labels live in the translation file — fully bilingual.
- News content is date-based with structured photo attachment (hero + first inline); bilingual.
- Program page intentionally unlisted — reachable only via banner button; needs updating if race details change.
- `vercel.json` catch-all rewrite (`/(.*)` → `/index.html`) for client-side routing on Vercel.
- Partner CTA buttons standardized to "Word nu partner" (EN: "Become a partner now"); biography and home buttons link to partners page.
- Build verification is standard practice after content edits.

## Open questions & assumptions

- Full EN/NL parity across remaining pages unconfirmed; contact form, banner, program page, news, partners intro, home CTA, home hero highlight, partner CTA buttons, agenda notices, and footer are done.
- News articles likely sourced from a data/content structure — exact storage mechanism not yet visible.
- Merchandise page scope (shop integration vs. display-only) unclear; page contains a hidden SEO description.
- Photo gallery organization and asset directory conventions need confirmation.
- The race-impression banner is a placeholder — actual media asset/design still to be provided.
- Hidden Programma page still describes the race as upcoming; may need "finished" treatment for consistency.
- Whether the hero-with-background-photo pattern should extend to other pages (news, biography) is not yet requested.
- How the contact form submissions are delivered (email service, backend) is not yet visible.