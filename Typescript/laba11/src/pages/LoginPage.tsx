import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useLocation, useNavigate } from 'react-router'
import { HttpError } from '../api/httpClient'
import { useAuth } from '../hooks/useAuth'
import { loginSchema, type LoginFormData } from '../schemas/authSchema'
import { useState } from 'react'

export function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [serverError, setServerError] = useState('')
  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: '', password: '' },
  })

  async function submit(data: LoginFormData) {
    setServerError('')
    try {
      await login(data.username, data.password)
      const state = location.state as { from?: string } | null
      navigate(state?.from ?? '/tasks', { replace: true })
    } catch (error) {
      setServerError(error instanceof HttpError ? error.message : 'Не вдалося увійти.')
    }
  }

  return (
    <section className="login-page">
      <h2>Вхід</h2>
      <form className="login-page__form" onSubmit={form.handleSubmit(submit)} noValidate>
        <label>
          Ім’я користувача
          <input {...form.register('username')} autoComplete="username" />
          {form.formState.errors.username && <span className="login-page__error">{form.formState.errors.username.message}</span>}
        </label>
        <label>
          Пароль
          <input type="password" {...form.register('password')} autoComplete="current-password" />
          {form.formState.errors.password && <span className="login-page__error">{form.formState.errors.password.message}</span>}
        </label>
        {serverError && <div className="login-page__error" role="alert">{serverError}</div>}
        <button type="submit" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? 'Вхід...' : 'Увійти'}
        </button>
      </form>
    </section>
  )
}
