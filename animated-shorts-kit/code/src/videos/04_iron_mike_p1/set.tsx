// Set for 04_iron_mike_p1: 1930s downtown street + Poison Bottle, Sardine Plate, Snow Pile & Speeding Taxi.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car, ThingsView} from '../../engine/kits/downtown/street';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: '04_iron_mike_p1/voice.mp3', bed: null};
export const useSetData = () => useMats();

const box = new THREE.BoxGeometry(1, 1, 1);
const cyl = new THREE.CylinderGeometry(1, 1, 1, 16);
const sph = new THREE.SphereGeometry(1, 16, 12);

/** Green poison bottle + cup on a small table */
const PoisonProp: React.FC<{p: [number, number, number]}> = ({p}) => {
  const mats = useMemo(() => ({
    wood: lookToon({color: '#7a4b2a'}, 0.7),
    glass: lookToon({color: '#3f8a52'}, 1.0),
    cork: lookToon({color: '#c9a068'}, 0.7),
    skull: lookToon({color: '#f4ead6'}, 0.9),
  }), []);
  return (
    <group position={p}>
      <mesh geometry={cyl} material={mats.wood} position={[0, 0.72, 0]} scale={[0.38, 0.06, 0.38]} castShadow />
      <mesh geometry={cyl} material={mats.wood} position={[0, 0.36, 0]} scale={[0.06, 0.72, 0.06]} />
      <mesh geometry={cyl} material={mats.glass} position={[-0.08, 0.9, 0]} scale={[0.07, 0.28, 0.07]} castShadow />
      <mesh geometry={cyl} material={mats.cork} position={[-0.08, 1.06, 0]} scale={[0.035, 0.06, 0.035]} />
      <mesh geometry={box} material={mats.skull} position={[-0.08, 0.9, 0.065]} scale={[0.07, 0.08, 0.02]} />
      <mesh geometry={cyl} material={mats.glass} position={[0.12, 0.82, 0]} scale={[0.055, 0.14, 0.055]} />
    </group>
  );
};

/** Plate of spoiled sardines */
const SardineProp: React.FC<{p: [number, number, number]}> = ({p}) => {
  const mats = useMemo(() => ({
    wood: lookToon({color: '#7a4b2a'}, 0.7),
    plate: lookToon({color: '#dfe3e8'}, 0.9),
    fish: lookToon({color: '#6b8e6b'}, 0.8),
  }), []);
  return (
    <group position={p}>
      <mesh geometry={cyl} material={mats.wood} position={[0, 0.72, 0]} scale={[0.38, 0.06, 0.38]} castShadow />
      <mesh geometry={cyl} material={mats.wood} position={[0, 0.36, 0]} scale={[0.06, 0.72, 0.06]} />
      <mesh geometry={cyl} material={mats.plate} position={[0, 0.77, 0]} scale={[0.24, 0.03, 0.24]} />
      {[-0.07, 0, 0.07].map((x, i) => (
        <mesh key={i} geometry={box} material={mats.fish} position={[x, 0.81, 0]} rotation={[0, 0.2 * (i - 1), 0]} scale={[0.04, 0.035, 0.22]} />
      ))}
    </group>
  );
};

/** Winter snowbank on the sidewalk */
const SnowPile: React.FC<{p: [number, number, number]}> = ({p}) => {
  const mats = useMemo(() => ({
    snow: lookToon({color: '#eef6fc'}, 0.8),
    ice: lookToon({color: '#b8dcf2'}, 0.9),
  }), []);
  return (
    <group position={p}>
      <mesh geometry={sph} material={mats.snow} position={[0, 0.12, 0]} scale={[0.85, 0.25, 0.55]} receiveShadow />
      <mesh geometry={sph} material={mats.ice} position={[-0.45, 0.1, 0.15]} scale={[0.45, 0.18, 0.35]} />
      <mesh geometry={sph} material={mats.snow} position={[0.45, 0.1, -0.1]} scale={[0.5, 0.2, 0.35]} />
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
  {st.poison && <PoisonProp p={st.poison} />}
  {st.sardines && <SardineProp p={st.sardines} />}
  {st.snow && <SnowPile p={st.snow} />}
</>);

export const SetAfter: React.FC<P> = () => null;
