import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { getCopy } from '@/lib/content';
import type { Locale } from '@/i18n/config';
import { Title } from '@/components/shared/Title';
import { Kicker } from '@/components/shared/Kicker';

export function TreatmentsSection({ locale }: { locale: Locale }) {
  const c = getCopy(locale);
  return (
    <section className="sec sec--alt">
      <div className="wrap">
        <div className="head">
          <div>
            <Kicker n="02">{c.treatments.eyebrow}</Kicker>
            <Title text={c.treatments.title} className="h-xl" />
          </div>
          <div className="head__side" data-reveal>
            <p className="lead">{c.treatments.text}</p>
            <Link className="ulink" href={`/${locale}/treatments`}>
              {c.actions.explore} <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
        <div className="tgrid">
          {c.treatments.list.map((item, i) => (
            <Link
              className="tcard"
              href={`/${locale}/treatments/${item.id}`}
              key={item.title}
              data-reveal
              data-delay={i * 0.07}
            >
              <span className="tcard__n">{String(i + 1).padStart(2, '0')}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <span className="tcard__more">
                {c.actions.learn} <ArrowUpRight size={15} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
