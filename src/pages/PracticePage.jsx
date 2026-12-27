import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Trophy } from 'lucide-react'
import { LETTERS, LETTER_BY_ID, LETTER_INDEX_BY_ID } from '../data/letters.js'
import { makeLetterWorkout } from '../lib/typing.js'
import { getLetterProgress, loadProgress, recordWorkout } from '../lib/progress.js'
import TypingTrainer from '../components/TypingTrainer.jsx'
import '../styles/practice.css'

// The workout queue is built once per letter and round, so saving a finished
// session updates progress and best scores without reshuffling that workout.
function createSession(letter, progress = loadProgress(), round = 0) {
  const items = letter ? makeLetterWorkout(letter, round) : []
  return { letterKey: letter?.id ?? '', progress, round, items }
}

export default function PracticePage() {
  const { letterId } = useParams()
  const letter = LETTER_BY_ID[letterId]
  const letterKey = letter?.id ?? ''
  const [session, setSession] = useState(() => createSession(letter))

  let active = session
  if (session.letterKey !== letterKey) {
    active = createSession(letter, session.progress)
    setSession(active)
  }

  const handleComplete = (stats, { keyLog }) => {
    if (!letter) return
    setSession((current) =>
      current.letterKey !== letter.id
        ? current
        : {
            ...current,
            progress: recordWorkout(current.progress, {
              letterId: letter.id,
              stats,
              keyLog,
            }),
          },
    )
  }

  const handleRestart = () => {
    if (!letter) return
    setSession((current) => {
      if (current.letterKey !== letter.id) return current
      const round = current.round + 1
      return {
        ...current,
        round,
        items: makeLetterWorkout(letter, round),
      }
    })
  }

  if (!letter) {
    return (
      <section className="page">
        <div className="container page-inner">
          <p className="page-code">404</p>
          <h1>Letter not found</h1>
          <p className="page-lede">This address doesn&apos;t match one of the 40 Hangul letters.</p>
          <div className="page-actions">
            <Link to="/letters" className="btn btn--primary">
              <ArrowLeft size={17} strokeWidth={2.2} aria-hidden="true" />
              All letters
            </Link>
          </div>
        </div>
      </section>
    )
  }

  const index = LETTER_INDEX_BY_ID[letter.id]
  const nextLetter = index < LETTERS.length - 1 ? LETTERS[index + 1] : null
  const letterProgress = getLetterProgress(active.progress, letter.id)
  const bestKpm = letterProgress?.bestKpm ?? null

  const doneActions = nextLetter ? (
    <Link to={`/practice/${nextLetter.id}`} className="btn btn--primary btn--sm">
      Next <span lang="ko">{nextLetter.jamo}</span> {nextLetter.romanName}
      <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
    </Link>
  ) : (
    <Link to="/letters" className="btn btn--primary btn--sm">
      All letters
      <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
    </Link>
  )

  return (
    <div className={`practice-page group-${letter.group}`}>
      <div className="container practice-container">
        <div className="practice-topline">
          <Link to={`/letters/${letter.id}`} className="back-link">
            <ArrowLeft size={15} strokeWidth={2.2} aria-hidden="true" />
            {letter.jamo} {letter.romanName}
          </Link>
        </div>

        <header className="practice-brief">
          <div className="practice-brief-tile" aria-hidden="true">
            <span lang="ko">{letter.jamo}</span>
          </div>
          <div className="practice-brief-copy">
            <h1 className="practice-brief-title">
              Practice <span lang="ko">{letter.jamo}</span>
            </h1>
            {bestKpm != null && bestKpm > 0 && (
              <p className="practice-brief-best">
                <Trophy size={13} strokeWidth={2.2} aria-hidden="true" />
                Best <strong>{bestKpm}</strong> KPM
              </p>
            )}
          </div>
        </header>

        <TypingTrainer
          key={letter.id}
          title={`Practice — ${letter.jamo}`}
          items={active.items}
          autoFocus
          doneActions={doneActions}
          onComplete={handleComplete}
          onRestart={handleRestart}
        />
      </div>
    </div>
  )
}
