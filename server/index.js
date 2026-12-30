import { Hono } from "hono";
import { count, eq } from "drizzle-orm";
import { db } from "./db.js";
import { users } from "../src/db/schema.js";

// Membuat aplikasi backend Hono
const app = new Hono();

// Fungsi untuk mengamankan password
async function hashPassword(password) {
  // Membuat salt acak
  const salt = crypto.getRandomValues(new Uint8Array(16));

  // Mengubah password menjadi format yang bisa diproses
  const encoder = new TextEncoder();
  const passwordData = encoder.encode(password);

  // Membuat kunci dari password
  const key = await crypto.subtle.importKey(
    "raw",
    passwordData,
    "PBKDF2",
    false,
    ["deriveBits"],
  );

  // Memproses password menggunakan PBKDF2
  const hash = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: salt,
      iterations: 310000,
      hash: "SHA-256",
    },
    key,
    256,
  );

  // Mengubah data menjadi teks hexadecimal
  const toHex = (data) =>
    Array.from(data)
      .map((byte) => byte.toString(16).padStart(2, "0"))
      .join("");

  return `${toHex(salt)}:${toHex(new Uint8Array(hash))}`;
}

// API untuk registrasi warga
app.post("/api/register", async (c) => {
  // Mengambil data yang dikirim dari frontend
  const body = await c.req.json();

  // Mengambil data dari formulir
  const { nama, noHp, password } = body;

  // Memeriksa apakah semua data sudah diisi
  if (!nama || !noHp || !password) {
    return c.json(
      {
        success: false,
        message: "Semua data wajib diisi!",
      },
      400,
    );
  }
  // Mencari apakah nomor HP sudah terdaftar
  const existingUser = await db(c.env.DB)
    .select()
    .from(users)
    .where(eq(users.noHp, noHp))
    .limit(1);

  // Jika nomor HP sudah digunakan
  if (existingUser.length > 0) {
    return c.json(
      {
        success: false,
        message: "Nomor HP sudah terdaftar!",
      },
      409,
    );
  }
});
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
  const result = await database.select({ total: count() }).from(users);

  return c.json({
    success: true,
    message: "Database berhasil terhubung!",
    total_users: result[0].total,
  });
});

// Menjalankan aplikasi di Cloudflare Workers
export default app;
