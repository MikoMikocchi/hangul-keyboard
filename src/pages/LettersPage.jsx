import { Link } from 'react-router-dom'
import { GROUPS, GROUP_LETTERS } from '../data/letters.js'
import { formatKeySequence, keysForText } from '../lib/typing.js'
import '../styles/letters.css'

export default function LettersPage() {
  return (
    <section className="letters-page">
      <div className="container">
        <h1 className="page-title">Letters</h1>

        {GROUPS.map((group) => (
          <section
            className={`letter-group group-${group.id}`}
            key={group.id}
            aria-label={`${group.label} letters`}
          >
            <h2 className="group-label">{group.label}</h2>
            <div className="letter-grid">
              {GROUP_LETTERS[group.id].map((letter) => (
                <Link to={`/letters/${letter.id}`} className="letter-cell" key={letter.id}>
                  <span className="cell-jamo" lang="ko">
                    {letter.jamo}
                  </span>
                  <span className="cell-name">{letter.romanName}</span>
                  <span className="cell-key" aria-hidden="true">
                    {formatKeySequence(keysForText(letter.jamo))}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  )
}
