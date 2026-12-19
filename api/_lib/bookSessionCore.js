import crypto from 'node:crypto';
import { Resend } from 'resend';
import { sanitizeText } from './guestbookCore.js';

const RECIPIENT_EMAIL = 'ronnierappai.in@gmail.com';
const MAX_NAME_LEN = 80;
const MAX_EMAIL_LEN = 160;
const MAX_CONTENT_LEN = 1500;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const MIN_COOLDOWN_MS = 15 * 1000;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Per-instance rate limiter keyed by hashed client IP
const recentRequests = new Map();

function sanitizeMultilineText(value, maxLength) {
  if (typeof value !== 'string') return '';
  return value
    .normalize('NFKC')
    .replace(/<[^>]*>/g, ' ')
    .replace(/[<>]/g, '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F\u200B-\u200D\uFEFF]/g, ' ')
    .replace(/\r\n/g, '\n')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
    .slice(0, maxLength);
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function hashClientIp(request) {
  const forwarded =
    request.headers.get('x-forwarded-for') ||
    request.headers.get('x-real-ip') ||
    request.headers.get('cf-connecting-ip') ||
    'local-dev';
  const ip = forwarded.split(',')[0].trim() || 'local-dev';
  return crypto.createHash('sha256').update(`rr-booking:${ip}`).digest('hex').slice(0, 24);
}

function checkAndUpdateRateLimit(ipHash) {
  const now = Date.now();
  const active = (recentRequests.get(ipHash) || []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS
  );

  if (active.length > 0 && now - active[active.length - 1] < MIN_COOLDOWN_MS) {
    const retryAfter = Math.ceil((MIN_COOLDOWN_MS - (now - active[active.length - 1])) / 1000);
    return { allowed: false, retryAfter };
  }
  if (active.length >= RATE_LIMIT_MAX_REQUESTS) {
    const retryAfter = Math.ceil((RATE_LIMIT_WINDOW_MS - (now - active[0])) / 1000);
    return { allowed: false, retryAfter };
  }

  active.push(now);
  recentRequests.set(ipHash, active);
  return { allowed: true };
}

function buildBookingEmail({ name, email, content }) {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeContentHtml = content
    ? escapeHtml(content).replace(/\n/g, '<br />')
    : '<span style="color:#767777;font-style:italic;">No additional notes provided.</span>';

  const html = `
    <div style="font-family:Inter,Arial,sans-serif;max-width:560px;margin:0 auto;border:2px solid #111212;background:#ffffff;color:#111212;">
      <div style="background:#111212;color:#ffffff;padding:18px 24px;">
        <span style="display:inline-block;background:#36C5F0;color:#111212;font-family:monospace;font-size:11px;font-weight:700;padding:4px 8px;letter-spacing:0.06em;">1:1 SESSION REQUEST</span>
        <h1 style="margin:12px 0 0;font-size:22px;font-weight:600;line-height:1.25;">New session inquiry from ${safeName}</h1>
      </div>
      <div style="padding:24px;line-height:1.6;font-size:15px;">
        <p style="margin:0 0 12px;"><strong>Name:</strong> ${safeName}</p>
        <p style="margin:0 0 16px;"><strong>Email:</strong> <a href="mailto:${safeEmail}" style="color:#111212;">${safeEmail}</a></p>
        <div style="border-top:1px solid #E5E7EB;padding-top:16px;">
          <p style="margin:0 0 8px;font-family:monospace;font-size:11px;font-weight:700;color:#767777;text-transform:uppercase;">Session Topic / Notes</p>
          <p style="margin:0;">${safeContentHtml}</p>
        </div>
      </div>
    </div>
  `.trim();

  const textLines = [
    'New 1:1 Session Request — Ronnie.Designs',
    '',
    `Name: ${name}`,
    `Email: ${email}`,
    '',
    'Session Topic / Notes:',
    content || 'No additional notes provided.',
  ];

  return {
    subject: `1:1 Session Request from ${name}`,
    html,
    text: textLines.join('\n'),
  };
}

/**
 * Validate input, enforce rate limits, and deliver a 1:1 session booking email via Resend.
 */
export async function handleBookSessionPost(request, env = process.env) {
  let payload;
  try {
    payload = await request.json();
  } catch {
    return {
      status: 400,
      outcome: 'validation_error',
      body: { error: 'Invalid request body.' },
    };
  }

  const rawName = sanitizeText(payload?.name, MAX_NAME_LEN);
  const rawEmail = sanitizeText(payload?.email, MAX_EMAIL_LEN).toLowerCase();
  const content = sanitizeMultilineText(payload?.content || '', MAX_CONTENT_LEN);

  if (!rawName) {
    return {
      status: 400,
      outcome: 'validation_error',
      body: { error: 'Please enter your name.' },
    };
  }

  if (!EMAIL_PATTERN.test(rawEmail)) {
    return {
      status: 400,
      outcome: 'validation_error',
      body: { error: 'Please enter a valid email address.' },
    };
  }

  const ipHash = hashClientIp(request);
  const rateLimit = checkAndUpdateRateLimit(ipHash);
  if (!rateLimit.allowed) {
    return {
      status: 429,
      outcome: 'rate_limited',
      headers: { 'Retry-After': String(rateLimit.retryAfter) },
      body: {
        error: `Too many requests. Please wait ${rateLimit.retryAfter}s before trying again.`,
      },
    };
  }

  const apiKey = env.RESEND_API_KEY;
  if (!apiKey) {
    return {
      status: 503,
      outcome: 'config_error',
      body: { error: 'Email service is not configured yet.' },
    };
  }

  const sendingDomain = (env.RESEND_EMAIL_DOMAIN || 'ronnierappai.in').trim();
  const resend = new Resend(apiKey);
  const emailContent = buildBookingEmail({ name: rawName, email: rawEmail, content });

  const { data, error } = await resend.emails.send({
    from: `Ronnie.Designs <sessions@${sendingDomain}>`,
    to: [RECIPIENT_EMAIL],
    replyTo: rawEmail,
    subject: emailContent.subject,
    html: emailContent.html,
    text: emailContent.text,
  });

  if (error) {
    console.error('Resend booking email failed:', error);
    return {
      status: 502,
      outcome: 'provider_error',
      body: { error: 'Unable to send your request right now. Please try again shortly.' },
    };
  }

  return {
    status: 200,
    outcome: 'success',
    body: {
      ok: true,
      id: data?.id || null,
    },
  };
}
