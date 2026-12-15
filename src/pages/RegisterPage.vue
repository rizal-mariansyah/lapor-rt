<template>
  <div class="register-container">
    <div class="register-card">
      <h1>Lapor RT</h1>
      <p class="subtitle">Buat akun warga baru</p>

      <form @submit.prevent="register">
        <div class="form-group">
          <label>Nama Lengkap</label>
          <input type="text" placeholder="Masukkan nama lengkap" required />
        </div>

        <div class="form-group">
          <label>Email</label>
          <input type="email" placeholder="Masukkan email" required />
        </div>

        <div class="form-group">
          <label>Password</label>
          <input type="password" placeholder="Buat password" required />
        </div>

        <div class="form-group">
          <label>Konfirmasi Password</label>
          <input type="password" placeholder="Ulangi password" required />
        </div>

        <button type="submit">Daftar</button>
      </form>

      <p class="login-text">
        Sudah punya akun?
        <RouterLink to="/login">Login di sini</RouterLink>
      </p>
    </div>
  </div>
</template>

<script setup>
// Fungsi sementara untuk mencoba tombol daftar
function register() {
  alert("Form pendaftaran berhasil! Fitur registrasi akan dibuat nanti.");
}
</script>

<style scoped>
.register-container {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f0fdf4;
  padding: 20px;
}

.register-card {
  width: 100%;
  max-width: 420px;
  background: white;
  padding: 35px;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

h1 {
  text-align: center;
  color: #15803d;
  margin-bottom: 8px;
}

.subtitle {
  text-align: center;
  color: #666;
  margin-bottom: 25px;
}

.form-group {
  margin-bottom: 16px;
}

label {
  display: block;
  margin-bottom: 7px;
  font-weight: 600;
}

input {
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 7px;
  box-sizing: border-box;
}

button {
  width: 100%;
  padding: 12px;
  background: #15803d;
  color: white;
  border: none;
  border-radius: 7px;
  cursor: pointer;
  font-weight: bold;
}

button:hover {
  background: #166534;
}

.login-text {
  text-align: center;
  margin-top: 20px;
  font-size: 14px;
}

.login-text a {
  color: #15803d;
  text-decoration: none;
}
</style>
