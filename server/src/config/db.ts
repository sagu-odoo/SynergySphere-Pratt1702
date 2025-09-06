// src/config/db.ts
import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config(); // load .env variables

// Ensure DATABASE_URL exists
if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is not defined in .env");
}

// Create a new PostgreSQL pool
const db = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Optional: verify connection immediately
(async () => {
  try {
    const client = await db.connect();
    const res = await client.query("SELECT NOW() AS server_time");
    console.log(`✅ Connected to DB. Server time: ${res.rows[0].server_time}`);
    client.release();
  } catch (err) {
    console.error("❌ DB connection failed:", err);
    process.exit(1); // stop server if DB fails
  }
})();

export default db;
