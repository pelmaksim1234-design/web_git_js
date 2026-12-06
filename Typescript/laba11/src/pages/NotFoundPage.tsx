import { Link } from 'react-router'

export function NotFoundPage() {
  return (
    <section className="not-found">
      <h2>404</h2>
      <p>Сторінку не знайдено.</p>
      <Link to="/tasks">До завдань</Link>
    </section>
  )
}
