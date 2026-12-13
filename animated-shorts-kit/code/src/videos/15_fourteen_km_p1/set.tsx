import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt, S} from '../../engine/core/clock';
import {useAtlasMats, Ground, Ridge, Village, Pines, Rocks, Room, OilLamp, InsulinBox, ShadowFigure} from '../../engine/kits/atlas/atlas';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: '15_fourteen_km/p1.mp3', bed: null};
export const useSetData = () => useAtlasMats();
type P = {d: ReturnType<typeof useAtlasMats>; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const INSIDE = ['night', 'insulin', 'mother', 'choice'];

export const SetBefore: React.FC<P> = ({d, f, st}) => {
  const shot = shotAt(f).name;
  const inside = INSIDE.includes(shot);
  const kid = st.people.find((p) => p.who === 'kid' && !p.bg);
  const lampOn = shot === 'dark'
    ? Math.max(0, 1 - Math.max(0, f - S('dark') - 12) / 24)
    : (['hook', 'village', 'leave', 'walk'].includes(shot) ? 1 : 0);
  const lamp: [number, number, number] | null = kid && lampOn > 0.02 ? [kid.p[0] + 0.26, 0.46, kid.p[2] + 0.06] : null;
  return (<>
    <Ground m={d} />
    <Ridge m={d} />
    {!inside && <Village m={d} lit={shot === 'hook' || shot === 'village'} />}
    {!inside && <Pines m={d} ps={[[-10, -3.2], [1.6, -3.6], [-16.5, -3.0], [70, -5], [86, -3.5], [73.5, 3.6], [83.5, 4.4]]} />}
    {!inside && <Rocks m={d} ps={[[75.6, -1.2, 0.5], [81.2, 0.8, 0.7], [76.4, -4.6, 0.9], [80.4, 3.2, 0.55]]} />}
    {inside && <Room m={d} />}
    {inside && <InsulinBox m={d} p={[32.9, 0.78, -0.4]} />}
    {inside && <OilLamp m={d} p={[32.55, 0.78, -0.35]} on={0.95} />}
    {lamp && <OilLamp m={d} p={lamp} on={lampOn} />}
    {shot === 'cliff' && <ShadowFigure m={d} p={[76.9, 0, -3.4]} />}
  </>);
};
export const SetAfter: React.FC<P> = () => null;
