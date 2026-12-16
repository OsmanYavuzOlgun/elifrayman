import Link from 'next/link';
import { ArrowUpRight, Plus } from 'lucide-react';
import { getCopy } from '@/lib/content';
import type { Locale } from '@/i18n/config';
import { Title } from '@/components/shared/Title';
import { Kicker } from '@/components/shared/Kicker';

export function FAQSection({ locale }: { locale: Locale }) {
  const c = getCopy(locale);
  return (
    <section className="sec">
      <div className="wrap two">
        <div className="stack sticky">
          <Kicker>{c.faq.eyebrow}</Kicker>
          <Title text={c.faq.title} className="h-xl" />
          <Link className="ulink" href={`/${locale}/faq`}>
            {c.actions.learn} <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="faq">
          {c.faq.items.map((it, i) => (
            <details key={it.q} data-reveal data-delay={i * 0.05}>
              <summary>
                <span>{it.q}</span>
                <Plus size={20} />
              </summary>
              <p>{it.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
