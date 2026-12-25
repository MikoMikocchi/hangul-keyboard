import { Link } from 'react-router-dom'

export default function Brand() {
  return (
    <Link to="/" className="brand" aria-label="Hangul Keyboard home">
      <span className="brand-mark" aria-hidden="true">
        <span lang="ko">한</span>
        <span lang="ko">글</span>
      </span>
      <span className="brand-name">Hangul Keyboard</span>
    </Link>
  )
}
