import { useMemo, useRef, useState } from 'react'
import { analyzeTyping } from '../lib/keyMap.js'
import VisualKeyboard from './VisualKeyboard.jsx'

const MAX_LENGTH = 48

export default function TryIt() {
  const [text, setText] = useState('')
  const inputRef = useRef(null)
  const { result, breakdown } = useMemo(() => analyzeTyping(text), [text])

  const handleCharacter = (char) => {
    setText((prev) => (prev + char).slice(0, MAX_LENGTH))
  }

  const handleBackspace = () => {
    setText((prev) => Array.from(prev).slice(0, -1).join(''))
  }

  const handleRequestFocus = () => {
    const input = inputRef.current
    if (!input) return
    input.focus({ preventScroll: true })
    const end = input.value.length
    input.setSelectionRange(end, end)
  }

  return (
    <div className="try-card">
      <div className="try-head">
        <h2 id="try-title">Try it right here</h2>
        <p>
          Type with whichever layout you have active. In English, <code>gks</code> becomes{' '}
          <span lang="ko">한</span> and <code>dkssud</code> becomes{' '}
          <span lang="ko">안녕</span>. With Korean switched on, type{' '}
          <span lang="ko">한글</span> directly — it stays as you type it.
        </p>
      </div>

      <div className="try-grid">
        <div>
          <label className="field-label" htmlFor="try-input">
            Keystrokes
          </label>
          <input
            ref={inputRef}
            id="try-input"
            className="try-input"
            type="text"
            value={text}
            onChange={(event) => setText(event.target.value.slice(0, MAX_LENGTH))}
            placeholder="gks or 한글"
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            maxLength={MAX_LENGTH}
          />
        </div>

        <div>
          <span className="field-label" id="try-output-label">
            Hangul
          </span>
          <div
            className="try-output"
            role="status"
            aria-live="polite"
            aria-atomic="true"
            aria-labelledby="try-output-label"
          >
            {result ? (
              <span className="try-result" lang="ko">
                {result}
              </span>
            ) : (
              <span className="try-result try-result--empty">Appears here</span>
            )}
          </div>
        </div>
      </div>

      <div className="try-foot">
        <div className="try-jamo">
          {breakdown.length > 0 ? (
            breakdown.map((token, index) => (
              <span className="jamo-item" key={`${index}-${token}`}>
                {index > 0 && (
                  <span className="jamo-plus" aria-hidden="true">
                    +
                  </span>
                )}
                <span className="jamo-chip" lang="ko">
                  {token}
                </span>
              </span>
            ))
          ) : (
            <span className="try-jamo-empty">
              Each letter is broken into jamo here — Latin keys use the Dubeolsik
              layout.
            </span>
          )}
        </div>
        <button
          type="button"
          className="btn btn--ghost btn--sm"
          onClick={() => setText('')}
          disabled={!text}
        >
          Clear
        </button>
      </div>

      <div className="kbd-block">
        <div className="kbd-head">
          <span className="field-label kbd-title" id="kbd-title">
            Keyboard
          </span>
          <span className="kbd-hint" id="kbd-hint">
            Keys light up as you type. Click or tap them to enter text; Shift shows the
            upper symbol. <span className="kbd-swipe">Swipe the keyboard sideways to see the remaining keys.</span>
          </span>
        </div>

        <div
          className="kbd-scroll"
          tabIndex={0}
          role="group"
          aria-labelledby="kbd-title"
          aria-describedby="kbd-hint"
        >
          <VisualKeyboard
            onCharacter={handleCharacter}
            onBackspace={handleBackspace}
            onRequestFocus={handleRequestFocus}
          />
        </div>
      </div>

      <p className="try-tip">
        Uppercase letters type the shifted keys: Q <span lang="ko">ㅃ</span> · W{' '}
        <span lang="ko">ㅉ</span> · E <span lang="ko">ㄸ</span> · R{' '}
        <span lang="ko">ㄲ</span> · T <span lang="ko">ㅆ</span> · O{' '}
        <span lang="ko">ㅒ</span> · P <span lang="ko">ㅖ</span>
      </p>
    </div>
  )
}
