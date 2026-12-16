import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { getCopy } from '@/lib/content';
import type { Locale } from '@/i18n/config';
import { txFor } from '@/i18n/server';
import { doctorPortraits } from '@/config/images.config';
import { Title } from '@/components/shared/Title';
import { Kicker } from '@/components/shared/Kicker';
import { Portrait } from '@/components/shared/Portrait';

export function EducationSection({ locale }: { locale: Locale }) {
  const c = getCopy(locale);
  const tx = txFor(locale);
  return (
    <section className="sec sec--alt">
      <div className="wrap two two--media two--flip">
        <div className="stack">
          <Kicker>{c.education.eyebrow}</Kicker>
          <Title text={c.education.title} className="h-xl" />
          <p className="lead" data-reveal>
            {c.education.text}
          </p>
          <Link className="ulink" href={`/${locale}/patient-information`}>
            {c.education.link} <ArrowUpRight size={16} />
          </Link>
        </div>
        <Portrait
          img={doctorPortraits.model}
          alt={tx(
            'Elif Rayman explaining dental anatomy with a model',
            'Elif Rayman diş modeli ile ağız ve diş yapısını anlatıyor',
          )}
        />
      </div>
    </section>
  );
}
