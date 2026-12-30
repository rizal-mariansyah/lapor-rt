<script setup>
import { useRouter } from "vue-router";
import { useAuthStore } from "../stores/loginPengguna";

const authStore = useAuthStore();
const router = useRouter();

// Fungsi untuk keluar dari akun
function logout() {
  authStore.logout();
  router.push("/login");
}
</script>

<template>
  <div class="dashboard">
    <h1>Selamat Datang di Lapor RT</h1>
    <p>Aplikasi komunikasi dan laporan warga.</p>

    <!-- Tombol Login, Daftar, dan Keluar -->
    <div class="auth-buttons">
      <RouterLink to="/login" class="btn-login"> Login </RouterLink>

      <RouterLink to="/register" class="btn-register"> Daftar </RouterLink>

      <button class="btn-logout" @click="logout">Keluar</button>
    </div>

    <!-- Ringkasan informasi -->
    <div class="dashboard-cards">
      <div class="card">
        <h3>Chat RT</h3>
        <p>Hubungi Ketua RT</p>
      </div>

      <div class="card">
        <h3>Laporan</h3>
        <p>Sampaikan laporan warga</p>
      </div>

      <div class="card">
        <h3>Kegiatan</h3>
        <p>Lihat jadwal kegiatan</p>
      </div>

      <div class="card">
        <h3>Pengumuman</h3>
        <p>Informasi terbaru warga</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.auth-buttons {
  display: flex;
  gap: 12px;
  margin: 20px 0;
}

.btn-login,
.btn-register,
.btn-logout {
  padding: 10px 22px;
  border-radius: 7px;
  text-decoration: none;
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
}

.btn-login,
.btn-logout {
  background: #15803d;
  color: white;
  border: none;
}

.btn-register {
  background: white;
  color: #15803d;
  border: 1px solid #15803d;
}
</style>
