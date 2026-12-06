import { useEffect, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router'
import { HttpError } from '../api/httpClient'
import { TaskFormDialog } from '../components/TaskFormDialog'
import { useAuth } from '../hooks/useAuth'
import { taskRepository } from '../repositories/taskRepository'
import type { Task } from '../types/task'
import type { TaskFormData } from '../schemas/taskSchema'

export function TasksPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()
  const status = searchParams.get('status') ?? 'all'
  const priority = searchParams.get('priority') ?? 'all'
  const query = searchParams.get('q') ?? ''
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [dialogOpen, setDialogOpen] = useState(false)

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError('')
    taskRepository.getAll(100, 0, query, controller.signal)
      .then((result) => setTasks(result.items))
      .catch((requestError: unknown) => {
        if (requestError instanceof DOMException && requestError.name === 'AbortError') return
        setError(requestError instanceof HttpError ? requestError.message : 'Не вдалося завантажити завдання.')
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })
    return () => controller.abort()
  }, [query])

  useEffect(() => {
    if (!success) return
    const timeout = window.setTimeout(() => setSuccess(''), 3500)
    return () => window.clearTimeout(timeout)
  }, [success])

  function setFilter(name: 'status' | 'priority' | 'q', value: string) {
    const next = new URLSearchParams(searchParams)
    if (!value || value === 'all') next.delete(name)
    else next.set(name, value)
    setSearchParams(next)
  }

  function requireAuth(): boolean {
    if (isAuthenticated) return true
    navigate('/login', { state: { from: `/tasks?${searchParams.toString()}` } })
    return false
  }

  async function createTask(data: TaskFormData) {
    if (!requireAuth()) return
    const created = await taskRepository.create(data)
    setTasks((current) => [created, ...current])
    setDialogOpen(false)
    setSuccess('Нове завдання додано.')
  }

  async function toggleCompleted(task: Task) {
    if (!requireAuth()) return
    const updated = await taskRepository.update(task.id, { completed: !task.completed })
    setTasks((current) => current.map((item) => item.id === task.id ? updated : item))
    setSuccess('Статус завдання оновлено.')
  }

  const filtered = tasks.filter((task) =>
    (status === 'all' || (status === 'completed' ? task.completed : !task.completed))
    && (priority === 'all' || task.priority === priority),
  )

  return (
    <div className="tasks-page">
      {success && <div className="app__success" role="status">{success}</div>}
      <section className="tasks-page__toolbar" aria-label="Фільтри завдань">
        <label>
          Пошук
          <input value={query} onChange={(event) => setFilter('q', event.target.value)} placeholder="Назва завдання" />
        </label>
        <label>
          Статус
          <select value={status} onChange={(event) => setFilter('status', event.target.value)}>
            <option value="all">Усі</option>
            <option value="active">Активні</option>
            <option value="completed">Виконані</option>
          </select>
        </label>
        <label>
          Пріоритет
          <select value={priority} onChange={(event) => setFilter('priority', event.target.value)}>
            <option value="all">Усі</option>
            <option value="low">Низький</option>
            <option value="medium">Середній</option>
            <option value="high">Високий</option>
          </select>
        </label>
        <button type="button" className="tasks-page__add" onClick={() => {
          if (requireAuth()) setDialogOpen(true)
        }} aria-label="Створити завдання">+</button>
      </section>

      {loading && <div className="app__loading" role="status">Loading...</div>}
      {!loading && error && <div className="app__error" role="alert">{error}</div>}
      {!loading && !error && filtered.length === 0 && <div className="app__empty">Завдань не знайдено.</div>}
      {!loading && !error && filtered.length > 0 && (
        <ul className="tasks-page__list">
          {filtered.map((task) => (
            <li className={`tasks-page__task${task.completed ? ' tasks-page__task--completed' : ''}`} key={task.id}>
              <button type="button" className="tasks-page__check" aria-pressed={task.completed} onClick={() => toggleCompleted(task)}>
                {task.completed ? '✓' : ''}
              </button>
              <Link className="tasks-page__main" to={`/tasks/${task.id}`}>
                <strong>{task.title}</strong>
                <span>{task.category} · {task.priority}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      <TaskFormDialog
        open={dialogOpen}
        mode="create"
        onClose={() => setDialogOpen(false)}
        onSubmit={createTask}
      />
    </div>
  )
}
