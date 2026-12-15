# Project memory

## Product intent & audience

- Bilingual (Dutch/English) portfolio website for racing driver Naomi Veenema.
- Eight pages: home, biography (Over mij), agenda, partners, news, photo gallery, merchandise, contact.
- Audience: fans, sponsors, partners, media; professional racing-driver presentation.
- NXTGP racing series context; TT Circuit Assen referenced.
- Home page features a countdown clock; the featured race "Into the dark" 6-hour race (13 December 2026, TT Circuit Assen, 12.45–18.45) is marked as finished.
- Hidden standalone "Programma" page for Into the dark (not linked in nav): accessible only via "Programma" button in the race banner beside the home clock; contains full day schedule and a back-to-home button.
- News items include FinaLeaseCup announcement, dubbel podium Assen, Women's Only-finale, GT World Challenge bezoek, racedagen met Esmee Kosterman / Laura van den Hengel, sponsorevent, podium Emmen, racelicentie behaald, DRS GP 7 in Lelystad.
- Naomi positioned as racing talent from Friesland, Noord-Nederland; from Leeuwarden per new Over mij H1.
- Site is deployed on Vercel.

## Brand personality & voice

- Modern, sporty racing identity.
- User communicates in Dutch; assistant responses in Dutch unless context switches.
- All news items consistently use first person (ik-vorm) in title, summary, and body — in both NL ("ik") and EN ("I").
- Partner messaging leans into "join the team" narrative: "Je staat niet langs de zijlijn", "Stap jij in?", "snelheid, beleving en resultaat".
- Footer tagline: "Trots racetalent uit Friesland, Noord-Nederland" (EN: "Proud racing talent from Friesland, Northern Netherlands").
- No emdashes (—) in any site copy; en dashes in time ranges (e.g. "12.45 – 18.45") are acceptable.

## Visual design & UX direction

- Color palette: black, burgundy, white, gold.
- Sporty, premium aesthetic; responsive across all pages.
- Hero pattern (full-bleed photo background with dark overlay, text on top) established on home page; also applied to partners intro.
- Home hero: buttons "Ontdek mijn verhaal" + "Bekijk schema"; beneath them a gold, semibold, uppercase highlight line about FinaLeaseCup 2027 partner debuutseizoen. The gold H1 line above the name in the hero was removed on request — the name "Naomi Veenema" now stands alone in the hero (SEO title/meta unchanged).
- Footer layout: logo with tagline text directly beneath it.
- Race announcement banner next to countdown clock: above clock on mobile, beside it on desktop; "Afgelopen"/"Finished" badge and label "Laatste race"/"Last race".
- Under the home clock: placeholder banner for a future race-impression media item of the 6 uur van Assen ("Into the Dark").
- Agenda page: races can be marked finished; 2027 notice banner at top.
- Home CTA section "Klaar voor het avontuur?" carries join-the-team partner copy ending in "Stap jij in?".
- News articles support a hero/featured image plus inline photos in the body.
- Media files follow naming like `NXTGP_Assen-<number>.jpg`.
- Contact form "Onderwerp" is a required dropdown with three bilingual options: sponsorship interest / press inquiry / general question.

## Decisions, constraints & rationale

- Framework: vite-react with Tailwind CSS, React hooks, Lucide React icons; `@/` alias maps to `src/`; no extra UI/icon packages unless requested. Global `.bolt/prompt` instructions apply (not restated here).
- Language via `useLang()` hook plus central translation file; page strings use translation keys (e.g. `t.partners.intro`).
- Per-page SEO implemented: dynamic unique `<title>` and `<meta description>` plus visible H1 per page, updating on navigation via a Seo component; URL structure unchanged. H1s and titles live in the translation file (EN variants provided).
- Established page H1s: Home "Op weg naar de FinaLeaseCup 2027" (kept as SEO title; removed from visible hero); Over mij "Naomi Veenema: Racetalent uit Leeuwarden"; Partners "Word zakelijk partner van Naomi Veenema"; Agenda "Racekalender & Evenementen"; Nieuws "Laatste nieuws & verslagen vanaf het circuit"; Merchandise "Officiële Naomi Veenema Shop"; Contact "Neem contact op".
- Contact form option labels live in the translation file — fully bilingual.
- News content is date-based with structured photo attachment (hero + first inline); bilingual.
- Program page intentionally unlisted — reachable only via banner button; needs updating if race details change.
- `vercel.json` catch-all rewrite (`/(.*)` → `/index.html`) for client-side routing on Vercel.
- Partner CTA buttons standardized to "Word nu partner" (EN: "Become a partner now"); biography and home buttons link to partners page.
- Build verification is standard practice after content edits.

## Open questions & assumptions

- Fotogalerij page has no SEO title/H1 defined yet — user was asked to supply desired texts.
- Full EN/NL parity across remaining pages unconfirmed; contact form, banner, program page, news, partners intro, home CTA, home hero, partner CTA buttons, agenda notices, footer, and SEO/H1s (except gallery) are done.
- News articles likely sourced from a data/content structure — exact storage mechanism not yet visible.
- Merchandise page scope (shop integration vs. display-only) unclear; page contains a hidden SEO description.
- Photo gallery organization and asset directory conventions need confirmation.
- The race-impression banner is a placeholder — actual media asset/design still to be provided.
- Hidden Programma page still describes the race as upcoming; may need "finished" treatment for consistency.
- Whether the hero-with-background-photo pattern should extend to other pages (news, biography) is not yet requested.
- How the contact form submissions are delivered (email service, backend) is not yet visible.