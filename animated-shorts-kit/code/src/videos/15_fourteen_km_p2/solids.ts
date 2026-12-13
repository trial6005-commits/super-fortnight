// solid set geometry for the checkers: [x0, x1, y0, y1, z0, z1, name]
// Only walls. The pharmacy counter and the bench are furniture people stand/sit at, and the
// pharmacist works *inside* the pharmacy facade, so the building shell is not a walking solid there.
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [
  [-8.3, -3.7, 0, 3.0, -8.2, -4.6, 'house youssef'],
  [-15.0, -11.0, 0, 2.9, -8.6, -5.0, 'house neighbour 1'],
  [-0.7, 3.1, 0, 2.8, -9.0, -5.4, 'house neighbour 2'],
  [-43.7, -36.3, 0, 3.5, -2.5, 2.5, 'clinic'],
];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
