/**
 * Collects every English source string into two lists that translators work from:
 *   src/i18n/phrases/en.ui.json       short UI strings needed in the browser
 *   src/i18n/phrases/en.content.json  long-form page content (server only)
 * Run: npx tsx scripts/extract-i18n.ts
 */
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { copy } from '../src/lib/copy';
import { treatments } from '../src/lib/treatments';
import { resultsCopy, resultCategories, results } from '../src/lib/results';
import { T, TOPICS, DETAILS, COMMON, TRAVEL } from '../src/components/EnquiryForm';
import { legal } from '../src/lib/legal';
import { META } from '../src/lib/pageMeta';
import { treatmentLabels } from '../src/lib/treatmentLabels';

const keep = (s: string) => /\p{L}/u.test(s) && !/^(\/|https?:|#)/.test(s) && s.trim().length > 0;
function walk(v: unknown, out: Set<string>, skipKeys: string[] = []) {
  if (typeof v === 'string') { if (keep(v)) out.add(v); return; }
  if (Array.isArray(v)) { v.forEach((x) => walk(x, out, skipKeys)); return; }
  if (v && typeof v === 'object' && Object.getPrototypeOf(v) === Object.prototype) {
    for (const [k, x] of Object.entries(v)) if (!skipKeys.includes(k)) walk(x, out, skipKeys);
  }
}
/** English side of {en, tr} pairs found anywhere in a structure. */
function walkPairs(v: unknown, out: Set<string>) {
  if (Array.isArray(v)) { v.forEach((x) => walkPairs(x, out)); return; }
  if (v && typeof v === 'object') {
    const o = v as Record<string, unknown>;
    for (const k of ['en', 'phEn']) if (typeof o[k] === 'string' && keep(o[k] as string)) out.add(o[k] as string);
    for (const [k, x] of Object.entries(o)) if (typeof x === 'object') walkPairs(x, out);
  }
}
function files(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => { const p = join(dir, f); return statSync(p).isDirectory() ? files(p) : /\.tsx?$/.test(f) ? [p] : []; });
}
/** First argument of tx('…', …) calls, parsed as JS string literals. */
function txLiterals(file: string): string[] {
  const src = readFileSync(file, 'utf8');
  const re = /\btx\(\s*('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*"|`[^`$]*`)/g;
  const out: string[] = [];
  for (const m of src.matchAll(re)) out.push(new Function(`return ${m[1]};`)());
  return out;
}

const ui = new Set<string>();
const content = new Set<string>();
const clientFiles = files('src/components').filter((f) => readFileSync(f, 'utf8').startsWith("'use client'"));
const serverFiles = [...files('src/app'), ...files('src/components')].filter((f) => !clientFiles.includes(f));

walk(copy.en.nav, ui); walk(copy.en.actions, ui); copy.en.treatments.list.forEach((t) => ui.add(t.title));
walk(resultsCopy.en, ui);
Object.values(resultCategories).forEach((c) => ui.add(c.en));
results.forEach((r) => ui.add(r.view.en));
walk(T.en, ui); walkPairs(TOPICS, ui); walkPairs(DETAILS, ui); walkPairs(COMMON, ui); walkPairs(TRAVEL, ui);
clientFiles.forEach((f) => txLiterals(f).forEach((s) => keep(s) && ui.add(s)));

walk(copy.en, content);
walk(treatments.en, content);
walk(treatmentLabels.en, content);
serverFiles.forEach((f) => txLiterals(f).forEach((s) => keep(s) && content.add(s)));

walk(legal.en, content);
Object.values(META).forEach((m) => { content.add(m.en.t); content.add(m.en.d); });
const layout = readFileSync('src/app/[locale]/layout.tsx', 'utf8');
const homeEn = layout.match(/en: \{\s*title: '([^']+)',\s*description: '([^']+)'/);
if (homeEn) { content.add(homeEn[1]); content.add(homeEn[2]); }

for (const s of ui) content.delete(s);
writeFileSync('src/i18n/phrases/en.ui.json', JSON.stringify([...ui], null, 1) + '\n');
writeFileSync('src/i18n/phrases/en.content.json', JSON.stringify([...content], null, 1) + '\n');
const words = (set: Set<string>) => [...set].join(' ').split(/\s+/).length;
console.log(`ui: ${ui.size} strings / ${words(ui)} words; content: ${content.size} strings / ${words(content)} words`);
