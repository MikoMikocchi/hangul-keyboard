import { NavLink } from 'react-router-dom'
import Brand from './Brand.jsx'

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Brand />

        <nav className="site-nav" aria-label="Primary">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
          >
            Keyboard
          </NavLink>
          <NavLink
            to="/letters"
            className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
          >
            Letters
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
