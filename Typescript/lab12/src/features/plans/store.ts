import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type PlanExercise = {
  exerciseId: number
  exerciseName: string
  sets: number
  reps: number
  day: string
  completed: boolean
}

export type WorkoutPlan = {
  id: string
  name: string
  goal: string
  exercises: PlanExercise[]
  createdAt: string
}

export type Language = 'en' | 'uk'

type PlanState = {
  plans: WorkoutPlan[]
  theme: 'light' | 'dark'
  language: Language
  accountName: string
  addPlan: (plan: WorkoutPlan) => void
  updatePlan: (id: string, changes: Partial<Omit<WorkoutPlan, 'id'>>) => void
  deletePlan: (id: string) => void
  toggleExercise: (planId: string, exerciseId: number) => void
  addExercise: (planId: string, exercise: PlanExercise) => void
  setTheme: (theme: 'light' | 'dark') => void
  setLanguage: (language: Language) => void
  setAccountName: (accountName: string) => void
}

export const usePlanStore = create<PlanState>()(
  persist(
    (set) => ({
      plans: [
        {
          id: 'starter-week',
          name: 'Starter Strength Week',
          goal: 'Build consistency with a balanced full-body routine',
          createdAt: '2026-12-06T10:00:00.000Z',
          exercises: [
            { exerciseId: 9, exerciseName: 'Kettlebell Swing', sets: 3, reps: 12, day: 'Monday', completed: true },
            { exerciseId: 91, exerciseName: 'Bench Press', sets: 4, reps: 10, day: 'Wednesday', completed: false },
            { exerciseId: 123, exerciseName: 'Romanian Deadlift', sets: 3, reps: 10, day: 'Friday', completed: false },
          ],
        },
      ],
      theme: 'light',
      language: 'en',
      accountName: 'Alex Motion',
      addPlan: (plan) => set((state) => ({ plans: [plan, ...state.plans] })),
      updatePlan: (id, changes) =>
        set((state) => ({
          plans: state.plans.map((plan) => (plan.id === id ? { ...plan, ...changes } : plan)),
        })),
      deletePlan: (id) =>
        set((state) => ({ plans: state.plans.filter((plan) => plan.id !== id) })),
      toggleExercise: (planId, exerciseId) =>
        set((state) => ({
          plans: state.plans.map((plan) =>
            plan.id === planId
              ? {
                  ...plan,
                  exercises: plan.exercises.map((exercise) =>
                    exercise.exerciseId === exerciseId
                      ? { ...exercise, completed: !exercise.completed }
                      : exercise,
                  ),
                }
              : plan,
          ),
        })),
      addExercise: (planId, exercise) =>
        set((state) => ({
          plans: state.plans.map((plan) =>
            plan.id === planId ? { ...plan, exercises: [...plan.exercises, exercise] } : plan,
          ),
        })),
      setTheme: (theme) => set({ theme }),
      setLanguage: (language) => set({ language }),
      setAccountName: (accountName) => set({ accountName }),
    }),
    { name: 'workout-planner-state' },
  ),
)
