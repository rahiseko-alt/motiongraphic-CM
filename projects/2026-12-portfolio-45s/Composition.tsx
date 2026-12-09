import React from 'react';
import { AbsoluteFill, Audio, Composition, interpolate, useCurrentFrame } from 'remotion';
import { TransitionSeries, linearTiming } from '@remotion/transitions';
import type { TransitionPresentation } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { wipe } from '@remotion/transitions/wipe';
import { slide } from '@remotion/transitions/slide';
import { MEDIA, TIMELINE, TRANSITIONS } from './assets/assets';
import { CinemaGrain, TimelineProgress } from './components/EditorialChrome';
import { Scene01Hook } from './scenes/Scene01Hook';
import { Scene02Live } from './scenes/Scene02Live';
import { Scene03Sizzle } from './scenes/Scene03Sizzle';
import { Scene03Anime } from './scenes/Scene03Anime';
import { Scene05Gadget } from './scenes/Scene05Gadget';
import { Scene04Clay } from './scenes/Scene04Clay';
import { Scene07Drone, Scene08Dolly, Scene09Coupe, Scene10Crane } from './scenes/CameraworkScenes';
import { Scene05QuadClimax, CLIMAX_SLAM_FRAME } from './scenes/Scene05QuadClimax';
import { Scene06CTA } from './scenes/Scene06CTA';

interface SceneDef {
  id: string;
  component: React.FC;
  duration: number;
  speech?: boolean;
}

/** Single master timeline: scene order lives only here. */
const SCENES: SceneDef[] = [
  { id: 'Scene01Hook', component: Scene01Hook, duration: TIMELINE.scene01Hook.duration },
  { id: 'Scene02Live', component: Scene02Live, duration: TIMELINE.scene02Live.duration, speech: true },
  { id: 'Scene03Sizzle', component: Scene03Sizzle, duration: TIMELINE.scene03Sizzle.duration },
  { id: 'Scene04Anime', component: Scene03Anime, duration: TIMELINE.scene04Anime.duration, speech: true },
  { id: 'Scene05Product', component: Scene05Gadget, duration: TIMELINE.scene05Product.duration },
  { id: 'Scene06Clay', component: Scene04Clay, duration: TIMELINE.scene06Clay.duration, speech: true },
  { id: 'Scene07Drone', component: Scene07Drone, duration: TIMELINE.scene07Drone.duration },
  { id: 'Scene08Dolly', component: Scene08Dolly, duration: TIMELINE.scene08Dolly.duration },
  { id: 'Scene09Coupe', component: Scene09Coupe, duration: TIMELINE.scene09Coupe.duration },
  { id: 'Scene10Crane', component: Scene10Crane, duration: TIMELINE.scene10Crane.duration },
  { id: 'Scene11Climax', component: Scene05QuadClimax, duration: TIMELINE.scene11Climax.duration },
  { id: 'Scene12CTA', component: Scene06CTA, duration: TIMELINE.scene12CTA.duration },
];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyPresentation = TransitionPresentation<any>;

/** Transition i joins SCENES[i] -> SCENES[i + 1]. */
const TRANSITION_DEFS: Array<{ frames: number; presentation: AnyPresentation }> = [
  { frames: TRANSITIONS.t1, presentation: fade() }, // 0 => hard cut
  { frames: TRANSITIONS.t2, presentation: wipe({ direction: 'from-top-left' }) },
  { frames: TRANSITIONS.t3, presentation: fade() },
  { frames: TRANSITIONS.t4, presentation: slide({ direction: 'from-right' }) },
  { frames: TRANSITIONS.t5, presentation: wipe({ direction: 'from-right' }) },
  { frames: TRANSITIONS.t6, presentation: fade() },
  { frames: TRANSITIONS.t7, presentation: fade() }, // 0 => hard cut
  { frames: TRANSITIONS.t8, presentation: fade() }, // 0 => hard cut
  { frames: TRANSITIONS.t9, presentation: fade() }, // 0 => hard cut
  { frames: TRANSITIONS.t10, presentation: fade() },
  { frames: TRANSITIONS.t11, presentation: fade() },
];

const SUM_SCENES = SCENES.reduce((a, s) => a + s.duration, 0); // 2792
const SUM_TRANSITIONS = TRANSITION_DEFS.reduce((a, t) => a + t.frames, 0); // 92

// Exact 2700 frames = 45.00 seconds @ 60fps
export const TOTAL_FRAMES = SUM_SCENES - SUM_TRANSITIONS;

/** Global start frame of each scene (scene i starts where scene i-1 ends minus the overlap). */
export const SCENE_STARTS: number[] = SCENES.reduce<number[]>((acc, s, i) => {
  if (i === 0) return [0];
  return [...acc, acc[i - 1] + SCENES[i - 1].duration - TRANSITION_DEFS[i - 1].frames];
}, []);

const CLIMAX_INDEX = SCENES.findIndex((s) => s.id === 'Scene11Climax');

/**
 * Commercial-loudness BGM ducking envelope for the 3 Japanese lip-sync speech scenes
 * (Live, Anime, Clay) + smooth outro fade.
 */
const useDuckedBgmVolume = (frame: number): number => {
  const speechRanges: Array<[number, number]> = SCENES.flatMap((s, i) =>
    s.speech ? [[SCENE_STARTS[i], SCENE_STARTS[i] + s.duration] as [number, number]] : [],
  );
  const RAMP = 10;
  let duck = 0;
  for (const [s, e] of speechRanges) {
    if (frame >= s - RAMP && frame <= e + RAMP) {
      const fadeIn = interpolate(frame, [s - RAMP, s + 4], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      const fadeOut = interpolate(frame, [e - 4, e + RAMP], [1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      duck = Math.max(duck, Math.min(fadeIn, fadeOut));
    }
  }
  const baseVol = interpolate(duck, [0, 1], [0.54, 0.22]);
  // Pre-payoff stop: BGM drops out for ~0.4s right before the grid statement slams, then returns hot.
  const slam = SCENE_STARTS[CLIMAX_INDEX] + CLIMAX_SLAM_FRAME;
  const stop = interpolate(frame, [slam - 30, slam - 24, slam - 2, slam], [1, 0.04, 0.04, 1.15], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const stopGain = frame < slam - 30 ? 1 : frame > slam ? 1.15 - Math.min(0.15, (frame - slam) / 400) : stop;
  const outroFade = interpolate(frame, [TOTAL_FRAMES - 48, TOTAL_FRAMES], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return baseVol * outroFade * stopGain;
};

export const Portfolio45sFull: React.FC = () => {
  const frame = useCurrentFrame();
  const bgmVol = useDuckedBgmVolume(frame);

  // White flash peak right on the Crane -> 8-World Climax boundary
  const flashCenter = SCENE_STARTS[CLIMAX_INDEX] + TRANSITION_DEFS[CLIMAX_INDEX - 1].frames / 2;
  const flashDist = Math.abs(frame - flashCenter);
  const flashOpacity = flashDist < 7 ? (1 - flashDist / 7) * 0.85 : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: '#0B0B0D' }}>
      <Audio src={MEDIA.bgm} volume={bgmVol} />

      <TransitionSeries>
        {SCENES.flatMap((s, i) => {
          const Comp = s.component;
          const nodes = [
            <TransitionSeries.Sequence key={s.id} durationInFrames={s.duration}>
              <Comp />
            </TransitionSeries.Sequence>,
          ];
          const t = TRANSITION_DEFS[i];
          // frames === 0 => hard cut on the beat (no Transition element)
          if (t && t.frames > 0) {
            nodes.push(
              <TransitionSeries.Transition
                key={`${s.id}-t`}
                presentation={t.presentation}
                timing={linearTiming({ durationInFrames: t.frames })}
              />,
            );
          }
          return nodes;
        })}
      </TransitionSeries>

      {flashOpacity > 0.01 && (
        <AbsoluteFill style={{ backgroundColor: '#FFFFFF', opacity: flashOpacity, pointerEvents: 'none' }} />
      )}

      <CinemaGrain opacity={0.035} />
      <TimelineProgress globalFrame={frame} totalFrames={TOTAL_FRAMES} />
    </AbsoluteFill>
  );
};

export const Portfolio45sCompositions: React.FC = () => {
  return (
    <>
      <Composition
        id="Portfolio45s-Full"
        component={Portfolio45sFull}
        durationInFrames={TOTAL_FRAMES}
        fps={60}
        width={1080}
        height={1920}
      />
      {SCENES.map((s) => (
        <Composition
          key={s.id}
          id={`Portfolio45s-${s.id}`}
          component={s.component}
          durationInFrames={s.duration}
          fps={60}
          width={1080}
          height={1920}
        />
      ))}
    </>
  );
};
