import { properNames } from '@/lib/properNames';

export function Kicker({ children, n }: { children: React.ReactNode; n?: string }) {
  return (
    <div className="kicker" data-reveal>
      {n && <b>{n}</b>}
      <span>{properNames(children)}</span>
    </div>
  );
}
