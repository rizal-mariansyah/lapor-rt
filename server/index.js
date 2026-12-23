
import { Hono } from "hono";

// Membuat aplikasi backend Hono
const app = new Hono();

// API untuk memeriksa apakah backend berjalan
app.get("/api/health", (c) => {
  return c.json({
    success: true,
    message: "Backend Lapor RT berhasil berjalan!",
  });
});

// Menjalankan aplikasi di Cloudflare Workers
export default app;
