import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car, ThingsView} from '../../engine/kits/downtown/street';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'survivor_twice/p3.mp3', bed: null};
export const useSetData = () => useMats();

const box = new THREE.BoxGeometry(1, 1, 1);
const ball = new THREE.SphereGeometry(0.5, 14, 10);
const cyl = new THREE.CylinderGeometry(0.5, 0.5, 1, 12);

const WallPanel: React.FC<{p: [number, number, number]}> = ({p}) => {
  const mats = useMemo(() => ({
    plaster: lookToon({color: '#d9c9a8'}, 0.92),
    trim: lookToon({color: '#8a6a44'}, 0.88),
    crack: lookToon({color: '#6b5638'}, 0.9),
  }), []);
  return (
    <group position={p}>
      <mesh geometry={box} material={mats.plaster} position={[0, 1.25, 0]} scale={[2.3, 2.5, 0.16]} castShadow />
      <mesh geometry={box} material={mats.trim} position={[0, 2.52, 0]} scale={[2.45, 0.12, 0.2]} />
      <mesh geometry={box} material={mats.trim} position={[0, 0.06, 0]} scale={[2.45, 0.12, 0.2]} />
      <mesh geometry={box} material={mats.crack} position={[-0.55, 1.55, 0.09]} rotation={[0, 0, 0.5]} scale={[0.05, 0.85, 0.02]} />
      <mesh geometry={box} material={mats.crack} position={[-0.32, 1.18, 0.09]} rotation={[0, 0, -0.7]} scale={[0.05, 0.55, 0.02]} />
    </group>
  );
};

const Flowers: React.FC<{p: [number, number, number]}> = ({p}) => {
  const mats = useMemo(() => ({
    leaf: lookToon({color: '#4a7a3f'}, 0.9),
    vase: lookToon({color: '#7a4b26'}, 0.85),
    a: lookToon({color: '#e8b4c8'}, 0.9),
    b: lookToon({color: '#f2d492'}, 0.9),
    c: lookToon({color: '#fdf6e3'}, 0.9),
  }), []);
  const heads = [mats.a, mats.b, mats.c];
  const stemGeo = new THREE.CylinderGeometry(0.02, 0.02, 0.42, 6);
  return (
    <group position={p}>
      <mesh geometry={ball} material={mats.vase} position={[0, 0.16, 0]} scale={[0.34, 0.36, 0.34]} castShadow />
      {[-0.09, 0, 0.09].map((x, i) => (
        <group key={i} position={[x, 0, 0]} rotation={[0, 0, x * 1.6]}>
          <mesh geometry={stemGeo} material={mats.leaf} position={[0, 0.48, 0]} />
          <mesh geometry={ball} material={heads[i]} position={[0, 0.74, 0]} scale={[0.17, 0.17, 0.17]} />
        </group>
      ))}
    </group>
  );
};

const HospitalRoom: React.FC = () => {
  const mats = useMemo(() => ({
    wall: lookToon({color: '#eef2ee'}, 0.92),
    teal: lookToon({color: '#5f9e9a'}, 0.9),
    floor: lookToon({color: '#cfd8d2'}, 0.88),
    metal: lookToon({color: '#8d99a3'}, 0.7),
    mattress: lookToon({color: '#fdfcf5'}, 0.9),
    blanket: lookToon({color: '#5f9e9a'}, 0.92),
    pillow: lookToon({color: '#ffffff'}, 0.9),
    red: lookToon({color: '#c93a2e'}, 0.85),
    glass: lookToon({color: '#bfe0ea'}, 0.6),
    dark: lookToon({color: '#3d4a4a'}, 0.85),
    bag: lookToon({color: '#dcefe8'}, 0.7),
  }), []);
  return (
    <group>
      <mesh geometry={box} material={mats.floor} position={[28.4, 0.01, 6.0]} scale={[8.6, 0.04, 3.8]} />
      <mesh geometry={box} material={mats.wall} position={[28.4, 1.55, 4.75]} scale={[8.4, 3.1, 0.18]} />
      <mesh geometry={box} material={mats.teal} position={[28.4, 0.75, 4.83]} scale={[8.4, 1.5, 0.04]} />
      {/* bright window with pale daylight */}
      <mesh geometry={box} material={mats.glass} position={[30.4, 2.05, 4.84]} scale={[1.7, 1.25, 0.04]} />
      <mesh geometry={box} material={mats.dark} position={[30.4, 2.7, 4.86]} scale={[1.85, 0.09, 0.06]} />
      <mesh geometry={box} material={mats.dark} position={[30.4, 1.4, 4.86]} scale={[1.85, 0.09, 0.06]} />
      <mesh geometry={box} material={mats.dark} position={[30.4, 2.05, 4.86]} scale={[0.07, 1.3, 0.06]} />
      {/* red cross sign */}
      <group position={[26.7, 2.35, 4.86]}>
        <mesh geometry={box} material={mats.red} scale={[0.55, 0.18, 0.04]} />
        <mesh geometry={box} material={mats.red} scale={[0.18, 0.55, 0.04]} />
      </group>
      {/* bed */}
      <group position={[28.65, 0, 5.55]}>
        <mesh geometry={box} material={mats.metal} position={[0, 0.42, 0]} scale={[2.2, 0.18, 1.0]} castShadow />
        <mesh geometry={box} material={mats.metal} position={[-1.05, 0.75, 0]} scale={[0.1, 1.1, 1.0]} />
        <mesh geometry={box} material={mats.metal} position={[1.05, 0.6, 0]} scale={[0.1, 0.8, 1.0]} />
        <mesh geometry={box} material={mats.mattress} position={[0, 0.6, 0]} scale={[2.05, 0.24, 0.94]} />
        <mesh geometry={box} material={mats.pillow} position={[-0.72, 0.79, 0]} scale={[0.5, 0.16, 0.62]} />
        <mesh geometry={box} material={mats.blanket} position={[0.4, 0.75, 0]} scale={[1.2, 0.1, 0.96]} />
        {[[-0.95, -0.38], [0.95, -0.38], [-0.95, 0.38], [0.95, 0.38]].map((q, i) => (
          <mesh key={i} geometry={cyl} material={mats.metal} position={[q[0], 0.18, q[1]]} scale={[0.08, 0.36, 0.08]} />
        ))}
      </group>
      {/* IV stand */}
      <group position={[30.15, 0, 5.35]}>
        <mesh geometry={cyl} material={mats.metal} position={[0, 0.95, 0]} scale={[0.05, 1.9, 0.05]} />
        <mesh geometry={box} material={mats.metal} position={[0.12, 1.86, 0]} scale={[0.34, 0.05, 0.05]} />
        <mesh geometry={box} material={mats.bag} position={[0.24, 1.62, 0]} scale={[0.17, 0.3, 0.07]} />
        <mesh geometry={cyl} material={mats.metal} position={[0, 0.04, 0]} scale={[0.34, 0.07, 0.34]} />
      </group>
      {/* bedside cabinet */}
      <group position={[26.3, 0, 5.5]}>
        <mesh geometry={box} material={mats.teal} position={[0, 0.4, 0]} scale={[0.7, 0.8, 0.5]} castShadow />
        <mesh geometry={box} material={mats.pillow} position={[0, 0.84, 0]} scale={[0.72, 0.06, 0.52]} />
      </group>
    </group>
  );
};

const ClipBoard: React.FC<{p: [number, number, number]}> = ({p}) => {
  const mats = useMemo(() => ({
    board: lookToon({color: '#8a6a44'}, 0.85),
    paper: lookToon({color: '#fdf6e3'}, 0.9),
    line: lookToon({color: '#8d99a3'}, 0.9),
  }), []);
  return (
    <group position={p} rotation={[-0.35, 0.15, 0]}>
      <mesh geometry={box} material={mats.board} scale={[0.3, 0.42, 0.03]} castShadow />
      <mesh geometry={box} material={mats.paper} position={[0, 0, 0.025]} scale={[0.25, 0.36, 0.01]} />
      {[0.1, 0.02, -0.06].map((y, i) => (
        <mesh key={i} geometry={box} material={mats.line} position={[0, y, 0.035]} scale={[0.18, 0.02, 0.005]} />
      ))}
    </group>
  );
};

const Park: React.FC = () => {
  const mats = useMemo(() => ({
    grass: lookToon({color: '#6fae5a'}, 0.92),
    trunk: lookToon({color: '#6b4a2c'}, 0.9),
    leaf: lookToon({color: '#4a7a3f'}, 0.92),
    leaf2: lookToon({color: '#5d9450'}, 0.92),
    wood: lookToon({color: '#8a5f36'}, 0.88),
    banner: lookToon({color: '#fdf6e3'}, 0.9),
    stripe: lookToon({color: '#4a6f9e'}, 0.9),
  }), []);
  const trees: [number, number][] = [[25.9, 4.5], [31.3, 4.4], [27.0, 3.6]];
  return (
    <group>
      <mesh geometry={box} material={mats.grass} position={[28.3, 0.01, 5.2]} scale={[11, 0.04, 5]} />
      {trees.map((t, i) => (
        <group key={i} position={[t[0], 0, t[1]]}>
          <mesh geometry={cyl} material={mats.trunk} position={[0, 0.9, 0]} scale={[0.22, 1.8, 0.22]} castShadow />
          <mesh geometry={ball} material={i % 2 ? mats.leaf2 : mats.leaf} position={[0, 2.25, 0]} scale={[1.7, 1.5, 1.7]} castShadow />
          <mesh geometry={ball} material={mats.leaf} position={[-0.55, 1.85, 0.2]} scale={[1.1, 0.95, 1.1]} />
          <mesh geometry={ball} material={mats.leaf2} position={[0.55, 1.9, -0.15]} scale={[1.05, 0.9, 1.05]} />
        </group>
      ))}
      {/* bench */}
      <group position={[29.9, 0, 5.45]} rotation={[0, -0.25, 0]}>
        <mesh geometry={box} material={mats.wood} position={[0, 0.46, 0]} scale={[1.5, 0.08, 0.42]} castShadow />
        <mesh geometry={box} material={mats.wood} position={[0, 0.82, -0.2]} scale={[1.5, 0.3, 0.07]} />
        <mesh geometry={box} material={mats.trunk} position={[-0.6, 0.22, 0]} scale={[0.09, 0.44, 0.36]} />
        <mesh geometry={box} material={mats.trunk} position={[0.6, 0.22, 0]} scale={[0.09, 0.44, 0.36]} />
      </group>
      {/* blank banner between poles */}
      <group position={[28.4, 0, 4.65]}>
        <mesh geometry={cyl} material={mats.trunk} position={[-2.1, 1.3, 0]} scale={[0.07, 2.6, 0.07]} />
        <mesh geometry={cyl} material={mats.trunk} position={[2.1, 1.3, 0]} scale={[0.07, 2.6, 0.07]} />
        <mesh geometry={box} material={mats.banner} position={[0, 2.05, 0]} scale={[4.1, 1.05, 0.06]} castShadow />
        <mesh geometry={box} material={mats.stripe} position={[0, 2.42, 0.045]} scale={[4.1, 0.2, 0.02]} />
        <mesh geometry={box} material={mats.stripe} position={[0, 1.68, 0.045]} scale={[4.1, 0.2, 0.02]} />
      </group>
    </group>
  );
};

const Cemetery: React.FC = () => {
  const mats = useMemo(() => ({
    ground: lookToon({color: '#5d6b52'}, 0.95),
    stone: lookToon({color: '#a8adb3'}, 0.92),
    stone2: lookToon({color: '#8d939b'}, 0.92),
    trunk: lookToon({color: '#4a3a2a'}, 0.92),
    mist: lookToon({color: '#c6cdd2'}, 0.95),
  }), []);
  const stones: [number, number, number, number][] = [[26.4, 4.9, 0.62, 0.95], [27.3, 4.55, 0.55, 0.8], [29.3, 4.7, 0.66, 1.05], [30.4, 4.95, 0.55, 0.85], [31.2, 5.3, 0.6, 0.9], [25.7, 5.5, 0.5, 0.75]];
  return (
    <group>
      <mesh geometry={box} material={mats.ground} position={[28.3, 0.01, 6.2]} scale={[12, 0.04, 8.5]} />
      {stones.map((s, i) => (
        <group key={i} position={[s[0], 0, s[1]]} rotation={[0, (i % 3 - 1) * 0.14, (i % 2 ? 1 : -1) * 0.05]}>
          <mesh geometry={box} material={i % 2 ? mats.stone2 : mats.stone} position={[0, s[3] / 2, 0]} scale={[s[2], s[3], 0.14]} castShadow />
          <mesh geometry={ball} material={i % 2 ? mats.stone2 : mats.stone} position={[0, s[3], 0]} scale={[s[2], s[2] * 0.62, 0.14]} />
        </group>
      ))}
      {/* bare tree */}
      <group position={[25.9, 0, 4.5]} rotation={[0, 0, 0.07]}>
        <mesh geometry={cyl} material={mats.trunk} position={[0, 1.2, 0]} scale={[0.16, 2.4, 0.16]} castShadow />
        <mesh geometry={cyl} material={mats.trunk} position={[-0.45, 2.35, 0]} rotation={[0, 0, 0.85]} scale={[0.07, 1.1, 0.07]} />
        <mesh geometry={cyl} material={mats.trunk} position={[0.42, 2.5, 0]} rotation={[0, 0, -0.75]} scale={[0.06, 1.0, 0.06]} />
        <mesh geometry={cyl} material={mats.trunk} position={[0.05, 2.75, 0.1]} rotation={[0.3, 0, 0.15]} scale={[0.05, 0.85, 0.05]} />
      </group>
      {/* low mist puffs */}
      {[[26.6, 5.6], [29.8, 5.4], [30.9, 6.0]].map((q, i) => (
        <mesh key={i} geometry={ball} material={mats.mist} position={[q[0], 0.16, q[1]]} scale={[1.5, 0.32, 0.9]} />
      ))}
    </group>
  );
};

type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, f, st, cam, tod}) => (
  st.env === 'hospital' ? (<>
    <HospitalRoom />
    {st.clip && <ClipBoard p={st.clip} />}
  </>) : st.env === 'park' ? (<>
    <Park />
  </>) : st.env === 'cemetery' ? (<>
    <Cemetery />
    {st.flowers && <Flowers p={st.flowers} />}
  </>) : st.env === 'wall' ? (<>
    {st.wall && <WallPanel p={st.wall} />}
  </>) : (<>
    <Set m={d} f={f} />
    <Town tod={tod} />
    <StreetClock hours={st.clock} />
    {st.cars.map((c, i) => <Car key={i} c={c} />)}
    <ThingsView t={st.things} f={f} cam={cam} />
    {st.wall && <WallPanel p={st.wall} />}
    {st.flowers && <Flowers p={st.flowers} />}
  </>)
);
export const SetAfter: React.FC<P> = () => null;
