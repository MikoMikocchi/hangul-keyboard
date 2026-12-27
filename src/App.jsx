import { useEffect } from 'react'
import {
  BrowserRouter,
  Link,
  Navigate,
  Route,
  Routes,
  useLocation,
  useParams,
} from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import SiteHeader from './components/SiteHeader.jsx'
import SiteFooter from './components/SiteFooter.jsx'
import HomePage from './pages/HomePage.jsx'
import InputPage from './pages/InputPage.jsx'
import LettersPage from './pages/LettersPage.jsx'
import LetterPage from './pages/LetterPage.jsx'
import PracticePage from './pages/PracticePage.jsx'
import { LETTER_BY_ID } from './data/letters.js'
import './styles/page.css'

const PAGE_TITLES = {
  '/': 'Learn Hangul typing — Hangul Keyboard',
  '/keyboard': 'Hangul input — Hangul Keyboard',
  '/letters': 'Lessons — Hangul Keyboard',
  '/practice': 'General practice — Hangul Keyboard',
}

function LetterRedirect({ practice = false }) {
  const { letterId } = useParams()
  return <Navigate to={practice ? `/practice/${letterId}` : `/letters/${letterId}`} replace />
}

// Route and title effects live at the app shell so every page updates cleanly.
function AppEffects() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    const practiceMatch = /^\/practice\/([^/]+)\/?$/.exec(pathname)
    const letterMatch = /^\/letters\/([^/]+)\/?$/.exec(pathname)
    let title = PAGE_TITLES[pathname] ?? 'Page not found — Hangul Keyboard'

    if (practiceMatch) {
      const letter = LETTER_BY_ID[practiceMatch[1]]
      title = letter
        ? `Practice: ${letter.jamo} (${letter.romanName}) — Hangul Keyboard`
        : 'Letter not found — Hangul Keyboard'
    } else if (letterMatch) {
      const letter = LETTER_BY_ID[letterMatch[1]]
      title = letter
        ? `${letter.jamo} ${letter.romanName} — Hangul Keyboard`
        : 'Letter not found — Hangul Keyboard'
    }
    document.title = title

    if (hash) {
      const id = hash.slice(1)
      const reduceMotion = window.matchMedia
        ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
        : false
      const frame = window.requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({
          behavior: reduceMotion ? 'auto' : 'smooth',
          block: 'start',
        })
      })
      return () => window.cancelAnimationFrame(frame)
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    return undefined
  }, [pathname, hash, key])

  return null
}

function NotFoundPage() {
  return (
    <section className="page">
      <div className="container page-inner">
        <p className="page-code">404</p>
        <h1>Page not found</h1>
        <p className="page-lede">
          The address you followed doesn&apos;t match a page in Hangul Keyboard.
        </p>
        <div className="page-actions">
          <Link to="/" className="btn btn--primary">
            <ArrowLeft size={17} strokeWidth={2.2} aria-hidden="true" />
            Back to home
          </Link>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <BrowserRouter basename="/hangul-keyboard">
      <AppEffects />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/keyboard" element={<InputPage />} />
          <Route path="/letters" element={<LettersPage />} />
          <Route path="/letters/:letterId" element={<LetterPage />} />
          <Route path="/practice" element={<PracticePage />} />
          <Route path="/practice/:letterId" element={<PracticePage />} />
          <Route path="/letters/:letterId/letter" element={<LetterRedirect practice />} />
          <Route path="/letters/:letterId/words" element={<LetterRedirect practice />} />
          <Route path="/learn" element={<Navigate to="/letters" replace />} />
          <Route path="/learn/:letterId" element={<LetterRedirect />} />
          <Route path="/learn/:letterId/words" element={<LetterRedirect practice />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <SiteFooter />
    </BrowserRouter>
  )
}
