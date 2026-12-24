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
            <h1>Learn Hangul, then type it without looking.</h1>
            <p className="hero-lede">
              Jamo is a Korean touch-typing trainer for your regular QWERTY keyboard.
              Forty short lessons teach every consonant and vowel, drill each key, and
              lock it in with real words — or try the keys right here first.
            </p>

            <div className="hero-actions">
              <Link to="/learn" className="btn btn--primary btn--hero">
                <BookOpen size={19} strokeWidth={2.1} aria-hidden="true" />
                Learn Hangul
              </Link>
              <a href="#try" className="btn btn--secondary btn--hero">
                <Keyboard size={20} strokeWidth={2.1} aria-hidden="true" />
                Try the keyboard
              </a>
            </div>

            <p className="hero-note">
              No account needed. Lesson progress stays in this browser, and the guided
              course is built for blind typing from the very first key.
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
