import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Keyboard } from 'lucide-react'
import { LETTERS, LETTER_BY_ID, LETTER_INDEX_BY_ID } from '../data/letters.js'
import LetterRail from '../components/LetterRail.jsx'
import '../styles/letters.css'

const POSITION_LABELS = {
  initial: 'Start of a syllable',
  medial: 'Middle of a syllable',
  final: 'End of a syllable',
}

function LetterOverview({ letter }) {
  const kindWord = letter.kind === 'consonant' ? 'Consonant' : 'Vowel'
  const positions = letter.positions.map((position) => POSITION_LABELS[position]).join(' · ')

  return (
    <article className="letter-overview" aria-label={`${letter.jamo} ${letter.romanName}`}>
      <header className="hero">
        <div className="hero-tile" aria-hidden="true">
          <span lang="ko">{letter.jamo}</span>
        </div>
        <div className="hero-info">
          <p className="hero-kind">{kindWord}</p>
          <h1 className="hero-title">
            {letter.name && (
              <span className="hero-name" lang="ko">
                {letter.name}
              </span>
            )}
            <span className="hero-roman">{letter.romanName}</span>
            <span className="hero-ipa">{letter.ipa}</span>
          </h1>
          <p className="hero-sound">{letter.sound}</p>
        </div>
      </header>

      <dl className="facts">
        <div className="fact">
          <dt>Type</dt>
          <dd>{kindWord}</dd>
        </div>
        <div className="fact">
          <dt>Name</dt>
          <dd>
            {letter.name ? (
              <>
                <span lang="ko">{letter.name}</span> · {letter.romanName}
              </>
            ) : (
              '— no separate name'
            )}
          </dd>
        </div>
        <div className="fact">
          <dt>Sound</dt>
          <dd>
            {letter.roman} <span className="fact-ipa">{letter.ipa}</span>
          </dd>
        </div>
        <div className="fact">
          <dt>In a syllable</dt>
          <dd>{positions}</dd>
        </div>
      </dl>

      <p className="overview-note">{letter.note}</p>

      <section className="examples" aria-label="Examples">
        <div className="example-col">
          <h2 className="example-heading">Words</h2>
          <ul className="word-list">
            {letter.words.map((word) => (
              <li className="word-item" key={word.ko}>
                <span className="word-ko" lang="ko">
                  {word.ko}
                </span>
                <span className="word-en">{word.en}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="example-col">
          <h2 className="example-heading">Sentences</h2>
          <ul className="sentence-list">
            {letter.sentences.map((sentence) => (
              <li className="sentence-item" key={sentence.ko}>
                <span className="sentence-ko" lang="ko">
                  {sentence.ko}
                </span>
                <span className="sentence-en">{sentence.en}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="practice-entry" aria-label="Practice this letter">
        <Link className="practice-card" to={`/practice/${letter.id}`}>
          <span className="practice-card-body">
            <span className="practice-card-title">Practice</span>
            <span className="practice-card-text">
              One longer mixed workout — the letter, syllables, words, syllable pairs, and
              single-letter recall checks of the same letter with the keyboard hidden.
            </span>
          </span>
          <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
        </Link>
      </section>
    </article>
  )
}

export default function LetterPage() {
  const { letterId } = useParams()
  const letter = LETTER_BY_ID[letterId]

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

  return (
    <div className={`letter-page group-${letter.group} letter-page--overview`}>
      <div className="container">
        <div className="letter-topline">
          <Link to="/letters" className="back-link">
            <ArrowLeft size={15} strokeWidth={2.2} aria-hidden="true" />
            All letters
          </Link>
          <Link to={`/practice/${letter.id}`} className="btn btn--primary btn--sm">
            <Keyboard size={15} strokeWidth={2.2} aria-hidden="true" />
            Practice
          </Link>
        </div>

        <div className="letter-layout">
          <LetterRail activeId={letter.id} />

          <div className="letter-main">
            <LetterRail activeId={letter.id} variant="mobile" />

            <LetterOverview letter={letter} />

            {nextLetter && (
              <div className="letter-next">
                <Link to={`/letters/${nextLetter.id}`} className="btn btn--secondary btn--sm">
                  Next <span lang="ko">{nextLetter.jamo}</span> {nextLetter.romanName}
                  <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
