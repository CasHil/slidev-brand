---
version: 0.4.0
name: Casper
description: >-
  Personal visual identity of Casper Hildebrand, matching cashil.dev. Indigo ink
  on a warm cream canvas, one sunflower accent, Bricolage Grotesque for claims
  and Figtree for explanation, and full-screen indigo for the slides that
  matter. Every slide is one claim plus its evidence. Tuned for 960x540 Slidev decks.
colors:
  indigo: "#1F1D52"
  indigo-deep: "#15133A"
  slate: "#5F5D84"
  haze: "#CFCBD0"
  canvas: "#FBF7EC"
  track: "#F3EDDD"
  border: "#E6DEC9"
  sunflower: "#F2B705"
  highlight: "#F7D77A"
typography:
  display:     { fontFamily: Bricolage Grotesque, fontSize: 74px, fontWeight: 800, lineHeight: 0.98, letterSpacing: -0.025em }
  headline:    { fontFamily: Bricolage Grotesque, fontSize: 42px, fontWeight: 800, lineHeight: 1.04, letterSpacing: -0.015em }
  heading:     { fontFamily: Bricolage Grotesque, fontSize: 26px, fontWeight: 700, lineHeight: 1.2 }
  body-lg:     { fontFamily: Figtree, fontSize: 28px, fontWeight: 400, lineHeight: 1.3 }
  body:        { fontFamily: Figtree, fontSize: 24px, fontWeight: 400, lineHeight: 1.38 }
  caption:     { fontFamily: Figtree, fontSize: 18px, fontWeight: 400, lineHeight: 1.3 }
  quote:       { fontFamily: Bricolage Grotesque, fontSize: 40px, fontWeight: 600, lineHeight: 1.1 }
  data-number: { fontFamily: Bricolage Grotesque, fontSize: 200px, fontWeight: 800, lineHeight: 0.86 }
  data-label:  { fontFamily: Bricolage Grotesque, fontSize: 26px, fontWeight: 700, lineHeight: 1.2 }
rounded:
  sm: 6px
  md: 14px
  photo: 40px
  pill: 999px
spacing:
  canvas-width: 960px
  canvas-height: 540px
  margin-x: 56px
  margin-top: 48px
  margin-bottom: 44px
  gap: 40px
  title-max-width: 820px
  text-max-width: 680px
content:
  ideas-per-slide: 1
  headline-max-words: 10
  headline-max-lines: 2
  body-max-words: 30
  list-max-items: 4
  list-item-max-words: 7
  quote-max-words: 20
  numbers-per-slide: 1
  markers-per-slide: 1
  marker-slides-one-in: 3
  min-font-size: 18px
  minutes-per-content-slide: 2
  builds-per-15-slides: 4
components:
  slide:           { backgroundColor: "{colors.canvas}", textColor: "{colors.indigo}", typography: "{typography.body}" }
  slide-dark:      { backgroundColor: "{colors.indigo}", textColor: "{colors.canvas}" }
  slide-statement: { backgroundColor: "{colors.indigo}", textColor: "{colors.canvas}", typography: "{typography.display}" }
  headline:        { typography: "{typography.headline}", width: "{spacing.title-max-width}" }
  marker:          { backgroundColor: "{colors.highlight}", textColor: "{colors.indigo}", textColorOnDark: "{colors.sunflower}", rounded: 0.14em }
  photo-frame:     { rounded: "{rounded.photo}", border: "5px solid {colors.sunflower}", placeholderColor: "{colors.track}" }
  stat-number:     { textColor: "{colors.indigo}", textColorOnDark: "{colors.sunflower}", typography: "{typography.data-number}" }
  stat-label:      { typography: "{typography.data-label}" }
  quote:           { typography: "{typography.quote}", markColor: "{colors.sunflower}", attributionColor: "{colors.slate}", attributionColorOnDark: "{colors.haze}", attributionTypography: "{typography.body}" }
  bullet:          { color: "{colors.sunflower}", shape: dot }
  rows:            { divider: "1.5px solid {colors.border}", labelColor: "{colors.slate}" }
  check:           { textColor: "{colors.indigo}", textColorOnDark: "{colors.sunflower}" }
  cross:           { textColor: "{colors.slate}", textColorOnDark: "{colors.haze}" }
  signature:       { textColor: "{colors.canvas}", typography: "{typography.caption}", fontFamily: Bricolage Grotesque, fontWeight: 800 }
  page-number:     { textColor: "{colors.slate}", textColorOnDark: "{colors.haze}", typography: "{typography.caption}", default: off }
---

# Casper DESIGN.md

How Casper's slides look, for people and for AI agents that build them. Since version 0.4 (December 2026) the slides match [cashil.dev](https://cashil.dev/), so a talk and the site read as one person. The tokens above are normative; the prose explains when and why. The CSS implementation lives in `theme/styles/tokens.css`; if the two disagree, fix the CSS. `scripts/slide-budget.mjs` reads the `content:` limits straight from this file.

## Overview

The look is the one on cashil.dev: calm, warm and direct, with one bright accent that points at what matters.

- **One claim per slide.** The headline is a full sentence that says what the audience should remember. Everything under it is evidence for that sentence: a picture, a number, a contrast, a short list.
- **Nothing sits on a slide without a job.** No label above the headline, no footer, no card around text, no icon next to a point. If removing an element loses no information, it goes.
- **Two surfaces.** Cream canvas for content. Full-screen indigo for the cover, dividers, statements and the end, so a dark slide always means "new part" or "this matters". No inset panel or rounded box around it: Casper wanted dark slides full screen (December 2026).
- **One accent.** Sunflower yellow. On the canvas it is a highlighter behind one word; on indigo the word itself turns sunflower. On most slides it is absent.
- **Two typefaces, two voices.** Bricolage Grotesque (800) for claims, Figtree (400) for explanation. No italics, no uppercase labels.
- **Pictures that explain.** Diagrams and small animated visuals in the same palette carry the evidence when a number or a photo can't. Photos sit in a rounded frame with a sunflower border.
- **Plain language.** Short sentences, active voice, "ik", "wij" and "jij" (or "I", "we" and "you").

## Slide rules

These come from presentation practice, and the limits live in the `content:` tokens. Sources are listed at the end. Why these rules work, how they change for teaching, work and conference talks, and the full review checklist (notes, builds, handouts, accessibility) are in the [slide decks playbook](../../../playbooks/slide-decks.md).

- **Slides come last.** Message, structure and script first. A slide that repeats the script word for word is a speaker note; move it to the notes.
- **One idea per slide** (`ideas-per-slide`). A second idea gets a second slide. Slides are free.
- **Assertion, then evidence.** The headline is a sentence of at most 10 words on at most 2 lines, left-aligned ("Ik hoef niet onvervangbaar te zijn"). A topic ("Over onvervangbaarheid") is not a headline. The body shows why the sentence is true, preferably with something to look at.
- **At most 30 words under the headline** (`body-max-words`). The audience reads or listens, never both.
- **Lists: at most 4 items of at most 7 words**, revealed one per click. That is tighter than the classic 6×6 and 7×7 ceilings. Three bullets with three sub-bullets is a document; cut it.
- **Nothing smaller than 18px**, and that size is for sources and attributions only. Body text is 24px. On this canvas 1px equals 1pt in PowerPoint, so this sits just under Kawasaki's 30-point rule; the word limits make up the difference.
- **One number per slide.** A second number only when the slide is the comparison between the two.
- **About 2 minutes per content slide.** A 20-minute talk has roughly 10 content slides (Kawasaki's 10/20/30), plus statements and dividers, which take seconds.
- **Dividers look different from content** (dark, title centred), so the audience sees a new part start.
- **Photos reinforce the point.** A photo whose link to the headline needs explaining is decoration.
- **Quiet motion.** Fade between slides. Builds only where order matters; see `casper-slides-animated`.

## What this brand does not do

These read as machine-made, or add nothing. They were removed from the brand; do not bring them back.

- **Kickers or eyebrows:** a small uppercase tracked label above a headline. There is no `kicker` prop. If a label seems needed, the headline is too vague.
- **Section numbering:** "Deel 2", "01 / 04", "Stap 3".
- **Footers on every slide:** logo, name, date, sprout or page number as standing decoration. Page numbers are off unless the audience needs to refer back to slides.
- **Cards, chips, pills and badges.** Group with whitespace. There is no `<Card>` and no `.chip`.
- **Three equal columns**, each with an icon, a bold title and a line of text.
- **Rows of stat tiles** that give several numbers equal weight.
- **Coloured accent bars** beside or above text blocks and decorative rules. The only hairlines are the ones between rows in `ul.rows`.
- **Italic serif flourishes** and mixed-family emphasis. Emphasis is bold, or the marker.
- **A second accent colour.** "Not this" is a ✗ in slate with muted text.
- **Gradients, glows, shadows, stock icons, emoji as decoration.** A diagram is not decoration: it shows the claim.
- **Dashes as style.** No em or en dash in slide copy. No middle dots between facts.
- **Centred everything.** Text is left-aligned on every layout.

## Colors

- **Indigo `#1F1D52`**: the ink. Text on canvas, the dark slides, numbers and ✓ on canvas.
- **Indigo deep `#15133A`**: reserved for text on a sunflower fill on a dark slide.
- **Slate `#5F5D84`**: secondary text on canvas: attributions, captions, the "not this" side of a contrast, labels in diagrams.
- **Haze `#CFCBD0`**: secondary text on a dark slide (the site's cream at 80%).
- **Canvas `#FBF7EC`**: the light surface, and the text colour on a dark slide.
- **Track `#F3EDDD`**: quiet fills: empty cells, bars that haven't filled, panels inside a diagram, photo placeholder.
- **Border `#E6DEC9`**: hairlines between rows and axis lines.
- **Sunflower `#F2B705`**: the accent. The marker word on a dark slide, the bullet dot, the photo border, the one highlighted thing in a diagram. Always with indigo text on top. Never body text on canvas.
- **Highlight `#F7D77A`**: the highlighter behind a marked word on canvas.

Allowed text/background pairs: canvas on indigo, haze on indigo, sunflower on indigo, indigo on canvas, slate on canvas, indigo on track, indigo on sunflower, indigo on highlight.

Old token names (`--c-forest`, `--c-moss`, `--c-sage`, `--c-cream`, `--c-ink`) still work and point at the new colours, so older decks follow along. Use the new names in new work.

## Typography

Sizes are px on the 960×540 canvas. Both families are variable fonts, self-hosted from `theme/fonts/` (SIL OFL, licences next to them) and declared in `theme/styles/fonts.css`, so decks work offline.

- **Display (74/800, Bricolage):** cover title, divider title, statement, end. Max 3 lines.
- **Headline (42/800, Bricolage):** the claim of a content slide. Max 2 lines, sentence case, no full stop.
- **Body-lg (28/400) / Body (24/400), Figtree:** the few words under a headline.
- **Caption (18/400, Figtree):** sources, attributions, signature date, page number, diagram labels. The floor.
- **Quote (40/600, Bricolage):** upright, with real quotation marks; the opening mark hangs in the margin in sunflower.
- **Data number (200/800) + data label (26/700), Bricolage:** one number, one line that says what it counts.

Emphasis inside text: **bold**. Headline emphasis: the marker, at most one word or short phrase.

## Layout

- **Canvas 960×540.** Safe margins 56px left/right, 48px top, 44px bottom.
- **Content slide:** headline top-left, evidence starts 30px below. Left-aligned.
- **Two columns at most** (`.cols-2`, 40px gap): text next to its evidence, or before next to after.
- **Whitespace:** at least a third of a slide stays empty. Empty space under a short slide is correct; do not fill it.

## Components

Implemented in `theme/components/` and `theme/styles/base.css`.

- **`<Marker>`**: one word that carries the slide. On canvas a highlighter (`highlight`) behind it, on a dark slide the word turns sunflower. At most one per slide, on at most one slide in three.
- **`<LeafImage src="" />`**: photo in the rounded frame with a sunflower border (the name stays for older decks; the frame is no longer a leaf).
- **`<Stat :value="250" label="leerlingen" />`**: one large number with a one-line label, left-aligned. `count` counts up on its click; `suffix="%"` for units.
- **`<PullQuote by="Naam, rol">`**: quote typography with a plain attribution. Used by the `quote` layout.
- **`<Stagger>`**: reveals list items one per click.
- **Lists:** `ul` gets a small sunflower dot. `ul.rows` gives the site's "short version" rows: hairlines between items, an optional first `<span>` as a muted left column.
- **`li.check` / `li.cross`**: ✓ and ✗ for a contrast or before/after. The ✗ line is muted.
- **Signature:** the name in Bricolage, bottom-left on the cover and end slides only. It says who is talking; it is not a footer.
- **`pageNumber: true`**: a plain number bottom-right, only when people will refer back to slides.
- **Inline code:** monospace on a tint of the text colour.
- **Story visuals:** a deck can add its own SVG components in `components/` built on `theme/composables/motion.ts` (see `casper-slides-animated`). Use only the palette above: indigo for what is there, sunflower for the one thing that matters, track for what is empty, slate for labels.

## Slidev layouts

| Layout | Use | Recipe |
| --- | --- | --- |
| `cover` | Title slide | Full-screen indigo. Display title (optional `<Marker>`), one subtitle line, `name` and `date` as signature. Optional `image` in the photo frame. |
| `default` | Claim + evidence | Canvas (`dark: true` for full-screen indigo). `# Headline sentence`, then the evidence. |
| `divider` | New part | Full-screen indigo. Display title vertically centred, optional one line. No numbering. |
| `statement` | One sentence that must land | Full-screen indigo (`light: true` for canvas). Display text, vertically centred. `build: words` or `build: lines`. |
| `quote` | Something someone said | Canvas. Quote of at most 20 words, `by: Naam, rol`. |
| `image-right` / `image-left` | A claim with a photo | Framed photo next to headline and at most 2 sentences. |
| `stats` | A number as evidence | Headline says what the number means; one `<Stat>` below, optionally next to a visual of the same number. Two in `.stats-row` only for a before/after. |
| `end` | Closing | Full-screen indigo. The one sentence to remember, optional line (contact, link), `name` as signature. |

## Do's and Don'ts

Do:
- Write the headline as the sentence you want repeated after the talk.
- Use full-screen indigo for parts and statements, the canvas for evidence.
- Split a slide the moment it carries a second idea.
- Leave slides without a marker; it works because it is rare.
- Put photos in the rounded frame.
- Draw the evidence when a list would only describe it.

Don't:
- Don't add a label, number or tag above a headline.
- Don't wrap text in a box to make a slide look fuller.
- Don't shrink type below 18px or exceed the word limits to make content fit.
- Don't put cream or white text on sunflower, or use sunflower as a slide background.
- Don't use more than one marker on a slide.

## Imagery

Real photos (people, places) in the rounded frame with the sunflower border, as on the site. Diagrams and animated visuals in the brand palette when the claim is a process, a comparison or a change over time. No pills, tags or captions on top of a photo.

## Voice

Calm, direct, a little self-deprecating. Dutch slide copy is checked with Vale (`vale/styles/CasperNL`): no chatbot words ("cruciaal", "naadloos", "in het huidige landschap"), no "niet alleen X, maar ook Y", no filler, no hedging, no English where a Dutch word exists, no dashes.

## Agent prompt guide

When asked for a slide in this brand:

1. Read this file and `theme/styles/tokens.css`. Never hard-code other colours or fonts (GSAP colour tweens need hex: use the values above).
2. Write the claim first: one sentence, at most 10 words. If you need "and", it is two slides.
3. Pick the evidence (photo, number, contrast, list of at most 4) and the layout that carries it. Default to `default`.
4. Check: one idea? At most 30 words under the headline? Nothing below 18px? No label, box, footer or icon that could be removed without losing information? At most one marker, and not on every slide? A third empty?
5. Run `scripts/lint-copy.sh slides.md` and fix every error.
6. Screenshot the slide and look at it before calling it done.
7. For a whole deck, also run the checklist in the [slide decks playbook](../../../playbooks/slide-decks.md#checklist-for-building-or-reviewing-a-slidev-deck).

## Sources

- TED, "10 tips on how to make slides that communicate your idea": https://blog.ted.com/10-tips-for-better-slide-decks/
- Michael Alley, assertion-evidence approach: https://www.assertion-evidence.com/
- Guy Kawasaki, the 10/20/30 rule, summarised at https://slidemodel.com/the-10-20-30-rule-of-presentations/
- The 7×7 and 6×6 rules: https://blog.hubspot.com/marketing/7x7-rule-powerpoint and https://slidemodel.com/6x6-rule-powerpoint/
- AI tells in slides: https://plusai.com/blog/how-to-make-ai-slides-that-dont-look-like-ai-slop
- AI tells in writing: https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing
