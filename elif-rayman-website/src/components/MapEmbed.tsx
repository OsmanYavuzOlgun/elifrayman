'use client';

import { useState } from 'react';
import { ArrowUpRight, MapPin, Navigation } from 'lucide-react';
import { clinicConfig } from '@/config/site';
import type { Locale } from '@/lib/content';
import { useTx } from '@/i18n/client';

const QUERY = 'Vividenta Dental Clinic, Bağdat Caddesi 404, Suadiye, Kadıköy, İstanbul';

/**
 * Click-to-load Google Map. Nothing is requested from Google until the visitor asks for it
 * (see the cookie policy). In dark mode the map is tinted to sit in the noir palette.
 */
export function MapEmbed({ locale }: { locale: Locale }) {
  const tx = useTx();
  const [on, setOn] = useState(false);
  const embed = `https://www.google.com/maps?q=${encodeURIComponent(QUERY)}&z=16&hl=${locale}&output=embed`;
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(QUERY)}`;
  return (
    <div className="map" data-on={on}>
      {on ? (
        <iframe
          className="map__frame"
          src={embed}
          title={tx('Map of Vividenta Dental Clinic', 'Vividenta Dental Kliniği haritası')}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <div className="map__facade">
          <div className="map__grid" aria-hidden="true" />
          <div className="map__card">
            <div className="map__pin" aria-hidden="true">
              <MapPin size={26} />
            </div>
            <span className="kicker">
              <span>{tx('Location', 'Konum')}</span>
            </span>
            <strong>{clinicConfig.name}</strong>
            <p>{clinicConfig.address}</p>
            <div className="actions">
              <button type="button" className="btn btn--gold" onClick={() => setOn(true)}>
                <span>{tx('Load map', 'Haritayı yükle')}</span>
                <MapPin size={16} />
              </button>
              <a className="btn btn--ghost" href={directions} target="_blank" rel="noreferrer">
                <span>{tx('Directions', 'Yol tarifi')}</span>
                <Navigation size={16} />
              </a>
            </div>
            <small className="notice">
              {tx(
                'Google may set cookies once the map is loaded.',
                'Harita yüklendiğinde Google çerez kullanabilir.',
              )}{' '}
              <a href={`/${locale}/cookie-policy`}>{tx('Cookie policy', 'Çerez politikası')}</a>
            </small>
          </div>
        </div>
      )}
      {on && (
        <a className="map__open" href={directions} target="_blank" rel="noreferrer">
          {tx('Get directions', 'Yol tarifi al')} <ArrowUpRight size={14} />
        </a>
      )}
    </div>
  );
}
