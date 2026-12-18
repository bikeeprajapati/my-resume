import { ImageResponse } from 'next/og';

export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

const BAR_HEIGHTS = [28, 46, 70, 52, 86, 62, 92, 74, 58, 84, 96, 66, 48, 72, 88, 60, 42, 68, 82, 54, 36];
const BAR_COLORS = [
  '#10B981',
  '#10B981',
  '#10B981',
  '#10B981',
  '#10B981',
  '#14B8A6',
  '#14B8A6',
  '#06B6D4',
  '#06B6D4',
  '#06B6D4',
  '#06B6D4',
  '#0EA5E9',
  '#3B82F6',
  '#3B82F6',
  '#6366F1',
  '#6366F1',
  '#8B5CF6',
  '#8B5CF6',
  '#8B5CF6',
  '#8B5CF6',
  '#8B5CF6',
];

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: 'linear-gradient(135deg, #061812 0%, #08201B 55%, #0B1726 100%)',
          color: '#E6F4F1',
          padding: '64px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              border: '1px solid rgba(16,185,129,0.4)',
              borderRadius: '999px',
              padding: '8px 18px',
              fontSize: '20px',
              color: '#6EE7B7',
              background: 'rgba(16,185,129,0.1)',
            }}
          >
            ● BUILDING AI
          </div>
          <div style={{ fontSize: '20px', color: '#67E8F9' }}>
            Query → Hybrid RAG → LangGraph → FastAPI
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ fontSize: '74px', fontWeight: 700, color: '#FFFFFF', lineHeight: 1.05 }}>
            Bikee Prajapati
          </div>
          <div style={{ fontSize: '30px', color: '#9BB7B0' }}>
            AI and Agentic Systems Engineer · 28Softwares · Kathmandu, Nepal
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', height: '100px' }}>
          {BAR_HEIGHTS.map((height, idx) => (
            <div
              key={idx}
              style={{
                flex: 1,
                height: `${height}px`,
                borderRadius: '999px',
                background: BAR_COLORS[idx],
              }}
            />
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
