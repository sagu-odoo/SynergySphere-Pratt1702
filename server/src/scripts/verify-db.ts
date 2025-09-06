// src/scripts/verify-db.ts
import { pool } from "../config/db";
import { env } from "../config/env";

async function main() {
  console.log("Verifying DB connection...");
  try {
    const nowRes = await pool.query("SELECT NOW() as now");
    console.log("✅ Connected to DB. Server time:", nowRes.rows[0].now);

    const tables = [env.tables.users, env.tables.projects, env.tables.tasks];

    const q = `
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public' AND table_name = ANY($1)
    `;
    const res = await pool.query(q, [tables]);
    const found = res.rows.map((r: any) => r.table_name);

    tables.forEach((t) => {
      if (found.includes(t)) {
        console.log(`  ✅ Table present: ${t}`);
      } else {
        console.log(`  ⚠️  Table missing: ${t}`);
      }
    });

    // If users table exists, show count (safe small check)
    if (found.includes(env.tables.users)) {
      const countRes = await pool.query(
        `SELECT COUNT(*)::int as count FROM ${env.tables.users}`
      );
      console.log(`  ℹ️  ${env.tables.users} rows:`, countRes.rows[0].count);
    }

    console.log("\nDB verification done.");
  } catch (err) {
    console.error("❌ DB verification failed:", (err as Error).message);
  } finally {
    await pool.end();
  }
}

main();
