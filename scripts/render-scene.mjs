#!/usr/bin/env node
/**
 * Render a Remotion composition (full CM or individual scene) with
 * CPU & smartphone-optimized 60fps H.264/AAC settings.
 *
 * Usage:
 *   node scripts/render-scene.mjs <compositionId> [--out <output.mp4>] [--frames <start>-<end>] [--crf 17]
 *
 * Examples:
 *   node scripts/render-scene.mjs DemoCM-Scene01 --out projects/demo-cm/exports/scene01.mp4
 *   node scripts/render-scene.mjs DemoCM-Full --frames 0-299 --out projects/demo-cm/exports/full.mp4
 */

import path from 'node:path';
import fs from 'node:fs';
import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';
import { enableTailwind } from '@remotion/tailwind-v4';

function parseArgs(argv) {
  const args = argv.slice(2);
  const compositionId = args.find((a) => !a.startsWith('--'));
  const getFlag = (name) => {
    const idx = args.indexOf(name);
    return idx !== -1 && idx + 1 < args.length ? args[idx + 1] : undefined;
  };
  return {
    compositionId,
    out: getFlag('--out'),
    frames: getFlag('--frames'),
    entry: getFlag('--entry'),
    concurrency: getFlag('--concurrency') ? Number(getFlag('--concurrency')) : undefined,
    crf: Number(getFlag('--crf') ?? 17),
    fast: args.includes('--fast'),
  };
}

function parseFrameRange(spec) {
  if (!spec) return undefined;
  const match = /^(\d+)-(\d+)$/.exec(spec.trim());
  if (!match) {
    throw new Error(`Invalid --frames format "${spec}". Expected "<start>-<end>", e.g. "0-299".`);
  }
  return [Number(match[1]), Number(match[2])];
}

async function main() {
  const { compositionId, out, frames, entry, concurrency, crf, fast } = parseArgs(process.argv);
  if (!compositionId) {
    console.error('Usage: node scripts/render-scene.mjs <compositionId> [--out <path.mp4>] [--frames <start>-<end>] [--entry <src/index.ts>] [--concurrency N] [--crf 17] [--fast]');
    process.exit(1);
  }

  const entryPoint = path.resolve(entry ?? 'src/index.ts');
  const outputLocation = path.resolve(out ?? `out/${compositionId}.mp4`);
  fs.mkdirSync(path.dirname(outputLocation), { recursive: true });

  console.log(`Bundling ${entryPoint}...`);
  const serveUrl = await bundle({
    entryPoint,
    webpackOverride: (config) => enableTailwind(config),
  });

  const composition = await selectComposition({
    serveUrl,
    id: compositionId,
  });

  const frameRange = parseFrameRange(frames);

  console.log(
    `Rendering "${compositionId}" (${composition.width}x${composition.height} @ ${composition.fps}fps, mode=${fast ? 'fast' : 'production'}) -> ${outputLocation}`
  );

  let lastLoggedPct = -5;
  await renderMedia({
    composition,
    serveUrl,
    codec: 'h264',
    outputLocation,
    frameRange,
    concurrency,
    imageFormat: fast ? 'jpeg' : 'png',
    jpegQuality: fast ? 92 : undefined,
    pixelFormat: 'yuv420p',
    colorSpace: 'bt709',
    crf,
    x264Preset: fast ? 'veryfast' : 'slow',
    forSeamlessAacConcatenation: true,
    onProgress: ({ progress, renderedFrames, encodedFrames }) => {
      const pct = Math.floor(progress * 100);
      if (pct >= lastLoggedPct + 5 || pct === 100) {
        lastLoggedPct = pct;
        console.log(`Progress: ${pct}% (rendered=${renderedFrames}, encoded=${encodedFrames})`);
      }
    },
    ffmpegOverride: ({ args }) => [
      ...args,
      '-profile:v',
      'high',
      '-level:v',
      '4.2',
      '-g',
      String(composition.fps * 2),
      '-movflags',
      '+faststart',
    ],
  });

  console.log(`Done: ${outputLocation}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
