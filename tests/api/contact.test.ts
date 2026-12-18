import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const sendEmailMock = vi.fn();

vi.mock('resend', () => ({
  Resend: vi.fn().mockImplementation(() => ({
    emails: {
      send: sendEmailMock,
    },
  })),
}));

import { POST } from '@/app/api/contact/route';
import { resetRateLimitStore } from '@/lib/rate-limit';

function createRequest(body: Record<string, unknown>, ip = '203.0.113.10') {
  return new Request('https://bikeeprajapati.com.np/api/contact', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-forwarded-for': ip,
    },
    body: JSON.stringify(body),
  });
}

describe('Task 6 POST /api/contact', () => {
  beforeEach(() => {
    resetRateLimitStore();
    sendEmailMock.mockReset();
    sendEmailMock.mockResolvedValue({ data: { id: 'msg_123' }, error: null });
    process.env.RESEND_API_KEY = 're_test_key';
    process.env.CONTACT_TO_EMAIL = 'workwithbikee@gmail.com';
  });

  afterEach(() => {
    delete process.env.RESEND_API_KEY;
  });

  it('returns 400 for invalid email or too-short message', async () => {
    const response = await POST(
      createRequest({
        name: 'Recruiter',
        email: 'not-an-email',
        inquiryType: 'AI Engineering Role',
        message: 'Hi',
        website: '',
      })
    );

    expect(response.status).toBe(400);
    const json = (await response.json()) as { error: string };
    expect(json.error).toBeTruthy();
    expect(sendEmailMock).not.toHaveBeenCalled();
  });

  it('silently accepts honeypot spam with 200 without invoking Resend', async () => {
    const response = await POST(
      createRequest({
        name: 'Bot',
        email: 'bot@spam.test',
        inquiryType: 'Collaboration',
        message: 'Buy cheap links right now please click here.',
        website: 'http://spam.test',
      })
    );

    expect(response.status).toBe(200);
    expect(sendEmailMock).not.toHaveBeenCalled();
  });

  it('sends email via Resend and returns 200 for valid payload', async () => {
    const response = await POST(
      createRequest({
        name: 'Hiring Lead',
        email: 'lead@company.com',
        inquiryType: 'AI Engineering Role',
        message: 'We loved your LangGraph and hybrid RAG work. Let us talk.',
        website: '',
      })
    );

    expect(response.status).toBe(200);
    expect(sendEmailMock).toHaveBeenCalledTimes(1);
  });

  it('returns 429 when an IP exceeds the rate limit window', async () => {
    const payload = {
      name: 'Hiring Lead',
      email: 'lead@company.com',
      inquiryType: 'AI Engineering Role',
      message: 'Checking rate limit enforcement across repeated requests.',
      website: '',
    };

    for (let i = 0; i < 5; i++) {
      const res = await POST(createRequest(payload, '198.51.100.42'));
      expect(res.status).toBe(200);
    }

    const blocked = await POST(createRequest(payload, '198.51.100.42'));
    expect(blocked.status).toBe(429);
  });
});
