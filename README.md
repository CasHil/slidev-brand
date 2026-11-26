# casper-slides

Casper's personal Slidev brand, packaged as a Claude Code plugin.

- `DESIGN.md`: the design system (tokens + rules, including the per-slide word limits). Start here.
- `theme/`: Slidev theme. Use it from a deck with `theme: <relative path to this folder>/theme`.
- `showcase/`: every layout and component in one deck. `cd showcase && npm install && npm run dev`.
- `template/` + `scripts/new-deck.sh`: start a new deck.
- `vale/` + `scripts/lint-copy.sh`: Dutch copy lint for slides and scripts.
- `scripts/shoot-states.mjs`, `scripts/verify-clicks.mjs`: screenshot click states and prove animations are deterministic.
- `skills/casper-slides`, `skills/casper-slides-animated`: instructions for Claude.

## Install once

```bash
cd theme && npm install   # gsap and the self-hosted font
brew install vale         # copy lint
```

## New deck

```bash
scripts/new-deck.sh ../my-talk/deck "Mijn presentatie"
```

## Lint Dutch copy

```bash
cd my-deck && npm run lint:copy             # slides.md
scripts/lint-copy.sh deck/slides.md script.md
vale --config vale/.vale.ini notes.md       # Vale only
```

`lint-copy.sh` runs two things:

1. **Vale** with `vale/.vale.ini` and the style in `vale/styles/CasperNL/`. It skips Slidev per-slide frontmatter, code and HTML comments (speaker notes).
2. **`scripts/slide-budget.mjs`** for files named `slides.md`: words per slide against the `content:` limits in the DESIGN.md frontmatter.

| Rule | Level | Catches |
| --- | --- | --- |
| `AIWoorden` | warning | cruciaal, naadloos, baanbrekend, robuust, benutten, duik in, ... |
| `AIZinnen` | warning | in het huidige landschap, het is belangrijk om op te merken, kortom, tot slot, ... |
| `Contrast` | warning | niet alleen X, maar ook Y; het is niet X, het is Y; zowel ... als |
| `LangeZin` | warning | sentences over 20 words |
| `Gedachtestreepje` | warning | more than one dash per paragraph (scripts and notes) |
| `Signaalwoorden` | suggestion | bovendien, daarnaast, echter, tevens, ... |
| `Opvulling` | suggestion | eigenlijk, gewoon, in principe, zeg maar, ... |
| `Voorbehoud` | suggestion | misschien, wellicht, zou kunnen, ik denk dat, ... |
| `Anglicismen` | suggestion | learnings, mindset, meeting, sharen, ... with a Dutch alternative |
| `Drieslag` | suggestion | "X, Y en Z" triads |
| `KopLengte` | error, `slides.md` only | headline over 10 words |
| `LijstRegel` | error, `slides.md` only | list item over 7 words |
| `StreepjeOpSlide` | error, `slides.md` only | any em or en dash in slide copy |

Only errors fail the run. Word lists are a hint, not proof: one hit can be fine, several in one passage means rewrite. Add or remove words by editing the YAML files; established loanwords (feedback, team, deadline) are deliberately not flagged.
