'use client';
import { useState } from 'react';
import { ArrowUpRight, MapPin, Navigation } from 'lucide-react';
import { clinicConfig } from '@/config/site';
import type { Locale } from '@/lib/content';

const QUERY = 'Vividenta Dental Clinic, Bağdat Caddesi 404, Suadiye, Kadıköy, İstanbul';

/**
 * Click-to-load Google Map. Nothing is requested from Google until the visitor asks for it
 * (see the cookie policy). In dark mode the map is tinted to sit in the noir palette.
 */
export function MapEmbed({ locale }: { locale: Locale }) {
  const tr = locale === 'tr';
  const [on, setOn] = useState(false);
  const embed = `https://www.google.com/maps?q=${encodeURIComponent(QUERY)}&z=16&hl=${locale}&output=embed`;
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(QUERY)}`;
  return (
    <div className="map" data-on={on}>
      {on ? (
        <iframe className="map__frame" src={embed} title={tr ? 'Vividenta Dental Kliniği haritası' : 'Map of Vividenta Dental Clinic'} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      ) : (
        <div className="map__facade">
          <div className="map__grid" aria-hidden="true" />
          <div className="map__card">
            <div className="map__pin" aria-hidden="true"><MapPin size={26} /></div>
            <span className="kicker"><span>{tr ? 'Konum' : 'Location'}</span></span>
            <strong>{clinicConfig.name}</strong>
            <p>{clinicConfig.address}</p>
            <div className="actions">
              <button type="button" className="btn btn--gold" onClick={() => setOn(true)}><span>{tr ? 'Haritayı yükle' : 'Load map'}</span><MapPin size={16} /></button>
              <a className="btn btn--ghost" href={directions} target="_blank" rel="noreferrer"><span>{tr ? 'Yol tarifi' : 'Directions'}</span><Navigation size={16} /></a>
            </div>
            <small className="notice">{tr ? 'Harita yüklendiğinde Google çerez kullanabilir.' : 'Google may set cookies once the map is loaded.'} <a href={`/${locale}/cookie-policy`}>{tr ? 'Çerez politikası' : 'Cookie policy'}</a></small>
          </div>
        </div>
      )}
      {on && (
        <a className="map__open" href={directions} target="_blank" rel="noreferrer">{tr ? 'Yol tarifi al' : 'Get directions'} <ArrowUpRight size={14} /></a>
      )}
    </div>
  );
}
