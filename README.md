# Hangul Keyboard — Hangul typing tool

Hangul Keyboard is a Hangul touch-typing tool on a standard QWERTY keyboard. It has a
live input composer that assembles typed Latin keys into Korean syllables, and a
per-letter trainer for all 40 consonants and vowels using physical key positions, so an
English or Korean system layout both work.

## Stack

- **React 19 + Vite 8**
- **React Router** for `/`, `/letters`, `/letters/:letterId`, `/practice/:letterId`
- **hangul-js** for composing jamo into syllable blocks and live Hangul
- **lucide-react** for icons
- **Fontsource** self-hosted fonts: Inter Variable, Noto Sans KR Variable

## Run locally

```bash
npm install
npm run dev      # dev server
npm run build
npm run lint
```

## Pages

- **Keyboard** (`/`): input composer. Type Latin keys and watch the Hangul they
  assemble into (`gks` becomes 한, `dkssud` becomes 안녕). Direct Korean IME input is
  kept as typed. The visual Dubeolsik keyboard highlights physical keys, supports
  click/tap entry, a one-key Shift latch, Backspace and Space.
- **Letters** (`/letters`): all 40 letters as a flat grid grouped by keyboard row
  (home, top, bottom, Shift, compound vowels).
- **Letter page** (`/letters/:letterId`): the letter with its Korean name, sound
  description and key. A dark side rail lists all letters for fast switching; on small
  screens it collapses into a strip.
- **Practice** (`/practice/:letterId`): a standalone training page with no side rail.
  Korean targets are shown much larger, and one continuous workout mixes the bare
  jamo, up to eight syllables in different positions, all four short words (no
  translations) and a single-letter recall check of the same letter after each word,
  plus a final letter recall. Guided items highlight the next key and show key chips;
  recalls hide the keyboard and hints until the item is cleared (a mistake reveals the
  hint). The page tracks live KPM, accuracy, mistakes and progress, stores per-letter
  best scores and per-key stats in local storage, and finishes with a results summary.
  Old `/letters/:letterId/letter`, `/letters/:letterId/words` and `/learn` links
  redirect to the new routes.

## Typing

- Every keystroke is derived from `hangul-js` decomposition and physical `event.code`
  positions — the trainer reads real keyboard presses, not clicks.
- Finger-zone colours show which hand and finger owns each key; shifted jamo show the
  opposite-hand Shift rule.
- Wrong keys never advance and add one mistake. Per-character highlighting, a live
  Hangul composition echo, speed (KPM), accuracy, mistake count and reset are built
  into each drill.
- During guided practice the keyboard, next-key highlight and key chips stay visible.
  Blind items (mid-workout recalls and the final letter recall) blur the keyboard,
  replace key chips with anonymous progress dots, and reveal the hint on a mistake so
  the item can still be finished.
- Practice progress lives in local storage: per-letter records keep personal bests,
  while per-key counters track accuracy and latency.

## Design

- Grey canvas (`--bg #d5d8dd`), flat surfaces, hairline borders, 4–6 px radii, no
  gradients or shadows.
- Header, side rail and footer share one graphite (`--panel #1b1f26`).
- Colour is reserved for Hangul: each keyboard row has its own flat tone for jamo
  glyphs; finger zones colour the on-screen keyboards.

## Project structure

```text
src/
  App.jsx                    routes, dynamic page titles, scroll handling, 404
  data/
    letters.js               40 letters, keyboard-row groups, 160 words, lookups
  lib/
    keyMap.js                QWERTY → Dubeolsik mapping + direct Hangul input analysis
    keyboardLayout.js        keyboard rows, keycaps and Shift symbols
    progress.js              local progress: per-letter bests, per-key stats
    typing.js                physical-key helpers, workouts, composition, finger labels
  components/
    Brand.jsx
    SiteHeader.jsx
    SiteFooter.jsx
    TryIt.jsx                live keystroke → Hangul composer
    VisualKeyboard.jsx       interactive Dubeolsik keyboard
    TrainerKeyboard.jsx      static finger-zone keyboard for drills
    TypingTrainer.jsx        workout state machine, recall checks, animations
    LetterRail.jsx           dark side rail and mobile outline of all letters
  pages/
    InputPage.jsx            /
    LettersPage.jsx          /letters
    LetterPage.jsx           /letters/:letterId
    PracticePage.jsx         /practice/:letterId
  styles/
    index.css                design tokens, reset, header, footer, buttons
    input.css                composer and visual keyboard
    letters.css              letters grid, rail and letter overview
    practice.css             standalone practice page, trainer and keyboard animations
    page.css                 404
```

## Roadmap

1. Mixed runs across all 40 letters and a weak-key heatmap.
2. Optional audio for the sound of each letter and word.
