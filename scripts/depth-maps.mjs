// Genera mapas de profundidad (near = claro) para img-auto-parallax en build,
// así el navegador nunca descarga el modelo ONNX ni WebAssembly.
// Uso: npm run depth  (re-ejecutar cuando cambien las fotos de src/assets/img)
import { precompute } from 'img-auto-parallax-build';

const { generated, cached } = await precompute('src/assets/img/{equipo,doctora,consultorio}.png', {
  onProgress: (e) => console.log(`${e.status}  ${e.output}`),
});
console.log(`listo: ${generated.length} generados, ${cached.length} en caché`);
