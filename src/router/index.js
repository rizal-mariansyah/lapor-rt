import { createRouter, createWebHistory } from "vue-router";
import MainLayout from "../layouts/MainLayout.vue";
import HomePage from "../pages/HomePage.vue";
import LoginPage from "../pages/LoginPage.vue";
import RegisterPage from "../pages/RegisterPage.vue";
import { useAuthStore } from "../stores/loginPengguna";

const routes = [
  {
    path: "/",
    component: MainLayout,
    children: [
      {
        path: "",
        name: "home",
        component: HomePage,
         meta: { requiresAuth: true },
      },
    ],
  },
  {
    path: "/login",
    name: "login",
    component: LoginPage,
  },
  {
    path: "/register",
    name: "register",
    component: RegisterPage,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// Memeriksa login sebelum membuka halaman
router.beforeEach((to) => {
  const authStore = useAuthStore();

  // Jika halaman membutuhkan login
  if (to.meta.requiresAuth && !authStore.token) {
    return { name: "login" };
  }
});

export default router;
