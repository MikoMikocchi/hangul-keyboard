import { Link } from 'react-router-dom'

export default function Brand() {
  return (
    <Link to="/" className="brand" aria-label="Jamo home">
      <span className="brand-mark" aria-hidden="true">
        <span lang="ko">한</span>
      </span>
      <span className="brand-name">Jamo</span>
    </Link>
  )
}
