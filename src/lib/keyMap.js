// Dubeolsik (2-set) Korean layout mapped onto a standard QWERTY keyboard.
// Lowercase letters are the base layer; shifted letters add tense consonants
// and the two compound vowels ㅒ / ㅖ.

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

/** Translate one typed Latin character into its Dubeolsik jamo. */
export function latinCharToJamo(char) {
  if (typeof char !== 'string' || char.length !== 1) return null
  const lower = char.toLowerCase()
  if (char !== lower && SHIFTED_TO_JAMO[lower]) return SHIFTED_TO_JAMO[lower]
  return KEY_TO_JAMO[lower] ?? null
}

/** Turn a Latin keystroke string into a flat list of jamo. */
export function toJamoList(text) {
  const jamo = []
  for (const char of text) {
    const token = latinCharToJamo(char)
    if (token) jamo.push(token)
  }
  return jamo
}
