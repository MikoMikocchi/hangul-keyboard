import { useEffect } from 'react'
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import SiteHeader from './components/SiteHeader.jsx'
import SiteFooter from './components/SiteFooter.jsx'
import HomePage from './pages/HomePage.jsx'
import PathPage from './pages/PathPage.jsx'
import './styles/page.css'

const PAGE_TITLES = {
  '/': 'Jamo — Learn Hangul and practice Korean typing',
  '/learn': 'Learn Hangul — Jamo',
  '/practice': 'Typing trainer — Jamo',
}

function AppEffects() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    document.title = PAGE_TITLES[pathname] ?? 'Page not found — Jamo'

    if (hash) {
      const id = hash.slice(1)
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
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
          The address you followed doesn&apos;t match a page in Jamo.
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
          <Route path="/" element={<HomePage />} />
          <Route path="/learn" element={<PathPage variant="learn" />} />
          <Route path="/practice" element={<PathPage variant="practice" />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <SiteFooter />
    </BrowserRouter>
  )
}
