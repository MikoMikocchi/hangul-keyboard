import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Layers, Trophy } from 'lucide-react'
import { LETTERS, LETTER_BY_ID, LETTER_INDEX_BY_ID } from '../data/letters.js'
import { makeGeneralWorkout, makeLetterWorkout } from '../lib/typing.js'
import { getLetterProgress, loadProgress, recordWorkout } from '../lib/progress.js'
import TypingTrainer from '../components/TypingTrainer.jsx'
import '../styles/practice.css'

const GENERAL_KEY = 'general'

// The workout queue is built once per mode/letter and round, so saving a
// finished session updates progress and best scores without reshuffling.
function createSession(letterKey, letter, progress = loadProgress(), round = 0) {
  let items = []
  if (letterKey === GENERAL_KEY) items = makeGeneralWorkout(round)
  else if (letter) items = makeLetterWorkout(letter, round)
  return { letterKey, progress, round, items }
}

export default function PracticePage() {
  const { letterId } = useParams()
  const isGeneral = !letterId
  const letter = isGeneral ? null : LETTER_BY_ID[letterId]
  const sessionKey = isGeneral ? GENERAL_KEY : (letter?.id ?? 'missing')
  const [session, setSession] = useState(() => createSession(sessionKey, letter))

  let active = session
  if (session.letterKey !== sessionKey) {
    active = createSession(sessionKey, letter, session.progress)
    setSession(active)
  }

  const handleComplete = (stats, { keyLog }) => {
    if (sessionKey === 'missing') return
    setSession((current) =>
      current.letterKey !== sessionKey
        ? current
        : {
            ...current,
            progress: recordWorkout(current.progress, {
              letterId: sessionKey,
              stats,
              keyLog,
            }),
          },
    )
  }

  const handleRestart = () => {
    if (sessionKey === 'missing') return
    setSession((current) => {
      if (current.letterKey !== sessionKey) return current
      const round = current.round + 1
      const items =
        sessionKey === GENERAL_KEY
          ? makeGeneralWorkout(round)
          : makeLetterWorkout(letter, round)
      return { ...current, round, items }
    })
  }

  if (!isGeneral && !letter) {
    return (
      <section className="page">
        <div className="container page-inner">
          <p className="page-code">404</p>
          <h1>Letter not found</h1>
          <p className="page-lede">This address doesn&apos;t match one of the 40 Hangul letters.</p>
          <div className="page-actions">
            <Link to="/letters" className="btn btn--primary">
              <ArrowLeft size={17} strokeWidth={2.2} aria-hidden="true" />
              All lessons
            </Link>
          </div>
        </div>
      </section>
    )
  }

  const bestKpm = getLetterProgress(active.progress, sessionKey)?.bestKpm ?? null

  if (isGeneral) {
    return (
      <div className="practice-page practice-page--general">
        <div className="container practice-container">
          <div className="practice-topline">
            <Link to="/" className="back-link">
              <ArrowLeft size={15} strokeWidth={2.2} aria-hidden="true" />
              Home
            </Link>
          </div>

          <header className="practice-brief">
            <div className="practice-brief-tile" aria-hidden="true">
              <Layers size={34} strokeWidth={2.1} />
            </div>
            <div className="practice-brief-copy">
              <h1 className="practice-brief-title">General practice</h1>
              {bestKpm != null && bestKpm > 0 && (
                <p className="practice-brief-best">
                  <Trophy size={13} strokeWidth={2.2} aria-hidden="true" />
                  Best <strong>{bestKpm}</strong> KPM
                </p>
              )}
            </div>
          </header>

          <TypingTrainer
            key={GENERAL_KEY}
            kind="general"
            title="General practice"
            items={active.items}
            autoFocus
            doneActions={
              <Link to="/letters" className="btn btn--primary btn--sm">
                <ArrowLeft size={15} strokeWidth={2.2} aria-hidden="true" />
                Lessons
              </Link>
            }
            onComplete={handleComplete}
            onRestart={handleRestart}
          />
        </div>
      </div>
    )
  }

  const nextLetter =
    LETTER_INDEX_BY_ID[letter.id] < LETTERS.length - 1
      ? LETTERS[LETTER_INDEX_BY_ID[letter.id] + 1]
      : null

  const doneActions = nextLetter ? (
    <Link to={`/practice/${nextLetter.id}`} className="btn btn--primary btn--sm">
      Next <span lang="ko">{nextLetter.jamo}</span> {nextLetter.romanName}
      <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
    </Link>
  ) : (
    <Link to="/letters" className="btn btn--primary btn--sm">
      All lessons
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
