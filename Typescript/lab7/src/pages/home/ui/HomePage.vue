<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useRecipeClientStore } from '@/entities/recipe'
import { useMealPlanStore } from '@/entities/meal-plan'
import { useAccountStore } from '@/entities/account'
import { translate } from '@/shared/i18n'

const account = useAccountStore()
const recipes = useRecipeClientStore()
const plan = useMealPlanStore()
</script>

<template>
  <section class="home page">
    <div class="home__copy">
      <span class="eyebrow">{{ translate(account.language, 'planWithFlavor') }}</span>
      <h1>{{ translate(account.language, 'makeEveryMeal') }}</h1>
      <p>{{ translate(account.language, 'homeDescription') }}</p>
      <div class="home__actions">
        <RouterLink class="button button--primary" to="/recipes">{{ translate(account.language, 'exploreRecipes') }}</RouterLink>
        <RouterLink class="button button--secondary" to="/meal-plan">{{ translate(account.language, 'mealPlan') }}</RouterLink>
      </div>
    </div>
    <div class="home__stats" aria-label="Recipe summary">
      <div><strong>{{ recipes.favorites.length }}</strong><span>{{ translate(account.language, 'savedRecipes') }}</span></div>
      <div><strong>{{ plan.meals.length }}</strong><span>{{ translate(account.language, 'mealsPlanned') }}</span></div>
    </div>
  </section>
</template>
