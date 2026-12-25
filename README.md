# Hangul Keyboard — Hangul typing tool

Hangul Keyboard is a Hangul touch-typing tool on a standard QWERTY keyboard. It has a
live input composer that assembles typed Latin keys into Korean syllables, and a
per-letter trainer for all 40 consonants and vowels using physical key positions, so an
English or Korean system layout both work.

## Stack

- **React 19 + Vite 8**
- **React Router** for `/`, `/letters`, `/letters/:letterId`, `/letters/:letterId/words`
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
  description and key, then two drills — a letter drill repeating the jamo six times
  and a word drill with four real Korean words containing the letter. A dark side rail
  lists all letters for fast switching; on small screens it collapses into a strip.
- **Words** (`/letters/:letterId/words`): the same page focused on the word drill.

## Typing

- Every keystroke is derived from `hangul-js` decomposition and physical `event.code`
  positions — the trainer reads real keyboard presses, not clicks.
- Finger-zone colours show which hand and finger owns each key; shifted jamo show the
  opposite-hand Shift rule.
- Wrong keys never advance and add one mistake. Per-character highlighting, a live
  Hangul composition echo, speed (KPM), accuracy, mistake count and reset are built
  into each drill.
- Key hints can be turned off (blind mode). The preference is saved in the browser.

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
    typing.js                physical-key helpers, drills, composition, finger labels
  components/
    Brand.jsx
    SiteHeader.jsx
    SiteFooter.jsx
    TryIt.jsx                live keystroke → Hangul composer
    VisualKeyboard.jsx       interactive Dubeolsik keyboard
    TrainerKeyboard.jsx      static finger-zone keyboard for drills
    TypingTrainer.jsx        letter / word drill state machine and feedback
    LetterRail.jsx           dark side rail and mobile outline of all letters
  pages/
    InputPage.jsx            /
    LettersPage.jsx          /letters
    LetterPage.jsx           /letters/:letterId and /letters/:letterId/words
  styles/
    index.css                design tokens, reset, header, footer, buttons
    input.css                composer and visual keyboard
    letters.css              letters grid, rail, drills, trainer keyboard
    page.css                 404
```

## Roadmap

1. Timed mixed runs and weak-key review.
2. Optional audio for the sound of each letter and word.
