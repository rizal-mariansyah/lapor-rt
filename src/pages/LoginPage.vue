<template>
  <div class="login-container">
    <div class="login-card">
      <h1>Lapor RT</h1>
      <p class="subtitle">Silakan masuk ke akun Anda</p>

      <form @submit.prevent="login">
        <div class="form-group">
          <label>Email</label>
          <input type="email" placeholder="Masukkan email" required />
        </div>

        <div class="form-group">
          <label>Password</label>
          <input type="password" placeholder="Masukkan password" required />
        </div>

        <button type="submit">Masuk</button>
      </form>

      <p class="register-text">
        Belum punya akun?
        <RouterLink to="/register">Daftar di sini</RouterLink>
      </p>

      <RouterLink to="/" class="back-link"> Kembali ke Beranda </RouterLink>
    </div>
  </div>
</template>

<script setup>
// Fungsi sementara untuk mencoba tombol login
function login() {
  alert("Tampilan login berhasil! Fitur login akan dibuat nanti.");
}
</script>

<style scoped>
.login-container {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f0fdf4;
  padding: 20px;
}

.login-card {
  width: 100%;
  max-width: 400px;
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
  margin-bottom: 28px;
}

.form-group {
  margin-bottom: 18px;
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

.register-text {
  text-align: center;
  margin-top: 20px;
  font-size: 14px;
}

.register-text a,
.back-link {
  color: #15803d;
  text-decoration: none;
}

.back-link {
  display: block;
  text-align: center;
  margin-top: 18px;
  font-size: 14px;
}
</style>
