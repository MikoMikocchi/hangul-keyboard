import { useEffect } from 'react'
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import SiteHeader from './components/SiteHeader.jsx'
import SiteFooter from './components/SiteFooter.jsx'
import HomePage from './pages/HomePage.jsx'
import LearnHomePage from './pages/LearnHomePage.jsx'
import LearnLessonPage from './pages/LearnLessonPage.jsx'
import PathPage from './pages/PathPage.jsx'
import { LESSON_BY_ID } from './data/lessons.js'
import './styles/page.css'

const PAGE_TITLES = {
  '/': 'Hangul Keyboard — Hangul trainer',
  '/learn': 'Learn Hangul — Hangul Keyboard',
  '/practice': 'Hangul input — Hangul Keyboard',
}

// Route and document-title effects live at the app shell so every page updates cleanly.
function AppEffects() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    const lessonMatch = /^\/learn\/([^/]+)(?:\/(words))?\/?$/.exec(pathname)
    const lesson = lessonMatch ? LESSON_BY_ID[lessonMatch[1]] : null
    const isWords = lessonMatch?.[2] === 'words'
    let title = PAGE_TITLES[pathname] ?? 'Page not found — Hangul Keyboard'
    if (lesson) {
      title = isWords
        ? `Words with ${lesson.jamo} (${lesson.romanName}) — Learn Hangul — Hangul Keyboard`
        : `Type ${lesson.jamo} (${lesson.romanName}) — Learn Hangul — Hangul Keyboard`
    } else if (lessonMatch) {
      title = 'Lesson not found — Learn Hangul — Hangul Keyboard'
    }
    document.title = title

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
          <Route path="/" element={<HomePage />} />
          <Route path="/learn" element={<LearnHomePage />} />
          <Route path="/learn/:lessonId" element={<LearnLessonPage mode="letter" />} />
          <Route path="/learn/:lessonId/words" element={<LearnLessonPage mode="words" />} />
          <Route path="/practice" element={<PathPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <SiteFooter />
    </BrowserRouter>
  )
}
