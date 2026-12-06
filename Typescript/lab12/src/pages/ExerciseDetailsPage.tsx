import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useParams } from 'react-router-dom'
import { StatusPanel } from '../components/StatusPanel'
import { plannedExerciseSchema, type PlannedExerciseFormValues } from '../features/plans/schemas'
import { usePlanStore, type PlanExercise } from '../features/plans/store'
import { useExercise } from '../features/workouts/queries'
import { categoryNames, t } from '../i18n'
import { ExerciseImage } from '../components/ExerciseImage'

export function ExerciseDetailsPage() {
  const { exerciseId = '' } = useParams()
  const id = Number(exerciseId)
  const plans = usePlanStore((state) => state.plans)
  const language = usePlanStore((state) => state.language)
  const addExercise = usePlanStore((state) => state.addExercise)
  const query = useExercise(id, language)
  const [selectedPlan, setSelectedPlan] = useState('')
  const [message, setMessage] = useState('')

  const form = useForm<PlannedExerciseFormValues>({
    resolver: zodResolver(plannedExerciseSchema),
    defaultValues: { sets: 3, reps: 10, day: 'Monday' },
  })

  const addMutation = useMutation({
    mutationFn: async (values: PlannedExerciseFormValues) => {
      await new Promise((resolve) => window.setTimeout(resolve, 350))
      if (!selectedPlan) throw new Error(t(language, 'chooseWorkout'))
      if (!query.data) throw new Error(t(language, 'notReady'))
      const item: PlanExercise = {
        exerciseId: query.data.id,
        exerciseName: query.data.name,
        sets: values.sets,
        reps: values.reps,
        day: values.day,
        completed: false,
      }
      addExercise(selectedPlan, item)
    },
    onSuccess: () => {
      setMessage(t(language, 'added'))
      form.reset({ sets: 3, reps: 10, day: 'Monday' })
    },
  })

  if (query.isPending) return <StatusPanel type="loading" />
  if (query.isError) return <StatusPanel type="error" message={(query.error as Error).message} retry={() => query.refetch()} />
  if (!query.data) return <StatusPanel type="empty" />

  const exercise = query.data
  return (
    <section className="page detail-page">
      <Link className="back-link" to="/workouts">← {t(language, 'back')}</Link>
      <div className="detail-grid">
        <div className="detail-visual" aria-label={exercise.name}>
          <ExerciseImage
            src={exercise.imageUrl}
            alt={exercise.name}
            fallback={categoryNames[exercise.category.name]?.[language] ?? exercise.category.name}
            eager
          />
        </div>
        <div className="detail-copy">
          <span className="tag">{categoryNames[exercise.category.name]?.[language] ?? exercise.category.name}</span>
          <h1>{exercise.name}</h1>
          <p className="detail-copy__description">{exercise.description || t(language, 'noDescription')}</p>
          <div className="detail-meta">
            <div><strong>{t(language, 'equipment')}</strong><span>{exercise.equipment.join(', ') || t(language, 'none')}</span></div>
            <div><strong>{t(language, 'muscles')}</strong><span>{exercise.muscles.join(', ') || t(language, 'fullBody')}</span></div>
          </div>

          <form className="add-form" onSubmit={form.handleSubmit((values) => addMutation.mutate(values))}>
            <h2>{t(language, 'addToPlan')}</h2>
            {plans.length === 0 ? (
              <p>{t(language, 'createFirst')} <Link to="/plan">{t(language, 'openBuilder')}</Link></p>
            ) : (
              <>
                <label>
                  <span>{t(language, 'planLabel')}</span>
                  <select value={selectedPlan} onChange={(event) => setSelectedPlan(event.target.value)} required>
                    <option value="">{t(language, 'choosePlan')}</option>
                    {plans.map((plan) => <option key={plan.id} value={plan.id}>{plan.name}</option>)}
                  </select>
                </label>
                <div className="form-row">
                  <label><span>{t(language, 'sets')}</span><input type="number" {...form.register('sets', { valueAsNumber: true })} /><small>{form.formState.errors.sets?.message}</small></label>
                  <label><span>{t(language, 'reps')}</span><input type="number" {...form.register('reps', { valueAsNumber: true })} /><small>{form.formState.errors.reps?.message}</small></label>
                  <label>
                    <span>{t(language, 'day')}</span>
                    <select {...form.register('day')}>
                      {['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'].map((day) => (
                        <option key={day} value={day}>
                          {language === 'uk'
                            ? ({ Monday:'Понеділок', Tuesday:'Вівторок', Wednesday:'Середа', Thursday:'Четвер', Friday:'Пʼятниця', Saturday:'Субота', Sunday:'Неділя' } as Record<string,string>)[day]
                            : day}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <button className="button button--primary" type="submit" disabled={addMutation.isPending}>
                  {addMutation.isPending ? t(language, 'adding') : t(language, 'addExercise')}
                </button>
                {addMutation.isError && <p className="form-error" role="alert">{(addMutation.error as Error).message}</p>}
                {message && <p className="form-success" role="status">{message}</p>}
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
