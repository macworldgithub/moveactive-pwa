import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const publicDir = path.resolve(process.cwd(), 'public');
fs.mkdirSync(publicDir, { recursive: true });

function buildIconSvg({ maskable = false } = {}) {
  const paddingScale = maskable ? 0.72 : 1;
  const rx = maskable ? 0 : 112;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0f172a"/>
      <stop offset="55%" stop-color="#0b1120"/>
      <stop offset="100%" stop-color="#070b14"/>
    </linearGradient>
    <linearGradient id="accent" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#34d399"/>
      <stop offset="50%" stop-color="#10b981"/>
      <stop offset="100%" stop-color="#06b6d4"/>
    </linearGradient>
    <linearGradient id="glow" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#34d399" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#06b6d4" stop-opacity="0.06"/>
    </linearGradient>
  </defs>
  <rect width="512" height="512" rx="${rx}" fill="url(#bg)"/>
  <g transform="translate(256 256) scale(${paddingScale}) translate(-256 -256)">
    <circle cx="256" cy="256" r="176" fill="url(#glow)" stroke="#1e293b" stroke-width="6"/>
    <circle
      cx="256"
      cy="256"
      r="146"
      fill="none"
      stroke="url(#accent)"
      stroke-width="26"
      stroke-linecap="round"
      stroke-dasharray="710 210"
      transform="rotate(-120 256 256)"
    />
    <path
      d="M150 274 L206 274 L232 206 L270 318 L302 238 L322 274 L364 274"
      fill="none"
      stroke="#f8fafc"
      stroke-width="24"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <circle cx="364" cy="274" r="14" fill="#34d399"/>
  </g>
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
