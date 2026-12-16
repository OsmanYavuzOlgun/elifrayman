import { ImageResponse } from 'next/og';
import { ogFonts } from '@/lib/ogFonts';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default async function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#080706',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 16,
          left: 16,
          right: 16,
          bottom: 16,
          borderRadius: 9999,
          border: '2px solid rgba(216,185,138,0.5)',
          display: 'flex',
        }}
      />
      <div
        style={{
          display: 'flex',
          fontFamily: 'Bodoni',
          fontSize: 96,
          lineHeight: 1,
          color: '#e2c696',
          marginTop: -5,
        }}
      >
        E
      </div>
    </div>,
    { ...size, fonts: await ogFonts() },
  );
}
