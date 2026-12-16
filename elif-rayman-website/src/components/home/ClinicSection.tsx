import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { imageConfig } from '@/config/images.config';
import { clinicConfig } from '@/config/site';
import { getCopy } from '@/lib/content';
import type { Locale } from '@/i18n/config';
import { txFor } from '@/i18n/server';
import { Title } from '@/components/shared/Title';
import { Kicker } from '@/components/shared/Kicker';

export function ClinicSection({ locale }: { locale: Locale }) {
  const c = getCopy(locale);
  const tx = txFor(locale);
  return (
    <section className="sec sec--alt">
      <div className="wrap">
        <div className="head">
          <div>
            <Kicker n="06">{c.clinic.eyebrow}</Kicker>
            <Title text={c.clinic.title} className="h-xl" />
          </div>
        </div>
        <div className="clinic">
          <div className="clinic__img" data-reveal>
            <Image
              src={imageConfig.clinic}
              alt={tx(
                'Reception area of Vividenta Dental Clinic in Suadiye, İstanbul',
                "Vividenta Dental Kliniği'nin İstanbul Suadiye'deki resepsiyon ve karşılama alanı",
              )}
              fill
              sizes="(max-width: 900px) 94vw, 56vw"
            />
          </div>
          <div className="clinic__card" data-reveal data-delay="0.1">
            <div className="clinic__top">
              <span>{clinicConfig.name}</span>
              <span>{`${tx('Est.', 'Kuruluş')} ${clinicConfig.foundedYear}`}</span>
            </div>
            <p>{c.clinic.text}</p>
            <dl>
              <div>
                <dt>{tx('Location', 'Konum')}</dt>
                <dd>{c.clinic.location}</dd>
              </div>
              <div>
                <dt>{tx('Address', 'Adres')}</dt>
                <dd>{c.clinic.address}</dd>
              </div>
            </dl>
            <div className="actions">
              <Link className="btn btn--gold" href={`/${locale}/clinic`}>
                <span>{c.actions.clinic}</span>
              </Link>
              <a
                className="btn btn--ghost"
                href={clinicConfig.mapUrl}
                target="_blank"
                rel="noreferrer"
              >
                <span>{c.actions.directions}</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
