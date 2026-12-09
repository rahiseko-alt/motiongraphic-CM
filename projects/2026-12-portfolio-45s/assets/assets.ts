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
import clipLatte from './clips_new/s1_b_latte_art.mp4';
import clipHeadphones from './clips_new/s2_a_headphones.mp4';
import clipWalk from './clips_new/s3_c_morning_walk.mp4';
import clipRunner from './clips_new/s4_a_runner.mp4';
import clipLensFlare from './clips_new/s5_b_lens_flare.mp4';

export const PORTFOLIO_AUDIO_ANALYSIS = rawAnalysis as AudioAnalysis;

export const COLORS = {
  black: '#0B0B0D',
  white: '#F5F3EE',
  accent: '#E8432D',
  amber: '#E6A74A',
  muted: '#A8A59E',
} as const;

export const FONT_SANS = "'Noto Sans JP', 'Noto Sans CJK JP', 'Inter', sans-serif";
export const FONT_SERIF = "'Noto Serif CJK JP', 'Zen Antique', 'Noto Serif JP', serif";

export const MEDIA = {
  bgm,
  sfxWhoosh,
  sfxPop,
  sfxShutter,
  clipLive,
  clipAnime,
  clipClay,
  clipSerum,
  clipLatte,
  clipHeadphones,
  clipWalk,
  clipRunner,
  clipLensFlare,
} as const;

/**
 * 10-Scene 45.00s (2700 frames @ 60fps) Full Portfolio Master Timeline.
 * Scene durations sum to 2820f; 9 TransitionSeries transitions sum to 120f -> exact 2700f (45.0s).
 * Zero clip reuse between Hook (Serum) and End-Card (Lens Flare).
 */
export const TIMELINE = {
  scene01:           { start: 0, duration: 180 },
  scene02:           { start: 164, duration: 246 },
  scene03:           { start: 684, duration: 252 },
  scene04:           { start: 1212, duration: 246 },
  scene01Hook:       { duration: 180 }, // 3.0s: LOG -> Color Golden Serum Wipe Hook
  scene02Live:       { duration: 246 }, // 4.1s: Live-Action Talk + 3 TV Variety Telops
  scene03Sizzle:     { duration: 300 }, // 5.0s: Food & Beverage Sizzle CM (Latte Art)
  scene04Anime:      { duration: 252 }, // 4.2s: 2D Anime Talk + 3 TV Variety Telops
  scene05Gadget:     { duration: 300 }, // 5.0s: Tech / Gadget CM + SVG Spec Callouts (Headphones)
  scene06Clay:       { duration: 246 }, // 4.1s: 3D Clay SNS Short + 3 TV Variety Telops
  scene07Lifestyle:  { duration: 300 }, // 5.0s: Outdoor Lifestyle / Corporate VP (Morning Walk)
  scene08Sports:     { duration: 300 }, // 5.0s: Dynamic Sports / Brand CM (Urban Runner)
  scene09Climax:     { duration: 414 }, // 6.9s: 8-World Double 2x2 Quad-Grid Climax (Zero Overlap)
  scene10CTA:        { duration: 282 }, // 4.7s: Original Camera Lens Flare Signature End-Card
} as const;

export const TRANSITIONS = {
  t1: 16, // S01 -> S02: Cross-dissolve
  t2: 12, // S02 -> S03: Diagonal Wipe
  t3: 14, // S03 -> S04: Cross-dissolve
  t4: 12, // S04 -> S05: Horizontal Slide (from-right)
  t5: 12, // S05 -> S06: Wipe (from-right)
  t6: 14, // S06 -> S07: Cross-dissolve
  t7: 12, // S07 -> S08: Horizontal Slide (from-left)
  t8: 10, // S08 -> S09: White Flash Dissolve
  t9: 18, // S09 -> S10: Outro Cross-dissolve
} as const;
