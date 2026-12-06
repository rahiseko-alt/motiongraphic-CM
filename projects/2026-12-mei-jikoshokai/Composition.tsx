import React from 'react';
import { Composition, Folder } from 'remotion';
import { TransitionSeries, linearTiming } from '@remotion/transitions';
import { wipe } from '@remotion/transitions/wipe';
import { slide } from '@remotion/transitions/slide';
import { iris } from '@remotion/transitions/iris';
import { fade } from '@remotion/transitions/fade';
import { Scene02TelopEasing } from './scenes/Scene02TelopEasing';
import { SceneIllustMotion } from './scenes/SceneIllustMotion';
import { SceneCraftMontage } from './scenes/SceneCraftMontage';
import { SceneServicesCatalog } from './scenes/SceneServicesCatalog';
import { Scene06Closing } from './scenes/Scene06Closing';

const WIDTH = 1080;
const HEIGHT = 1920;
const T = 15; // 0.25s crisp transition @ 60fps

// 5-Act Commercial Structure:
// Act 1: Instant Lip-Sync Presenter + 8 Signature Telops (475f)
// Act 2: Storytelling Animation & Motion Graphics (340f)
// Act 3: Editing, Color Grading & VFX Montage (420f)
// Act 4: Cardless 11-Service Capabilities Showcase (450f)
// Act 5: Crisp 2-Second Closing (120f)
// Total: 475 + 340 + 420 + 450 + 120 - 4*15 = 1745 frames (29.08s)
const FULL_DURATION = 1745;

const MeiJikoshokaiFull: React.FC = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence durationInFrames={475}>
      <Scene02TelopEasing globalFrameOffset={0} />
    </TransitionSeries.Sequence>

    <TransitionSeries.Transition
      presentation={iris({ width: WIDTH, height: HEIGHT })}
      timing={linearTiming({ durationInFrames: T })}
    />

    <TransitionSeries.Sequence durationInFrames={340}>
      <SceneIllustMotion />
    </TransitionSeries.Sequence>

    <TransitionSeries.Transition
      presentation={wipe({ direction: 'from-left' })}
      timing={linearTiming({ durationInFrames: T })}
    />

    <TransitionSeries.Sequence durationInFrames={420}>
      <SceneCraftMontage />
    </TransitionSeries.Sequence>

    <TransitionSeries.Transition
      presentation={slide({ direction: 'from-bottom' })}
      timing={linearTiming({ durationInFrames: T })}
    />

    <TransitionSeries.Sequence durationInFrames={450}>
      <SceneServicesCatalog globalFrameOffset={1190} />
    </TransitionSeries.Sequence>

    <TransitionSeries.Transition
      presentation={fade()}
      timing={linearTiming({ durationInFrames: T })}
    />

    <TransitionSeries.Sequence durationInFrames={120}>
      <Scene06Closing globalFrameOffset={1625} />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);

export const MeiJikoshokaiCompositions: React.FC = () => {
  return (
    <Folder name="2026-12-mei-jikoshokai">
      <Composition
        id="MeiJikoshokai-Full"
        component={MeiJikoshokaiFull}
        durationInFrames={FULL_DURATION}
        fps={60}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="MeiJikoshokai-Act1-Presenter"
        component={() => <Scene02TelopEasing globalFrameOffset={0} />}
        durationInFrames={475}
        fps={60}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="MeiJikoshokai-Act2-Story"
        component={SceneIllustMotion}
        durationInFrames={340}
        fps={60}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="MeiJikoshokai-Act3-Craft"
        component={SceneCraftMontage}
        durationInFrames={420}
        fps={60}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="MeiJikoshokai-Act4-Services"
        component={() => <SceneServicesCatalog globalFrameOffset={1190} />}
        durationInFrames={450}
        fps={60}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="MeiJikoshokai-Act5-Closing"
        component={() => <Scene06Closing globalFrameOffset={1625} />}
        durationInFrames={120}
        fps={60}
        width={WIDTH}
        height={HEIGHT}
      />
    </Folder>
  );
};
