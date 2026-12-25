import { Link } from 'react-router-dom'
import { Check, ChevronDown } from 'lucide-react'
import { LESSONS, UNITS, UNIT_LESSONS, UNIT_BY_ID } from '../data/lessons.js'
import { isLessonComplete } from '../hooks/useLearnProgress.js'

function OutlineGroups({ activeId, lessons, mode }) {
  const suffix = mode === 'words' ? '/words' : ''
  return (
    <div className="outline-groups">
      {UNITS.map((unit) => (
        <section className={`outline-unit tone-${unit.tone}`} key={unit.id}>
          <h3 className="outline-unit-title">
            <span className="outline-unit-dot" aria-hidden="true" />
            {unit.number}. {unit.title}
          </h3>
          <ul className="outline-list">
            {UNIT_LESSONS[unit.id].map((lesson) => {
              const record = lessons[lesson.id]
              const done = isLessonComplete(record)
              const started = !done && Boolean(record?.letterDone || record?.wordsDone)
              const isActive = lesson.id === activeId
              return (
                <li key={lesson.id}>
                  <Link
                    to={`/learn/${lesson.id}${suffix}`}
                    className={`outline-link${isActive ? ' is-active' : ''}${done ? ' is-done' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <span className="outline-jamo" lang="ko">
                      {lesson.jamo}
                    </span>
                    <span className="outline-name">{lesson.romanName}</span>
                    <span className="outline-status" aria-label={done ? 'Complete' : started ? 'In progress' : undefined}>
                      {done ? (
                        <Check size={14} strokeWidth={2.6} aria-hidden="true" />
                      ) : started ? (
                        <span className="outline-progress-dot" aria-hidden="true" />
                      ) : null}
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </section>
      ))}
    </div>
  )
}

export default function LessonRail({ activeId, lessons, variant = 'rail', mode = 'letter' }) {
  const activeLesson = LESSONS.find((lesson) => lesson.id === activeId)
  const activeUnit = activeLesson ? UNIT_BY_ID[activeLesson.unit] : null
  const completed = LESSONS.filter((lesson) => isLessonComplete(lessons[lesson.id])).length
  const percent = Math.round((completed / LESSONS.length) * 100)

  if (variant === 'mobile') {
    return (
      <details className="outline-mobile">
        <summary className="outline-mobile-summary">
          <span className="outline-mobile-label">
            <span className="outline-mobile-eyebrow">Course outline</span>
            <span className="outline-mobile-current">
              {activeUnit?.number}. {activeUnit?.title} · <span lang="ko">{activeLesson?.jamo}</span>{' '}
              {activeLesson?.romanName}
            </span>
          </span>
          <span className="outline-mobile-side">
            <span className="outline-mobile-count">
              {completed} / {LESSONS.length}
            </span>
            <ChevronDown size={18} strokeWidth={2.2} aria-hidden="true" />
          </span>
        </summary>
        <div className="outline-mobile-body">
          <OutlineGroups activeId={activeId} lessons={lessons} mode={mode} />
        </div>
      </details>
    )
  }

  return (
    <aside className="lesson-rail" aria-label="Course outline">
      <div className="rail-card">
        <div className="rail-head">
          <div>
            <p className="rail-eyebrow">Course outline</p>
            <p className="rail-title">40 letters, one path</p>
          </div>
          <span className="rail-count">
            {completed}/{LESSONS.length}
          </span>
        </div>
        <div
          className="rail-progress"
          role="progressbar"
          aria-label="Course progress"
          aria-valuemin={0}
          aria-valuemax={LESSONS.length}
          aria-valuenow={completed}
        >
          <span style={{ width: `${percent}%` }} />
        </div>
        <nav aria-label="Lessons">
          <OutlineGroups activeId={activeId} lessons={lessons} mode={mode} />
        </nav>
      </div>
    </aside>
  )
}
