<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useAccountStore } from '@/entities/account'
import { translate } from '@/shared/i18n'
const account = useAccountStore()
</script>

<template>
  <section class="page not-found">
    <span>404</span>
    <h1>{{ translate(account.language, 'notFoundTitle') }}</h1>
    <RouterLink class="button button--primary" to="/">{{ translate(account.language, 'returnHome') }}</RouterLink>
  </section>
</template>
