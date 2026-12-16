import { ImageResponse } from 'next/og';
import { ogFonts } from '@/lib/ogFonts';

export const size = { width: 512, height: 512 };
export const contentType = 'image/png';

/** Favicon / app icon: gold Bodoni "E" on black lacquer with a fine gold ring. */
export default async function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#080706',
        borderRadius: 112,
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 44,
          left: 44,
          right: 44,
          bottom: 44,
          borderRadius: 9999,
          border: '6px solid rgba(216,185,138,0.5)',
          display: 'flex',
        }}
      />
      <div
        style={{
          display: 'flex',
          fontFamily: 'Bodoni',
          fontSize: 280,
          lineHeight: 1,
          color: '#e2c696',
          marginTop: -14,
        }}
      >
        E
      </div>
    </div>,
    { ...size, fonts: await ogFonts() },
  );
}
