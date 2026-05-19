import {
  createDatabaseCollection,
  createDatabaseDocument,
  listDatabaseCollections,
} from './computer-agents.runtime.server.mjs';

const COLLECTION_NAME = 'contact_submissions';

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

function isEmail(value) {
  return typeof value === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

async function getOrCreateCollectionId() {
  const payload = await listDatabaseCollections();
  const collections = Array.isArray(payload?.collections) ? payload.collections : [];
  const existing = collections.find((collection) => collection?.name === COLLECTION_NAME);
  if (existing?.id) {
    return existing.id;
  }

  const created = await createDatabaseCollection(
    COLLECTION_NAME,
    'Contact form submissions captured by a Computer Agents Function.',
  );
  return created?.collection?.id || created?.id;
}

export default async function handler(request) {
  if (request.method !== 'POST') {
    return json(405, { error: 'Method not allowed' });
  }

  const body = await readJson(request);
  const name = String(body?.name || '').trim();
  const email = String(body?.email || '').trim().toLowerCase();
  const message = String(body?.message || '').trim();

  if (!name || !isEmail(email) || !message) {
    return json(400, {
      error: 'Invalid submission',
      required: ['name', 'email', 'message'],
    });
  }

  const collectionId = await getOrCreateCollectionId();
  if (!collectionId) {
    return json(500, { error: 'Database collection could not be resolved' });
  }

  const saved = await createDatabaseDocument(collectionId, {
    name,
    email,
    message,
    source: 'computer-agents-function',
    createdAt: new Date().toISOString(),
  });

  return json(201, {
    ok: true,
    id: saved?.document?.id || saved?.id || null,
  });
}
