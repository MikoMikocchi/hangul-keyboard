import { NavLink } from 'react-router-dom'
import Brand from './Brand.jsx'

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Brand />

        <nav className="site-nav" aria-label="Primary">
          <NavLink
            to="/learn"
            className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
          >
            Learn
          </NavLink>
          <NavLink
            to="/practice"
            className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
          >
            Practice
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
