import TryIt from '../components/TryIt.jsx'
import '../styles/input.css'

export default function InputPage() {
  return (
    <section className="input-page" aria-label="Hangul input">
      <div className="container input-inner">
        <h1 className="sr-only">Hangul input</h1>
        <TryIt />
      </div>
    </section>
  )
}
