import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useRecipeClientStore = defineStore('recipe-client', () => {
  const favorites = ref<number[]>([1, 11, 20])
  const completedMeals = ref<number[]>([])
  const theme = ref<'light' | 'dark'>('light')

  function toggleFavorite(id: number) {
    favorites.value = favorites.value.includes(id)
      ? favorites.value.filter((item) => item !== id)
      : [...favorites.value, id]
  }

  function toggleCompleted(id: number) {
    completedMeals.value = completedMeals.value.includes(id)
      ? completedMeals.value.filter((item) => item !== id)
      : [...completedMeals.value, id]
  }

  function setTheme(value: 'light' | 'dark') {
    theme.value = value
  }

  return { favorites, completedMeals, theme, toggleFavorite, toggleCompleted, setTheme }
}, {
  persist: true,
})
