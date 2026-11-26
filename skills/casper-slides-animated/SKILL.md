---
name: casper-slides-animated
description: Add click-synced GSAP animation to Casper-brand Slidev decks (staggered reveals, count-ups, word-by-word statements, line-by-line builds) that land on the same state whether you step forward, step back or jump straight to a slide. Extends casper-slides (read that first). Use when Casper asks to animate a deck or slide, add click-by-click builds, or verify animated slides.
argument-hint: "[deck folder] [slides to animate, or 'plan' to propose first]"
---

# Casper slides, animated

Extends `casper-slides`: load that skill and `DESIGN.md` first. Layouts, tokens and brand rules stay the same; this adds motion.

## Motion rules

- **Static first.** Design the slide without motion, then decide what moves. The last click must equal the static design.
- **Animate to explain, not to decorate.** Per ~15 slides, at most 3–4 slides carry a real build. The rest are static or use plain `v-click`.
- **Short and quiet.** 0.2–0.5 s, `power2.out`. One playful `pop` per slide at most.
- **Full strength at rest.** Only opacity, translate and scale move. No colour shifts, glows, blurs or rotation (except the marker's fixed tilt).
- **Motion needs a reason you can say in one sentence**: order (steps, question then answer), attention (the audience must not read ahead), or a number landing. "It looks nice" is not one.
- **A build never adds content.** The slide at its last click still obeys the limits in DESIGN.md: one idea, at most 30 words under the headline, at most 4 list items.
- **Reduced motion and PDF export jump to the final state** (handled by `useClickTimeline`).

## Step 1: motion plan

For each slide pick static, reveal (`v-click`) or build, and agree it with Casper before building.

| Message | Pattern | Use |
| --- | --- | --- |
| Steps, a list of points | One item per click | `<Stagger>` around the list or grid |
| The one number on a slide | Count up on its click | `<Stat :value="250" label="" count :at="1" />` |
| One sentence that must land | Word by word on arrival | `layout: statement` + `build: words` |
| Question, then answer | One block per click | `layout: statement` + `build: lines` + `clicks:` |
| Anything else | Plain reveal | `v-click` |

## Step 2: build

- **Set `clicks: N` in the slide frontmatter** to the highest click any component uses. The GSAP timeline is not a `v-click`, so Slidev cannot count it.
- `<Stagger :at="1" effect="up|left|pop|fade">` reveals each child one per click from click `at`. A single list or grid inside it is staggered item by item. Several staggers or stats on one slide take turns with `at`.
- `build: lines` on a statement: the first block is there on arrival, every next block costs one click.
- Custom component: use the composable.

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { countTo, enter, pop, useClickTimeline } from '<theme>/composables/motion'

const root = ref<HTMLElement | null>(null)
useClickTimeline(root, ({ tl, step, q }) => {
  step(t => enter(tl, q('.a'), t))           // click 1
  step(t => countTo(tl, q('.n')[0], 280, t)) // click 2
}, { from: 1 })
</script>
```

Helpers in `theme/composables/motion.ts`: `useClickTimeline`, `enter`, `pop`, `draw`, `countTo`, `splitWords`, `EASE`.

Determinism rules (the timeline is paused; each click maps to a fixed time, so the screen is a function of the click):

- `fromTo` tweens only, with the default `immediateRender`. With `immediateRender: false`, GSAP reverts an element to its pre-tween CSS when you seek back past the start, so it shows up before its click.
- No `onComplete`, randomness or `Date.now()`.
- No CSS transitions on animated properties (`[data-motion] *` disables them).
- Add class `m-hide` to elements that must not flash before the component mounts.

## Step 3: verify

With `npm run dev` running, from the deck folder:

```bash
node $BRAND/scripts/verify-clicks.mjs 4:3 7:2   # slide:totalClicks; steps forward and back, compares pixels with direct loads
node $BRAND/scripts/shoot-states.mjs 4:0,1,2,3 --out shots
node $BRAND/scripts/shoot-states.mjs 4:0,3 --out shots-reduced --reduced
```

`verify-clicks` must print `ok` for every slide. Then look at every PNG.

## Checklist (every animated slide)

- [ ] The slide passed the `casper-slides` checklist as a static slide first.
- [ ] The motion has a one-sentence reason (order, attention, or a number landing).
- [ ] At most 4 slides in 15 carry a build; at most one `pop` on the slide.
- [ ] `clicks:` equals the highest click any component uses.
- [ ] Click 0 shows the headline: the claim is on screen before the evidence builds.
- [ ] The last click equals the static design and stays within the word limits.
- [ ] Nothing is animated that the old brand used to decorate with: no label, footer, card or rule exists to animate.
- [ ] `verify-clicks` prints `ok`; every click state and the `--reduced` shots were looked at.
