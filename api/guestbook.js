import { metric } from '@vercel/functions';
import { handleGuestbookGet, handleGuestbookPost } from './_lib/guestbookCore.js';

export async function GET(request) {
  const startedAt = performance.now();
  try {
    const result = await handleGuestbookGet(request);
    metric('guestbook.read', 1, { outcome: result.status === 200 ? 'success' : 'error' });
    return Response.json(result.body, {
      status: result.status,
      headers: { 'Cache-Control': 'no-store' },
    });
  } catch (error) {
    console.error('Guestbook GET failed:', error);
    metric('guestbook.read', 1, { outcome: 'error' });
    return Response.json(
      { error: 'Unable to load guestbook notes right now.' },
      { status: 500 }
    );
  } finally {
    metric('guestbook.duration_ms', performance.now() - startedAt, { method: 'GET' });
  }
}

export async function POST(request) {
  const startedAt = performance.now();
  try {
    const result = await handleGuestbookPost(request);
    metric('guestbook.submit', 1, { outcome: result.outcome || 'error' });
    return Response.json(result.body, {
      status: result.status,
      headers: {
        'Cache-Control': 'no-store',
        ...(result.headers || {}),
      },
    });
  } catch (error) {
    console.error('Guestbook POST failed:', error);
    metric('guestbook.submit', 1, { outcome: 'error' });
    return Response.json(
      { error: 'Unable to pin your note right now. Please try again shortly.' },
      { status: 500 }
    );
  } finally {
    metric('guestbook.duration_ms', performance.now() - startedAt, { method: 'POST' });
  }
}
