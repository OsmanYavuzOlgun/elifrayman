import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

/** Brand fonts for ImageResponse (satori needs ttf/otf/woff, not woff2). latin + latin-ext for İ, Ş, Ğ. */
export async function ogFonts() {
  const dir = join(process.cwd(), 'src/assets/fonts');
  const load = (f: string) => readFile(join(dir, f));
  const [bn, bnx, bi, bix, m, mx] = await Promise.all([
    load('BodoniModa-normal-latin.woff'),
    load('BodoniModa-normal-latin-ext.woff'),
    load('BodoniModa-italic-latin.woff'),
    load('BodoniModa-italic-latin-ext.woff'),
    load('Manrope-normal-latin.woff'),
    load('Manrope-normal-latin-ext.woff'),
  ]);
  return [
    { name: 'Bodoni', data: bn, weight: 500 as const, style: 'normal' as const },
    { name: 'BodoniExt', data: bnx, weight: 500 as const, style: 'normal' as const },
    // Italics registered under their own names: satori can't pick between two same-name italic files,
    // so latin-ext glyphs (ğ, ş, İ) fell back to another font. Use fontFamily 'BodoniItalic, BodoniItalicExt'.
    { name: 'BodoniItalic', data: bi, weight: 500 as const, style: 'normal' as const },
    { name: 'BodoniItalicExt', data: bix, weight: 500 as const, style: 'normal' as const },
    { name: 'Manrope', data: m, weight: 600 as const, style: 'normal' as const },
    { name: 'ManropeExt', data: mx, weight: 600 as const, style: 'normal' as const },
  ];
}
