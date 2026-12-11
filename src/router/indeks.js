
import { createRouter, createWebHistory } from 'vue-router'

// Menghubungkan alamat halaman dengan file halaman
const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../pages/HomePage.vue')
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('../pages/LoginPage.vue')
  }
]

// Mengaktifkan pengaturan perpindahan halaman
const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
