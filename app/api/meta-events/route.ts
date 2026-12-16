import { NextRequest } from 'next/server';

// Meta Conversions API relay. The browser calls this only after the visitor accepted the Pixel (see lib/track.ts),
// with the same event_id the Pixel used, so Meta de-duplicates browser and server copies of one event.
// Needs META_CAPI_TOKEN (Events Manager > Settings > Conversions API). Without it this route does nothing.
// META_CAPI_TEST_CODE is optional: set it to see events under "Test events" in Events Manager.
const PIXEL_ID = '3259562681023735';
const ALLOWED = new Set(['PageView', 'ViewContent', 'Lead', 'PreviewPlay', 'PlatformClick']);

function clean(v: unknown, max = 200): string | undefined {
  return typeof v === 'string' && v ? v.slice(0, max) : undefined;
}

export async function POST(request: NextRequest) {
  const token = process.env.META_CAPI_TOKEN;
  if (!token) return new Response(null, { status: 204 });

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Invalid request' }, { status: 400 });
  }

  const event = clean(body.event, 40);
  const eventId = clean(body.event_id, 80);
  if (!event || !ALLOWED.has(event) || !eventId) {
    return Response.json({ error: 'Invalid event' }, { status: 400 });
  }

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  const params = body.params && typeof body.params === 'object' ? (body.params as Record<string, unknown>) : {};
  const customData: Record<string, string> = {};
  for (const [k, v] of Object.entries(params).slice(0, 10)) {
    if (typeof v === 'string') customData[k.slice(0, 40)] = v.slice(0, 100);
  }

  const payload: Record<string, unknown> = {
    data: [
      {
        event_name: event,
        event_time: Math.floor(Date.now() / 1000),
        event_id: eventId,
        event_source_url: clean(body.url, 500),
        action_source: 'website',
        user_data: {
          ...(ip ? { client_ip_address: ip } : {}),
          client_user_agent: request.headers.get('user-agent') ?? undefined,
          fbp: clean(body.fbp),
          fbc: clean(body.fbc),
        },
        ...(Object.keys(customData).length ? { custom_data: customData } : {}),
      },
    ],
    access_token: token,
    ...(process.env.META_CAPI_TEST_CODE ? { test_event_code: process.env.META_CAPI_TEST_CODE } : {}),
  };

  try {
    const res = await fetch(`https://graph.facebook.com/v21.0/${PIXEL_ID}/events`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return new Response(null, { status: res.ok ? 204 : 502 });
  } catch {
    return new Response(null, { status: 502 });
  }
}
