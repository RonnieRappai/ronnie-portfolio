import { metric } from '@vercel/functions';
import { handleBookSessionPost } from './_lib/bookSessionCore.js';

export async function POST(request) {
  const startedAt = performance.now();
  try {
    const result = await handleBookSessionPost(request);
    metric('booking.submit', 1, { outcome: result.outcome || 'error' });
    return Response.json(result.body, {
      status: result.status,
      headers: {
        'Cache-Control': 'no-store',
        ...(result.headers || {}),
      },
    });
  } catch (error) {
    console.error('Booking POST failed:', error);
    metric('booking.submit', 1, { outcome: 'error' });
    return Response.json(
      { error: 'Unable to send your request right now. Please try again shortly.' },
      { status: 500 }
    );
  } finally {
    metric('booking.duration_ms', performance.now() - startedAt, { method: 'POST' });
  }
}
