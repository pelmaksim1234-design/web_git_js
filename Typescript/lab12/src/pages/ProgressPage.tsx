import { useMutation } from '@tanstack/react-query'
import { usePlanStore } from '../features/plans/store'
import { StatusPanel } from '../components/StatusPanel'
import { t } from '../i18n'

export function ProgressPage() {
  const plans = usePlanStore((state) => state.plans)
  const toggleExercise = usePlanStore((state) => state.toggleExercise)
  const language = usePlanStore((state) => state.language)
  const total = plans.flatMap((plan) => plan.exercises).length
  const completed = plans.flatMap((plan) => plan.exercises).filter((exercise) => exercise.completed).length

  const toggleMutation = useMutation({
    mutationFn: async ({ planId, exerciseId }: { planId: string; exerciseId: number }) => {
      await new Promise((resolve) => window.setTimeout(resolve, 180))
      toggleExercise(planId, exerciseId)
    },
  })

  return (
    <section className="page">
      <div className="page-heading">
        <div><span className="eyebrow">{t(language, 'trainingLog')}</span><h1>{t(language, 'progressTitle')}</h1></div>
      </div>
      <div className="progress-summary">
        <div><strong>{completed}</strong><span>{t(language, 'completed')}</span></div>
        <div><strong>{total}</strong><span>{t(language, 'scheduled')}</span></div>
        <div><strong>{total ? Math.round((completed / total) * 100) : 0}%</strong><span>{t(language, 'weekComplete')}</span></div>
      </div>
      {plans.length === 0 ? (
        <StatusPanel type="empty" message={t(language, 'noExercisesProgress')} />
      ) : plans.map((plan) => (
        <article className="progress-plan" key={plan.id}>
          <h2>{plan.name}</h2>
          {plan.exercises.length === 0 ? (
            <p>{t(language, 'noScheduled')}</p>
          ) : (
            <ul>
              {plan.exercises.map((exercise) => (
                <li key={`${exercise.exerciseId}-${exercise.day}`}>
                  <label>
                    <input
                      type="checkbox"
                      checked={exercise.completed}
                      disabled={toggleMutation.isPending}
                      onChange={() => toggleMutation.mutate({ planId: plan.id, exerciseId: exercise.exerciseId })}
                    />
                    <span>
                      <strong>{exercise.exerciseName}</strong>
                      <small>
                        {language === 'uk'
                          ? ({ Monday:'Понеділок', Tuesday:'Вівторок', Wednesday:'Середа', Thursday:'Четвер', Friday:'Пʼятниця', Saturday:'Субота', Sunday:'Неділя' } as Record<string,string>)[exercise.day] ?? exercise.day
                          : exercise.day}
                        {' · '}{exercise.sets} × {exercise.reps}
                      </small>
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          )}
        </article>
      ))}
    </section>
  )
}
