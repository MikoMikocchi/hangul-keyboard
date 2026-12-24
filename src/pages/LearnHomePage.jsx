import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Check,
  EyeOff,
  Keyboard,
  RotateCcw,
  Target,
} from 'lucide-react'
import {
  LESSONS,
  LESSON_INDEX_BY_ID,
  LETTER_COUNTS,
  UNITS,
  UNIT_LESSONS,
} from '../data/lessons.js'
import { formatKeySequence, keysForText } from '../lib/typing.js'
import { isLessonComplete, useLearnProgress } from '../hooks/useLearnProgress.js'
import '../styles/learn.css'

const METHOD_STEPS = [
  {
    number: '01',
    icon: BookOpen,
    title: 'Meet the letter',
    text: 'A big, plain-font card introduces one consonant or vowel, its sound, and a simple memory hook. No stylised shapes to decode — just the real letter.',
  },
  {
    number: '02',
    icon: Keyboard,
    title: 'Train the finger',
    text: 'Six quick reps show the key, the finger, and the Shift rule. Press the right physical key and it advances; a slip counts as a mistake and quietly shows you what to press.',
  },
  {
    number: '03',
    icon: Target,
    title: 'Use it in real words',
    text: 'Type four Korean words that contain the letter. Every key is composed into live Hangul, so the letter sticks in context — not as an isolated symbol.',
  },
]

const TYPING_RULES = [
  {
    title: 'Anchor on F and J',
    text: 'Rest your left fingers on A S D F and your right fingers on J K L ; . Thumbs hover over Space. Feel for the little bumps on F and J before every drill.',
  },
  {
    title: 'One finger per zone',
    text: 'Pinky, ring, middle, index — each finger owns its column. The colour-coded keyboard in every lesson uses the same four colours, so your hands learn the map.',
  },
  {
    title: 'Shift with the other pinky',
    text: 'For a shifted letter, hold Shift with the pinky of the opposite hand. Left-hand keys use right Shift; right-hand keys use left Shift.',
  },
  {
    title: 'Accuracy before speed',
    text: 'A wrong key never advances the drill and adds one mistake. Keep your eyes on the screen, let the right key come back to you, and speed follows clean reps.',
  },
]

function CourseLessonCard({ lesson, lessons }) {
  const record = lessons[lesson.id]
  const done = isLessonComplete(record)
  const started = !done && Boolean(record?.letterDone || record?.wordsDone)
  const keys = keysForText(lesson.jamo)

  return (
    <Link
      to={`/learn/${lesson.id}`}
      className={`lesson-card${done ? ' is-done' : ''}${started ? ' is-started' : ''}`}
      aria-label={`Lesson ${LESSON_INDEX_BY_ID[lesson.id] + 1}: ${lesson.jamo}, ${lesson.romanName}.${done ? ' Complete.' : started ? ' In progress.' : ''}`}
    >
      <div className="lesson-card-top">
        <span className="lesson-card-jamo" lang="ko">
          {lesson.jamo}
        </span>
        <span className={`lesson-card-status${done ? ' is-done' : ''}${started ? ' is-started' : ''}`}>
          {done ? (
            <Check size={15} strokeWidth={2.8} aria-hidden="true" />
          ) : started ? (
            <span className="lesson-card-dot" aria-hidden="true" />
          ) : (
            <span className="lesson-card-index">
              {String(LESSON_INDEX_BY_ID[lesson.id] + 1).padStart(2, '0')}
            </span>
          )}
        </span>
      </div>
      <div className="lesson-card-body">
        <p className="lesson-card-name">{lesson.romanName}</p>
        <p className="lesson-card-kind">
          {lesson.kind === 'consonant' ? (
            <>
              Consonant <span lang="ko">· {lesson.name}</span>
            </>
          ) : (
            'Vowel'
          )}
        </p>
      </div>
      <div className="lesson-card-key" aria-hidden="true">
        {formatKeySequence(keys)}
      </div>
    </Link>
  )
}

export default function LearnHomePage() {
  const { lessons, resetProgress } = useLearnProgress()
  const [confirmReset, setConfirmReset] = useState(false)

  const completedCount = LESSONS.filter((lesson) => isLessonComplete(lessons[lesson.id])).length
  const percent = Math.round((completedCount / LESSONS.length) * 100)
  const nextLesson =
    LESSONS.find((lesson) => !isLessonComplete(lessons[lesson.id])) ?? LESSONS[0]

  const actionPrefix =
    completedCount === 0
      ? 'Start with'
      : completedCount >= LESSONS.length
        ? 'Review from'
        : 'Continue with'

  return (
    <div className="learn-home">
      <section className="learn-hero" aria-labelledby="learn-title">
        <div className="container learn-hero-grid">
          <div className="learn-hero-copy">
            <p className="learn-eyebrow">
              <span className="learn-eyebrow-dot" aria-hidden="true" />
              Learn Hangul · Touch typing
            </p>
            <h1 id="learn-title">Learn Hangul, one finger at a time.</h1>
            <p className="learn-lede">
              Forty short lessons cover every consonant and vowel on a normal QWERTY
              keyboard. Meet each letter in a plain, friendly font, train the exact key and
              finger, then lock it in with real Korean words.
            </p>

            <div className="learn-hero-actions">
              <Link to={`/learn/${nextLesson.id}`} className="btn btn--primary btn--hero">
                {actionPrefix} <span lang="ko">{nextLesson.jamo}</span> {nextLesson.romanName}
                <ArrowRight size={18} strokeWidth={2.2} aria-hidden="true" />
              </Link>
              <a href="#course-map" className="btn btn--secondary btn--hero">
                See all 40 lessons
                <ArrowDown size={17} strokeWidth={2.2} aria-hidden="true" />
              </a>
            </div>

            <div className="learn-progress-card">
              <div className="learn-progress-head">
                <span>Your progress</span>
                <strong>
                  {completedCount} of {LESSONS.length} letters
                </strong>
              </div>
              <div
                className="learn-progress-track"
                role="progressbar"
                aria-label="Course progress"
                aria-valuemin={0}
                aria-valuemax={LESSONS.length}
                aria-valuenow={completedCount}
              >
                <span style={{ width: `${percent}%` }} />
              </div>
              <p className="learn-progress-note">
                {completedCount === 0
                  ? 'No account needed. Your progress stays in this browser.'
                  : completedCount >= LESSONS.length
                    ? 'Every lesson is complete. Replay any drill to keep your fingers sharp.'
                    : `${percent}% complete. Next up: ${nextLesson.jamo} ${nextLesson.romanName}.`}
              </p>
            </div>
          </div>

          <div className="learn-hero-art" aria-hidden="true">
            <div className="mosaic-board">
              <div className="mosaic-glow mosaic-glow--one" />
              <div className="mosaic-glow mosaic-glow--two" />
              <div className="mosaic-tiles">
                {['ㅎ', 'ㅏ', 'ㄴ', 'ㄱ', 'ㅡ', 'ㄹ'].map((jamo, index) => (
                  <span className={`mosaic-tile mosaic-tile--${index + 1}`} key={jamo} lang="ko">
                    {jamo}
                  </span>
                ))}
              </div>
              <div className="mosaic-note">
                <span className="mosaic-note-word" lang="ko">
                  한글
                </span>
                <span className="mosaic-note-copy">
                  <strong>Hangul</strong>
                  <small>40 letters · 160 practice words</small>
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="container">
          <dl className="learn-stats" aria-label="Course at a glance">
            <div className="learn-stat">
              <dt>Letters</dt>
              <dd>
                {LETTER_COUNTS.total}
                <span>from ㅁ to ㅢ</span>
              </dd>
            </div>
            <div className="learn-stat">
              <dt>Consonants</dt>
              <dd>
                {LETTER_COUNTS.consonants}
                <span>14 plain · 5 tense</span>
              </dd>
            </div>
            <div className="learn-stat">
              <dt>Vowels</dt>
              <dd>
                {LETTER_COUNTS.vowels}
                <span>14 one-key · 7 compound</span>
              </dd>
            </div>
            <div className="learn-stat">
              <dt>Practice words</dt>
              <dd>
                {LETTER_COUNTS.words}
                <span>4 real words per letter</span>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="learn-method" aria-labelledby="method-title">
        <div className="container">
          <div className="section-head">
            <p className="section-eyebrow">How a lesson works</p>
            <h2 id="method-title">Learn it. Type it. Own it.</h2>
            <p className="section-lede">
              Every one of the forty lessons follows the same short rhythm, so you always
              know what comes next.
            </p>
          </div>

          <ol className="method-grid">
            {METHOD_STEPS.map((step) => {
              const Icon = step.icon
              return (
                <li className="method-card" key={step.number}>
                  <div className="method-card-top">
                    <span className="method-number">{step.number}</span>
                    <span className="method-icon" aria-hidden="true">
                      <Icon size={20} strokeWidth={2} />
                    </span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              )
            })}
          </ol>
        </div>
      </section>

      <section className="learn-typing" id="touch-typing" aria-labelledby="typing-title">
        <div className="container learn-typing-grid">
          <div className="typing-intro">
            <p className="section-eyebrow">Touch typing basics</p>
            <h2 id="typing-title">Eyes on the screen. Fingers on home row.</h2>
            <p className="typing-lede">
              Blind typing is a habit, not a talent. Four small rules keep your hands on
              autopilot while your eyes stay on the Hangul forming on screen.
            </p>

            <div className="blind-callout">
              <span className="blind-callout-icon" aria-hidden="true">
                <EyeOff size={20} strokeWidth={2.1} />
              </span>
              <div>
                <h3>Ready to stop looking? Flip on Blind mode.</h3>
                <p>
                  Use the switch above any drill. The keyboard dims, highlights vanish, and
                  a mistake briefly reveals the key so you can reset — then it fades again.
                </p>
              </div>
            </div>
          </div>

          <ul className="typing-rules">
            {TYPING_RULES.map((rule, index) => (
              <li className="typing-rule" key={rule.title}>
                <span className="typing-rule-num" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3>{rule.title}</h3>
                  <p>{rule.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="learn-course" id="course-map" aria-labelledby="course-title">
        <div className="container">
          <div className="course-head">
            <div>
              <p className="section-eyebrow">Course map</p>
              <h2 id="course-title">All 40 letters, in keyboard order</h2>
              <p className="section-lede">
                Follow the path from the home row outward, or jump straight to any letter.
                Each card opens a full lesson with a letter drill and four words.
              </p>
            </div>
            <div className="course-legend" aria-label="Lesson status key">
              <span>
                <i className="course-legend-mark is-done" aria-hidden="true">
                  <Check size={12} strokeWidth={2.8} />
                </i>
                Complete
              </span>
              <span>
                <i className="course-legend-mark is-started" aria-hidden="true" />
                In progress
              </span>
              <span>
                <i className="course-legend-mark" aria-hidden="true" />
                Not started
              </span>
            </div>
          </div>

          <div className="unit-stack">
            {UNITS.map((unit) => (
              <section className={`unit-block tone-${unit.tone}`} key={unit.id} aria-labelledby={`unit-${unit.id}`}>
                <header className="unit-head">
                  <div className="unit-heading">
                    <span className="unit-number" aria-hidden="true">
                      {String(unit.number).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 id={`unit-${unit.id}`}>{unit.title}</h3>
                      <p className="unit-keys">{unit.keys}</p>
                    </div>
                  </div>
                  <p className="unit-desc">{unit.description}</p>
                </header>

                <div className="lesson-grid">
                  {UNIT_LESSONS[unit.id].map((lesson, index) => (
                    <div
                      className="lesson-grid-cell"
                      key={lesson.id}
                      style={{ '--stagger': index }}
                    >
                      <CourseLessonCard
                        lesson={lesson}
                        lessons={lessons}
                      />
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <div className="course-foot">
            <p>
              Progress is stored only in this browser — no account, no syncing, no pressure.
            </p>
            {confirmReset ? (
              <div className="course-reset-confirm" role="group" aria-label="Confirm progress reset">
                <span>Clear all lesson progress?</span>
                <button
                  type="button"
                  className="btn btn--primary btn--sm"
                  onClick={() => {
                    resetProgress()
                    setConfirmReset(false)
                  }}
                >
                  Yes, reset
                </button>
                <button
                  type="button"
                  className="btn btn--secondary btn--sm"
                  onClick={() => setConfirmReset(false)}
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={() => setConfirmReset(true)}
                disabled={completedCount === 0 && Object.keys(lessons).length === 0}
              >
                <RotateCcw size={14} strokeWidth={2.2} aria-hidden="true" />
                Reset progress
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
