import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "./schema";

const { Pool } = pg;

if (!process.env.DATABASE_URL) {
  console.error(
    "\n❌ DATABASE_URL is not set.\n" +
    "   Get a free PostgreSQL database at https://neon.tech or https://supabase.com\n" +
    "   Then add DATABASE_URL=your_connection_string to your .env file\n"
  );
  process.exit(1);
}

export const pool = new Pool({ connectionString: process.env.DATABASE_URL });
export const db = drizzle(pool, { schema });

export * from "./schema";
