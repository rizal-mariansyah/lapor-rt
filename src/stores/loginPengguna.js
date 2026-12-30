import { defineStore } from "pinia";
import { ref } from "vue";

// Menyimpan informasi login pengguna
export const useAuthStore = defineStore("auth", () => {
  const token = ref("");
  const user = ref(null);

  // Menyimpan data setelah login berhasil
  function setLogin(data) {
    token.value = data.token;
    user.value = data.user;
  }

  // Menghapus data ketika logout
  function logout() {
    token.value = "";
    user.value = null;
  }

  return {
    token,
    user,
    setLogin,
    logout,
  };
});
