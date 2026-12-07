import type { AudioAnalysis } from '../../../src/shared/motion/useBeatSync';
import rawAnalysis from './audio_analysis.json';
import bgm from './bgm_126bpm.wav';
import sfxWhoosh from './sfx_whoosh.wav';
import sfxPop from './sfx_pop.wav';
import sfxShutter from './sfx_shutter.wav';
import clipHookBg from './clips/clip_a_hook_bg.mp4';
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

export const FONT_FAMILY = "'Noto Sans JP', 'Inter', sans-serif";

export const MEDIA = {
  bgm,
  sfxWhoosh,
  sfxPop,
  sfxShutter,
  clipHookBg,
  clipLive,
  clipAnime,
  clipClay,
  clipSerum,
  clipCta,
} as const;

/** Scene frame offsets in the 2700f (45.0s @ 60fps) master timeline */
export const TIMELINE = {
  scene01: { start: 0, duration: 150 },
  scene02: { start: 150, duration: 246 },
  scene03: { start: 396, duration: 252 },
  scene04: { start: 648, duration: 246 },
  scene05: { start: 894, duration: 396 },
  scene06: { start: 1290, duration: 420 },
  scene07: { start: 1710, duration: 690 },
  scene08: { start: 2400, duration: 300 },
} as const;
