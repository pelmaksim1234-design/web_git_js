<script setup lang="ts">
import { useAccountStore } from '@/entities/account'
const account = useAccountStore()
defineProps<{ active: boolean }>()
defineEmits<{ toggle: [] }>()
</script>

<template>
  <button
    class="favorite-button favorite-button--large"
    type="button"
    :aria-pressed="active"
    @click="$emit('toggle')"
  >
    {{ active
      ? (account.language === 'uk' ? '♥ Збережено' : '♥ Saved')
      : (account.language === 'uk' ? '♡ Зберегти' : '♡ Save recipe') }}
  </button>
</template>
