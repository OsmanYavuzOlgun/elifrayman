import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Plus } from 'lucide-react';
import { PageHero } from '@/components/shared/PageHero';
import { Title } from '@/components/shared/Title';
import { CTASection } from '@/components/home/CTASection';
import { JsonLd } from '@/components/JsonLd';
import { getCopy, locales, type Locale } from '@/lib/content';
import { treatments } from '@/lib/treatments';
import { isTreatmentSlug, treatmentSlugs } from '@/lib/treatmentIds';
import { inLocale, txFor } from '@/i18n/server';
import { breadcrumbs, faqPage, medicalPage, pageMetadata } from '@/lib/seo';
import { ResultCard } from '@/components/results/ResultCard';
import { casesFor, resultsCopy } from '@/lib/results';
import { treatmentLabels } from '@/lib/treatmentLabels';

type Params = { params: Promise<{ locale: Locale; slug: string }> };

export function generateStaticParams() {
  return locales.flatMap((locale) => treatmentSlugs.map((slug) => ({ locale, slug })));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isTreatmentSlug(slug)) return {};
  const t = inLocale(treatments, locale)[slug];
  if (!t) return {};
  return pageMetadata({
    locale,
    path: `/treatments/${slug}`,
    title: t.metaTitle,
    description: t.metaDescription,
    type: 'article',
    absoluteTitle: true,
  });
}

export default async function TreatmentDetail({ params }: Params) {
  const { locale, slug } = await params;
  if (!isTreatmentSlug(slug)) notFound();
  const t = inLocale(treatments, locale)[slug];
  if (!t) notFound();
  const c = getCopy(locale);
  const tx = txFor(locale);
  const path = `/treatments/${slug}`;
  const others = treatmentSlugs.filter((s) => s !== slug);
  const cases = casesFor(slug, 2);
  const R = inLocale(resultsCopy, locale);
  const L = inLocale(treatmentLabels, locale);

  return (
    <>
      <JsonLd
        data={breadcrumbs(locale, [
          { name: c.nav.treatments, path: '/treatments' },
          { name: t.title, path },
        ])}
      />
      <JsonLd data={medicalPage(locale, path, t.title, t.metaDescription)} />
      <JsonLd data={faqPage(t.faqs)} />

      <PageHero
        eyebrow={tx('Treatment information', 'Tedavi bilgisi')}
        title={t.title}
        lead={t.lead}
      >
        <Link className="ulink ulink--back" href={`/${locale}/treatments`}>
          <ArrowLeft size={16} /> {c.nav.treatments}
        </Link>
      </PageHero>

      <section className="sec sec--tight">
        <div className="wrap">
          <dl className="tfacts" data-reveal>
            {t.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="sec">
        <div className="wrap two">
          <div className="stack sticky">
            <div className="kicker" data-reveal>
              <b>01</b>
              <span>{L.overview}</span>
            </div>
            <Title text={t.title} className="h-xl" />
            <div className="actions" data-reveal>
              <Link className="btn btn--gold" href={`/${locale}/contact?topic=${slug}`}>
                <span>{L.ask}</span>
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
          <div className="prose" data-reveal>
            {t.overview.map((p, i) => (
              <p key={i} className={i === 0 ? 'big-p' : undefined}>
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      {cases.length > 0 && (
        <section className="sec sec--results">
          <div className="wrap">
            <div className="head">
              <div>
                <div className="kicker" data-reveal>
                  <span>{R.eyebrow}</span>
                </div>
                <Title text={R.treatmentTitle} className="h-xl" />
              </div>
              <div className="head__side" data-reveal>
                <p className="notice">{R.note}</p>
                <Link className="ulink" href={`/${locale}/results`}>
                  {R.seeAll} <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>
            <div className="rgrid">
              {cases.map((cc) => (
                <ResultCard key={cc.id} c={cc} locale={locale} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="sec sec--alt">
        <div className="wrap two">
          <div className="stack">
            <div className="kicker" data-reveal>
              <b>02</b>
              <span>{L.who}</span>
            </div>
            <ol className="list">
              {t.suitableFor.map((s, i) => (
                <li key={s} data-reveal>
                  <em>{String(i + 1).padStart(2, '0')}</em>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="stack">
            <div className="kicker" data-reveal>
              <b>03</b>
              <span>{L.process}</span>
            </div>
            <ol className="timeline timeline--tight">
              {t.steps.map((s, i) => (
                <li key={s.title} data-reveal>
                  <span className="num">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap cards2">
          <div className="card" data-reveal>
            <span className="kicker">
              <b>04</b>
              <span>{L.after}</span>
            </span>
            <ul className="ticks">
              {t.aftercare.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <div className="card" data-reveal data-delay="0.1">
            <span className="kicker">
              <b>05</b>
              <span>{L.consider}</span>
            </span>
            <ul className="ticks">
              {t.considerations.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="sec sec--alt">
        <div className="wrap two">
          <div className="stack sticky">
            <div className="kicker" data-reveal>
              <b>06</b>
              <span>{L.faq}</span>
            </div>
            <Title text={tx('Your questions.', 'Merak edilenler.')} className="h-xl" />
            <p className="notice" data-reveal>
              {L.note}
            </p>
          </div>
          <div className="faq">
            {t.faqs.map((f) => (
              <details key={f.q} data-reveal>
                <summary>
                  <span>{f.q}</span>
                  <Plus size={20} />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="kicker" data-reveal>
            <span>{L.more}</span>
          </div>
          <div className="tgrid tgrid--3">
            {others.map((s, i) => (
              <Link
                key={s}
                className="tcard"
                href={`/${locale}/treatments/${s}`}
                data-reveal
                data-delay={i * 0.06}
              >
                <span className="tcard__n">
                  {String(treatmentSlugs.indexOf(s) + 1).padStart(2, '0')}
                </span>
                <h3>{inLocale(treatments, locale)[s].title}</h3>
                <p>{inLocale(treatments, locale)[s].lead}</p>
                <span className="tcard__more">
                  {c.actions.learn} <ArrowUpRight size={15} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection locale={locale} />
    </>
  );
}
