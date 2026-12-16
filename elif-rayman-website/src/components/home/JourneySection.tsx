import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { getCopy } from '@/lib/content';
import type { Locale } from '@/i18n/config';
import { Title } from '@/components/shared/Title';
import { Kicker } from '@/components/shared/Kicker';

export function JourneySection({ locale }: { locale: Locale }) {
  const c = getCopy(locale);
  return (
    <section className="sec">
      <div className="wrap two">
        <div className="stack sticky">
          <Kicker n="05">{c.journey.eyebrow}</Kicker>
          <Title text={c.journey.title} className="h-xl" />
          <p className="lead" data-reveal>
            {c.journey.text}
          </p>
          <Link className="ulink" href={`/${locale}/patient-journey`}>
            {c.actions.learn} <ArrowUpRight size={16} />
          </Link>
        </div>
        <ol className="timeline">
          {c.journey.steps.map((s) => (
            <li key={s.n} data-reveal>
              <span className="num">{s.n}</span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
