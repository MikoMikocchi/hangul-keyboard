import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import '../styles/page.css'

const CONTENT = {
  learn: {
    title: 'Learn Hangul',
    lede: 'A guided tutorial is coming next. It will cover the 24 Hangul letters, how they stack into syllable blocks, and your first Korean words, one short lesson at a time.',
    planTitle: 'Planned lessons',
    plan: [
      'The 24 letters, grouped by shape and sound',
      'Vowels and consonants on your QWERTY keys',
      'How jamo stack into syllable blocks',
      'Batchim: the consonants that land at the bottom',
      'Reading and typing your first words',
    ],
    otherLabel: 'Start typing instead',
    otherTo: '/practice',
  },
  practice: {
    title: 'Typing trainer',
    lede: 'The full typing trainer is coming next. It will drill the standard Dubeolsik layout row by row, give instant feedback on every key, and track your accuracy and speed.',
    planTitle: 'Planned drills',
    plan: [
      'Home row first: ㅁ ㄴ ㅇ ㄹ and friends',
      'Upper and lower rows, one finger at a time',
      'Syllable drills with live key feedback',
      'Real words and short phrases',
      'Timed runs with WPM and accuracy',
    ],
    otherLabel: 'Learn Hangul instead',
    otherTo: '/learn',
  },
}

export default function PathPage({ variant }) {
  const content = CONTENT[variant]

  return (
    <section className="page">
      <div className="container page-inner">
        <Link to="/" className="page-back">
          <ArrowLeft size={15} strokeWidth={2.2} aria-hidden="true" />
          Back to home
        </Link>

        <p className="page-status">In development</p>
        <h1>{content.title}</h1>
        <p className="page-lede">{content.lede}</p>

        <div className="page-section">
          <h2>{content.planTitle}</h2>
          <ol className="plan-list">
            {content.plan.map((item, index) => (
              <li key={item}>
                <span className="plan-num">{String(index + 1).padStart(2, '0')}</span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="page-actions">
          <Link to="/#try" className="btn btn--primary">
            Try the keyboard
            <ArrowUpRight size={17} strokeWidth={2.2} aria-hidden="true" />
          </Link>
          <Link to={content.otherTo} className="btn btn--secondary">
            {content.otherLabel}
          </Link>
        </div>
      </div>
    </section>
  )
}
