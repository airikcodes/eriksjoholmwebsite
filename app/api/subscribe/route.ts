import { NextRequest } from 'next/server';

export async function POST(request: NextRequest) {
  let email: string;
  let body: Record<string, unknown> = {};
  try {
    body = await request.json();
    email = body.email as string;
  } catch {
    return Response.json({ error: 'Invalid request' }, { status: 400 });
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: 'Invalid email' }, { status: 400 });
  }

  const pubId = process.env.BEEHIIV_PUBLICATION_ID;
  const apiKey = process.env.BEEHIIV_API_KEY;

  if (!pubId || !apiKey) {
    return Response.json({ error: 'Server misconfigured' }, { status: 500 });
  }

  const res = await fetch(
    `https://api.beehiiv.com/v2/publications/${pubId}/subscriptions`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        reactivate_existing: false,
        send_welcome_email: true,
        utm_source: (typeof body.utm_source === 'string' && body.utm_source.slice(0, 100)) || 'website',
        utm_medium: (typeof body.utm_medium === 'string' && body.utm_medium.slice(0, 100)) || 'organic',
        ...(typeof body.utm_campaign === 'string' ? { utm_campaign: body.utm_campaign.slice(0, 100) } : {}),
        ...(body.source === 'smartlink' ? { referring_site: 'eriksjoholm.com/listen' } : {}),
      }),
    }
  );

  if (!res.ok) {
    console.error(`Beehiiv subscribe error: ${res.status} ${await res.text()}`);
    return Response.json({ error: 'Subscription failed' }, { status: 500 });
  }

  return Response.json({ success: true });
}
