import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, RotateCcw } from 'lucide-react'
import {
  LESSONS,
  LESSON_INDEX_BY_ID,
  UNITS,
  UNIT_LESSONS,
} from '../data/lessons.js'
import { formatKeySequence, keysForText } from '../lib/typing.js'
import { isLessonComplete, useLearnProgress } from '../hooks/useLearnProgress.js'
import '../styles/learn.css'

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

  return (
    <div className="learn-home">
      <section className="learn-overview" aria-labelledby="learn-title">
        <div className="container">
          <div className="learn-overview-head">
            <h1 id="learn-title" className="learn-title">
              Learn Hangul
            </h1>
            <Link to={`/learn/${nextLesson.id}`} className="btn btn--primary">
              {completedCount >= LESSONS.length ? 'Review' : 'Continue'}{' '}
              <span lang="ko">{nextLesson.jamo}</span> {nextLesson.romanName}
              <ArrowRight size={17} strokeWidth={2.2} aria-hidden="true" />
            </Link>
          </div>

          <div className="learn-progress-line">
            <span className="learn-progress-count">
              {completedCount} / {LESSONS.length}
            </span>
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
          </div>
        </div>
      </section>

      <section className="learn-course" id="course-map" aria-labelledby="course-title">
        <div className="container">
          <div className="course-head">
            <h2 id="course-title">Lessons</h2>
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
              <section
                className={`unit-block tone-${unit.tone}`}
                key={unit.id}
                aria-labelledby={`unit-${unit.id}`}
              >
                <header className="unit-head">
                  <span className="unit-number" aria-hidden="true">
                    {String(unit.number).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 id={`unit-${unit.id}`}>{unit.title}</h3>
                    <p className="unit-keys">{unit.keys}</p>
                  </div>
                </header>

                <div className="lesson-grid">
                  {UNIT_LESSONS[unit.id].map((lesson) => (
                    <div className="lesson-grid-cell" key={lesson.id}>
                      <CourseLessonCard lesson={lesson} lessons={lessons} />
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <div className="course-foot">
            <p>Progress is stored in this browser only.</p>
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
