import { NavLink, Outlet, useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth'

export function AppLayout() {
  const { isAuthenticated, user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/tasks')
  }

  return (
    <main className="app">
      <header className="app__header">
        <div>
          <p className="app__eyebrow">Study Planner · SPA</p>
          <h1>Мої навчальні завдання</h1>
        </div>
        <nav className="app__nav" aria-label="Головна навігація">
          <NavLink to="/tasks">Tasks</NavLink>
          <NavLink to="/profile">Profile</NavLink>
          {isAuthenticated
            ? <button type="button" onClick={handleLogout}>Logout{user?.username ? ` (${user.username})` : ''}</button>
            : <NavLink to="/login">Login</NavLink>}
        </nav>
      </header>
      <Outlet />
    </main>
  )
}
