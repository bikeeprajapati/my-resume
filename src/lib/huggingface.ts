export type HfSpaceStatus = 'RUNNING' | 'SLEEPING' | 'BUILDING' | 'PAUSED' | 'UNKNOWN';

interface HfSpaceApiResponse {
  runtime?: {
    stage?: string;
  };
}

function normalizeStage(stage?: string): HfSpaceStatus {
  if (!stage) return 'UNKNOWN';
  const upper = stage.toUpperCase();
  if (upper.includes('RUNNING')) return 'RUNNING';
  if (upper.includes('SLEEP')) return 'SLEEPING';
  if (upper.includes('BUILD') || upper.includes('STARTING')) return 'BUILDING';
  if (upper.includes('PAUSE') || upper.includes('STOP')) return 'PAUSED';
  return 'UNKNOWN';
}

export async function getHuggingFaceSpaceStatus(spaceId: string): Promise<HfSpaceStatus> {
  if (!spaceId) return 'UNKNOWN';

  try {
    const response = await fetch(`https://huggingface.co/api/spaces/${spaceId}`, {
      headers: { Accept: 'application/json' },
      next: { revalidate: 900 },
    } as RequestInit);

    if (!response.ok) return 'UNKNOWN';

    const data = (await response.json()) as HfSpaceApiResponse;
    return normalizeStage(data.runtime?.stage);
  } catch {
    return 'UNKNOWN';
  }
}
