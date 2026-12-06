<script setup lang="ts">
import { useAccountStore } from '@/entities/account'
import { translate } from '@/shared/i18n'
const account = useAccountStore()
defineProps<{ search: string; cuisine: string; sort: string; cuisines: string[] }>()
defineEmits<{
  'update:search': [value: string]
  'update:cuisine': [value: string]
  'update:sort': [value: string]
}>()
</script>

<template>
  <div class="filters" aria-label="Recipe filters">
    <label>
      <span>{{ translate(account.language, 'search') }}</span>
      <input
        type="search"
        :value="search"
        :placeholder="translate(account.language, 'recipeName')"
        @input="$emit('update:search', ($event.target as HTMLInputElement).value)"
      />
    </label>
    <label>
      <span>{{ translate(account.language, 'cuisine') }}</span>
      <select :value="cuisine" @change="$emit('update:cuisine', ($event.target as HTMLSelectElement).value)">
        <option value="all">{{ translate(account.language, 'allCuisines') }}</option>
        <option v-for="item in cuisines" :key="item" :value="item">{{ item }}</option>
      </select>
    </label>
    <label>
      <span>{{ translate(account.language, 'sort') }}</span>
      <select :value="sort" @change="$emit('update:sort', ($event.target as HTMLSelectElement).value)">
        <option value="name">{{ translate(account.language, 'nameAZ') }}</option>
        <option value="rating">{{ translate(account.language, 'highestRating') }}</option>
        <option value="time">{{ translate(account.language, 'shortestTime') }}</option>
      </select>
    </label>
  </div>
</template>
