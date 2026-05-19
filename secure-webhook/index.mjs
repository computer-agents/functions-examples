import { createHmac, timingSafeEqual } from 'node:crypto';
import { getSecretValue } from './computer-agents.runtime.server.mjs';

function json(status, body) {
  return Response.json(body, { status });
}

function signPayload(payload, secret) {
  return createHmac('sha256', secret).update(payload).digest('hex');
}

function safeCompare(left, right) {
  const leftBuffer = Buffer.from(left || '', 'utf8');
  const rightBuffer = Buffer.from(right || '', 'utf8');
  if (leftBuffer.length !== rightBuffer.length) {
    return false;
  }
  return timingSafeEqual(leftBuffer, rightBuffer);
}

export default async function handler(request) {
  if (request.method !== 'POST') {
    return json(405, { error: 'Method not allowed' });
  }

  const signature = request.headers.get('x-webhook-signature') || '';
  const rawBody = await request.text();
  const signingSecret = await getSecretValue('WEBHOOK_SIGNING_SECRET');

  if (!signingSecret) {
    return json(500, { error: 'Webhook signing secret is not configured' });
  }

  const expectedSignature = signPayload(rawBody, String(signingSecret));
  if (!safeCompare(signature, expectedSignature)) {
    return json(401, { error: 'Invalid webhook signature' });
  }

  const event = JSON.parse(rawBody);
  console.log('Verified webhook event', {
    type: event?.event || event?.type || 'unknown',
    id: event?.id || null,
  });

  return json(200, { ok: true });
}
