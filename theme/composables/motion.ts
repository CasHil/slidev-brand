/**
 * Click-synced GSAP timelines for Slidev.
 *
 * Every Slidev click maps to a fixed mark on a paused timeline, so what is on
 * screen is a pure function of the click number: stepping forward, stepping
 * back, jumping straight to a slide, the overview and PDF export all land on
 * the same state. Set `clicks: N` in the slide frontmatter to the number of
 * steps that need a click.
 */
import { nextTick, onBeforeUnmount, onMounted, watch, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'
import gsap from 'gsap'

type Tl = gsap.core.Timeline
type Targets = gsap.TweenTarget

export const EASE = {
  ui: 'power2.out',
  move: 'power2.inOut',
  pop: 'back.out(1.6)',
} as const

export interface StepApi {
  tl: Tl
  /** Add one step. Each step costs one click (except an intro step). */
  step: (fn: (t: number) => void) => void
  /** querySelectorAll scoped to the root element. */
  q: (selector: string) => HTMLElement[]
}

export interface ClickTimelineOptions {
  /** Slide click on which the first step plays. Default 1. Use 0 to play it on arrival. */
  from?: number
  /** Cap in seconds on how long one forward click may animate. Default 1.2. */
  maxTravel?: number
}

export function useClickTimeline(
  root: Ref<HTMLElement | null>,
  build: (api: StepApi) => void,
  options: ClickTimelineOptions = {},
) {
  const from = options.from ?? 1
  const maxTravel = options.maxTravel ?? 1.2
  const { $clicks, $nav, $page, $renderContext } = useSlideContext()

  const marks: number[] = [0]
  let ctx: gsap.Context | undefined
  let tl: Tl | undefined
  let travel: gsap.core.Tween | undefined
  let stop: (() => void) | undefined

  const reduced = typeof matchMedia === 'function'
    ? matchMedia('(prefers-reduced-motion: reduce)')
    : undefined

  const animates = () => ['slide', 'presenter'].includes($renderContext.value as string)
  const isActive = () => animates() && $nav.value.currentPage === $page.value

  function targetMark() {
    const k = Math.min(Math.max(0, ($clicks.value ?? 0) - from + 1), marks.length - 1)
    return marks[k]
  }

  function go(instant: boolean) {
    if (!tl) return
    const to = targetMark()
    travel?.kill()
    travel = undefined
    if (instant || reduced?.matches || !isActive()) {
      tl.pause().time(to, false)
      return
    }
    const distance = Math.abs(to - tl.time())
    if (!distance) return
    const duration = to > tl.time()
      ? Math.min(distance, maxTravel)
      : Math.min(distance, 0.35)
    travel = tl.tweenTo(to, { duration, ease: 'none' })
  }

  onMounted(async () => {
    await nextTick()
    if (!root.value) return
    root.value.setAttribute('data-motion', '')
    ctx = gsap.context(() => {
      tl = gsap.timeline({ paused: true, defaults: { ease: EASE.ui } })
      const q = gsap.utils.selector(root.value!) as (s: string) => HTMLElement[]
      const step = (fn: (t: number) => void) => {
        const t0 = tl!.duration()
        fn(t0)
        // Pad the step so it always has a length, even if it only sets values instantly.
        tl!.to({}, { duration: 0.001 }, Math.max(tl!.duration(), t0 + 0.001))
        marks.push(tl!.duration())
      }
      build({ tl: tl!, step, q })
    }, root.value)

    // Run the timeline to the end and back once, so elements animated by
    // several tweens all show their real starting state at time 0.
    tl!.progress(1, true).progress(0, true)

    const arrivedFresh = isActive() && ($clicks.value ?? 0) === 0
    if (arrivedFresh && from === 0) {
      tl!.time(0, false)
      go(false)
    } else {
      go(true)
    }

    stop = watch(
      () => [$clicks.value, isActive()] as const,
      ([clicks, active], [, wasActive]) => {
        if (active && !wasActive) {
          // Arriving: replay an intro from the start, otherwise land directly.
          if (clicks === 0 && from === 0) {
            tl!.time(0, false)
            go(false)
          } else {
            go(true)
          }
          return
        }
        go(false)
      },
    )
  })

  onBeforeUnmount(() => {
    stop?.()
    travel?.kill()
    ctx?.revert()
  })
}

/** Fade in from an offset (x, y) and scale. Elements always end in their natural position. */
export function enter(
  tl: Tl,
  targets: Targets,
  t: number,
  { x = 0, y = 14, scale = 1, duration = 0.45, stagger = 0, ...rest }: gsap.TweenVars = {},
) {
  tl.fromTo(
    targets,
    { autoAlpha: 0, x, y, scale },
    { autoAlpha: 1, x: 0, y: 0, scale: 1, duration, stagger, ...rest },
    t,
  )
}

/** A bouncier entrance that grows from small and settles past its mark. Use sparingly. */
export function pop(tl: Tl, targets: Targets, t: number, vars: gsap.TweenVars = {}) {
  enter(tl, targets, t, { y: 30, scale: 0.3, duration: 0.5, ease: EASE.pop, ...vars })
}

/** Grow a rule or bar from the left. */
export function draw(tl: Tl, targets: Targets, t: number, duration = 0.5) {
  tl.fromTo(
    targets,
    { scaleX: 0, transformOrigin: 'left center' },
    { scaleX: 1, duration, ease: EASE.move },
    t,
  )
}

/** Animate the number shown in an element. Driven by the timeline, so seeking back works too. */
export function countTo(
  tl: Tl,
  el: HTMLElement | null | undefined,
  to: number,
  t: number,
  { from = 0, duration = 0.9, format = (n: number) => String(Math.round(n)) }: {
    from?: number
    duration?: number
    format?: (n: number) => string
  } = {},
) {
  if (!el) return
  const proxy = { v: from }
  el.textContent = format(from)
  tl.fromTo(
    proxy,
    { v: from },
    {
      v: to,
      duration,
      ease: 'power2.out',
      onUpdate: () => { el.textContent = format(proxy.v) },
    },
    t,
  )
}

/** Split an element's text into one inline-block span per word. Nested elements are kept as one unit. */
export function splitWords(el: HTMLElement): HTMLElement[] {
  const out: HTMLElement[] = []
  for (const node of [...el.childNodes]) {
    if (node.nodeType === Node.TEXT_NODE) {
      const frag = document.createDocumentFragment()
      for (const part of (node.textContent ?? '').split(/(\s+)/)) {
        if (!part) continue
        if (/^\s+$/.test(part)) {
          // A span, not a bare text node: when the slide is still hidden, GSAP measures a word by
          // moving it out and back in before its next *element* sibling, which would carry a bare
          // space along and drop the space after a <Marker>.
          const space = document.createElement('span')
          space.textContent = part
          frag.append(space)
          continue
        }
        const word = document.createElement('span')
        word.textContent = part
        word.style.display = 'inline-block'
        // Punctuation right after an element (", dan" after a <Marker>) must not wrap onto
        // the next line on its own: keep the two together in one unit.
        const prev = frag.childNodes.length === 0 ? node.previousSibling : null
        if (prev instanceof HTMLElement && out[out.length - 1] === prev && /^[,.;:!?)]/.test(part)) {
          const pair = document.createElement('span')
          pair.style.display = 'inline-block'
          pair.style.whiteSpace = 'nowrap'
          prev.replaceWith(pair)
          pair.append(prev, word)
          out[out.length - 1] = pair
          continue
        }
        frag.append(word)
        out.push(word)
      }
      node.replaceWith(frag)
    }
    else if (node instanceof HTMLElement && node.tagName !== 'BR') {
      if (getComputedStyle(node).display === 'inline')
        node.style.display = 'inline-block'
      out.push(node)
    }
  }
  return out
}
