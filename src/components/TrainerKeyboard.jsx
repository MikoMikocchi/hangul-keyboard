import { KEYBOARD_ROWS } from '../lib/keyboardLayout.js'
import { fingerForBase, handForBase, shiftKeyFor } from '../lib/typing.js'

function keyMeta(key) {
  if (key.action === 'space') return { finger: 'thumb', hand: 'either' }
  if (key.action === 'backspace') return { finger: 'pinky', hand: 'right' }
  if (key.action === 'shift') {
    return { finger: 'pinky', hand: key.code === 'ShiftLeft' ? 'left' : 'right' }
  }
  return { finger: fingerForBase(key.base), hand: handForBase(key.base) }
}

export default function TrainerKeyboard({ nextKey = null, wrongKey = null, active = true, muted = false }) {
  const nextShift = active && nextKey ? shiftKeyFor(nextKey) : null
  const wrongShift = wrongKey ? shiftKeyFor(wrongKey) : null

  return (
    <div
      className={`tk${muted ? ' is-muted' : ''}`}
      aria-hidden="true"
      data-next-code={active && nextKey ? nextKey.code : undefined}
    >
      {KEYBOARD_ROWS.map((row, rowIndex) => (
        <div className="tk-row" key={rowIndex}>
          {row.map((key, keyIndex) => {
            if (key.spacer) {
              return (
                <span
                  key={`spacer-${keyIndex}`}
                  className="tk-spacer"
                  style={{ flexGrow: key.spacer }}
                />
              )
            }

            const meta = keyMeta(key)
            const isNextBase = Boolean(active && nextKey && nextKey.code === key.code)
            const isNextShift = Boolean(nextShift && nextShift.code === key.code)
            const isWrongBase = Boolean(wrongKey && wrongKey.code === key.code)
            const isWrongShift = Boolean(wrongShift && wrongShift.code === key.code)
            const shiftLabel = key.jamo ? key.shiftJamo : key.shift

            const classes = [
              'tk-key',
              key.action ? `tk-key--${key.action}` : '',
              key.jamo ? 'tk-key--letter' : '',
              meta.finger ? `finger-${meta.finger}` : '',
              meta.hand ? `hand-${meta.hand}` : '',
              isNextBase || isNextShift ? 'is-next' : '',
              isNextShift ? 'is-next-shift' : '',
              isWrongBase || isWrongShift ? 'is-wrong' : '',
              isWrongShift ? 'is-wrong-shift' : '',
            ]
              .filter(Boolean)
              .join(' ')

            return (
              <div
                key={key.code}
                className={classes}
                style={{ flexGrow: key.width ?? 1 }}
              >
                {key.action ? (
                  <span className="tk-util">{key.label}</span>
                ) : (
                  <>
                    {key.latin && <span className="tk-corner tk-corner--left">{key.latin}</span>}
                    {shiftLabel && (
                      <span
                        className={`tk-corner tk-corner--right${key.jamo ? ' tk-shift-jamo' : ''}`}
                        lang={key.jamo ? 'ko' : undefined}
                      >
                        {shiftLabel}
                      </span>
                    )}
                    <span className={`tk-main${key.jamo ? '' : ' tk-main--symbol'}`} lang="ko">
                      {key.jamo ?? key.base}
                    </span>
                  </>
                )}
              </div>
            )
          })}
        </div>
      ))}
    </div>
  )
}
