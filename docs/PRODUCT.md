# Software Engineering Portfolio

## Approved scope

Build a professional software engineering portfolio for recruiters and engineering hiring managers. Use verified evidence to showcase engineering capabilities, professional experience, technical depth, research, and personal projects.

Day 1 is approved for project initialization and a temporary design system preview. Portfolio page implementation is outside the Day 1 scope.

## Approved technical foundation

- Use the Next.js App Router with TypeScript, Tailwind CSS v4, Motion, Lucide React, ESLint, npm, and Vercel-compatible defaults.
- Render statically where possible. Use Server Components by default and Client Components where interactivity requires them.
- Keep content separate from presentation. The foundation has no backend, database, CMS, or global state library.
- Use `src/` and map `@/*` to `src/*`. Reserve `/projects/[slug]`, `/experience/[slug]`, and `/research/[slug]` for later implementation.

## Approved design foundations

- Use `#E8E8E8` for the background, `#33422F` for the foreground, `#32B68A` for the primary accent, `#E98C12` for the secondary accent, and `#D1D1CB` for surfaces and borders.
- Use Geist Pixel for display, Space Grotesk for body copy, and IBM Plex Mono for technical content and metadata.
- Use a 1440px maximum content width, a 4px spacing unit, sharp corners, thin borders, minimal shadows, and mobile-first styling.

## Approved Day 2 direction

- Build the homepage layout first, then develop each section in sequence. Defer graphics. The waveform study was rejected.
- The homepage Experience section features SOS42 and HeyTheo. Selected Work features MedBay, Evently, and Answer Sensei in a native horizontal catalogue.
- Use temporary typographic visuals for these entries and static case study placeholders until the full stories are developed on Day 3.
- The homepage Research section features the relationship-aware retrieval manuscript with conceptual artwork. About uses the supplied biography, education, interests, and achievements with a portrait placeholder. Contact uses an inverted palette and email as the primary action.
- Use a continuous full-width dark green Contact and shared footer, with an orbital illustration in the desktop Contact layout. Add footer profile links when verified URLs and the résumé asset are available.

## Open items in this repository

The detailed positioning, content inventory, page designs, launch requirements, and post-foundation roadmap have yet to be recorded here.

Hero positioning and copy are open. The earlier live-instrument direction can be revisited when work on graphics resumes.

## Approved detail-page system

- Keep the six existing statically generated detail URLs and the homepage content and navigation. Share the site header and footer across the portfolio.
- Use an 8:4 desktop hero with category-specific specifications. Place optional figures within the continuous article. Use a sticky desktop index and a collapsed inline index on smaller screens.
- Reuse the homepage palette and fonts. Compose each article independently in JSX using shared sections, figures, diagrams, tables, and engineering callouts.
- Use verified case study links and visuals, and mark missing evidence and assets with concise placeholders. Detail pages exclude status rows, adjacent case study links, code displays, and the homepage contact section.

### Open case study content

Confirm project architecture and outcomes, the research dataset and experimental results, and the project and company visuals and external links available for publication.

### Approved SOS42 case study

Use the approved Overview, Mobile Engineering, and Backend & AI Engineering narrative. Place the supplied Daily Plan and Event Hosting screenshot pairs after their corresponding contributions in Mobile Engineering.

### Approved HeyTheo case study

Use the approved Overview, Feature Development, Application Architecture, and Application Reliability narrative. Use a text-only hero and article.

## Approved homepage color composition

- Use the exact light base for the header, hero, Experience, and Research. Use dark olive for Selected Work, Contact, and the footer. Apply mint to the full-width About section.
- Set the MedBay, Evently, and Answer Sensei artwork backdrops to mint, amber, and surface respectively. Keep the project information on dark olive.
- Set the About portrait and biography on separate white surfaces. Keep the original Experience branding and existing graphics and motion.

## Approved homepage graphics direction

Use bitmap and dot-matrix forms with sparse schematic overlays. Apply the treatment to the hero, project artwork, research poster, and contact artwork. Keep the About portrait placeholder restrained. Use pointer and hover responses that respect reduced-motion preferences.

- Use an inward-reaching bitmap hand for the homepage hero. Keep the hand stable and apply the desktop pointer response to the nearby mint and amber particles.
