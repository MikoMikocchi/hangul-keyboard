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
import InputPage from './pages/InputPage.jsx'
import LettersPage from './pages/LettersPage.jsx'
import LetterPage from './pages/LetterPage.jsx'
import { LETTER_BY_ID } from './data/letters.js'
import './styles/page.css'

const PAGE_TITLES = {
  '/': 'Hangul input — Hangul Keyboard',
  '/letters': 'Letters — Hangul Keyboard',
}

function LearnRedirect({ words = false }) {
  const { letterId } = useParams()
  return <Navigate to={`/letters/${letterId}${words ? '/words' : ''}`} replace />
}

// Route and document-title effects live at the app shell so every page updates cleanly.
function AppEffects() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    const letterMatch = /^\/letters\/([^/]+)(?:\/(letter|words))?\/?$/.exec(pathname)
    const letter = letterMatch ? LETTER_BY_ID[letterMatch[1]] : null
    const mode = letterMatch?.[2]
    let title = PAGE_TITLES[pathname] ?? 'Page not found — Hangul Keyboard'
    if (letter) {
      if (mode === 'words') {
        title = `Words with ${letter.jamo} (${letter.romanName}) — Hangul Keyboard`
      } else if (mode === 'letter') {
        title = `Letter practice: ${letter.jamo} (${letter.romanName}) — Hangul Keyboard`
      } else {
        title = `${letter.jamo} ${letter.romanName} — Hangul Keyboard`
      }
    } else if (letterMatch) {
      title = 'Letter not found — Hangul Keyboard'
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
    <BrowserRouter>
      <AppEffects />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<InputPage />} />
          <Route path="/letters" element={<LettersPage />} />
          <Route path="/letters/:letterId" element={<LetterPage mode="overview" />} />
          <Route path="/letters/:letterId/letter" element={<LetterPage mode="letter" />} />
          <Route path="/letters/:letterId/words" element={<LetterPage mode="words" />} />
          <Route path="/learn" element={<Navigate to="/letters" replace />} />
          <Route path="/learn/:letterId" element={<LearnRedirect />} />
          <Route path="/learn/:letterId/words" element={<LearnRedirect words />} />
          <Route path="/practice" element={<Navigate to="/" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <SiteFooter />
    </BrowserRouter>
  )
}
