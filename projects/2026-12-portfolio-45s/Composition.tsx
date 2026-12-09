import React from 'react';
import { AbsoluteFill, Audio, Composition, interpolate, useCurrentFrame } from 'remotion';
import { TransitionSeries, linearTiming } from '@remotion/transitions';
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
import { Scene07Lifestyle } from './scenes/Scene07Lifestyle';
import { Scene08Sports } from './scenes/Scene08Sports';
import { Scene05QuadClimax } from './scenes/Scene05QuadClimax';
import { Scene06CTA } from './scenes/Scene06CTA';

const SUM_SCENES =
  TIMELINE.scene01Hook.duration +
  TIMELINE.scene02Live.duration +
  TIMELINE.scene03Sizzle.duration +
  TIMELINE.scene04Anime.duration +
  TIMELINE.scene05Gadget.duration +
  TIMELINE.scene06Clay.duration +
  TIMELINE.scene07Lifestyle.duration +
  TIMELINE.scene08Sports.duration +
  TIMELINE.scene09Climax.duration +
  TIMELINE.scene10CTA.duration; // 2820

const SUM_TRANSITIONS =
  TRANSITIONS.t1 +
  TRANSITIONS.t2 +
  TRANSITIONS.t3 +
  TRANSITIONS.t4 +
  TRANSITIONS.t5 +
  TRANSITIONS.t6 +
  TRANSITIONS.t7 +
  TRANSITIONS.t8 +
  TRANSITIONS.t9; // 120

// Exact 2700 frames = 45.00 seconds @ 60fps
export const TOTAL_FRAMES = SUM_SCENES - SUM_TRANSITIONS;

// Precompute exact global start frames for BGM ducking & white-flash peak
const S01_START = 0;
const S02_START = S01_START + TIMELINE.scene01Hook.duration - TRANSITIONS.t1;       // 164
const S03_START = S02_START + TIMELINE.scene02Live.duration - TRANSITIONS.t2;       // 398
const S04_START = S03_START + TIMELINE.scene03Sizzle.duration - TRANSITIONS.t3;     // 684
const S05_START = S04_START + TIMELINE.scene04Anime.duration - TRANSITIONS.t4;      // 924
const S06_START = S05_START + TIMELINE.scene05Gadget.duration - TRANSITIONS.t5;     // 1212
const S07_START = S06_START + TIMELINE.scene06Clay.duration - TRANSITIONS.t6;       // 1444
const S08_START = S07_START + TIMELINE.scene07Lifestyle.duration - TRANSITIONS.t7;  // 1732
const S09_START = S08_START + TIMELINE.scene08Sports.duration - TRANSITIONS.t8;     // 2022

/**
 * Commercial-loudness BGM ducking envelope for the 3 Japanese lip-sync speech scenes
 * (Scene 02 Live, Scene 04 Anime, Scene 06 Clay) + smooth outro fade.
 */
const useDuckedBgmVolume = (frame: number): number => {
  const speechRanges: Array<[number, number]> = [
    [S02_START, S02_START + TIMELINE.scene02Live.duration],
    [S04_START, S04_START + TIMELINE.scene04Anime.duration],
    [S06_START, S06_START + TIMELINE.scene06Clay.duration],
  ];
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
  const outroFade = interpolate(frame, [TOTAL_FRAMES - 48, TOTAL_FRAMES], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return baseVol * outroFade;
};

export const Portfolio45sFull: React.FC = () => {
  const frame = useCurrentFrame();
  const bgmVol = useDuckedBgmVolume(frame);

  // White flash peak right on Scene 08 (Sports) -> Scene 09 (8-World Climax) boundary
  const flashCenter = S09_START + TRANSITIONS.t8 / 2;
  const flashDist = Math.abs(frame - flashCenter);
  const flashOpacity = flashDist < 7 ? (1 - flashDist / 7) * 0.85 : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: '#0B0B0D' }}>
      <Audio src={MEDIA.bgm} volume={bgmVol} />

      <TransitionSeries>
        {/* 01. Hook: LOG -> Color Luxury Serum */}
        <TransitionSeries.Sequence durationInFrames={TIMELINE.scene01Hook.duration}>
          <Scene01Hook />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITIONS.t1 })}
        />

        {/* 02. Live-Action Talk + 3 TV Variety Telops */}
        <TransitionSeries.Sequence durationInFrames={TIMELINE.scene02Live.duration}>
          <Scene02Live />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: 'from-top-left' })}
          timing={linearTiming({ durationInFrames: TRANSITIONS.t2 })}
        />

        {/* 03. NEW: Food & Beverage Sizzle CM (Latte Art) */}
        <TransitionSeries.Sequence durationInFrames={TIMELINE.scene03Sizzle.duration}>
          <Scene03Sizzle />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITIONS.t3 })}
        />

        {/* 04. 2D Anime Talk + 3 TV Variety Telops */}
        <TransitionSeries.Sequence durationInFrames={TIMELINE.scene04Anime.duration}>
          <Scene03Anime />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-right' })}
          timing={linearTiming({ durationInFrames: TRANSITIONS.t4 })}
        />

        {/* 05. NEW: Tech / Gadget Product CM + SVG Callouts (Headphones) */}
        <TransitionSeries.Sequence durationInFrames={TIMELINE.scene05Gadget.duration}>
          <Scene05Gadget />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: 'from-right' })}
          timing={linearTiming({ durationInFrames: TRANSITIONS.t5 })}
        />

        {/* 06. 3D Clay SNS Short + 3 TV Variety Telops */}
        <TransitionSeries.Sequence durationInFrames={TIMELINE.scene06Clay.duration}>
          <Scene04Clay />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITIONS.t6 })}
        />

        {/* 07. NEW: Outdoor Lifestyle / Corporate VP (Morning Walk) */}
        <TransitionSeries.Sequence durationInFrames={TIMELINE.scene07Lifestyle.duration}>
          <Scene07Lifestyle />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-left' })}
          timing={linearTiming({ durationInFrames: TRANSITIONS.t7 })}
        />

        {/* 08. NEW: Dynamic Sports / Brand CM (Urban Runner) */}
        <TransitionSeries.Sequence durationInFrames={TIMELINE.scene08Sports.duration}>
          <Scene08Sports />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITIONS.t8 })}
        />

        {/* 09. 8-World Double 2x2 Quad-Grid Climax */}
        <TransitionSeries.Sequence durationInFrames={TIMELINE.scene09Climax.duration}>
          <Scene05QuadClimax />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITIONS.t9 })}
        />

        {/* 10. NEW: Original Camera Lens Flare Signature End-Card */}
        <TransitionSeries.Sequence durationInFrames={TIMELINE.scene10CTA.duration}>
          <Scene06CTA />
        </TransitionSeries.Sequence>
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
      <Composition id="Portfolio45s-Scene01" component={Scene01Hook} durationInFrames={TIMELINE.scene01Hook.duration} fps={60} width={1080} height={1920} />
      <Composition id="Portfolio45s-Scene02" component={Scene02Live} durationInFrames={TIMELINE.scene02Live.duration} fps={60} width={1080} height={1920} />
      <Composition id="Portfolio45s-Scene03Sizzle" component={Scene03Sizzle} durationInFrames={TIMELINE.scene03Sizzle.duration} fps={60} width={1080} height={1920} />
      <Composition id="Portfolio45s-Scene04Anime" component={Scene03Anime} durationInFrames={TIMELINE.scene04Anime.duration} fps={60} width={1080} height={1920} />
      <Composition id="Portfolio45s-Scene05Gadget" component={Scene05Gadget} durationInFrames={TIMELINE.scene05Gadget.duration} fps={60} width={1080} height={1920} />
      <Composition id="Portfolio45s-Scene06Clay" component={Scene04Clay} durationInFrames={TIMELINE.scene06Clay.duration} fps={60} width={1080} height={1920} />
      <Composition id="Portfolio45s-Scene07Lifestyle" component={Scene07Lifestyle} durationInFrames={TIMELINE.scene07Lifestyle.duration} fps={60} width={1080} height={1920} />
      <Composition id="Portfolio45s-Scene08Sports" component={Scene08Sports} durationInFrames={TIMELINE.scene08Sports.duration} fps={60} width={1080} height={1920} />
      <Composition id="Portfolio45s-Scene09Climax" component={Scene05QuadClimax} durationInFrames={TIMELINE.scene09Climax.duration} fps={60} width={1080} height={1920} />
      <Composition id="Portfolio45s-Scene10CTA" component={Scene06CTA} durationInFrames={TIMELINE.scene10CTA.duration} fps={60} width={1080} height={1920} />
    </>
  );
};
