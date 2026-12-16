// Validates translation dictionaries against the English sources.
// Usage: node scripts/check-i18n.mjs de   (or no arg = all languages found)
import { readFileSync, readdirSync, existsSync } from 'node:fs';
const dir = 'src/i18n/phrases';
const src = {
  ui: JSON.parse(readFileSync(`${dir}/en.ui.json`, 'utf8')),
  content: JSON.parse(readFileSync(`${dir}/en.content.json`, 'utf8')),
};
const langs = process.argv[2]
  ? [process.argv[2]]
  : [
      ...new Set(
        readdirSync(dir)
          .map((f) => f.split('.')[0])
          .filter((l) => l !== 'en'),
      ),
    ];
let bad = 0;
for (const l of langs) {
  for (const kind of ['ui', 'content']) {
    const f = `${dir}/${l}.${kind}.json`;
    if (!existsSync(f)) {
      console.log(`${l}.${kind}: MISSING FILE`);
      bad++;
      continue;
    }
    let d;
    try {
      d = JSON.parse(readFileSync(f, 'utf8'));
    } catch (e) {
      console.log(`${l}.${kind}: INVALID JSON ${e.message}`);
      bad++;
      continue;
    }
    const missing = src[kind].filter((k) => typeof d[k] !== 'string' || !d[k].trim());
    const extra = Object.keys(d).filter((k) => !src[kind].includes(k));
    const keepTokens = ['Elif Rayman', 'Vividenta', 'WhatsApp'];
    const lost = src[kind].filter(
      (k) => typeof d[k] === 'string' && keepTokens.some((t) => k.includes(t) && !d[k].includes(t)),
    );
    const same = src[kind].filter((k) => d[k] === k && /[a-z]{4,}\s+[a-z]{4,}/i.test(k));
    console.log(
      `${l}.${kind}: ${Object.keys(d).length}/${src[kind].length} ok; missing ${missing.length}, extra ${extra.length}, lost-names ${lost.length}, untranslated-looking ${same.length}`,
    );
    for (const k of missing.slice(0, 8)) console.log('   missing:', k.slice(0, 90));
    for (const k of extra.slice(0, 5)) console.log('   extra:', k.slice(0, 90));
    for (const k of lost.slice(0, 5)) console.log('   lost name in:', k.slice(0, 90));
    for (const k of same.slice(0, 5)) console.log('   same as English:', k.slice(0, 90));
    if (missing.length || extra.length || lost.length) bad++;
  }
}
process.exit(bad ? 1 : 0);
