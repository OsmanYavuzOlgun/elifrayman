import type { Locale } from '@/i18n/config';
import { inLocale } from '@/i18n/server';
import { patientPhotos, patientsCopy } from '@/config/patients';
import { PatientsCarousel } from '@/components/PatientsCarousel';

export function PatientsSection({ locale }: { locale: Locale }) {
  const photos = patientPhotos.filter(
    (photo) =>
      process.env.NODE_ENV === 'development' ||
      (!photo.placeholder && photo.approvedForPublication),
  );
  if (!photos.length) return null;
  const t = inLocale(patientsCopy, locale);
  return (
    <section className="sec sec--alt patients" aria-labelledby="patients-title">
      <div className="wrap">
        <div className="head">
          <div className="stack">
            <h2 className="h-xl" id="patients-title">
              {t.title}
            </h2>
            {photos.some((photo) => photo.placeholder) && <p>{t.preview}</p>}
          </div>
        </div>
        <PatientsCarousel
          photos={photos.map((photo) => ({ ...photo, alt: inLocale(photo.alt, locale) }))}
          labels={t}
        />
      </div>
    </section>
  );
}
