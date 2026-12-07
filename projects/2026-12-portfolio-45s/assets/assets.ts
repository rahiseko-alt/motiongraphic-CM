import type { AudioAnalysis } from '../../../src/shared/motion/useBeatSync';
import rawAnalysis from './audio_analysis.json';
import bgm from './bgm_126bpm.wav';
import sfxWhoosh from './sfx_whoosh.wav';
import sfxPop from './sfx_pop.wav';
import sfxShutter from './sfx_shutter.wav';
import clipLive from './clips/clip_1_live.mp4';
import clipAnime from './clips/clip_2_anime.mp4';
import clipClay from './clips/clip_3_clay.mp4';
import clipSerum from './clips/clip_4_serum.mp4';
import clipCta from './clips/clip_5_cta.mp4';

export const PORTFOLIO_AUDIO_ANALYSIS = rawAnalysis as AudioAnalysis;

export const COLORS = {
  black: '#0B0B0D',
  white: '#F5F3EE',
  accent: '#E8432D',
  amber: '#E6A74A',
  muted: '#A8A59E',
} as const;

export const FONT_SANS = "'Noto Sans JP', 'Inter', sans-serif";
export const FONT_SERIF = "'Zen Antique', 'Noto Serif JP', serif";

export const MEDIA = {
  bgm,
  sfxWhoosh,
  sfxPop,
  sfxShutter,
  clipLive,
  clipAnime,
  clipClay,
  clipSerum,
  clipCta,
} as const;

/** Scene frame offsets in the 1560f (26.0s @ 60fps) Round 3 master timeline */
export const TIMELINE = {
  scene01: { start: 0, duration: 180 },     // 0.0s - 3.0s: LOG -> Luxury Serum Optical Wipe Hook
  scene02: { start: 180, duration: 246 },   // 3.0s - 7.1s: Live-action lip-sync + dynamic punch-in
  scene03: { start: 426, duration: 252 },   // 7.1s - 11.3s: Anime lip-sync + dynamic punch-in
  scene04: { start: 678, duration: 246 },   // 11.3s - 15.4s: 3D Clay lip-sync + dynamic punch-in
  scene05: { start: 924, duration: 336 },   // 15.4s - 21.0s: 126 BPM Rapid Climax + 2x2 4-World Quad-Grid
  scene06: { start: 1260, duration: 300 },  // 21.0s - 26.0s: Live CTA + Full-Circle Signature End-Card
} as const;
