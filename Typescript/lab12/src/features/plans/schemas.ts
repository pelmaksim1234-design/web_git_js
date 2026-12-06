import { z } from 'zod'

export const planSchema = z.object({
  name: z.string().trim().min(3, 'Name must be at least 3 characters').max(50),
  goal: z.string().trim().min(5, 'Describe a goal with at least 5 characters').max(180),
})

export const plannedExerciseSchema = z.object({
  sets: z.number().int().min(1, 'Minimum 1 set').max(12),
  reps: z.number().int().min(1, 'Minimum 1 rep').max(100),
  day: z.enum(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']),
})

export type PlanFormValues = z.infer<typeof planSchema>
export type PlannedExerciseFormValues = z.infer<typeof plannedExerciseSchema>
