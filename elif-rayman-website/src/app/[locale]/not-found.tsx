import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

/** Bilingual on purpose: a 404 can be reached from either language (or none). */
export default function NotFound() {
  return (
    <section className="nf">
      <div className="nf__glow" aria-hidden="true" />
      <div className="wrap nf__inner">
        <div className="nf__code" aria-hidden="true">
          4<i>0</i>4
        </div>
        <div className="nf__pair">
          <div lang="tr">
            <span className="kicker">
              <span>Sayfa bulunamadı</span>
            </span>
            <h1>Aradığınız sayfa burada değil.</h1>
            <p>
              Bağlantı değişmiş ya da sayfa taşınmış olabilir. Ana sayfaya dönebilir veya doğrudan
              bize yazabilirsiniz.
            </p>
            <div className="actions">
              <Link className="btn btn--gold" href="/tr">
                <span>Ana sayfa</span>
                <ArrowUpRight size={16} />
              </Link>
              <Link className="btn btn--ghost" href="/tr/contact">
                <span>İletişim</span>
              </Link>
            </div>
          </div>
          <div lang="en">
            <span className="kicker">
              <span>Page not found</span>
            </span>
            <h2>This page isn’t here.</h2>
            <p>
              The link may have changed or the page may have moved. Head back home or get in touch
              directly.
            </p>
            <div className="actions">
              <Link className="btn btn--gold" href="/en">
                <span>Home</span>
                <ArrowUpRight size={16} />
              </Link>
              <Link className="btn btn--ghost" href="/en/contact">
                <span>Contact</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
