import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { taskSchema, type TaskFormData } from '../schemas/taskSchema'
import type { Task } from '../types/task'

type TaskFormDialogProps = {
  open: boolean
  mode: 'create' | 'edit'
  task?: Task
  onClose: () => void
  onSubmit: (data: TaskFormData) => Promise<void>
}

export function TaskFormDialog({ open, mode, task, onClose, onSubmit }: TaskFormDialogProps) {
  const form = useForm<TaskFormData>({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      title: '',
      description: '',
      category: '',
      priority: 'medium',
    },
  })

  useEffect(() => {
    if (!open) return
    form.reset(mode === 'edit' && task
      ? { title: task.title, description: task.description, category: task.category, priority: task.priority }
      : { title: '', description: '', category: '', priority: 'medium' })

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [open, mode, task, onClose, form])

  if (!open) return null

  async function submit(data: TaskFormData) {
    await onSubmit(data)
  }

  return (
    <div className="app__overlay" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <section className="task-dialog" role="dialog" aria-modal="true" aria-labelledby="task-dialog-title">
        <h2 id="task-dialog-title">{mode === 'create' ? 'Нове завдання' : 'Редагування завдання'}</h2>
        <form className="task-dialog__form" onSubmit={form.handleSubmit(submit)}>
          <label>
            Назва
            <input autoFocus {...form.register('title')} />
            {form.formState.errors.title && <span className="task-dialog__error">{form.formState.errors.title.message}</span>}
          </label>
          <label>
            Опис
            <textarea rows={3} {...form.register('description')} />
          </label>
          <label>
            Категорія
            <input {...form.register('category')} />
            {form.formState.errors.category && <span className="task-dialog__error">{form.formState.errors.category.message}</span>}
          </label>
          <label>
            Пріоритет
            <select {...form.register('priority')}>
              <option value="low">Низький</option>
              <option value="medium">Середній</option>
              <option value="high">Високий</option>
            </select>
          </label>
          <div className="task-dialog__actions">
            <button type="button" onClick={onClose}>Скасувати</button>
            <button type="submit" disabled={form.formState.isSubmitting}>
              {form.formState.isSubmitting ? 'Збереження...' : 'Зберегти'}
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}
