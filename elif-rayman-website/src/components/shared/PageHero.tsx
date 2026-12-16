import { Title } from '@/components/shared/Title';
import { Kicker } from '@/components/shared/Kicker';

export function PageHero({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="ph">
      <div className="wrap">
        {children}
        <Kicker>{eyebrow}</Kicker>
        <Title as="h1" text={title} className="h-xxl" />
        {lead && (
          <p className="lead ph__lead" data-reveal data-delay="0.15">
            {lead}
          </p>
        )}
      </div>
    </section>
  );
}
