import React from 'react';
import { Audio, Composition, Folder, Series, interpolate } from 'remotion';
import bgmAudio from './assets/bgm.wav';
import { Scene01Opener } from './scenes/Scene01Opener';
import { Scene02TelopEasing } from './scenes/Scene02TelopEasing';
import { Scene03MaskColor } from './scenes/Scene03MaskColor';
import { Scene04BeatTransition } from './scenes/Scene04BeatTransition';
import { Scene05Parallax } from './scenes/Scene05Parallax';
import { Scene06Closing } from './scenes/Scene06Closing';

// BGM ducking under the creator's voice in Scene02 (global frames 240..600).
const SCENE02_START = 240;
const SCENE02_END = 600;
const BGM_FULL = 1;
const BGM_DUCKED = 0.22; // ≈ -13 dB so the voice stays clearly intelligible
const DUCK_RAMP = 12; // 0.2s fade down / up

const bgmDuckedVolume = (globalFrame: number) =>
  interpolate(
    globalFrame,
    [SCENE02_START - DUCK_RAMP, SCENE02_START, SCENE02_END - DUCK_RAMP, SCENE02_END],
    [BGM_FULL, BGM_DUCKED, BGM_DUCKED, BGM_FULL],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );

const MeiJikoshokaiFull: React.FC = () => (
  <>
    <Audio src={bgmAudio} volume={bgmDuckedVolume} />
    <Series>
      <Series.Sequence durationInFrames={240}>
        <Scene01Opener />
      </Series.Sequence>
      <Series.Sequence durationInFrames={360}>
        <Scene02TelopEasing globalFrameOffset={240} />
      </Series.Sequence>
      <Series.Sequence durationInFrames={360}>
        <Scene03MaskColor />
      </Series.Sequence>
      <Series.Sequence durationInFrames={360}>
        <Scene04BeatTransition globalFrameOffset={960} />
      </Series.Sequence>
      <Series.Sequence durationInFrames={360}>
        <Scene05Parallax />
      </Series.Sequence>
      <Series.Sequence durationInFrames={480}>
        <Scene06Closing globalFrameOffset={1680} />
      </Series.Sequence>
    </Series>
  </>
);

export const MeiJikoshokaiCompositions: React.FC = () => {
  return (
    <Folder name="2026-12-mei-jikoshokai">
      <Composition
        id="MeiJikoshokai-Full"
        component={MeiJikoshokaiFull}
        durationInFrames={2160}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="MeiJikoshokai-Scene01"
        component={() => (
          <>
            <Audio src={bgmAudio} startFrom={0} endAt={240} />
            <Scene01Opener />
          </>
        )}
        durationInFrames={240}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="MeiJikoshokai-Scene02"
        component={() => (
          <>
            <Audio
              src={bgmAudio}
              startFrom={240}
              endAt={600}
              volume={(f) => bgmDuckedVolume(f + SCENE02_START)}
            />
            <Scene02TelopEasing globalFrameOffset={240} />
          </>
        )}
        durationInFrames={360}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="MeiJikoshokai-Scene03"
        component={() => (
          <>
            <Audio src={bgmAudio} startFrom={600} endAt={960} />
            <Scene03MaskColor />
          </>
        )}
        durationInFrames={360}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="MeiJikoshokai-Scene04"
        component={() => (
          <>
            <Audio src={bgmAudio} startFrom={960} endAt={1320} />
            <Scene04BeatTransition globalFrameOffset={960} />
          </>
        )}
        durationInFrames={360}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="MeiJikoshokai-Scene05"
        component={() => (
          <>
            <Audio src={bgmAudio} startFrom={1320} endAt={1680} />
            <Scene05Parallax />
          </>
        )}
        durationInFrames={360}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="MeiJikoshokai-Scene06"
        component={() => (
          <>
            <Audio src={bgmAudio} startFrom={1680} endAt={2160} />
            <Scene06Closing globalFrameOffset={1680} />
          </>
        )}
        durationInFrames={480}
        fps={60}
        width={1080}
        height={1920}
      />
    </Folder>
  );
};
