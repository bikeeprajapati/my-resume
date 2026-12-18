import { afterEach, describe, expect, it, vi } from 'vitest';
import { getHuggingFaceSpaceStatus } from '@/lib/huggingface';

describe('Task 3 Hugging Face Spaces service', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns normalized runtime stage when Space API responds', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ runtime: { stage: 'RUNNING' } }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      })
    );

    const status = await getHuggingFaceSpaceStatus('Vickypy/docmind-pdf-chatbot');
    expect(status).toBe('RUNNING');
  });

  it('returns UNKNOWN gracefully on network error without throwing', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('network down'));

    const status = await getHuggingFaceSpaceStatus('Vickypy/docmind-pdf-chatbot');
    expect(status).toBe('UNKNOWN');
  });
});
