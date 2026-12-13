// solid set geometry for the checkers: [x0, x1, y0, y1, z0, z1, name]
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [
  // village houses (facades on +z)
  [-8.3, -3.7, 0, 3.0, -8.2, -4.6, 'house youssef'],
  [-15.0, -11.0, 0, 2.9, -8.6, -5.0, 'house neighbour 1'],
  [-0.7, 3.1, 0, 2.8, -9.0, -5.4, 'house neighbour 2'],
  [-21.8, -18.2, 0, 2.7, -9.4, -5.8, 'house neighbour 3'],
  // the room: back wall + two side walls (open on +z, the camera side)
  [30.4, 37.6, 0, 3.2, -2.75, -2.45, 'room back wall'],
  [30.35, 30.65, 0, 3.2, -2.6, 2.7, 'room side wall L'],
  [37.35, 37.65, 0, 3.2, -2.6, 2.7, 'room side wall R'],
  // furniture the logic checker must know about
  [36.0, 37.0, 0, 0.92, -2.33, -1.47, 'stove'],
  [32.15, 33.65, 0, 0.77, -0.85, 0.05, 'table'],
  [31.49, 32.11, 0, 0.5, -1.79, -1.21, 'chair'],
];
// the chair is furniture the grandmother sits on (her body is inside its volume), not a wall
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0 && b[6] !== 'chair');
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
