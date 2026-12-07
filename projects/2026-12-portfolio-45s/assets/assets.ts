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
  muted: '#8E8C84',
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

/** Scene frame offsets in the 1680f (28.0s @ 60fps) high-density master timeline */
export const TIMELINE = {
  scene01: { start: 0, duration: 108 },     // 0.0s - 1.8s: Instant Visual Shock Hook
  scene02: { start: 108, duration: 246 },   // 1.8s - 5.9s: Live-action real lip-sync
  scene03: { start: 354, duration: 252 },   // 5.9s - 10.1s: Anime real lip-sync
  scene04: { start: 606, duration: 246 },   // 10.1s - 14.2s: 3D Clay real lip-sync
  scene05: { start: 852, duration: 300 },   // 14.2s - 19.2s: LOG -> Luxury Serum CM catharsis
  scene06: { start: 1152, duration: 228 },  // 19.2s - 23.0s: 126 BPM Musical Rapid Climax + 3-way split
  scene07: { start: 1380, duration: 300 },  // 23.0s - 28.0s: Authoritative Editorial CTA + End-card
} as const;
