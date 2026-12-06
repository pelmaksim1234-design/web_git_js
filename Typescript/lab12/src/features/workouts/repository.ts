import type { Exercise, ExerciseCategory } from './types'
import type { Language } from '../plans/store'

const BASE_URL = 'https://wger.de/api/v2'

async function request<T>(path: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(`${BASE_URL}${path}`, { signal })
  if (!response.ok) throw new Error(`API request failed (${response.status})`)
  return response.json() as Promise<T>
}

function plainText(html: string) {
  return html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim()
}

type ApiExercise = {
  id: number
  category: { id: number; name: string }
  equipment: { id: number; name: string }[]
  muscles: { id: number; name: string; name_en: string }[]
  muscles_secondary: { id: number; name: string; name_en: string }[]
  images: { image: string }[]
  translations: { language: number; name: string; description: string }[]
}

type ApiPage<T> = { count: number; results: T[] }

function mapExercise(item: ApiExercise, language: Language = 'en'): Exercise {
  const preferredLanguage = language === 'uk' ? 15 : 2
  const translated =
    item.translations.find((translation) => translation.language === preferredLanguage) ??
    item.translations.find((translation) => translation.name) ??
    item.translations[0]
  return {
    id: item.id,
    name: translated?.name || `Exercise ${item.id}`,
    description: plainText(translated?.description ?? ''),
    category: item.category,
    equipment: item.equipment.map((item) => item.name),
    muscles: item.muscles.map((item) => item.name_en || item.name),
    secondaryMuscles: item.muscles_secondary.map((item) => item.name_en || item.name),
    imageUrl: item.images[0]?.image,
  }
}

export const workoutRepository = {
  getCategories: (signal?: AbortSignal) =>
    request<ApiPage<ExerciseCategory>>('/category/?limit=100', signal).then(
      (response) => response.results,
    ),

  getExercises: async (language: Language = 'en', signal?: AbortSignal): Promise<Exercise[]> => {
    const response = await request<ApiPage<ApiExercise>>('/exerciseinfo/?limit=100&offset=0', signal)
    return response.results.map((item) => mapExercise(item, language)).filter((exercise) => exercise.name && exercise.category)
  },

  getExerciseById: async (id: number, language: Language = 'en', signal?: AbortSignal): Promise<Exercise> => {
    const exercise = await request<ApiExercise>(`/exerciseinfo/${id}/`, signal)
    return mapExercise(exercise, language)
  },
}
