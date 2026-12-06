import { NavLink, Outlet } from 'react-router-dom'
import { useEffect } from 'react'
import { usePlanStore } from '../features/plans/store'
import { t } from '../i18n'

export function AppLayout() {
  const theme = usePlanStore((state) => state.theme)
  const setTheme = usePlanStore((state) => state.setTheme)
  const language = usePlanStore((state) => state.language)
  const setLanguage = usePlanStore((state) => state.setLanguage)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  return (
    <div className="app-shell">
      <header className="topbar">
        <NavLink className="brand" to="/" aria-label="MOTION">
          <span className="brand__mark">M</span>
          <span>MOTION</span>
        </NavLink>
        <nav className="topbar__nav" aria-label="Main navigation">
          <NavLink to="/workouts">{t(language, 'exercises')}</NavLink>
          <NavLink to="/plan">{t(language, 'plan')}</NavLink>
          <NavLink to="/progress">{t(language, 'progress')}</NavLink>
          <NavLink to="/account">{t(language, 'account')}</NavLink>
        </nav>
        <div className="topbar__actions">
          <button
            className="language-toggle"
            type="button"
            aria-label={`${t(language, 'switchTo')} ${language === 'en' ? 'українську' : 'English'}`}
            onClick={() => setLanguage(language === 'en' ? 'uk' : 'en')}
          >
            {language === 'en' ? 'UK' : 'EN'}
          </button>
        <button
          className="theme-toggle"
          type="button"
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
        >
          {theme === 'light' ? 'Moon' : 'Sun'}
        </button>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  )
}
