import { Fragment } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Plus } from 'lucide-react';
import { imageConfig, clinicConfig, contactConfig, whatsappUrl } from '@/config/site';
import { getCopy, type Locale } from '@/lib/content';
import { properNames } from '@/lib/properNames';
import { ResultsShowcase } from '@/components/Results';
import { resultsCopy } from '@/lib/results';
import { txFor, inLocale } from '@/i18n/server';
import { PatientsSection } from '@/components/PatientsSection';

/**
 * Background-removed portraits (generated locally from the supplied photos), upscaled 2x with
 * lanczos + light sharpening for retina. Served as-is (unoptimized) to avoid a second lossy pass.
 */
const cut = {
  smile: { src: '/images/doctor/cutout/white-coat-portrait@2x-2.png', w: 1590, h: 2020 },
  coat: { src: '/images/doctor/clinical-treatment-02@2x.png', w: 1024, h: 1536 },
  model: { src: '/images/doctor/cutout/white-coat-portrait@2x.png', w: 1496, h: 2026 },
};
const slugs = ['smile-design', 'dental-implants', 'veneers', 'preventive-care'];

/* ---------- typographic helpers ---------- */

/** Each word sits in a mask and slides up on reveal; the last word is set in gold italic. */
export function Title({ text, as: Tag = 'h2', className, delay }: { text: string; as?: 'h1' | 'h2' | 'h3'; className?: string; delay?: number }) {
  const words = text.split(' ');
  return (
    <Tag className={className} data-lines data-delay={delay} aria-label={text}>
      {words.map((w, i) => <Fragment key={i}><span className="ln" aria-hidden="true"><span>{w}</span></span>{i < words.length - 1 ? ' ' : ''}</Fragment>)}
    </Tag>
  );
}

function Kicker({ children, n }: { children: React.ReactNode; n?: string }) {
  return <div className="kicker" data-reveal>{n && <b>{n}</b>}<span>{properNames(children)}</span></div>;
}

function Portrait({ img, alt, priority, className }: { img: { src: string; w: number; h: number }; alt: string; priority?: boolean; className?: string }) {
  return (
    <div className={`portrait ${className ?? ''}`}>
      <div className="portrait__halo" aria-hidden="true" />
      <Image src={img.src} alt={alt} width={img.w} height={img.h} priority={priority} unoptimized />
    </div>
  );
}

/* ---------- sections ---------- */

export function Hero({ locale }: { locale: Locale }) {
  const c = getCopy(locale);
  const tr = locale === 'tr'; const tx = txFor(locale);
  const [l1, l2] = [tx('Your smile.', 'Gülüşünüz.'), tx('Your journey.', 'Yolculuğunuz.')];
  return (
    <section className="hx">
      <div className="hx__figure">
        <div className="hx__halo" aria-hidden="true" />
        <Image src={cut.coat.src} alt={tx('Dentist Elif Rayman in a white coat', 'Diş Hekimi Elif Rayman beyaz önlüğüyle')} width={cut.coat.w} height={cut.coat.h} priority unoptimized />
      </div>
      <div className="hx__head">
        <Kicker>{c.hero.eyebrow}</Kicker>
        <div className="hx__name" aria-hidden="true" lang="tr"><span>Elif</span><span>Rayman</span></div>
      </div>
      <div className="hx__copy">
        <h1 className="hx__title" data-lines data-delay="0.75" aria-label={`${l1} ${l2}`}>
          <span className="ln" aria-hidden="true"><span>{l1}</span></span>{' '}
          <span className="ln" aria-hidden="true"><span><i>{l2}</i></span></span>
        </h1>
        <p data-reveal data-delay="0.95">{c.hero.text}</p>
        <div className="actions" data-reveal data-delay="1.05">
          <Link className="btn btn--gold" href={`/${locale}/contact`}><span>{c.actions.request}</span><ArrowUpRight size={16} /></Link>
          <Link className="btn btn--ghost" href={`/${locale}/treatments`}><span>{c.actions.explore}</span></Link>
        </div>
        <small data-reveal data-delay="1.15">{properNames(c.hero.note)}</small>
      </div>
    </section>
  );
}

export function InfoStrip({ locale }: { locale: Locale }) {
  const c = getCopy(locale);
  return (
    <section className="strip">
      <div className="wrap strip__grid">
        {c.strip.map((item, i) => <div key={item} data-reveal data-delay={i * 0.06}><b>{String(i + 1).padStart(2, '0')}</b><span>{item}</span></div>)}
      </div>
    </section>
  );
}

export function AboutSection({ locale }: { locale: Locale }) {
  const c = getCopy(locale);
  const tr = locale === 'tr'; const tx = txFor(locale);
  return (
    <section className="sec">
      <div className="wrap two two--media home-biography">
        <Portrait img={cut.smile} alt={tx('Elif Rayman explaining oral hygiene with dental floss', 'Elif Rayman diş ipi ile ağız bakımını anlatıyor')} />
        <div className="stack">
          <Kicker n="01">{c.about.eyebrow}</Kicker>
          <Title text={c.about.title} className="h-xl" />
          <p className="big-p" data-reveal>{c.about.text}</p>
          <p data-reveal>{c.about.philosophy}</p>
          <div className="facts" data-reveal>
            <div><strong>2017–2022</strong><small>{properNames(tx('Kırıkkale University', 'Kırıkkale Üniversitesi'))}</small></div>
            <div><strong>{contactConfig.city}</strong><small>{properNames(contactConfig.country)}</small></div>
            <div><strong>EN · TR</strong><small>{tx('International patient communication', 'Uluslararası hasta iletişimi')}</small></div>
          </div>
          <Link className="ulink" href={`/${locale}/about`}>{c.about.link} <ArrowUpRight size={16} /></Link>
        </div>
      </div>
    </section>
  );
}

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
            <Link className="ulink" href={`/${locale}/treatments`}>{c.actions.explore} <ArrowUpRight size={16} /></Link>
          </div>
        </div>
        <div className="tgrid">
          {c.treatments.list.map((item, i) => (
            <Link className="tcard" href={`/${locale}/treatments/${slugs[i]}`} key={item.title} data-reveal data-delay={i * 0.07}>
              <span className="tcard__n">{String(i + 1).padStart(2, '0')}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <span className="tcard__more">{c.actions.learn} <ArrowUpRight size={15} /></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ResultsSection({ locale }: { locale: Locale }) {
  const t = inLocale(resultsCopy, locale);
  return (
    <section className="sec sec--results">
      <div className="wrap">
        <div className="head">
          <div>
            <Kicker>{t.eyebrow}</Kicker>
            <Title text={t.homeTitle} className="h-xl" />
          </div>
          <div className="head__side" data-reveal>
            <p className="lead">{t.homeText}</p>
            <Link className="ulink" href={`/${locale}/results`}>{t.seeAll} <ArrowUpRight size={16} /></Link>
          </div>
        </div>
        <ResultsShowcase locale={locale} />
      </div>
    </section>
  );
}

export function ApproachSection({ locale }: { locale: Locale }) {
  const c = getCopy(locale);
  const tr = locale === 'tr'; const tx = txFor(locale);
  return (
    <section className="sec">
      <div className="wrap two two--media">
        <div className="photo" data-reveal><Image src="/images/doctor/elif-rayman-clinical-treatment-01.jpg" alt={tx('Elif Rayman during a clinical treatment', 'Elif Rayman klinik tedavi sırasında')} width={854} height={1280} sizes="(max-width: 900px) 90vw, 40vw" /></div>
        <div className="stack">
          <Kicker n="03">{c.approach.eyebrow}</Kicker>
          <Title text={c.approach.title} className="h-xl" />
          <p className="lead" data-reveal>{c.approach.text}</p>
          <ol className="list">
            {c.approach.points.map((p, i) => <li key={p} data-reveal data-delay={i * 0.06}><em>{String(i + 1).padStart(2, '0')}</em><span>{p}</span></li>)}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function TourismSection({ locale }: { locale: Locale }) {
  const c = getCopy(locale);
  const tr = locale === 'tr'; const tx = txFor(locale);
  return (
    <section className="sec sec--alt">
      <div className="wrap">
        <div className="banner" data-reveal>
          <Image src={imageConfig.tourism} alt={tx('Ortaköy Mosque and the Bosphorus Bridge in İstanbul', "İstanbul'da Ortaköy Camii ve Boğaz Köprüsü")} fill sizes="(max-width: 1440px) 94vw, 1360px" />
          <div className="banner__veil" />
          <div className="banner__text">
            <div className="kicker"><b>04</b><span>{c.tourism.eyebrow}</span></div>
            <Title text={c.tourism.title} className="h-xl" />
          </div>
        </div>
        <p className="lead tour__lead" data-reveal>{c.tourism.text}</p>
        <div className="steps3">
          {c.tourism.items.map((s, i) => (
            <div key={s.n} data-reveal data-delay={i * 0.08}>
              <span className="num">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
        <Link className="btn btn--ghost" href={`/${locale}/dental-tourism`}><span>{c.actions.learn}</span><ArrowUpRight size={16} /></Link>
      </div>
    </section>
  );
}

export function JourneySection({ locale }: { locale: Locale }) {
  const c = getCopy(locale);
  return (
    <section className="sec">
      <div className="wrap two">
        <div className="stack sticky">
          <Kicker n="05">{c.journey.eyebrow}</Kicker>
          <Title text={c.journey.title} className="h-xl" />
          <p className="lead" data-reveal>{c.journey.text}</p>
          <Link className="ulink" href={`/${locale}/patient-journey`}>{c.actions.learn} <ArrowUpRight size={16} /></Link>
        </div>
        <ol className="timeline">
          {c.journey.steps.map((s) => (
            <li key={s.n} data-reveal>
              <span className="num">{s.n}</span>
              <div><h3>{s.title}</h3><p>{s.body}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function ClinicSection({ locale }: { locale: Locale }) {
  const c = getCopy(locale);
  const tr = locale === 'tr'; const tx = txFor(locale);
  return (
    <section className="sec sec--alt">
      <div className="wrap">
        <div className="head">
          <div>
            <Kicker n="06">{c.clinic.eyebrow}</Kicker>
            <Title text={c.clinic.title} className="h-xl" />
          </div>
        </div>
        <div className="clinic">
          <div className="clinic__img" data-reveal><Image src={imageConfig.clinic} alt={tx('Reception area of Vividenta Dental Clinic in Suadiye, İstanbul', "Vividenta Dental Kliniği'nin İstanbul Suadiye'deki resepsiyon ve karşılama alanı")} fill sizes="(max-width: 900px) 94vw, 56vw" /></div>
          <div className="clinic__card" data-reveal data-delay="0.1">
            <div className="clinic__top"><span>{clinicConfig.name}</span><span>{`${tx('Est.', 'Kuruluş')} ${clinicConfig.foundedYear}`}</span></div>
            <p>{c.clinic.text}</p>
            <dl>
              <div><dt>{tx('Location', 'Konum')}</dt><dd>{c.clinic.location}</dd></div>
              <div><dt>{tx('Address', 'Adres')}</dt><dd>{c.clinic.address}</dd></div>
            </dl>
            <div className="actions">
              <Link className="btn btn--gold" href={`/${locale}/clinic`}><span>{c.actions.clinic}</span></Link>
              <a className="btn btn--ghost" href={clinicConfig.mapUrl} target="_blank" rel="noreferrer"><span>{c.actions.directions}</span><ArrowUpRight size={16} /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SupportSection({ locale }: { locale: Locale }) {
  const c = getCopy(locale);
  return (
    <section className="sec">
      <div className="wrap two">
        <div className="stack">
          <Kicker>{c.support.eyebrow}</Kicker>
          <Title text={c.support.title} className="h-xl" />
          <p className="lead" data-reveal>{c.support.text}</p>
        </div>
        <ol className="list list--lg">
          {c.support.items.map((it, i) => <li key={it} data-reveal data-delay={i * 0.06}><em>{String(i + 1).padStart(2, '0')}</em><span>{it}</span></li>)}
        </ol>
      </div>
    </section>
  );
}

export function EducationSection({ locale }: { locale: Locale }) {
  const c = getCopy(locale);
  const tr = locale === 'tr'; const tx = txFor(locale);
  return (
    <section className="sec sec--alt">
      <div className="wrap two two--media two--flip">
        <div className="stack">
          <Kicker>{c.education.eyebrow}</Kicker>
          <Title text={c.education.title} className="h-xl" />
          <p className="lead" data-reveal>{c.education.text}</p>
          <Link className="ulink" href={`/${locale}/patient-information`}>{c.education.link} <ArrowUpRight size={16} /></Link>
        </div>
        <Portrait img={cut.model} alt={tx('Elif Rayman explaining dental anatomy with a model', 'Elif Rayman diş modeli ile ağız ve diş yapısını anlatıyor')} />
      </div>
    </section>
  );
}

export function FAQSection({ locale }: { locale: Locale }) {
  const c = getCopy(locale);
  return (
    <section className="sec">
      <div className="wrap two">
        <div className="stack sticky">
          <Kicker>{c.faq.eyebrow}</Kicker>
          <Title text={c.faq.title} className="h-xl" />
          <Link className="ulink" href={`/${locale}/faq`}>{c.actions.learn} <ArrowUpRight size={16} /></Link>
        </div>
        <div className="faq">
          {c.faq.items.map((it, i) => (
            <details key={it.q} data-reveal data-delay={i * 0.05}>
              <summary><span>{it.q}</span><Plus size={20} /></summary>
              <p>{it.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CTASection({ locale }: { locale: Locale }) {
  const c = getCopy(locale);
  return (
    <section className="cta">
      <div className="wrap cta__inner">
        <Kicker>{c.cta.eyebrow}</Kicker>
        <Title text={c.cta.title} className="h-xxl" />
        <p className="lead" data-reveal>{c.cta.text}</p>
        <div className="actions actions--center" data-reveal>
          <Link className="btn btn--gold" href={`/${locale}/contact`}><span>{c.actions.request}</span><ArrowUpRight size={16} /></Link>
          <a className="btn btn--ghost" href={whatsappUrl(locale)} target="_blank" rel="noreferrer"><span>WhatsApp</span><ArrowUpRight size={16} /></a>
        </div>
      </div>
    </section>
  );
}

/** Generic inner-page hero. */
export function PageHero({ eyebrow, title, lead, children }: { eyebrow: string; title: string; lead?: string; children?: React.ReactNode }) {
  return (
    <section className="ph">
      <div className="wrap">
        {children}
        <Kicker>{eyebrow}</Kicker>
        <Title as="h1" text={title} className="h-xxl" />
        {lead && <p className="lead ph__lead" data-reveal data-delay="0.15">{lead}</p>}
      </div>
    </section>
  );
}

export function HomeSections({ locale }: { locale: Locale }) {
  return (
    <>
      <Hero locale={locale} />
      <ResultsSection locale={locale} />
      <AboutSection locale={locale} />
      <PatientsSection locale={locale} />
      <InfoStrip locale={locale} />
      <TreatmentsSection locale={locale} />
      <ApproachSection locale={locale} />
      <TourismSection locale={locale} />
      <JourneySection locale={locale} />
      <ClinicSection locale={locale} />
      <SupportSection locale={locale} />
      <EducationSection locale={locale} />
      <FAQSection locale={locale} />
      <CTASection locale={locale} />
    </>
  );
}
