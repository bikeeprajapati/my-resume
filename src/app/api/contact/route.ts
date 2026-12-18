import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { z } from 'zod';
import { checkRateLimit } from '@/lib/rate-limit';

const ContactPayloadSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.').max(100),
  email: z.string().trim().email('Please enter a valid email address.'),
  inquiryType: z
    .enum(['AI Engineering Role', 'Contract Advisory', 'Collaboration', 'General'])
    .default('General'),
  message: z
    .string()
    .trim()
    .min(10, 'Message must be at least 10 characters.')
    .max(3000),
  website: z.string().optional().default(''),
});

function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return request.headers.get('x-real-ip') ?? 'unknown';
}

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const parsed = ContactPayloadSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message ?? 'Invalid contact submission.',
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const { name, email, inquiryType, message, website } = parsed.data;

  // Honeypot trap: silently accept bot submissions without sending email
  if (website.trim().length > 0) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const clientIp = getClientIp(request);
  if (!checkRateLimit(clientIp)) {
    return NextResponse.json(
      { error: 'Too many requests. Please wait a few minutes and try again.' },
      { status: 429 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || 'workwithbikee@gmail.com';

  if (!apiKey) {
    return NextResponse.json(
      { error: 'Email delivery is not configured yet. Please email directly instead.' },
      { status: 503 }
    );
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: 'Portfolio Contact <onboarding@resend.dev>',
      to: [toEmail],
      replyTo: email,
      subject: `[${inquiryType}] Message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nInquiry: ${inquiryType}\n\n${message}`,
    });

    if (error) {
      return NextResponse.json(
        { error: 'Unable to send message right now. Please email directly.' },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: 'Unexpected delivery error. Please email directly.' },
      { status: 500 }
    );
  }
}
