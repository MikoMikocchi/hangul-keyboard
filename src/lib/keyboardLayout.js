import { KEY_TO_JAMO, SHIFTED_TO_JAMO } from './keyMap.js'

// Visual Dubeolsik keyboard layout. Each row adds up to 15 units.
// Letter keys carry the Latin key, its base jamo and (where one exists)
// the shifted jamo. Symbol keys carry the base and Shift symbols.

function letterKey(upper) {
  const lower = upper.toLowerCase()
  return {
    code: `Key${upper}`,
    base: lower,
    shift: upper,
    latin: upper,
    jamo: KEY_TO_JAMO[lower],
    shiftJamo: SHIFTED_TO_JAMO[lower] ?? null,
  }
}

function symbolKey(code, base, shift) {
  return { code, base, shift }
}

function letterRow(letters) {
  return [...letters].map(letterKey)
}

export const KEYBOARD_ROWS = [
  [
    symbolKey('Backquote', '`', '~'),
    symbolKey('Digit1', '1', '!'),
    symbolKey('Digit2', '2', '@'),
    symbolKey('Digit3', '3', '#'),
    symbolKey('Digit4', '4', '$'),
    symbolKey('Digit5', '5', '%'),
    symbolKey('Digit6', '6', '^'),
    symbolKey('Digit7', '7', '&'),
    symbolKey('Digit8', '8', '*'),
    symbolKey('Digit9', '9', '('),
    symbolKey('Digit0', '0', ')'),
    symbolKey('Minus', '-', '_'),
    symbolKey('Equal', '=', '+'),
    { code: 'Backspace', action: 'backspace', label: 'Backspace', width: 2 },
  ],
  [
    { spacer: 1 },
    ...letterRow('QWERTYUIOP'),
    symbolKey('BracketLeft', '[', '{'),
    symbolKey('BracketRight', ']', '}'),
    symbolKey('Backslash', '\\', '|'),
    { spacer: 1 },
  ],
  [
    { spacer: 1.5 },
    ...letterRow('ASDFGHJKL'),
    symbolKey('Semicolon', ';', ':'),
    symbolKey('Quote', "'", '"'),
    { spacer: 2.5 },
  ],
  [
    { code: 'ShiftLeft', action: 'shift', label: 'Shift', width: 2.25 },
    ...letterRow('ZXCVBNM'),
    symbolKey('Comma', ',', '<'),
    symbolKey('Period', '.', '>'),
    symbolKey('Slash', '/', '?'),
    { code: 'ShiftRight', action: 'shift', label: 'Shift', width: 2.75 },
  ],
  [
    { spacer: 3 },
    { code: 'Space', action: 'space', label: 'Space', width: 9 },
    { spacer: 3 },
  ],
]

export const KEYBOARD_CODES = new Set(
  KEYBOARD_ROWS.flat()
    .filter((key) => key.code)
    .map((key) => key.code),
)
