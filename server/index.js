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

// Fungsi untuk mengamankan password
async function hashPassword(password) {
  // Isi fungsi hashPassword tetap seperti sekarang
}

// Fungsi untuk memeriksa password saat login
async function verifyPassword(password, storedHash) {
  // Nanti isi kode verifikasi password di sini
}

// API untuk registrasi warga
app.post("/api/register", async (c) => {
  // Isi registrasi tetap seperti sekarang
});

// API untuk registrasi warga
app.post("/api/register", async (c) => {
  try {
    // Mengambil data yang dikirim dari frontend
    const body = await c.req.json();

    // Mengambil data dari formulir
    const { nama, noHp, password } = body;

    // Memeriksa kelengkapan dan tipe data
    if (
      typeof nama !== "string" ||
      typeof noHp !== "string" ||
      typeof password !== "string" ||
      !nama.trim() ||
      !noHp.trim() ||
      !password.trim()
    ) {
      return c.json(
        {
          success: false,
          message: "Semua data wajib diisi dengan format yang benar!",
        },
        400,
      );
    }
    // Memeriksa format nomor HP Indonesia
    const phonePattern = /^0[0-9]{9,12}$/;

    if (!phonePattern.test(noHp)) {
      return c.json(
        {
          success: false,
          message: "Format nomor HP tidak valid!",
        },
        400,
      );
    }
    // Membersihkan spasi di awal dan akhir nama
    const namaBersih = nama.trim();

    // Memeriksa panjang nama
    if (namaBersih.length < 3) {
      return c.json(
        {
          success: false,
          message: "Nama minimal 3 karakter!",
        },
        400,
      );
    }

    // Memeriksa panjang password
    if (password.length < 8) {
      return c.json(
        {
          success: false,
          message: "Password minimal 8 karakter!",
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
    // Mengamankan password sebelum disimpan
    const hashedPassword = await hashPassword(password);

    // Menyimpan akun warga ke database
    await db(c.env.DB).insert(users).values({
      nama: namaBersih,
      noHp: noHp,
      password: hashedPassword,
      role: "warga",
    });

    // Mengirim respons jika registrasi berhasil
    return c.json(
      {
        success: true,
        message: "Registrasi warga berhasil!",
      },
      201,
    );
  } catch (error) {
    // Mencatat kesalahan untuk diperiksa pengembang
    console.error("Gagal registrasi warga:", error);

    return c.json(
      {
        success: false,
        message: "Terjadi kesalahan saat registrasi. Silakan coba lagi.",
      },
      500,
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
