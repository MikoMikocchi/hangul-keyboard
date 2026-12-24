import { Link } from 'react-router-dom'

const YEAR = new Date().getFullYear()

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span className="footer-copy">© {YEAR} Jamo</span>

        <nav className="footer-nav" aria-label="Footer">
          <Link to="/learn">Learn Hangul</Link>
          <Link to="/practice">Practice</Link>
          <Link to="/#try">Try the keyboard</Link>
        </nav>
      </div>
    </footer>
  )
}
