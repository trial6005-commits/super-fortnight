// Set for 03_bulletproof_vest: 1930s downtown street + custom 3D Toon Revolver, Silk Vest, Material Samples, Smoke & Silk-Net Diagram.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car, ThingsView} from '../../engine/kits/downtown/street';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: '03_bulletproof_vest/voice.mp3', bed: null};
export const useSetData = () => useMats();

const box = new THREE.BoxGeometry(1, 1, 1);
const cyl = new THREE.CylinderGeometry(1, 1, 1, 16);
const sph = new THREE.SphereGeometry(1, 16, 12);

/** Stylized 3D Toon Revolver + optional muzzle flash & smoke cloud */
const Revolver: React.FC<{p: [number, number, number]; ry?: number; flash?: number; smoke?: number}> = ({p, ry = 0, flash = 0, smoke = 0}) => {
  const mats = useMemo(() => ({
    steel: lookToon({color: '#3c424d'}, 1.1),
    wood: lookToon({color: '#7a4224'}, 0.8),
    flash: new THREE.MeshBasicMaterial({color: '#ffdf6b'}),
    smoke: lookToon({color: '#e8e4dc'}, 0.5),
  }), []);
  return (
    <group position={p} rotation={[0, ry, 0]}>
      {/* Grip */}
      <mesh geometry={box} material={mats.wood} position={[-0.1, -0.09, 0]} rotation={[0, 0, -0.28]} scale={[0.09, 0.2, 0.06]} castShadow />
      {/* Frame & cylinder */}
      <mesh geometry={box} material={mats.steel} position={[0, 0.02, 0]} scale={[0.18, 0.09, 0.06]} castShadow />
      <mesh geometry={cyl} material={mats.steel} position={[0.02, 0.03, 0]} rotation={[0, 0, Math.PI / 2]} scale={[0.06, 0.11, 0.06]} />
      {/* Barrel */}
      <mesh geometry={box} material={mats.steel} position={[0.2, 0.05, 0]} scale={[0.26, 0.055, 0.045]} castShadow />
      {/* Muzzle flash */}
      {flash > 0.05 && (
        <mesh geometry={sph} material={mats.flash} position={[0.38, 0.05, 0]} scale={[0.18 * flash, 0.14 * flash, 0.14 * flash]} />
      )}
      {/* Expanding gunsmoke puffs */}
      {smoke > 0.02 && (
        <group position={[0.38 + smoke * 0.45, 0.08 + smoke * 0.28, 0]}>
          <mesh geometry={sph} material={mats.smoke} position={[0, 0, 0]} scale={0.07 + smoke * 0.14} />
          <mesh geometry={sph} material={mats.smoke} position={[0.14, 0.1, 0.05]} scale={0.06 + smoke * 0.12} />
          <mesh geometry={sph} material={mats.smoke} position={[-0.08, 0.14, -0.05]} scale={0.05 + smoke * 0.1} />
          <mesh geometry={sph} material={mats.smoke} position={[0.04, 0.22, 0.02]} scale={0.04 + smoke * 0.09} />
        </group>
      )}
    </group>
  );
};

/** Cream/gold layered silk bulletproof vest on a display stand */
const SilkVestProp: React.FC<{p: [number, number, number]; scale?: number; glow?: boolean}> = ({p, scale = 1, glow = false}) => {
  const mats = useMemo(() => ({
    silk: lookToon({color: '#f7edd2'}, 0.9),
    stitch: lookToon({color: '#d4a64a'}, 1.1),
    stand: lookToon({color: '#4a3528'}, 0.6),
  }), []);
  return (
    <group position={p} scale={scale}>
      <mesh geometry={cyl} material={mats.stand} position={[0, 0.45, 0]} scale={[0.04, 0.9, 0.04]} castShadow />
      <mesh geometry={cyl} material={mats.stand} position={[0, 0.03, 0]} scale={[0.22, 0.06, 0.22]} />
      {/* Torso vest */}
      <mesh geometry={box} material={mats.silk} position={[0, 1.05, 0]} scale={[0.42, 0.52, 0.22]} castShadow />
      {/* Shoulder straps */}
      <mesh geometry={box} material={mats.silk} position={[-0.14, 1.35, 0]} scale={[0.1, 0.12, 0.18]} />
      <mesh geometry={box} material={mats.silk} position={[0.14, 1.35, 0]} scale={[0.1, 0.12, 0.18]} />
      {/* Woven cross-stitching */}
      {[0.88, 1.02, 1.16].map((y, i) => (
        <mesh key={i} geometry={box} material={mats.stitch} position={[0, y, 0.115]} scale={[0.38, 0.025, 0.015]} />
      ))}
      {glow && <mesh geometry={box} material={mats.stitch} position={[0, 1.05, 0]} scale={[0.45, 0.55, 0.24]} />}
    </group>
  );
};

/** Failed test materials on a clean low pedestal: Iron plate, Cotton bale, Wool bundle */
const TrialSamples: React.FC<{p: [number, number, number]}> = ({p}) => {
  const mats = useMemo(() => ({
    wood: lookToon({color: '#8a5a32'}, 0.7),
    iron: lookToon({color: '#5a606a'}, 0.8),
    cotton: lookToon({color: '#f4f0e6'}, 0.6),
    wool: lookToon({color: '#c9a47a'}, 0.7),
    red: lookToon({color: '#c8432a'}, 0.9),
  }), []);
  return (
    <group position={p}>
      {/* Clean display table (no chair blocking Zeglen) */}
      <mesh geometry={box} material={mats.wood} position={[0, 0.72, 0]} scale={[1.2, 0.08, 0.55]} castShadow />
      {[[-0.5, -0.2], [0.5, -0.2], [-0.5, 0.2], [0.5, 0.2]].map(([x, z], i) => (
        <mesh key={i} geometry={box} material={mats.wood} position={[x, 0.35, z]} scale={[0.06, 0.7, 0.06]} />
      ))}
      {/* Iron plate */}
      <mesh geometry={box} material={mats.iron} position={[-0.38, 0.86, 0]} scale={[0.24, 0.18, 0.06]} castShadow />
      {/* Cotton */}
      <mesh geometry={sph} material={mats.cotton} position={[0, 0.86, 0]} scale={[0.15, 0.13, 0.15]} castShadow />
      {/* Wool */}
      <mesh geometry={cyl} material={mats.wool} position={[0.38, 0.86, 0]} rotation={[0, 0, Math.PI / 2]} scale={[0.11, 0.22, 0.11]} castShadow />
      {/* Red fail bars */}
      {[-0.38, 0, 0.38].map((x, i) => (
        <mesh key={i} geometry={box} material={mats.red} position={[x, 1.06, 0]} rotation={[0, 0, 0.6]} scale={[0.22, 0.03, 0.03]} />
      ))}
    </group>
  );
};

/** 3D Silk-net diagram showing a golden bullet bouncing off woven silk threads */
const SilkNetDiagram: React.FC<{p: [number, number, number]; t: number}> = ({p, t}) => {
  const mats = useMemo(() => ({
    frame: lookToon({color: '#4a3528'}, 0.7),
    thread: lookToon({color: '#f2d98d'}, 1.1),
    bullet: lookToon({color: '#e5a832'}, 1.2),
  }), []);
  const bz = 0.6 - Math.min(1, t * 1.4) * 0.48 + (t > 0.7 ? (t - 0.7) * 0.4 : 0);
  return (
    <group position={p}>
      <mesh geometry={box} material={mats.frame} position={[0, 1.1, 0]} scale={[1.1, 1.1, 0.06]} />
      {[-0.36, -0.18, 0, 0.18, 0.36].map((o, i) => (
        <React.Fragment key={i}>
          <mesh geometry={box} material={mats.thread} position={[o, 1.1, 0.04]} scale={[0.03, 0.95, 0.03]} />
          <mesh geometry={box} material={mats.thread} position={[0, 1.1 + o, 0.04]} scale={[0.95, 0.03, 0.03]} />
        </React.Fragment>
      ))}
      <mesh geometry={cyl} material={mats.bullet} position={[0, 1.1, bz]} rotation={[Math.PI / 2, 0, 0]} scale={[0.07, 0.16, 0.07]} castShadow />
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
  {st.gun && <Revolver p={st.gun.p} ry={st.gun.ry} flash={st.gun.flash} smoke={st.gun.smoke} />}
  {st.vest && <SilkVestProp p={st.vest.p} scale={st.vest.scale} />}
  {st.trials && <TrialSamples p={st.trials} />}
  {st.silkNet && <SilkNetDiagram p={st.silkNet.p} t={st.silkNet.t} />}
</>);

export const SetAfter: React.FC<P> = () => null;
