// ENGINE kit: Atlas mountains / Moroccan village at night — snow, stone houses, an oil-lamp room,
// a pharmacy, a small clinic, pines, boulders and the small props the story needs.
// Style: low-poly blocks, flat toon materials (lookToon), dark ink comes from the post chain.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';

const box = new THREE.BoxGeometry(1, 1, 1);
const cyl = new THREE.CylinderGeometry(1, 1, 1, 14);
const sph = new THREE.SphereGeometry(1, 16, 12);
const cone = new THREE.ConeGeometry(1, 1, 7);
const plane = new THREE.PlaneGeometry(1, 1);

/** world anchors shared by set.tsx, stage.ts and solids.ts */
export const ATLAS = {
  village: [-8, 0] as [number, number],
  house: [-6, -5] as [number, number],     // Youssef's door (facade on +z)
  room: [34, 0] as [number, number],       // the interior, a separate set piece
  path: [78, 0] as [number, number],       // the mountain path
  pharmacy: [130, -2] as [number, number],
  clinic: [-40, 0] as [number, number],    // 20 years later
};

export const useAtlasMats = () => useMemo(() => {
  const t = (c: string, o: Record<string, unknown> = {}) => lookToon({color: c, ...o});
  return {
    snow: t('#eef3f8'), snowD: t('#dfe7f0'), path: t('#b3a898'), stone: t('#cdbb9e'), stoneD: t('#a9927a'),
    wood: t('#7c4a2b'), woodD: t('#54301c'), roof: t('#8d4a32'), roofD: t('#6d3624'),
    glass: t('#6f8aa2'), door: t('#6b3c22'), metal: t('#8d939d'), dark: t('#22202a'),
    cloth: t('#b2391f'), clothD: t('#8a2b16'), cream: t('#f2e6cc'), green: t('#3f7a5a'),
    pine: t('#2f4a3c'), pineD: t('#243a2f'), rock: t('#9a938c'),
    lampGlow: new THREE.MeshBasicMaterial({color: new THREE.Color(2.4, 1.9, 1.0)}),
    fireGlow: new THREE.MeshBasicMaterial({color: new THREE.Color(2.0, 0.9, 0.35)}),
    black: new THREE.MeshBasicMaterial({color: '#08080c'}),
    eye: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.8, 1.5)}),
    medGreen: t('#2f7a55'),
  };
}, []);
export type AtlasMats = ReturnType<typeof useAtlasMats>;

type M = {m: AtlasMats};

// ---------------- landscape ----------------
export const Ground: React.FC<M> = ({m}) => (<>
  <mesh geometry={plane} material={m.snow} rotation={[-Math.PI / 2, 0, 0]} position={[40, -0.02, 0]} scale={[260, 220, 1]} receiveShadow />
  {/* the village lane and the mountain path, a shade darker than the snow */}
  <mesh geometry={plane} material={m.path} rotation={[-Math.PI / 2, 0, 0]} position={[-8, 0, -1.2]} scale={[26, 5.4, 1]} receiveShadow />
  <mesh geometry={plane} material={m.path} rotation={[-Math.PI / 2, 0, 0]} position={[78, 0, 0]} scale={[8, 34, 1]} receiveShadow />
  <mesh geometry={plane} material={m.path} rotation={[-Math.PI / 2, 0, 0]} position={[130, 0, 0]} scale={[16, 6, 1]} receiveShadow />
  <mesh geometry={plane} material={m.path} rotation={[-Math.PI / 2, 0, 0]} position={[-40, 0, 0]} scale={[18, 6, 1]} receiveShadow />
</>);

const Peak: React.FC<{p: [number, number, number]; h: number; r: number; m: AtlasMats; snow?: boolean}> = ({p, h, r, m, snow = true}) => (<>
  <mesh geometry={cone} material={m.rock} position={p} scale={[r, h, r]} />
  {snow && <mesh geometry={cone} material={m.snow} position={[p[0], p[1] + h * 0.26, p[2]]} scale={[r * 0.52, h * 0.5, r * 0.52]} />}
</>);

/** the ridge behind everything (far, cheap, no shadows) */
export const Ridge: React.FC<M> = ({m}) => (<>
  {[[-60, 44, 26], [-18, 58, 30], [22, 50, 27], [64, 62, 31], [110, 52, 28], [152, 66, 33], [-104, 40, 24]]
    .map(([x, h, r], i) => <Peak key={i} p={[x, h / 2 - 1, -46 - (i % 3) * 10]} h={h} r={r} m={m} />)}
  <Peak p={[40, 9, -26]} h={24} r={16} m={m} />
  <Peak p={[86, 8, -24]} h={22} r={15} m={m} />
</>);

export const Pines: React.FC<M & {ps: [number, number][]}> = ({m, ps}) => (<>
  {ps.map(([x, z], i) => (<group key={i} position={[x, 0, z]}>
    <mesh geometry={cyl} material={m.woodD} position={[0, 0.35, 0]} scale={[0.12, 0.7, 0.12]} />
    <mesh geometry={cone} material={m.pine} position={[0, 1.3, 0]} scale={[0.85, 1.6, 0.85]} />
    <mesh geometry={cone} material={m.pineD} position={[0, 2.1, 0]} scale={[0.62, 1.3, 0.62]} />
    <mesh geometry={cone} material={m.snow} position={[0, 2.35, 0]} scale={[0.4, 0.75, 0.4]} />
  </group>))}
</>);

export const Rocks: React.FC<M & {ps: [number, number, number][]}> = ({m, ps}) => (<>
  {ps.map(([x, z, s], i) => <mesh key={i} geometry={sph} material={m.rock} position={[x, s * 0.32, z]} scale={[s, s * 0.62, s * 0.9]} castShadow />)}
</>);

// ---------------- buildings ----------------
/** a stone house, facade on +z, door at local (0,0,1) */
export const House: React.FC<M & {p: [number, number]; w?: number; h?: number; d?: number; ry?: number; lit?: boolean}> =
  ({m, p, w = 4.4, h = 2.6, d = 3.6, ry = 0, lit = false}) => (
  <group position={[p[0], 0, p[1]]} rotation={[0, ry, 0]}>
    <mesh geometry={box} material={m.stone} position={[0, h / 2, 0]} scale={[w, h, d]} castShadow receiveShadow />
    <mesh geometry={box} material={m.stoneD} position={[0, h + 0.09, 0]} scale={[w + 0.34, 0.18, d + 0.34]} />
    <mesh geometry={cone} material={m.roof} position={[0, h + 0.5, 0]} rotation={[0, Math.PI / 4, 0]} scale={[w * 0.78, 0.75, d * 0.78]} />
    <mesh geometry={cone} material={m.snow} position={[0, h + 0.62, 0]} rotation={[0, Math.PI / 4, 0]} scale={[w * 0.42, 0.42, d * 0.42]} />
    <mesh geometry={box} material={m.door} position={[0, 0.62, d / 2 + 0.06]} scale={[0.86, 1.24, 0.12]} />
    <mesh geometry={box} material={lit ? m.lampGlow : m.glass} position={[w / 2 - 1.1, 1.55, d / 2 + 0.06]} scale={[0.62, 0.6, 0.08]} />
    <mesh geometry={box} material={m.woodD} position={[-(w / 2 - 1.1), 1.55, d / 2 + 0.06]} scale={[0.62, 0.6, 0.08]} />
  </group>
);

/** Youssef's house + the two neighbours, all facades on +z, doors onto the lane */
export const Village: React.FC<M & {lit: boolean}> = ({m, lit}) => (<>
  <House m={m} p={[-6, -6.4]} w={4.6} h={2.7} lit={lit} />
  <House m={m} p={[-13, -6.8]} w={4.0} h={2.4} lit={false} ry={0.06} />
  <House m={m} p={[1.2, -7.2]} w={3.8} h={2.3} lit={false} ry={-0.05} />
  <House m={m} p={[-20, -7.6]} w={3.6} h={2.2} lit={false} ry={0.1} />
  {/* low stone walls along the lane */}
  {[-16, -11, -3, 2].map((x, i) => <mesh key={i} geometry={box} material={m.stoneD} position={[x, 0.3, -2.4]} scale={[1.8, 0.6, 0.42]} castShadow />)}
</>);

/** the room: floor, back + two side walls, stove, table, chair, shelf (camera stays on +z, room is open there) */
export const Room: React.FC<M> = ({m}) => (<group position={[ATLAS.room[0], 0, ATLAS.room[1]]}>
  <mesh geometry={box} material={m.woodD} position={[0, -0.05, 0]} scale={[7.2, 0.12, 5.4]} receiveShadow />
  <mesh geometry={box} material={m.stoneD} position={[0, 1.6, -2.6]} scale={[7.2, 3.1, 0.3]} receiveShadow />
  <mesh geometry={box} material={m.stoneD} position={[-3.5, 1.6, 0]} scale={[0.3, 3.1, 5.4]} receiveShadow />
  <mesh geometry={box} material={m.stoneD} position={[3.5, 1.6, 0]} scale={[0.3, 3.1, 5.4]} receiveShadow />
  <mesh geometry={box} material={m.wood} position={[0, 3.2, 0]} scale={[7.2, 0.22, 5.4]} />
  {/* small window, lit blue from outside */}
  <mesh geometry={box} material={m.glass} position={[-2.4, 1.7, -2.44]} scale={[1.0, 0.85, 0.08]} />
  <mesh geometry={box} material={m.woodD} position={[-2.4, 1.7, -2.4]} scale={[1.24, 1.06, 0.07]} />
  {/* stove with fire */}
  <group position={[2.5, 0, -1.9]}>
    <mesh geometry={box} material={m.metal} position={[0, 0.46, 0]} scale={[1.0, 0.92, 0.86]} castShadow />
    <mesh geometry={box} material={m.fireGlow} position={[0, 0.42, 0.45]} scale={[0.42, 0.26, 0.04]} />
    <mesh geometry={cyl} material={m.metal} position={[0, 1.25, 0]} scale={[0.1, 0.7, 0.1]} />
  </group>
  {/* table + box */}
  <group position={[-1.1, 0, -0.4]}>
    <mesh geometry={box} material={m.wood} position={[0, 0.72, 0]} scale={[1.5, 0.09, 0.9]} castShadow />
    {[[-0.62, -0.34], [0.62, -0.34], [-0.62, 0.34], [0.62, 0.34]].map(([x, z], i) =>
      <mesh key={i} geometry={box} material={m.woodD} position={[x, 0.35, z]} scale={[0.09, 0.7, 0.09]} />)}
  </group>
  {/* the chair the grandmother sits on */}
  <group position={[-2.2, 0, -1.5]}>
    <mesh geometry={box} material={m.woodD} position={[0, 0.44, 0]} scale={[0.62, 0.08, 0.58]} castShadow />
    <mesh geometry={box} material={m.woodD} position={[0, 0.78, -0.26]} scale={[0.62, 0.62, 0.08]} />
    {[[-0.24, -0.22], [0.24, -0.22], [-0.24, 0.22], [0.24, 0.22]].map(([x, z], i) =>
      <mesh key={i} geometry={box} material={m.woodD} position={[x, 0.22, z]} scale={[0.07, 0.44, 0.07]} />)}
  </group>
  {/* shelf with jars */}
  <mesh geometry={box} material={m.wood} position={[0.9, 1.9, -2.35]} scale={[1.8, 0.08, 0.3]} />
  {[-0.6, -0.15, 0.3, 0.72].map((x, i) => <mesh key={i} geometry={cyl} material={i % 2 ? m.green : m.cream} position={[0.9 + x, 2.06, -2.35]} scale={[0.1, 0.24, 0.1]} />)}
</group>);

/** pharmacy facade: building, green cross, shutter over the window, counter behind it */
export const Pharmacy: React.FC<M & {open: boolean}> = ({m, open}) => (<group position={[ATLAS.pharmacy[0], 0, ATLAS.pharmacy[1]]}>
  <mesh geometry={box} material={m.cream} position={[0, 1.9, 0]} scale={[7, 3.8, 5]} castShadow receiveShadow />
  <mesh geometry={box} material={m.roofD} position={[0, 3.95, 0]} scale={[7.3, 0.3, 5.3]} />
  <mesh geometry={box} material={m.snow} position={[0, 4.15, 0]} scale={[7.1, 0.16, 5.1]} />
  {/* door */}
  <mesh geometry={box} material={m.door} position={[-1.9, 1.05, 2.56]} scale={[1.1, 2.1, 0.12]} />
  {/* window + shutter */}
  <mesh geometry={box} material={m.glass} position={[1.2, 1.35, 2.56]} scale={[2.0, 1.6, 0.1]} />
  <mesh geometry={box} material={m.green} position={[1.2, open ? 2.45 : 1.35, 2.62]} scale={[2.2, open ? 0.55 : 1.8, 0.12]} />
  {/* green cross sign */}
  <group position={[0, 2.95, 2.6]}>
    <mesh geometry={box} material={m.cream} position={[0, 0, 0]} scale={[1.5, 1.5, 0.08]} />
    <mesh geometry={box} material={m.medGreen} position={[0, 0, 0.05]} scale={[1.05, 0.32, 0.06]} />
    <mesh geometry={box} material={m.medGreen} position={[0, 0, 0.05]} scale={[0.32, 1.05, 0.06]} />
  </group>
  {/* counter inside, seen through the window */}
  <mesh geometry={box} material={m.wood} position={[1.2, 0.9, 1.6]} scale={[2.2, 0.1, 0.7]} />
  <mesh geometry={box} material={m.woodD} position={[1.2, 0.45, 1.6]} scale={[2.0, 0.85, 0.6]} />
</group>);

/** the clinic 20 years later: same village, a small white building with a red cross */
export const Clinic: React.FC<M> = ({m}) => (<group position={[ATLAS.clinic[0], 0, ATLAS.clinic[1]]}>
  <mesh geometry={box} material={m.cream} position={[0, 1.75, 0]} scale={[7.4, 3.5, 5]} castShadow receiveShadow />
  <mesh geometry={box} material={m.roofD} position={[0, 3.6, 0]} scale={[7.7, 0.26, 5.3]} />
  <mesh geometry={box} material={m.door} position={[0, 1.1, 2.56]} scale={[1.4, 2.2, 0.12]} />
  <mesh geometry={box} material={m.glass} position={[-2.2, 1.6, 2.56]} scale={[1.4, 1.1, 0.1]} />
  <mesh geometry={box} material={m.glass} position={[2.2, 1.6, 2.56]} scale={[1.4, 1.1, 0.1]} />
  <group position={[0, 3.0, 2.6]}>
    <mesh geometry={box} material={m.cream} position={[0, 0, 0]} scale={[1.4, 1.4, 0.08]} />
    <mesh geometry={box} material={m.cloth} position={[0, 0, 0.05]} scale={[0.98, 0.3, 0.06]} />
    <mesh geometry={box} material={m.cloth} position={[0, 0, 0.05]} scale={[0.3, 0.98, 0.06]} />
  </group>
</group>);

// ---------------- props ----------------
/** the oil lamp Youssef carries (light intensity 0..1 so it can die on cue) */
export const OilLamp: React.FC<M & {p: [number, number, number]; on?: number}> = ({m, p, on = 1}) => (<group position={p}>
  <mesh geometry={box} material={m.metal} position={[0, 0.07, 0]} scale={[0.14, 0.14, 0.14]} />
  <mesh geometry={sph} material={m.lampGlow} position={[0, 0.19, 0]} scale={[0.075, 0.09, 0.075]} />
  <mesh geometry={box} material={m.metal} position={[0, 0.25, 0]} scale={[0.03, 0.12, 0.03]} />
  {on > 0.02 && <pointLight color="#ffcf8a" intensity={2.2 * on} distance={6} decay={2} position={[0, 0.2, 0]} />}
</group>);

/** the dog that follows him */
export const Dog: React.FC<M & {p: [number, number, number]; ry?: number}> = ({m, p, ry = 0}) => (<group position={p} rotation={[0, ry, 0]}>
  <mesh geometry={sph} material={m.stone} position={[0, 0.52, 0]} scale={[0.46, 0.3, 0.24]} castShadow />
  <mesh geometry={sph} material={m.stone} position={[0.42, 0.68, 0]} scale={[0.18, 0.17, 0.17]} />
  <mesh geometry={cone} material={m.stoneD} position={[0.4, 0.84, 0.1]} rotation={[0.2, 0, 0.3]} scale={[0.07, 0.14, 0.07]} />
  <mesh geometry={cone} material={m.stoneD} position={[0.4, 0.84, -0.1]} rotation={[-0.2, 0, 0.3]} scale={[0.07, 0.14, 0.07]} />
  <mesh geometry={sph} material={m.stoneD} position={[0.55, 0.66, 0]} scale={[0.07, 0.06, 0.06]} />
  {[[-0.3, 0.12], [-0.3, -0.12], [0.3, 0.12], [0.3, -0.12]].map(([x, z], i) =>
    <mesh key={i} geometry={cyl} material={m.stoneD} position={[x, 0.22, z]} scale={[0.05, 0.46, 0.05]} />)}
  <mesh geometry={cyl} material={m.stone} position={[-0.46, 0.6, 0]} rotation={[0, 0, 0.9]} scale={[0.05, 0.3, 0.05]} />
</group>);

/** the shape at the end of part 1: a tall silhouette with two pale eyes */
export const ShadowFigure: React.FC<M & {p: [number, number, number]}> = ({m, p}) => (<group position={p}>
  <mesh geometry={box} material={m.black} position={[0, 0.72, 0]} scale={[0.4, 1.44, 0.26]} />
  <mesh geometry={sph} material={m.black} position={[0, 1.62, 0]} scale={[0.19, 0.21, 0.19]} />
  <mesh geometry={sph} material={m.eye} position={[-0.065, 1.65, 0.16]} scale={[0.03, 0.04, 0.02]} />
  <mesh geometry={sph} material={m.eye} position={[0.065, 1.65, 0.16]} scale={[0.03, 0.04, 0.02]} />
  <mesh geometry={box} material={m.black} position={[-0.12, 0.16, 0]} scale={[0.15, 0.32, 0.2]} />
  <mesh geometry={box} material={m.black} position={[0.12, 0.16, 0]} scale={[0.15, 0.32, 0.2]} />
</group>);

/** the insulin box on the table, the medicine box the pharmacist hands over, the watch */
export const InsulinBox: React.FC<M & {p: [number, number, number]}> = ({m, p}) => (<group position={p} rotation={[0, 0.3, 0]}>
  <mesh geometry={box} material={m.cream} position={[0, 0.05, 0]} scale={[0.34, 0.1, 0.22]} castShadow />
  <mesh geometry={box} material={m.glass} position={[0, 0.105, 0]} scale={[0.24, 0.02, 0.14]} />
  <mesh geometry={box} material={m.cloth} position={[0, 0.06, 0.115]} scale={[0.2, 0.05, 0.01]} />
</group>);

export const MedBox: React.FC<M & {p: [number, number, number]; ry?: number}> = ({m, p, ry = 0}) => (<group position={p} rotation={[0, ry, 0]}>
  <mesh geometry={box} material={m.cream} position={[0, 0, 0]} scale={[0.4, 0.16, 0.28]} castShadow />
  <mesh geometry={box} material={m.medGreen} position={[0, 0.085, 0]} scale={[0.2, 0.01, 0.06]} />
  <mesh geometry={box} material={m.medGreen} position={[0, 0.085, 0]} scale={[0.06, 0.01, 0.18]} />
</group>);

export const WatchProp: React.FC<M & {p: [number, number, number]}> = ({m, p}) => (<group position={p}>
  <mesh geometry={cyl} material={m.metal} position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[0.09, 0.03, 0.09]} />
  <mesh geometry={box} material={m.woodD} position={[0, -0.02, 0]} scale={[0.16, 0.03, 0.1]} />
</group>);
