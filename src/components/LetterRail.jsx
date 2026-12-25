import { Link } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import { GROUPS, GROUP_LETTERS, LETTER_BY_ID } from '../data/letters.js'

/** Route for a letter page in one of the three modes: overview, letter, words. */
export function letterPath(id, mode = 'overview') {
  if (mode === 'words') return `/letters/${id}/words`
  if (mode === 'letter') return `/letters/${id}/letter`
  return `/letters/${id}`
}

function RailGroups({ activeId, mode }) {
  return (
    <>
      {GROUPS.map((group) => (
        <section className={`rail-group group-${group.id}`} key={group.id}>
          <h3 className="rail-label">{group.label}</h3>
          <div className="rail-tile-grid">
            {GROUP_LETTERS[group.id].map((letter) => {
              const isActive = letter.id === activeId
              return (
                <Link
                  to={letterPath(letter.id, mode)}
                  className={`rail-tile${isActive ? ' is-active' : ''}`}
                  key={letter.id}
                  aria-current={isActive ? 'page' : undefined}
                  aria-label={`${letter.jamo} ${letter.romanName}`}
                >
                  <span lang="ko">{letter.jamo}</span>
                </Link>
              )
            })}
          </div>
        </section>
      ))}
    </>
  )
}

export default function LetterRail({ activeId, variant = 'rail', mode = 'overview' }) {
  const activeLetter = activeId ? LETTER_BY_ID[activeId] : null

  if (variant === 'mobile') {
    return (
      <details className="rail-out">
        <summary className="rail-out-summary">
          <span className="rail-out-label">
            Letters
            {activeLetter && (
              <span className="rail-out-current">
                <span lang="ko">{activeLetter.jamo}</span> {activeLetter.romanName}
              </span>
            )}
          </span>
          <ChevronDown size={16} strokeWidth={2.2} aria-hidden="true" />
        </summary>
        <div className="rail-out-body">
          <RailGroups activeId={activeId} mode={mode} />
        </div>
      </details>
    )
  }

  return (
    <aside className="letter-rail" aria-label="Letters">
      <div className="letter-rail-inner">
        <RailGroups activeId={activeId} mode={mode} />
      </div>
    </aside>
  )
}
