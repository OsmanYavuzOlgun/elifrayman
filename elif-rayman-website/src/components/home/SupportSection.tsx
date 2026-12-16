import { getCopy } from '@/lib/content';
import type { Locale } from '@/i18n/config';
import { Title } from '@/components/shared/Title';
import { Kicker } from '@/components/shared/Kicker';

export function SupportSection({ locale }: { locale: Locale }) {
  const c = getCopy(locale);
  return (
    <section className="sec">
      <div className="wrap two">
        <div className="stack">
          <Kicker>{c.support.eyebrow}</Kicker>
          <Title text={c.support.title} className="h-xl" />
          <p className="lead" data-reveal>
            {c.support.text}
          </p>
        </div>
        <ol className="list list--lg">
          {c.support.items.map((it, i) => (
            <li key={it} data-reveal data-delay={i * 0.06}>
              <em>{String(i + 1).padStart(2, '0')}</em>
              <span>{it}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
