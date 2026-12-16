import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { whatsappUrl } from '@/config/site';
import { getCopy } from '@/lib/content';
import type { Locale } from '@/i18n/config';
import { Title } from '@/components/shared/Title';
import { Kicker } from '@/components/shared/Kicker';

export function CTASection({ locale }: { locale: Locale }) {
  const c = getCopy(locale);
  return (
    <section className="cta">
      <div className="wrap cta__inner">
        <Kicker>{c.cta.eyebrow}</Kicker>
        <Title text={c.cta.title} className="h-xxl" />
        <p className="lead" data-reveal>
          {c.cta.text}
        </p>
        <div className="actions actions--center" data-reveal>
          <Link className="btn btn--gold" href={`/${locale}/contact`}>
            <span>{c.actions.request}</span>
            <ArrowUpRight size={16} />
          </Link>
          <a className="btn btn--ghost" href={whatsappUrl(locale)} target="_blank" rel="noreferrer">
            <span>WhatsApp</span>
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
