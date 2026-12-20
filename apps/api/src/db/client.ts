import { sql } from "drizzle-orm";
import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import pg from "pg";

export type Db = NodePgDatabase;

export function createDatabase(connectionString: string): {
  db: Db;
  pool: pg.Pool;
} {
  // Below the web's 5s health poll; also caps waiting for a free pooled client.
  const pool = new pg.Pool({ connectionString, connectionTimeoutMillis: 3_000 });
  const db = drizzle(pool);
  return { db, pool };
}

export async function pingDatabase(db: Db): Promise<void> {
  await db.execute(sql`select 1`);
}
