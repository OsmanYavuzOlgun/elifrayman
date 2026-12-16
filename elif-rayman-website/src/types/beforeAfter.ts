import type { Locale } from '@/i18n/config';

export type BeforeAfterProps = {
  before: string;
  after: string;
  altBefore: string;
  altAfter: string;
  locale: Locale;
  /** 'loop': keeps gliding while visible. 'once': one gentle sweep on first view. */
  auto?: 'loop' | 'once' | false;
  sizes?: string;
  priority?: boolean;
  className?: string;
  /** Called the first time the visitor drags, taps or uses the keyboard. */
  onInteract?: () => void;
};
