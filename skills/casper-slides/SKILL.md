---
name: casper-slides
description: Build on-brand Slidev decks in Casper's personal style (matching cashil.dev: indigo on a warm canvas, one sunflower marker, Bricolage Grotesque headlines and Figtree text, rounded photos with a sunflower border), where every slide is one claim plus its evidence. Use when Casper asks for a presentation, deck, slides or a single slide, to restyle an existing Slidev deck in their brand, or to lint Dutch slide or script copy. For click-by-click animation, also load casper-slides-animated.
argument-hint: "[deck folder] [what the deck is about]"
---

# Casper slides

The brand root `$BRAND` is two folders up from this file (`tooling/projects/slidev-brand/` in the home repo). It holds:

- `DESIGN.md`: tokens and rules. **Read it in full before the first slide.**
- `theme/`: the Slidev theme (layouts, components, styles, `composables/motion.ts`).
- `showcase/`: one example of every layout and component. Copy patterns from `showcase/slides.md`.
- `vale/`: Dutch copy rules (`styles/CasperNL`).
- `scripts/`: `new-deck.sh`, `lint-copy.sh`, `slide-budget.mjs`, `shoot-states.mjs`, `verify-clicks.mjs`.

## Step 1: deck

- No deck yet: `$BRAND/scripts/new-deck.sh <deck-folder> "Title"`. It copies `template/`, points `theme:` at `$BRAND/theme` with a relative path, wires `npm run lint:copy` and installs dependencies.
- Existing deck: set `theme:` in the headmatter to the relative path of `$BRAND/theme`, and make sure `@slidev/cli` is installed.
- First time on a machine: `cd $BRAND/theme && npm install` (gsap and the self-hosted font) and `brew install vale`.

## Step 2: storyline before slides

Slides come last. Agree the storyline with Casper first, as a list of claims: one full sentence per slide, the sentence the audience should be able to repeat. Then mark which slides are dark (cover, dividers, statements, end) and which are on the light canvas (claim + evidence).

Plan about 2 minutes per content slide: a 20-minute talk has roughly 10 content slides plus statements and dividers.

## Step 3: write slides

For each slide:

1. Write the `# headline` first: a sentence, at most 10 words, at most 2 lines. A topic ("Feedback") is not a headline; a claim ("Feedback vragen maakte me sneller") is.
2. Choose the evidence for that sentence: a photo, one number, a ✗/✓ contrast, a quote, or a list of at most 4 items of at most 7 words. At most 30 words under the headline. If there is no evidence to show, use `layout: statement`.
3. Pick the layout that carries it (`cover`, `default`, `divider`, `statement`, `quote`, `image-right`, `image-left`, `stats`, `end`).
4. A second idea is a second slide.
5. Speaker notes go in an HTML comment at the end of the slide (`<!-- ... -->`). What you say lives there, not on the slide.

There is nothing else to add. The theme has no kicker, no cards, no chips, no footer and no three-column grid, on purpose. Do not rebuild them with inline HTML or classes.

- `<Marker>word</Marker>`: at most one per slide, on at most one slide in three. Most slides have none.
- `pageNumber: true` (per slide, or under `defaults:` in the headmatter) only when the audience will refer back to slide numbers.
- `name:` on `cover` and `end` renders the signature (sprout + name). Nowhere else.

Write in the language of the talk (usually Dutch). Short sentences, plain words, no dashes.

## Step 4: lint the copy

From the deck folder:

```bash
npm run lint:copy                                  # slides.md
$BRAND/scripts/lint-copy.sh slides.md ../script.md # any Markdown files
```

This runs two checks:

- **Vale** with `$BRAND/vale/.vale.ini` and the `CasperNL` style. On every Markdown file: chatbot words and stock phrases (`AIWoorden`, `AIZinnen`), "niet alleen X, maar ook Y" (`Contrast`), written-language connectors (`Signaalwoorden`), filler (`Opvulling`), hedging (`Voorbehoud`), English where Dutch exists (`Anglicismen`), sentences over 20 words (`LangeZin`), more than one dash per paragraph (`Gedachtestreepje`), reflex triads (`Drieslag`). Only on files named `slides.md`: headlines over 10 words (`KopLengte`), list items over 7 words (`LijstRegel`), any dash (`StreepjeOpSlide`). Per-slide frontmatter, code and speaker notes are skipped.
- **`slide-budget.mjs`**: words per slide against the `content:` limits in DESIGN.md (headline, body, list items, quote, markers per slide and per deck, leftover `kicker:`).

Errors must be fixed. Warnings and suggestions are judgement calls: fix them or be able to say why not. A word list does not prove anything on one hit; rewrite when several fire in the same passage.

## Step 5: look at every slide

With `npm run dev` running in the deck folder:

```bash
node $BRAND/scripts/shoot-states.mjs 1 2 3 4:0,1,2 --out shots
```

Open every PNG and run the checklist. Fix and reshoot until clean. A slide that cannot pass is split or cut, not squeezed.

## Checklist (every slide)

- [ ] The headline is a full sentence and states the point. Covering the body, the slide still makes its claim.
- [ ] A newcomer gets it. Someone who never saw this deck, reading only the slides in order, understands what the headline means and why it follows from the slide before. No insider shorthand, unexplained names or terms, or titles that only make sense with the speaker notes. Test it with a fresh "goldfish" agent that sees only the screenshots.
- [ ] One idea. No "and" joining two claims.
- [ ] At most 10 words in the headline, 30 under it, 4 list items, 7 words per item.
- [ ] Everything under the headline is evidence for it. Nothing repeats the headline in other words.
- [ ] No label above the headline, no section number, no box around text, no icon, no footer, no rule, no pill.
- [ ] At most 2 columns. One number, or two for a before/after.
- [ ] No text below 18px. Body text is 24px.
- [ ] At most one marker, and the deck has a marker on at most one slide in three.
- [ ] Left-aligned. At least a third of the slide empty. No orphan word in the headline.
- [ ] Dark only for cover, divider, statement, end, or a deliberate heavy moment.
- [ ] No em or en dash, no middle dots, no emoji as decoration.
- [ ] No slide points to a file the audience can't open ("see sources.md", "in the notes"). Say the thing, or offer to share it. Speaker notes may.
- [ ] `npm run lint:copy` passes without errors.
- [ ] You looked at the PNG.

## Gotchas

- New component files are only picked up after restarting the dev server.
- Never name a component after the layout that uses it (Vue resolves the name to the layout itself); that is why the quote component is `PullQuote`.
- Boolean layout props default to `false` when absent; use `withDefaults` for anything that should default to on.
- Vale lints the `title:` of the deck headmatter as prose. Per-slide frontmatter is ignored.
