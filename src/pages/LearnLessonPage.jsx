import { useCallback, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, Eye, EyeOff } from 'lucide-react'
import {
  LESSONS,
  LESSON_BY_ID,
  LESSON_INDEX_BY_ID,
  UNIT_BY_ID,
} from '../data/lessons.js'
import { makeLetterDrill, makeWordDrill } from '../lib/typing.js'
import { isLessonComplete, useLearnProgress } from '../hooks/useLearnProgress.js'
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

function HintToggle({ showHints, onToggle }) {
  return (
    <button
      type="button"
      className={`hint-toggle${showHints ? '' : ' is-blind'}`}
      onClick={onToggle}
      onMouseDown={(event) => event.preventDefault()}
      aria-pressed={!showHints}
    >
      <span className="hint-toggle-icon" aria-hidden="true">
        {showHints ? (
          <Eye size={18} strokeWidth={2.1} />
        ) : (
          <EyeOff size={18} strokeWidth={2.1} />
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
  )
}

export default function LearnLessonPage({ mode = 'letter' }) {
  const { lessonId } = useParams()
  const lesson = LESSON_BY_ID[lessonId]
  const { lessons, markDrillComplete } = useLearnProgress()
  const [showHints, setShowHints] = useState(readHintsPreference)

  const letterItems = useMemo(() => (lesson ? makeLetterDrill(lesson) : []), [lesson])
  const wordItems = useMemo(() => (lesson ? makeWordDrill(lesson) : []), [lesson])

  const handleLessonComplete = useCallback(
    (drill, targetId) => (stats) => {
      if (targetId) markDrillComplete(targetId, drill, stats)
    },
    [markDrillComplete],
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
          <p className="page-code">404</p>
          <h1>Lesson not found</h1>
          <p className="page-lede">
            This address doesn&apos;t match one of the 40 Hangul lessons.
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
  const nextLesson = index < LESSONS.length - 1 ? LESSONS[index + 1] : null
  const record = lessons[lesson.id] ?? {}
  const letterDone = Boolean(record.letterDone)
  const wordsDone = Boolean(record.wordsDone)
  const complete = isLessonComplete(record)
  const isWords = mode === 'words'
  const railMode = isWords ? 'words' : 'letter'

  const letterDoneActions = !wordsDone ? (
    <Link to={`/learn/${lesson.id}/words`} className="btn btn--primary btn--sm">
      Words with <span lang="ko">{lesson.jamo}</span>
      <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
    </Link>
  ) : nextLesson ? (
    <Link to={`/learn/${nextLesson.id}`} className="btn btn--primary btn--sm">
      Next <span lang="ko">{nextLesson.jamo}</span> {nextLesson.romanName}
      <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
    </Link>
  ) : (
    <Link to="/learn" className="btn btn--primary btn--sm">
      Course map
      <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
    </Link>
  )

  const wordsDoneActions = !letterDone ? (
    <Link to={`/learn/${lesson.id}`} className="btn btn--primary btn--sm">
      <ArrowLeft size={15} strokeWidth={2.2} aria-hidden="true" />
      Letter <span lang="ko">{lesson.jamo}</span>
    </Link>
  ) : null

  return (
    <div className={`lesson-page lesson-page--${mode} tone-${unit.tone}`}>
      <div className="container">
        <div className="lesson-topline">
          <Link to="/learn" className="lesson-back">
            <ArrowLeft size={15} strokeWidth={2.2} aria-hidden="true" />
            Course map
          </Link>

          <nav className="lesson-tabs" aria-label="Lesson pages">
            <Link
              to={`/learn/${lesson.id}`}
              className={`lesson-tab${!isWords ? ' is-active' : ''}${letterDone ? ' is-done' : ''}`}
              aria-current={!isWords ? 'page' : undefined}
            >
              Letter
              {letterDone && <Check size={13} strokeWidth={2.8} aria-hidden="true" />}
            </Link>
            <Link
              to={`/learn/${lesson.id}/words`}
              className={`lesson-tab${isWords ? ' is-active' : ''}${wordsDone ? ' is-done' : ''}`}
              aria-current={isWords ? 'page' : undefined}
            >
              Words
              {wordsDone && <Check size={13} strokeWidth={2.8} aria-hidden="true" />}
            </Link>
          </nav>
        </div>

        <div className="lesson-layout">
          <LessonRail activeId={lesson.id} lessons={lessons} mode={railMode} />

          <div className="lesson-main">
            <LessonRail
              activeId={lesson.id}
              lessons={lessons}
              variant="mobile"
              mode={railMode}
            />

            {!isWords ? (
              <article className="letter-page" aria-label={`${lesson.romanName} letter lesson`}>
                <header className="letter-brief">
                  <div className="letter-brief-tile" aria-hidden="true">
                    <span lang="ko">{lesson.jamo}</span>
                  </div>
                  <div className="letter-brief-copy">
                    <h1>
                      {lesson.romanName}
                      <span className="letter-brief-ipa">{lesson.ipa}</span>
                    </h1>
                    <p className="letter-brief-sound">{lesson.sound}</p>
                  </div>
                  <HintToggle showHints={showHints} onToggle={toggleHints} />
                </header>

                <TypingTrainer
                  key={`${lesson.id}-letter`}
                  kind="letter"
                  title={`Letter drill — ${lesson.jamo}`}
                  items={letterItems}
                  showHints={showHints}
                  onComplete={handleLessonComplete('letter', lesson.id)}
                  minimal
                  showStats={false}
                  autoFocus
                  doneActions={letterDoneActions}
                />
              </article>
            ) : (
              <article className="words-page" aria-label={`Words with ${lesson.jamo}`}>
                <header className="letter-brief letter-brief--words">
                  <div className="letter-brief-tile" aria-hidden="true">
                    <span lang="ko">{lesson.jamo}</span>
                  </div>
                  <div className="letter-brief-copy">
                    <h1>
                      Words with{' '}
                      <span className="letter-brief-jamo" lang="ko">
                        {lesson.jamo}
                      </span>
                    </h1>
                    <p className="letter-brief-sound">
                      Four words that use {lesson.romanName} ({lesson.ipa}) — read each meaning,
                      then type the word.
                    </p>
                  </div>
                  <HintToggle showHints={showHints} onToggle={toggleHints} />
                </header>

                <TypingTrainer
                  key={`${lesson.id}-words`}
                  kind="words"
                  title={`Word drill — ${lesson.jamo} in real words`}
                  items={wordItems}
                  showHints={showHints}
                  onComplete={handleLessonComplete('words', lesson.id)}
                  minimal
                  autoFocus
                  doneActions={wordsDoneActions}
                />

                {complete && (
                  <div className="lesson-complete" role="status">
                    <span className="lesson-complete-icon" aria-hidden="true">
                      <Check size={22} strokeWidth={2.6} />
                    </span>
                    <div className="lesson-complete-copy">
                      <strong>
                        Lesson complete — <span lang="ko">{lesson.jamo}</span>
                      </strong>
                      <p>
                        {record.bestKpm
                          ? `Best word run: ${record.bestKpm} keys/min`
                          : 'Both drills finished'}
                        {record.bestAccuracy
                          ? ` at ${record.bestAccuracy}% accuracy.`
                          : '.'}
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
              </article>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
