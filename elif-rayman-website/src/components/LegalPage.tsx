import { PageHero } from '@/components/SiteSections';
import type { LegalDoc } from '@/lib/legal';
import type { Locale } from '@/lib/content';
import { txFor } from '@/i18n/server';

/** Headings in the text already carry "1."; the layout numbers them itself. */
const clean = (s: string) => s.replace(/^\s*\d+[.)]\s*/, '');
const slug = (s: string, i: number) => `s${i + 1}-${s.toLocaleLowerCase('en').normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40)}`;

/** Long-form legal document with a sticky table of contents. */
export function LegalPage({ doc, locale }: { doc: LegalDoc; locale: Locale }) {
  const tr = locale === 'tr'; const tx = txFor(locale);
  return (
    <>
      <PageHero eyebrow={`${tx('Last updated', 'Son güncelleme')}: ${doc.updated}`} title={doc.title} lead={doc.intro} />
      <section className="sec sec--tight">
        <div className="wrap legal">
          <nav className="legal__toc" aria-label={tx('Contents', 'İçindekiler')}>
            <span className="kicker"><span>{tx('Contents', 'İçindekiler')}</span></span>
            <ol>{doc.sections.map((s, i) => <li key={s.heading}><a href={`#${slug(s.heading, i)}`}>{clean(s.heading)}</a></li>)}</ol>
          </nav>
          <article className="legal__body">
            {locale !== 'en' && locale !== 'tr' && <p className="notice legal__lang">{tx('This translation is provided for information only. In case of any difference, the Turkish version prevails.')}</p>}
            {doc.sections.map((s, i) => (
              <section key={s.heading} id={slug(s.heading, i)}>
                <h2><em>{String(i + 1).padStart(2, '0')}</em>{clean(s.heading)}</h2>
                {s.body.map((p, j) => <p key={j}>{p}</p>)}
                {s.list && <ul className="ticks">{s.list.map((li) => <li key={li}>{li}</li>)}</ul>}
              </section>
            ))}
          </article>
        </div>
      </section>
    </>
  );
}
