import { getCopy } from '@/lib/content';
import type { Locale } from '@/i18n/config';

export function InfoStrip({ locale }: { locale: Locale }) {
  const c = getCopy(locale);
  return (
    <section className="strip">
      <div className="wrap strip__grid">
        {c.strip.map((item, i) => (
          <div key={item} data-reveal data-delay={i * 0.06}>
            <b>{String(i + 1).padStart(2, '0')}</b>
            <span>{item}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
