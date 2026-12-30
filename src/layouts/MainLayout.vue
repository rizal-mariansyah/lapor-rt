<script setup>
import { RouterLink, RouterView, useRouter } from "vue-router";
import { useAuthStore } from "../stores/loginPengguna";

// Mengakses penyimpanan login
const authStore = useAuthStore();

// Mengakses router
const router = useRouter();

// Fungsi untuk keluar dari akun
function logout() {
  authStore.logout();
  router.push("/login");
}
</script>

<template>
  <div class="app-layout">
    <!-- Sidebar navigasi -->
    <aside class="sidebar">
      <h2>Lapor RT</h2>
      <p class="subtitle">Portal Warga</p>

      <nav>
        <RouterLink to="/">Dashboard</RouterLink>
        <RouterLink to="/chat">Chat RT</RouterLink>
        <RouterLink to="/laporan">Laporan</RouterLink>
        <RouterLink to="/kegiatan">Kegiatan</RouterLink>
        <RouterLink to="/pengumuman">Pengumuman</RouterLink>
        <RouterLink to="/profil">Profil Saya</RouterLink>
      </nav>
    </aside>

    <!-- Bagian isi halaman -->
    <main class="main-content">
      <header class="topbar">
        <span>Selamat Datang di Lapor RT</span>
      </header>

      <section class="page-content">
        <RouterView />
      </section>
    </main>
  </div>
</template>

<style scoped>


.topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 25px;
  background-color: white;
  border-bottom: 1px solid #e5e7eb;
}
</style>
