<script setup lang="ts">
import { Form, Field, ErrorMessage } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import { z } from 'zod'
import { useMealPlanStore } from '@/entities/meal-plan'
import { PageHeader, StatusPanel } from '@/shared/ui'
import { useAccountStore } from '@/entities/account'
import { translate } from '@/shared/i18n'

const planStore = useMealPlanStore()
const account = useAccountStore()
const planSchema = z.object({
  name: z.string().trim().min(3, 'Name must contain at least 3 characters').max(50),
})

async function createPlan(values: Record<string, unknown>) {
  const parsed = planSchema.safeParse(values)
  if (!parsed.success) return
  await new Promise((resolve) => window.setTimeout(resolve, 300))
  if (planStore.meals.length === 0) {
    planStore.addMeal({ recipeId: 1, recipeName: parsed.data.name, day: 'Monday', mealType: 'Dinner' })
  }
}
</script>

<template>
  <section class="page">
    <PageHeader :eyebrow="translate(account.language, 'weeklyMenu')" :title="translate(account.language, 'planDays')" />
    <div class="plan-layout">
      <Form class="plan-form" :validation-schema="toTypedSchema(planSchema)" :initial-values="{ name: '' }" @submit="createPlan">
        <h2>{{ translate(account.language, 'createMealEntry') }}</h2>
        <label>
          <span>{{ translate(account.language, 'mealName') }}</span>
          <Field name="name" type="text" :placeholder="translate(account.language, 'familyPasta')" />
          <ErrorMessage name="name" class="form-error" />
        </label>
        <button class="button button--primary" type="submit">{{ translate(account.language, 'addMonday') }}</button>
      </Form>

      <div class="plan-list">
        <h2>{{ translate(account.language, 'scheduledMeals') }}</h2>
        <StatusPanel v-if="planStore.meals.length === 0" type="empty" :message="translate(account.language, 'emptyPlan')" />
        <article v-for="meal in planStore.meals" :key="`${meal.recipeId}-${meal.day}-${meal.mealType}`" class="plan-card">
          <div>
            <span class="tag">
              {{ account.language === 'uk'
                ? ({ Monday:'Понеділок', Tuesday:'Вівторок', Wednesday:'Середа', Thursday:'Четвер', Friday:'Пʼятниця', Saturday:'Субота', Sunday:'Неділя' } as Record<string, string>)[meal.day] ?? meal.day
                : meal.day }}
              · {{ translate(account.language, meal.mealType.toLowerCase() as 'breakfast' | 'lunch' | 'dinner') }}
            </span>
            <h3>{{ meal.recipeName }}</h3>
          </div>
          <button type="button" class="icon-button" @click="planStore.removeMeal(meal.recipeId, meal.day)">{{ translate(account.language, 'remove') }}</button>
        </article>
      </div>
    </div>
  </section>
</template>
