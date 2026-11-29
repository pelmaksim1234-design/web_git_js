import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import { HttpError } from '../api/httpClient'
import { TaskFormDialog } from '../components/TaskFormDialog'
import { useAuth } from '../hooks/useAuth'
import { taskRepository } from '../repositories/taskRepository'
import type { TaskFormData } from '../schemas/taskSchema'
import type { Task } from '../types/task'

export function TaskDetailsPage() {
  const { taskId } = useParams()
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()
  const [task, setTask] = useState<Task | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [editOpen, setEditOpen] = useState(false)

  useEffect(() => {
    if (!taskId) return
    const controller = new AbortController()
    setLoading(true)
    setError('')
    taskRepository.getById(Number(taskId), controller.signal)
      .then(setTask)
      .catch((requestError: unknown) => {
        if (requestError instanceof DOMException && requestError.name === 'AbortError') return
        setError(requestError instanceof HttpError ? requestError.message : 'Не вдалося завантажити завдання.')
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })
    return () => controller.abort()
  }, [taskId])

  function requireAuth() {
    if (isAuthenticated) return true
    navigate('/login', { state: { from: `/tasks/${taskId}` } })
    return false
  }

  async function editTask(data: TaskFormData) {
    if (!task || !requireAuth()) return
    const updated = await taskRepository.update(task.id, data)
    setTask(updated)
    setEditOpen(false)
    setSuccess('Завдання оновлено.')
  }

  async function deleteTask() {
    if (!task || !requireAuth()) return
    await taskRepository.delete(task.id)
    setSuccess('Завдання видалено.')
    navigate('/tasks')
  }

  if (loading) return <div className="app__loading" role="status">Loading...</div>
  if (error) return <div className="app__error" role="alert">{error}</div>
  if (!task) return <div className="app__empty">Завдання не знайдено.</div>

  return (
    <section className="task-details">
      {success && <div className="app__success" role="status">{success}</div>}
      <p className="app__eyebrow">Task #{task.id}</p>
      <h2>{task.title}</h2>
      <p>{task.description || 'Опис не вказано.'}</p>
      <dl>
        <div><dt>Категорія</dt><dd>{task.category}</dd></div>
        <div><dt>Пріоритет</dt><dd>{task.priority}</dd></div>
        <div><dt>Статус</dt><dd>{task.completed ? 'Виконано' : 'Активне'}</dd></div>
        <div><dt>Створив</dt><dd>{task.createdBy} <small>(client-owned metadata)</small></dd></div>
        <div><dt>Дата створення</dt><dd>{new Date(task.createdAt).toLocaleString()}</dd></div>
      </dl>
      <div className="task-details__actions">
        <button type="button" onClick={() => {
          if (requireAuth()) setEditOpen(true)
        }}>Редагувати</button>
        <button type="button" onClick={deleteTask}>Видалити</button>
      </div>
      <TaskFormDialog
        open={editOpen}
        mode="edit"
        task={task}
        onClose={() => setEditOpen(false)}
        onSubmit={editTask}
      />
    </section>
  )
}
