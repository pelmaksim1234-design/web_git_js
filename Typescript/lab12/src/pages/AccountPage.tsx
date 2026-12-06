import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { usePlanStore } from '../features/plans/store'
import { t } from '../i18n'

export function AccountPage() {
  const language = usePlanStore((state) => state.language)
  const accountName = usePlanStore((state) => state.accountName)
  const setAccountName = usePlanStore((state) => state.setAccountName)
  const plans = usePlanStore((state) => state.plans)
  const addPlan = usePlanStore((state) => state.addPlan)
  const [name, setName] = useState(accountName)
  const [saved, setSaved] = useState(false)

  const starterPlan = plans[0]
  const completed = starterPlan?.exercises.filter((exercise) => exercise.completed).length ?? 0

  useEffect(() => {
    if (plans.length === 0) {
      addPlan({
        id: 'starter-week',
        name: language === 'uk' ? 'Стартовий тиждень сили' : 'Starter Strength Week',
        goal: language === 'uk'
          ? 'Набути регулярності завдяки збалансованому повному тренуванню'
          : 'Build consistency with a balanced full-body routine',
        createdAt: new Date().toISOString(),
        exercises: [
          { exerciseId: 9, exerciseName: language === 'uk' ? 'Махи гирею' : 'Kettlebell Swing', sets: 3, reps: 12, day: 'Monday', completed: true },
          { exerciseId: 91, exerciseName: language === 'uk' ? 'Жим штанги лежачи' : 'Bench Press', sets: 4, reps: 10, day: 'Wednesday', completed: false },
          { exerciseId: 123, exerciseName: language === 'uk' ? 'Румунська тяга' : 'Romanian Deadlift', sets: 3, reps: 10, day: 'Friday', completed: false },
        ],
      })
    }
  }, [addPlan, language, plans.length])

  return (
    <section className="page account-page">
      <div className="account-heading">
        <div className="account-avatar" aria-hidden="true">{accountName.slice(0, 1).toUpperCase()}</div>
        <div>
          <span className="eyebrow">{t(language, 'member')}</span>
          <h1>{accountName}</h1>
        </div>
      </div>

      <div className="account-layout">
        <form
          className="account-profile"
          onSubmit={(event) => {
            event.preventDefault()
            if (name.trim().length >= 2) {
              setAccountName(name.trim())
              setSaved(true)
            }
          }}
        >
          <h2>{t(language, 'trainingProfile')}</h2>
          <label>
            <span>{language === 'uk' ? 'Імʼя' : 'Name'}</span>
            <input value={name} onChange={(event) => setName(event.target.value)} minLength={2} required />
          </label>
          <div className="profile-goal">
            <strong>{t(language, 'profileGoal')}</strong>
            <span>{t(language, 'profileGoalValue')}</span>
          </div>
          <button className="button button--primary" type="submit">{t(language, 'saveProfile')}</button>
          {saved && <p className="form-success" role="status">{t(language, 'profileSaved')}</p>}
        </form>

        {starterPlan && (
          <article className="account-plan">
            <span className="tag">{t(language, 'starterPlan')}</span>
            <h2>{starterPlan.name}</h2>
            <p>{starterPlan.goal}</p>
            <div className="account-plan__stats">
              <div><strong>{starterPlan.exercises.length}</strong><span>{t(language, 'scheduled')}</span></div>
              <div><strong>{completed}</strong><span>{t(language, 'completed')}</span></div>
            </div>
            <ul className="account-plan__list">
              {starterPlan.exercises.map((exercise) => (
                <li key={`${exercise.exerciseId}-${exercise.day}`}>
                  <span>{exercise.completed ? '✓' : '○'}</span>
                  <div>
                    <strong>{exercise.exerciseName}</strong>
                    <small>{exercise.day} · {exercise.sets} × {exercise.reps}</small>
                  </div>
                </li>
              ))}
            </ul>
            <Link className="button button--secondary" to="/progress">{t(language, 'viewPlan')}</Link>
          </article>
        )}
      </div>
    </section>
  )
}
