import type { AudioAnalysis } from '../../../src/shared/motion/useBeatSync';
import rawAnalysis from './audio_analysis.json';
import bgm from './bgm_126bpm.wav';
import sfxWhoosh from './sfx_whoosh.wav';
import sfxPop from './sfx_pop.wav';
import sfxShutter from './sfx_shutter.wav';
import clipLive from './clips/clip_1_live.mp4';
import clipAnime from './clips/clip_2_anime.mp4';
import clipClay from './clips/clip_3_clay.mp4';
import clipPerfume from './clips_new/S4_C_perfume_water_splash_1080p.mp4';
import clipEndcard from './clips_new/S10_editor_hands_endcard_1080p.mp4';
import clipDrone from './clips_pro/C1_FPV_drone_coastal_1080p.mp4';
import clipCrane from './clips_pro/C2_crane_jib_city_twilight_1080p.mp4';
import clipWatch from './clips_pro/C3_orbit_180_luxury_watch_1080p.mp4';
import clipCoupe from './clips_pro/C4_low_angle_tracking_coupe_1080p.mp4';
import clipMatcha from './clips_pro/C5_overhead_topdown_matcha_1080p.mp4';
import clipDolly from './clips_pro/C6_dolly_zoom_architecture_1080p.mp4';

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
  clipPerfume,
  clipEndcard,
  clipDrone,
  clipCrane,
  clipWatch,
  clipCoupe,
  clipMatcha,
  clipDolly,
} as const;

/**
 * 12-Scene 45.00s (2700 frames @ 60fps) Full Portfolio Master Timeline (v2: Pro Camerawork pack).
 * Scene durations sum to 2844f; 11 TransitionSeries transitions sum to 144f -> exact 2700f (45.0s).
 * Clip choice & in-clip windows follow the independent clip audit (weak clips dropped:
 * serum, latte, headphones, park walk, runner, lens flare). Zero reuse outside the grid climax.
 * `startFrom` values are output frames (60fps) into each 5.97s / 24fps source clip.
 */
export const TIMELINE = {
  scene01: { start: 0, duration: 180 },
  scene02: { start: 164, duration: 252 },
  scene03: { start: 0, duration: 252 },
  scene04: { start: 0, duration: 252 },
  scene01Hook:      { duration: 180, startFrom: 60 },  // 3.0s: LOG -> graded perfume splash hook
  scene02Live:      { duration: 252 },                 // 4.2s: Live-action talk + 3 TV variety telops
  scene03Sizzle:    { duration: 240, startFrom: 108 }, // 4.0s: Food sizzle CM (C5 overhead matcha)
  scene04Anime:     { duration: 252 },                 // 4.2s: 2D anime talk + 3 TV variety telops
  scene05Product:   { duration: 252, startFrom: 18 },  // 4.2s: Luxury product CM + spec callouts (C3 orbit watch)
  scene06Clay:      { duration: 252 },                 // 4.2s: 3D clay SNS short + 3 TV variety telops
  scene07Drone:     { duration: 216, startFrom: 100 }, // 3.6s: Travel PR (C1 FPV drone)
  scene08Dolly:     { duration: 210, startFrom: 0 },   // 3.5s: Architecture / brand VP (C6 dolly zoom)
  scene09Coupe:     { duration: 216, startFrom: 24 },  // 3.6s: Automotive CM (C4 low-angle tracking)
  scene10Crane:     { duration: 216, startFrom: 84 },  // 3.6s: Corporate / real-estate VP (C2 crane jib)
  scene11Climax:    { duration: 270 },                 // 4.5s: 8-world double 2x2 grid climax
  scene12CTA:       { duration: 288, startFrom: 18 },  // 4.8s: End card over editor-hands background (S10)
} as const;

export const TRANSITIONS = {
  t1: 16,  // S01 -> S02: Cross-dissolve
  t2: 12,  // S02 -> S03: Diagonal wipe
  t3: 14,  // S03 -> S04: Cross-dissolve
  t4: 12,  // S04 -> S05: Slide (from-right)
  t5: 12,  // S05 -> S06: Wipe (from-right)
  t6: 14,  // S06 -> S07: Cross-dissolve
  t7: 12,  // S07 -> S08: Slide (from-left)
  t8: 12,  // S08 -> S09: Wipe (from-left)
  t9: 12,  // S09 -> S10: Slide (from-bottom)
  t10: 10, // S10 -> S11: White flash dissolve
  t11: 18, // S11 -> S12: Outro cross-dissolve
} as const;
