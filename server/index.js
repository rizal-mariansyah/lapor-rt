import { Hono } from "hono";
import { count, eq } from "drizzle-orm";
import { db } from "./db.js";
import { users } from "../src/db/schema.js";
import { sign, verify } from "hono/jwt";
import { createMiddleware } from "hono/factory";
import { cors } from "hono/cors";

// Membuat aplikasi backend Hono
const app = new Hono();
// Mengizinkan frontend mengakses backend
app.use(
  "*",
  cors({
    origin: [
      "http://localhost:5173",
      "http://127.0.0.1:5173",
    ],
    allowMethods: ["GET", "POST", "OPTIONS"],
    allowHeaders: ["Content-Type", "Authorization"],
  }),
);


// Middleware untuk memeriksa token login
const authMiddleware = createMiddleware(async (c, next) => {
  // Mengambil token dari header permintaan
  const authHeader = c.req.header("Authorization");

  // Memeriksa apakah token tersedia
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return c.json(
      {
        success: false,
        message: "Kamu harus login terlebih dahulu.",
      },
      401,
    );
  }

  // Mengambil bagian token saja
  const token = authHeader.slice(7);

  try {
    // Memeriksa keaslian dan masa berlaku token
    const payload = await verify(token, c.env.JWT_SECRET, "HS256");

    // Menyimpan identitas pengguna untuk route berikutnya
    c.set("user", payload);

    // Melanjutkan permintaan ke route tujuan
    await next();
  } catch (error) {
    console.error("JWT verification error:", error);

    return c.json(
      {
        success: false,
        message: "Token tidak valid atau sudah kedaluwarsa.",
      },
      401,
    );
  }
});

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

// Fungsi untuk memeriksa password saat login
async function verifyPassword(password, storedHash) {
  // Memisahkan salt dan hash dari database
  const [saltHex, hashHex] = storedHash.split(":");

  // Mengubah hexadecimal menjadi data byte
  const fromHex = (hex) =>
    new Uint8Array(hex.match(/.{2}/g).map((byte) => parseInt(byte, 16)));

  const salt = fromHex(saltHex);
  const originalHash = fromHex(hashHex);

  // Mengubah password menjadi data
  const encoder = new TextEncoder();
  const passwordData = encoder.encode(password);

  // Membuat kunci dari password yang dimasukkan
  const key = await crypto.subtle.importKey(
    "raw",
    passwordData,
    "PBKDF2",
    false,
    ["deriveBits"],
  );

  // Menghitung hash password yang dimasukkan
  const newHash = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: salt,
      iterations: 310000,
      hash: "SHA-256",
    },
    key,
    256,
  );

  // Membandingkan hash
  const result = new Uint8Array(newHash);

  let difference = result.length ^ originalHash.length;

  for (let i = 0; i < result.length; i++) {
    difference |= result[i] ^ originalHash[i];
  }

  return difference === 0;
}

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

// API untuk login warga dan admin
app.post("/api/login", async (c) => {
  try {
    // Mengambil data dari permintaan frontend
    const body = await c.req.json();

    const { identitas, password } = body;

    // Memeriksa input
    if (
      typeof identitas !== "string" ||
      typeof password !== "string" ||
      !identitas.trim() ||
      !password
    ) {
      return c.json(
        {
          success: false,
          message: "Identitas dan password wajib diisi.",
        },
        400,
      );
    }

    // Menentukan pencarian berdasarkan identitas
    const kolom = /^0[0-9]{9,12}$/.test(identitas.trim()) ? "noHp" : "username";

    // Mencari akun di database
    const hasil = await db(c.env.DB)
      .select()
      .from(users)
      .where(eq(users[kolom], identitas.trim()))
      .limit(1);

    const user = hasil[0];

    // Memeriksa akun dan password
    if (!user || !(await verifyPassword(password, user.password))) {
      return c.json(
        {
          success: false,
          message: "Identitas atau password salah.",
        },
        401,
      );
    }

    // Memeriksa status akun
    if (user.status !== "aktif") {
      return c.json(
        {
          success: false,
          message: "Akun tidak aktif.",
        },
        403,
      );
    }

    // Membuat token login
    const token = await sign(
      {
        id: user.id,
        role: user.role,
        exp: Math.floor(Date.now() / 1000) + 60 * 60 * 8,
      },
      c.env.JWT_SECRET,
    );

    // Mengirim hasil login
    return c.json({
      success: true,
      message: "Login berhasil.",
      token,
      user: {
        id: user.id,
        nama: user.nama,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Login error:", error);

    return c.json(
      {
        success: false,
        message: "Terjadi kesalahan pada server.",
      },
      500,
    );
  }
});

// API untuk menguji middleware login
app.get("/api/protected", authMiddleware, (c) => {
  // Mengambil identitas pengguna dari token
  const user = c.get("user");

  return c.json({
    success: true,
    message: "Kamu berhasil mengakses halaman yang dilindungi!",
    user: {
      id: user.id,
      role: user.role,
    },
  });
});

// Menjalankan aplikasi di Cloudflare Workers
export default app;
