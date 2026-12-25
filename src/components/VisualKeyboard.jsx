import { useEffect, useRef, useState } from 'react'
import { KEYBOARD_CODES, KEYBOARD_ROWS } from '../lib/keyboardLayout.js'
import { fingerForBase } from '../lib/typing.js'

const SHIFT_CODES = ['ShiftLeft', 'ShiftRight']
const FLASH_MS = 140

function describeKey(key) {
  if (key.action === 'backspace') return 'Backspace'
  if (key.action === 'shift') return 'Shift'
  if (key.action === 'space') return 'Space'
  if (key.jamo) {
    return key.shiftJamo
      ? `${key.latin}: ${key.jamo}, Shift: ${key.shiftJamo}`
      : `${key.latin}: ${key.jamo}`
  }
  return `${key.base}, Shift: ${key.shift}`
}

export default function VisualKeyboard({ onCharacter, onBackspace, onRequestFocus }) {
  const [pressed, setPressed] = useState(() => new Set())
  const [latchedShift, setLatchedShift] = useState(false)
  const [flashCode, setFlashCode] = useState(null)
  const flashTimer = useRef(null)
  const pointerType = useRef('mouse')

  // Track physical key presses by event.code, so highlighting follows the
  // key position on any OS layout (including Korean IME).
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return
      if (!KEYBOARD_CODES.has(event.code)) return
      setPressed((prev) => {
        if (prev.has(event.code)) return prev
        const next = new Set(prev)
        next.add(event.code)
        return next
      })
    }

    const handleKeyUp = (event) => {
      setPressed((prev) => {
        if (!prev.has(event.code)) return prev
        const next = new Set(prev)
        next.delete(event.code)
        return next
      })
    }

    const clearPressed = () => {
      setPressed((prev) => (prev.size ? new Set() : prev))
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)
    window.addEventListener('blur', clearPressed)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
      window.removeEventListener('blur', clearPressed)
    }
  }, [])

  useEffect(() => () => window.clearTimeout(flashTimer.current), [])

  const shiftActive = latchedShift || SHIFT_CODES.some((code) => pressed.has(code))

  const handleKey = (key) => {
    setFlashCode(key.code)
    window.clearTimeout(flashTimer.current)
    flashTimer.current = window.setTimeout(() => setFlashCode(null), FLASH_MS)

    if (key.action === 'shift') {
      setLatchedShift((value) => !value)
      return
    }

    if (key.action === 'backspace') {
      onBackspace()
    } else if (key.action === 'space') {
      onCharacter(' ')
      setLatchedShift(false)
    } else {
      onCharacter(shiftActive ? key.shift : key.base)
      if (latchedShift) setLatchedShift(false)
    }

    // With a mouse, keep typing flowing into the input. Touch taps must not
    // open the system keyboard on top of the visual one.
    if (pointerType.current === 'mouse') onRequestFocus?.()
  }

  const handlePointerDown = (event) => {
    pointerType.current = event.pointerType || 'mouse'
    if (event.pointerType === 'mouse') event.preventDefault()
  }

  return (
    <div className={`kbd${shiftActive ? ' is-shift' : ''}`}>
      {KEYBOARD_ROWS.map((row, rowIndex) => (
        <div className="kbd-row" key={rowIndex}>
          {row.map((key, keyIndex) => {
            if (key.spacer) {
              return (
                <span
                  key={`spacer-${keyIndex}`}
                  className="kbd-spacer"
                  style={{ flexGrow: key.spacer }}
                  aria-hidden="true"
                />
              )
            }

            const shiftLabel = key.jamo ? key.shiftJamo : key.shift
            const isPressed = pressed.has(key.code) || flashCode === key.code
            const isLatched = key.action === 'shift' && latchedShift
            const classes = [
              'kbd-key',
              key.action ? `kbd-key--${key.action}` : '',
              key.jamo ? 'kbd-key--letter' : '',
              key.jamo ? `finger-${fingerForBase(key.base) ?? 'index'}` : '',
              shiftLabel ? 'has-shift' : '',
              isPressed ? 'is-pressed' : '',
              isLatched ? 'is-latched' : '',
            ]
              .filter(Boolean)
              .join(' ')

            return (
              <button
                key={key.code}
                type="button"
                tabIndex={-1}
                data-code={key.code}
                className={classes}
                style={{ flexGrow: key.width ?? 1 }}
                aria-label={describeKey(key)}
                aria-pressed={key.action === 'shift' ? latchedShift : undefined}
                onPointerDown={handlePointerDown}
                onClick={() => handleKey(key)}
              >
                {key.action ? (
                  <span className="kbd-util" aria-hidden="true">
                    {key.label}
                  </span>
                ) : (
                  <>
                    {key.latin && (
                      <span className="kbd-latin" aria-hidden="true">
                        {key.latin}
                      </span>
                    )}
                    {shiftLabel && (
                      <span
                        className={`kbd-shift${key.jamo ? ' kbd-shift--jamo' : ''}`}
                        lang={key.jamo ? 'ko' : undefined}
                        aria-hidden="true"
                      >
                        {shiftLabel}
                      </span>
                    )}
                    <span
                      className={`kbd-main${key.jamo ? '' : ' kbd-main--symbol'}`}
                      lang="ko"
                      aria-hidden="true"
                    >
                      {key.jamo ?? key.base}
                    </span>
                  </>
                )}
              </button>
            )
          })}
        </div>
      ))}
    </div>
  )
}
