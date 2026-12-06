import { Link } from 'react-router-dom'
import type { Exercise } from '../features/workouts/types'
import { usePlanStore } from '../features/plans/store'
import { categoryNames, t } from '../i18n'
import { ExerciseImage } from './ExerciseImage'

export function ExerciseCard({ exercise }: { exercise: Exercise }) {
  const language = usePlanStore((state) => state.language)
  const categoryName = categoryNames[exercise.category.name]?.[language] ?? exercise.category.name
  return (
    <article className="exercise-card">
      <div className="exercise-card__visual" aria-hidden="true">
        <ExerciseImage
          src={exercise.imageUrl}
          alt=""
          fallback={exercise.category.name.slice(0, 2).toUpperCase()}
        />
      </div>
      <div className="exercise-card__body">
        <span className="tag">{categoryName}</span>
        <h3>{exercise.name}</h3>
        <p>{exercise.muscles.slice(0, 3).join(' · ') || t(language, 'fullBody')}</p>
        <Link className="button button--text" to={`/workouts/${exercise.id}`}>
          {t(language, 'viewExercise')}
        </Link>
      </div>
    </article>
  )
}
