import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { imageConfig } from '@/config/images.config';
import { getCopy } from '@/lib/content';
import type { Locale } from '@/i18n/config';
import { txFor } from '@/i18n/server';
import { Title } from '@/components/shared/Title';

export function TourismSection({ locale }: { locale: Locale }) {
  const c = getCopy(locale);
  const tx = txFor(locale);
  return (
    <section className="sec sec--alt">
      <div className="wrap">
        <div className="banner" data-reveal>
          <Image
            src={imageConfig.tourism}
            alt={tx(
              'Ortaköy Mosque and the Bosphorus Bridge in İstanbul',
              "İstanbul'da Ortaköy Camii ve Boğaz Köprüsü",
            )}
            fill
            sizes="(max-width: 1440px) 94vw, 1360px"
          />
          <div className="banner__veil" />
          <div className="banner__text">
            <div className="kicker">
              <b>04</b>
              <span>{c.tourism.eyebrow}</span>
            </div>
            <Title text={c.tourism.title} className="h-xl" />
          </div>
        </div>
        <p className="lead tour__lead" data-reveal>
          {c.tourism.text}
        </p>
        <div className="steps3">
          {c.tourism.items.map((s, i) => (
            <div key={s.n} data-reveal data-delay={i * 0.08}>
              <span className="num">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
        <Link className="btn btn--ghost" href={`/${locale}/dental-tourism`}>
          <span>{c.actions.learn}</span>
          <ArrowUpRight size={16} />
        </Link>
      </div>
    </section>
  );
}
