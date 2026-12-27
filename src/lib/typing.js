// Typing helpers for the learn page. Everything is derived from physical
// QWERTY key positions, so the drills work with an English layout active and
// do not depend on the operating system's Korean input method.

import Hangul from 'hangul-js'
import { KEY_TO_JAMO, SHIFTED_TO_JAMO } from './keyMap.js'

const FINGER_BY_BASE = {
  '`': 'pinky', '1': 'pinky', q: 'pinky', a: 'pinky', z: 'pinky',
  '2': 'ring', w: 'ring', s: 'ring', x: 'ring',
  '3': 'middle', e: 'middle', d: 'middle', c: 'middle',
  '4': 'index', '5': 'index', r: 'index', t: 'index', f: 'index', g: 'index', v: 'index', b: 'index',
  '6': 'index', '7': 'index', y: 'index', u: 'index', h: 'index', j: 'index', n: 'index', m: 'index',
  '8': 'middle', i: 'middle', k: 'middle', ',': 'middle',
  '9': 'ring', o: 'ring', l: 'ring', '.': 'ring',
  '0': 'pinky', '-': 'pinky', '=': 'pinky', p: 'pinky', '[': 'pinky', ']': 'pinky',
  '\\': 'pinky', ';': 'pinky', "'": 'pinky', '/': 'pinky',
}

const RIGHT_BASES = new Set([
  '6', '7', '8', '9', '0', '-', '=', 'y', 'u', 'i', 'o', 'p', '[', ']', '\\',
  'h', 'j', 'k', 'l', ';', "'", 'n', 'm', ',', '.', '/',
])

export const FINGER_NAMES = ['pinky', 'ring', 'middle', 'index']

export function fingerForBase(base) {
  return FINGER_BY_BASE[String(base).toLowerCase()] ?? null
}

export function handForBase(base) {
  const normalized = String(base).toLowerCase()
  if (normalized === ' ') return 'either'
  return RIGHT_BASES.has(normalized) ? 'right' : 'left'
}

export function rawKey(lower, shiftKey = false) {
  const letter = lower.toLowerCase()
  const upper = letter.toUpperCase()
  const shiftedJamo = SHIFTED_TO_JAMO[letter]
  const useShiftedJamo = Boolean(shiftKey && shiftedJamo)

  return {
    code: `Key${upper}`,
    base: upper,
    lower: letter,
    shift: Boolean(shiftKey),
    jamo: useShiftedJamo ? shiftedJamo : KEY_TO_JAMO[letter],
    finger: FINGER_BY_BASE[letter],
    hand: handForBase(letter),
    isSpace: false,
  }
}

export const SPACE_KEY = Object.freeze({
  code: 'Space',
  base: 'Space',
  lower: ' ',
  shift: false,
  jamo: ' ',
  finger: 'thumb',
  hand: 'either',
  isSpace: true,
})

// Punctuation that appears in practice sentences. On a Korean layout these
// stay on the same QWERTY keys as their Latin positions.
const PUNCT_META = {
  ',': { code: 'Comma', base: ',', lower: ',', shift: false },
  '.': { code: 'Period', base: '.', lower: '.', shift: false },
  '?': { code: 'Slash', base: '?', lower: '/', shift: true },
}
const PUNCT_KEY = {}
for (const [char, meta] of Object.entries(PUNCT_META)) {
  PUNCT_KEY[char] = Object.freeze({
    code: meta.code,
    base: meta.base,
    lower: meta.lower,
    shift: meta.shift,
    jamo: char,
    finger: fingerForBase(meta.lower),
    hand: handForBase(meta.lower),
    isSpace: false,
    isPunct: true,
  })
}

const JAMO_TO_KEY = {}
for (const [latin, jamo] of Object.entries(KEY_TO_JAMO)) {
  JAMO_TO_KEY[jamo] = rawKey(latin, false)
}
for (const [latin, jamo] of Object.entries(SHIFTED_TO_JAMO)) {
  JAMO_TO_KEY[jamo] = rawKey(latin, true)
}

/** Translate a physical keydown event into a Dubeolsik keystroke. */
export function eventToKey(event) {
  if (event.code === 'Space') return SPACE_KEY
  const match = /^Key([A-Z])$/.exec(event.code)
  if (match) return rawKey(match[1].toLowerCase(), event.shiftKey)
  if (event.code === 'Comma' && !event.shiftKey) return PUNCT_KEY[',']
  if (event.code === 'Period' && !event.shiftKey) return PUNCT_KEY['.']
  if (event.code === 'Slash' && event.shiftKey) return PUNCT_KEY['?']
  return null
}

/** The sequence of keystrokes needed to type any Hangul text or jamo. */
export function keysForText(text) {
  const units = Hangul.disassemble(text)
  return units.map((unit) => {
    if (unit === ' ') return SPACE_KEY
    const key = JAMO_TO_KEY[unit] ?? PUNCT_KEY[unit]
    if (!key) throw new Error(`No Dubeolsik key for "${unit}" in "${text}"`)
    return key
  })
}

const INITIAL_JAMO = [
  'ㄱ', 'ㄲ', 'ㄴ', 'ㄷ', 'ㄸ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅃ', 'ㅅ',
  'ㅆ', 'ㅇ', 'ㅈ', 'ㅉ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ',
]
const MEDIAL_JAMO = [
  'ㅏ', 'ㅐ', 'ㅑ', 'ㅒ', 'ㅓ', 'ㅔ', 'ㅕ', 'ㅖ', 'ㅗ', 'ㅘ', 'ㅙ',
  'ㅚ', 'ㅛ', 'ㅜ', 'ㅝ', 'ㅞ', 'ㅟ', 'ㅠ', 'ㅡ', 'ㅢ', 'ㅣ',
]
const FINAL_JAMO = [
  '', 'ㄱ', 'ㄲ', 'ㄳ', 'ㄴ', 'ㄵ', 'ㄶ', 'ㄷ', 'ㄹ', 'ㄺ', 'ㄻ', 'ㄼ', 'ㄽ', 'ㄾ',
  'ㄿ', 'ㅀ', 'ㅁ', 'ㅂ', 'ㅄ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ',
]

// Where a letter sits inside one complete syllable (not a bare jamo).
function syllablePositions(syllable, letter) {
  if (syllable.length !== 1) return []
  const code = syllable.codePointAt(0)
  if (code < 0xac00 || code > 0xd7a3) return []
  const offset = code - 0xac00
  const initial = INITIAL_JAMO[Math.floor(offset / 588)]
  const medial = MEDIAL_JAMO[Math.floor((offset % 588) / 28)]
  const final = FINAL_JAMO[offset % 28]

  if (letter.kind === 'vowel') return medial === letter.jamo ? ['medial'] : []
  const positions = []
  if (initial === letter.jamo) positions.push('initial')
  if (final === letter.jamo) positions.push('final')
  return positions
}

function collectSyllables(letter) {
  const seen = new Set()
  const candidates = []
  const sources = [
    ...letter.words.map((word) => word.ko),
    ...letter.sentences.map((sentence) => sentence.ko),
  ]
  for (const source of sources) {
    for (const char of source) {
      if (seen.has(char)) continue
      const positions = syllablePositions(char, letter)
      if (positions.length === 0) continue
      seen.add(char)
      candidates.push({ ko: char, positions })
    }
  }
  return candidates
}

// Plain syllables that carry the letter, used when the example words and
// sentences do not show enough positions on their own.
function syntheticSyllables(letter) {
  const assembled = []
  const vowelTails = ['ㅏ', 'ㅗ', 'ㅜ', 'ㅡ', 'ㅣ']
  if (letter.kind === 'consonant') {
    vowelTails.forEach((vowel) => assembled.push(Hangul.assemble([letter.jamo, vowel])))
    vowelTails.slice(0, 4).forEach((vowel) => assembled.push(Hangul.assemble(['ㅇ', vowel, letter.jamo])))
    // A second final-vowel set keeps final-position practice varied.
    assembled.push(Hangul.assemble(['ㅇ', 'ㅜ', letter.jamo]))
  } else {
    assembled.push(Hangul.assemble(['ㅇ', letter.jamo]))
    ;['ㄴ', 'ㄱ', 'ㅁ'].forEach((final) =>
      assembled.push(Hangul.assemble(['ㅇ', letter.jamo, final])),
    )
  }

  const result = []
  const seen = new Set()
  for (const ko of assembled) {
    if (seen.has(ko)) continue
    const positions = syllablePositions(ko, letter)
    if (positions.length === 0) continue
    seen.add(ko)
    result.push({ ko, positions })
  }
  return result
}

function collectAllSyllables(letter) {
  const collected = collectSyllables(letter)
  const seen = new Set(collected.map((candidate) => candidate.ko))
  const merged = [...collected]
  for (const candidate of syntheticSyllables(letter)) {
    if (seen.has(candidate.ko)) continue
    seen.add(candidate.ko)
    merged.push(candidate)
  }
  return merged
}

// Round-robin across syllable positions so both start and end forms appear.
function pickSyllables(candidates, limit = 4) {
  const picked = []
  const used = new Set()
  const order = ['initial', 'medial', 'final']
  while (picked.length < limit) {
    let progressed = false
    for (const position of order) {
      if (picked.length >= limit) break
      const match = candidates.find(
        (candidate) => !used.has(candidate.ko) && candidate.positions.includes(position),
      )
      if (!match) continue
      used.add(match.ko)
      picked.push({ ko: match.ko, position })
      progressed = true
    }
    if (!progressed) break
  }
  return picked
}

const WORKOUT_TAGS = {
  letter: 'Letter',
  syllable: 'Syllable',
  word: 'Word',
  review: 'Recall',
}

function makeWorkoutItem({ id, kind, ko, blind = false }) {
  const keys = keysForText(ko)
  return {
    id,
    ko,
    keys,
    charKeys: Array.from(ko).map((char) => keysForText(char)),
    jamoCount: keys.length,
    tag: WORKOUT_TAGS[kind],
    kind,
    blind,
  }
}

/**
 * One continuous workout for a letter: the bare jamo, syllables in different
 * positions, short words and, between them, blind single-letter recall checks
 * of the same letter so it is not forgotten. Guided items show key hints;
 * blind items (mid-workout recalls and the final letter recall) hide them.
 */
export function makeLetterWorkout(letter, round = 0) {
  const items = []
  const add = (kind, ko, id, options = {}) =>
    items.push(makeWorkoutItem({ id, kind, ko, ...options }))

  const syllablePool = pickSyllables(collectAllSyllables(letter), 8)
  const syllables = syllablePool.length
    ? syllablePool.map((_, index) => syllablePool[(index + round) % syllablePool.length])
    : []

  const words = letter.words.filter((word) =>
    Array.from(word.ko).some((char) => syllablePositions(char, letter).length > 0),
  )
  const pickedWords = words.length
    ? words.map((_, index) => words[(index + round) % words.length])
    : []

  add('letter', letter.jamo, `${letter.id}-letter-0`)

  let syllableIndex = 0
  pickedWords.forEach((word, wordIndex) => {
    for (const syllable of syllables.slice(syllableIndex, syllableIndex + 2)) {
      add('syllable', syllable.ko, `${letter.id}-syllable-${syllableIndex}`)
      syllableIndex += 1
    }
    add('word', word.ko, `${letter.id}-word-${wordIndex}`)
    add('review', letter.jamo, `${letter.id}-review-${wordIndex}`, { blind: true })
  })

  for (const syllable of syllables.slice(syllableIndex)) {
    add('syllable', syllable.ko, `${letter.id}-syllable-${syllableIndex}`)
    syllableIndex += 1
  }

  add('letter', letter.jamo, `${letter.id}-letter-recall`, { blind: true })

  return items
}

/** Compose the first `count` expected keys into live Hangul. */
export function composeTyped(keys, count) {
  const jamo = keys
    .slice(0, count)
    .map((key) => (key.isSpace ? ' ' : key.jamo))
  return Hangul.assemble(jamo)
}

/** Shift is pressed with the pinky of the hand opposite to the letter key. */
export function shiftKeyFor(key) {
  if (!key?.shift) return null
  const side = key.hand === 'left' ? 'right' : 'left'
  return {
    code: side === 'right' ? 'ShiftRight' : 'ShiftLeft',
    side,
    finger: `${side} pinky`,
    label: `${side === 'right' ? 'Right' : 'Left'} Shift`,
  }
}

export function fingerLabel(key) {
  if (!key || key.isSpace) return 'either thumb'
  return `${key.hand} ${key.finger}`
}

function fingerPhrase(key) {
  return key.finger === 'pinky'
    ? `${key.hand} pinky`
    : `${key.hand} ${key.finger} finger`
}

export function describeKeyPress(key) {
  if (!key || key.isSpace) return 'Press Space with either thumb.'
  if (!key.shift) {
    return `Press ${key.base} with your ${fingerPhrase(key)}.`
  }
  const shift = shiftKeyFor(key)
  return `Hold ${shift.label.toLowerCase()} with your ${shift.finger}, then press ${key.base} with your ${fingerPhrase(key)}.`
}

/** Compact key hint for a key chip, e.g. “A”, “Shift + Q”, “?”,“Space”. */
export function keyLabel(key) {
  if (!key || key.isSpace) return 'Space'
  if (key.isPunct) return key.base
  return key.shift ? `Shift + ${key.base}` : key.base
}

/** Compact key hint for letter tiles, e.g. “A”, “Shift + Q”, “H → K”. */
export function formatKeySequence(keys) {
  return keys.map((key) => (key.isSpace ? 'Space' : keyLabel(key))).join(' → ')
}

export function isSameKey(expected, actual) {
  return Boolean(expected && actual && expected.code === actual.code && expected.shift === actual.shift)
}

/** Key boundary table for highlighting each character of a target. */
export function getCharRanges(item) {
  let cursor = 0
  return item.charKeys.map((group) => {
    const start = cursor
    cursor += group.length
    return { start, end: cursor }
  })
}
