import { Link } from 'react-router-dom'

export default function Brand() {
  return (
    <Link to="/" className="brand" aria-label="Jamo home">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 24 24" focusable="false">
          <path d="M4.5 6.5h15M12 6.5 6.2 18.5M12 6.5l5.8 12" />
        </svg>
      </span>
      <span className="brand-name">Jamo</span>
    </Link>
  )
}
