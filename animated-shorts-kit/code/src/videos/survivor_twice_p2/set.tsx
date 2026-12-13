import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car, ThingsView} from '../../engine/kits/downtown/street';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'survivor_twice/p2.mp3', bed: null};
export const useSetData = () => useMats();

const box = new THREE.BoxGeometry(1, 1, 1);
const ball = new THREE.SphereGeometry(0.5, 18, 14);
const cone = new THREE.ConeGeometry(0.5, 1, 9);
const cyl = new THREE.CylinderGeometry(0.5, 0.5, 1, 12);
const ring = new THREE.TorusGeometry(1, 0.045, 8, 40);

const Desk: React.FC<{p: [number, number, number]; tip?: boolean}> = ({p, tip}) => {
  const mats = useMemo(() => ({
    wood: lookToon({color: '#7a4b26'}, 0.8),
    dark: lookToon({color: '#4d2c15'}, 0.85),
    paper: lookToon({color: '#fdf6e3'}, 0.9),
  }), []);
  return (
    <group position={p} rotation={tip ? [0.1, 0.18, 0.17] : undefined}>
      <mesh geometry={box} material={mats.wood} position={[0, 0.74, 0]} scale={[1.6, 0.09, 0.75]} castShadow />
      <mesh geometry={box} material={mats.dark} position={[-0.68, 0.36, 0.26]} scale={[0.09, 0.72, 0.09]} />
      <mesh geometry={box} material={mats.dark} position={[0.68, 0.36, 0.26]} scale={[0.09, 0.72, 0.09]} />
      <mesh geometry={box} material={mats.dark} position={[-0.68, 0.36, -0.26]} scale={[0.09, 0.72, 0.09]} />
      <mesh geometry={box} material={mats.dark} position={[0.68, 0.36, -0.26]} scale={[0.09, 0.72, 0.09]} />
      <mesh geometry={box} material={mats.paper} position={[-0.25, 0.8, 0.05]} rotation={[0, 0.35, 0]} scale={[0.42, 0.015, 0.3]} />
      <mesh geometry={box} material={mats.paper} position={[0.3, 0.8, -0.08]} rotation={[0, -0.2, 0]} scale={[0.36, 0.015, 0.26]} />
      {tip && [[-0.9, 0.62], [-0.3, 0.85], [0.5, 0.55], [1.0, 0.9]].map((q, i) => (
        <mesh key={i} geometry={box} material={mats.paper} position={[q[0], -0.68, q[1] - 0.2]} rotation={[0, i * 0.9, 0]} scale={[0.36, 0.015, 0.26]} />
      ))}
    </group>
  );
};

const Harbour: React.FC = () => {
  const mats = useMemo(() => ({
    quay: lookToon({color: '#9b8f7d'}, 0.92),
    water: lookToon({color: '#3f6f8f'}, 0.75),
    hull: lookToon({color: '#7a3327'}, 0.85),
    deck: lookToon({color: '#c8b490'}, 0.88),
    crane: lookToon({color: '#4c5a66'}, 0.85),
    far: lookToon({color: '#8fa3b0'}, 0.95),
  }), []);
  return (
    <group>
      <mesh geometry={box} material={mats.quay} position={[28.3, 0.01, 6.0]} scale={[11, 0.04, 3.6]} />
      <mesh geometry={box} material={mats.water} position={[28.3, 0.02, 2.4]} scale={[12, 0.05, 3.4]} />
      {/* ship hull + deck + funnel behind the water line */}
      <group position={[30.9, 0, 2.6]}>
        <mesh geometry={box} material={mats.hull} position={[0, 0.62, 0]} scale={[4.6, 1.1, 1.3]} castShadow />
        <mesh geometry={box} material={mats.deck} position={[0, 1.25, 0]} scale={[4.2, 0.22, 1.15]} />
        <mesh geometry={cyl} material={mats.hull} position={[-1.5, 1.85, 0]} scale={[0.42, 1.1, 0.42]} />
        <mesh geometry={cyl} material={mats.crane} position={[1.2, 2.0, 0]} scale={[0.09, 2.2, 0.09]} />
      </group>
      {/* harbour crane left */}
      <group position={[25.7, 0, 2.9]}>
        <mesh geometry={box} material={mats.crane} position={[0, 1.7, 0]} scale={[0.3, 3.4, 0.3]} castShadow />
        <mesh geometry={box} material={mats.crane} position={[1.1, 3.35, 0]} rotation={[0, 0, 0.22]} scale={[2.6, 0.2, 0.2]} />
        <mesh geometry={box} material={mats.crane} position={[2.15, 2.55, 0]} scale={[0.05, 1.5, 0.05]} />
        <mesh geometry={box} material={mats.hull} position={[2.15, 1.7, 0]} scale={[0.4, 0.3, 0.4]} />
      </group>
      {/* far shore silhouettes */}
      {[24.8, 27.2, 29.6, 32.0].map((x, i) => (
        <mesh key={i} geometry={box} material={mats.far} position={[x, 0.9 + (i % 2) * 0.3, 0.9]} scale={[1.7, 1.8 + (i % 2) * 0.6, 0.8]} />
      ))}
    </group>
  );
};

const OfficeRoom: React.FC = () => {
  const mats = useMemo(() => ({
    wall: lookToon({color: '#e3d3ae'}, 0.92),
    trim: lookToon({color: '#7a5a36'}, 0.88),
    floor: lookToon({color: '#9a6b40'}, 0.85),
    dark: lookToon({color: '#3d2c1c'}, 0.85),
    chart: lookToon({color: '#f4ecd8'}, 0.9),
    blue: lookToon({color: '#4a6f9e'}, 0.9),
    red: lookToon({color: '#b8452e'}, 0.9),
    white: lookToon({color: '#fdf6e3'}, 0.9),
    lamp: lookToon({color: '#ffd98a'}, 0.7),
  }), []);
  return (
    <group>
      <mesh geometry={box} material={mats.floor} position={[28.3, 0.01, 5.9]} scale={[8.6, 0.04, 3.8]} />
      {/* back wall with a real window hole (x 29.55..31.05, y 1.25..2.55) */}
      <mesh geometry={box} material={mats.wall} position={[27.72, 1.55, 4.75]} scale={[3.65, 3.1, 0.18]} castShadow />
      <mesh geometry={box} material={mats.wall} position={[31.37, 1.55, 4.75]} scale={[0.65, 3.1, 0.18]} />
      <mesh geometry={box} material={mats.wall} position={[30.3, 0.62, 4.75]} scale={[1.5, 1.25, 0.18]} />
      <mesh geometry={box} material={mats.wall} position={[30.3, 2.82, 4.75]} scale={[1.5, 0.55, 0.18]} />
      {/* window frame + mullions */}
      <mesh geometry={box} material={mats.dark} position={[30.3, 2.58, 4.75]} scale={[1.62, 0.09, 0.22]} />
      <mesh geometry={box} material={mats.dark} position={[30.3, 1.22, 4.75]} scale={[1.62, 0.09, 0.22]} />
      <mesh geometry={box} material={mats.dark} position={[29.52, 1.9, 4.75]} scale={[0.09, 1.4, 0.22]} />
      <mesh geometry={box} material={mats.dark} position={[31.08, 1.9, 4.75]} scale={[0.09, 1.4, 0.22]} />
      <mesh geometry={box} material={mats.dark} position={[30.3, 1.9, 4.75]} scale={[0.06, 1.3, 0.1]} />
      <mesh geometry={box} material={mats.dark} position={[30.3, 1.9, 4.75]} scale={[1.5, 0.06, 0.1]} />
      {/* skirting + left side wall */}
      <mesh geometry={box} material={mats.trim} position={[28.8, 0.14, 4.82]} scale={[5.8, 0.28, 0.06]} />
      <mesh geometry={box} material={mats.wall} position={[25.85, 1.55, 6.0]} scale={[0.18, 3.1, 2.6]} />
      {/* chart board with bars */}
      <mesh geometry={box} material={mats.chart} position={[26.85, 1.95, 4.83]} scale={[1.5, 1.0, 0.06]} />
      {[0.3, 0.55, 0.8].map((h, i) => (
        <mesh key={i} geometry={box} material={i === 2 ? mats.red : mats.blue} position={[26.45 + i * 0.38, 1.62 + h / 2, 4.88]} scale={[0.2, h, 0.03]} />
      ))}
      {/* wall clock at 8:15 */}
      <group position={[28.45, 2.45, 4.82]}>
        <mesh geometry={cyl} material={mats.white} rotation={[Math.PI / 2, 0, 0]} scale={[0.62, 0.05, 0.62]} />
        <mesh geometry={box} material={mats.dark} position={[0.07, -0.07, 0.05]} rotation={[0, 0, -2.2]} scale={[0.035, 0.24, 0.02]} />
        <mesh geometry={box} material={mats.dark} position={[0, 0.11, 0.05]} rotation={[0, 0, 0.5]} scale={[0.03, 0.3, 0.02]} />
      </group>
      {/* hanging lamp */}
      <mesh geometry={cyl} material={mats.dark} position={[28.3, 2.85, 5.7]} scale={[0.05, 0.55, 0.05]} />
      <mesh geometry={cone} material={mats.dark} position={[28.3, 2.52, 5.7]} rotation={[Math.PI, 0, 0]} scale={[0.62, 0.4, 0.62]} />
      <mesh geometry={ball} material={mats.lamp} position={[28.3, 2.38, 5.7]} scale={[0.22, 0.22, 0.22]} />
    </group>
  );
};

const ExplosionFX: React.FC<{age: number}> = ({age}) => {
  const mats = useMemo(() => ({
    fire: lookToon({color: '#ff7a2a'}, 0.7),
    core: lookToon({color: '#ffc93c'}, 0.7),
    smoke: lookToon({color: '#7d838e'}, 0.95),
    debris: lookToon({color: '#6b5638'}, 0.9),
    paper: lookToon({color: '#fdf6e3'}, 0.9),
    ring: lookToon({color: '#ffffff'}, 0.6),
  }), []);
  if (age < 0 || age > 1.7) return null;
  const grow = Math.min(1, age * 5);
  const fade = age > 0.9 ? Math.max(0.25, 1 - (age - 0.9) * 0.9) : 1;
  const seeds: [number, number, number][] = [[-1.6, 0.9, 0.6], [1.4, 1.3, -0.4], [-0.8, 1.8, 1.1], [1.9, 0.6, 0.9], [-2.2, 0.4, -0.7], [0.6, 2.1, 0.3], [2.4, 1.1, -1.0], [-1.1, 1.5, -1.2]];
  return (
    <group>
      {/* fireball seen through the window */}
      <mesh geometry={ball} material={mats.fire} position={[30.3, 1.9, 4.3]} scale={[2.3 * grow * fade, 1.9 * grow * fade, 1.4 * grow]} />
      <mesh geometry={ball} material={mats.core} position={[30.15, 1.8, 4.45]} scale={[1.3 * grow, 1.1 * grow, 0.9 * grow]} />
      {/* smoke puffing up outside */}
      {age > 0.35 && [0, 1, 2].map((i) => (
        <mesh key={i} geometry={ball} material={mats.smoke} position={[29.8 + i * 0.45, 2.3 + age * 0.7 + i * 0.22, 4.1]} scale={[0.9 + age * 0.7, 0.75 + age * 0.55, 0.9]} />
      ))}
      {/* dust burst filling the room behind the hero */}
      {age > 0.12 && [0, 1, 2].map((i) => (
        <mesh key={'d' + i} geometry={ball} material={mats.smoke} position={[27.7 + i * 0.75, 1.75 + age * 0.55 + (i % 2) * 0.3, 5.25]} scale={[1.1 + age * 1.1, 0.85 + age * 0.8, 0.8]} />
      ))}
      {/* debris bursting into the room */}
      {seeds.map((v, i) => {
        const y = Math.max(0.07, 1.75 + v[1] * age - 3.4 * age * age);
        return <mesh key={i} geometry={box} material={mats.debris} position={[28.4 + v[0] * age, y, 5.3 + v[2] * age]} rotation={[age * (i + 2), age * i, age * (i * 0.7)]} scale={[0.13, 0.1, 0.13]} />;
      })}
      {/* papers blown off the desk */}
      {[0, 1, 2, 3, 4].map((i) => {
        const y = Math.max(0.05, 0.82 + age * 1.25 - 1.5 * age * age);
        return <mesh key={i} geometry={box} material={mats.paper} position={[27.9 + i * 0.22 + Math.sin(age * 5 + i) * 0.3, y, 6.9 + Math.cos(age * 4 + i * 2) * 0.25]} rotation={[age * 3 + i, age * 2, age * 4 + i]} scale={[0.34, 0.015, 0.25]} />;
      })}
      {/* shockwave ring along the floor */}
      {age < 0.85 && (
        <mesh geometry={ring} material={mats.ring} position={[28.4, 0.07, 6.1]} rotation={[Math.PI / 2, 0, 0]} scale={[0.5 + age * 5.5, 0.5 + age * 5.5, 1]} />
      )}
    </group>
  );
};

const TallCloud: React.FC = () => {
  const mats = useMemo(() => ({
    cap: lookToon({color: '#c9ccd4'}, 0.95),
    shade: lookToon({color: '#8d93a1'}, 0.95),
    stem: lookToon({color: '#a8adb8'}, 0.95),
  }), []);
  return (
    <group position={[31.3, 0, 1.4]}>
      <mesh geometry={ball} material={mats.stem} position={[0, 1.35, 0]} scale={[1.3, 2.9, 1.3]} castShadow />
      <mesh geometry={ball} material={mats.cap} position={[-1.3, 3.2, 0]} scale={[2.6, 1.7, 2.2]} castShadow />
      <mesh geometry={ball} material={mats.cap} position={[0.6, 3.65, 0.2]} scale={[3.1, 1.9, 2.5]} castShadow />
      <mesh geometry={ball} material={mats.shade} position={[1.7, 3.0, -0.2]} scale={[2.1, 1.4, 1.9]} />
      <mesh geometry={ball} material={mats.shade} position={[-0.4, 2.7, 0.6]} scale={[2.2, 1.2, 1.8]} />
    </group>
  );
};

const WindowCloud: React.FC = () => {
  const mats = useMemo(() => ({
    cap: lookToon({color: '#c9ccd4'}, 0.95),
    shade: lookToon({color: '#8d93a1'}, 0.95),
  }), []);
  return (
    <group position={[30.3, 0, 3.3]}>
      <mesh geometry={ball} material={mats.cap} position={[0, 2.0, 0]} scale={[1.9, 1.25, 1.3]} />
      <mesh geometry={ball} material={mats.shade} position={[-0.7, 1.65, 0.2]} scale={[1.3, 0.85, 1.0]} />
      <mesh geometry={ball} material={mats.shade} position={[0.75, 1.7, -0.1]} scale={[1.2, 0.8, 1.0]} />
    </group>
  );
};

const Ruins: React.FC = () => {
  const mats = useMemo(() => ({
    ash: lookToon({color: '#8a7f72'}, 0.95),
    ruin: lookToon({color: '#6b6259'}, 0.95),
    ruin2: lookToon({color: '#59504a'}, 0.95),
    rubble: lookToon({color: '#7d7468'}, 0.95),
    smoke: lookToon({color: '#9aa0a8'}, 0.95),
    pole: lookToon({color: '#4a423a'}, 0.9),
  }), []);
  const buildings: [number, number, number, number, number][] = [
    [25.6, 2.6, 1.7, 2.3, 0.06], [27.3, 2.2, 1.3, 1.5, -0.09], [29.0, 2.8, 1.9, 2.7, 0.04],
    [30.9, 2.3, 1.4, 1.8, -0.05], [32.6, 2.7, 1.8, 2.5, 0.08], [24.4, 3.4, 1.5, 3.0, -0.03],
  ];
  const rubbleAt: [number, number, number][] = [[26.1, 5.35, 0.55], [27.6, 5.15, 0.4], [29.2, 5.2, 0.5], [30.8, 5.4, 0.62], [31.9, 5.9, 0.45], [25.4, 6.1, 0.38]];
  return (
    <group>
      <mesh geometry={box} material={mats.ash} position={[28.3, 0.005, 6.3]} scale={[12, 0.03, 9]} />
      {buildings.map((b, i) => (
        <group key={i} position={[b[0], b[3] / 2, b[1]]} rotation={[0, 0, b[4]]}>
          <mesh geometry={box} material={i % 2 ? mats.ruin2 : mats.ruin} scale={[b[2], b[3], 1.1]} castShadow />
          <mesh geometry={box} material={mats.ruin} position={[b[2] * 0.22, b[3] / 2 + 0.16, 0]} rotation={[0, 0, 0.45]} scale={[b[2] * 0.45, 0.42, 1.0]} />
        </group>
      ))}
      {rubbleAt.map((r, i) => (
        <mesh key={i} geometry={cone} material={mats.rubble} position={[r[0], 0.14, r[1]]} scale={[r[2] * 2, 0.3, r[2] * 2]} castShadow />
      ))}
      {/* bent telegraph pole */}
      <group position={[26.0, 0, 5.5]} rotation={[0, 0, 0.42]}>
        <mesh geometry={cyl} material={mats.pole} position={[0, 1.15, 0]} scale={[0.11, 2.3, 0.11]} />
        <mesh geometry={box} material={mats.pole} position={[0, 2.1, 0]} scale={[1.1, 0.08, 0.08]} />
      </group>
      {/* smoke columns */}
      {[26.4, 29.6, 31.8].map((x, i) => (
        <group key={i} position={[x, 0, 3.4]}>
          {[0, 1, 2].map((k) => (
            <mesh key={k} geometry={ball} material={mats.smoke} position={[Math.sin(k * 2 + i) * 0.2, 1.1 + k * 0.75, 0]} scale={[0.75 + k * 0.3, 0.62 + k * 0.22, 0.75]} />
          ))}
        </group>
      ))}
    </group>
  );
};

type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, f, st, cam, tod}) => (
  st.env === 'harbour' ? (<>
    <Harbour />
  </>) : st.env === 'room' ? (<>
    <OfficeRoom />
    {st.cloud === 'window' && <WindowCloud />}
    {st.desk && <Desk p={st.desk} tip={st.deskTip} />}
    <ExplosionFX age={st.boomAge} />
  </>) : st.env === 'ruins' ? (<>
    <Ruins />
    {st.cloud === 'tall' && <TallCloud />}
  </>) : (<>
    <Set m={d} f={f} />
    <Town tod={tod} />
    <StreetClock hours={st.clock} />
    {st.cars.map((c, i) => <Car key={i} c={c} />)}
    <ThingsView t={st.things} f={f} cam={cam} />
    {st.desk && <Desk p={st.desk} />}
  </>)
);
export const SetAfter: React.FC<P> = () => null;
