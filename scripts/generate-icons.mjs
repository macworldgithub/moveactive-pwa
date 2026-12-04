import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const publicDir = path.resolve(process.cwd(), 'public');
fs.mkdirSync(publicDir, { recursive: true });

function buildIconSvg({ maskable = false } = {}) {
  const rx = maskable ? 0 : 112;
  const fontSize = maskable ? 70 : 86;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="${rx}" fill="#f8f7f4"/>
  <text
    x="256"
    y="280"
    text-anchor="middle"
    font-family="Plus Jakarta Sans, Inter, system-ui, -apple-system, sans-serif"
    font-size="${fontSize}"
    letter-spacing="-2"
    fill="#181715"
  >
    <tspan font-weight="700">Move</tspan><tspan font-weight="300">Active</tspan>
  </text>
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

console.log('Generated MoveActive PWA icons in public/');
