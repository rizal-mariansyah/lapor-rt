
-- Tabel akun warga dan admin
CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nama TEXT NOT NULL,
    no_hp TEXT NOT NULL UNIQUE,
    username TEXT UNIQUE,
    password TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'warga',
    status TEXT NOT NULL DEFAULT 'aktif'
);

-- Tabel laporan warga
CREATE TABLE reports (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    judul TEXT NOT NULL,
    kategori TEXT NOT NULL,
    deskripsi TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'Menunggu',
    FOREIGN KEY (user_id) REFERENCES users(id)
);
