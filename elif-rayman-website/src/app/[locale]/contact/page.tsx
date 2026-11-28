import type { Metadata } from 'next';
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { PageHero, Title } from '@/components/SiteSections';
import { EnquiryForm } from '@/components/EnquiryForm';
import { MapEmbed } from '@/components/MapEmbed';
import { JsonLd } from '@/components/JsonLd';
import { type Locale, getCopy } from '@/lib/content';
import { clinicConfig, contactConfig, whatsappUrl } from '@/config/site';
import { metaFor } from '@/lib/pageMeta';
import { breadcrumbs } from '@/lib/seo';

type P = { params: Promise<{ locale: Locale }> };
export async function generateMetadata({ params }: P): Promise<Metadata> { const { locale } = await params; return metaFor(locale, '/contact'); }

export default async function ContactPage({ params }: P) {
  const { locale } = await params; const c = getCopy(locale); const tr = locale === 'tr';
  const channels = [
    { icon: <MessageCircle size={20} />, label: 'WhatsApp', value: contactConfig.phoneDisplay, href: whatsappUrl(locale), ext: true },
    { icon: <Phone size={20} />, label: tr ? 'Telefon' : 'Phone', value: contactConfig.phoneDisplay, href: `tel:${contactConfig.phone}` },
    { icon: <Mail size={20} />, label: tr ? 'E-posta' : 'Email', value: contactConfig.email, href: `mailto:${contactConfig.email}` },
    { icon: <MapPin size={20} />, label: clinicConfig.name, value: clinicConfig.address, href: clinicConfig.mapUrl, ext: true },
  ];
  return (
    <>
      <JsonLd data={breadcrumbs(locale, [{ name: c.nav.contact, path: '/contact' }])} />
      <PageHero eyebrow={tr ? 'İletişim' : 'Contact'} title={c.cta.title} lead={tr ? 'Birkaç kısa adımda talebinizi oluşturun; mesajınız WhatsApp’ta hazır şekilde açılır. Size en doğru bilgiyi verebilmemiz için sorular seçtiğiniz konuya göre değişir.' : 'Build your enquiry in a few short steps — it opens in WhatsApp, ready to send. The questions adapt to the topic you choose, so the reply can be as useful as possible.'} />

      <section className="sec sec--tight">
        <div className="wrap">
          <div className="eq-wrap" data-reveal>
            <div className="eq-wrap__head">
              <span className="kicker"><span>{tr ? 'Detaylı bilgi talebi' : 'Detailed enquiry'}</span></span>
              <p>{tr ? 'Yaklaşık 2 dakika sürer.' : 'Takes about 2 minutes.'}</p>
            </div>
            <EnquiryForm locale={locale} />
          </div>
        </div>
      </section>

      <section className="sec sec--alt">
        <div className="wrap ct">
          <div className="stack">
            <div className="kicker" data-reveal><span>{tr ? 'Doğrudan iletişim' : 'Direct contact'}</span></div>
            <Title text={tr ? 'Ya da doğrudan ulaşın.' : 'Or reach out directly.'} className="h-xl" />
            <div className="ct__list">
              {channels.map((ch, i) => (
                <a key={ch.label} href={ch.href} target={ch.ext ? '_blank' : undefined} rel={ch.ext ? 'noreferrer' : undefined} data-reveal data-delay={i * 0.06}>
                  <span className="ct__ic">{ch.icon}</span><span><small>{ch.label}</small><strong>{ch.value}</strong></span><ArrowUpRight size={18} />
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
