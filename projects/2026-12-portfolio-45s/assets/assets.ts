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

export const FONT_SANS = "'Noto Sans CJK JP', 'Noto Sans JP', 'Inter', sans-serif";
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
 * 12-Scene 45.00s (2700 frames @ 60fps) Full Portfolio Master Timeline (v3).
 * Scene durations sum to 2792f; transitions sum to 92f (t1=0 hard cut so 01 never bleeds into 02;
 * 07->08->09->10 hard beat cuts) -> exact 2700f (45.00s).
 */
export const TIMELINE = {
  scene01: { start: 0, duration: 168 },
  scene02: { start: 168, duration: 252 },
  scene03: { start: 0, duration: 252 },
  scene04: { start: 0, duration: 252 },
  scene01Hook:      { duration: 168, startFrom: 60 },  // 2.8s: LOG -> graded perfume splash hook
  scene02Live:      { duration: 252 },                 // 4.2s: Live-action talk + unified broadcast telops
  scene03Sizzle:    { duration: 252, startFrom: 100 }, // 4.2s: Matcha CM (vertical editorial type in upper-left)
  scene04Anime:     { duration: 252 },                 // 4.2s: 2D anime talk + unified pop telops
  scene05Product:   { duration: 258, startFrom: 18 },  // 4.3s: Luxury watch CM + circular horology reticle
  scene06Clay:      { duration: 252 },                 // 4.2s: 3D clay talk + unified tactile telops
  scene07Drone:     { duration: 168, startFrom: 198 }, // 2.8s: FPV drone travel PR
  scene08Dolly:     { duration: 114, startFrom: 0 },   // 1.9s: Architecture breath shot (copy-free)
  scene09Coupe:     { duration: 216, startFrom: 24 },  // 3.6s: Automotive CM (kinetic speed wipe)
  scene10Crane:     { duration: 216, startFrom: 90 },  // 3.6s: Corporate / real-estate VP (unclipped vertical)
  scene11Climax:    { duration: 396 },                 // 6.6s: 2x2 -> 2x2 -> 8-tile wall + BGM stop + lockup
  scene12CTA:       { duration: 248, startFrom: 12 },  // 4.13s: Tight end card over editor hands + gold leak
} as const;

export const TRANSITIONS = {
  t1: 0,   // S01 -> S02: Hard cut (zero premature ghost bleed)
  t2: 12,  // S02 -> S03: Diagonal wipe
  t3: 14,  // S03 -> S04: Cross-dissolve
  t4: 12,  // S04 -> S05: Slide (from-right)
  t5: 12,  // S05 -> S06: Wipe (from-right)
  t6: 14,  // S06 -> S07: Cross-dissolve
  t7: 0,   // S07 -> S08: Hard cut on beat
  t8: 0,   // S08 -> S09: Hard cut on beat
  t9: 0,   // S09 -> S10: Hard cut on beat
  t10: 10, // S10 -> S11: White flash dissolve
  t11: 18, // S11 -> S12: Outro cross-dissolve
} as const;
