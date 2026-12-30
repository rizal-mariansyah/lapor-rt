<template>
  <div class="register-container">
    <div class="register-card">
      <h1>Lapor RT</h1>
      <p class="subtitle">Buat akun warga baru</p>

      <form @submit.prevent="register">
        <div class="form-group">
          <label>Nama Lengkap</label>
          <input
            v-model="nama"
            type="text"
            placeholder="Masukkan nama lengkap"
            required
          />
        </div>

        <div class="form-group">
          <label>Nomor HP</label>
          <input
            v-model="nomorHp"
            type="tel"
            placeholder="Masukkan nomor HP"
            required
          />
        </div>

        <div class="form-group">
          <label>Password</label>

          <div class="password-wrapper">
            <input
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              placeholder="Buat password"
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

        <div class="form-group">
          <label>Konfirmasi Password</label>

          <div class="password-wrapper">
            <input
              v-model="konfirmasiPassword"
              :type="showConfirmPassword ? 'text' : 'password'"
              placeholder="Ulangi password"
              required
            />

            <button
              type="button"
              class="toggle-password"
              @click="showConfirmPassword = !showConfirmPassword"
            >
              {{ showConfirmPassword ? "🙈" : "👁" }}
            </button>
          </div>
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
import { ref } from "vue";
import { useRouter } from "vue-router";

// Mengatur tampilan password
const showPassword = ref(false);
const showConfirmPassword = ref(false);

// Menampung data formulir
const nama = ref("");
const nomorHp = ref("");
const password = ref("");
const konfirmasiPassword = ref("");

const router = useRouter();

// Fungsi registrasi warga
async function register() {
  // Memeriksa apakah password sama
  if (password.value !== konfirmasiPassword.value) {
    alert("Password dan konfirmasi password tidak sama!");
    return;
  }

  try {
    // Mengirim data ke backend Hono
    const response = await fetch("http://127.0.0.1:8787/api/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        nama: nama.value,
        noHp: nomorHp.value,
        password: password.value,
      }),
    });

    const hasil = await response.json();

    // Jika registrasi berhasil
    if (hasil.success) {
      alert(hasil.message);
      router.push("/login");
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
