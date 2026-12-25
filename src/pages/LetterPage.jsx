import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Eye, EyeOff } from 'lucide-react'
import { LETTERS, LETTER_BY_ID, LETTER_INDEX_BY_ID } from '../data/letters.js'
import { makeLetterDrill, makeWordDrill } from '../lib/typing.js'
import LetterRail, { letterPath } from '../components/LetterRail.jsx'
import TypingTrainer from '../components/TypingTrainer.jsx'
import '../styles/letters.css'

const HINTS_STORAGE_KEY = 'jamo:hints:v1'

const MODE_TABS = [
  { mode: 'overview', label: 'Overview' },
  { mode: 'letter', label: 'Letters' },
  { mode: 'words', label: 'Words' },
]

const POSITION_LABELS = {
  initial: 'Start of a syllable',
  medial: 'Middle of a syllable',
  final: 'End of a syllable',
}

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
        {showHints ? <Eye size={16} strokeWidth={2.1} /> : <EyeOff size={16} strokeWidth={2.1} />}
      </span>
      <span className="hint-toggle-copy">
        {showHints ? 'Key hints on' : 'Key hints off'}
      </span>
      <span className="hint-toggle-switch" aria-hidden="true">
        <span />
      </span>
    </button>
  )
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
        <Link className="practice-card" to={letterPath(letter.id, 'letter')}>
          <span className="practice-card-body">
            <span className="practice-card-title">Letter practice</span>
            <span className="practice-card-text">
              Type <span lang="ko">{letter.jamo}</span> over and over to build the finger habit.
            </span>
          </span>
          <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
        </Link>
        <Link className="practice-card" to={letterPath(letter.id, 'words')}>
          <span className="practice-card-body">
            <span className="practice-card-title">Word practice</span>
            <span className="practice-card-text">
              Type {letter.words.length} words that use <span lang="ko">{letter.jamo}</span>.
            </span>
          </span>
          <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
        </Link>
      </section>
    </article>
  )
}

export default function LetterPage({ mode = 'overview' }) {
  const { letterId } = useParams()
  const letter = LETTER_BY_ID[letterId]
  const [showHints, setShowHints] = useState(readHintsPreference)

  const letterItems = useMemo(() => (letter ? makeLetterDrill(letter) : []), [letter])
  const wordItems = useMemo(() => (letter ? makeWordDrill(letter) : []), [letter])

  const toggleHints = () => {
    setShowHints((previous) => {
      const next = !previous
      saveHintsPreference(next)
      return next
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
  const isOverview = mode === 'overview'
  const isWords = mode === 'words'
  const kindWord = letter.kind === 'consonant' ? 'Consonant' : 'Vowel'

  const doneActions = isWords ? (
    nextLetter ? (
      <Link to={letterPath(nextLetter.id, 'overview')} className="btn btn--primary btn--sm">
        Next <span lang="ko">{nextLetter.jamo}</span> {nextLetter.romanName}
        <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
      </Link>
    ) : (
      <Link to="/letters" className="btn btn--primary btn--sm">
        All letters
        <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
      </Link>
    )
  ) : (
    <Link to={letterPath(letter.id, 'words')} className="btn btn--primary btn--sm">
      Words with <span lang="ko">{letter.jamo}</span>
      <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
    </Link>
  )

  return (
    <div className={`letter-page group-${letter.group} letter-page--${mode}`}>
      <div className="container">
        <div className="letter-topline">
          <Link to="/letters" className="back-link">
            <ArrowLeft size={15} strokeWidth={2.2} aria-hidden="true" />
            All letters
          </Link>

          <nav className="mode-tabs" aria-label="Letter pages">
            {MODE_TABS.map((tab) => (
              <Link
                key={tab.mode}
                to={letterPath(letter.id, tab.mode)}
                className={`mode-tab${mode === tab.mode ? ' is-active' : ''}`}
                aria-current={mode === tab.mode ? 'page' : undefined}
              >
                {tab.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="letter-layout">
          <LetterRail activeId={letter.id} mode={mode} />

          <div className="letter-main">
            <LetterRail activeId={letter.id} variant="mobile" mode={mode} />

            {isOverview ? (
              <LetterOverview letter={letter} />
            ) : (
              <article
                className="type-page"
                aria-label={isWords ? `Words with ${letter.jamo}` : `Type ${letter.jamo}`}
              >
                <header className="brief">
                  <div className="brief-tile" aria-hidden="true">
                    <span lang="ko">{letter.jamo}</span>
                  </div>
                  <div className="brief-copy">
                    <h1>
                      {isWords ? (
                        <>
                          Words with{' '}
                          <span className="brief-jamo" lang="ko">
                            {letter.jamo}
                          </span>
                        </>
                      ) : (
                        <>
                          {letter.romanName}
                          <span className="brief-ipa">{letter.ipa}</span>
                        </>
                      )}
                    </h1>
                    <p className="brief-sound">
                      {isWords ? (
                        <>
                          {letter.words.length} words with{' '}
                          <span className="brief-ko" lang="ko">
                            {letter.jamo}
                          </span>{' '}
                          — type each one.
                        </>
                      ) : (
                        <>
                          <span className="brief-kind">{kindWord}</span>
                          <span className="brief-ko" lang="ko">
                            {letter.name}
                          </span>
                          {' — '}
                          {letter.sound}
                        </>
                      )}
                    </p>
                  </div>
                  <HintToggle showHints={showHints} onToggle={toggleHints} />
                </header>

                <TypingTrainer
                  key={`${letter.id}-${mode}`}
                  kind={mode}
                  title={isWords ? `Word drill — ${letter.jamo}` : `Letter drill — ${letter.jamo}`}
                  items={isWords ? wordItems : letterItems}
                  showHints={showHints}
                  autoFocus
                  doneActions={doneActions}
                />
              </article>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
