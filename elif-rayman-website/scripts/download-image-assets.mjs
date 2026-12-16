import { mkdir, access, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const assets = [
  {
    id: 'istanbul-bosphorus',
    source:
      'https://www.pexels.com/photo/ortakoy-mosque-in-istanbul-with-the-bosphorus-bridge-on-background-6825002/',
    url: 'https://images.pexels.com/photos/6825002/pexels-photo-6825002.jpeg?auto=compress&cs=tinysrgb&w=1600',
    folder: 'tourism',
    width: 1600,
    section: 'Dental tourism',
    alt: {
      en: 'Ortaköy Mosque and the Bosphorus Bridge in İstanbul',
      tr: "İstanbul'da Ortaköy Camii ve Boğaz Köprüsü",
    },
  },
  {
    id: 'dental-implants',
    source: 'https://www.pexels.com/photo/dental-implants-with-screw-on-table-in-clinic-4687905/',
    url: 'https://images.pexels.com/photos/4687905/pexels-photo-4687905.jpeg?auto=compress&cs=tinysrgb&w=1200',
    folder: 'treatments',
    width: 1200,
    section: 'Dental implants treatment card',
    alt: {
      en: 'Dental implant components on a clinical surface',
      tr: 'Klinik yüzeyde dental implant parçaları',
    },
  },
  {
    id: 'oral-healthcare',
    source:
      'https://www.pexels.com/photo/close-up-of-dental-floss-toothpaste-and-toothbrushes-15499663/',
    url: 'https://images.pexels.com/photos/15499663/pexels-photo-15499663.jpeg?auto=compress&cs=tinysrgb&w=1400',
    folder: 'general',
    width: 1400,
    section: 'Patient education',
    alt: {
      en: 'Dental floss, toothpaste and toothbrushes for oral healthcare',
      tr: 'Ağız bakımı için diş ipi, diş macunu ve diş fırçaları',
    },
  },
  {
    id: 'dental-consultation',
    source: 'https://www.pexels.com/photo/dentist-showing-a-dental-model-to-a-patient-12746003/',
    url: 'https://images.pexels.com/photos/12746003/pexels-photo-12746003.jpeg?auto=compress&cs=tinysrgb&w=1400',
    folder: 'general',
    width: 1400,
    section: 'International patient support',
    alt: {
      en: 'Illustrative dental consultation with a model',
      tr: 'Diş modeli ile temsili dental konsültasyon',
    },
  },
  {
    id: 'patient-treatment-planning',
    source: 'https://www.pexels.com/photo/woman-in-a-scrub-suit-beside-a-patient-3952127/',
    url: 'https://images.pexels.com/photos/3952127/pexels-photo-3952127.jpeg?auto=compress&cs=tinysrgb&w=1400',
    folder: 'general',
    width: 1400,
    section: 'Patient journey',
    alt: {
      en: 'Illustrative patient treatment planning conversation',
      tr: 'Temsili hasta tedavi planlama görüşmesi',
    },
  },
  {
    id: 'clinical-treatment',
    source: 'https://www.pexels.com/photo/a-dentist-examining-a-patient-teeth-5355727/',
    url: 'https://images.pexels.com/photos/5355727/pexels-photo-5355727.jpeg?auto=compress&cs=tinysrgb&w=1400',
    folder: 'general',
    width: 1400,
    section: 'Clinical approach',
    alt: { en: 'Illustrative clinical dental treatment', tr: 'Temsili klinik diş tedavisi' },
  },
  {
    id: 'smile-design',
    source: 'https://www.pexels.com/photo/close-up-photo-of-a-tooth-shade-guide-5355899/',
    url: 'https://images.pexels.com/photos/5355899/pexels-photo-5355899.jpeg?auto=compress&cs=tinysrgb&w=1200',
    folder: 'treatments',
    width: 1200,
    section: 'Smile design treatment card',
    alt: {
      en: 'Tooth shade guide used for smile design discussions',
      tr: 'Gülüş tasarımı görüşmelerinde kullanılan diş renk skalası',
    },
  },
  {
    id: 'dental-technology',
    source: 'https://www.pexels.com/photo/a-patient-dental-x-ray-on-a-tablet-screen-5355695/',
    url: 'https://images.pexels.com/photos/5355695/pexels-photo-5355695.jpeg?auto=compress&cs=tinysrgb&w=1400',
    folder: 'general',
    width: 1400,
    section: 'Dental technology',
    alt: {
      en: 'Illustrative dental X-ray on a tablet screen',
      tr: 'Tablet ekranında temsili dental röntgen',
    },
  },
  {
    id: 'general-dentistry',
    source:
      'https://www.pexels.com/photo/dentist-at-work-examining-the-teeth-of-a-patient-4687285/',
    url: 'https://images.pexels.com/photos/4687285/pexels-photo-4687285.jpeg?auto=compress&cs=tinysrgb&w=1200',
    folder: 'treatments',
    width: 1200,
    section: 'Preventive care treatment card',
    alt: {
      en: 'Illustrative general dentistry examination',
      tr: 'Temsili genel diş hekimliği muayenesi',
    },
  },
  {
    id: 'daily-oral-hygiene',
    source:
      'https://www.pexels.com/photo/a-toothbrushes-and-toothpaste-on-a-white-surface-8191884/',
    url: 'https://images.pexels.com/photos/8191884/pexels-photo-8191884.jpeg?auto=compress&cs=tinysrgb&w=1200',
    folder: 'blog',
    width: 1200,
    section: 'Daily oral hygiene blog image',
    alt: {
      en: 'Toothbrushes and toothpaste on a clean surface',
      tr: 'Temiz bir yüzeyde diş fırçaları ve diş macunu',
    },
  },
];
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
async function download(url, retries = 3) {
  let lastError;
  for (let attempt = 1; attempt <= retries; attempt += 1) {
    try {
      const response = await fetch(url, {
        redirect: 'follow',
        headers: { 'User-Agent': 'ElifRaymanWebsiteAssetScript/1.0' },
      });
      const type = response.headers.get('content-type') ?? '';
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      if (!type.startsWith('image/')) throw new Error(`Unexpected content type: ${type}`);
      return Buffer.from(await response.arrayBuffer());
    } catch (error) {
      lastError = error;
      if (attempt < retries) await delay(500 * attempt);
    }
  }
  throw lastError;
}
const manifest = [];
for (const asset of assets) {
  const directory = path.join(root, 'public', 'images', asset.folder);
  const output = path.join(directory, `${asset.id}.webp`);
  await mkdir(directory, { recursive: true });
  let status = 'downloaded';
  try {
    await access(output);
    const metadata = await sharp(output).metadata();
    if (!metadata.width || !metadata.height || metadata.format !== 'webp')
      throw new Error('Existing asset is invalid');
    status = 'skipped-existing';
  } catch {
    process.stdout.write(`Downloading ${asset.id}... `);
    const input = await download(asset.url);
    const converted = await sharp(input)
      .rotate()
      .resize({ width: asset.width, withoutEnlargement: true })
      .webp({ quality: 82, effort: 5 })
      .toBuffer();
    const metadata = await sharp(converted).metadata();
    await writeFile(output, converted);
    process.stdout.write(
      `${metadata.width}x${metadata.height}, ${(converted.length / 1024).toFixed(0)} KB\n`,
    );
  }
  const metadata = await sharp(output).metadata();
  manifest.push({
    asset: `${asset.id}.webp`,
    localPath: `/images/${asset.folder}/${asset.id}.webp`,
    sourcePageUrl: asset.source,
    downloadUrl: asset.url,
    photographer: 'Verify on source page',
    sourcePlatform: 'Pexels',
    license: 'Pexels License',
    licenseUrl: 'https://www.pexels.com/license/',
    downloadStatus: status,
    dimensions: { width: metadata.width, height: metadata.height },
    intendedSection: asset.section,
    illustrative: true,
    alt: asset.alt,
  });
}
await mkdir(path.join(root, 'docs'), { recursive: true });
await writeFile(
  path.join(root, 'docs', 'image-sources.json'),
  `${JSON.stringify(manifest, null, 2)}\n`,
);
console.log(
  `Processed ${manifest.length} approved image assets. Source manifest written to docs/image-sources.json.`,
);
