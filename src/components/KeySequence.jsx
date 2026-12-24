import { Fragment } from 'react'
import { fingerForBase, shiftKeyFor } from '../lib/typing.js'

function keyAria(key) {
  if (key.isSpace) return 'Space'
  const base = `${key.shift ? 'Shift plus ' : ''}${key.base}, types ${key.jamo}, ${key.hand} ${key.finger}`
  return base
}

export default function KeySequence({ keys, tone = 'plain', showFingers = true }) {
  return (
    <span className={`key-seq key-seq--${tone}`}>
      {keys.map((key, index) => {
        const shift = shiftKeyFor(key)
        return (
          <Fragment key={`${key.code}-${key.shift}-${index}`}>
            {index > 0 && (
              <span className="key-seq-then" aria-hidden="true">
                then
              </span>
            )}
            {shift && (
              <>
                <kbd className="keycap keycap--shift finger-pinky" aria-label={`${shift.label}, ${shift.finger}`}>
                  <span className="keycap-main">Shift</span>
                  {showFingers && <span className="keycap-sub">{shift.finger}</span>}
                </kbd>
                <span className="key-seq-plus" aria-hidden="true">
                  +
                </span>
              </>
            )}
            <kbd
              className={`keycap finger-${key.finger ?? fingerForBase(key.base) ?? 'index'} hand-${
                key.hand ?? 'either'
              }`}
              aria-label={keyAria(key)}
            >
              <span className="keycap-main">{key.base}</span>
              {showFingers && (
                <span className="keycap-sub" lang="ko">
                  {key.isSpace ? 'space' : key.jamo}
                </span>
              )}
            </kbd>
          </Fragment>
        )
      })}
    </span>
  )
}
