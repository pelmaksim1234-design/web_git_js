import { useQuery } from '@tanstack/react-query'
import { workoutRepository } from './repository'
import type { Language } from '../plans/store'

export const workoutKeys = {
  all: ['workouts'] as const,
  categories: () => [...workoutKeys.all, 'categories'] as const,
  list: (language: Language) => [...workoutKeys.all, 'list', language] as const,
  detail: (id: number, language: Language) => [...workoutKeys.all, 'detail', id, language] as const,
}

export function useCategories() {
  return useQuery({
    queryKey: workoutKeys.categories(),
    queryFn: ({ signal }) => workoutRepository.getCategories(signal),
  })
}

export function useExercises(language: Language) {
  return useQuery({
    queryKey: workoutKeys.list(language),
    queryFn: ({ signal }) => workoutRepository.getExercises(language, signal),
  })
}

export function useExercise(id: number, language: Language) {
  return useQuery({
    queryKey: workoutKeys.detail(id, language),
    queryFn: ({ signal }) => workoutRepository.getExerciseById(id, language, signal),
  })
}
