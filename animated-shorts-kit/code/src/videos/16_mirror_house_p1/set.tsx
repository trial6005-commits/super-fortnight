// 16_mirror_house p1: grandmother's abandoned Fez salon — wainscot + plaster walls, black-draped mirrors,
// moonlight through the courtyard arch at the far end, one oil lamp by the chest under the big mirror.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon, type Tod} from '../../engine/look/look';
import {drawTiles, drawWallpaper, drawWood, drawTin, drawMatcap} from '../../engine/look/draw';
import {shotAt, S} from '../../engine/core/clock';
import {useAtlasMats, OilLamp} from '../../engine/kits/atlas/atlas';
import {moodAt} from '../../engine/kits/grocery/store';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: '16_mirror_house/p1.mp3', bed: null};
export const useSetData = () => useAtlasMats();
type P = {d: ReturnType<typeof useAtlasMats>; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const box = new THREE.BoxGeometry(1, 1, 1);
const cyl = new THREE.CylinderGeometry(0.5, 0.5, 1, 20);
const sph = new THREE.SphereGeometry(0.5, 18, 12);
const ring = new THREE.TorusGeometry(0.5, 0.06, 8, 28);
const G = {box, cyl, sph, ring};

const MX = -2.9;            // mirror wall plane (faces +x)
const MX2 = -10.5;          // west wall
const MZ = 19.0;            // far wall (courtyard side)
const NZ = 3.0;             // near wall behind the camera
const CEIL = 3.6;

type M = (k: keyof typeof G, c: string, o?: [number, number, number], r?: [number, number, number], gloss?: number) => JSX.Element;
const Mesh: React.FC<{g: THREE.BufferGeometry; m: THREE.Material; p?: [number, number, number]; r?: [number, number, number]; s?: [number, number, number]}> = ({g, m, p = [0, 0, 0], r = [0, 0, 0], s}) =>
  <mesh geometry={g} material={m} position={p} rotation={r} scale={s} castShadow receiveShadow />;

/** framed mirror with two black curtain panels; `open` 0..1 pulls them apart */
const CurtainMirror: React.FC<{mats: Record<string, THREE.Material>; p: [number, number, number]; w: number; h: number; side: 1 | -1; open: number; ry?: number}> =
  ({mats, p, w, h, open, ry = 0}) => {
    const pane = Math.max(0.04, 0.9 - open);
    return (<group position={p} rotation={[0, ry, 0]}>
      <Mesh g={G.box} m={mats.frame} s={[0.1, h + 0.16, w + 0.16]} />
      <Mesh g={G.box} m={mats.glass} p={[0.052, 0, 0]} s={[0.02, h, w]} />
      {/* the "reflection" side: dim warm glass glint only when opened */}
      <Mesh g={G.box} m={mats.glassWarm} p={[0.056, 0, 0]} s={[0.004, h * 0.98, w * 0.98]} />
      <Mesh g={G.box} m={mats.veil} p={[0.07, h / 2 - h / 2, w * 0.25]} s={[0.02, h, w * 0.5 * (1 - open * 0.85)]} r={[0, 0, 0.012]} />
      <group position={[0.09, 0, 0]}>
        <Mesh g={G.box} m={mats.cloth} p={[0, 0, -w * (0.25 + pane / 4)]} s={[0.05, h + 0.1, w * pane / 2]} r={[0, 0, 0.02]} />
        <Mesh g={G.box} m={mats.cloth} p={[0, 0, w * (0.25 + pane / 4)]} s={[0.05, h + 0.1, w * pane / 2]} r={[0, 0, -0.02]} />
        <Mesh g={G.cyl} m={mats.rod} p={[0, h / 2 + 0.1, 0]} r={[Math.PI / 2, 0, 0]} s={[0.05, w + 0.3, 0.05]} />
      </group>
      <Mesh g={G.box} m={mats.cloth} p={[0.12, h / 2 + 0.16, 0]} s={[0.16, 0.1, w + 0.3]} r={[0, 0, 0.05]} />
    </group>);
  };

export const SetBefore: React.FC<P> = ({f}) => {
  const shot = shotAt(f).name;
  const k = moodAt(f);
  const mats = useMemo(() => {
    const wood = drawWood('#4a3222', {planks: 6, seed: 7});
    const paper = drawWallpaper(1.05);
    const plaster = lookToon({color: '#b9a894'});
    const plasterLo = lookToon({color: '#8d7d6b'});
    const wains = lookToon({color: '#4b3627'});
    const beam = lookToon({color: '#33241a'});
    const tin = drawTin();
    const tiles = drawTiles();
    const cloth = lookToon({color: '#141015'}, 0.2);
    const rod = lookToon({color: '#2a2a2e'}, 0.9);
    const frame = lookToon({color: '#3a2a1c'}, 0.7);
    const glass = new THREE.MeshBasicMaterial({color: '#0b0a0e'});
    const glassWarm = new THREE.MeshBasicMaterial({color: '#2a1f1a', transparent: true, opacity: 0.55});
    const veil = new THREE.MeshBasicMaterial({color: '#07060a', transparent: true, opacity: 0.55});
    const moon = new THREE.MeshBasicMaterial({color: '#cfe1ff'});
    const moonDim = new THREE.MeshBasicMaterial({color: '#8ea4c6'});
    const brass = drawMatcap('brass');
    const stone = lookToon({color: '#9a8f7e'});
    return {wood, paper, plaster, plasterLo, wains, beam, tin, tiles, cloth, rod, frame, glass, glassWarm, veil, moon, moonDim, brass, stone};
  }, []);
  const mirrorOpen = ['lag', 'smile', 'turn', 'voice'].includes(shot) ? 1 : shot === 'unveil' ? 0.15 : 0;
  const tex = (m: THREE.Material | THREE.Texture, key: string) => (key === 'wood' || key === 'paper' || key === 'tin' || key === 'tiles' ? m : m) as THREE.Material;
  const mat = (key: string) => tex((mats as Record<string, any>)[key], key);
  const paperMats = useMemo(() => {
    const t = (mats.paper as any) as THREE.Texture;
    const mk = (rep: [number, number]) => { const x = t.clone(); x.needsUpdate = true; x.wrapS = x.wrapT = THREE.RepeatWrapping; x.repeat.set(rep[0], rep[1]); return lookToon({map: x}) as THREE.Material; };
    return {w1: mk([1, 1]), w2: mk([2.6, 1])};
  }, [mats]);
  const woodMat = useMemo(() => { const t = mats.wood as any; const x = t.clone(); x.needsUpdate = true; x.wrapS = x.wrapT = THREE.RepeatWrapping; x.repeat.set(4, 8); return lookToon({map: x}) as THREE.Material; }, [mats]);
  const ceilMat = useMemo(() => { const t = mats.tin as any; const x = t.clone(); x.needsUpdate = true; x.wrapS = x.wrapT = THREE.RepeatWrapping; x.repeat.set(8, 12); return lookToon({map: x, metalness: 0.3}) as THREE.Material; }, [mats]);
  const tileMat = useMemo(() => { const t = mats.tiles as any; const x = t.clone(); x.needsUpdate = true; x.wrapS = x.wrapT = THREE.RepeatWrapping; x.repeat.set(3, 3); return lookToon({map: x}) as THREE.Material; }, [mats]);
  const L = (a: number, b: number) => (a + b) / 2;
  // wall darkening with mood: clone plaster by darkening colour
  const wallTop = useMemo(() => lookToon({color: new THREE.Color('#b9a894').multiplyScalar(1 - 0.45 * (k - 0.4))}), [Math.round(k * 20)]);
  const wallLo = useMemo(() => lookToon({color: new THREE.Color('#8d7d6b').multiplyScalar(1 - 0.4 * (k - 0.4))}), [Math.round(k * 20)]);
  return (<>
    {/* floor + ceiling */}
    <mesh geometry={G.box} material={woodMat} position={[L(MX2, 4), -0.05, L(NZ, MZ)]} scale={[4 - MX2, 0.1, MZ - NZ]} receiveShadow />
    <mesh geometry={G.box} material={ceilMat} position={[L(MX2, 4), CEIL + 0.05, L(NZ, MZ)]} scale={[4 - MX2, 0.1, MZ - NZ]} />
    {[-4, -1, 2].map((z) => <Mesh key={z} g={G.box} m={mats.beam} p={[L(MX2, 4), CEIL - 0.08, z]} s={[4 - MX2, 0.16, 0.18]} />)}
    {/* east wall (behind camera side), split wainscot / plaster */}
    <Mesh g={G.box} m={mats.wains} p={[4.05, 0.52, L(NZ, MZ)]} s={[0.1, 1.05, MZ - NZ]} />
    <Mesh g={G.box} m={mats.beam} p={[4.06, 1.07, L(NZ, MZ)]} s={[0.12, 0.05, MZ - NZ]} />
    <Mesh g={G.box} m={wallTop} p={[4.08, L(1.1, CEIL), L(NZ, MZ)]} s={[0.08, CEIL - 1.1, MZ - NZ]} />
    {/* west wall */}
    <Mesh g={G.box} m={mats.wains} p={[MX2 - 0.05, 0.52, L(NZ, MZ)]} s={[0.1, 1.05, MZ - NZ]} />
    <Mesh g={G.box} m={wallLo} p={[MX2 - 0.08, L(1.1, CEIL), L(NZ, MZ)]} s={[0.08, CEIL - 1.1, MZ - NZ]} />
    {/* mirror wall (x = MX) split around the door at z 12.5 */}
    {[[NZ, 11.8], [13.2, MZ]].map(([a, b], i) => (<React.Fragment key={i}>
      <Mesh g={G.box} m={mats.wains} p={[MX + 0.05, 0.52, L(a, b)]} s={[0.1, 1.05, b - a]} />
      <Mesh g={G.box} m={mats.beam} p={[MX + 0.06, 1.07, L(a, b)]} s={[0.12, 0.05, b - a]} />
      <Mesh g={G.box} m={i === 0 ? wallTop : wallLo} p={[MX + 0.08, L(1.1, CEIL), L(a, b)]} s={[0.08, CEIL - 1.1, b - a]} />
    </React.Fragment>))}
    <Mesh g={G.box} m={mats.beam} p={[MX + 0.06, 2.55, 12.5]} s={[0.1, 2.1, 1.5]} />
    <Mesh g={G.box} m={mats.wood as unknown as THREE.Material} p={[MX + 0.1, 1.05, 12.5]} s={[0.08, 2.1, 1.3]} />
    {/* near wall behind the camera */}
    <Mesh g={G.box} m={mats.wains} p={[L(MX2, 4), 0.52, NZ - 0.05]} s={[4 - MX2, 1.05, 0.1]} />
    <Mesh g={G.box} m={wallLo} p={[L(MX2, 4), L(1.1, CEIL), NZ - 0.08]} s={[4 - MX2, CEIL - 1.1, 0.08]} />
    {/* far wall + courtyard arch with moon */}
    <Mesh g={G.box} m={mats.wains} p={[L(MX2, 4), 0.52, MZ + 0.05]} s={[4 - MX2, 1.05, 0.1]} />
    <Mesh g={G.box} m={wallLo} p={[L(MX2, 4), L(1.1, CEIL), MZ + 0.08]} s={[4 - MX2, CEIL - 1.1, 0.08]} />
    <group position={[-0.9, 0, MZ + 0.02]}>
      <Mesh g={G.box} m={mats.stone} p={[0, 1.45, 0]} s={[2.3, 2.9, 0.08]} />
      <Mesh g={G.box} m={mats.moonDim} p={[0, 1.35, 0.05]} s={[1.5, 2.2, 0.02]} />
      <Mesh g={G.sph} m={mats.moon} p={[0.32, 2.25, 0.07]} s={[0.4, 0.4, 0.02]} />
      <Mesh g={G.box} m={mats.beam} p={[0, 2.58, 0.06]} s={[2.6, 0.12, 0.1]} />
      <Mesh g={G.sph} m={mats.beam} p={[0, 2.45, 0.07]} s={[1.7, 0.6, 0.06]} />
    </group>
    <pointLight position={[-0.9, 2.2, MZ - 0.4]} color="#b9cdf5" intensity={9} distance={9} decay={1.6} />
    {/* courtyard zellij strip at the arch foot */}
    <Mesh g={G.box} m={tileMat} p={[-0.9, 0.005, MZ - 1.3]} s={[2.4, 0.02, 1.8]} />
    {/* the big mirror over the chest */}
    <CurtainMirror mats={mats as Record<string, THREE.Material>} p={[MX + 0.13, 1.62, 9.6]} w={1.15} h={1.9} side={1} open={mirrorOpen} />
    <CurtainMirror mats={mats as Record<string, THREE.Material>} p={[MX + 0.13, 1.62, 14.6]} w={1.0} h={1.75} side={1} open={0} />
    <CurtainMirror mats={mats as Record<string, THREE.Material>} p={[MX + 0.13, 1.62, 6.6]} w={1.0} h={1.75} side={1} open={0} />
    <CurtainMirror mats={mats as Record<string, THREE.Material>} p={[1.5, 1.75, MZ - 0.1]} w={0.95} h={1.6} side={-1} open={0} ry={Math.PI} />
    {/* chest under the mirror + brass tray + oil lamp */}
    <Mesh g={G.box} m={mats.beam} p={[MX + 0.16, 0.34, 9.6]} s={[0.3, 0.62, 1.35]} />
    <Mesh g={G.box} m={mats.frame} p={[MX + 0.16, 0.67, 9.6]} s={[0.34, 0.06, 1.44]} />
    {/* cushions near the west wall */}
    {[[-4.9, 1.9], [-4.9, 2.6], [-4.8, 1.5]].map(([x, z], i) => <Mesh key={i} g={G.box} m={mats.cloth} p={[x, 0.12, z + 9.6]} r={[0, 0.3 * (i - 1), 0.02]} s={[0.36, 0.22, 0.7]} />)}
    {/* side table near the mirror wall */}
    <Mesh g={G.cyl} m={mats.beam} p={[MX + 0.22, 0.36, 14.6]} s={[0.5, 0.72, 0.5]} />
    <Mesh g={G.cyl} m={mats.brass} p={[MX + 0.22, 0.73, 14.6]} s={[0.72, 0.04, 0.72]} />
    <Mesh g={G.cyl} m={mats.brass} p={[MX + 0.16, 0.72, 9.6]} s={[0.6, 0.05, 0.9]} />
    <OilLamp m={{}} p={[MX + 0.16, 0.74, 9.2]} on={0.85} />
    <OilLamp m={{}} p={[MX + 0.22, 0.76, 14.6]} on={0.35} />
  </>);
};
const slice = null as unknown as React.FC<{key: string}>;
export const SetAfter: React.FC<P> = ({f}) => {
  const t = f / 30;
  const pts = useMemo(() => {
    const n = 260, a = new Float32Array(n * 3), s = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      a[i * 3] = -6 + Math.sin(i * 12.9898) * 9.5;
      a[i * 3 + 1] = (Math.sin(i * 78.233) * 0.5 + 0.5) * 3.3 + 0.05;
      a[i * 3 + 2] = 3.5 + (Math.sin(i * 39.425) * 0.5 + 0.5) * 15;
      s[i] = Math.sin(i * 5.77) * 0.5 + 0.5;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(a, 3));
    g.setAttribute('seed', new THREE.BufferAttribute(s, 1));
    return g;
  }, []);
  const mo = useMemo(() => new THREE.ShaderMaterial({transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: {uT: {value: 0}, uA: {value: 0.5}},
    vertexShader: 'attribute float seed; uniform float uT; varying float v; void main(){ vec3 p = position; p.x += sin(uT*0.3 + seed*20.0)*0.25; p.y += sin(uT*0.22 + seed*9.0)*0.12; v = seed; gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.0); gl_PointSize = 2.0 + seed*2.5; }',
    fragmentShader: 'uniform float uA; varying float v; void main(){ vec2 d = gl_PointCoord-0.5; float a = smoothstep(0.5,0.1,length(d))*uA*(0.35+v*0.65); gl_FragColor = vec4(0.95,0.9,0.8,a); }'}), []);
  mo.uniforms.uT.value = t;
  mo.uniforms.uA.value = 0.35 + 0.35 * Math.min(1, f / (S('unveil') * 30));
  return <points geometry={pts} material={mo} frustumCulled={false} />;
};
