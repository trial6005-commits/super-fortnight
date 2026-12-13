import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car, ThingsView} from '../../engine/kits/downtown/street';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: '11_loop_street/p1.mp3', bed: null};
export const useSetData = () => useMats();

const sph = new THREE.SphereGeometry(1, 14, 10);

/** Low drifting midnight fog wisps along the sidewalk */
const FogWisps: React.FC<{f: number}> = ({f}) => {
  const mat = useMemo(() => new THREE.MeshBasicMaterial({color: '#9db4d8', transparent: true, opacity: 0.16, depthWrite: false}), []);
  const drift = Math.sin(f / 45) * 0.6;
  const pts: [number, number, number][] = [[6.5, 0.25, 6.8], [9.5, 0.2, 7.2], [12.0, 0.28, 6.5], [14.5, 0.22, 7.0], [8.0, 0.18, 5.5]];
  return (
    <group>
      {pts.map(([x, y, z], i) => (
        <mesh key={i} geometry={sph} material={mat} position={[x + drift * (i % 2 ? 1 : -1), y, z]} scale={[1.6, 0.22, 0.9]} />
      ))}
    </group>
  );
};

type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, f, st, cam, tod}) => (<>
  <Set m={d} f={f} />
  <Town tod={tod} />
  <StreetClock hours={st.clock} />
  <FogWisps f={f} />
  {st.cars.map((c, i) => <Car key={i} c={c} />)}
  <ThingsView t={st.things} f={f} cam={cam} />
</>);
export const SetAfter: React.FC<P> = () => null;
