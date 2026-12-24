import { useCallback, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  Eye,
  EyeOff,
  Lightbulb,
  RotateCcw,
} from 'lucide-react'
import {
  LESSONS,
  LESSON_BY_ID,
  LESSON_INDEX_BY_ID,
  LETTER_COUNTS,
  UNIT_BY_ID,
} from '../data/lessons.js'
import {
  describeKeyPress,
  formatKeySequence,
  keysForText,
  makeLetterDrill,
  makeWordDrill,
} from '../lib/typing.js'
import { isLessonComplete, useLearnProgress } from '../hooks/useLearnProgress.js'
import KeySequence from '../components/KeySequence.jsx'
import LessonRail from '../components/LessonRail.jsx'
import TypingTrainer from '../components/TypingTrainer.jsx'
import '../styles/learn.css'

const HINTS_STORAGE_KEY = 'jamo:learn-hints:v1'

function readHintsPreference() {
  if (typeof window === 'undefined') return true
  try {
    return window.localStorage.getItem(HINTS_STORAGE_KEY) !== 'off'
  } catch {
    return true
  }
}

function saveHintsPreference(value) {
  try {
    window.localStorage.setItem(HINTS_STORAGE_KEY, value ? 'on' : 'off')
  } catch {
    // The preference is a nicety; practice still works without storage.
  }
}

export default function LearnLessonPage() {
  const { lessonId } = useParams()
  const lesson = LESSON_BY_ID[lessonId]
  const { lessons, markDrillComplete } = useLearnProgress()
  const [showHints, setShowHints] = useState(readHintsPreference)

  const letterItems = useMemo(() => (lesson ? makeLetterDrill(lesson) : []), [lesson])
  const wordItems = useMemo(() => (lesson ? makeWordDrill(lesson) : []), [lesson])

  const handleLessonComplete = useCallback(
    (drill) => (stats) => {
      if (lesson) markDrillComplete(lesson.id, drill, stats)
    },
    [lesson, markDrillComplete],
  )

  const toggleHints = () => {
    setShowHints((previous) => {
      const next = !previous
      saveHintsPreference(next)
      return next
    })
  }

  if (!lesson) {
    return (
      <section className="page lesson-missing">
        <div className="container page-inner">
          <p className="page-code">Lesson not found</p>
          <h1>That letter isn&apos;t on the course map.</h1>
          <p className="page-lede">
            The lesson address doesn&apos;t match one of the 40 Hangul letters. Head back to
            the course map and pick a consonant or vowel.
          </p>
          <div className="page-actions">
            <Link to="/learn" className="btn btn--primary">
              <ArrowLeft size={17} strokeWidth={2.2} aria-hidden="true" />
              Back to the course map
            </Link>
          </div>
        </div>
      </section>
    )
  }

  const unit = UNIT_BY_ID[lesson.unit]
  const index = LESSON_INDEX_BY_ID[lesson.id]
  const prevLesson = index > 0 ? LESSONS[index - 1] : null
  const nextLesson = index < LESSONS.length - 1 ? LESSONS[index + 1] : null
  const keys = keysForText(lesson.jamo)
  const record = lessons[lesson.id] ?? {}
  const letterDone = Boolean(record.letterDone)
  const wordsDone = Boolean(record.wordsDone)
  const complete = isLessonComplete(record)
  const kindLabel = lesson.kind === 'consonant' ? 'Consonant' : 'Vowel'
  const headingName =
    lesson.kind === 'consonant' ? `${lesson.romanName} (${lesson.roman})` : lesson.romanName
  const guideText =
    keys.length === 1
      ? describeKeyPress(keys[0])
      : keys.map((key) => describeKeyPress(key)).join(' ')

  return (
    <div className="lesson-page">
      <div className="container">
        <div className="lesson-topline">
          <Link to="/learn" className="lesson-back">
            <ArrowLeft size={15} strokeWidth={2.2} aria-hidden="true" />
            Course map
          </Link>
          <span className="lesson-topline-count">
            Lesson {String(index + 1).padStart(2, '0')} of {LETTER_COUNTS.total}
          </span>
        </div>

        <div className="lesson-layout">
          <LessonRail activeId={lesson.id} lessons={lessons} />
          <div className="lesson-main">
            <LessonRail activeId={lesson.id} lessons={lessons} variant="mobile" />

            <article>
              <header className={`lesson-hero tone-${unit.tone}`}>
                <div className="letter-showcase">
                  <span className="letter-showcase-glow" aria-hidden="true" />
                  <span className="letter-showcase-jamo" lang="ko">
                    {lesson.jamo}
                  </span>
                  <span className="letter-showcase-caption">
                    {kindLabel} · {String(index + 1).padStart(2, '0')} / {LETTER_COUNTS.total}
                  </span>
                </div>

                <div className="lesson-intro">
                  <nav className="lesson-crumbs" aria-label="Breadcrumb">
                    <Link to="/learn">Learn Hangul</Link>
                    <ChevronRight size={13} strokeWidth={2.2} aria-hidden="true" />
                    <span>
                      Unit {unit.number} · {unit.title}
                    </span>
                  </nav>

                  <p className="lesson-eyebrow">
                    {kindLabel}
                    {lesson.name ? (
                      <>
                        {' '}
                        · <span lang="ko">{lesson.name}</span>
                      </>
                    ) : (
                      ' · one smooth sound'
                    )}
                  </p>
                  <h1>
                    <span lang="ko">{lesson.jamo}</span>
                    <span className="lesson-h1-rest"> — {headingName}</span>
                  </h1>

                  <div className="lesson-chips">
                    <span className="lesson-chip">
                      Sound <strong>{lesson.ipa}</strong>
                    </span>
                    <span className="lesson-chip">
                      {keys.length > 1 ? 'Keys' : 'Key'}{' '}
                      <strong>{formatKeySequence(keys)}</strong>
                    </span>
                    {complete && (
                      <span className="lesson-chip lesson-chip--done">
                        <Check size={13} strokeWidth={2.6} aria-hidden="true" />
                        Complete
                      </span>
                    )}
                  </div>

                  <p className="lesson-sound">{lesson.sound}</p>

                  <div className="type-guide">
                    <p className="type-guide-label">How to type it</p>
                    <KeySequence keys={keys} tone="large" />
                    <p className="type-guide-text">{guideText}</p>
                  </div>

                  <p className="lesson-tip">
                    <span className="lesson-tip-icon" aria-hidden="true">
                      <Lightbulb size={16} strokeWidth={2.1} />
                    </span>
                    <span>{lesson.tip}</span>
                  </p>
                </div>
              </header>

              <section className="lesson-practice" aria-labelledby="practice-title">
                <div className="practice-head">
                  <div>
                    <p className="section-eyebrow">Practice pad</p>
                    <h2 id="practice-title">
                      Type <span lang="ko">{lesson.jamo}</span> until it feels automatic.
                    </h2>
                    <p className="practice-lede">
                      Click a pad to focus it, keep your eyes on the Hangul, and type on your
                      keyboard. Every correct key composes live; wrong keys count as mistakes
                      and never advance.
                    </p>
                  </div>

                  <button
                    type="button"
                    className={`hint-toggle${showHints ? '' : ' is-blind'}`}
                    onClick={toggleHints}
                    aria-pressed={!showHints}
                  >
                    <span className="hint-toggle-icon" aria-hidden="true">
                      {showHints ? (
                        <Eye size={19} strokeWidth={2.1} />
                      ) : (
                        <EyeOff size={19} strokeWidth={2.1} />
                      )}
                    </span>
                    <span className="hint-toggle-copy">
                      <strong>{showHints ? 'Guided mode' : 'Blind mode'}</strong>
                      <small>{showHints ? 'Key hints on' : 'Key hints off'}</small>
                    </span>
                    <span className="hint-toggle-switch" aria-hidden="true">
                      <span />
                    </span>
                  </button>
                </div>

                <div className="practice-progress" aria-label="Lesson steps">
                  <span className={`practice-step${letterDone ? ' is-done' : ''}`}>
                    <i aria-hidden="true">{letterDone ? <Check size={12} strokeWidth={2.8} /> : '1'}</i>
                    Letter drill
                  </span>
                  <span className="practice-step-line" aria-hidden="true" />
                  <span className={`practice-step${wordsDone ? ' is-done' : ''}`}>
                    <i aria-hidden="true">{wordsDone ? <Check size={12} strokeWidth={2.8} /> : '2'}</i>
                    Word drill
                  </span>
                </div>

                <TypingTrainer
                  key={`${lesson.id}-letter`}
                  kind="letter"
                  title={`Letter drill — ${lesson.jamo}`}
                  description={`Type ${lesson.jamo} six times, one clean keystroke at a time. Find the key without rushing, then let your finger return to home row.`}
                  items={letterItems}
                  showHints={showHints}
                  onComplete={handleLessonComplete('letter')}
                />

                <TypingTrainer
                  key={`${lesson.id}-words`}
                  kind="words"
                  title={`Word drill — ${lesson.jamo} in real words`}
                  description={`Four words, each containing ${lesson.jamo}. Read the English meaning, watch the live Hangul build, and keep a steady rhythm.`}
                  items={wordItems}
                  showHints={showHints}
                  onComplete={handleLessonComplete('words')}
                />

                {complete && (
                  <div className="lesson-complete" role="status">
                    <span className="lesson-complete-icon" aria-hidden="true">
                      <Check size={22} strokeWidth={2.6} />
                    </span>
                    <div className="lesson-complete-copy">
                      <strong>
                        Lesson complete — <span lang="ko">{lesson.jamo}</span> is yours.
                      </strong>
                      <p>
                        {record.bestKpm ? `Best word run: ${record.bestKpm} keys/min` : 'Both drills finished'}
                        {record.bestAccuracy ? ` at ${record.bestAccuracy}% accuracy.` : '.'}{' '}
                        Replay a drill any time, or keep the streak going.
                      </p>
                    </div>
                    {nextLesson ? (
                      <Link to={`/learn/${nextLesson.id}`} className="btn btn--primary btn--sm">
                        Next lesson
                        <span lang="ko">{nextLesson.jamo}</span>
                        <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
                      </Link>
                    ) : (
                      <Link to="/learn" className="btn btn--primary btn--sm">
                        Back to course map
                        <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                )}
              </section>

              <section className="word-bank" aria-labelledby="word-bank-title">
                <div className="word-bank-head">
                  <div>
                    <p className="section-eyebrow">Word bank</p>
                    <h2 id="word-bank-title">The four words in this lesson</h2>
                  </div>
                  <p>Read them here, then type them in the word drill above.</p>
                </div>
                <ul className="word-bank-grid">
                  {lesson.words.map((word) => (
                    <li className="word-card" key={word.ko}>
                      <div className="word-card-copy">
                        <span className="word-card-ko" lang="ko">
                          {word.ko}
                        </span>
                        <span className="word-card-en">{word.en}</span>
                      </div>
                      <span className="word-card-keys" aria-label={`Keys: ${formatKeySequence(keysForText(word.ko))}`}>
                        {formatKeySequence(keysForText(word.ko))}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>

              <nav className="lesson-pager" aria-label="Lesson navigation">
                {prevLesson ? (
                  <Link to={`/learn/${prevLesson.id}`} className="pager-link pager-link--prev">
                    <ArrowLeft size={18} strokeWidth={2.2} aria-hidden="true" />
                    <span>
                      <small>Previous lesson</small>
                      <strong>
                        <span lang="ko">{prevLesson.jamo}</span> {prevLesson.romanName}
                      </strong>
                    </span>
                  </Link>
                ) : (
                  <span className="pager-spacer" />
                )}

                {nextLesson ? (
                  <Link to={`/learn/${nextLesson.id}`} className="pager-link pager-link--next">
                    <span>
                      <small>Next lesson</small>
                      <strong>
                        <span lang="ko">{nextLesson.jamo}</span> {nextLesson.romanName}
                      </strong>
                    </span>
                    <ArrowRight size={18} strokeWidth={2.2} aria-hidden="true" />
                  </Link>
                ) : (
                  <Link to="/learn" className="pager-link pager-link--next">
                    <span>
                      <small>End of the course</small>
                      <strong>Back to course map</strong>
                    </span>
                    <RotateCcw size={17} strokeWidth={2.1} aria-hidden="true" />
                  </Link>
                )}
              </nav>
            </article>
          </div>
        </div>
      </div>
    </div>
  )
}
