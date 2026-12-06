<script setup lang="ts">
import { RouterLink, RouterView, useRoute } from 'vue-router'
import { computed, onMounted } from 'vue'
import { useRecipeClientStore } from '@/entities/recipe'
import { useAccountStore } from '@/entities/account'
import { translate } from '@/shared/i18n'

const route = useRoute()
const client = useRecipeClientStore()
const account = useAccountStore()
const themeLabel = computed(() => client.theme === 'light'
  ? translate(account.language, 'dark')
  : translate(account.language, 'light'))

function toggleTheme() {
  client.setTheme(client.theme === 'light' ? 'dark' : 'light')
  document.documentElement.dataset.theme = client.theme
}

function toggleLanguage() {
  account.setLanguage(account.language === 'en' ? 'uk' : 'en')
  document.documentElement.lang = account.language
}

onMounted(() => {
  document.documentElement.dataset.theme = client.theme
  document.documentElement.lang = account.language
})
</script>

<template>
  <div class="app-shell">
    <header class="topbar">
      <RouterLink class="brand" to="/">
        <span class="brand__mark">N</span>
        <span>NOURISH</span>
      </RouterLink>
      <nav class="topbar__nav" aria-label="Main navigation">
        <RouterLink to="/recipes">{{ translate(account.language, 'recipes') }}</RouterLink>
        <RouterLink to="/favorites">{{ translate(account.language, 'favorites') }}</RouterLink>
        <RouterLink to="/meal-plan">{{ translate(account.language, 'mealPlan') }}</RouterLink>
        <RouterLink to="/account">{{ translate(account.language, 'account') }}</RouterLink>
      </nav>
      <div class="topbar__actions">
        <button
          class="language-toggle"
          type="button"
          :aria-label="account.language === 'en' ? 'Switch to Ukrainian' : 'Перемкнути на англійську'"
          @click="toggleLanguage"
        >{{ account.language === 'en' ? 'UK' : 'EN' }}</button>
        <button class="theme-toggle" type="button" @click="toggleTheme">{{ themeLabel }}</button>
      </div>
    </header>
    <RouterView :key="route.fullPath" />
  </div>
</template>
