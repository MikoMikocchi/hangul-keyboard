import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { LETTERS, LETTER_BY_ID, LETTER_INDEX_BY_ID } from '../data/letters.js'
import { makeLetterDrill } from '../lib/typing.js'
import TypingTrainer from '../components/TypingTrainer.jsx'
import '../styles/practice.css'

export default function PracticePage() {
  const { letterId } = useParams()
  const letter = LETTER_BY_ID[letterId]
  const items = useMemo(() => (letter ? makeLetterDrill(letter) : []), [letter])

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
  const kindWord = letter.kind === 'consonant' ? 'Consonant' : 'Vowel'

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
            Overview
          </Link>
          <Link to="/letters" className="back-link">
            All letters
          </Link>
        </div>

        <header className="practice-brief">
          <div className="practice-brief-tile" aria-hidden="true">
            <span lang="ko">{letter.jamo}</span>
          </div>
          <div className="practice-brief-copy">
            <p className="practice-brief-kicker">
              {kindWord}
              {letter.name && (
                <>
                  {' · '}
                  <span lang="ko">{letter.name}</span>
                </>
              )}
              {' · '}
              <span className="practice-brief-ipa">{letter.ipa}</span>
            </p>
            <h1 className="practice-brief-title">
              Practice <span lang="ko">{letter.jamo}</span>{' '}
              <span className="practice-brief-roman">{letter.romanName}</span>
            </h1>
          </div>
          <p className="practice-brief-sound">{letter.sound}</p>
        </header>

        <TypingTrainer
          key={letter.id}
          title={`Practice — ${letter.jamo}`}
          items={items}
          autoFocus
          doneActions={doneActions}
        />
      </div>
    </div>
  )
}
