// Konfigurasi Drizzle ORM
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./src/db/schema.js",
  out: "./drizzle",
  dialect: "sqlite",
  driver: "d1-http",
  dbCredentials: {
    accountId: "",
    databaseId: "0ef4f079-94e2-45c7-9514-7368125ab7ec",
    token: "",
  },
});