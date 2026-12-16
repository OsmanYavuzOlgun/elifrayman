import Image from 'next/image';

export function Portrait({
  img,
  alt,
  priority,
  className,
}: {
  img: { src: string; w: number; h: number };
  alt: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={`portrait ${className ?? ''}`}>
      <div className="portrait__halo" aria-hidden="true" />
      <Image src={img.src} alt={alt} width={img.w} height={img.h} priority={priority} unoptimized />
    </div>
  );
}
