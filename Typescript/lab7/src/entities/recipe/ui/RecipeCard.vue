<script setup lang="ts">
import type { Recipe } from '../model/types'
import { useAccountStore } from '@/entities/account'
import { translate } from '@/shared/i18n'
const account = useAccountStore()

const props = defineProps<{ recipe: Recipe; favorite: boolean }>()
defineEmits<{ open: [id: number]; favorite: [id: number] }>()
</script>

<template>
  <article class="recipe-card">
    <button class="recipe-card__image" type="button" :aria-label="`Open ${props.recipe.name}`" @click="$emit('open', props.recipe.id)">
      <img :src="props.recipe.image" :alt="props.recipe.name" loading="lazy" />
    </button>
    <div class="recipe-card__body">
      <div class="recipe-card__meta">
        <span class="tag">{{ props.recipe.cuisine }}</span>
        <button
          class="favorite-button"
          type="button"
          :aria-pressed="props.favorite"
          :aria-label="props.favorite ? 'Remove from favorites' : 'Add to favorites'"
          @click="$emit('favorite', props.recipe.id)"
        >{{ props.favorite ? '♥' : '♡' }}</button>
      </div>
      <h2>{{ props.recipe.name }}</h2>
      <p>{{ props.recipe.difficulty }} · {{ props.recipe.prepTimeMinutes + props.recipe.cookTimeMinutes }} min</p>
      <button type="button" class="button button--text" @click="$emit('open', props.recipe.id)">{{ translate(account.language, 'viewRecipe') }}</button>
    </div>
  </article>
</template>
