import { startAgentRun } from './computer-agents.runtime.server.mjs';

function json(status, body) {
  return Response.json(body, { status });
}

async function readJson(request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}

export default async function handler(request) {
  if (request.method !== 'POST') {
    return json(405, { error: 'Method not allowed' });
  }

  const body = await readJson(request);
  const prompt = String(body?.prompt || '').trim();
  if (!prompt) {
    return json(400, { error: 'prompt is required' });
  }

  const run = await startAgentRun({
    content: prompt,
    metadata: {
      source: 'function-api',
      requestedAt: new Date().toISOString(),
    },
  });

  return json(202, {
    ok: true,
    runId: run?.run?.id || run?.id || null,
    status: run?.run?.status || run?.status || 'queued',
  });
}
