<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { toTypedSchema } from '@vee-validate/zod'
import { Form, Field, ErrorMessage } from 'vee-validate'
import { z } from 'zod'
import { useRecipeDetails, useRecipeClientStore } from '@/entities/recipe'
import { useMealPlanStore } from '@/entities/meal-plan'
import { FavoriteButton } from '@/features/favorite-recipe'
import { StatusPanel } from '@/shared/ui'
import { useAccountStore } from '@/entities/account'
import { translate } from '@/shared/i18n'

const route = useRoute()
const id = computed(() => Number(route.params.id))
const state = useRecipeDetails(id.value)
const client = useRecipeClientStore()
const mealPlan = useMealPlanStore()
const account = useAccountStore()
const pending = ref(false)
const success = ref(false)

const planSchema = z.object({
  day: z.enum(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']),
  mealType: z.enum(['Breakfast', 'Lunch', 'Dinner']),
})

async function addToPlan(values: Record<string, unknown>) {
  const parsed = planSchema.safeParse(values)
  if (!parsed.success) return
  const planValues = parsed.data
  if (!state.recipe.value) return
  pending.value = true
  await new Promise((resolve) => window.setTimeout(resolve, 350))
  mealPlan.addMeal({
    recipeId: state.recipe.value.id,
    recipeName: state.recipe.value.name,
    day: planValues.day,
    mealType: planValues.mealType,
  })
  pending.value = false
  success.value = true
}
</script>

<template>
  <section class="page">
    <RouterLink class="back-link" to="/recipes">← {{ translate(account.language, 'backRecipes') }}</RouterLink>
    <StatusPanel v-if="state.loading.value" type="loading" />
    <StatusPanel v-else-if="state.error.value" type="error" :message="state.error.value" @retry="state.load" />
    <article v-else-if="state.recipe.value" class="recipe-detail">
      <div class="recipe-detail__visual">
        <img :src="state.recipe.value.image" :alt="state.recipe.value.name" />
      </div>
      <div class="recipe-detail__copy">
        <span class="tag">{{ state.recipe.value.cuisine }}</span>
        <h1>{{ state.recipe.value.name }}</h1>
        <p>{{ state.recipe.value.description }}</p>
        <div class="recipe-detail__meta">
          <div><strong>{{ state.recipe.value.prepTimeMinutes + state.recipe.value.cookTimeMinutes }}</strong><span>{{ translate(account.language, 'minutes') }}</span></div>
          <div><strong>{{ state.recipe.value.servings }}</strong><span>{{ translate(account.language, 'servings') }}</span></div>
          <div><strong>{{ state.recipe.value.rating }}</strong><span>{{ translate(account.language, 'rating') }}</span></div>
        </div>
        <FavoriteButton
          :active="client.favorites.includes(state.recipe.value.id)"
          @toggle="client.toggleFavorite(state.recipe.value!.id)"
        />

        <Form
          class="plan-form"
          :validation-schema="toTypedSchema(planSchema)"
          :initial-values="{ day: 'Monday', mealType: 'Dinner' }"
          @submit="addToPlan"
        >
          <h2>{{ translate(account.language, 'addMealPlan') }}</h2>
          <div class="form-row">
            <label>
              <span>{{ translate(account.language, 'day') }}</span>
              <Field name="day" as="select">
                <option v-for="day in ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']" :key="day" :value="day">
                  {{ account.language === 'uk'
                    ? ({ Monday:'Понеділок', Tuesday:'Вівторок', Wednesday:'Середа', Thursday:'Четвер', Friday:'Пʼятниця', Saturday:'Субота', Sunday:'Неділя' } as Record<string, string>)[day]
                    : day }}
                </option>
              </Field>
              <ErrorMessage name="day" class="form-error" />
            </label>
            <label>
              <span>{{ translate(account.language, 'meal') }}</span>
              <Field name="mealType" as="select">
                <option value="Breakfast">{{ translate(account.language, 'breakfast') }}</option>
                <option value="Lunch">{{ translate(account.language, 'lunch') }}</option>
                <option value="Dinner">{{ translate(account.language, 'dinner') }}</option>
              </Field>
              <ErrorMessage name="mealType" class="form-error" />
            </label>
          </div>
          <button class="button button--primary" type="submit" :disabled="pending">
            {{ pending ? translate(account.language, 'adding') : translate(account.language, 'addToPlan') }}
          </button>
          <p v-if="success" class="form-success" role="status">{{ translate(account.language, 'recipeAdded') }}</p>
        </Form>

        <div class="recipe-detail__lists">
          <section><h2>{{ translate(account.language, 'ingredients') }}</h2><ul><li v-for="item in state.recipe.value.ingredients" :key="item">{{ item }}</li></ul></section>
          <section><h2>{{ translate(account.language, 'instructions') }}</h2><ol><li v-for="item in state.recipe.value.instructions" :key="item">{{ item }}</li></ol></section>
        </div>
      </div>
    </article>
  </section>
</template>
