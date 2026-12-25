import TryIt from '../components/TryIt.jsx'
import '../styles/home.css'

export default function PathPage() {
  return (
    <section className="practice-page" aria-labelledby="practice-title">
      <div className="container">
        <h1 id="practice-title" className="sr-only">
          Hangul input
        </h1>
        <TryIt />
      </div>
    </section>
  )
}
