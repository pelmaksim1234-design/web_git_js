import { httpGet } from '@/shared/api'
import type { Recipe, RecipePage } from '../model/types'

type ApiRecipe = Recipe
type RecipesResponse = { recipes: ApiRecipe[]; total: number; skip: number; limit: number }

function mapRecipe(recipe: ApiRecipe): Recipe {
  return {
    ...recipe,
    description: recipe.instructions.slice(0, 2).join(' '),
  }
}

export const recipeRepository = {
  async getPage(limit: number, skip: number, query = '', signal?: AbortSignal): Promise<RecipePage> {
    const path = query.trim()
      ? `/recipes/search?limit=${limit}&skip=${skip}&q=${encodeURIComponent(query)}`
      : `/recipes?limit=${limit}&skip=${skip}`
    const data = await httpGet<RecipesResponse>(`https://dummyjson.com${path}`, signal)
    return {
      items: data.recipes.map(mapRecipe),
      total: data.total,
      skip: data.skip,
      limit: data.limit,
    }
  },
  async getById(id: number, signal?: AbortSignal): Promise<Recipe> {
    const recipe = await httpGet<ApiRecipe>(`https://dummyjson.com/recipes/${id}`, signal)
    return mapRecipe(recipe)
  },
}
