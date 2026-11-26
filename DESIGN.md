---
version: 0.2.0
name: Casper
description: >-
  Personal visual identity of Casper Hildebrand. "Van zaadje tot oogst": calm,
  warm and growing. Forest green and cream canvases, one sunflower-yellow marker,
  one grotesque typeface in two widths, and a leaf-shaped frame for photos.
  Every slide is one claim plus its evidence. Tuned for 960x540 Slidev decks.
colors:
  forest: "#1E3A2B"
  forest-deep: "#12261B"
  moss: "#3F6A4B"
  sage: "#B8CFB0"
  cream: "#F5EFE0"
  ink: "#1B1F1C"
  sunflower: "#F2B705"
typography:
  display:     { fontFamily: Bricolage Grotesque, fontSize: 76px, fontWeight: 800, fontStretch: 84%, lineHeight: 0.98, letterSpacing: -0.02em }
  headline:    { fontFamily: Bricolage Grotesque, fontSize: 42px, fontWeight: 700, fontStretch: 84%, lineHeight: 1.08, letterSpacing: -0.01em }
  heading:     { fontFamily: Bricolage Grotesque, fontSize: 26px, fontWeight: 700, lineHeight: 1.2 }
  body-lg:     { fontFamily: Bricolage Grotesque, fontSize: 28px, fontWeight: 400, lineHeight: 1.3 }
  body:        { fontFamily: Bricolage Grotesque, fontSize: 24px, fontWeight: 400, lineHeight: 1.35 }
  caption:     { fontFamily: Bricolage Grotesque, fontSize: 18px, fontWeight: 400, lineHeight: 1.3 }
  quote:       { fontFamily: Bricolage Grotesque, fontSize: 42px, fontWeight: 500, fontStretch: 84%, lineHeight: 1.12 }
  data-number: { fontFamily: Bricolage Grotesque, fontSize: 200px, fontWeight: 800, fontStretch: 84%, lineHeight: 0.86 }
  data-label:  { fontFamily: Bricolage Grotesque, fontSize: 26px, fontWeight: 500, lineHeight: 1.2 }
rounded:
  sm: 6px
  leaf: "0 46% 0 46%"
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
  slide:           { backgroundColor: "{colors.cream}", textColor: "{colors.ink}", typography: "{typography.body}" }
  slide-dark:      { backgroundColor: "{colors.forest}", textColor: "{colors.cream}" }
  slide-statement: { backgroundColor: "{colors.forest}", textColor: "{colors.cream}", typography: "{typography.display}" }
  headline:        { typography: "{typography.headline}", width: "{spacing.title-max-width}" }
  marker:          { backgroundColor: "{colors.sunflower}", textColor: "{colors.ink}", textColorOnDark: "{colors.forest-deep}", rounded: "{rounded.sm}", rotate: -1.5deg, padding: 0 0.14em }
  leaf-frame:      { rounded: "{rounded.leaf}", border: "none", placeholderColor: "{colors.sage}" }
  stat-number:     { textColor: "{colors.forest}", textColorOnDark: "{colors.sunflower}", typography: "{typography.data-number}" }
  stat-label:      { typography: "{typography.data-label}" }
  quote:           { typography: "{typography.quote}", attributionColor: "{colors.moss}", attributionColorOnDark: "{colors.sage}", attributionTypography: "{typography.body}" }
  bullet:          { textColor: "{colors.moss}", textColorOnDark: "{colors.sage}", shape: leaf }
  check:           { textColor: "{colors.forest}", textColorOnDark: "{colors.sunflower}" }
  cross:           { textColor: "{colors.moss}", textColorOnDark: "{colors.sage}" }
  signature:       { textColor: "{colors.cream}", iconColor: "{colors.sunflower}", typography: "{typography.caption}" }
  page-number:     { textColor: "{colors.moss}", textColorOnDark: "{colors.sage}", typography: "{typography.caption}", default: off }
---

# Casper DESIGN.md

How Casper's slides look, for people and for AI agents that build them. The tokens above are normative; the prose explains when and why. The CSS implementation lives in `theme/styles/tokens.css`; if the two disagree, fix the CSS. `scripts/slide-budget.mjs` reads the `content:` limits straight from this file.

## Overview

The story behind the brand is growth: a seed that becomes a harvest. Casper is a developer who likes to share knowledge and see others grow. The look is calm, warm and confident.

- **One claim per slide.** The headline is a full sentence that says what the audience should remember. Everything under it is evidence for that sentence: a photo, a number, a contrast, a short list.
- **Nothing sits on a slide without a job.** No label above the headline, no footer, no card around text, no icon next to a point. If removing an element loses no information, it goes.
- **Two canvases.** Cream for content. Forest green for the cover, dividers, statements and the end, so a dark slide always means "new part" or "this matters".
- **One marker.** Sunflower yellow is the only accent. It sits behind the one word that carries the slide, and on most slides it is absent.
- **One typeface, two voices.** Bricolage Grotesque, narrow and heavy for claims, normal width and regular for explanation. No serif, no italics, no uppercase labels.
- **A leaf for photos.** Photos sit in a frame with two round and two sharp corners. Bullets repeat the shape in small.
- **Plain Dutch.** Short sentences, active voice, "ik", "wij" and "jij".

## Slide rules

These come from presentation practice, and the limits live in the `content:` tokens. Sources are listed at the end.

- **Slides come last.** Message, structure and script first. A slide that repeats the script word for word is a speaker note; move it to the notes.
- **One idea per slide** (`ideas-per-slide`). A second idea gets a second slide. Slides are free.
- **Assertion, then evidence.** The headline is a sentence of at most 10 words on at most 2 lines, left-aligned ("Ik hoef niet onvervangbaar te zijn"). A topic ("Over onvervangbaarheid") is not a headline. The body shows why the sentence is true, preferably with something to look at.
- **At most 30 words under the headline** (`body-max-words`). The audience reads or listens, never both.
- **Lists: at most 4 items of at most 7 words**, revealed one per click. That is tighter than the classic 6×6 and 7×7 ceilings. Three bullets with three sub-bullets is a document; cut it.
- **Nothing smaller than 18px**, and that size is for sources and attributions only. Body text is 24px. On this canvas 1px equals 1pt in PowerPoint, so this sits just under Kawasaki's 30-point rule; the word limits make up the difference.
- **One number per slide.** A second number only when the slide is the comparison between the two.
- **About 2 minutes per content slide.** A 20-minute talk has roughly 10 content slides (Kawasaki's 10/20/30), plus statements and dividers, which take seconds.
- **Dividers look different from content** (dark, title low on the slide), so the audience sees a new part start.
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
- **Coloured accent bars** beside or above text blocks, decorative rules and hairlines.
- **Italic serif flourishes** and mixed-family emphasis. Emphasis is bold, or the marker.
- **A second accent colour.** The earlier clay red is gone; "not this" is a ✗ in moss with muted text.
- **Gradients, glows, shadows, stock icons, emoji as decoration.**
- **Dashes as style.** No em or en dash in slide copy. No middle dots between facts.
- **Centred everything.** Text is left-aligned on every layout.

## Colors

- **Forest `#1E3A2B`**: dark canvas; numbers and ✓ on cream. Cream text on forest passes AAA.
- **Forest deep `#12261B`**: text on the marker when the slide is dark.
- **Moss `#3F6A4B`**: bullets, attributions, the "not this" side of a contrast, page numbers on cream.
- **Sage `#B8CFB0`**: secondary text on forest (subtitles, attributions); photo placeholder.
- **Cream `#F5EFE0`**: light canvas, and main text colour on forest.
- **Ink `#1B1F1C`**: text on cream and on sunflower.
- **Sunflower `#F2B705`**: the marker, the number on a dark stat slide, the sprout in the signature. Always with ink or forest-deep text on top. Never a background, never body text.

Allowed text/background pairs: cream on forest, sage on forest, sunflower on forest, ink on cream, forest on cream, moss on cream, ink on sunflower.

## Typography

Sizes are px on the 960×540 canvas. The font is self-hosted (`@fontsource-variable/bricolage-grotesque`, all axes) so decks work offline.

- **Display (76/800, width 84%):** cover title, divider title, statement, end. Max 3 lines.
- **Headline (42/700, width 84%):** the claim of a content slide. Max 2 lines, sentence case, no full stop.
- **Body-lg (28) / Body (24):** the few words under a headline. Normal width.
- **Caption (18):** sources, attributions, signature, page number. The floor.
- **Quote (42/500, width 84%):** upright, with real quotation marks; the opening mark hangs in the margin.
- **Data number (200/800) + data label (26/500):** one number, one line that says what it counts.

Emphasis inside text: **bold**. Headline emphasis: the marker, at most one word or short phrase.

## Layout

- **Canvas 960×540.** Safe margins 56px left/right, 48px top, 44px bottom.
- **Content slide:** headline top-left, evidence starts 30px below. Left-aligned.
- **Two columns at most** (`.cols-2`, 40px gap): text next to its evidence, or before next to after.
- **Whitespace:** at least a third of a slide stays empty. Empty space under a short slide is correct; do not fill it.

## Components

Implemented in `theme/components/` and `theme/styles/base.css`.

- **`<Marker>`**: sunflower block behind one word, tilted −1.5°. `<Marker>oogst</Marker>`. At most one per slide, on at most one slide in three.
- **`<LeafImage src="" />`**: photo in the leaf frame. `flip` mirrors the leaf.
- **`<Stat :value="250" label="leerlingen" />`**: one large number with a one-line label, left-aligned. `count` counts up on its click.
- **`<PullQuote by="Naam, rol">`**: quote typography with a plain attribution. Used by the `quote` layout.
- **`<Stagger>`**: reveals list items one per click.
- **Lists:** `ul` gets leaf bullets automatically.
- **`li.check` / `li.cross`**: ✓ and ✗ for a contrast or before/after. The ✗ line is muted.
- **Signature:** sprout + name, bottom-left on the cover and end slides only. It says who is talking; it is not a footer.
- **`pageNumber: true`**: a plain number bottom-right. Set it under `defaults:` in the headmatter for a whole deck, only when people will refer back to slides.
- **Inline code:** monospace on a tint of the text colour.

## Slidev layouts

| Layout | Use | Recipe |
| --- | --- | --- |
| `cover` | Title slide | Forest. Display title (optional `<Marker>`), one subtitle line, `name` and `date` as signature. Optional `image` in a leaf frame. |
| `default` | Claim + evidence | Cream (`dark: true` for forest). `# Headline sentence`, then the evidence. |
| `divider` | New part | Forest. Display title low on the slide, optional one line. No numbering. |
| `statement` | One sentence that must land | Forest (`light: true` for cream). Display text, vertically centred. `build: words` or `build: lines`. |
| `quote` | Something someone said | Cream. Quote of at most 20 words, `by: Naam, rol`. |
| `image-right` / `image-left` | A claim with a photo | Leaf-framed photo next to headline and at most 2 sentences. |
| `stats` | A number as evidence | Headline says what the number means; one `<Stat>` below. Two in `.stats-row` only for a before/after. |
| `end` | Closing | Forest. The one sentence to remember, optional line (contact, link), `name` as signature. |

## Do's and Don'ts

Do:
- Write the headline as the sentence you want repeated after the talk.
- Use dark slides for parts and statements, cream for evidence.
- Split a slide the moment it carries a second idea.
- Leave slides without a marker; it works because it is rare.
- Put photos in the leaf frame.

Don't:
- Don't add a label, number or tag above a headline.
- Don't wrap text in a box to make a slide look fuller.
- Don't shrink type below 18px or exceed the word limits to make content fit.
- Don't put cream or white text on sunflower, or use sunflower as a background.
- Don't use more than one marker on a slide.

## Imagery

Real photos (people, plants, places) over illustrations. Warm, natural light. Always in the leaf frame. No pills, tags or captions on top of a photo.

## Voice

Calm, direct, a little self-deprecating. Dutch slide copy is checked with Vale (`vale/styles/CasperNL`): no chatbot words ("cruciaal", "naadloos", "in het huidige landschap"), no "niet alleen X, maar ook Y", no filler, no hedging, no English where a Dutch word exists, no dashes.

## Agent prompt guide

When asked for a slide in this brand:

1. Read this file and `theme/styles/tokens.css`. Never hard-code other colours or fonts.
2. Write the claim first: one sentence, at most 10 words. If you need "and", it is two slides.
3. Pick the evidence (photo, number, contrast, list of at most 4) and the layout that carries it. Default to `default`.
4. Check: one idea? At most 30 words under the headline? Nothing below 18px? No label, box, footer or icon that could be removed without losing information? At most one marker, and not on every slide? A third empty?
5. Run `scripts/lint-copy.sh slides.md` and fix every error.
6. Screenshot the slide and look at it before calling it done.

## Sources

- TED, "10 tips on how to make slides that communicate your idea": https://blog.ted.com/10-tips-for-better-slide-decks/
- Michael Alley, assertion-evidence approach: https://www.assertion-evidence.com/
- Guy Kawasaki, the 10/20/30 rule, summarised at https://slidemodel.com/the-10-20-30-rule-of-presentations/
- The 7×7 and 6×6 rules: https://blog.hubspot.com/marketing/7x7-rule-powerpoint and https://slidemodel.com/6x6-rule-powerpoint/
- AI tells in slides: https://plusai.com/blog/how-to-make-ai-slides-that-dont-look-like-ai-slop
- AI tells in writing: https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing
