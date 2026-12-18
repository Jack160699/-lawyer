import { ImageResponse } from 'next/og'

export const dynamic = 'force-static'

/** 1200×630 share image (English only: the bundled OG font has no Devanagari). */
export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#16294d', padding: '72px 80px', color: '#fafaf8' }}>
        <div style={{ display: 'flex', width: 120, height: 8, background: '#c69331' }} />
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.1 }}>Advocate Vinod Nirmalkar</div>
          <div style={{ fontSize: 36, marginTop: 24, color: 'rgba(250,250,248,0.82)' }}>Clear legal guidance for urgent matters in Durg &amp; Bhilai</div>
        </div>
        <div style={{ fontSize: 28, color: 'rgba(250,250,248,0.7)' }}>District &amp; Sessions Court, Durg, Chhattisgarh</div>
      </div>
    ),
    { width: 1200, height: 630 },
  )
}
