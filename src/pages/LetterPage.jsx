import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Eye, EyeOff } from 'lucide-react'
import { LETTERS, LETTER_BY_ID, LETTER_INDEX_BY_ID } from '../data/letters.js'
import { makeLetterDrill, makeWordDrill } from '../lib/typing.js'
import LetterRail from '../components/LetterRail.jsx'
import TypingTrainer from '../components/TypingTrainer.jsx'
import '../styles/letters.css'

const HINTS_STORAGE_KEY = 'jamo:hints:v1'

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

export default function LetterPage({ mode = 'letter' }) {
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
  const isWords = mode === 'words'
  const kindWord = letter.kind === 'consonant' ? 'Consonant' : 'Vowel'

  const doneActions = isWords ? (
    nextLetter ? (
      <Link to={`/letters/${nextLetter.id}`} className="btn btn--primary btn--sm">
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
    <Link to={`/letters/${letter.id}/words`} className="btn btn--primary btn--sm">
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
            <Link
              to={`/letters/${letter.id}`}
              className={`mode-tab${!isWords ? ' is-active' : ''}`}
              aria-current={!isWords ? 'page' : undefined}
            >
              Letter
            </Link>
            <Link
              to={`/letters/${letter.id}/words`}
              className={`mode-tab${isWords ? ' is-active' : ''}`}
              aria-current={isWords ? 'page' : undefined}
            >
              Words
            </Link>
          </nav>
        </div>

        <div className="letter-layout">
          <LetterRail activeId={letter.id} mode={mode} />

          <div className="letter-main">
            <LetterRail activeId={letter.id} variant="mobile" mode={mode} />

            <article className="type-page" aria-label={isWords ? `Words with ${letter.jamo}` : `Type ${letter.jamo}`}>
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
          </div>
        </div>
      </div>
    </div>
  )
}
