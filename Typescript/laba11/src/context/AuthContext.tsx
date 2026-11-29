import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { httpRequest, setAccessToken, getAccessToken } from '../api/httpClient'
import type { AuthUser } from '../types/auth'
import { AuthContext } from './AuthContextState'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [accessToken, setAccessTokenState] = useState<string | null>(() => getAccessToken())

  useEffect(() => {
    if (!accessToken) return
    let cancelled = false
    httpRequest<AuthUser>('/auth/me')
      .then((currentUser) => {
        if (!cancelled) setUser(currentUser)
      })
      .catch(() => {
        if (!cancelled) {
          setAccessToken(null)
          setAccessTokenState(null)
          setUser(null)
        }
      })
    return () => { cancelled = true }
  }, [accessToken])

  async function login(username: string, password: string) {
    const result = await httpRequest<{ accessToken: string; refreshToken: string } & AuthUser>(
      '/auth/login',
      { method: 'POST', body: JSON.stringify({ username, password }) },
    )
    setAccessToken(result.accessToken)
    setAccessTokenState(result.accessToken)
    setUser(result)
  }

  function logout() {
    setAccessToken(null)
    setAccessTokenState(null)
    setUser(null)
  }

  const value = useMemo(() => ({
    user,
    accessToken,
    isAuthenticated: Boolean(accessToken),
    login,
    logout,
  }), [user, accessToken])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

