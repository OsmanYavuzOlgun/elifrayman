import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const publicDir = path.join(root, 'public');
const source = path.join(publicDir, 'images', 'branding', 'tooth-logo.png');
const outputDir = publicDir;

const trimOptions = { background: { r: 0, g: 0, b: 0, alpha: 0 } };
const esc = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

async function logoPng(size) {
  return sharp(source).trim(trimOptions).resize(size, size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png({ compressionLevel: 9, adaptiveFiltering: true }).toBuffer();
}

function createIco(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  const entries = Buffer.alloc(images.length * 16);
  let offset = header.length + entries.length;
  images.forEach(({ size, data }, index) => {
    const position = index * 16;
    entries.writeUInt8(size === 256 ? 0 : size, position);
    entries.writeUInt8(size === 256 ? 0 : size, position + 1);
    entries.writeUInt8(0, position + 2);
    entries.writeUInt8(0, position + 3);
    entries.writeUInt16LE(1, position + 4);
    entries.writeUInt16LE(32, position + 6);
    entries.writeUInt32LE(data.length, position + 8);
    entries.writeUInt32LE(offset, position + 12);
    offset += data.length;
  });
  return Buffer.concat([header, entries, ...images.map(({ data }) => data)]);
}

async function writeIcon(filename, size) {
  await writeFile(path.join(outputDir, filename), await logoPng(size));
}

await mkdir(outputDir, { recursive: true });
await writeIcon('favicon-16x16.png', 16);
await writeIcon('favicon-32x32.png', 32);
await writeIcon('icon.png', 512);
await writeIcon('apple-icon.png', 180);
await writeIcon('android-chrome-192x192.png', 192);
await writeIcon('android-chrome-512x512.png', 512);
const favicon16 = await logoPng(16);
const favicon32 = await logoPng(32);
await writeFile(path.join(outputDir, 'favicon.ico'), createIco([{ size: 16, data: favicon16 }, { size: 32, data: favicon32 }]));

const logo = await logoPng(300);
const svg = `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#f7f9fc"/>
  <circle cx="1110" cy="-20" r="260" fill="#e5fafa"/>
  <circle cx="1060" cy="610" r="210" fill="#edeaff"/>
  <rect x="70" y="70" width="1060" height="490" rx="36" fill="#ffffff" stroke="#dfe7f1" stroke-width="2"/>
  <path d="M70 430H1130" stroke="#dfe7f1" stroke-width="2"/>
  <text x="120" y="180" fill="#263b73" font-family="Arial, sans-serif" font-size="27" font-weight="700" letter-spacing="4">ELIF RAYMAN</text>
  <text x="120" y="285" fill="#18254b" font-family="Arial, sans-serif" font-size="64" font-weight="700">Dentist &amp;</text>
  <text x="120" y="360" fill="#18254b" font-family="Arial, sans-serif" font-size="64" font-weight="700">Dental Tourism</text>
  <rect x="120" y="463" width="290" height="48" rx="24" fill="#65e0e6"/>
  <text x="265" y="495" text-anchor="middle" fill="#18254b" font-family="Arial, sans-serif" font-size="21" font-weight="700">İstanbul, Türkiye</text>
</svg>`;
const shareBase = await sharp(Buffer.from(svg)).png().toBuffer();
const share = await sharp(shareBase).composite([{ input: logo, left: 815, top: 155 }]).png({ compressionLevel: 9 }).toBuffer();
await writeFile(path.join(outputDir, 'og-image.png'), share);
await writeFile(path.join(outputDir, 'twitter-image.png'), share);

const manifest = {
  name: 'Elif Rayman | Dentistry & Dental Tourism',
  short_name: 'Elif Rayman',
  description: 'Dentistry and dental tourism information from Elif Rayman in \u0130stanbul, T\u00fcrkiye.',
  start_url: '/en',
  scope: '/',
  display: 'standalone',
  background_color: '#f7f9fc',
  theme_color: '#18254b',
  icons: [
    { src: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
    { src: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
  ],
};
await writeFile(path.join(outputDir, 'site.webmanifest'), `${JSON.stringify(manifest, null, 2)}\n`);

const outputFiles = ['favicon.ico', 'favicon-16x16.png', 'favicon-32x32.png', 'icon.png', 'apple-icon.png', 'android-chrome-192x192.png', 'android-chrome-512x512.png', 'og-image.png', 'twitter-image.png'];
for (const filename of outputFiles) {
  const filePath = path.join(outputDir, filename);
  const fileSize = Math.round((await readFile(filePath)).length / 1024);
  if (filename.endsWith('.ico')) {
    console.log(`${filename}: multi-resolution ICO (16x16 + 32x32), ${fileSize} KB`);
  } else {
    const metadata = await sharp(filePath).metadata();
    console.log(`${filename}: ${metadata.width}x${metadata.height}, ${fileSize} KB`);
  }
}
console.log('Generated favicon, app icon, social share images, and site.webmanifest.');
