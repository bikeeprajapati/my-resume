import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

describe('Task 1 project scaffolding', () => {
  const root = process.cwd();

  it('keeps resume.pdf inside public/', () => {
    expect(fs.existsSync(path.join(root, 'public', 'resume.pdf'))).toBe(true);
  });

  it('documents required server-only and public env vars in .env.example', () => {
    const envExample = fs.readFileSync(path.join(root, '.env.example'), 'utf-8');
    expect(envExample).toContain('GITHUB_TOKEN=');
    expect(envExample).toContain('RESEND_API_KEY=');
    expect(envExample).toContain('CONTACT_TO_EMAIL=');
    expect(envExample).toContain('NEXT_PUBLIC_SITE_URL=');
  });
});
