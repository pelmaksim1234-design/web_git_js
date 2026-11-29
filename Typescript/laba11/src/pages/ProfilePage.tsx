import { useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth'

export function ProfilePage() {
  const { user, isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/tasks')
  }

  return (
    <section className="profile-page">
      <h2>Профіль</h2>
      <dl>
        <div><dt>Username</dt><dd>{user?.username ?? '—'}</dd></div>
        <div><dt>Email</dt><dd>{user?.email ?? '—'}</dd></div>
        <div><dt>Статус авторизації</dt><dd>{isAuthenticated ? 'Авторизований' : 'Гість'}</dd></div>
      </dl>
      <button type="button" onClick={handleLogout}>Logout</button>
    </section>
  )
}
