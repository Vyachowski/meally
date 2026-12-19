import { sql } from "drizzle-orm";
import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import pg from "pg";

export type Db = NodePgDatabase;

export function createDatabase(connectionString: string): {
  db: Db;
  pool: pg.Pool;
} {
  const pool = new pg.Pool({ connectionString });
  const db = drizzle(pool);
  return { db, pool };
}

export async function pingDatabase(db: Db): Promise<void> {
  await db.execute(sql`select 1`);
}
