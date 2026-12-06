import { Link } from 'react-router-dom'
import { usePlanStore } from '../features/plans/store'
import { t } from '../i18n'

export function HomePage() {
  const plans = usePlanStore((state) => state.plans)
  const completed = plans.flatMap((plan) => plan.exercises).filter((exercise) => exercise.completed).length
  const language = usePlanStore((state) => state.language)

  return (
    <section className="home page">
      <div className="home__copy">
        <span className="eyebrow">{t(language, 'personalTraining')}</span>
        <h1>{t(language, 'strongWeek')}</h1>
        <p>{t(language, 'homeDescription')}</p>
        <div className="home__actions">
          <Link className="button button--primary" to="/workouts">{t(language, 'explore')}</Link>
          <Link className="button button--secondary" to="/plan">{t(language, 'openPlan')}</Link>
        </div>
      </div>
      <div className="home__stats" aria-label="Workout summary">
        <div><strong>{plans.length}</strong><span>{t(language, 'activePlans')}</span></div>
        <div><strong>{completed}</strong><span>{t(language, 'exercisesDone')}</span></div>
        <div><strong>{plans.reduce((sum, plan) => sum + plan.exercises.length, 0)}</strong><span>{t(language, 'plannedSets')}</span></div>
      </div>
    </section>
  )
}
