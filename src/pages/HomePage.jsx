import { Link } from 'react-router-dom'
import { BookOpen, Keyboard } from 'lucide-react'
import TryIt from '../components/TryIt.jsx'
import '../styles/home.css'

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="hero-copy">
            <h1>Learn Hangul, or jump straight into typing.</h1>
            <p className="hero-lede">
              Jamo is a Korean typing trainer for your regular QWERTY keyboard. Start with
              the alphabet, or skip the lessons and go straight to the typing trainer.
            </p>

            <div className="hero-actions">
              <Link to="/learn" className="btn btn--primary btn--hero">
                <BookOpen size={19} strokeWidth={2.1} aria-hidden="true" />
                Learn Hangul
              </Link>
              <Link to="/practice" className="btn btn--secondary btn--hero">
                <Keyboard size={20} strokeWidth={2.1} aria-hidden="true" />
                Start typing
              </Link>
            </div>

            <p className="hero-note">
              No account needed. Both paths use the standard Korean keyboard layout, and
              you can switch at any time.
            </p>
          </div>
        </div>
      </section>

      <section className="try" id="try" aria-labelledby="try-title">
        <div className="container">
          <TryIt />
        </div>
      </section>
    </>
  )
}
