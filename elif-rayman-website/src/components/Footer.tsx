import Link from 'next/link';
import { contactConfig, clinicConfig } from '@/config/site';
import { getCopy, type Locale } from '@/lib/content';
import { properNames } from '@/lib/properNames';

export function Footer({ locale }: { locale: Locale }) {
  const c = getCopy(locale);
  const tr = locale === 'tr';
  return (
    <footer className="ft">
      <div className="wrap">
        <div className="ft__grid">
          <div className="ft__intro">
            <span className="kicker">{c.footer.intro}</span>
            <p>{c.footer.disclaimer}</p>
          </div>
          <div>
            <h3>{c.footer.explore}</h3>
            <Link href={`/${locale}/about`}>{c.nav.about}</Link>
            <Link href={`/${locale}/treatments`}>{c.nav.treatments}</Link>
            <Link href={`/${locale}/results`}>{tr ? 'Önce & Sonra' : 'Before & After'}</Link>
            <Link href={`/${locale}/dental-tourism`}>{c.nav.tourism}</Link>
            <Link href={`/${locale}/clinic`}>{c.nav.clinic}</Link>
            <Link href={`/${locale}/blog`}>{c.nav.blog}</Link>
          </div>
          <div>
            <h3>{c.footer.resources}</h3>
            <Link href={`/${locale}/patient-journey`}>{c.nav.journey}</Link>
            <Link href={`/${locale}/faq`}>{tr ? 'Sıkça Sorulan Sorular' : 'FAQ'}</Link>
            <Link href={`/${locale}/patient-information`}>{tr ? 'Hasta Bilgilendirme' : 'Patient information'}</Link>
            <Link href={`/${locale}/contact`}>{c.nav.contact}</Link>
          </div>
          <div>
            <h3>{c.footer.contact}</h3>
            <a href={`tel:${contactConfig.phone}`}>{contactConfig.phoneDisplay}</a>
            <a href={`mailto:${contactConfig.email}`}>{contactConfig.email}</a>
            <a href={contactConfig.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href={clinicConfig.mapUrl} target="_blank" rel="noreferrer">{clinicConfig.neighborhood}, {contactConfig.city} ↗</a>
          </div>
        </div>
        <div className="ft__legal">
          <span>© {new Date().getFullYear()} {properNames('Elif Rayman')}. {c.footer.rights}</span>
          <span>
            <Link href={`/${locale}/privacy-policy`}>{tr ? 'Gizlilik' : 'Privacy'}</Link> · <Link href={`/${locale}/cookie-policy`}>{tr ? 'Çerezler' : 'Cookies'}</Link> · {tr ? 'Tıbbi sorumluluk reddi' : 'Medical disclaimer'}
          </span>
          <span>41.0082° N · 28.9784° E</span>
        </div>
      </div>
      <div className="ft__mark" aria-hidden="true" lang="tr"><span>Elif</span><em>Rayman</em></div>
    </footer>
  );
}
