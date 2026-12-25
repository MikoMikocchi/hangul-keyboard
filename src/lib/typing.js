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
  if (!match) return null
  return rawKey(match[1].toLowerCase(), event.shiftKey)
}

/** The sequence of keystrokes needed to type any Hangul text or jamo. */
export function keysForText(text) {
  const units = Hangul.disassemble(text)
  return units.map((unit) => {
    if (unit === ' ') return SPACE_KEY
    const key = JAMO_TO_KEY[unit]
    if (!key) throw new Error(`No Dubeolsik key for "${unit}" in "${text}"`)
    return key
  })
}

function toDrillItem(ko, en, keys, id) {
  const chars = Array.from(ko)
  const charKeys = chars.map((char) => keysForText(char))
  const flattenedLength = charKeys.reduce((sum, group) => sum + group.length, 0)
  if (flattenedLength !== keys.length) {
    throw new Error(`Could not split "${ko}" into typeable characters`)
  }
  return { id, ko, en, keys, charKeys, jamoCount: keys.length }
}

/** One target letter, repeated enough times to build a finger rhythm. */
export function makeLetterDrill(letter, repeats = 6) {
  const keys = keysForText(letter.jamo)
  const charKeys = [keys]
  return Array.from({ length: repeats }, (_, index) => ({
    id: `${letter.id}-letter-${index}`,
    ko: letter.jamo,
    en: null,
    keys,
    charKeys,
    jamoCount: keys.length,
  }))
}

/** The letter's four words as typing items with precomputed keystrokes. */
export function makeWordDrill(letter) {
  return letter.words.map((word, index) =>
    toDrillItem(word.ko, word.en, keysForText(word.ko), `${letter.id}-word-${index}`),
  )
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

export function keyLabel(key) {
  if (!key || key.isSpace) return 'Space'
  return key.shift ? `Shift + ${key.base}` : key.base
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

/** Compact key hint for letter tiles, e.g. “A”, “Shift + Q”, “H → K”. */
export function formatKeySequence(keys) {
  return keys
    .map((key) => (key.isSpace ? 'Space' : key.shift ? `Shift + ${key.base}` : key.base))
    .join(' → ')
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
