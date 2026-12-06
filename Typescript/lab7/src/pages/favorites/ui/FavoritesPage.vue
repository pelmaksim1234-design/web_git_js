<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { RecipeCard, recipeRepository, useRecipeClientStore } from '@/entities/recipe'
import type { Recipe } from '@/entities/recipe'
import { PageHeader, StatusPanel } from '@/shared/ui'
import { useAccountStore } from '@/entities/account'
import { translate } from '@/shared/i18n'

const router = useRouter()
const client = useRecipeClientStore()
const account = useAccountStore()
const recipes = ref<Recipe[]>([])
const loading = ref(false)
const error = ref('')

async function load() {
  loading.value = true
  error.value = ''
  try {
    const unique = await Promise.all(client.favorites.map((id) => recipeRepository.getById(id)))
    recipes.value = unique
  } catch (reason) {
    error.value = reason instanceof Error ? reason.message : 'Unable to load favorites.'
  } finally {
    loading.value = false
  }
}

watch(() => client.favorites, () => void load(), { immediate: true, deep: true })
const favorites = computed(() => recipes.value)
</script>

<template>
  <section class="page">
    <PageHeader :eyebrow="translate(account.language, 'savedCollection')" :title="translate(account.language, 'favoriteRecipes')" />
    <StatusPanel v-if="loading" type="loading" />
    <StatusPanel v-else-if="error" type="error" :message="error" @retry="load" />
    <StatusPanel v-else-if="favorites.length === 0" type="empty" :message="translate(account.language, 'noFavorites')" />
    <div v-else class="recipe-grid">
      <RecipeCard
        v-for="recipe in favorites"
        :key="recipe.id"
        :recipe="recipe"
        :favorite="true"
        @open="router.push(`/recipes/${$event}`)"
        @favorite="client.toggleFavorite"
      />
    </div>
  </section>
</template>
