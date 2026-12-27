const YEAR = new Date().getFullYear()

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span className="footer-copy">© {YEAR} Hangul Keyboard</span>
      </div>
    </footer>
  )
}
