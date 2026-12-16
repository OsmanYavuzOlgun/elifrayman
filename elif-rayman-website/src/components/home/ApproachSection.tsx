import Image from 'next/image';
import { getCopy } from '@/lib/content';
import type { Locale } from '@/i18n/config';
import { txFor } from '@/i18n/server';
import { Title } from '@/components/shared/Title';
import { Kicker } from '@/components/shared/Kicker';

export function ApproachSection({ locale }: { locale: Locale }) {
  const c = getCopy(locale);
  const tx = txFor(locale);
  return (
    <section className="sec">
      <div className="wrap two two--media">
        <div className="photo" data-reveal>
          <Image
            src="/images/doctor/elif-rayman-clinical-treatment-01.jpg"
            alt={tx(
              'Elif Rayman during a clinical treatment',
              'Elif Rayman klinik tedavi sırasında',
            )}
            width={854}
            height={1280}
            sizes="(max-width: 900px) 90vw, 40vw"
          />
        </div>
        <div className="stack">
          <Kicker n="03">{c.approach.eyebrow}</Kicker>
          <Title text={c.approach.title} className="h-xl" />
          <p className="lead" data-reveal>
            {c.approach.text}
          </p>
          <ol className="list">
            {c.approach.points.map((p, i) => (
              <li key={p} data-reveal data-delay={i * 0.06}>
                <em>{String(i + 1).padStart(2, '0')}</em>
                <span>{p}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
