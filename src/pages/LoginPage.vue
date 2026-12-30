<template>
  <div class="login-container">
    <div class="login-card">
      <h1>Lapor RT</h1>
      <p class="subtitle">Silakan masuk ke akun Anda</p>

      <form @submit.prevent="login">
        <div class="form-group">
          <label>Nomor HP / Username</label>
          <input
            v-model="identitas"
            type="text"
            placeholder="Masukkan nomor HP atau username"
            required
          />
        </div>

        <div class="form-group">
          <label>Password</label>

          <div class="password-wrapper">
            <input
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              placeholder="Masukkan password"
              required
            />

            <button
              type="button"
              class="toggle-password"
              @click="showPassword = !showPassword"
            >
              {{ showPassword ? "🙈" : "👁" }}
            </button>
          </div>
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
import { ref } from "vue";
import { useAuthStore } from "../stores/loginPengguna";
import { useRouter } from "vue-router";

// melihat atau menyembunyikan password
const showPassword = ref(false);

// Menggunakan penyimpanan login
const authStore = useAuthStore();

// Menggunakan router untuk berpindah halaman
const router = useRouter();

// Menyimpan identitas dan password
const identitas = ref("");
const password = ref("");

// Fungsi login
async function login() {
  try {
    const response = await fetch("http://127.0.0.1:8787/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        identitas: identitas.value,
        password: password.value,
      }),
    });

    const hasil = await response.json();

    // Jika login berhasil
    if (hasil.success) {
      // Menyimpan token dan data pengguna
      authStore.setLogin(hasil);

      // Mengarahkan pengguna ke halaman utama
      router.push("/");
    } else {
      alert(hasil.message);
    }
  } catch (error) {
    alert("Tidak dapat terhubung ke server.");
    console.error(error);
  }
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

.password-wrapper {
  position: relative;
}

.password-wrapper input {
  padding-right: 45px;
}

.toggle-password {
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  width: auto;
  padding: 5px;
  background: transparent;
  color: #555;
  border: none;
  cursor: pointer;
}

.toggle-password:hover {
  background: transparent;
}
</style>
