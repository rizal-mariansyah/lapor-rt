
import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";

// Tabel akun warga dan admin
export const users = sqliteTable("users", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  nama: text("nama").notNull(),
  noHp: text("no_hp").notNull().unique(),
  username: text("username").unique(),
  password: text("password").notNull(),
  role: text("role").notNull().default("warga"),
  status: text("status").notNull().default("aktif"),
});

// Tabel laporan warga
export const reports = sqliteTable("reports", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  userId: integer("user_id")
    .notNull()
    .references(() => users.id),
  judul: text("judul").notNull(),
  kategori: text("kategori").notNull(),
  deskripsi: text("deskripsi").notNull(),
  status: text("status").notNull().default("Menunggu"),
});
