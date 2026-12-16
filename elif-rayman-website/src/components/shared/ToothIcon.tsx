import type { LucideProps } from 'lucide-react';

/** Line tooth icon drawn to match lucide's 24px, round-cap style. */
export function ToothIcon({ size = 24, strokeWidth = 2 }: LucideProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7.5 3C5 3 3.5 5 3.5 7.6c0 2.2.9 3.6 1.6 5.2.7 1.6.9 3.6 1.3 5.6.4 2 1 3.1 1.9 3.1 1.3 0 1.5-1.9 1.9-3.9.3-1.4.9-2.6 1.8-2.6s1.5 1.2 1.8 2.6c.4 2 .6 3.9 1.9 3.9.9 0 1.5-1.1 1.9-3.1.4-2 .6-4 1.3-5.6.7-1.6 1.6-3 1.6-5.2C20.5 5 19 3 16.5 3c-1.9 0-2.9 1.1-4.5 1.1S9.4 3 7.5 3Z" />
    </svg>
  );
}
