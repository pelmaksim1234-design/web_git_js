import { createRouter, createWebHashHistory } from 'vue-router'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: () => import('@/app/layouts/AppLayout.vue'),
      children: [
        { path: '', component: () => import('@/pages/home'), meta: { title: 'Home' } },
        { path: 'recipes', component: () => import('@/pages/recipes'), meta: { title: 'Recipes' } },
        { path: 'recipes/:id', component: () => import('@/pages/recipe-detail'), props: true, meta: { title: 'Recipe details' } },
        { path: 'favorites', component: () => import('@/pages/favorites'), meta: { title: 'Favorites' } },
        { path: 'meal-plan', component: () => import('@/pages/meal-plan'), meta: { title: 'Meal plan' } },
        { path: 'account', component: () => import('@/pages/account'), meta: { title: 'Account' } },
        { path: ':pathMatch(.*)*', component: () => import('@/pages/not-found'), meta: { title: 'Not found' } },
      ],
    },
  ],
  scrollBehavior: () => ({ top: 0 }),
})

router.afterEach((to) => {
  document.title = `${String(to.meta.title ?? 'Recipe Planner')} | Recipe Planner`
})

export default router
