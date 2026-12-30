import { createApp } from "vue";
import { createPinia } from "pinia";
import router from "./router";
import "./style.css";
import App from "./App.vue";

// Membuat aplikasi Vue
const app = createApp(App);

// Mengaktifkan penyimpanan data dan pengaturan halaman
app.use(createPinia());
app.use(router);

// Menampilkan aplikasi di browser
app.mount("#app");
