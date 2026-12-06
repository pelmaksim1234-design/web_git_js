<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { RecipeCard, useRecipes, useRecipeClientStore } from '@/entities/recipe'
import { RecipeFilters } from '@/features/recipe-filters'
import { PageHeader, RecipePagination, StatusPanel } from '@/shared/ui'
import { useAccountStore } from '@/entities/account'
import { translate } from '@/shared/i18n'

const router = useRouter()
const client = useRecipeClientStore()
const state = useRecipes()
const account = useAccountStore()
const cuisines = computed(() => [...new Set(state.filtered.value.map((recipe) => recipe.cuisine))].sort())

function openRecipe(id: number) {
  router.push(`/recipes/${id}`)
}
</script>

<template>
  <section class="page">
    <PageHeader :eyebrow="translate(account.language, 'recipeLibrary')" :title="translate(account.language, 'findFavorite')">
      <span class="result-count">{{ state.total.value }} {{ translate(account.language, 'recipesCount') }}</span>
    </PageHeader>

    <RecipeFilters
      v-model:search="state.search.value"
      v-model:cuisine="state.cuisine.value"
      v-model:sort="state.sort.value"
      :cuisines="cuisines"
    />

    <StatusPanel v-if="state.loading.value" type="loading" />
    <StatusPanel v-else-if="state.error.value" type="error" :message="state.error.value" @retry="state.load" />
    <StatusPanel v-else-if="state.filtered.value.length === 0" type="empty" :message="translate(account.language, 'noFilters')" />
    <div v-else class="recipe-grid">
      <TransitionGroup name="recipe">
        <RecipeCard
          v-for="recipe in state.filtered.value"
          :key="recipe.id"
          :recipe="recipe"
          :favorite="client.favorites.includes(recipe.id)"
          @open="openRecipe"
          @favorite="client.toggleFavorite"
        />
      </TransitionGroup>
    </div>

    <RecipePagination
      :page="state.page.value"
      :page-count="state.pageCount.value"
      @change="state.page.value = $event"
    />
  </section>
</template>
