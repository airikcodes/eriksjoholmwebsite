import { NextRequest } from 'next/server';
import { db, ensureTable, EVENTS } from '@/lib/listen-stats';
import { SMARTLINK_SONGS } from '@/lib/smartlink-songs';

const BOTS = /bot|crawl|spider|preview|facebookexternalhit|headless|lighthouse/i;

export async function POST(request: NextRequest) {
  const done = new Response(null, { status: 204 });
  const sql = db();
  const ua = request.headers.get('user-agent') ?? '';
  if (!sql || BOTS.test(ua)) return done;
  try {
    const { event, song } = JSON.parse(await request.text()) as { event?: string; song?: string };
    if (!EVENTS.includes(event as (typeof EVENTS)[number]) || !song || !Object.hasOwn(SMARTLINK_SONGS, song)) return done;
    const country = (request.headers.get('x-vercel-ip-country') ?? '??').slice(0, 2);
    const device = /mobile|android|iphone|ipad/i.test(ua) ? 'phone' : 'computer';
    const env = process.env.VERCEL_ENV ?? 'local';
    await ensureTable(sql);
    await sql`INSERT INTO listen_counts (day, env, song, event, country, device, n)
      VALUES ((now() AT TIME ZONE 'Europe/Zurich')::date, ${env}, ${song}, ${event}, ${country}, ${device}, 1)
      ON CONFLICT (day, env, song, event, country, device) DO UPDATE SET n = listen_counts.n + 1`;
  } catch (e) {
    console.error('listen-event', e);
  }
  return done;
}
