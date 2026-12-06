import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <section className="page not-found">
      <span>404</span>
      <h1>This rep does not exist.</h1>
      <Link className="button button--primary" to="/">Return home</Link>
    </section>
  )
}
