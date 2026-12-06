import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { PlannedMeal } from './types'

export const useMealPlanStore = defineStore('meal-plan', () => {
  const meals = ref<PlannedMeal[]>([
    { recipeId: 1, recipeName: 'Classic Margherita Pizza', day: 'Monday', mealType: 'Dinner' },
    { recipeId: 11, recipeName: 'Chicken Alfredo Pasta', day: 'Wednesday', mealType: 'Dinner' },
    { recipeId: 20, recipeName: 'Caprese Salad', day: 'Saturday', mealType: 'Lunch' },
  ])
  function addMeal(meal: PlannedMeal) {
    meals.value = [...meals.value, meal]
  }
  function removeMeal(recipeId: number, day: string) {
    meals.value = meals.value.filter((meal) => !(meal.recipeId === recipeId && meal.day === day))
  }
  return { meals, addMeal, removeMeal }
}, { persist: true })
