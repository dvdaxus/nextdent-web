// Favicon, apple-touch-icon y OG derivados del logo original vectorizado (src/lib/logo-paths.json,
// trazado de assets/IMAGE-oRIGINAL1.png). El original nunca se modifica.
import sharp from 'sharp';
import fs from 'node:fs';
const P = JSON.parse(fs.readFileSync('src/lib/logo-paths.json', 'utf8'));
const NAVY = '#0C2351', CYAN = '#00CAE0';
const [, , tw, th] = P.tooth.vb.split(' ').map(Number);
const icon = (size, pad) => {
  const s = (size - pad * 2) / Math.max(tw, th);
  const x = (size - tw * s) / 2, y = (size - th * s) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}"><rect width="${size}" height="${size}" rx="${size * 0.22}" fill="${NAVY}"/><path fill="#fff" fill-rule="evenodd" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(4)})" d="${P.tooth.d}"/></svg>`;
};
fs.writeFileSync('public/favicon.svg', icon(64, 10));
await sharp(Buffer.from(icon(180, 30))).png().toFile('public/apple-touch-icon.png');
const png32 = await sharp(Buffer.from(icon(48, 6))).resize(32, 32).png().toBuffer();
const ico = Buffer.alloc(22); // ICO con un PNG de 32 px embebido
ico.writeUInt16LE(1, 2); ico.writeUInt16LE(1, 4); ico[6] = 32; ico[7] = 32; ico.writeUInt16LE(1, 10); ico.writeUInt16LE(32, 12);
ico.writeUInt32LE(png32.length, 14); ico.writeUInt32LE(22, 18);
fs.writeFileSync('public/favicon.ico', Buffer.concat([ico, png32]));
const [, , lw, lh] = P.lockup.vb.split(' ').map(Number);
const s = 300 / lh;
const og = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630"><defs><linearGradient id="g" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#005982"/><stop offset=".55" stop-color="#003865"/><stop offset="1" stop-color="${NAVY}"/></linearGradient></defs><rect width="1200" height="630" fill="url(#g)"/><g fill-rule="evenodd" transform="translate(${((1200 - lw * s) / 2).toFixed(1)} 120) scale(${s.toFixed(4)})"><path fill="#fff" d="${P.lockup.tooth} ${P.lockup.next} ${P.lockup.sub}"/><path fill="${CYAN}" d="${P.lockup.dent}"/></g><text x="600" y="520" text-anchor="middle" font-family="Georgia, serif" font-size="34" fill="#fff">Un espacio de cuidado y confianza para cada sonrisa</text></svg>`;
await sharp(Buffer.from(og)).png().toFile('public/og.png');
console.log('ok');
