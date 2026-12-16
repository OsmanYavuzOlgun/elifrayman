import type { Metadata } from 'next';
import { PageHero } from '@/components/shared/PageHero';
import { ClinicSection } from '@/components/home/ClinicSection';
import { CTASection } from '@/components/home/CTASection';
import { Title } from '@/components/shared/Title';
import { MapEmbed } from '@/components/MapEmbed';
import { JsonLd } from '@/components/JsonLd';
import { metaFor } from '@/lib/pageMeta';
import { breadcrumbs } from '@/lib/seo';
import { type Locale, getCopy } from '@/lib/content';
import { clinicConfig } from '@/config/site';
import { txFor } from '@/i18n/server';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return metaFor(locale, '/clinic');
}

export default async function ClinicPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const c = getCopy(locale);
  const tx = txFor(locale);
  const cards = [
    { k: tx('Clinic information', 'Klinik bilgileri'), h: clinicConfig.name, p: c.clinic.address },
    {
      k: tx('Visiting', 'Ziyaret'),
      h: tx('By appointment', 'Randevu ile'),
      p: tx(
        'Please get in touch by WhatsApp, phone or email before you come, so your visit can be planned in advance.',
        'Ziyaretinizi önceden planlayabilmemiz için gelmeden önce WhatsApp, telefon veya e-posta ile iletişime geçin.',
      ),
    },
    {
      k: tx('Contact the clinic', 'İletişim'),
      h: clinicConfig.phoneDisplay,
      p: clinicConfig.email,
      href: `tel:${clinicConfig.phone}`,
    },
  ];
  return (
    <>
      <JsonLd data={breadcrumbs(locale, [{ name: c.nav.clinic, path: '/clinic' }])} />
      <PageHero eyebrow={c.clinic.eyebrow} title={c.clinic.title} lead={c.clinic.text} />
      <ClinicSection locale={locale} />
      <section className="sec sec--line">
        <div className="wrap cards3">
          {cards.map((x, i) => (
            <div className="card" key={x.k} data-reveal data-delay={i * 0.1}>
              <span className="kicker">
                <span>{x.k}</span>
              </span>
              <h3>{x.href ? <a href={x.href}>{x.h}</a> : x.h}</h3>
              <p>{x.p}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="sec sec--alt">
        <div className="wrap">
          <div className="head">
            <div>
              <div className="kicker" data-reveal>
                <span>{tx('Location', 'Konum')}</span>
              </div>
              <Title
                text={tx('Bağdat Caddesi, Suadiye.', 'Bağdat Caddesi, Suadiye.')}
                className="h-xl"
              />
            </div>
          </div>
          <MapEmbed locale={locale} />
        </div>
      </section>
      <CTASection locale={locale} />
    </>
  );
}
