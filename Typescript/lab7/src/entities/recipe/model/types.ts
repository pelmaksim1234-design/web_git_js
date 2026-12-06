export type Recipe = {
  id: number
  name: string
  description: string
  cuisine: string
  mealType: string[]
  tags: string[]
  difficulty: string
  prepTimeMinutes: number
  cookTimeMinutes: number
  servings: number
  caloriesPerServing: number
  ingredients: string[]
  instructions: string[]
  image: string
  rating: number
  reviewCount: number
}

export type RecipePage = {
  items: Recipe[]
  total: number
  skip: number
  limit: number
}
