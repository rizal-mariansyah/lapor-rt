import { sqliteTable, AnySQLiteColumn, integer, text, foreignKey } from "drizzle-orm/sqlite-core"
  import { sql } from "drizzle-orm"

export const users = sqliteTable("users", {
	id: integer().primaryKey({ autoIncrement: true }),
	nama: text().notNull(),
	noHp: text("no_hp").notNull(),
	username: text(),
	password: text().notNull(),
	role: text().default("warga").notNull(),
	status: text().default("aktif").notNull(),
});

export const reports = sqliteTable("reports", {
	id: integer().primaryKey({ autoIncrement: true }),
	userId: integer("user_id").notNull().references(() => users.id),
	judul: text().notNull(),
	kategori: text().notNull(),
	deskripsi: text().notNull(),
	status: text().default("Menunggu").notNull(),
});

