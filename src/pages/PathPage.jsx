import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, BookOpen } from 'lucide-react'
import '../styles/page.css'

const PLAN = [
  'Timed mixed drills across the whole Dubeolsik layout',
  'Custom text and real Korean sentences',
  'Speed, accuracy and consistency tracking',
  'Weak-key review built from your mistakes',
  'Quick warm-up runs before a longer session',
]

export default function PathPage() {
  return (
    <section className="page">
      <div className="container page-inner">
        <Link to="/" className="page-back">
          <ArrowLeft size={15} strokeWidth={2.2} aria-hidden="true" />
          Back to home
        </Link>

        <p className="page-status">In development</p>
        <h1>Typing trainer</h1>
        <p className="page-lede">
          The Learn Hangul course is ready, with 40 lessons and 160 practice words.
          A standalone typing trainer is coming next: it will mix letters and words
          from across the keyboard into longer timed runs with accuracy, speed and
          weak-key review.
        </p>

        <div className="page-section">
          <h2>Planned practice modes</h2>
          <ol className="plan-list">
            {PLAN.map((item, index) => (
              <li key={item}>
                <span className="plan-num">{String(index + 1).padStart(2, '0')}</span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="page-actions">
          <Link to="/learn" className="btn btn--primary">
            <BookOpen size={17} strokeWidth={2.2} aria-hidden="true" />
            Start Learn Hangul
          </Link>
          <Link to="/#try" className="btn btn--secondary">
            Try the keyboard
            <ArrowUpRight size={17} strokeWidth={2.2} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
