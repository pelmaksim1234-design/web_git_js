import type { Language } from './features/plans/store'

const translations = {
  en: {
    exercises: 'Exercises', plan: 'My plan', progress: 'Progress',
    personalTraining: 'Personal training', strongWeek: 'Build a stronger week.',
    homeDescription: 'Find exercises, create a focused plan, and keep every set moving forward.',
    explore: 'Explore exercises', openPlan: 'Open my plan', activePlans: 'Active plans',
    exercisesDone: 'Exercises done', plannedSets: 'Planned sets',
    library: 'Exercise library', movement: 'Find your movement.', resultExercises: 'exercises',
    search: 'Search', placeholder: 'Name or muscle', category: 'Category', allCategories: 'All categories',
    sort: 'Sort', nameAZ: 'Name A-Z', categorySort: 'Category', previous: 'Previous', next: 'Next',
    page: 'Page', of: 'of', noFilters: 'No exercises match these filters.', viewExercise: 'View exercise',
    fullBody: 'Full body', loading: 'Loading workouts...', loadError: 'Could not load workouts.',
    empty: 'Nothing to show yet.', retry: 'Try again', back: 'Back to exercises',
    equipment: 'Equipment', muscles: 'Primary muscles', none: 'None',
    noDescription: 'No description was provided for this exercise.',
    addToPlan: 'Add to workout plan', createFirst: 'Create a plan first:', openBuilder: 'Open plan builder',
    choosePlan: 'Choose a plan', planLabel: 'Plan', sets: 'Sets', reps: 'Reps', day: 'Day',
    adding: 'Adding...', addExercise: 'Add exercise', chooseWorkout: 'Choose a workout plan first.',
    notReady: 'Exercise data is not ready.', added: 'Exercise added to your plan.',
    personalPlan: 'Personal plan', shapeWeek: 'Shape your week.', createPlan: 'Create a plan',
    planName: 'Plan name', goal: 'Goal', creating: 'Creating...', created: 'Workout plan created.',
    savedPlans: 'Saved plans', delete: 'Delete', trainingLog: 'Training log',
    progressTitle: 'Your progress.', completed: 'Completed', scheduled: 'Scheduled', weekComplete: 'Week complete',
    noExercisesProgress: 'Add exercises to a plan to begin tracking progress.',
    noScheduled: 'No exercises scheduled yet.', switchTo: 'Switch to',
    account: 'Account', member: 'MOTION member', trainingProfile: 'Training profile',
    profileGoal: 'Weekly goal', profileGoalValue: 'Stay consistent and train 3 times a week',
    starterPlan: 'Starter plan', viewPlan: 'Open training plan', saveProfile: 'Save profile',
    profileSaved: 'Profile updated.',
  },
  uk: {
    exercises: 'Вправи', plan: 'Мій план', progress: 'Прогрес',
    personalTraining: 'Персональне тренування', strongWeek: 'Склади сильніший тиждень.',
    homeDescription: 'Знаходь вправи, створюй цілеспрямований план і виконуй кожен підхід.',
    explore: 'Знайти вправи', openPlan: 'Відкрити план', activePlans: 'Активні плани',
    exercisesDone: 'Виконані вправи', plannedSets: 'Заплановані вправи',
    library: 'Бібліотека вправ', movement: 'Знайди свою вправу.', resultExercises: 'вправ',
    search: 'Пошук', placeholder: 'Назва або мʼяз', category: 'Категорія', allCategories: 'Усі категорії',
    sort: 'Сортування', nameAZ: 'Назва А-Я', categorySort: 'Категорія', previous: 'Назад', next: 'Далі',
    page: 'Сторінка', of: 'з', noFilters: 'Немає вправ, що відповідають фільтрам.', viewExercise: 'Переглянути',
    fullBody: 'Усе тіло', loading: 'Завантаження вправ...', loadError: 'Не вдалося завантажити вправи.',
    empty: 'Тут ще нічого немає.', retry: 'Спробувати ще раз', back: 'Назад до вправ',
    equipment: 'Обладнання', muscles: 'Основні мʼязи', none: 'Без обладнання',
    noDescription: 'Для цієї вправи немає опису.', addToPlan: 'Додати до плану',
    createFirst: 'Спочатку створіть план:', openBuilder: 'Відкрити конструктор',
    choosePlan: 'Оберіть план', planLabel: 'План', sets: 'Підходи', reps: 'Повторення', day: 'День',
    adding: 'Додавання...', addExercise: 'Додати вправу', chooseWorkout: 'Спочатку оберіть план тренування.',
    notReady: 'Дані вправи ще не готові.', added: 'Вправу додано до плану.',
    personalPlan: 'Особистий план', shapeWeek: 'Склади свій тиждень.', createPlan: 'Створити план',
    planName: 'Назва плану', goal: 'Мета', creating: 'Створення...', created: 'План тренування створено.',
    savedPlans: 'Збережені плани', delete: 'Видалити', trainingLog: 'Журнал тренувань',
    progressTitle: 'Твій прогрес.', completed: 'Виконано', scheduled: 'Заплановано', weekComplete: 'Тиждень виконано',
    noExercisesProgress: 'Додайте вправи до плану, щоб почати відстеження прогресу.',
    noScheduled: 'Вправ ще не заплановано.', switchTo: 'Перемкнути на',
    account: 'Акаунт', member: 'Учасник MOTION', trainingProfile: 'Профіль тренувань',
    profileGoal: 'Мета на тиждень', profileGoalValue: 'Тренуватись регулярно — 3 рази на тиждень',
    starterPlan: 'Стартовий план', viewPlan: 'Відкрити план тренування', saveProfile: 'Зберегти профіль',
    profileSaved: 'Профіль оновлено.',
  },
} as const

export type TranslationKey = keyof typeof translations.en

export function t(language: Language, key: TranslationKey): string {
  return translations[language][key]
}

export const categoryNames: Record<string, Record<Language, string>> = {
  Abs: { en: 'Abs', uk: 'Прес' },
  Arms: { en: 'Arms', uk: 'Руки' },
  Back: { en: 'Back', uk: 'Спина' },
  Calves: { en: 'Calves', uk: 'Ліктьові мʼязи' },
  Chest: { en: 'Chest', uk: 'Груди' },
  Legs: { en: 'Legs', uk: 'Ноги' },
  Shoulders: { en: 'Shoulders', uk: 'Плечі' },
}
