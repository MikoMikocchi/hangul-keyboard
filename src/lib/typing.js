// Typing helpers for the practice page. Everything is derived from physical
// QWERTY key positions, so the drills work with an English layout active and
// do not depend on the operating system's Korean input method.

import Hangul from 'hangul-js'
import { LETTERS } from '../data/letters.js'
import { MIXED_SENTENCES, MIXED_WORDS } from '../data/mixed.js'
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
// sentences do not show enough positions on their own. Basic vowels come
// first; compound vowels follow so later rounds can mix in longer keystrokes.
const SYNTHETIC_VOWELS = [
  'ㅏ', 'ㅐ', 'ㅑ', 'ㅒ', 'ㅓ', 'ㅔ', 'ㅕ', 'ㅖ', 'ㅗ', 'ㅛ', 'ㅜ', 'ㅠ', 'ㅡ', 'ㅣ',
  'ㅘ', 'ㅙ', 'ㅚ', 'ㅝ', 'ㅞ', 'ㅟ', 'ㅢ',
]
const SYNTHETIC_INITIALS = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅇ', 'ㅈ', 'ㅎ']
const SYNTHETIC_FINALS = ['', 'ㄱ', 'ㄴ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅇ']

function syntheticSyllables(letter) {
  const assembled = []
  if (letter.kind === 'consonant') {
    SYNTHETIC_VOWELS.forEach((vowel) => {
      assembled.push(Hangul.assemble([letter.jamo, vowel]))
      assembled.push(Hangul.assemble(['ㅇ', vowel, letter.jamo]))
    })
  } else {
    SYNTHETIC_INITIALS.forEach((initial) => {
      SYNTHETIC_FINALS.forEach((final) => {
        assembled.push(
          Hangul.assemble(final ? [initial, letter.jamo, final] : [initial, letter.jamo]),
        )
      })
    })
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

// Extra real words pulled from the example sentences so every round can mix
// familiar practice words with longer chunks containing the same letter.
function sentenceWords(letter) {
  const seen = new Set(letter.words.map((word) => word.ko))
  const words = []
  for (const sentence of letter.sentences) {
    for (const raw of sentence.ko.split(/\s+/)) {
      const word = raw.replace(/[.,?!]+$/gu, '')
      if (!word || seen.has(word)) continue
      if (!Array.from(word).some((char) => syllablePositions(char, letter).length > 0)) continue
      seen.add(word)
      words.push(word)
    }
  }
  return words
}

const WORKOUT_TAGS = {
  letter: 'Letter',
  syllable: 'Syllable',
  word: 'Word',
  pair: 'Pair',
  sentence: 'Sentence',
  review: 'Recall',
}

const SYLLABLES_PER_WORKOUT = 12
const WORDS_PER_WORKOUT = 6
const SYLLABLE_BURSTS = [2, 3, 1, 2, 3, 1]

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
 * One continuous workout for a letter: the bare jamo, 12 syllables in
 * different positions (including compound vowels in later rounds), six words
 * from the practice list and example sentences, two-syllable transition pairs
 * and, after every word, a blind single-letter recall of the same letter.
 * Guided items show key hints; blind recalls hide them.
 */
export function makeLetterWorkout(letter, round = 0) {
  const items = []
  const add = (kind, ko, id, options = {}) =>
    items.push(makeWorkoutItem({ id, kind, ko, ...options }))

  const allSyllables = collectAllSyllables(letter)
  const orderedSyllables = pickSyllables(allSyllables, allSyllables.length)
  const syllableCount = Math.min(SYLLABLES_PER_WORKOUT, orderedSyllables.length)
  const syllables = syllableCount
    ? Array.from(
        { length: syllableCount },
        (_, index) => orderedSyllables[(index + round * 5) % orderedSyllables.length],
      )
    : []

  const wordPool = [
    ...letter.words
      .filter((word) =>
        Array.from(word.ko).some((char) => syllablePositions(char, letter).length > 0),
      )
      .map((word) => word.ko),
    ...sentenceWords(letter),
  ]
  const wordCount = Math.min(WORDS_PER_WORKOUT, wordPool.length)
  const pickedWords = wordCount
    ? Array.from({ length: wordCount }, (_, index) => wordPool[(index + round * 2) % wordPool.length])
    : []

  // Transition pairs reuse syllables already typed so the same letter is
  // drilled inside quick two-syllable chunks.
  const pairPool = syllables.slice(0, Math.min(6, syllables.length - (syllables.length % 2)))
  let pairCount = 0

  add('letter', letter.jamo, `${letter.id}-letter-0`)

  let syllableIndex = 0
  pickedWords.forEach((word, wordIndex) => {
    const burst = SYLLABLE_BURSTS[wordIndex % SYLLABLE_BURSTS.length]
    const burstEnd = Math.min(syllables.length, syllableIndex + burst)
    for (; syllableIndex < burstEnd; syllableIndex += 1) {
      add('syllable', syllables[syllableIndex].ko, `${letter.id}-syllable-${syllableIndex}`)
    }
    add('word', word, `${letter.id}-word-${wordIndex}`)
    add('review', letter.jamo, `${letter.id}-review-${wordIndex}`, { blind: true })

    if ((wordIndex === 1 || wordIndex === 3 || wordIndex === 5) && pairPool.length >= 2) {
      const first = pairPool.shift()
      const second = pairPool.shift()
      add('pair', first.ko + second.ko, `${letter.id}-pair-${pairCount}`)
      pairCount += 1
    }
  })

  for (; syllableIndex < syllables.length; syllableIndex += 1) {
    add('syllable', syllables[syllableIndex].ko, `${letter.id}-syllable-${syllableIndex}`)
  }

  add('letter', letter.jamo, `${letter.id}-letter-recall`, { blind: true })

  return items
}

// Deterministic shuffle so every general round is different but stable while
// the page is open, matching the letter workout's round-based rotation.
function seededRandom(seed) {
  let value = seed >>> 0
  return () => {
    value = (value + 0x6d2b79f5) | 0
    let t = Math.imul(value ^ (value >>> 15), 1 | value)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function shuffleWith(seed, list) {
  const random = seededRandom(seed)
  const copy = [...list]
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(random() * (index + 1))
    ;[copy[index], copy[swap]] = [copy[swap], copy[index]]
  }
  return copy
}

function takeFrom(seed, list, count) {
  return shuffleWith(seed, list).slice(0, count)
}

const SIMPLE_INITIALS = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅇ', 'ㅈ', 'ㅎ']
const SIMPLE_VOWELS = ['ㅏ', 'ㅓ', 'ㅗ', 'ㅜ', 'ㅡ', 'ㅣ']

let generalPoolsCache = null

function generalPools() {
  if (generalPoolsCache) return generalPoolsCache

  const syllableSet = new Set()
  const wordSet = new Set()
  const sentenceSet = new Set()

  for (const letter of LETTERS) {
    for (const candidate of collectAllSyllables(letter)) syllableSet.add(candidate.ko)
    for (const word of letter.words) wordSet.add(word.ko)
    for (const word of sentenceWords(letter)) wordSet.add(word)
    for (const sentence of letter.sentences) sentenceSet.add(sentence.ko)
  }
  for (const word of MIXED_WORDS) wordSet.add(word)
  for (const sentence of MIXED_SENTENCES) sentenceSet.add(sentence)

  const simpleSyllables = []
  for (const initial of SIMPLE_INITIALS) {
    for (const vowel of SIMPLE_VOWELS) {
      simpleSyllables.push(Hangul.assemble([initial, vowel]))
    }
  }

  generalPoolsCache = {
    letters: LETTERS.map((letter) => letter.jamo),
    syllables: [...syllableSet],
    simpleSyllables,
    words: [...wordSet],
    sentences: [...sentenceSet],
  }
  return generalPoolsCache
}

/**
 * General practice: every kind of drill in one mixed workout — letters,
 * syllables, words, syllable pairs, full example sentences and blind recall
 * checks drawn from across all 40 letters plus the extra mixed material.
 * Each round reshuffles the pools so repeat runs stay varied.
 */
export function makeGeneralWorkout(round = 0) {
  const pools = generalPools()
  const baseSeed = 0x51ed270b + round * 0x9e3779b1
  const guided = []
  const blind = []

  const addGuided = (kind, ko) => {
    guided.push(
      makeWorkoutItem({
        id: `general-${round}-${kind}-${guided.length}`,
        kind,
        ko,
      }),
    )
  }
  const addBlind = (ko) => {
    blind.push(
      makeWorkoutItem({
        id: `general-${round}-review-${blind.length}`,
        kind: 'review',
        ko,
        blind: true,
      }),
    )
  }

  takeFrom(baseSeed + 1, pools.letters, 8).forEach((jamo) => addGuided('letter', jamo))
  takeFrom(baseSeed + 2, pools.syllables, 12).forEach((syllable) =>
    addGuided('syllable', syllable),
  )
  takeFrom(baseSeed + 3, pools.words, 10).forEach((word) => addGuided('word', word))

  const pairSyllables = takeFrom(baseSeed + 4, pools.syllables, 8)
  for (let index = 0; index < pairSyllables.length; index += 2) {
    addGuided('pair', pairSyllables[index] + pairSyllables[index + 1])
  }

  takeFrom(baseSeed + 5, pools.sentences, 5).forEach((sentence) =>
    addGuided('sentence', sentence),
  )

  takeFrom(baseSeed + 6, pools.letters, 4).forEach((jamo) => addBlind(jamo))
  takeFrom(baseSeed + 7, pools.simpleSyllables, 2).forEach((syllable) =>
    addBlind(syllable),
  )

  const orderedGuided = shuffleWith(baseSeed + 8, guided)
  // Open on a short item so the mixed workout eases in before sentences.
  const easyIndex = orderedGuided.findIndex(
    (item) => item.kind === 'letter' || (item.kind === 'syllable' && item.jamoCount <= 2),
  )
  if (easyIndex > 0) {
    ;[orderedGuided[0], orderedGuided[easyIndex]] = [orderedGuided[easyIndex], orderedGuided[0]]
  }

  const orderedBlind = shuffleWith(baseSeed + 9, blind)
  const items = []
  let blindIndex = 0
  orderedGuided.forEach((item, index) => {
    items.push(item)
    const placed = index + 1
    if (placed % 6 === 0 && blindIndex < orderedBlind.length - 1) {
      items.push(orderedBlind[blindIndex])
      blindIndex += 1
    }
  })
  while (blindIndex < orderedBlind.length) {
    items.push(orderedBlind[blindIndex])
    blindIndex += 1
  }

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
