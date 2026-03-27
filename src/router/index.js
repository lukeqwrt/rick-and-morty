import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import CharactersView from '../views/CharactersView.vue'
import CategoryView from '../views/CategoryView.vue'
import NotFoundView from '../views/NotFoundView.vue'
import LocationView from '../views/LocationView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/choose',
      name: 'choose',
      component: CategoryView
    },
    {
      path: '/characters',
      name: 'characters',
      component: CharactersView
    },
    {
      path: '/locations',
      name: 'locations',
      component: LocationView
    },
    // CATCH error 404
    {
      path:'/:catchAll(.*)',
      name: 'notFound',
      component: NotFoundView
    }
  ]
})

export default router
