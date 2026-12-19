import crypto from 'node:crypto';
import { get, list, put } from '@vercel/blob';
import { applyFiveDayRotation } from './curatedDoodlePool.js';

const ENTRY_PREFIX = 'guestbook/entries/';
const PRIVATE_ENTRY_PREFIX = 'guestbook/private/';
const DOODLE_PREFIX = 'guestbook/doodles/';
const RATE_LIMIT_PREFIX = 'guestbook/ratelimits/';

const MAX_MAIN_CARDS = 10;
const MAX_PRIVATE_CARDS = 12;

const MAX_NAME_LEN = 32;
const MAX_MESSAGE_LEN = 200;
const MAX_PNG_BYTES = 160 * 1024;
const MAX_PNG_DIMENSION = 900;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const MIN_COOLDOWN_MS = 20 * 1000;

const ALLOWED_PAPER_COLORS = new Set([
  '#FAF8F4',
  '#F5DDA1',
  '#A4E5F8',
  '#A1DFC5',
  '#FABED1',
]);

// Fast in-memory safeguard alongside persistent Blob rate-limit tracking
const recentIpTimestamps = new Map();

function getBlobCredentials(env = process.env) {
  return {
    token: env.BLOB_READ_WRITE_TOKEN || undefined,
    oidcToken: env.VERCEL_OIDC_TOKEN || undefined,
    storeId: env.BLOB_STORE_ID || undefined,
  };
}

function hasBlobConfig(creds) {
  return Boolean(creds.token || (creds.oidcToken && creds.storeId));
}

export function sanitizeText(value, maxLength) {
  if (typeof value !== 'string') return '';
  return value
    .normalize('NFKC')
    .replace(/<[^>]*>/g, ' ')
    .replace(/[<>]/g, '')
    .replace(/[\u0000-\u001F\u007F-\u009F\u200B-\u200D\uFEFF]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

function hasSpamSignals(text) {
  if (!text) return false;
  if (/(https?:\/\/|www\.|mailto:|javascript:|data:text\/html|onerror\s*=|onload\s*=)/i.test(text)) {
    return true;
  }
  if (/(.)\1{14,}/.test(text)) {
    return true;
  }
  return false;
}

function parseAndValidatePng(dataUrl) {
  if (!dataUrl) return null;
  if (typeof dataUrl !== 'string') {
    throw new Error('Invalid doodle format.');
  }

  const match = /^data:image\/png;base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl.trim());
  if (!match) {
    throw new Error('Doodle must be a valid PNG image.');
  }

  const buffer = Buffer.from(match[1], 'base64');
  if (buffer.length < 32 || buffer.length > MAX_PNG_BYTES) {
    throw new Error('Doodle file size exceeds the allowed limit (160 KB).');
  }

  // Verify PNG magic header (89 50 4E 47 0D 0A 1A 0A) + IHDR dimensions
  const sig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  for (let i = 0; i < sig.length; i += 1) {
    if (buffer[i] !== sig[i]) {
      throw new Error('Invalid PNG header.');
    }
  }

  const ihdr = buffer.subarray(12, 16).toString('ascii');
  if (ihdr !== 'IHDR') {
    throw new Error('Corrupt PNG structure.');
  }

  const width = buffer.readUInt32BE(16);
  const height = buffer.readUInt32BE(20);
  if (width < 16 || height < 16 || width > MAX_PNG_DIMENSION || height > MAX_PNG_DIMENSION) {
    throw new Error('Doodle dimensions are out of bounds.');
  }

  return buffer;
}

function hashClientIp(request) {
  const forwarded =
    request.headers.get('x-forwarded-for') ||
    request.headers.get('x-real-ip') ||
    request.headers.get('cf-connecting-ip') ||
    'local-dev';
  const ip = forwarded.split(',')[0].trim() || 'local-dev';
  return crypto.createHash('sha256').update(`rr-guestbook:${ip}`).digest('hex').slice(0, 24);
}

function resolveOwnerHash(rawToken) {
  if (typeof rawToken !== 'string') return null;
  const trimmed = rawToken.trim();
  if (!/^[A-Za-z0-9_-]{12,96}$/.test(trimmed)) return null;
  return crypto.createHash('sha256').update(`rr-owner:${trimmed}`).digest('hex').slice(0, 24);
}

async function fetchSortedEntries(prefix, limit, creds, markOwn = false) {
  const page = await list({ prefix, limit, ...creds });
  const items = (
    await Promise.all(
      page.blobs.map(async (blob) => {
        try {
          const res = await fetch(blob.url);
          if (!res.ok) return null;
          const data = await res.json();
          if (!data || typeof data.id !== 'string') return null;
          return markOwn ? { ...data, isOwn: true } : data;
        } catch {
          return null;
        }
      })
    )
  )
    .filter(Boolean)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return { items, hasMore: page.hasMore };
}

async function countBlobsByPrefix(prefix, creds) {
  let count = 0;
  let cursor;
  do {
    const page = await list({ prefix, limit: 1000, cursor, ...creds });
    count += page.blobs.length;
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  return count;
}

async function getGlobalDoodleTotal(creds) {
  const [mainTotal, privateTotal] = await Promise.all([
    countBlobsByPrefix(ENTRY_PREFIX, creds),
    countBlobsByPrefix(PRIVATE_ENTRY_PREFIX, creds),
  ]);
  return mainTotal + privateTotal;
}

async function readStreamJson(stream) {
  const text = await new Response(stream).text();
  return JSON.parse(text);
}

async function checkAndUpdateRateLimit(ipHash, creds) {
  const now = Date.now();
  const inMemory = recentIpTimestamps.get(ipHash) || [];
  const activeMem = inMemory.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);

  if (activeMem.length > 0 && now - activeMem[activeMem.length - 1] < MIN_COOLDOWN_MS) {
    const retryAfter = Math.ceil((MIN_COOLDOWN_MS - (now - activeMem[activeMem.length - 1])) / 1000);
    return { allowed: false, retryAfter };
  }
  if (activeMem.length >= RATE_LIMIT_MAX_REQUESTS) {
    const retryAfter = Math.ceil((RATE_LIMIT_WINDOW_MS - (now - activeMem[0])) / 1000);
    return { allowed: false, retryAfter };
  }

  const ratePath = `${RATE_LIMIT_PREFIX}${ipHash}.json`;
  let timestamps = activeMem;

  try {
    const existing = await get(ratePath, { access: 'public', useCache: false, ...creds });
    if (existing?.statusCode === 200) {
      const parsed = await readStreamJson(existing.stream);
      if (Array.isArray(parsed?.timestamps)) {
        const merged = parsed.timestamps
          .filter((t) => typeof t === 'number' && now - t < RATE_LIMIT_WINDOW_MS);
        if (merged.length > 0 && now - merged[merged.length - 1] < MIN_COOLDOWN_MS) {
          const retryAfter = Math.ceil(
            (MIN_COOLDOWN_MS - (now - merged[merged.length - 1])) / 1000
          );
          return { allowed: false, retryAfter };
        }
        if (merged.length >= RATE_LIMIT_MAX_REQUESTS) {
          const retryAfter = Math.ceil((RATE_LIMIT_WINDOW_MS - (now - merged[0])) / 1000);
          return { allowed: false, retryAfter };
        }
        timestamps = merged;
      }
    }
  } catch {
    // Missing rate-limit blob on first submission is expected
  }

  const updated = [...timestamps, now].slice(-RATE_LIMIT_MAX_REQUESTS);
  recentIpTimestamps.set(ipHash, updated);

  await put(ratePath, JSON.stringify({ timestamps: updated }), {
    access: 'public',
    allowOverwrite: true,
    contentType: 'application/json',
    cacheControlMaxAge: 60,
    ...creds,
  });

  return { allowed: true, retryAfter: 0 };
}

export async function handleGuestbookGet(request, env = process.env) {
  const creds = getBlobCredentials(env);
  if (!hasBlobConfig(creds)) {
    return {
      status: 503,
      body: { error: 'Guestbook storage is not configured on the server.' },
    };
  }

  const url = new URL(request.url, 'http://localhost');
  const limitParam = Number(url.searchParams.get('limit') || String(MAX_MAIN_CARDS));
  const mainLimit = Number.isFinite(limitParam)
    ? Math.min(Math.max(limitParam, 1), MAX_MAIN_CARDS)
    : MAX_MAIN_CARDS;
  const ownerHash = resolveOwnerHash(
    url.searchParams.get('owner') || request.headers.get('x-guestbook-owner')
  );

  const [mainPage, personalPage, globalTotal] = await Promise.all([
    fetchSortedEntries(ENTRY_PREFIX, mainLimit, creds, false),
    ownerHash
      ? fetchSortedEntries(`${PRIVATE_ENTRY_PREFIX}${ownerHash}/`, MAX_PRIVATE_CARDS, creds, true)
      : Promise.resolve({ items: [], hasMore: false }),
    getGlobalDoodleTotal(creds),
  ]);

  const mainEntries = mainPage.items
    .slice(0, MAX_MAIN_CARDS)
    .map((entry) => applyFiveDayRotation(entry))
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  const personalEntries = personalPage.items;
  const entries = [...personalEntries, ...mainEntries];

  return {
    status: 200,
    body: {
      entries,
      mainEntries,
      personalEntries,
      mainCount: mainEntries.length,
      personalCount: personalEntries.length,
      totalCount: globalTotal,
      hasMore: false,
      nextCursor: null,
    },
  };
}

export async function handleGuestbookPost(request, env = process.env) {
  const creds = getBlobCredentials(env);
  if (!hasBlobConfig(creds)) {
    return {
      status: 503,
      outcome: 'error',
      body: { error: 'Guestbook storage is not configured on the server.' },
    };
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return {
      status: 400,
      outcome: 'validation_error',
      body: { error: 'Invalid JSON request body.' },
    };
  }

  if (!payload || typeof payload !== 'object') {
    return {
      status: 400,
      outcome: 'validation_error',
      body: { error: 'Invalid submission payload.' },
    };
  }

  // Honeypot anti-spam trap (should stay blank for genuine visitors)
  if (typeof payload.website === 'string' && payload.website.trim().length > 0) {
    return {
      status: 400,
      outcome: 'validation_error',
      body: { error: 'Submission rejected by spam protection.' },
    };
  }

  const name = sanitizeText(payload.name, MAX_NAME_LEN) || 'Anonymous';
  const message = sanitizeText(payload.message, MAX_MESSAGE_LEN);
  const includeDoodle = payload.includeDoodle !== false;

  if (hasSpamSignals(name) || hasSpamSignals(message)) {
    return {
      status: 400,
      outcome: 'validation_error',
      body: { error: 'Links or repetitive spam patterns are not allowed.' },
    };
  }

  let pngBuffer = null;
  if (includeDoodle && payload.doodleDataUrl) {
    try {
      pngBuffer = parseAndValidatePng(payload.doodleDataUrl);
    } catch (err) {
      return {
        status: 400,
        outcome: 'validation_error',
        body: { error: err.message || 'Invalid doodle image.' },
      };
    }
  }

  if (!message && !pngBuffer) {
    return {
      status: 400,
      outcome: 'validation_error',
      body: { error: 'Draw a quick doodle or write a short note before pinning.' },
    };
  }

  if (message && message.length < 2 && !pngBuffer) {
    return {
      status: 400,
      outcome: 'validation_error',
      body: { error: 'Message must be at least 2 characters long.' },
    };
  }

  const ipHash = hashClientIp(request);
  const rate = await checkAndUpdateRateLimit(ipHash, creds);
  if (!rate.allowed) {
    return {
      status: 429,
      outcome: 'rate_limited',
      headers: { 'Retry-After': String(rate.retryAfter) },
      body: {
        error: `Please wait ${rate.retryAfter}s before pinning another note to the wall.`,
        retryAfter: rate.retryAfter,
      },
    };
  }

  const now = Date.now();
  const revTs = String(9999999999999 - now).padStart(13, '0');
  const id = crypto.randomUUID().slice(0, 8);
  const paperColor = ALLOWED_PAPER_COLORS.has(payload.paperColor)
    ? payload.paperColor
    : '#FAF8F4';
  const tiltOptions = [-3.4, -2.1, -1.2, 1.3, 2.4, 3.2];
  const tilt = tiltOptions[Math.floor(Math.random() * tiltOptions.length)];

  let doodleUrl = null;
  if (pngBuffer) {
    const doodleBlob = await put(`${DOODLE_PREFIX}${revTs}-${id}.png`, pngBuffer, {
      access: 'public',
      contentType: 'image/png',
      cacheControlMaxAge: 60 * 60 * 24 * 365,
      ...creds,
    });
    doodleUrl = doodleBlob.url;
  }

  const ownerHash =
    resolveOwnerHash(payload.ownerToken || request.headers.get('x-guestbook-owner')) ||
    hashClientIp(request);

  const entry = {
    id: `${revTs}-${id}`,
    name,
    message,
    doodleUrl,
    paperColor,
    tilt,
    createdAt: new Date(now).toISOString(),
  };

  // Store visitor-submitted doodles in a per-visitor private prefix so they remain visible only to their creator
  await put(`${PRIVATE_ENTRY_PREFIX}${ownerHash}/${revTs}-${id}.json`, JSON.stringify(entry), {
    access: 'public',
    contentType: 'application/json',
    cacheControlMaxAge: 60 * 60 * 24 * 30,
    ...creds,
  });

  const totalCount = await getGlobalDoodleTotal(creds);

  return {
    status: 201,
    outcome: 'success',
    body: { entry: { ...entry, isOwn: true }, totalCount },
  };
}
