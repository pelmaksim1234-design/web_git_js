import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ExerciseCard } from '../components/ExerciseCard'
import { StatusPanel } from '../components/StatusPanel'
import { useCategories, useExercises } from '../features/workouts/queries'
import { usePlanStore } from '../features/plans/store'
import { categoryNames, t } from '../i18n'

const PAGE_SIZE = 9

export function WorkoutsPage() {
  const [params, setParams] = useSearchParams()
  const search = params.get('search') ?? ''
  const category = params.get('category') ?? 'all'
  const sort = params.get('sort') ?? 'name'
  const page = Math.max(1, Number(params.get('page') ?? '1') || 1)
  const language = usePlanStore((state) => state.language)

  const exercisesQuery = useExercises(language)
  const categoriesQuery = useCategories()

  const categories = useMemo(() => {
    const available = new Map((categoriesQuery.data ?? []).map((item) => [item.id, item]))
    for (const exercise of exercisesQuery.data ?? []) {
      available.set(exercise.category.id, exercise.category)
    }

    const counts = new Map<string, number>()
    for (const exercise of exercisesQuery.data ?? []) {
      counts.set(exercise.category.name, (counts.get(exercise.category.name) ?? 0) + 1)
    }

    return [...available.values()]
      .filter((item) => (counts.get(item.name) ?? 0) > 0)
      .sort((a, b) => a.name.localeCompare(b.name))
  }, [categoriesQuery.data, exercisesQuery.data])

  const filtered = useMemo(() => {
    const items = exercisesQuery.data ?? []
    const query = search.trim().toLowerCase()
    return items
      .filter((exercise) => category === 'all' || exercise.category.name === category)
      .filter((exercise) =>
        !query || `${exercise.name} ${exercise.muscles.join(' ')}`.toLowerCase().includes(query),
      )
      .sort((a, b) =>
        sort === 'category'
          ? a.category.name.localeCompare(b.category.name)
          : a.name.localeCompare(b.name),
      )
  }, [exercisesQuery.data, search, category, sort])

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const safePage = Math.min(page, pageCount)
  const visible = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(params)
    if (!value || value === 'all') next.delete(key)
    else next.set(key, value)
    next.delete('page')
    setParams(next)
  }

  const changePage = (nextPage: number) => {
    const next = new URLSearchParams(params)
    next.set('page', String(nextPage))
    setParams(next)
  }

  return (
    <section className="page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">{t(language, 'library')}</span>
          <h1>{t(language, 'movement')}</h1>
        </div>
        <span className="result-count">{filtered.length} {t(language, 'resultExercises')}</span>
      </div>

      <section className="category-browser" aria-labelledby="category-browser-title">
        <div className="category-browser__heading">
          <h2 id="category-browser-title">{t(language, 'browseCategories')}</h2>
          <p>{t(language, 'categoriesDescription')}</p>
        </div>
        <div className="category-grid">
          <button
            type="button"
            className={`category-tile${category === 'all' ? ' is-active' : ''}`}
            aria-pressed={category === 'all'}
            onClick={() => updateParam('category', 'all')}
          >
            <span className="category-tile__name">{t(language, 'allCategories')}</span>
            <span className="category-tile__count">{exercisesQuery.data?.length ?? 0} {t(language, 'resultExercises')}</span>
          </button>
          {categories.map((item) => {
            const count = exercisesQuery.data?.filter((exercise) => exercise.category.name === item.name).length ?? 0
            return (
              <button
                type="button"
                key={item.id}
                className={`category-tile${category === item.name ? ' is-active' : ''}`}
                aria-pressed={category === item.name}
                onClick={() => updateParam('category', item.name)}
              >
                <span className="category-tile__name">{categoryNames[item.name]?.[language] ?? item.name}</span>
                <span className="category-tile__count">{count} {t(language, 'resultExercises')}</span>
              </button>
            )
          })}
        </div>
      </section>

      <div className="filters" aria-label="Exercise filters">
        <label>
          <span>{t(language, 'search')}</span>
          <input
            type="search"
            value={search}
            placeholder={t(language, 'placeholder')}
            onChange={(event) => updateParam('search', event.target.value)}
          />
        </label>
        <label>
          <span>{t(language, 'category')}</span>
          <select value={category} onChange={(event) => updateParam('category', event.target.value)}>
            <option value="all">{t(language, 'allCategories')}</option>
            {categories.map((item) => (
              <option key={item.id} value={item.name}>{categoryNames[item.name]?.[language] ?? item.name}</option>
            ))}
          </select>
        </label>
        <label>
          <span>{t(language, 'sort')}</span>
          <select value={sort} onChange={(event) => updateParam('sort', event.target.value)}>
            <option value="name">{t(language, 'nameAZ')}</option>
            <option value="category">{t(language, 'categorySort')}</option>
          </select>
        </label>
      </div>

      {exercisesQuery.isPending && <StatusPanel type="loading" />}
      {exercisesQuery.isError && (
        <StatusPanel type="error" message={(exercisesQuery.error as Error).message} retry={() => exercisesQuery.refetch()} />
      )}
      {!exercisesQuery.isPending && !exercisesQuery.isError && filtered.length === 0 && (
        <StatusPanel type="empty" message={t(language, 'noFilters')} />
      )}
      {visible.length > 0 && (
        <div className="exercise-grid">
          {visible.map((exercise) => <ExerciseCard key={exercise.id} exercise={exercise} />)}
        </div>
      )}

      {pageCount > 1 && (
        <nav className="pagination" aria-label="Exercise pages">
          <button type="button" disabled={safePage === 1} onClick={() => changePage(safePage - 1)}>{t(language, 'previous')}</button>
          <span>{t(language, 'page')} {safePage} {t(language, 'of')} {pageCount}</span>
          <button type="button" disabled={safePage === pageCount} onClick={() => changePage(safePage + 1)}>{t(language, 'next')}</button>
        </nav>
      )}
    </section>
  )
}
