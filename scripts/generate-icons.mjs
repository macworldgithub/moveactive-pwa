import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const publicDir = path.resolve(process.cwd(), 'public');
fs.mkdirSync(publicDir, { recursive: true });

// Use the same official wordmark as the app instead of the older workout icon.
const wordmark = fs.readFileSync(path.resolve('src/assets/moveactive-logo.png')).toString('base64');
function buildIconSvg({ maskable = false } = {}) {
  const width = maskable ? 352 : 432;
  const x = (512 - width) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="512" height="512" viewBox="0 0 512 512">
    <rect width="512" height="512" rx="${maskable ? 0 : 104}" fill="#f8f7f4"/>
    <image x="${x}" y="204" width="${width}" height="104" preserveAspectRatio="xMidYMid meet" xlink:href="data:image/png;base64,${wordmark}"/>
  </svg>`;
}

const standardSvg = buildIconSvg({ maskable: false });
const maskableSvg = buildIconSvg({ maskable: true });

fs.writeFileSync(path.join(publicDir, 'favicon.svg'), standardSvg, 'utf8');

await Promise.all([
  sharp(Buffer.from(standardSvg)).resize(32, 32).png().toFile(path.join(publicDir, 'favicon-32x32.png')),
  sharp(Buffer.from(standardSvg)).resize(180, 180).png().toFile(path.join(publicDir, 'apple-touch-icon.png')),
  sharp(Buffer.from(standardSvg)).resize(192, 192).png().toFile(path.join(publicDir, 'pwa-192x192.png')),
  sharp(Buffer.from(standardSvg)).resize(512, 512).png().toFile(path.join(publicDir, 'pwa-512x512.png')),
  sharp(Buffer.from(maskableSvg)).resize(512, 512).png().toFile(path.join(publicDir, 'pwa-maskable-512x512.png')),
]);

console.log('Generated PWA icons in public/');
