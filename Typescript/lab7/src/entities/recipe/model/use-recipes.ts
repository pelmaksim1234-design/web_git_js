import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { recipeRepository } from '../api/recipe.repository'
import type { Recipe } from './types'

const PAGE_SIZE = 9

export function useRecipes() {
  const route = useRoute()
  const router = useRouter()
  const items = ref<Recipe[]>([])
  const total = ref(0)
  const loading = ref(false)
  const error = ref('')
  let controller: AbortController | undefined

  const search = ref(String(route.query.search ?? ''))
  const cuisine = ref(String(route.query.cuisine ?? 'all'))
  const sort = ref(String(route.query.sort ?? 'name'))
  const page = ref(Math.max(1, Number(route.query.page ?? 1) || 1))

  const filtered = computed(() => {
    let result = [...items.value]
    if (cuisine.value !== 'all') {
      result = result.filter((recipe) => recipe.cuisine === cuisine.value)
    }
    if (sort.value === 'rating') {
      result.sort((a, b) => b.rating - a.rating)
    } else if (sort.value === 'time') {
      result.sort((a, b) => (a.prepTimeMinutes + a.cookTimeMinutes) - (b.prepTimeMinutes + b.cookTimeMinutes))
    } else {
      result.sort((a, b) => a.name.localeCompare(b.name))
    }
    return result
  })

  const pageCount = computed(() => Math.max(1, Math.ceil(total.value / PAGE_SIZE)))

  async function load() {
    controller?.abort()
    controller = new AbortController()
    loading.value = true
    error.value = ''
    try {
      const data = await recipeRepository.getPage(PAGE_SIZE, (page.value - 1) * PAGE_SIZE, search.value, controller.signal)
      items.value = data.items
      total.value = data.total
    } catch (reason) {
      if (!(reason instanceof DOMException)) {
        error.value = reason instanceof Error ? reason.message : 'Unable to load recipes.'
      }
    } finally {
      loading.value = false
    }
  }

  function syncUrl() {
    const query: Record<string, string> = {}
    if (search.value) query.search = search.value
    if (cuisine.value !== 'all') query.cuisine = cuisine.value
    if (sort.value !== 'name') query.sort = sort.value
    if (page.value > 1) query.page = String(page.value)
    router.replace({ query })
  }

  let debounceTimer: number | undefined
  watch(search, () => {
    window.clearTimeout(debounceTimer)
    debounceTimer = window.setTimeout(() => {
      page.value = 1
      syncUrl()
      void load()
    }, 350)
  })

  watch([cuisine, sort, page], () => {
    syncUrl()
    void load()
  })

  watch(() => route.query, (query) => {
    search.value = String(query.search ?? '')
    cuisine.value = String(query.cuisine ?? 'all')
    sort.value = String(query.sort ?? 'name')
    page.value = Math.max(1, Number(query.page ?? 1) || 1)
  })

  onBeforeUnmount(() => {
    controller?.abort()
    window.clearTimeout(debounceTimer)
  })

  void load()

  return { items, filtered, total, loading, error, search, cuisine, sort, page, pageCount, load }
}
