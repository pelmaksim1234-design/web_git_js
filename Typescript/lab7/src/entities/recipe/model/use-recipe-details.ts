import { onBeforeUnmount, ref, watch } from 'vue'
import { recipeRepository } from '../api/recipe.repository'
import type { Recipe } from './types'

export function useRecipeDetails(id: number) {
  const recipe = ref<Recipe | null>(null)
  const loading = ref(false)
  const error = ref('')
  let controller: AbortController | undefined

  async function load() {
    controller?.abort()
    controller = new AbortController()
    loading.value = true
    error.value = ''
    try {
      recipe.value = await recipeRepository.getById(id, controller.signal)
    } catch (reason) {
      if (!(reason instanceof DOMException)) {
        error.value = reason instanceof Error ? reason.message : 'Unable to load recipe.'
      }
    } finally {
      loading.value = false
    }
  }

  watch(() => id, () => void load(), { immediate: true })
  onBeforeUnmount(() => controller?.abort())

  return { recipe, loading, error, load }
}
