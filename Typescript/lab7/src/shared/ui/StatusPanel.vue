<script setup lang="ts">
import { useAccountStore } from '@/entities/account'
import { translate } from '@/shared/i18n'
const account = useAccountStore()
defineProps<{ type: 'loading' | 'error' | 'empty'; message?: string }>()
defineEmits<{ retry: [] }>()
</script>

<template>
  <div class="status-panel" :class="`status-panel--${type}`" :role="type === 'error' ? 'alert' : 'status'">
    <span v-if="type === 'loading'" class="status-panel__spinner" aria-hidden="true" />
    <p>{{ message ?? (type === 'loading'
      ? translate(account.language, 'loading')
      : type === 'error'
        ? translate(account.language, 'loadError')
        : translate(account.language, 'empty')) }}</p>
    <button v-if="type === 'error'" type="button" class="button button--secondary" @click="$emit('retry')">
      {{ translate(account.language, 'retry') }}
    </button>
  </div>
</template>
