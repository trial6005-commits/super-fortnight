// Set for 02_eiffel_scam (v2): 1930s downtown Paris block + visible 3D Toon Eiffel Tower + Paris Newspaper + Cash Briefcase.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon, LOOK_RAMP as ramp} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car, ThingsView} from '../../engine/kits/downtown/street';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: '02_eiffel_scam/voice.mp3', bed: null};
export const useSetData = () => useMats();

const box = new THREE.BoxGeometry(1, 1, 1);
const cyl = new THREE.CylinderGeometry(1, 1, 1, 16);
const plane = new THREE.PlaneGeometry(1, 1);
const INK = '#241726';

/** Painted Paris newspaper texture: "LE JOURNAL" with custom headline + mini Eiffel Tower drawing */
function makeParisPaperTex(lines: string[], showTower: boolean) {
  if (typeof document === 'undefined') return null as any;
  const c = document.createElement('canvas');
  c.width = 512; c.height = 640;
  const g = c.getContext('2d')!;
  g.fillStyle = '#f2e8d2'; g.fillRect(0, 0, 512, 640);
  g.strokeStyle = INK; g.lineWidth = 10; g.strokeRect(8, 8, 496, 624);
  g.fillStyle = INK; g.textAlign = 'center';
  g.font = '900 44px Impact, sans-serif';
  g.fillText('LE JOURNAL · PARIS', 256, 64);
  g.fillRect(28, 80, 456, 6);
  g.fillStyle = '#b2391f';
  lines.forEach((ln, i) => {
    let fs = 64;
    g.font = `900 ${fs}px Impact, sans-serif`;
    while (g.measureText(ln).width > 448) { fs -= 3; g.font = `900 ${fs}px Impact, sans-serif`; }
    g.fillText(ln, 256, 152 + i * 74);
  });
  if (showTower) {
    // Bold stylized Eiffel Tower silhouette on the front page
    g.fillStyle = '#5a4234'; g.strokeStyle = INK; g.lineWidth = 5;
    g.beginPath();
    g.moveTo(256, 330); g.lineTo(270, 440); g.lineTo(315, 575); g.lineTo(286, 575);
    g.quadraticCurveTo(256, 520, 226, 575); g.lineTo(197, 575); g.lineTo(242, 440); g.closePath();
    g.fill(); g.stroke();
    g.fillRect(224, 490, 64, 12); g.fillRect(236, 430, 40, 10);
  }
  g.fillStyle = '#9a917c';
  for (let r = 0; r < 6; r++) {
    g.fillRect(36, 400 + r * 28, showTower ? 140 : 204, 10);
    g.fillRect(showTower ? 336 : 272, 400 + r * 28, showTower ? 140 : 204, 10);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

const ParisPaper: React.FC<{p: [number, number, number]; variant: 'danger' | 'calm'; t: number}> = ({p, variant, t}) => {
  const mat = useMemo(() => {
    const tex = variant === 'danger'
      ? makeParisPaperTex(['TOUR EIFFEL', 'EN DANGER!', 'TROP CHÈRE'], true)
      : makeParisPaperTex(['PARIS CALME', 'RIEN À', 'SIGNALER!'], false);
    return new THREE.MeshToonMaterial({gradientMap: ramp, map: tex, side: THREE.DoubleSide});
  }, [variant]);
  const sc = 0.25 + 0.75 * Math.min(1, t);
  return (
    <group position={p} rotation={[0, 0.12, -0.05]} scale={[0.56 * sc, 0.72 * sc, 1]}>
      <mesh geometry={plane} material={mat} castShadow />
    </group>
  );
};

/** Stylized low-poly 3D Toon Eiffel Tower (used both on the Paris skyline & as a tabletop presentation model) */
const EiffelTower: React.FC<{p: [number, number, number]; scale?: number}> = ({p, scale = 1}) => {
  const mats = useMemo(() => ({
    iron: lookToon({color: '#7a5a44'}, 0.9),
    dark: lookToon({color: '#4a3528'}, 0.6),
    gold: lookToon({color: '#e5b842'}, 1.2),
  }), []);
  const legs: [number, number, number, number][] = [
    [-1, -1, 0.22, -0.22], [1, -1, 0.22, 0.22], [-1, 1, -0.22, -0.22], [1, 1, -0.22, 0.22],
  ];
  return (
    <group position={p} scale={scale}>
      {legs.map(([sx, sz, rx, rz], i) => (
        <group key={i}>
          <mesh geometry={box} material={mats.iron} position={[sx * 3.1, 4.5, sz * 3.1]} rotation={[rx, 0, rz]} scale={[1.15, 9.5, 1.15]} castShadow />
          <mesh geometry={box} material={mats.iron} position={[sx * 1.7, 13.0, sz * 1.7]} rotation={[rx * 0.65, 0, rz * 0.65]} scale={[0.85, 8.5, 0.85]} castShadow />
          <mesh geometry={box} material={mats.dark} position={[sx * 3.8, 0.45, sz * 3.8]} scale={[1.8, 0.9, 1.8]} />
        </group>
      ))}
      {[[0, 3.1, 0], [0, -3.1, 0], [3.1, 0, Math.PI / 2], [-3.1, 0, Math.PI / 2]].map(([x, z, ry], i) => (
        <mesh key={'a' + i} geometry={box} material={mats.dark} position={[x, 5.2, z]} rotation={[0, ry, 0]} scale={[5.6, 0.7, 0.6]} />
      ))}
      <mesh geometry={box} material={mats.dark} position={[0, 8.8, 0]} scale={[6.2, 0.9, 6.2]} castShadow />
      <mesh geometry={box} material={mats.gold} position={[0, 9.35, 0]} scale={[6.5, 0.25, 6.5]} />
      <mesh geometry={box} material={mats.dark} position={[0, 17.0, 0]} scale={[3.8, 0.8, 3.8]} castShadow />
      <mesh geometry={box} material={mats.gold} position={[0, 17.5, 0]} scale={[4.0, 0.22, 4.0]} />
      <mesh geometry={cyl} material={mats.iron} position={[0, 26.5, 0]} scale={[1.05, 18.5, 1.05]} castShadow />
      {[20, 24, 28, 32].map((y, i) => (
        <mesh key={'b' + i} geometry={box} material={mats.dark} position={[0, y, 0]} scale={[2.3 - i * 0.32, 0.35, 2.3 - i * 0.32]} />
      ))}
      <mesh geometry={box} material={mats.dark} position={[0, 35.8, 0]} scale={[1.6, 0.8, 1.6]} />
      <mesh geometry={cyl} material={mats.gold} position={[0, 39.2, 0]} scale={[0.2, 6.4, 0.2]} />
    </group>
  );
};

/** Briefcase overflowing with franc cash bills */
const CashCase: React.FC<{p: [number, number, number]; open?: boolean}> = ({p, open = true}) => {
  const mats = useMemo(() => ({
    leather: lookToon({color: '#5a301c'}, 0.8),
    brass: lookToon({color: '#e5b842'}, 1.2),
    bill: lookToon({color: '#5ca36c'}, 0.9),
    band: lookToon({color: '#f2e3c0'}, 0.7),
  }), []);
  return (
    <group position={p}>
      <mesh geometry={box} material={mats.leather} position={[0, 0.16, 0]} scale={[0.52, 0.26, 0.34]} castShadow />
      <mesh geometry={box} material={mats.brass} position={[0, 0.3, 0]} scale={[0.16, 0.05, 0.05]} />
      <mesh geometry={box} material={mats.brass} position={[-0.14, 0.22, 0.175]} scale={[0.05, 0.06, 0.02]} />
      <mesh geometry={box} material={mats.brass} position={[0.14, 0.22, 0.175]} scale={[0.05, 0.06, 0.02]} />
      {open && <>
        <mesh geometry={box} material={mats.leather} position={[0, 0.42, -0.17]} rotation={[-0.35, 0, 0]} scale={[0.52, 0.28, 0.05]} castShadow />
        {[-0.14, 0, 0.14].map((x, i) => (
          <group key={i} position={[x, 0.32 + (i === 1 ? 0.05 : 0), 0.02]}>
            <mesh geometry={box} material={mats.bill} scale={[0.12, 0.1, 0.22]} />
            <mesh geometry={box} material={mats.band} scale={[0.125, 0.04, 0.07]} />
          </group>
        ))}
      </>}
    </group>
  );
};

type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, f, st, cam, tod}) => (<>
  <Set m={d} f={f} />
  <Town tod={tod} />
  <StreetClock hours={st.clock} />
  {/* Iconic Eiffel Tower rising on the Paris skyline behind the near-side buildings */}
  <EiffelTower p={[38.5, 0, -24]} scale={1.35} />
  {st.cars.map((c, i) => <Car key={i} c={c} />)}
  <ThingsView t={st.things} f={f} cam={cam} />
  {st.cash && <CashCase p={st.cash.p} open={st.cash.open} />}
  {st.miniTower && <EiffelTower p={st.miniTower} scale={0.026} />}
  {st.parisPaper && <ParisPaper p={st.parisPaper.p} variant={st.parisPaper.variant} t={st.parisPaper.t} />}
</>);

export const SetAfter: React.FC<P> = () => null;
