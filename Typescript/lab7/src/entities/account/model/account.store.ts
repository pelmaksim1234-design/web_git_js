import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { AppLanguage } from '@/shared/i18n'

export const useAccountStore = defineStore('account', () => {
  const name = ref('Olena Kovalenko')
  const email = ref('olena.k@example.com')
  const goal = ref('Cook balanced meals 5 days a week')
  const language = ref<AppLanguage>('en')

  function setName(value: string) {
    name.value = value
  }

  function setGoal(value: string) {
    goal.value = value
  }

  function setLanguage(value: AppLanguage) {
    language.value = value
  }

  return { name, email, goal, language, setName, setGoal, setLanguage }
}, { persist: true })
