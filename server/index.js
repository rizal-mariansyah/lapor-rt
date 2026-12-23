import { Hono } from "hono";
import { count } from "drizzle-orm";
import { db } from "./db.js";
import { users } from "../src/db/schema.js";

// Membuat aplikasi backend Hono
const app = new Hono();

// API untuk memeriksa apakah backend berjalan
app.get("/api/health", (c) => {
  return c.json({
    success: true,
    message: "Backend Lapor RT berhasil berjalan!",
  });
});

// API untuk memeriksa koneksi database
app.get("/api/db-check", async (c) => {
  // Menghubungkan Drizzle dengan database D1
  const database = db(c.env.DB);

  // Menghitung jumlah akun di tabel users
  const result = await database
    .select({ total: count() })
    .from(users);

  return c.json({
    success: true,
    message: "Database berhasil terhubung!",
    total_users: result[0].total,
  });
});

// Menjalankan aplikasi di Cloudflare Workers
export default app;