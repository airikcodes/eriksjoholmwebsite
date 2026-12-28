// First-party, cookieless counts for the /listen landing page.
// Only daily totals are stored: no IP address, no visitor id, no cookie, nothing sent to third parties.
import { neon } from '@neondatabase/serverless';

export const EVENTS = ['view', 'cover', 'spotify', 'instagram', 'youtube', 'signup'] as const;

export function db() {
  const url = process.env.DATABASE_URL;
  return url ? neon(url) : null;
}

export async function ensureTable(sql: NonNullable<ReturnType<typeof db>>) {
  await sql`CREATE TABLE IF NOT EXISTS listen_counts (
    day date NOT NULL, env text NOT NULL, song text NOT NULL, event text NOT NULL,
    country text NOT NULL, device text NOT NULL, n integer NOT NULL DEFAULT 0,
    PRIMARY KEY (day, env, song, event, country, device))`;
}
