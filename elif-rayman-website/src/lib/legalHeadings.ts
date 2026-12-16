export const cleanLegalHeading = (s: string) => s.replace(/^\s*\d+[.)]\s*/, '');
export const legalHeadingId = (s: string, i: number) =>
  `s${i + 1}-${s
    .toLocaleLowerCase('en')
    .normalize('NFD')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40)}`;
