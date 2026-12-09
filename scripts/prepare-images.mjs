// Prepara las fotos provisionales (capturas de Facebook) para la demo:
// recorta los bordes negros de la captura, quita la barra del post y borra el
// cursor del mouse que quedó incrustado (relleno por difusión desde los
// píxeles vecinos). Salida PNG sin pérdida en src/assets/img; Astro genera
// AVIF/WebP en el build. Reemplazar por las fotos originales cuando lleguen.
//   node scripts/prepare-images.mjs
import sharp from 'sharp';

async function load(file) {
  const { data, info } = await sharp(file).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  return { data, W: info.width, H: info.height };
}

// Borra el cursor dentro de una caja: marca los píxeles claros del cursor,
// dilata la máscara para incluir el contorno negro y rellena por difusión.
function eraseCursor(img, box, { threshold = 170, dilate = 2, iterations = 400 } = {}) {
  const { data, W } = img;
  const { x0, y0, x1, y1 } = box;
  const lum = (x, y) => { const i = (y * W + x) * 3; return 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]; };
  const w = x1 - x0, h = y1 - y0;
  let mask = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (lum(x0 + x, y0 + y) > threshold) mask[y * w + x] = 1;
  for (let d = 0; d < dilate; d++) {
    const m2 = mask.slice();
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      if (mask[y * w + x]) continue;
      for (const [dx, dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]) {
        const nx = x + dx, ny = y + dy;
        if (nx >= 0 && ny >= 0 && nx < w && ny < h && mask[ny * w + nx]) { m2[y * w + x] = 1; break; }
      }
    }
    mask = m2;
  }
  for (let it = 0; it < iterations; it++) {
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      if (!mask[y * w + x]) continue;
      const gx = x0 + x, gy = y0 + y;
      const acc = [0, 0, 0];
      for (const [dx, dy] of [[1,0],[-1,0],[0,1],[0,-1]]) {
        const j = ((gy + dy) * W + (gx + dx)) * 3;
        acc[0] += data[j]; acc[1] += data[j + 1]; acc[2] += data[j + 2];
      }
      const i = (gy * W + gx) * 3;
      data[i] = acc[0] / 4; data[i + 1] = acc[1] / 4; data[i + 2] = acc[2] / 4;
    }
  }
}

async function save(img, out, crop) {
  await sharp(img.data, { raw: { width: img.W, height: img.H, channels: 3 } })
    .extract(crop).png({ compressionLevel: 9 }).toFile(out);
  console.log('ok', out, `${crop.width}x${crop.height}`);
}

const eq = await load('assets/equipo-pared-logo.png');
eraseCursor(eq, { x0: 364, y0: 175, x1: 388, y1: 202 });
await save(eq, 'src/assets/img/equipo.png', { left: 13, top: 0, width: 442, height: 355 });

const doc = await load('assets/doctora-escritorio.png');
eraseCursor(doc, { x0: 289, y0: 379, x1: 312, y1: 409 }, { threshold: 215 });
await save(doc, 'src/assets/img/doctora.png', { left: 17, top: 0, width: 551, height: 444 });

const pro = await load('assets/profesional-consultorio.png');
await save(pro, 'src/assets/img/consultorio.png', { left: 13, top: 0, width: 438, height: 308 });

// Sala de atención: mitad izquierda de assets/IMgen de FOnd.png (el arte de la marca), sin el texto del flyer.
await sharp('assets/IMgen de FOnd.png').extract({ left: 0, top: 0, width: 548, height: 612 }).png().toFile('src/assets/img/sala.png');

// Fotos nuevas del cliente (dic. 2026). Se recorta solo la parte fotográfica:
// fuera el texto, el teléfono y el logo impresos en las piezas.
await sharp('src/assets/img/Imagen pegada (3).png').removeAlpha()
  .extract({ left: 70, top: 0, width: 480, height: 480 }).png({ compressionLevel: 9 })
  .toFile('src/assets/img/profesional-sillon.png');
console.log('ok src/assets/img/profesional-sillon.png 480x480');
// La portada y las piezas de campaña usan las versiones limpias que entregó el cliente (src/data/flyers.ts).
