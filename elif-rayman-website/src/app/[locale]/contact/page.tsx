import type { Metadata } from 'next';
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { PageHero } from '@/components/shared/PageHero';
import { Title } from '@/components/shared/Title';
import { EnquiryForm } from '@/components/EnquiryForm';
import { MapEmbed } from '@/components/MapEmbed';
import { JsonLd } from '@/components/JsonLd';
import { type Locale, getCopy } from '@/lib/content';
import { clinicConfig, contactConfig, whatsappUrl } from '@/config/site';
import { metaFor } from '@/lib/pageMeta';
import { breadcrumbs } from '@/lib/seo';
import { txFor } from '@/i18n/server';

type P = { params: Promise<{ locale: Locale }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale } = await params;
  return metaFor(locale, '/contact');
}

export default async function ContactPage({ params }: P) {
  const { locale } = await params;
  const c = getCopy(locale);
  const tx = txFor(locale);
  const channels = [
    {
      icon: <MessageCircle size={20} />,
      label: 'WhatsApp',
      value: contactConfig.phoneDisplay,
      href: whatsappUrl(locale),
      ext: true,
    },
    {
      icon: <Phone size={20} />,
      label: tx('Phone', 'Telefon'),
      value: contactConfig.phoneDisplay,
      href: `tel:${contactConfig.phone}`,
    },
    {
      icon: <Mail size={20} />,
      label: tx('Email', 'E-posta'),
      value: contactConfig.email,
      href: `mailto:${contactConfig.email}`,
    },
    {
      icon: <MapPin size={20} />,
      label: clinicConfig.name,
      value: clinicConfig.address,
      href: clinicConfig.mapUrl,
      ext: true,
    },
  ];
  return (
    <>
      <JsonLd data={breadcrumbs(locale, [{ name: c.nav.contact, path: '/contact' }])} />
      <PageHero
        eyebrow={tx('Contact', 'İletişim')}
        title={c.cta.title}
        lead={tx(
          'Build your enquiry in a few short steps — it opens in WhatsApp, ready to send. The questions adapt to the topic you choose, so the reply can be as useful as possible.',
          'Birkaç kısa adımda talebinizi oluşturun; mesajınız WhatsApp’ta hazır şekilde açılır. Size en doğru bilgiyi verebilmemiz için sorular seçtiğiniz konuya göre değişir.',
        )}
      />

      <section className="sec sec--tight">
        <div className="wrap">
          <div className="eq-wrap" data-reveal>
            <div className="eq-wrap__head">
              <span className="kicker">
                <span>{tx('Detailed enquiry', 'Detaylı bilgi talebi')}</span>
              </span>
              <p>
                {tx('Takes about 2 minutes.', 'Yaklaşık 2 dakika sürer.')}
                {locale !== 'en' && locale !== 'tr' && (
                  <>
                    {' '}
                    {tx(
                      'You may write in your own language; replies are given in English or Turkish.',
                    )}
                  </>
                )}
              </p>
            </div>
            <EnquiryForm locale={locale} />
          </div>
        </div>
      </section>

      <section className="sec sec--alt">
        <div className="wrap ct">
          <div className="stack">
            <div className="kicker" data-reveal>
              <span>{tx('Direct contact', 'Doğrudan iletişim')}</span>
            </div>
            <Title text={tx('Or reach out directly.', 'Ya da doğrudan ulaşın.')} className="h-xl" />
            <div className="ct__list">
              {channels.map((ch, i) => (
                <a
                  key={ch.label}
                  href={ch.href}
                  target={ch.ext ? '_blank' : undefined}
                  rel={ch.ext ? 'noreferrer' : undefined}
                  data-reveal
                  data-delay={i * 0.06}
                >
                  <span className="ct__ic">{ch.icon}</span>
                  <span>
                    <small>{ch.label}</small>
                    <strong>{ch.value}</strong>
                  </span>
                  <ArrowUpRight size={18} />
                </a>
              ))}
            </div>
          </div>
          <MapEmbed locale={locale} />
        </div>
      </section>
    </>
  );
}
