export function SocialImage({
  copy: t,
  src,
}: {
  copy: { kicker: string; line: string; line2: string; foot: string };
  src: string;
}) {
  const gold =
    'linear-gradient(105deg, #a8834f 0%, #e7cc9c 35%, #f7e8c8 52%, #d8b98a 72%, #b08a55 100%)';
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        background: '#080706',
        position: 'relative',
        fontFamily: 'Manrope, ManropeExt',
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: -120,
          top: 40,
          width: 760,
          height: 760,
          borderRadius: 9999,
          background:
            'radial-gradient(circle, rgba(216,185,138,0.30) 0%, rgba(216,185,138,0.08) 45%, rgba(8,7,6,0) 70%)',
          display: 'flex',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 40,
          top: 90,
          width: 520,
          height: 520,
          borderRadius: 9999,
          border: '1px solid rgba(216,185,138,0.28)',
          display: 'flex',
        }}
      />
      <picture>
        <img
          src={src}
          width={511}
          height={630}
          style={{ position: 'absolute', left: 46, bottom: 0, width: 511, height: 630 }}
          alt=""
        />
      </picture>
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 120,
          background: 'linear-gradient(180deg, rgba(8,7,6,0) 0%, #080706 100%)',
          display: 'flex',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 596,
          top: 0,
          bottom: 0,
          right: 48,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            fontSize: 18,
            letterSpacing: 6,
            color: '#d8b98a',
          }}
        >
          {t.kicker}
          <div
            style={{
              width: 60,
              height: 1,
              marginLeft: 18,
              background: 'linear-gradient(90deg, #d8b98a, rgba(216,185,138,0))',
              display: 'flex',
            }}
          />
        </div>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            marginTop: 26,
            fontFamily: 'Bodoni, BodoniExt',
            fontSize: 108,
            lineHeight: 0.92,
            letterSpacing: -3,
            backgroundImage: gold,
            backgroundClip: 'text',
            color: 'transparent',
            paddingTop: 30,
          }}
        >
          <span>ELİF</span>
          <span style={{ fontFamily: 'BodoniItalic, BodoniItalicExt' }}>RAYMAN</span>
        </div>
        <div
          style={{
            display: 'flex',
            marginTop: 34,
            fontFamily: 'Bodoni, BodoniExt',
            fontSize: 42,
            color: '#f3ece1',
          }}
        >
          {t.line}
          <span
            style={{
              fontFamily: 'BodoniItalic, BodoniItalicExt',
              color: '#e7cc9c',
              marginLeft: 12,
            }}
          >
            {t.line2}
          </span>
        </div>
        <div
          style={{ display: 'flex', marginTop: 40, fontSize: 20, color: 'rgba(243,236,225,0.6)' }}
        >
          {t.foot}
        </div>
        <div
          style={{
            display: 'flex',
            marginTop: 10,
            fontSize: 20,
            color: '#d8b98a',
            letterSpacing: 2,
          }}
        >
          elifrayman.com
        </div>
      </div>
    </div>
  );
}
