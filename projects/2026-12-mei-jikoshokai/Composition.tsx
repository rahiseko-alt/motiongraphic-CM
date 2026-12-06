import React from 'react';
import { Composition, Folder } from 'remotion';
import { TransitionSeries, linearTiming } from '@remotion/transitions';
import { wipe } from '@remotion/transitions/wipe';
import { slide } from '@remotion/transitions/slide';
import { iris } from '@remotion/transitions/iris';
import { clockWipe } from '@remotion/transitions/clock-wipe';
import { fade } from '@remotion/transitions/fade';
import { Scene01Opener } from './scenes/Scene01Opener';
import { Scene02TelopEasing } from './scenes/Scene02TelopEasing';
import { Scene03MaskColor } from './scenes/Scene03MaskColor';
import { Scene05Parallax } from './scenes/Scene05Parallax';
import { SceneIllustMotion } from './scenes/SceneIllustMotion';
import { SceneWipeEffects } from './scenes/SceneWipeEffects';
import { SceneServicesCatalog } from './scenes/SceneServicesCatalog';
import { Scene06Closing } from './scenes/Scene06Closing';

const WIDTH = 1080;
const HEIGHT = 1920;
const T = 15; // 0.25s crisp transition @ 60fps

// Total: 240+420+360+300+360+360+450+240 - 7*15 = 2625 frames (43.75s)
const FULL_DURATION = 2625;

const MeiJikoshokaiFull: React.FC = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence durationInFrames={240}>
      <Scene01Opener />
    </TransitionSeries.Sequence>

    <TransitionSeries.Transition
      presentation={wipe({ direction: 'from-left' })}
      timing={linearTiming({ durationInFrames: T })}
    />

    <TransitionSeries.Sequence durationInFrames={420}>
      <Scene02TelopEasing globalFrameOffset={240} />
    </TransitionSeries.Sequence>

    <TransitionSeries.Transition
      presentation={slide({ direction: 'from-right' })}
      timing={linearTiming({ durationInFrames: T })}
    />

    <TransitionSeries.Sequence durationInFrames={360}>
      <Scene03MaskColor />
    </TransitionSeries.Sequence>

    <TransitionSeries.Transition
      presentation={wipe({ direction: 'from-bottom' })}
      timing={linearTiming({ durationInFrames: T })}
    />

    <TransitionSeries.Sequence durationInFrames={300}>
      <Scene05Parallax />
    </TransitionSeries.Sequence>

    <TransitionSeries.Transition
      presentation={iris({ width: WIDTH, height: HEIGHT })}
      timing={linearTiming({ durationInFrames: T })}
    />

    <TransitionSeries.Sequence durationInFrames={360}>
      <SceneIllustMotion />
    </TransitionSeries.Sequence>

    <TransitionSeries.Transition
      presentation={clockWipe({ width: WIDTH, height: HEIGHT })}
      timing={linearTiming({ durationInFrames: T })}
    />

    <TransitionSeries.Sequence durationInFrames={360}>
      <SceneWipeEffects />
    </TransitionSeries.Sequence>

    <TransitionSeries.Transition
      presentation={slide({ direction: 'from-bottom' })}
      timing={linearTiming({ durationInFrames: T })}
    />

    <TransitionSeries.Sequence durationInFrames={450}>
      <SceneServicesCatalog globalFrameOffset={1380} />
    </TransitionSeries.Sequence>

    <TransitionSeries.Transition
      presentation={fade()}
      timing={linearTiming({ durationInFrames: T })}
    />

    <TransitionSeries.Sequence durationInFrames={240}>
      <Scene06Closing globalFrameOffset={1920} />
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
        id="MeiJikoshokai-Scene01"
        component={Scene01Opener}
        durationInFrames={240}
        fps={60}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="MeiJikoshokai-Scene02"
        component={() => <Scene02TelopEasing globalFrameOffset={240} />}
        durationInFrames={420}
        fps={60}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="MeiJikoshokai-Scene03"
        component={Scene03MaskColor}
        durationInFrames={360}
        fps={60}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="MeiJikoshokai-Scene05"
        component={Scene05Parallax}
        durationInFrames={300}
        fps={60}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="MeiJikoshokai-IllustMotion"
        component={SceneIllustMotion}
        durationInFrames={360}
        fps={60}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="MeiJikoshokai-WipeEffects"
        component={SceneWipeEffects}
        durationInFrames={360}
        fps={60}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="MeiJikoshokai-Services"
        component={() => <SceneServicesCatalog globalFrameOffset={1380} />}
        durationInFrames={450}
        fps={60}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="MeiJikoshokai-Scene06"
        component={() => <Scene06Closing globalFrameOffset={1920} />}
        durationInFrames={240}
        fps={60}
        width={WIDTH}
        height={HEIGHT}
      />
    </Folder>
  );
};
