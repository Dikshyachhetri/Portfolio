# Homepage redesign — research & rationale

**Scope:** the `/home` route (`src/pages/HomePage.tsx` + `HomePage.css`)
**Direction:** a clean, cute LEGO studio. Warm paper, tidy sections, chunky brick details, and one bright note.

---

## 1. Reference pass

Twelve Awwwards portfolio nominees were reviewed for structure, type, colour and interaction. The useful part is not the surface style; it is the decision each site makes about what a portfolio is for.

| # | Reference | Core idea | What this build borrows | What it rejects |
|---|-----------|-----------|-------------------------|-----------------|
| 1 | **Beau Kelsey** | A playful orbit of objects around one plain-spoken claim. | Personality carried by a single sentence, not a wall of copy. | Sticker clutter. |
| 2 | **Jan Decker** | A vivid field, floating card, halftone portrait and handwritten annotations. | The "that's me, rendered" annotation and micro-labels. | The bright blue field; warm paper is stronger here. |
| 3 | **Manuela Costa** | Design-system playground with floating tokens, components and states. | The idea that process can be shown as objects, not paragraphs. | The dark neon playground. |
| 4 | **Quang Studio** | Oversized type, one portrait, one acid accent. | A strict accent budget: marigold is the only colour that interrupts paper and olive. | Full-bleed halftone and repeating type. |
| 5 | **Artem Gavrysh** | A cinematic WebGL short film in four scenes. | Scene-based pacing: cover → index → method → note → person. | Heavy 3D/WebGL; the avatar is the only 3D moment. |
| 6 | **Michael de Jong** | Dark field, confident claim, one gradient artifact. | A headline with a point of view instead of a job description. | Dark hero; the site's warmth comes from paper. |
| 7 | **Mohit Sharma** | A marathon metaphor with a race bib, stats and a 3D course. | Stats treated as designed objects (the studded stat bricks). | The game metaphor. |
| 8 | **Siman Li** | Minimal line-art landscape with live weather and local time. | Quiet, personal metadata. | Live widgets; they add noise to a portfolio. |
| 9 | **Harma Davtian** | An orbital project index with every title visible. | The project index as a list of names, not another card grid. | Orbit lines and space theming. |
| 10 | **Olya Black** | Scrapbook grid of polaroids and a stacked overlay card. | One warm portrait with a small human aside. | The busy scrapbook grid. |
| 11 | **One Shot** | A playable beat-'em-up portfolio. | Permission to be memorable and playful. | The game itself; it would overwhelm the work. |
| 12 | **Ashish Tewari** | Giant illustrated portrait, split panel, résumé card. | A visible résumé CTA and a real portrait next to the 3D avatar. | The split-panel hero. |

### Pattern summary

- The strongest portfolios commit to **one metaphor** and repeat it in type, motion and microcopy.
- The hero is usually **a claim**, not a list of services.
- Work is shown as **an index** with a clear route to the full case study.
- Craft is proven with **small, specific details**, not adjectives.
- Motion is **slow and deliberate**; the page should feel edited, not decorated.

---

## 2. Direction: the clean LEGO studio

The page is treated like a tidy LEGO baseplate:

- **Paper + dots** instead of graph paper: a very subtle stud grid.
- **Chunky brick details**: 2×2 studded tiles, brick side-shadows, 1×2 number bricks.
- **One bright note**: a marigold band with a paper speech bubble and a LEGO-head smiley.
- **Fewer moving parts**: no capability ticker, no sticky work preview, no tiny artifact mockups, no dark quote band.
- **The same identity**: oversized Instrument Serif, deep olive, marigold, the 3D avatar and the real portrait.

What was removed in the clean pass:

- the scrolling capability ticker
- the sticky case-file preview and its state
- the three tiny design-system artifact cards
- the dark olive quote band
- the scrapbook tape, coordinates and scribble in About
- the live Kathmandu clock
- the three loose floating tool bricks

What stayed:

- the name/headline/avatar hero
- the "that's me, rendered" annotation
- the CV toolbox, now one tidy 25-tile tray
- the project outcomes and resume CTA
- the warm paper/olive/marigold palette

---

## 3. Page anatomy

### Hero
- Oversized name, editorial headline, 3D avatar, handwritten annotation.
- **Toolbox:** all 25 CV tools as LEGO bricks in one 9×3 tray above the avatar. It becomes a swipeable strip below the avatar on mobile.
- Short intro: "products that click" (a small LEGO pun).
- Primary CTA: **See what I've built**.
- Scroll cue kept.

### Stud rail
A thin marigold stud strip replaces the ticker as the transition from the cover to the work.

### Selected work
- Title: **Selected work.**
- A full-width list of six projects, each with:
  - a 1×2 LEGO brick number tile
  - a studded thumbnail
  - title and one-line problem
  - an honest outcome
  - a circular arrow
- No tags, no preview, no duplicate stats. The full index lives on `/work`.

### How I build
- Title: **From messy to shipped.**
- Intro: every project starts as a pile of parts.
- Three LEGO brick cards in marigold, LEGO blue and LEGO green, each with a coloured top plate and stud row:
  - 01 Make complexity legible
  - 02 Design for decisions
  - 03 Ship with engineering
- Toolkit line: 25 tools, from Figma to Git, all in the toolbox above.

### The note
- Full-width marigold band with a paper speech bubble.
- Kicker reads "A note from my desk".
- A small LEGO-head smiley with a stud on top.
- Quote: **Make it clear. Make it click.**
- Supporting line: "That's the brief I keep coming back to."

### About
- Title: **Hi, I'm Dikshya.**
- The dotted photo card now holds the LEGO-style portrait (`about-portrait.jpg`), with tape, studs and a handwritten `hi!`.
- Short bio, personal line, three studded stat bricks, a five-role timeline, and the About/Résumé actions.

### Passion peek
- A compact taped-corner card at the end of the page: **Work made for fun.**
- Three overlapping polaroids (illustration, poster, Procreate film) show a glimpse only.
- The whole card links to `/case/passion`; the handwritten `a tiny glimpse` note sits in the corner.

### Footer
- Existing olive band, now with a marigold stud rail along the top.
- CTA changed to **Let's build something.**

### Supporting pages
The LEGO language carries through the rest of the site:

- **Work:** title now **Selected work.**; stat cards keep their coloured stud strips and each poster card gets a chunky media edge.
- **About:** the portrait sits in a rounded photo card with four studs and a `hi!` badge; Experience/Focus become studded fact cards.
- **Contact:** a LEGO-head smiley sits above the title, now **Let's build something.** A LEGO brick phone (yellow body, studs, olive screen with a handwritten `hi!`) sits beside the copy and drops below the links on small screens.
- **Case studies:** every work-detail page now runs on the same editorial sheet (dotted paper, thin rules, Instrument Serif / Inter, one marigold accent). The system lives in `public/case-study.css`; RaraSpace set the direction and the rest were re-skinned onto it, so the pages share type, spacing, components and the 01 to 05 numbering instead of each carrying its own copy.

### Case-study sheet
- Work-detail routes open as a rounded sheet over the page you came from, not a full-screen takeover.
- The page behind stays where it was; the backdrop dims and blurs it with the olive/marigold palette.
- The sheet bar shows the case-study title, a **Full screen** / **Exit full screen** toggle, and a close button.
- Direct links (or a refresh on a case-study URL) fall back to the work index behind the sheet.
- Escape exits full screen first, then closes; clicking the backdrop also closes.
- The sheet is a native `<dialog>`, so focus is trapped while it is open and the browser handles the backdrop layer.

---

## 4. Design language

| Token | Value | Use |
|-------|-------|-----|
| Paper | `#FAF7EF` | Page, cards, speech bubble |
| Deep olive | `#3F4D14` | Text, footer, lines |
| Marigold | `#F6B23E` | Primary accent, CTA, studs |
| Marigold ink | `#8A4E00` | Text-sized amber |
| LEGO blue | `#3D7FC1` | Step 02 plate/studs, stat strip |
| LEGO green | `#6A994E` | Step 03 plate/studs, stat strip |
| LEGO yellow | `#F6C445` | Smiley head |

- **Type:** Instrument Serif for display and numbers; Inter for body and labels; Caveat for handwritten annotations and tape labels.
- **Surface:** `.lined-surface` is now a radial stud-dot grid at 30px, not graph-paper lines.
- **Shape:** 14–22px card radii, 999px pills, 1.5px borders, 3–8px "brick side" shadows.
- **Studs:** 4 studs per toolbox brick, a two-stud number brick, and stud rows on stat cards and rails on the page and footer.
- **Tape:** a translucent marigold washi strip used on the note bubble, the about photo and the passion polaroids.
- **Buttons:** chunky pill buttons with a coloured bottom edge and a small lift on hover.

---

## 5. Accessibility & performance

- Semantic `h1` → `h2` → `h3` order; the toolbox is a single `role="img"` with all 25 tool names.
- Decorative LEGO studs, badges and the smiley are `aria-hidden`.
- Work rows have explicit labels; thumbnails are decorative.
- Keyboard focus updates the row arrow and CTA states; no hover-only information.
- No horizontal overflow at 320, 360, 390, 760, 761, 900, 901, 1024, 1280 or 1440.
- Reduced motion removes hero entrances, the 5s portrait idle, LEGO pops and hover lifts.
- Project thumbnails use 900px JPEG derivatives; the avatar stays an eager WebP.
- Production build: ~11.2 KB gzip CSS and ~62 KB gzip JS.

---

## 6. Files

| File | Change |
|------|--------|
| `src/pages/HomePage.tsx` | New clean/cute composition: tray, work list, brick steps, note bubble, simplified about, passion peek. |
| `src/pages/HomePage.css` | Rewritten around the LEGO-cute system; removed ticker, preview and artifact CSS. |
| `src/lib/toolbox.ts` | 25 CV tools and optical icon fitting. |
| `tests/toolbox.test.ts` | Verifies 25 unique tools, tone values and every logo file. |
| `src/styles/global.css` | Paper/olive/marigold refresh, LEGO blue/green/yellow, stud-dot surface, chunky buttons, washi tape, Caveat handwriting, studded nav mark, footer stud rail. |
| `src/components/Footer.tsx` | CTA now reads "Let's build something." |
| `src/pages/WorkPage.tsx` / `.css` | LEGO stat strips, "Selected work." |
| `src/pages/AboutPage.tsx` / `.css` | Studded portrait card, `hi!` badge, studded fact cards. |
| `src/pages/ContactPage.tsx` / `.css` | LEGO-head smiley and "Let's build something.", plus a CSS-drawn LEGO brick phone beside the copy. |
| `src/pages/CaseStudy.tsx` / `.css` | Case studies open in a studded sheet with a full-screen toggle. |
| `src/App.tsx` | Modal routes keep the previous page behind the case-study sheet. |
| `src/components/ScrollToTop.tsx` | Leaves the background page in place when the sheet opens or closes. |
| `public/case-study.css` | Shared sheet for every work-detail page: tokens, type scale, hero, sections, outcomes, closing, footer, plus the summary band, scope split and phone pairs. |
| `public/{raraspace,myra,ai-workflow,heliski,intellix,loksewa,nac,xuno}.html` | All case studies link `case-study.css`; each keeps only its own figures and copy. Full-width rail nav, reading-progress bar and hero grid layers were removed. |
| `public/passion-projects.html` | Gallery sheet re-skinned onto the same tokens; grid, Pana by D block and closing CTA are page-only CSS. |
| `public/favicon.svg` | LEGO brick in marigold with two studs and a deep-olive letter D on warm paper. |
| `public/project-cards/thumbs/*.jpg` | 900px preview derivatives for the home list. |
| `public/passion-peek/*.jpg` | Small polaroid derivatives for the home passion peek. |
| `public/about-portrait.jpg` | 900px square LEGO-style portrait for the home about card. |
