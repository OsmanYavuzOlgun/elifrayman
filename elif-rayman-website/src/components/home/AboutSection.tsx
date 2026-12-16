import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { contactConfig } from '@/config/site';
import { getCopy } from '@/lib/content';
import type { Locale } from '@/i18n/config';
import { properNames } from '@/lib/properNames';
import { txFor } from '@/i18n/server';
import { doctorPortraits } from '@/config/images.config';
import { Title } from '@/components/shared/Title';
import { Kicker } from '@/components/shared/Kicker';
import { Portrait } from '@/components/shared/Portrait';

export function AboutSection({ locale }: { locale: Locale }) {
  const c = getCopy(locale);
  const tx = txFor(locale);
  return (
    <section className="sec">
      <div className="wrap two two--media home-biography">
        <Portrait
          img={doctorPortraits.smile}
          alt={tx(
            'Elif Rayman explaining oral hygiene with dental floss',
            'Elif Rayman diş ipi ile ağız bakımını anlatıyor',
          )}
        />
        <div className="stack">
          <Kicker n="01">{c.about.eyebrow}</Kicker>
          <Title text={c.about.title} className="h-xl" />
          <p className="big-p" data-reveal>
            {c.about.text}
          </p>
          <p data-reveal>{c.about.philosophy}</p>
          <div className="facts" data-reveal>
            <div>
              <strong>2017–2022</strong>
              <small>{properNames(tx('Kırıkkale University', 'Kırıkkale Üniversitesi'))}</small>
            </div>
            <div>
              <strong>{contactConfig.city}</strong>
              <small>{properNames(contactConfig.country)}</small>
            </div>
            <div>
              <strong>EN · TR</strong>
              <small>
                {tx('International patient communication', 'Uluslararası hasta iletişimi')}
              </small>
            </div>
          </div>
          <Link className="ulink" href={`/${locale}/about`}>
            {c.about.link} <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
