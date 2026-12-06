import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { StatusPanel } from '../components/StatusPanel'
import { planSchema, type PlanFormValues } from '../features/plans/schemas'
import { usePlanStore } from '../features/plans/store'
import { t } from '../i18n'

export function PlanPage() {
  const plans = usePlanStore((state) => state.plans)
  const addPlan = usePlanStore((state) => state.addPlan)
  const deletePlan = usePlanStore((state) => state.deletePlan)
  const language = usePlanStore((state) => state.language)
  const [message, setMessage] = useState('')
  const form = useForm<PlanFormValues>({
    resolver: zodResolver(planSchema),
    defaultValues: { name: '', goal: '' },
  })

  const createMutation = useMutation({
    mutationFn: async (values: PlanFormValues) => {
      await new Promise((resolve) => window.setTimeout(resolve, 400))
      addPlan({
        id: crypto.randomUUID(),
        name: values.name,
        goal: values.goal,
        exercises: [],
        createdAt: new Date().toISOString(),
      })
    },
    onSuccess: () => {
      form.reset()
      setMessage(t(language, 'created'))
    },
  })

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await new Promise((resolve) => window.setTimeout(resolve, 250))
      deletePlan(id)
    },
  })

  return (
    <section className="page plan-page">
      <div className="page-heading">
        <div><span className="eyebrow">{t(language, 'personalPlan')}</span><h1>{t(language, 'shapeWeek')}</h1></div>
      </div>
      <div className="plan-layout">
        <form className="plan-form" onSubmit={form.handleSubmit((values) => createMutation.mutate(values))}>
          <h2>{t(language, 'createPlan')}</h2>
          <label>
            <span>{t(language, 'planName')}</span>
            <input {...form.register('name')} placeholder="Strength foundation" />
            <small>{form.formState.errors.name?.message}</small>
          </label>
          <label>
            <span>{t(language, 'goal')}</span>
            <textarea {...form.register('goal')} placeholder="Build consistency and improve strength" />
            <small>{form.formState.errors.goal?.message}</small>
          </label>
          <button className="button button--primary" type="submit" disabled={createMutation.isPending}>
            {createMutation.isPending ? t(language, 'creating') : t(language, 'createPlan')}
          </button>
          {createMutation.isError && <p className="form-error" role="alert">{(createMutation.error as Error).message}</p>}
          {message && <p className="form-success" role="status">{message}</p>}
        </form>

        <div className="plan-list">
          <h2>{t(language, 'savedPlans')}</h2>
          {plans.length === 0 ? (
            <StatusPanel type="empty" message={language === 'uk' ? 'Створіть перший план тренування.' : 'Create your first workout plan.'} />
          ) : plans.map((plan) => (
            <article className="plan-card" key={plan.id}>
              <div>
                <span className="tag">{plan.exercises.length} exercises</span>
                <h3>{plan.name}</h3>
                <p>{plan.goal}</p>
              </div>
              <button
                className="icon-button"
                type="button"
                aria-label={`${t(language, 'delete')} ${plan.name}`}
                disabled={deleteMutation.isPending}
                onClick={() => deleteMutation.mutate(plan.id)}
              >
                {t(language, 'delete')}
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
