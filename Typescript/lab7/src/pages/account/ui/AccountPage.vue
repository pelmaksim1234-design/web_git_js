<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { Form, Field, ErrorMessage } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import { z } from 'zod'
import { useAccountStore } from '@/entities/account'
import { useRecipeClientStore } from '@/entities/recipe'
import { useMealPlanStore } from '@/entities/meal-plan'
import { translate } from '@/shared/i18n'
import { PageHeader } from '@/shared/ui'

const account = useAccountStore()
const recipes = useRecipeClientStore()
const mealPlan = useMealPlanStore()
const saved = ref(false)

const profileSchema = z.object({
  name: z.string().trim().min(2, 'Name must contain at least 2 characters').max(60),
  goal: z.string().trim().min(5, 'Goal must contain at least 5 characters').max(180),
})

function saveProfile(values: Record<string, unknown>) {
  const parsed = profileSchema.safeParse(values)
  if (!parsed.success) return
  account.setName(parsed.data.name)
  account.setGoal(parsed.data.goal)
  saved.value = true
}
</script>

<template>
  <section class="page account-page">
    <div class="account-heading">
      <div class="account-avatar" aria-hidden="true">{{ account.name.slice(0, 1).toUpperCase() }}</div>
      <div>
        <span class="eyebrow">{{ translate(account.language, 'member') }}</span>
        <h1>{{ account.name }}</h1>
        <p>{{ account.email }}</p>
      </div>
    </div>

    <div class="account-layout">
      <Form
        class="account-profile"
        :validation-schema="toTypedSchema(profileSchema)"
        :initial-values="{ name: account.name, goal: account.goal }"
        @submit="saveProfile"
      >
        <h2>{{ translate(account.language, 'editProfile') }}</h2>
        <label>
          <span>{{ translate(account.language, 'name') }}</span>
          <Field name="name" type="text" />
          <ErrorMessage name="name" class="form-error" />
        </label>
        <label>
          <span>{{ translate(account.language, 'goal') }}</span>
          <Field name="goal" type="text" />
          <ErrorMessage name="goal" class="form-error" />
        </label>
        <button class="button button--primary" type="submit">{{ translate(account.language, 'save') }}</button>
        <p v-if="saved" class="form-success" role="status">{{ translate(account.language, 'profileSaved') }}</p>
      </Form>

      <div class="account-overview">
        <PageHeader :title="translate(account.language, 'accountTitle')" />
        <div class="account-stats">
          <div><strong>{{ recipes.favorites.length }}</strong><span>{{ translate(account.language, 'savedFavorites') }}</span></div>
          <div><strong>{{ mealPlan.meals.length }}</strong><span>{{ translate(account.language, 'plannedMeals') }}</span></div>
        </div>
        <div class="account-goal">
          <strong>{{ translate(account.language, 'cookingGoal') }}</strong>
          <p>{{ account.goal }}</p>
        </div>
        <section class="account-plan">
          <h2>{{ translate(account.language, 'weeklyPlan') }}</h2>
          <ul>
            <li v-for="meal in mealPlan.meals" :key="`${meal.recipeId}-${meal.day}`">
              <span>
                {{ account.language === 'uk'
                  ? ({ Monday:'Понеділок', Tuesday:'Вівторок', Wednesday:'Середа', Thursday:'Четвер', Friday:'Пʼятниця', Saturday:'Субота', Sunday:'Неділя' } as Record<string, string>)[meal.day] ?? meal.day
                  : meal.day }}
              </span>
              <div><strong>{{ meal.recipeName }}</strong><small>{{ meal.mealType }}</small></div>
            </li>
          </ul>
          <RouterLink class="button button--secondary" to="/meal-plan">
            {{ translate(account.language, 'viewPlan') }}
          </RouterLink>
        </section>
      </div>
    </div>
  </section>
</template>
