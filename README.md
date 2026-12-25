# Hangul Keyboard — Korean typing trainer

Hangul Keyboard teaches Hangul and Korean touch typing on a standard QWERTY keyboard. Its guided **Learn Hangul** course has 40 short lessons — one for every consonant and vowel — and trains you to type without looking, using physical key positions so an English or Korean system layout both work.

## Stack

- **React 19 + Vite 8**
- **React Router** for `/`, `/learn`, `/learn/:lessonId`, and `/practice`
- **hangul-js** for composing jamo into syllable blocks and live Hangul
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

## Learn Hangul

- **Course overview** at `/learn`: a guide to the method, touch-typing rules, a blind-mode callout, and a 40-lesson map grouped into five keyboard units.
- **40 lessons, 160 practice words**: every consonant and vowel has its own lesson with a large plain-font jamo, English sound description, memory tip, key and finger guide, plus four real Korean words containing the letter.
- **Keyboard-order curriculum**: Unit 1 Home row (9), Unit 2 Top row (10), Unit 3 Bottom row (7), Unit 4 Shift keys (7), Unit 5 Compound vowels (7).
- **Two drills per lesson**: a letter drill repeating the jamo six times, then a word drill typing the four real words. Every keystroke is derived from `hangul-js` decomposition and physical `event.code` positions.
- **Touch typing, not clicking**: the trainer reads real keyboard presses only. Finger-zone colours show which hand and finger owns each key; shifted jamo show the opposite-hand Shift rule.
- **Live feedback**: wrong keys never advance and add one mistake; per-character highlighting, a live Hangul composition echo, speed (KPM), accuracy, mistake count, focus states, and reset are built into each drill.
- **Blind mode**: a toggle above the drills hides key hints, dims and blurs the keyboard, and briefly reveals the hint after a mistake. The preference is saved in the browser.
- **Progress**: lesson completion (both drills done), best word-drill speed and accuracy are stored in `localStorage` under `jamo:learn-progress:v1`. The course map shows complete / in-progress / not-started states and lets you reset progress.

## Other pages

- **Home page** at `/`: a short introduction with a **Learn Hangul** button, a **Try the keyboard** anchor, and the try-it composer.
- **Try-it composer**: type Latin keys into the input and see the Hangul they assemble into (`gks` becomes 한, `dkssud` becomes 안녕). Direct Korean IME input is kept as typed. The visual Dubeolsik keyboard highlights physical keys, supports click/tap entry, a one-key Shift latch, Backspace and Space.
- **Practice placeholder** at `/practice`: outlines the planned standalone typing trainer with mixed timed runs and weak-key review.

## Project structure

```text
src/
  App.jsx                    routes, dynamic page titles, scroll handling, 404
  index.css                  design tokens, reset, rounded header/footer/buttons
  data/
    lessons.js               40-lesson curriculum, units, 160 words, lookups
  lib/
    keyMap.js                QWERTY → Dubeolsik mapping + direct Hangul input analysis
    keyboardLayout.js        keyboard rows, keycaps and Shift symbols
    typing.js                physical-key helpers, drills, composition, finger labels
  hooks/
    useLearnProgress.js      localStorage lesson progress
  components/
    Brand.jsx
    SiteHeader.jsx
    SiteFooter.jsx
    TryIt.jsx                live keystroke → Hangul demo
    VisualKeyboard.jsx       interactive Dubeolsik keyboard on the home page
    TrainerKeyboard.jsx      static finger-zone keyboard for lessons
    TypingTrainer.jsx        letter / word drill state machine and feedback
    KeySequence.jsx          keycap sequence guide
    LessonRail.jsx           desktop course outline and mobile outline
  pages/
    HomePage.jsx
    LearnHomePage.jsx        /learn overview and course map
    LearnLessonPage.jsx      /learn/:lessonId lesson and drills
    PathPage.jsx             /practice placeholder
  styles/
    home.css                 hero, try-it composer, visual keyboard
    learn.css                overview, lessons, trainers, trainer keyboard
    page.css                 placeholders and 404
```

## Roadmap

1. **Practice** (`/practice`): standalone mixed drills, custom text, timed runs and weak-key review.
2. **Phonics polish**: optional audio for the sound of each letter and word.
