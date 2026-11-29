import { appendFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { NextResponse } from 'next/server';
import { profile } from '../../../content/profile';

interface ContactPayload {
  name?: string;
  email?: string;
  message?: string;
  website?: string; // honeypot
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request body.' }, { status: 400 });
  }

  // Honeypot check: silently accept bots without sending
  if (body.website && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true, mode: 'accepted' });
  }

  const name = (body.name ?? '').trim();
  const email = (body.email ?? '').trim();
  const message = (body.message ?? '').trim();

  if (name.length < 2 || name.length > 120) {
    return NextResponse.json(
      { ok: false, error: 'Please enter your name (2–120 characters).' },
      { status: 400 }
    );
  }
  if (!EMAIL_RE.test(email) || email.length > 180) {
    return NextResponse.json(
      { ok: false, error: 'Please enter a valid email address.' },
      { status: 400 }
    );
  }
  if (message.length < 8 || message.length > 4000) {
    return NextResponse.json(
      { ok: false, error: 'Please enter a message (at least 8 characters).' },
      { status: 400 }
    );
  }

  // 1. Resend (recommended for production deployment)
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    try {
      const fromAddress =
        process.env.CONTACT_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>';
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [profile.email],
          reply_to: email,
          subject: `Portfolio message from ${name}`,
          text: `From: ${name} <${email}>\n\n${message}`,
        }),
      });
      if (res.ok) {
        return NextResponse.json({
          ok: true,
          delivered: true,
          mode: 'resend',
          notice: 'Message sent. Thanks for reaching out — I will get back to you soon.',
        });
      }
    } catch {
      // Fall through to secondary provider or local fallback
    }
  }

  // 2. Web3Forms (zero-backend key option)
  const web3Key = process.env.WEB3FORMS_ACCESS_KEY;
  if (web3Key) {
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: web3Key,
          name,
          email,
          message,
          subject: `Portfolio message from ${name}`,
        }),
      });
      if (res.ok) {
        return NextResponse.json({
          ok: true,
          delivered: true,
          mode: 'web3forms',
          notice: 'Message sent. Thanks for reaching out — I will get back to you soon.',
        });
      }
    } catch {
      // Fall through
    }
  }

  // 3. Formspree endpoint option
  const formspreeUrl = process.env.FORMSPREE_ENDPOINT;
  if (formspreeUrl) {
    try {
      const res = await fetch(formspreeUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });
      if (res.ok) {
        return NextResponse.json({
          ok: true,
          delivered: true,
          mode: 'formspree',
          notice: 'Message sent. Thanks for reaching out — I will get back to you soon.',
        });
      }
    } catch {
      // Fall through
    }
  }

  // 4. Local preview storage when no email delivery key is configured
  try {
    const dir = path.join(process.cwd(), 'private');
    await mkdir(dir, { recursive: true });
    await appendFile(
      path.join(dir, 'contact-submissions.jsonl'),
      JSON.stringify({
        timestamp: new Date().toISOString(),
        name,
        email,
        message,
      }) + '\n',
      'utf8'
    );
    return NextResponse.json({
      ok: true,
      delivered: false,
      mode: 'local-file',
      notice:
        'Saved locally in preview mode (no email API key configured yet). Add RESEND_API_KEY or WEB3FORMS_ACCESS_KEY in .env.local to forward to your inbox.',
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        delivered: false,
        error:
          'Email delivery is not configured on this server yet. Please use the email link below to send directly.',
      },
      { status: 503 }
    );
  }
}
