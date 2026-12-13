// solid set geometry for the checkers: [x0, x1, y0, y1, z0, z1, name]
// Only low furniture; walls above ~0.9 m are visual only so the camera never sits inside them.
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [
  [-2.92, -2.60, 0, 0.72, 8.92, 10.28, 'chest'],       // under the big mirror
  [-2.88, -2.48, 0, 0.78, 14.24, 14.96, 'side table'], // under the second mirror
  [-5.08, -4.72, 0, 0.30, 10.75, 12.25, 'cushions'],   // cushions by the west wall
];
export const LOGIC_SOLIDS: Box[] = SOLIDS;
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
