import { Link } from 'react-router-dom'

const YEAR = new Date().getFullYear()

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span className="footer-copy">© {YEAR} Hangul Keyboard</span>

        <nav className="footer-nav" aria-label="Footer">
          <Link to="/">Home</Link>
          <Link to="/letters">Lessons</Link>
          <Link to="/practice">General practice</Link>
          <Link to="/keyboard">Keyboard</Link>
        </nav>
      </div>
    </footer>
  )
}
