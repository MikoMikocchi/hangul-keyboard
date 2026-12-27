import { NavLink } from 'react-router-dom'
import Brand from './Brand.jsx'

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/letters', label: 'Lessons' },
  { to: '/practice', label: 'General practice' },
  { to: '/keyboard', label: 'Keyboard' },
]

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Brand />

        <nav className="site-nav" aria-label="Main">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
