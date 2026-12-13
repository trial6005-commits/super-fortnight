// Set for 05_iron_mike_p2: 1930s downtown street + Cash Briefcase + Gas Tank prop.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car, ThingsView} from '../../engine/kits/downtown/street';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: '05_iron_mike_p2/voice.mp3', bed: null};
export const useSetData = () => useMats();

const box = new THREE.BoxGeometry(1, 1, 1);
const cyl = new THREE.CylinderGeometry(1, 1, 1, 16);

const CashCase: React.FC<{p: [number, number, number]}> = ({p}) => {
  const mats = useMemo(() => ({
    leather: lookToon({color: '#5a301c'}, 0.8),
    brass: lookToon({color: '#e5b842'}, 1.2),
    bill: lookToon({color: '#5ca36c'}, 0.9),
  }), []);
  return (
    <group position={p}>
      <mesh geometry={box} material={mats.leather} position={[0, 0.16, 0]} scale={[0.5, 0.24, 0.32]} castShadow />
      <mesh geometry={box} material={mats.brass} position={[0, 0.29, 0]} scale={[0.14, 0.04, 0.04]} />
      <mesh geometry={box} material={mats.leather} position={[0, 0.4, -0.16]} rotation={[-0.35, 0, 0]} scale={[0.5, 0.24, 0.04]} castShadow />
      {[-0.12, 0, 0.12].map((x, i) => (
        <mesh key={i} geometry={box} material={mats.bill} position={[x, 0.31, 0.02]} scale={[0.11, 0.09, 0.2]} />
      ))}
    </group>
  );
};

const GasTank: React.FC<{p: [number, number, number]}> = ({p}) => {
  const mats = useMemo(() => ({
    tank: lookToon({color: '#3f6a4a'}, 0.9),
    valve: lookToon({color: '#d8a84a'}, 1.1),
  }), []);
  return (
    <group position={p}>
      <mesh geometry={cyl} material={mats.tank} position={[0, 0.4, 0]} scale={[0.16, 0.8, 0.16]} castShadow />
      <mesh geometry={cyl} material={mats.valve} position={[0, 0.84, 0]} scale={[0.05, 0.08, 0.05]} />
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
  {st.cash && <CashCase p={st.cash} />}
  {st.gas && <GasTank p={st.gas} />}
</>);

export const SetAfter: React.FC<P> = () => null;
