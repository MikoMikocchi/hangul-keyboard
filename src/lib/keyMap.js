// Dubeolsik (2-set) Korean layout mapped onto a standard QWERTY keyboard.
// Lowercase letters are the base layer; shifted letters add tense consonants
// and the two compound vowels ㅒ / ㅖ.
//
// The composer also accepts Hangul typed directly from a system Korean IME
// (for example when the OS keyboard is switched to Korean). Those characters
// are kept as typed and only broken into jamo for the breakdown row.

import Hangul from 'hangul-js'

export const KEY_TO_JAMO = Object.freeze({
  q: 'ㅂ',
  w: 'ㅈ',
  e: 'ㄷ',
  r: 'ㄱ',
  t: 'ㅅ',
  y: 'ㅛ',
  u: 'ㅕ',
  i: 'ㅑ',
  o: 'ㅐ',
  p: 'ㅔ',
  a: 'ㅁ',
  s: 'ㄴ',
  d: 'ㅇ',
  f: 'ㄹ',
  g: 'ㅎ',
  h: 'ㅗ',
  j: 'ㅓ',
  k: 'ㅏ',
  l: 'ㅣ',
  z: 'ㅋ',
  x: 'ㅌ',
  c: 'ㅊ',
  v: 'ㅍ',
  b: 'ㅠ',
  n: 'ㅜ',
  m: 'ㅡ',
})

export const SHIFTED_TO_JAMO = Object.freeze({
  q: 'ㅃ',
  w: 'ㅉ',
  e: 'ㄸ',
  r: 'ㄲ',
  t: 'ㅆ',
  o: 'ㅒ',
  p: 'ㅖ',
})

/** True for precomposed Hangul syllables (한) and compatibility jamo (ㅎ). */
export function isHangulChar(char) {
  if (!char) return false
  const code = char.codePointAt(0)
  return (code >= 0xac00 && code <= 0xd7a3) || (code >= 0x3131 && code <= 0x318e)
}

/** Translate one typed Latin character into its Dubeolsik jamo. */
export function latinCharToJamo(char) {
  if (typeof char !== 'string' || char.length !== 1) return null
  const lower = char.toLowerCase()
  if (char !== lower && SHIFTED_TO_JAMO[lower]) return SHIFTED_TO_JAMO[lower]
  return KEY_TO_JAMO[lower] ?? null
}

/**
 * Turn the raw contents of the composer into Hangul.
 * - Latin letters are mapped through the Dubeolsik layout and assembled.
 * - Hangul syllables / jamo from a Korean IME are passed through untouched.
 * - Spaces, punctuation and other characters pass through to the result.
 */
export function analyzeTyping(text) {
  const tokens = []
  const breakdown = []
  let hasHangul = false

  for (const char of text) {
    if (isHangulChar(char)) {
      hasHangul = true
      tokens.push(char)
      for (const part of Hangul.disassemble(char)) breakdown.push(part)
      continue
    }

    const jamo = latinCharToJamo(char)
    if (jamo) {
      hasHangul = true
      tokens.push(jamo)
      breakdown.push(jamo)
      continue
    }

    tokens.push(char)
  }

  return {
    result: hasHangul ? Hangul.assemble(tokens) : '',
    breakdown,
  }
}
