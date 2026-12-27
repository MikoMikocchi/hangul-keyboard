import { useEffect, useReducer, useRef, useState } from 'react'
import { Check, RotateCcw } from 'lucide-react'
import {
  composeTyped,
  describeKeyPress,
  eventToKey,
  getCharRanges,
  isSameKey,
  keyLabel,
} from '../lib/typing.js'
import TrainerKeyboard from './TrainerKeyboard.jsx'

// Auto-focus the typing pad for keyboard users so typing can start right away.
const AUTO_FOCUS_VISIBLE_MIN = 0.55
const AUTO_FOCUS_ACTIVE_MIN = 0.25

const CONFETTI_COLORS = [
  'var(--tone-home)',
  'var(--tone-top)',
  'var(--tone-bottom)',
  'var(--tone-shift)',
  'var(--tone-compound)',
]
const CONFETTI = Array.from({ length: 18 }, (_, index) => ({
  x: (index % 2 === 0 ? -1 : 1) * (24 + ((index * 53) % 180)),
  rotate: ((index * 97) % 420) - 120,
  delay: (index % 6) * 45,
  color: CONFETTI_COLORS[index % CONFETTI_COLORS.length],
  round: index % 4 === 0,
  tall: index % 3 === 0,
}))

function canAutoFocusStage() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false
  return window.matchMedia('(any-pointer: fine)').matches
}

function visibleRatio(element) {
  if (!element) return 0
  const rect = element.getBoundingClientRect()
  const viewportWidth = window.innerWidth || document.documentElement.clientWidth
  const viewportHeight = window.innerHeight || document.documentElement.clientHeight
  if (rect.width <= 0 || rect.height <= 0) return 0
  const overlapWidth = Math.max(0, Math.min(rect.right, viewportWidth) - Math.max(rect.left, 0))
  const overlapHeight = Math.max(0, Math.min(rect.bottom, viewportHeight) - Math.max(rect.top, 0))
  return (overlapWidth * overlapHeight) / (rect.width * rect.height)
}

function shouldAutoFocusStage(stage) {
  const active = document.activeElement
  if (!active || active === document.body || active === document.documentElement) return true
  if (active === stage) return false
  if (active.classList.contains('trainer-stage')) {
    const activeTrainer = active.closest('.trainer')
    if (activeTrainer?.classList.contains('is-complete')) return true
    return visibleRatio(active) < AUTO_FOCUS_ACTIVE_MIN
  }
  return false
}

function targetSizeClass(text) {
  const length = Array.from(text).length
  if (length === 1) return 'is-xl'
  if (length === 2) return 'is-lg'
  if (length <= 4) return 'is-md'
  if (length <= 8) return 'is-sm'
  return 'is-xs'
}

function createInitialState() {
  return {
    index: 0,
    progress: 0,
    attempts: 0,
    correctKeys: 0,
    errors: 0,
    hasStarted: false,
    elapsedMs: 0,
    segmentStartedAt: null,
    finished: false,
    wrongKey: null,
    revealed: false,
    feedback: { type: 'idle', text: '' },
    announcement: '',
  }
}

function formatStats(state) {
  const elapsedMs = Math.max(state.elapsedMs, 1)
  return {
    correctKeys: state.correctKeys,
    attempts: state.attempts,
    errors: state.errors,
    elapsedMs,
    accuracy: state.attempts > 0 ? (state.correctKeys / state.attempts) * 100 : 100,
    kpm: state.correctKeys / (elapsedMs / 60000),
  }
}

function advanceItem(state, items, now) {
  const nextIndex = state.index + 1
  if (nextIndex >= items.length) {
    const elapsedMs = Math.max(state.elapsedMs + (now - state.segmentStartedAt), 1)
    const accuracy =
      state.attempts > 0 ? Math.round((state.correctKeys / state.attempts) * 100) : 100
    const kpm = Math.round(state.correctKeys / (elapsedMs / 60000))
    return {
      ...state,
      index: nextIndex,
      progress: 0,
      revealed: false,
      elapsedMs,
      segmentStartedAt: null,
      finished: true,
      wrongKey: null,
      feedback: { type: 'done', text: '' },
      announcement: `Practice complete. ${accuracy} percent accuracy, ${kpm} keys per minute.`,
    }
  }

  const nextItem = items[nextIndex]
  const message = nextItem.blind ? `Recall: ${nextItem.ko}.` : `Next: ${nextItem.ko}.`
  return {
    ...state,
    index: nextIndex,
    progress: 0,
    revealed: false,
    wrongKey: null,
    feedback: { type: 'idle', text: '' },
    announcement: message,
  }
}

function trainerReducer(state, action) {
  switch (action.type) {
    case 'key': {
      if (state.finished) return state
      const { key, items, now } = action
      const item = items[state.index]
      if (!item) return state

      const expected = item.keys[state.progress]
      if (!expected) return state

      const base =
        state.segmentStartedAt == null
          ? { ...state, hasStarted: true, segmentStartedAt: now }
          : state
      const attempts = base.attempts + 1

      if (!isSameKey(expected, key)) {
        const message = `Not quite. ${describeKeyPress(expected)}`
        return {
          ...base,
          attempts,
          errors: base.errors + 1,
          wrongKey: { ...key },
          // A miss on a hidden-hint item reveals the hints until it is cleared.
          revealed: base.revealed || Boolean(item.blind),
          feedback: { type: 'wrong', text: message },
          announcement: message,
        }
      }

      const next = {
        ...base,
        attempts,
        correctKeys: base.correctKeys + 1,
        progress: base.progress + 1,
        wrongKey: null,
        feedback: { type: 'idle', text: '' },
      }

      if (next.progress >= item.keys.length) {
        return advanceItem({ ...next, progress: item.keys.length, revealed: false }, items, now)
      }

      return next
    }
    case 'pause': {
      if (state.finished || state.segmentStartedAt == null) return state
      return {
        ...state,
        elapsedMs: state.elapsedMs + Math.max(0, action.now - state.segmentStartedAt),
        segmentStartedAt: null,
      }
    }
    case 'clearWrong':
      return state.wrongKey ? { ...state, wrongKey: null } : state
    case 'restart':
      return createInitialState()
    default:
      return state
  }
}

export default function TypingTrainer({
  kind = 'letter',
  title,
  items,
  autoFocus = false,
  doneActions = null,
  onComplete = null,
  onRestart = null,
}) {
  const [state, dispatch] = useReducer(trainerReducer, undefined, createInitialState)
  const [now, setNow] = useState(() => performance.now())
  const [focused, setFocused] = useState(false)

  const stageRef = useRef(null)
  const keyLogRef = useRef([])
  const lastKeyAtRef = useRef(null)
  const completedRef = useRef(false)

  const finished = state.finished
  const safeIndex = Math.min(state.index, items.length - 1)
  const item = items[safeIndex]
  const blindNow = Boolean(item?.blind && !state.revealed) && !finished
  const expectedKey = finished ? null : item?.keys[state.progress]
  const charRanges = item ? getCharRanges(item) : []
  // Words and syllables echo each partial keystroke as Hangul is assembled.
  const typedEcho =
    !finished && item && state.progress > 0 ? composeTyped(item.keys, state.progress) : ''

  const itemFraction = finished || !item ? 1 : state.progress / Math.max(1, item.keys.length)
  const overallPct = finished
    ? 100
    : Math.min(100, ((state.index + itemFraction) / Math.max(1, items.length)) * 100)

  const segmentRunning = !finished && state.segmentStartedAt != null
  const elapsedMs = finished
    ? state.elapsedMs
    : state.elapsedMs +
      (state.segmentStartedAt != null ? Math.max(0, now - state.segmentStartedAt) : 0)
  const liveKpm = elapsedMs > 0 ? state.correctKeys / (elapsedMs / 60000) : 0
  const showSpeed = finished || elapsedMs >= 1200
  const speedValue = showSpeed && liveKpm > 0 ? Math.round(liveKpm) : null
  const accuracyValue =
    state.attempts > 0 ? Math.round((state.correctKeys / state.attempts) * 100) : null

  // A short visual pulse on the wrong key, then it fades away.
  useEffect(() => {
    if (!state.wrongKey) return undefined
    const id = window.setTimeout(() => dispatch({ type: 'clearWrong' }), 360)
    return () => window.clearTimeout(id)
  }, [state.wrongKey])

  // Refresh the live speed readout while a typing segment is running.
  useEffect(() => {
    if (!segmentRunning) return undefined
    const id = window.setInterval(() => setNow(performance.now()), 120)
    return () => window.clearInterval(id)
  }, [segmentRunning])

  useEffect(() => {
    const handleWindowBlur = () => {
      if (document.activeElement === stageRef.current) stageRef.current.blur()
    }
    window.addEventListener('blur', handleWindowBlur)
    return () => window.removeEventListener('blur', handleWindowBlur)
  }, [])

  // The first drill takes focus as soon as the practice page opens so typing
  // can start right away, including when moving between letters.
  useEffect(() => {
    if (!autoFocus || !canAutoFocusStage()) return undefined
    stageRef.current?.focus({ preventScroll: true })
    return undefined
  }, [autoFocus])

  // Each drill also grabs focus once it is mostly on screen.
  useEffect(() => {
    const stage = stageRef.current
    if (!stage || !canAutoFocusStage()) return undefined

    const evaluate = () => {
      if (visibleRatio(stage) < AUTO_FOCUS_VISIBLE_MIN) return
      if (!shouldAutoFocusStage(stage)) return
      stage.focus({ preventScroll: true })
    }

    let frame = 0
    const schedule = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        evaluate()
      })
    }

    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    window.addEventListener('focus', schedule)

    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      window.removeEventListener('focus', schedule)
    }
  }, [])

  // Record the finished session once: the page stores letter bests and
  // per-key counters in local storage.
  useEffect(() => {
    if (!finished || completedRef.current) return
    completedRef.current = true
    if (!onComplete) return
    onComplete(formatStats(state), { keyLog: keyLogRef.current })
  }, [finished, onComplete, state])

  const handleKeyDown = (event) => {
    if (event.target !== event.currentTarget) return
    if (event.metaKey || event.ctrlKey || event.altKey) return
    const actual = eventToKey(event)
    if (!actual) return

    if (event.repeat) {
      event.preventDefault()
      return
    }

    event.preventDefault()
    const timestamp = performance.now()
    const expected = !finished && item ? item.keys[state.progress] : null
    if (expected) {
      const previous = lastKeyAtRef.current
      keyLogRef.current.push({
        code: expected.code,
        shift: expected.shift,
        ok: isSameKey(expected, actual),
        latencyMs: previous == null ? 0 : Math.max(0, timestamp - previous),
      })
    }
    lastKeyAtRef.current = timestamp
    setNow(timestamp)
    dispatch({ type: 'key', key: actual, items, now: timestamp })
  }

  const handleFocus = () => {
    setFocused(true)
    lastKeyAtRef.current = null
    setNow(performance.now())
  }

  const handleBlur = () => {
    setFocused(false)
    lastKeyAtRef.current = null
    const timestamp = performance.now()
    setNow(timestamp)
    dispatch({ type: 'pause', now: timestamp })
  }

  const handleStageClick = () => {
    if (!finished) stageRef.current?.focus({ preventScroll: true })
  }

  const restart = () => {
    keyLogRef.current = []
    lastKeyAtRef.current = null
    completedRef.current = false
    dispatch({ type: 'restart' })
    setNow(performance.now())
    onRestart?.()
    window.requestAnimationFrame(() => stageRef.current?.focus({ preventScroll: true }))
  }

  if (!item) return null

  let prompt = 'Click to type.'
  if (focused) {
    if (state.feedback.type === 'wrong') {
      prompt = state.feedback.text
    } else if (blindNow) {
      prompt = 'From memory'
    } else if (expectedKey) {
      prompt = describeKeyPress(expectedKey)
    }
  }

  const activeHint = Boolean(expectedKey && !blindNow)
  const finalStats = finished ? formatStats(state) : null
  const finalAccuracy = finalStats ? Math.round(finalStats.accuracy) : 0
  const finalKpm = finalStats ? Math.round(finalStats.kpm) : 0
  const animKey = `${item.id}-${state.index}`
  const targetChars = Array.from(item.ko)

  const stats = (
    <dl className="trainer-stats" aria-label="Live practice statistics">
      <div className="trainer-stat">
        <dt>Speed</dt>
        <dd>
          {speedValue ?? '—'}
          {speedValue != null && <small>KPM</small>}
        </dd>
      </div>
      <div className="trainer-stat">
        <dt>Accuracy</dt>
        <dd>
          {accuracyValue ?? '—'}
          {accuracyValue != null && <small>%</small>}
        </dd>
      </div>
      <div className="trainer-stat">
        <dt>Mistakes</dt>
        <dd>{state.errors}</dd>
      </div>
    </dl>
  )

  return (
    <section
      className={`trainer trainer--${kind}${finished ? ' is-complete' : ''}`}
      aria-label={title}
    >
      <div
        ref={stageRef}
        className={[
          'trainer-stage',
          focused ? 'is-focused' : '',
          finished ? 'is-finished' : '',
          state.wrongKey ? 'is-shaking' : '',
          blindNow ? 'is-checking' : '',
        ]
          .filter(Boolean)
          .join(' ')}
        tabIndex={0}
        role="group"
        aria-label={`${title} typing pad`}
        onKeyDown={handleKeyDown}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onClick={handleStageClick}
      >
        <div className="trainer-progress" aria-hidden="true">
          <span className="trainer-progress-fill" style={{ width: `${overallPct}%` }} />
        </div>

        {finished ? (
          <div className="trainer-done">
            <div className="trainer-confetti" aria-hidden="true">
              {CONFETTI.map((piece, index) => (
                <span
                  key={index}
                  style={{
                    '--x': `${piece.x}px`,
                    '--r': `${piece.rotate}deg`,
                    '--delay': `${piece.delay}ms`,
                    '--confetti-color': piece.color,
                    width: piece.round ? 7 : 8,
                    height: piece.round ? 7 : piece.tall ? 15 : 10,
                    borderRadius: piece.round ? '50%' : 2,
                  }}
                />
              ))}
            </div>
            <span className="trainer-done-icon" aria-hidden="true">
              <Check size={34} strokeWidth={2.6} />
            </span>
            <p className="trainer-done-title">Practice complete.</p>
            <dl className="trainer-results" aria-label="Practice results">
              <div className="trainer-result">
                <dt>Speed</dt>
                <dd>
                  {finalKpm}
                  <small>KPM</small>
                </dd>
              </div>
              <div className="trainer-result">
                <dt>Accuracy</dt>
                <dd>
                  {finalAccuracy}
                  <small>%</small>
                </dd>
              </div>
              <div className="trainer-result">
                <dt>Mistakes</dt>
                <dd>{state.errors}</dd>
              </div>
            </dl>
            <div className="trainer-done-actions">
              {doneActions}
              <button type="button" className="btn btn--secondary btn--sm" onClick={restart}>
                <RotateCcw size={15} strokeWidth={2.2} aria-hidden="true" />
                Practice again
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="trainer-head">
              <span className="trainer-count">
                {safeIndex + 1} / {items.length}
              </span>
              {stats}
            </div>

            <div
              key={animKey}
              className={`trainer-target-area target-${targetSizeClass(item.ko)}${
                blindNow ? ' is-checking' : ''
              }`}
            >
              <div className="trainer-target" lang="ko" aria-label={`Type ${item.ko}`}>
                {targetChars.map((char, index) => {
                  const range = charRanges[index]
                  let stateClass = 'is-pending'
                  if (state.progress >= range.end) stateClass = 'is-done'
                  else if (state.progress >= range.start) stateClass = 'is-current'
                  return (
                    <span
                      key={`${char}-${index}`}
                      className={`trainer-char ${stateClass}${char === ' ' ? ' is-space' : ''}`}
                      aria-hidden="true"
                    >
                      {char === ' ' ? '\u00A0' : char}
                    </span>
                  )
                })}
              </div>
            </div>

            <div className="trainer-keys-row">
              {blindNow ? (
                <div className="trainer-keys trainer-keys--hidden" aria-hidden="true">
                  {item.keys.map((key, index) => (
                    <span
                      key={`${key.code}-${index}`}
                      className={`trainer-dot${index < state.progress ? ' is-done' : ''}${
                        index === state.progress ? ' is-current' : ''
                      }`}
                    />
                  ))}
                </div>
              ) : (
                <div className="trainer-keys" aria-hidden="true">
                  {item.keys.map((key, index) => (
                    <span
                      key={`${key.code}-${index}`}
                      className={`trainer-keychip${index < state.progress ? ' is-done' : ''}${
                        index === state.progress ? ' is-current' : ''
                      }`}
                    >
                      <span className="trainer-keychip-key">{keyLabel(key)}</span>
                      {!key.isSpace && !key.isPunct && (
                        <span className="trainer-keychip-jamo" lang="ko">
                          {key.jamo}
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              )}
              <p className="trainer-echo" aria-hidden="true">
                {typedEcho && <strong lang="ko">{typedEcho}</strong>}
              </p>
            </div>

            <p
              key={prompt}
              className={`trainer-prompt${state.feedback.type === 'wrong' ? ' is-error' : ''}`}
            >
              {prompt}
            </p>
          </>
        )}
      </div>

      {!finished && (
        <>
          <div
            className="trainer-kbd-scroll"
            role="img"
            aria-label="Dubeolsik keyboard with finger colour zones. Key hints are also described in text above."
          >
            <TrainerKeyboard
              nextKey={activeHint ? expectedKey : null}
              wrongKey={state.wrongKey}
              active={!blindNow}
              muted={blindNow}
            />
          </div>

          <div className="trainer-foot">
            <button
              type="button"
              className="btn btn--ghost btn--sm"
              onClick={restart}
              disabled={!state.hasStarted && !finished}
            >
              <RotateCcw size={14} strokeWidth={2.2} aria-hidden="true" />
              Reset
            </button>
          </div>
        </>
      )}

      <p className="sr-only" role="status" aria-live="polite">
        {state.announcement}
      </p>
    </section>
  )
}
