export type ExerciseCategory = {
  id: number
  name: string
}

export type Exercise = {
  id: number
  name: string
  description: string
  category: ExerciseCategory
  equipment: string[]
  muscles: string[]
  secondaryMuscles: string[]
  imageUrl?: string
}
