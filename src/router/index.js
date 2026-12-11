
import { createRouter, createWebHistory } from 'vue-router'
import MainLayout from '../layouts/MainLayout.vue'

// Mengatur halaman utama dan halaman login
const routes = [
  {
    path: '/',
    component: MainLayout,

    // Halaman yang tampil di dalam MainLayout
    children: [
      {
        path: '',
        name: 'Dashboard',
        component: () => import('../pages/HomePage.vue')
      }
    ]
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('../pages/LoginPage.vue')
  }
]

// Mengaktifkan Router
const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
