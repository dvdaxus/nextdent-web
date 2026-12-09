// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// SITE_URL: dominio público. Para la demo en Vercel puede ser la URL *.vercel.app.
const site = process.env.SITE_URL ?? 'https://nextdent.com.pe';

/**
 * img-auto-parallax se usa solo con mapas de profundidad precalculados
 * (`npm run depth`), así que el modelo ONNX y ONNX Runtime nunca se cargan.
 * Este plugin evita que Vite los copie al build (~53 MB que nadie descarga).
 */
const ONNX_STUB = '\0nextdent:no-onnx';
function depthMapsOnly() {
  return {
    name: 'nextdent:depth-maps-only',
    enforce: /** @type {const} */ ('pre'),
    resolveId(id) {
      if (id === 'onnxruntime-web/webgpu' || id === 'onnxruntime-web') return ONNX_STUB;
    },
    load(id) {
      if (id === ONNX_STUB) return "throw new Error('ONNX desactivado: se usan mapas de profundidad precalculados (src-depth).');";
    },
    transform(code, id) {
      if (!id.includes('img-auto-parallax/dist/')) return;
      if (!code.includes('../models/')) return;
      return code.replace(/new URL\((["'])\.\.\/models\/[^"']+\1,\s*import\.meta\.url\)/g, 'new URL("about:blank")');
    },
  };
}

// BASE_PATH: en GitHub Pages el sitio vive en /<repo> (lo fija el flujo de Actions). En dominio propio: '/'.
const base = process.env.BASE_PATH ?? '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'never',
  build: {
    format: 'directory',
    // Todo CSS y JS como archivos externos: permite una CSP estricta sin 'unsafe-inline'.
    inlineStylesheets: 'never',
  },
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
  vite: {
    plugins: [depthMapsOnly(), tailwindcss()],
    build: { assetsInlineLimit: 0 },
  },
});
