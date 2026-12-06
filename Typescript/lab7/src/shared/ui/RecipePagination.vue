<script setup lang="ts">
import { useAccountStore } from '@/entities/account'
import { translate } from '@/shared/i18n'
const account = useAccountStore()
defineProps<{ page: number; pageCount: number }>()
defineEmits<{ change: [page: number] }>()
</script>

<template>
  <nav v-if="pageCount > 1" class="pagination" aria-label="Recipe pages">
    <button type="button" :disabled="page <= 1" @click="$emit('change', page - 1)">{{ translate(account.language, 'previous') }}</button>
    <span>{{ translate(account.language, 'page') }} {{ page }} {{ translate(account.language, 'of') }} {{ pageCount }}</span>
    <button type="button" :disabled="page >= pageCount" @click="$emit('change', page + 1)">{{ translate(account.language, 'next') }}</button>
  </nav>
</template>
