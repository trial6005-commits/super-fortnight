import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car, ThingsView} from '../../engine/kits/downtown/street';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: '11_loop_street/p3.mp3', bed: null};
export const useSetData = () => useMats();

const box = new THREE.BoxGeometry(1, 1, 1);
const plane = new THREE.PlaneGeometry(1, 1);

/** Glowing smartphone screen stuck at 02:00 AM for the chilling final twist */
const Phone2AM: React.FC<{p: [number, number, number]}> = ({p}) => {
  const mats = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 440;
    const g = c.getContext('2d')!;
    g.fillStyle = '#0c1222'; g.fillRect(0, 0, 256, 440);
    g.strokeStyle = '#ff3b30'; g.lineWidth = 8; g.strokeRect(10, 10, 236, 420);
    g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.font = '900 78px Impact, sans-serif';
    g.fillText('02:00', 128, 190);
    g.fillStyle = '#ff4b40'; g.font = '900 32px Impact, sans-serif';
    g.fillText('AM', 128, 240);
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    return {
      body: lookToon({color: '#1b1d24'}, 0.9),
      screen: new THREE.MeshBasicMaterial({map: tex}),
    };
  }, []);
  return (
    <group position={p} rotation={[0, -0.15, 0]}>
      <mesh geometry={box} material={mats.body} scale={[0.38, 0.66, 0.04]} castShadow />
      <mesh geometry={plane} material={mats.screen} position={[0, 0, 0.024]} scale={[0.34, 0.6, 1]} />
    </group>
  );
};

type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, f, st, cam, tod}) => (<>
  <Set m={d} f={f} />
  <Town tod={tod} />
  <StreetClock hours={st.clock} />
  {st.cars.map((c, i) => <Car key={i} c={c} />)}
  <ThingsView t={st.things} f={f} cam={cam} />
  {st.phone && <Phone2AM p={st.phone} />}
</>);
export const SetAfter: React.FC<P> = () => null;
