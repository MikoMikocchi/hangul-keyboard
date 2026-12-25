import { useEffect, useId, useReducer, useRef, useState } from 'react'
import { Check, EyeOff, Keyboard, MousePointer2, RotateCcw } from 'lucide-react'
import {
  composeTyped,
  describeKeyPress,
  eventToKey,
  getCharRanges,
  isSameKey,
} from '../lib/typing.js'
import TrainerKeyboard from './TrainerKeyboard.jsx'

// Auto-focus the typing pad for keyboard users so lessons and drills need no click.
const AUTO_FOCUS_VISIBLE_MIN = 0.55
const AUTO_FOCUS_ACTIVE_MIN = 0.25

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
    revealing: false,
    revealStamp: 0,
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

function trainerReducer(state, action) {
  switch (action.type) {
    case 'key': {
      if (state.finished) return state
      const { key, items, kind, now } = action
      const item = items[state.index]
      if (!item) return state

      const expected = item.keys[state.progress]
      const base =
        state.segmentStartedAt == null
          ? { ...state, hasStarted: true, segmentStartedAt: now }
          : state
      const attempts = base.attempts + 1

      if (!isSameKey(expected, key)) {
        const message = `Not quite. ${describeKeyPress(expected)}`
        const stamp = base.revealStamp + 1
        return {
          ...base,
          attempts,
          errors: base.errors + 1,
          wrongKey: { ...key, stamp },
          revealing: true,
          revealStamp: stamp,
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
        revealing: false,
        feedback: { type: 'idle', text: '' },
      }

      if (next.progress >= item.keys.length) {
        const nextIndex = next.index + 1
        if (nextIndex >= items.length) {
          const elapsedMs = Math.max(next.elapsedMs + (now - next.segmentStartedAt), 1)
          const accuracy = Math.round((next.correctKeys / attempts) * 100)
          const kpm = Math.round(next.correctKeys / (elapsedMs / 60000))
          return {
            ...next,
            index: nextIndex,
            progress: 0,
            elapsedMs,
            segmentStartedAt: null,
            finished: true,
            feedback: { type: 'done', text: '' },
            announcement: `${kind === 'words' ? 'Word drill' : 'Letter drill'} complete. ${accuracy} percent accuracy, ${kpm} keys per minute.`,
          }
        }
        return { ...next, index: nextIndex, progress: 0 }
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
    case 'hideReveal':
      return state.revealing ? { ...state, revealing: false } : state
    case 'restart':
      return createInitialState()
    default:
      return state
  }
}

export default function TypingTrainer({
  kind = 'letter',
  title,
  description,
  items,
  showHints = true,
  onComplete,
  autoFocus = false,
  minimal = false,
  showStats = true,
  doneActions = null,
}) {
  const [state, dispatch] = useReducer(trainerReducer, undefined, createInitialState)
  const [now, setNow] = useState(() => performance.now())
  const [focused, setFocused] = useState(false)

  const stageRef = useRef(null)
  const onCompleteRef = useRef(onComplete)
  const reportedRef = useRef(false)

  const titleId = useId()
  const descId = useId()

  const finished = state.finished
  const blind = !showHints
  const revealingNow = blind && state.revealing
  const safeIndex = Math.min(state.index, items.length - 1)
  const item = items[safeIndex]
  const expectedKey = finished ? null : item.keys[state.progress]
  const charRanges = getCharRanges(item)
  // Words echo each partial keystroke; letter drills briefly show the letter
  // just completed while the same target repeats on the next item.
  let typedEcho = ''
  if (!finished) {
    if (state.progress > 0) typedEcho = composeTyped(item.keys, state.progress)
    else if (kind === 'letter' && state.index > 0) typedEcho = item.ko
  }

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
    const id = window.setTimeout(() => dispatch({ type: 'clearWrong' }), 320)
    return () => window.clearTimeout(id)
  }, [state.wrongKey])

  // In blind mode, a mistake reveals the target key briefly, then hides it again.
  useEffect(() => {
    if (!state.revealing) return undefined
    const id = window.setTimeout(() => dispatch({ type: 'hideReveal' }), 1700)
    return () => window.clearTimeout(id)
  }, [state.revealing, state.revealStamp])

  // Refresh the live speed readout while a typing segment is running.
  useEffect(() => {
    if (!segmentRunning) return undefined
    const id = window.setInterval(() => setNow(performance.now()), 120)
    return () => window.clearInterval(id)
  }, [segmentRunning])

  useEffect(() => {
    onCompleteRef.current = onComplete
  }, [onComplete])

  // Report a completed drill exactly once per finish.
  useEffect(() => {
    if (state.finished) {
      if (!reportedRef.current) {
        reportedRef.current = true
        onCompleteRef.current?.(formatStats(state))
      }
    } else if (reportedRef.current) {
      reportedRef.current = false
    }
  }, [state])

  useEffect(() => {
    const handleWindowBlur = () => {
      if (document.activeElement === stageRef.current) stageRef.current.blur()
    }
    window.addEventListener('blur', handleWindowBlur)
    return () => window.removeEventListener('blur', handleWindowBlur)
  }, [])

  // The first drill takes focus as soon as a lesson opens so typing can start
  // right away, including when moving between lessons.
  useEffect(() => {
    if (!autoFocus || !canAutoFocusStage()) return undefined
    stageRef.current?.focus({ preventScroll: true })
    return undefined
  }, [autoFocus])

  // Each drill also grabs focus once it is the one mostly on screen, so the
  // word drill is ready when you scroll to it without an extra click.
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
    setNow(timestamp)
    dispatch({ type: 'key', key: actual, items, kind, now: timestamp })
  }

  const handleFocus = () => {
    setFocused(true)
    setNow(performance.now())
  }

  const handleBlur = () => {
    setFocused(false)
    const timestamp = performance.now()
    setNow(timestamp)
    dispatch({ type: 'pause', now: timestamp })
  }

  const handleStageClick = () => {
    if (!finished) stageRef.current?.focus({ preventScroll: true })
  }

  const restart = () => {
    dispatch({ type: 'restart' })
    setNow(performance.now())
    window.requestAnimationFrame(() => stageRef.current?.focus({ preventScroll: true }))
  }

  let prompt = 'Click the pad, then type. The timer starts with your first key.'
  if (focused) {
    if (blind && !revealingNow) {
      prompt = 'Blind mode is on — trust your fingers. A mistake reveals the key for a moment.'
    } else if (state.feedback.type === 'wrong') {
      prompt = state.feedback.text
    } else if (expectedKey) {
      prompt = `Next: ${describeKeyPress(expectedKey)}`
    }
  }

  const activeHint = Boolean(expectedKey && (showHints || revealingNow))
  const finalStats = finished ? formatStats(state) : null
  const finalAccuracy = finalStats ? Math.round(finalStats.accuracy) : 0
  const finalKpm = finalStats ? Math.round(finalStats.kpm) : 0

  const stats = showStats ? (
    <dl
      className={`trainer-stats${minimal ? ' trainer-stats--inline' : ''}`}
      aria-label="Practice statistics"
    >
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
  ) : null

  return (
    <section
      className={`trainer trainer--${kind}${minimal ? ' trainer--minimal' : ''}${finished ? ' is-complete' : ''}`}
      aria-labelledby={minimal ? undefined : titleId}
      aria-label={minimal ? title : undefined}
    >
      {!minimal && (
        <header className="trainer-head">
          <div className="trainer-heading">
            <p className="trainer-step">
              {kind === 'letter' ? 'Step 1 · Muscle memory' : 'Step 2 · Real words'}
            </p>
            <h2 id={titleId}>{title}</h2>
            <p className="trainer-desc" id={descId}>
              {description}
            </p>
          </div>

          {stats}
        </header>
      )}

      <div
        ref={stageRef}
        className={[
          'trainer-stage',
          focused ? 'is-focused' : '',
          finished ? 'is-finished' : '',
          state.wrongKey ? 'is-shaking' : '',
          blind ? 'is-blind' : '',
        ]
          .filter(Boolean)
          .join(' ')}
        tabIndex={0}
        role="group"
        aria-label={`${title} typing pad`}
        aria-describedby={minimal ? undefined : descId}
        onKeyDown={handleKeyDown}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onClick={handleStageClick}
      >
        {finished ? (
          <div className="trainer-done">
            <span className="trainer-done-icon" aria-hidden="true">
              <Check size={26} strokeWidth={2.4} />
            </span>
            <p className="trainer-done-title">
              {kind === 'words' ? 'Words complete.' : 'Finger rhythm locked in.'}
            </p>
            <p className="trainer-done-text">
              {finalAccuracy}% accuracy · {finalKpm} keys per minute ·{' '}
              {state.errors === 0
                ? 'no mistakes'
                : `${state.errors} mistake${state.errors === 1 ? '' : 's'}`}
            </p>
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
            <div className="trainer-stage-top">
              <span className="trainer-pill">
                {kind === 'letter' ? 'Letter' : 'Word'} {state.index + 1} / {items.length}
              </span>
              {minimal ? stats : null}
              <span className={`trainer-ready${focused ? ' is-ready' : ''}`}>
                {focused ? (
                  blind && !revealingNow ? (
                    <>
                      <EyeOff size={14} strokeWidth={2.1} aria-hidden="true" />
                      Blind mode
                    </>
                  ) : (
                    <>
                      <Keyboard size={14} strokeWidth={2.1} aria-hidden="true" />
                      Keyboard ready
                    </>
                  )
                ) : (
                  <>
                    <MousePointer2 size={14} strokeWidth={2.1} aria-hidden="true" />
                    Click to focus
                  </>
                )}
              </span>
            </div>

            <div className="trainer-target" lang="ko" aria-label={`Type ${item.ko}`}>
              {Array.from(item.ko).map((char, index) => {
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

            <p className="trainer-meaning">{item.en ?? '\u00A0'}</p>

            <div className="trainer-jamo-row">
              <div className="trainer-dots" aria-hidden="true">
                {item.keys.map((key, index) => (
                  <span
                    key={`${key.code}-${index}`}
                    className={`trainer-dot${index < state.progress ? ' is-done' : ''}${
                      index === state.progress ? ' is-current' : ''
                    }`}
                  />
                ))}
              </div>
              <p className="trainer-echo" aria-hidden="true">
                <span>Typed</span>
                <strong lang="ko">{typedEcho || '…'}</strong>
              </p>
            </div>

            <p className={`trainer-prompt${state.feedback.type === 'wrong' ? ' is-error' : ''}`}>
              {prompt}
            </p>
          </>
        )}
      </div>

      <div className="trainer-kbd-meta">
        <div className="finger-legend" aria-label="Finger colour key">
          <span>
            <i className="finger-dot finger-pinky" /> Pinky
          </span>
          <span>
            <i className="finger-dot finger-ring" /> Ring
          </span>
          <span>
            <i className="finger-dot finger-middle" /> Middle
          </span>
          <span>
            <i className="finger-dot finger-index" /> Index
          </span>
        </div>
        <p className="trainer-kbd-note">
          {blind
            ? revealingNow
              ? 'Hint revealed — look, then look back at the screen.'
              : 'Key hints are off. Feel for the key; a mistake reveals it briefly.'
            : 'The next key is highlighted. F and J are your home bumps.'}
        </p>
      </div>

      <div
        className="trainer-kbd-scroll"
        role="img"
        aria-label="Dubeolsik keyboard with finger colour zones. Key hints are also described in text above."
      >
        <TrainerKeyboard
          nextKey={activeHint ? expectedKey : null}
          wrongKey={state.wrongKey}
          active={showHints || revealingNow}
          muted={blind && !revealingNow}
        />
      </div>

      <div className="trainer-foot">
        <p className="trainer-legend">
          Keys use the standard Dubeolsik layout. Type on your normal QWERTY keyboard — the
          drill reads physical key positions, so you do not need a Korean keyboard switched on.
        </p>
        <button
          type="button"
          className="btn btn--ghost btn--sm"
          onClick={restart}
          disabled={!state.hasStarted && !finished}
        >
          <RotateCcw size={14} strokeWidth={2.2} aria-hidden="true" />
          Reset drill
        </button>
      </div>

      <p className="trainer-touch-note">
        Blind typing practice is made for a physical keyboard. Open this lesson on a laptop or
        desktop to train your fingers.
      </p>

      <p className="sr-only" role="status" aria-live="polite">
        {state.announcement}
      </p>
    </section>
  )
}
