import { Link } from 'react-router-dom'
import '../styles/home.css'

const KEY_ROWS = [
  [
    ['q', 'ㅂ'],
    ['w', 'ㅈ'],
    ['e', 'ㄷ'],
    ['r', 'ㄱ'],
    ['t', 'ㅅ'],
    ['y', 'ㅛ'],
    ['u', 'ㅕ'],
    ['i', 'ㅑ'],
    ['o', 'ㅐ'],
    ['p', 'ㅔ'],
  ],
  [
    ['a', 'ㅁ'],
    ['s', 'ㄴ'],
    ['d', 'ㅇ'],
    ['f', 'ㄹ'],
    ['g', 'ㅎ'],
    ['h', 'ㅗ'],
    ['j', 'ㅓ'],
    ['k', 'ㅏ'],
    ['l', 'ㅣ'],
  ],
  [
    ['z', 'ㅋ'],
    ['x', 'ㅌ'],
    ['c', 'ㅊ'],
    ['v', 'ㅍ'],
    ['b', 'ㅠ'],
    ['n', 'ㅜ'],
    ['m', 'ㅡ'],
  ],
]

const HIGHLIGHTED = new Set(['g', 'k', 's', 'r', 'm', 'l'])

function MagnifierVisual() {
  return (
    <div className="home-visual" aria-hidden="true">
      <svg className="magnifier-art" viewBox="0 0 340 250" role="presentation">
        <line
          x1="222"
          y1="158"
          x2="296"
          y2="222"
          className="magnifier-handle"
          strokeLinecap="round"
        />
        <line
          x1="219"
          y1="155"
          x2="232"
          y2="166"
          className="magnifier-collar"
          strokeLinecap="round"
        />
        <circle cx="158" cy="102" r="82" className="magnifier-glass" />
        <circle cx="158" cy="102" r="82" className="magnifier-rim" />
        <text x="158" y="126" textAnchor="middle" className="magnifier-char" lang="ko">
          씨
        </text>
      </svg>
    </div>
  )
}

function KeyboardVisual() {
  return (
    <div className="home-visual home-visual--keyboard" aria-hidden="true">
      <div className="input-demo">
        <span className="input-demo-keys">gks rml</span>
        <span className="input-demo-arrow">→</span>
        <span className="input-demo-result" lang="ko">
          한글
        </span>
      </div>

      <div className="mini-kbd">
        {KEY_ROWS.map((row, rowIndex) => (
          <div className="mini-kbd-row" key={rowIndex}>
            {row.map(([latin, jamo]) => (
              <span
                className={`mini-key${HIGHLIGHTED.has(latin) ? ' is-active' : ''}`}
                key={latin}
              >
                <span className="mini-key-latin">{latin}</span>
                <span className="mini-key-jamo" lang="ko">
                  {jamo}
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function HomePage() {
  return (
    <section className="home" aria-label="Jamo">
      <h1 className="sr-only">Jamo — Hangul trainer</h1>
      <div className="container home-grid">
        <Link to="/learn" className="home-tile">
          <MagnifierVisual />
          <span className="home-tile-label">Learn Hangul</span>
        </Link>

        <Link to="/practice" className="home-tile">
          <KeyboardVisual />
          <span className="home-tile-label">Hangul input</span>
        </Link>
      </div>
    </section>
  )
}
