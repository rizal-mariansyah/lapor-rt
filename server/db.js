
import { drizzle } from "drizzle-orm/d1";
import * as schema from "../src/db/schema.js";

// Membuat koneksi Drizzle ke database D1
export const db = (d1) => {
  return drizzle(d1, { schema });
};
