# Jamo — Korean typing trainer

Jamo is a straightforward Korean typing trainer for standard QWERTY keyboards. The home page asks one question — learn Hangul first, or go straight to typing — with two buttons right at the top. The guided tutorial and full typing trainer are the next iterations; right now both routes hold a short outline of what is planned.

## Stack

- **React 19 + Vite 8**
- **React Router** for `/`, `/learn`, and `/practice`
- **hangul-js** for composing jamo into syllable blocks
- **lucide-react** for icons
- **Fontsource** self-hosted fonts: Inter Variable, Noto Sans KR Variable

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
npm run preview
npm run lint
```

## What is in this iteration

- **Home page** with a plain headline and two large starting buttons: **Learn Hangul** (`/learn`) and **Start typing** (`/practice`).
- **Try-it composer**: type Latin keys into the input and see the Hangul they assemble into. `gks` becomes 한, `dkssud` becomes 안녕. The full Dubeolsik layout is mapped, including Shift for tense consonants and compound vowels. Direct Korean input from a system IME is supported too: switch your OS keyboard to Korean and type 한글 as usual — the characters are kept as typed, including mid-composition jamo, and only broken into jamo for the breakdown row. Because it is a plain text input, Backspace, selection, paste and mobile keyboards work as usual, and a Clear button resets it.
- **Planned curriculum pages** at `/learn` and `/practice`, clearly marked as in development.
- **Simple responsive layout**, keyboard focus styles and reduced-motion support. All interface copy is in English.

## Project structure

```text
src/
  App.jsx                    routes, page titles, scroll handling, 404
  index.css                  design tokens, reset, header, footer, buttons
  components/
    Brand.jsx
    SiteHeader.jsx
    SiteFooter.jsx
    TryIt.jsx                live keystroke → Hangul demo
  lib/
    keyMap.js                QWERTY → Dubeolsik mapping + direct Hangul input analysis
  pages/
    HomePage.jsx
    PathPage.jsx             /learn and /practice outlines
  styles/
    home.css                 hero, starting buttons, try-it composer
    page.css                 inner pages and 404
```

## Roadmap

1. **Tutorial** (`/learn`): the 24 letters, vowels and consonants by keyboard key, syllable stacking, batchim, first words.
2. **Practice** (`/practice`): home-row-first drills, live per-key feedback, accuracy, WPM, timed runs.
3. **Shared progress**: lightweight local stats and lesson completion, with no account required.
