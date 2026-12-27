import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import '../styles/home.css'

export default function HomePage() {
  return (
    <section className="home-page" aria-label="Choose how to practice">
      <div className="container home-grid">
        <Link to="/letters" className="home-choice home-choice--lessons">
          <span className="home-choice-preview" aria-hidden="true">
            <span className="home-syllable">
              <span className="home-letter home-letter--top">
                <span className="home-letter-key">R</span>
                <span className="home-letter-jamo" lang="ko">
                  ㄱ
                </span>
                <span className="home-letter-name">giyeok</span>
              </span>
              <span className="home-syllable-op">+</span>
              <span className="home-letter home-letter--home">
                <span className="home-letter-key">K</span>
                <span className="home-letter-jamo" lang="ko">
                  ㅏ
                </span>
                <span className="home-letter-name">a</span>
              </span>
              <ArrowRight className="home-syllable-arrow" size={18} strokeWidth={2.2} />
              <span className="home-letter home-letter--result">
                <span className="home-letter-key">R K</span>
                <span className="home-letter-jamo" lang="ko">
                  가
                </span>
                <span className="home-letter-name">ga</span>
              </span>
            </span>
          </span>

          <span className="home-choice-footer">
            <span className="home-choice-title">Lessons</span>
            <ArrowRight size={26} strokeWidth={2.2} aria-hidden="true" />
          </span>
        </Link>

        <Link to="/practice" className="home-choice home-choice--general">
          <span className="home-choice-preview" aria-hidden="true">
            <span className="home-drill">
              <span className="home-drill-target">
                <span className="is-done" lang="ko">
                  안
                </span>
                <span className="is-done" lang="ko">
                  녕
                </span>
                <span className="is-current" lang="ko">
                  하
                </span>
                <span lang="ko">세</span>
                <span lang="ko">요</span>
              </span>
              <span className="home-drill-keys">
                <span className="home-keychip is-active">
                  <span className="home-keychip-key">G</span>
                  <span className="home-keychip-jamo" lang="ko">
                    ㅎ
                  </span>
                </span>
                <span className="home-keychip">
                  <span className="home-keychip-key">K</span>
                  <span className="home-keychip-jamo" lang="ko">
                    ㅏ
                  </span>
                </span>
              </span>
            </span>
          </span>

          <span className="home-choice-footer">
            <span className="home-choice-title">General practice</span>
            <ArrowRight size={26} strokeWidth={2.2} aria-hidden="true" />
          </span>
        </Link>
      </div>
    </section>
  )
}
