import React from 'react';
import { MEDIA, TIMELINE } from '../assets/assets';
import { CmShot } from '../components/CmShot';

/**
 * Scenes 07–10 — Pro Camerawork run (C1 / C6 / C4 / C2).
 * Order alternates palette per the clip audit: warm coast -> cold concrete -> warm road -> blue night.
 * Copy blocks sit in the bottom scrim; C2's center tower is covered by the stronger bottom scrim.
 */
export const Scene07Drone: React.FC = () => (
  <CmShot
    src={MEDIA.clipDrone}
    startFrom={TIMELINE.scene07Drone.startFrom}
    badge="TRAVEL / TOURISM PR"
    technique="FPV DRONE"
    lines={['景色ごと、', '心を連れていく。']}
    sub="観光PR ・ ドローン空撮 ・ 自治体プロモーション"
    accent="#F2B35B"
    tint="14,12,10"
  />
);

export const Scene08Dolly: React.FC = () => (
  <CmShot
    src={MEDIA.clipDolly}
    startFrom={TIMELINE.scene08Dolly.startFrom}
    badge="ARCHITECTURE / BRAND VP"
    technique="DOLLY ZOOM"
    lines={['空間の静けさを、', '設計する。']}
    sub="建築 ・ インテリア ・ ブランドムービー"
    accent="#C9CED6"
    serif
    tint="12,13,15"
  />
);

export const Scene09Coupe: React.FC = () => (
  <CmShot
    src={MEDIA.clipCoupe}
    startFrom={TIMELINE.scene09Coupe.startFrom}
    badge="AUTOMOTIVE CM"
    technique="LOW-ANGLE TRACKING"
    lines={['光を抜けて、', '走り出す。']}
    sub="自動車 ・ モビリティ ・ ブランドCM"
    accent="#E8432D"
    tint="12,10,10"
  />
);

export const Scene10Crane: React.FC = () => (
  <CmShot
    src={MEDIA.clipCrane}
    startFrom={TIMELINE.scene10Crane.startFrom}
    badge="CORPORATE / REAL ESTATE VP"
    technique="CRANE JIB RISE"
    lines={['街の明日を、', '見上げる映像に。']}
    sub="企業VP ・ 不動産 ・ 都市開発プロモーション"
    accent="#7DB7FF"
    tint="8,11,18"
  />
);
