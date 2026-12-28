// Private stats page: /api/listen-stats. Any user name, password = STATS_PASSWORD.
import { NextRequest } from 'next/server';
import { db, ensureTable, EVENTS } from '@/lib/listen-stats';

export const dynamic = 'force-dynamic';

const esc = (s: unknown) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

export async function GET(request: NextRequest) {
  const password = process.env.STATS_PASSWORD;
  if (!password) return new Response('Not found', { status: 404 });
  const auth = request.headers.get('authorization') ?? '';
  const given = auth.startsWith('Basic ') ? Buffer.from(auth.slice(6), 'base64').toString().split(':').slice(1).join(':') : '';
  if (given !== password) return new Response('Password needed', { status: 401, headers: { 'WWW-Authenticate': 'Basic realm="stats"' } });
  const sql = db();
  if (!sql) return new Response('DATABASE_URL is not set', { status: 500 });
  await ensureTable(sql);
  const env = process.env.VERCEL_ENV ?? 'local';
  const rows = (await sql`SELECT day::text AS day, song, event, country, device, n FROM listen_counts
    WHERE env = ${env} AND day > (now() AT TIME ZONE 'Europe/Zurich')::date - 30`) as { day: string; song: string; event: string; country: string; device: string; n: number }[];

  const table = (title: string, key: 'day' | 'country' | 'device' | 'song') => {
    const groups = new Map<string, Record<string, number>>();
    for (const r of rows) {
      const g = groups.get(r[key]) ?? {};
      g[r.event] = (g[r.event] ?? 0) + r.n;
      groups.set(r[key], g);
    }
    const sorted = [...groups].sort((a, b) => (key === 'day' ? b[0].localeCompare(a[0]) : (b[1].view ?? 0) - (a[1].view ?? 0)));
    return `<h2>${title}</h2><table><tr><th>${title}</th>${EVENTS.map((e) => `<th>${e}</th>`).join('')}</tr>${sorted
      .map(([k, g]) => `<tr><td>${esc(k)}</td>${EVENTS.map((e) => `<td>${g[e] ?? 0}</td>`).join('')}</tr>`)
      .join('')}</table>`;
  };

  const html = `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>/listen stats</title>
<style>body{font:14px system-ui;margin:1.5rem}table{border-collapse:collapse}td,th{border-bottom:1px solid #ddd;padding:.3rem .6rem;text-align:right}td:first-child,th:first-child{text-align:left}</style>
<h1>/listen, last 30 days</h1>${table('day', 'day')}${table('country', 'country')}${table('device', 'device')}${table('song', 'song')}`;
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
}
