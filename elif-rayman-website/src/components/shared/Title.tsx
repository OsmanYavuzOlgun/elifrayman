import { Fragment } from 'react';

/** Words reveal through masks; CSS gives the final word its gold italic treatment. */
export function Title({
  text,
  as: Tag = 'h2',
  className,
  delay,
}: {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  delay?: number;
}) {
  const words = text.split(' ');
  return (
    <Tag className={className} data-lines data-delay={delay} aria-label={text}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="ln" aria-hidden="true">
            <span>{w}</span>
          </span>
          {i < words.length - 1 ? ' ' : ''}
        </Fragment>
      ))}
    </Tag>
  );
}
