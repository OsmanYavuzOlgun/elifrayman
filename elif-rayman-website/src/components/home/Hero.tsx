import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { getCopy } from '@/lib/content';
import type { Locale } from '@/i18n/config';
import { properNames } from '@/lib/properNames';
import { txFor } from '@/i18n/server';
import { doctorPortraits } from '@/config/images.config';
import { Kicker } from '@/components/shared/Kicker';

export function Hero({ locale }: { locale: Locale }) {
  const c = getCopy(locale);
  const tx = txFor(locale);
  const [l1, l2] = [tx('Your smile.', 'Gülüşünüz.'), tx('Your journey.', 'Yolculuğunuz.')];
  return (
    <section className="hx">
      <div className="hx__figure">
        <div className="hx__halo" aria-hidden="true" />
        <Image
          src={doctorPortraits.coat.src}
          alt={tx('Dentist Elif Rayman in a white coat', 'Diş Hekimi Elif Rayman beyaz önlüğüyle')}
          width={doctorPortraits.coat.w}
          height={doctorPortraits.coat.h}
          priority
          unoptimized
        />
      </div>
      <div className="hx__head">
        <Kicker>{c.hero.eyebrow}</Kicker>
        <div className="hx__name" aria-hidden="true" lang="tr">
          <span>Elif</span>
          <span>Rayman</span>
        </div>
      </div>
      <div className="hx__copy">
        <h1 className="hx__title" data-lines data-delay="0.75" aria-label={`${l1} ${l2}`}>
          <span className="ln" aria-hidden="true">
            <span>{l1}</span>
          </span>{' '}
          <span className="ln" aria-hidden="true">
            <span>
              <i>{l2}</i>
            </span>
          </span>
        </h1>
        <p data-reveal data-delay="0.95">
          {c.hero.text}
        </p>
        <div className="actions" data-reveal data-delay="1.05">
          <Link className="btn btn--gold" href={`/${locale}/contact`}>
            <span>{c.actions.request}</span>
            <ArrowUpRight size={16} />
          </Link>
          <Link className="btn btn--ghost" href={`/${locale}/treatments`}>
            <span>{c.actions.explore}</span>
          </Link>
        </div>
        <small data-reveal data-delay="1.15">
          {properNames(c.hero.note)}
        </small>
      </div>
    </section>
  );
}
