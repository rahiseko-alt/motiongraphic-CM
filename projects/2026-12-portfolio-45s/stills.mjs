// Render selected stills of Portfolio45s-Full with a single bundle (fast layout QA).
// usage: node projects/2026-12-portfolio-45s/stills.mjs <outDir> <frame> [frame...]
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import path from 'node:path';

const [outDir, ...frames] = process.argv.slice(2);
const serveUrl = await bundle({ entryPoint: path.resolve('projects/2026-12-portfolio-45s/index.ts') });
const composition = await selectComposition({ serveUrl, id: 'Portfolio45s-Full' });
for (const f of frames) {
  await renderStill({ composition, serveUrl, frame: Number(f), output: path.join(outDir, `f${String(f).padStart(4, '0')}.jpg`), imageFormat: 'jpeg', jpegQuality: 85 });
  console.log('still', f);
}
