import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import {useAtlasMats, Ground, Ridge, Village, Pines, Rocks, Pharmacy, Clinic, OilLamp, Dog, MedBox, WatchProp} from '../../engine/kits/atlas/atlas';
import {Car} from '../../engine/kits/downtown/street';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: '15_fourteen_km/p2.mp3', bed: null};
export const useSetData = () => useAtlasMats();
type P = {d: ReturnType<typeof useAtlasMats>; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const PHARM = ['closed', 'knock', 'watch', 'gift'];

export const SetBefore: React.FC<P> = ({d, f, st}) => {
  const shot = shotAt(f).name;
  const kid = st.people.find((p) => p.who === 'kid' && !p.bg);
  const atPharmacy = PHARM.includes(shot);
  return (<>
    <Ground m={d} />
    <Ridge m={d} />
    <Village m={d} lit={false} />
    <Pines m={d} ps={[[-10, -3.2], [1.6, -3.6], [70, -5], [86, -3.5], [73.5, 3.6], [124, -1.5], [136, -2.5], [-45, -2.0]]} />
    <Rocks m={d} ps={[[75.6, -1.2, 0.5], [81.2, 0.8, 0.7], [80.4, 3.2, 0.55]]} />
    {/* the path: the shepherd's lamp comes towards him */}
    {(shot === 'turn' || shot === 'shepherd') && <Dog m={d} p={[76.5, 0, 2.6]} ry={-0.5} />}
    {(shot === 'turn' || shot === 'shepherd' || shot === 'dawn') && <OilLamp m={d} p={[78.9, 0.94, 2.3]} on={1} />}
    {shot === 'dawn' && <OilLamp m={d} p={[78.8, 0.94, 0.4]} on={1} />}
    {atPharmacy && <Pharmacy m={d} open={shot === 'knock' || shot === 'watch' || shot === 'gift'} />}
    {(shot === 'doctor' || shot === 'end') && <Clinic m={d} />}
    {shot === 'end' && <group position={[-40.4, 0, 4.7]}>
      <mesh geometry={new THREE.BoxGeometry(1, 1, 1)} material={d.woodD} position={[0, 0.42, 0]} scale={[1.3, 0.09, 0.5]} castShadow />
      <mesh geometry={new THREE.BoxGeometry(1, 1, 1)} material={d.woodD} position={[0, 0.72, -0.22]} scale={[1.3, 0.6, 0.08]} />
      {[[-0.52, 0.16], [0.52, 0.16], [-0.52, -0.16], [0.52, -0.16]].map(([x, z], i) =>
        <mesh key={i} geometry={new THREE.BoxGeometry(1, 1, 1)} material={d.woodD} position={[x, 0.21, z]} scale={[0.08, 0.42, 0.08]} />)}
    </group>}
    {st.cars.map((c, i) => <Car key={i} c={c} />)}
    {shot === 'watch' && kid && <WatchProp m={d} p={[kid.p[0] + 0.3, 0.92, kid.p[2] - 0.15]} />}
    {kid && (shot === 'gift' || shot === 'later') && <MedBox m={d} p={[kid.p[0] + 0.3, 0.9, kid.p[2] - 0.1]} ry={0.2} />}
  </>);
};
export const SetAfter: React.FC<P> = () => null;
