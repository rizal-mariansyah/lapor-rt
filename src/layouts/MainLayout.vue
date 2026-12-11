
<script setup>
import { RouterLink, RouterView } from 'vue-router'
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
