// Fix It Wrong — Rojo project generator.
// Emits game/default.project.json with the full serialized map.
// Geometry uses only Rojo-verified JSON forms (Part/Wedge/SpawnLocation
// props, PointLight, Sound, ClickDetector, Lighting effects). GUIs,
// signs, billboards and particle emitters are created at runtime by the
// Luau server/client on named anchor parts (see src/*/FIW*).
// Run: node tools/gen_project.js   (from repo root or game/)
const fs = require("fs");
const path = require("path");

let partCount = 0;
const rnd4 = (n) => Math.round(n * 10000) / 10000;
const col = (rgb) => rgb.map((v) => rnd4(v / 255));

const COL = {
  wall: [23, 63, 60], wallDark: [13, 36, 34], floor: [20, 38, 36],
  joint: [7, 18, 16], diamond: [43, 66, 62], yellow: [232, 195, 58],
  timber: [99, 66, 40], timberTop: [138, 98, 63], tinDark: [79, 107, 102],
  darkMetal: [32, 40, 38], orange: [255, 154, 60], hazard: [255, 93, 71],
  green: [95, 208, 138], black: [12, 16, 15], white: [240, 244, 242],
  slate: [38, 54, 58], cream: [232, 220, 190], mustard: [196, 160, 62],
  denim: [45, 52, 62], steel: [150, 155, 158], glassBlue: [140, 180, 190],
  shrub: [52, 110, 62], asphalt: [30, 32, 34], sidewalk: [96, 100, 100],
};
const MAT = {
  concrete: "Concrete", diamond: "DiamondPlate", wood: "Wood",
  woodPlanks: "WoodPlanks", corroded: "CorrodedMetal",
  smooth: "SmoothPlastic", neon: "Neon", glass: "Glass", grass: "Grass",
};

function props(p) {
  const out = {};
  if (p.size) out.Size = p.size;
  if (p.position) out.Position = p.position;
  if (p.orientation && p.orientation.some((v) => v !== 0)) out.Orientation = p.orientation;
  if (p.cframe) out.CFrame = p.cframe;
  if (p.material) out.Material = p.material;
  if (p.color) out.Color = col(p.color);
  if (p.anchored !== undefined) out.Anchored = p.anchored;
  if (p.collide === false) out.CanCollide = false;
  if (p.transparency) out.Transparency = p.transparency;
  if (p.shape) out.Shape = p.shape;
  if (p.castShadow === false) out.CastShadow = false;
  if (p.material === MAT.corroded) out.Reflectance = 0;
  if (p.extra) Object.assign(out, p.extra);
  return { $properties: out };
}
function inst(className, p, children) {
  const node = { $className: className };
  if (p) Object.assign(node, props(p));
  if (children) Object.assign(node, children);
  return node;
}
function part(parent, name, size, x, y, z, mat, color, opts = {}) {
  partCount++;
  parent[name] = inst(opts.wedge ? "WedgePart" : "Part", {
    size, position: [x, y, z], orientation: opts.ori, material: mat,
    color, anchored: opts.anchored !== undefined ? opts.anchored : true,
    collide: opts.collide, transparency: opts.trans, shape: opts.shape,
    castShadow: opts.castShadow, extra: opts.extra,
  }, opts.children);
  return parent[name];
}
function cyl(parent, name, h, d, x, y, z, mat, color, opts = {}) {
  return part(parent, name, [h, d, d], x, y, z, mat, color, { ...opts, shape: "Cylinder" });
}
function ball(parent, name, d, x, y, z, mat, color, opts = {}) {
  return part(parent, name, [d, d, d], x, y, z, mat, color, { ...opts, shape: "Ball" });
}
function pointLight(parent, color, brightness, range) {
  parent.Light = inst("PointLight", null, null);
  parent.Light.$properties = { Color: col(color), Brightness: brightness, Range: range, Shadows: false };
}
function clickDet(parent, dist) {
  parent.CoreTap = inst("ClickDetector", null, null);
  parent.CoreTap.$properties = { MaxActivationDistance: dist };
}

// ---------- folders ----------
const shop = { $className: "Folder" };
const shell = { $className: "Folder" };
const benchesRoot = { $className: "Folder" };
const customersRoot = { $className: "Folder" };
const propsRoot = { $className: "Folder" };
shop.Shell = shell; shop.Benches = benchesRoot;
shop.Customers = customersRoot; shop.Props = propsRoot;

// ---------- shell floor / porch / exterior ----------
part(shell, "FloorSlab", [76, 1, 48], 0, -0.5, 0, MAT.concrete, COL.floor);
part(shell, "ExteriorGround", [240, 1, 240], 0, -1.6, 30, MAT.concrete, COL.wallDark);
// sidewalk + road south of the shop
part(shell, "Sidewalk", [110, 0.5, 9], 0, -0.85, 39.5, MAT.concrete, COL.sidewalk);
part(shell, "Road", [140, 0.5, 20], 0, -1.05, 54, MAT.concrete, COL.asphalt);
part(shell, "RoadCurb", [140, 0.55, 1], 0, -0.8, 44.6, MAT.smooth, COL.yellow, { collide: false });
for (let i = -8; i <= 8; i++) {
  part(shell, "RoadDash" + (i + 9), [4, 0.1, 0.7], i * 8, -0.72, 54, MAT.smooth, COL.white, { collide: false });
}
part(shell, "PorchDeck", [24, 0.5, 12], 0, -0.25, 29, MAT.woodPlanks, COL.timber);
part(shell, "PorchBarrierBack", [24, 9, 1], 0, 4, 34.6, MAT.smooth, COL.black, { trans: 1 });
part(shell, "PorchBarrierL", [1, 9, 12], -11.6, 4, 29, MAT.smooth, COL.black, { trans: 1 });
part(shell, "PorchBarrierR", [1, 9, 12], 11.6, 4, 29, MAT.smooth, COL.black, { trans: 1 });

// walls / roof / door
part(shell, "WallNorth", [76, 14, 2], 0, 7, -23, MAT.concrete, COL.wall);
part(shell, "WallWest", [2, 14, 44], -37, 7, 0, MAT.concrete, COL.wall);
part(shell, "WallEast", [2, 14, 44], 37, 7, 0, MAT.concrete, COL.wall);
part(shell, "WallSouthL", [34, 14, 2], -21, 7, 23, MAT.concrete, COL.wall);
part(shell, "WallSouthR", [34, 14, 2], 21, 7, 23, MAT.concrete, COL.wall);
part(shell, "LintelAboveDoor", [8, 3, 2], 0, 12.5, 23, MAT.concrete, COL.wall);
part(shell, "DoorPostL", [0.8, 11, 2.4], -4.2, 5.5, 23, MAT.wood, COL.timber);
part(shell, "DoorPostR", [0.8, 11, 2.4], 4.2, 5.5, 23, MAT.wood, COL.timber);
part(shell, "DoorPanel", [7.4, 10, 0.5], -6.2, 5, 25.6, MAT.woodPlanks, COL.timberTop, { ori: [0, -52, 0] });
part(shell, "Roof", [76, 1, 48], 0, 14.5, 0, MAT.concrete, COL.wallDark);
[-18, -9, 0, 9, 18].forEach((bz, i) =>
  part(shell, "RoofBeam" + i, [72, 1, 1.6], 0, 13.7, bz, MAT.wood, COL.timber));
[-18, 18].forEach((lx, li) => {
  cyl(shell, "LampRod" + li, 3.2, 0.3, lx, 12.4, 0, MAT.corroded, COL.darkMetal, { ori: [0, 0, 90], collide: false });
  const shade = cyl(shell, "LampShade" + li, 1.6, 4, lx, 10.6, 0, MAT.corroded, COL.wallDark, { collide: false });
  shade.$properties.CastShadow = false;
  const bulb = ball(shell, "LampBulb" + li, 1, lx, 10.1, 0, MAT.neon, COL.orange, { collide: false });
  bulb.$properties.CastShadow = false;
  pointLight(bulb, COL.orange, 1.1, 22);
});
part(shell, "SkirtN", [72, 1.2, 0.4], 0, 0.6, -21.8, MAT.wood, COL.timber, { collide: false });
part(shell, "SkirtS", [72, 1.2, 0.4], 0, 0.6, 21.8, MAT.wood, COL.timber, { collide: false });
part(shell, "SkirtW", [0.4, 1.2, 44], -35.8, 0.6, 0, MAT.wood, COL.timber, { collide: false });
part(shell, "SkirtE", [0.4, 1.2, 44], 35.8, 0.6, 0, MAT.wood, COL.timber, { collide: false });
part(shell, "TrimN", [72, 0.8, 0.4], 0, 12.8, -21.8, MAT.wood, COL.timber, { collide: false });
part(shell, "TrimS", [72, 0.8, 0.4], 0, 12.8, 21.8, MAT.wood, COL.timber, { collide: false });

function addWindow(name, x, y, z, ry, w, h) {
  const g = { $className: "Folder" };
  const ori = ry ? [0, ry, 0] : undefined;
  part(g, name + "Frame", [w + 0.8, h + 0.8, 0.25], x, y, z, MAT.wood, COL.timber, { ori, collide: false });
  const glass = part(g, name + "Glass", [w, h, 0.3], x, y, z, MAT.glass, COL.glassBlue, { ori, collide: false, trans: 0.45 });
  glass.$properties.CastShadow = false;
  shell[name] = g;
}
addWindow("WinS1", -22, 9.5, 22.1, 0, 9, 3);
addWindow("WinS2", 22, 9.5, 22.1, 0, 9, 3);
addWindow("WinS3", 0, 12.4, 22.1, 0, 7, 2);
addWindow("WinW1", -36.1, 9.5, -10, 90, 9, 3);
addWindow("WinW2", -36.1, 9.5, 10, 90, 9, 3);
addWindow("WinE1", 36.1, 9.5, -10, 90, 9, 3);
addWindow("WinE2", 36.1, 9.5, 10, 90, 9, 3);

part(shell, "ShopSign", [13, 3, 0.4], 0, 10.6, -21.5, MAT.wood, COL.wallDark, { collide: false });

// posters on the north wall (server adds SurfaceGui text, faces +Z)
const posterDefs = [
  ["Poster_1", -27, COL.cream], ["Poster_2", -9, [214, 196, 150]],
  ["Poster_3", 12, COL.mustard], ["Poster_4", 28, [150, 170, 175]],
];
posterDefs.forEach(([name, px, pc], i) => {
  part(shell, name, [6.5, 3.2, 0.2], px, 8.2, -21.8, MAT.smooth, pc, { collide: false });
  part(shell, name + "Pin1", [0.3, 0.3, 0.3], px - 2.8, 9.6, -21.6, MAT.corroded, COL.darkMetal, { collide: false });
  part(shell, name + "Pin2", [0.3, 0.3, 0.3], px + 2.8, 9.6, -21.6, MAT.corroded, COL.darkMetal, { collide: false });
});

// wall clock (north-west interior)
{
  const cx = -32, cy = 10.5, cz = -21.6;
  cyl(shell, "ClockRim", 0.4, 2.8, cx, cy, cz, MAT.wood, COL.timber, { ori: [0, 90, 0], collide: false });
  cyl(shell, "ClockFace", 0.2, 2.3, cx, cy, cz + 0.15, MAT.smooth, COL.cream, { ori: [0, 90, 0], collide: false });
  const hourA = (4.9 / 12) * Math.PI * 2; // ~4:55
  const minA = (55 / 60) * Math.PI * 2;
  const hand = (nm, ang, len) => {
    const dx = Math.sin(ang), dy = Math.cos(ang);
    part(shell, nm, [len, 0.18, 0.1], cx + dx * len * 0.32, cy + dy * len * 0.32, cz + 0.32,
      MAT.smooth, COL.black, { ori: [0, 0, -ang * 180 / Math.PI], collide: false });
  };
  hand("ClockHourHand", hourA, 0.9);
  hand("ClockMinuteHand", minA, 1.3);
}

// floor craft
let fj = 0;
for (let gx = -32; gx <= 32; gx += 8) part(shell, "FloorJointX" + (fj++), [0.35, 0.06, 44], gx, 0.03, 0, MAT.concrete, COL.joint, { collide: false });
fj = 0;
for (let gz = -16; gz <= 16; gz += 8) part(shell, "FloorJointZ" + (fj++), [72, 0.06, 0.35], 0, 0.03, gz, MAT.concrete, COL.joint, { collide: false });
part(shell, "AislePlate", [68, 0.12, 11], 0, 0.06, 0, MAT.diamond, COL.diamond, { collide: false });
part(shell, "AisleEdgeN", [68, 0.16, 0.6], 0, 0.08, -5.3, MAT.smooth, COL.yellow, { collide: false });
part(shell, "AisleEdgeS", [68, 0.16, 0.6], 0, 0.08, 5.3, MAT.smooth, COL.yellow, { collide: false });
part(shell, "DrainChannel", [70, 0.08, 0.8], 0, 0.04, -20.4, MAT.concrete, COL.joint, { collide: false });
for (let i = 0, gx = -32; gx <= 32; gx += 8, i++) {
  part(shell, "DrainGrate" + i, [2.2, 0.1, 0.6], gx, 0.07, -20.4, MAT.corroded, COL.darkMetal, { collide: false });
}
for (let i = 1; i <= 3; i++) {
  const ang = i % 2 === 0 ? 45 : -45;
  part(shell, "DoorChevron" + i, [3.2, 0.1, 0.8], -2 + i * 2, 0.06, 20.6, MAT.smooth, COL.yellow, { ori: [0, ang, 0], collide: false });
}

// string lights: two sagging rows (emissive bulbs + wire segments)
[-10, 10].forEach((sz, row) => {
  let prev = null;
  for (let i = 0; i <= 16; i++) {
    const x = -32 + i * 4;
    const y = 11 + 1.3 * Math.pow(x / 32, 2);
    const bulb = ball(shell, "StringBulb" + row + "_" + i, 0.45, x, y - 0.35, sz, MAT.neon, COL.orange, { collide: false });
    bulb.$properties.CastShadow = false;
    if (prev) {
      const mx = (x + prev.x) / 2, my = (y + prev.y) / 2;
      const len = Math.hypot(x - prev.x, y - prev.y);
      const ang = Math.atan2(y - prev.y, x - prev.x) * 180 / Math.PI;
      part(shell, "StringWire" + row + "_" + i, [len, 0.08, 0.08], mx, my, sz, MAT.smooth, COL.black, { ori: [0, 0, ang], collide: false });
    }
    prev = { x, y };
  }
});

// ceiling fan (server spins the model around FanHub)
{
  const fan = { $className: "Model" };
  cyl(fan, "FanRod", 1.8, 0.35, 0, 13.4, 0, MAT.corroded, COL.darkMetal, { ori: [0, 0, 90], collide: false });
  cyl(fan, "FanHub", 0.8, 1.5, 0, 12.3, 0, MAT.corroded, COL.darkMetal, { ori: [0, 0, 90], collide: false });
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2 + Math.PI / 4;
    const bx = Math.cos(a) * 2.4, bz = Math.sin(a) * 2.4;
    part(fan, "FanBlade" + i, [3.6, 0.12, 1], bx, 12.2, bz, MAT.wood, COL.timberTop,
      { ori: [0, -a * 180 / Math.PI, 0], collide: false });
  }
  shell.CeilingFan = fan;
}

// fallback spawn for 7th+ player
{
  const sp = inst("SpawnLocation", {
    size: [5, 0.4, 5], position: [0, 0.2, 18], material: MAT.diamond,
    color: COL.diamond, anchored: true, extra: { Neutral: true, Transparency: 0.35, Duration: 0 },
  });
  shell.FallbackSpawn = sp;
}

// streetlamps + planters + chalkboard on the porch
function streetLamp(sx, s) {
  const g = { $className: "Folder" };
  cyl(g, "Pole", 10, 0.45, sx, 4, 31, MAT.corroded, COL.darkMetal, {});
  part(g, "Arm", [4, 0.35, 0.35], sx - s * 1.8, 8.9, 31, MAT.corroded, COL.darkMetal, { collide: false });
  const bulb = ball(g, "Bulb", 1.2, sx - s * 3.4, 8.6, 31, MAT.neon, COL.orange, { collide: false });
  pointLight(bulb, COL.orange, 1.2, 20);
  propsRoot["StreetLamp" + (s > 0 ? "R" : "L")] = g;
}
streetLamp(14, 1); streetLamp(-14, -1);
[-8, 8].forEach((px, pi) => {
  part(propsRoot, "Planter" + pi, [4.4, 1, 1.3], px, 0.5, 31.5, MAT.wood, COL.timber);
  for (let i = -1; i <= 1; i++) {
    ball(propsRoot, "Shrub" + pi + "_" + (i + 1), 1.5, px + i * 1.5, 1.6, 31.5, MAT.grass, COL.shrub, { collide: false });
  }
});
{
  // server adds the SurfaceGui text to the part named Chalkboard (faces +Z)
  part(propsRoot, "Chalkboard", [5.4, 3.2, 0.25], -8, 2.4, 30, MAT.wood, [44, 54, 50], { ori: [-8, 0, 0], collide: false });
  part(propsRoot, "ChalkLegL", [0.3, 2.2, 0.3], -10.2, 1, 29.6, MAT.wood, COL.timber, { collide: false });
  part(propsRoot, "ChalkLegR", [0.3, 2.2, 0.3], -5.8, 1, 29.6, MAT.wood, COL.timber, { collide: false });
}

// cones (chase loop markers), crates, barrels, tires
function cone(x, z, idx) {
  const g = { $className: "Folder" };
  part(g, "Base", [1.5, 0.25, 1.5], x, 0.13, z, MAT.smooth, COL.hazard);
  cyl(g, "Body", 2.0, 1.1, x, 1.25, z, MAT.smooth, COL.hazard, { ori: [0, 0, 90] });
  cyl(g, "Stripe", 0.45, 1.18, x, 1.4, z, MAT.smooth, COL.white, { ori: [0, 0, 90], collide: false });
  ball(g, "Top", 0.6, x, 2.4, z, MAT.smooth, COL.hazard, { collide: false });
  propsRoot["TrafficCone" + idx] = g;
}
[[-26, -7.6], [0, -7.8], [26, -7.6], [-26, 7.6], [0, 7.8], [26, 7.6]].forEach((c, i) => cone(c[0], c[1], i));
{
  let ci = 0;
  [[-33, -18, 0], [-33, -18, 2.4], [-33, -15.4, 0]].forEach(([x, z, y], i) => {
    part(propsRoot, "Crate" + (ci++), [2.4, 2.4, 2.4], x, 1.2 + y, z, MAT.woodPlanks, COL.timberTop, { ori: [0, i * 14, 0] });
  });
  [[-33.5, 18], [-31.4, 18.6]].forEach(([x, z], i) => {
    cyl(propsRoot, "Barrel" + i, 3, 1.9, x, 1.5, z, MAT.corroded, COL.tinDark, { ori: [0, 0, 90] });
    cyl(propsRoot, "BarrelRing" + i, 0.3, 2.02, x, 2.2, z, MAT.corroded, COL.darkMetal, { ori: [0, 0, 90], collide: false });
  });
  [[33, 18], [33, 15.8]].forEach(([x, z], i) => {
    cyl(propsRoot, "Tire" + i, 0.8, 2.4, x, 0.4 + i * 0.85, z, MAT.smooth, COL.black, { ori: [0, 0, 90] });
  });
}

// ---------- benches ----------
const BENCH_TOP_Y = 3.2;
const machineTints = [[127, 163, 160], [150, 140, 110], [110, 140, 150], [140, 120, 130]];
const shirtColors = [[180, 90, 70], [70, 110, 170], [90, 150, 90], [170, 140, 60], [130, 90, 160], [80, 160, 160]];
const skinColors = [[240, 200, 160], [200, 150, 105], [150, 100, 65], [110, 72, 45], [245, 215, 180], [170, 120, 80]];
const CORE_DEFS = [
  { name: "Cracked", color: COL.hazard, x: -3.6 },
  { name: "Standard", color: COL.yellow, x: 0 },
  { name: "Correct", color: COL.green, x: 3.6 },
];

function buildMachine(bf, bx, bz, s, tint) {
  const machine = { $className: "Model" };
  const L = (x, y, z) => [bx + (s === 1 ? x : -x), BENCH_TOP_Y + y, bz + (s === 1 ? z : -z)];
  const O = (o) => [o[0], o[1] + (s === 1 ? 0 : 180), o[2]];
  const lp = (name, size, lx, ly, lz, mat, color, opts = {}) => {
    const [x, y, z] = L(lx, ly, lz);
    return part(machine, name, size, x, y, z, mat, color, { ...opts, ori: O(opts.ori || [0, 0, 0]) });
  };
  const body = lp("Body", [4.2, 3, 3.2], 0, 1.5, 0, MAT.corroded, tint, {
    children: {
      Sfx: (() => { const n = inst("Sound", null, null); n.$properties = { Volume: 0.6, SoundId: "" }; return n; })(),
      MachineTap: (() => { const n = inst("ClickDetector", null, null); n.$properties = { MaxActivationDistance: 20 }; return n; })(),
    },
  });
  lp("Belly", [3.2, 1.7, 0.18], 0, 1.0, 1.62, MAT.smooth, COL.tinDark);
  [-0.85, 0.85].forEach((ex, i) =>
    lp("Eye" + (i + 1), [0.22, 0.72, 0.72], ex, 2.3, 1.62, MAT.smooth, COL.black, { ori: [0, 90, 0], collide: false }));
  for (let i = 1; i <= 3; i++)
    lp("Grille" + i, [2.2, 0.16, 0.1], 0, 0.5 + i * 0.28, 1.74, MAT.smooth, COL.black, { collide: false });
  lp("SocketFrame", [1.7, 1.7, 0.22], 0, 1.62, 1.7, MAT.smooth, COL.black, { collide: false });
  const glow = lp("SocketGlow", [1.25, 1.25, 0.12], 0, 1.62, 1.84, MAT.neon, COL.orange, { trans: 0.55, collide: false });
  glow.$properties.CastShadow = false;
  const seat = lp("SeatCore", [1.15, 1.15, 0.55], 0, 1.62, 2.0, MAT.neon, [160, 160, 160], { trans: 1, collide: false });
  seat.$properties.CastShadow = false;
  lp("Neck", [1.0, 1.5, 1.5], 0, 3.35, 0, MAT.corroded, COL.tinDark, { ori: [0, 0, 90] });
  // status lamp at the front corner (server recolours by state)
  lp("LampPole", [0.8, 0.25, 0.25], 1.7, 3.4, 1.3, MAT.corroded, COL.darkMetal, { ori: [0, 0, 90], collide: false });
  const sl = lp("StatusLamp", [0.7, 0.7, 0.7], 1.7, 4.05, 1.3, MAT.neon, [120, 110, 60], { shape: "Ball", collide: false });
  sl.$properties.CastShadow = false;
  // corner rivets on the front face
  [[-1.8, 2.7], [1.8, 2.7], [-1.8, 0.35], [1.8, 0.35]].forEach(([rx, ry], i) =>
    lp("Rivet" + i, [0.14, 0.3, 0.3], rx, ry, 1.62, MAT.corroded, COL.darkMetal, { ori: [0, 90, 0], collide: false }));
  // folded legs (server deploys them sideways while bolting)
  [[-1.55, 1.05], [1.55, 1.05], [-1.55, -1.05], [1.55, -1.05]].forEach(([lx, lz], i) =>
    lp("Leg" + (i + 1), [0.4, 1.7, 0.4], lx, 1.5, lz, MAT.corroded, COL.darkMetal, { trans: 1, collide: false }));
  lp("Cable", [1.8, 0.22, 0.22], -1.9, 0.6, -1.2, MAT.smooth, COL.black, { ori: [0, 0, 48], collide: false });

  const toppers = { $className: "Folder" };
  const tp = (folder, name, size, lx, ly, lz, mat, color, opts = {}) => {
    const [x, y, z] = L(lx, ly, lz);
    const t = opts.trans !== undefined ? opts.trans : (opts.kind === "Toaster" ? 0 : 1);
    return part(folder, name, size, x, y, z, mat, color, { ...opts, trans: t, ori: O(opts.ori || [0, 0, 0]) });
  };
  const tc = (folder, name, h, d, lx, ly, lz, mat, color, opts = {}) => {
    const [x, y, z] = L(lx, ly, lz);
    const t = opts.trans !== undefined ? opts.trans : (opts.kind === "Toaster" ? 0 : 1);
    return part(folder, name, [h, d, d], x, y, z, mat, color, { ...opts, shape: "Cylinder", trans: t, ori: O(opts.ori || [0, 0, 90]) });
  };
  // Toaster (shown in Edit view)
  const kT = { $className: "Folder" };
  tp(kT, "TopperToasterBody", [2.8, 0.85, 2.0], 0, 4.25, 0, MAT.corroded, COL.tinDark, { kind: "Toaster" });
  tp(kT, "Slot1", [1.9, 0.22, 0.45], 0, 4.72, -0.5, MAT.smooth, COL.black, { kind: "Toaster", collide: false });
  tp(kT, "Slot2", [1.9, 0.22, 0.45], 0, 4.72, 0.5, MAT.smooth, COL.black, { kind: "Toaster", collide: false });
  tp(kT, "Lever", [0.3, 0.9, 0.3], 1.55, 4.3, 0, MAT.smooth, COL.hazard, { kind: "Toaster", collide: false });
  toppers.Toaster = kT;
  // Kettle
  const kK = { $className: "Folder" };
  tc(kK, "TopperKettleBody", 1.3, 1.8, 0, 4.4, 0, MAT.corroded, COL.tinDark, {});
  tc(kK, "KettleLid", 0.4, 0.9, 0, 5.15, 0, MAT.smooth, COL.black, {});
  tp(kK, "Spout", [1.5, 0.9, 0.9], 1.45, 4.35, 0.2, MAT.corroded, COL.tinDark, { wedge: true, ori: [0, 0, -18] });
  tp(kK, "HandleL", [0.25, 1.4, 0.25], -1.25, 4.6, 0, MAT.smooth, COL.black, { collide: false });
  tp(kK, "HandleTop", [0.25, 0.25, 0.25], -1.25, 5.3, 0, MAT.smooth, COL.black, { collide: false });
  toppers.Kettle = kK;
  // Radio
  const kR = { $className: "Folder" };
  tp(kR, "TopperRadioBody", [3.1, 1.5, 1.7], 0, 4.35, 0, MAT.wood, COL.timberTop, {});
  tc(kR, "Dial", 0.3, 0.95, 0.9, 4.35, 0.92, MAT.smooth, COL.yellow, { ori: [0, 90, 0], collide: false });
  tc(kR, "Antenna", 2.6, 0.14, -1.5, 5.9, -0.4, MAT.corroded, COL.darkMetal, { ori: [0, 0, 38], collide: false });
  ball(kR, "AntennaTip", 0.4, ...L(-2.35, 6.85, -0.4), MAT.smooth, COL.hazard, { collide: false, trans: 1 });
  toppers.Radio = kR;
  // Fan
  const kF = { $className: "Folder" };
  tc(kF, "FanPost", 1.1, 0.5, 0, 4.1, -0.4, MAT.corroded, COL.tinDark, {});
  tc(kF, "FanHub", 0.5, 1.0, 0, 5.1, 0.5, MAT.smooth, COL.hazard, { ori: [0, 90, 0], collide: false });
  for (let i = 1; i <= 3; i++) {
    const a = (i - 1) * (Math.PI * 2 / 3);
    tp(kF, "Blade" + i, [0.55, 1.5, 0.1], Math.sin(a) * 0.75, 5.1 + Math.cos(a) * 0.75, 0.62, MAT.smooth, COL.white, { ori: [0, 0, -a * 180 / Math.PI], collide: false });
  }
  tp(kF, "GuardTop", [2.6, 0.18, 0.12], 0, 6.35, 0.62, MAT.corroded, COL.darkMetal, { collide: false });
  tp(kF, "GuardBottom", [2.6, 0.18, 0.12], 0, 3.85, 0.62, MAT.corroded, COL.darkMetal, { collide: false });
  toppers.Fan = kF;

  machine.Toppers = toppers;
  bf.Machine = machine;
  return machine;
}

function buildCustomer(idx, spotX, spotZ, flip, shirt, skin) {
  const cust = { $className: "Model" };
  const ci = idx - 1;
  const W = (lx, ly, lz) => [spotX + lx, ly, spotZ + (flip ? -lz : lz)];
  const cp = (name, size, lx, ly, lz, mat, color, opts = {}) => {
    const [x, y, z] = W(lx, ly, lz);
    return part(cust, name, size, x, y, z, mat, color, { ...opts, anchored: true, collide: false });
  };
  cp("ShoeL", [0.55, 0.35, 0.95], -0.35, 0.18, 0.12, MAT.smooth, COL.black);
  cp("ShoeR", [0.55, 0.35, 0.95], 0.35, 0.18, 0.12, MAT.smooth, COL.black);
  cp("LegL", [0.6, 1.15, 0.62], -0.35, 0.95, 0, MAT.smooth, COL.denim);
  cp("LegR", [0.6, 1.15, 0.62], 0.35, 0.95, 0, MAT.smooth, COL.denim);
  cp("Torso", [1.75, 1.55, 0.9], 0, 2.3, 0, MAT.smooth, shirt);
  cp("ArmL", [0.45, 1.5, 0.45], -1.18, 2.15, 0, MAT.smooth, shirt, { ori: [0, 0, 10] });
  cp("ArmR", [0.45, 1.5, 0.45], 1.18, 2.15, 0, MAT.smooth, shirt, { ori: [0, 0, -10] });
  cp("HandL", [0.42, 0.4, 0.42], -1.32, 1.32, 0, MAT.smooth, skin);
  cp("HandR", [0.42, 0.4, 0.42], 1.32, 1.32, 0, MAT.smooth, skin);
  cp("Head", [1.12, 1.05, 1.0], 0, 3.62, 0, MAT.smooth, skin);
  cp("Hair", [1.28, 0.38, 1.16], 0, 4.22, -0.04, MAT.smooth, [52, 38, 28]);
  const hatKind = ci % 3;
  if (hatKind === 0) {
    cp("CapTop", [1.3, 0.3, 1.18], 0, 4.3, -0.05, MAT.smooth, COL.hazard);
    cp("CapBrim", [1.28, 0.14, 0.75], 0, 4.08, 0.68, MAT.smooth, COL.hazard);
  } else if (hatKind === 1) {
    cyl(cust, "HatTop", 0.9, 0.95, ...W(0, 4.62, -0.02), MAT.smooth, COL.black, { ori: [0, 0, 90], collide: false });
    cyl(cust, "HatBrim", 0.14, 1.7, ...W(0, 4.2, -0.02), MAT.smooth, COL.black, { ori: [0, 0, 90], collide: false });
  } else {
    cyl(cust, "Scarf", 0.5, 1.35, ...W(0, 3.08, 0), MAT.smooth, COL.mustard, { ori: [0, 0, 90], collide: false });
    cp("ScarfTail", [0.4, 0.9, 0.18], 0.55, 2.6, 0.5, MAT.smooth, COL.mustard);
  }
  cp("EyeL", [0.17, 0.24, 0.06], -0.28, 3.68, 0.52, MAT.smooth, COL.black);
  cp("EyeR", [0.17, 0.24, 0.06], 0.28, 3.68, 0.52, MAT.smooth, COL.black);
  cp("Mouth", [0.42, 0.09, 0.06], 0, 3.28, 0.52, MAT.smooth, COL.black);
  // name tag anchor (server adds the BillboardGui at runtime)
  const tagAnchor = cp("NameTagAnchor", [0.2, 0.2, 0.2], 0, 5.1, 0, MAT.smooth, COL.black, { trans: 1, collide: false });
  tagAnchor.$className = "Part";
  customersRoot["Customer" + idx] = cust;
  return cust;
}

let benchIndex = 0;
for (let row = 0; row < 2; row++) {
  const isNorth = row === 0;
  const s = isNorth ? -1 : 1; // direction from bench centre toward the player
  const benchZ = isNorth ? -16 : 16;
  const playerZ = benchZ + s * 3.6;
  const customerZ = benchZ - s * 4.5;
  [-24, 0, 24].forEach((bx) => {
    benchIndex++;
    const bf = { $className: "Folder" };
    // zoned floor mat with hazard border
    part(bf, "ZoneMat", [13.5, 0.08, 11], bx, 0.04, benchZ, MAT.smooth, COL.slate, { collide: false });
    part(bf, "ZoneMatEdgeA", [13.5, 0.1, 0.4], bx, 0.06, benchZ - s * 5.3, MAT.smooth, COL.yellow, { collide: false });
    part(bf, "ZoneMatEdgeB", [13.5, 0.1, 0.4], bx, 0.06, benchZ + s * 5.3, MAT.smooth, COL.yellow, { collide: false });
    for (let i = 1; i <= 4; i++) {
      part(bf, "Duckboard" + i, [13, 0.18, 1.1], bx, 0.09, benchZ + (i - 2.5) * 1.5, MAT.woodPlanks, COL.timber, { collide: false });
    }
    part(bf, "BenchBody", [12, 2.8, 5], bx, 1.4, benchZ, MAT.wood, COL.timber);
    part(bf, "BenchTop", [12.6, 0.4, 5.6], bx, BENCH_TOP_Y - 0.2, benchZ, MAT.woodPlanks, COL.timberTop);
    part(bf, "DrawerLine1", [10.5, 0.18, 0.12], bx, 2.0, benchZ + s * 2.56, MAT.smooth, COL.wallDark, { collide: false });
    part(bf, "DrawerLine2", [10.5, 0.18, 0.12], bx, 1.0, benchZ + s * 2.56, MAT.smooth, COL.wallDark, { collide: false });
    part(bf, "CabinetDoorL", [2.4, 1.7, 0.14], bx - 2.6, 1.55, benchZ + s * 2.54, MAT.woodPlanks, COL.timberTop, { collide: false });
    part(bf, "CabinetDoorR", [2.4, 1.7, 0.14], bx + 2.6, 1.55, benchZ + s * 2.54, MAT.woodPlanks, COL.timberTop, { collide: false });
    part(bf, "BenchSign", [6, 1.2, 0.2], bx, 1.9, benchZ + s * 2.62, MAT.smooth, COL.wallDark, { collide: false });
    part(bf, "PadBase", [4.9, 0.15, 4.9], bx, 0.08, playerZ, MAT.smooth, COL.yellow, { collide: false });
    part(bf, "SpawnPad", [4.2, 0.35, 4.2], bx, 0.32, playerZ, MAT.diamond, COL.diamond);
    // pegboard backdrop with hanging tool silhouettes (player-facing side)
    const boardZ = benchZ - s * 2.35;
    part(bf, "Pegboard", [10, 3, 0.25], bx, BENCH_TOP_Y + 1.5, boardZ, MAT.wood, [70, 50, 34]);
    [-3.2, 0, 3.2].forEach((ox, i) => {
      part(bf, "PegTool" + i, [0.5, 1.7, 0.16], bx + ox, BENCH_TOP_Y + 1.7, boardZ + s * 0.22, MAT.corroded, COL.darkMetal, { collide: false });
      part(bf, "PegToolGrip" + i, [0.65, 0.5, 0.2], bx + ox, BENCH_TOP_Y + 2.55, boardZ + s * 0.22, MAT.wood, COL.timber, { collide: false });
    });
    buildMachine(bf, bx, benchZ, s === 1 ? 1 : -1, machineTints[(benchIndex - 1) % 4]);
    // cores in trays on the player edge (clear of the machine belly)
    const cores = { $className: "Folder" };
    const coreZ = benchZ + s * 2.3;
    CORE_DEFS.forEach((cdef) => {
      part(bf, "Tray_" + cdef.name, [1.7, 0.25, 1.7], bx + cdef.x, BENCH_TOP_Y + 0.12, coreZ, MAT.smooth, cdef.color);
      const coreNode = part(cores, "Core_" + cdef.name, [1.15, 1.15, 1.15], bx + cdef.x, BENCH_TOP_Y + 0.68, coreZ, MAT.neon, cdef.color, { collide: false });
      coreNode.$properties.CastShadow = false;
      clickDet(coreNode, 18);
      cyl(cores, "CoreCap_" + cdef.name, 0.35, 0.7, bx + cdef.x, BENCH_TOP_Y + 1.38, coreZ, MAT.corroded, COL.darkMetal, { ori: [0, 0, 90], collide: false });
      if (cdef.name === "Cracked") {
        for (let i = 1; i <= 2; i++) {
          part(cores, "CrackStripe" + i, [1.22, 0.16, 0.3], bx + cdef.x, BENCH_TOP_Y + 0.68 + (i - 1.5) * 0.45, coreZ, MAT.smooth, COL.black, { ori: [0, 0, i * 24], collide: false });
        }
      }
    });
    bf.Cores = cores;
    // bench lamp (warm practical, shadows off for mobile perf)
    const lampX = bx + 5.1, lampZ = benchZ + s * 1.9;
    cyl(bf, "LampBase", 0.35, 1.0, lampX, BENCH_TOP_Y + 0.18, lampZ, MAT.corroded, COL.darkMetal, { ori: [0, 0, 90], collide: false });
    part(bf, "LampArm", [0.25, 2.5, 0.25], lampX - 0.35, BENCH_TOP_Y + 1.45, lampZ, MAT.corroded, COL.darkMetal, { ori: [0, 0, 16], collide: false });
    cyl(bf, "LampShade", 0.8, 1.9, lampX - 0.85, BENCH_TOP_Y + 2.55, lampZ, MAT.corroded, COL.wallDark, { ori: [0, 0, 90], collide: false });
    const bulb = ball(bf, "LampBulb", 0.55, lampX - 0.85, BENCH_TOP_Y + 2.1, lampZ, MAT.neon, COL.orange, { collide: false });
    bulb.$properties.CastShadow = false;
    pointLight(bulb, COL.orange, 0.9, 11);
    // stool beside the spawn pad
    const stoolX = bx + 4.9;
    [[-0.7, -0.7], [0.7, -0.7], [0, 0.8]].forEach(([ox, oz], i) =>
      cyl(bf, "StoolLeg" + i, 1.5, 0.28, stoolX + ox, 0.75, playerZ + oz, MAT.wood, COL.timber, { ori: [0, 0, 90], collide: false }));
    cyl(bf, "StoolSeat", 0.35, 2.2, stoolX, 1.62, playerZ, MAT.woodPlanks, COL.timberTop, { ori: [0, 0, 90] });
    // spare wrench prop (server tints it by owned skin)
    part(bf, "WrenchPropHandle", [1.9, 0.16, 0.42], bx - 4.9, BENCH_TOP_Y + 0.12, coreZ, MAT.corroded, COL.steel, { ori: [0, 28, 0], collide: false });
    cyl(bf, "WrenchPropHead", 0.18, 0.85, bx - 4.05, BENCH_TOP_Y + 0.14, coreZ - 0.5, MAT.corroded, COL.steel, { ori: [0, 0, 90], collide: false });
    benchesRoot["Bench" + benchIndex] = bf;
    buildCustomer(benchIndex, bx, customerZ, benchZ > 0, shirtColors[benchIndex - 1], skinColors[benchIndex - 1]);
  });
}

// ---------- services ----------
const lightingEffects = {
  ShopAtmosphere: (() => { const n = inst("Atmosphere", null, null); n.$properties = { Density: 0.12, Offset: 0, Color: col([120, 150, 145]), Decay: col([40, 70, 66]), Glare: 0, Haze: 0.4 }; return n; })(),
  ShopBloom: (() => { const n = inst("BloomEffect", null, null); n.$properties = { Intensity: 0.3, Size: 24, Threshold: 1.6 }; return n; })(),
  ShopGrade: (() => { const n = inst("ColorCorrectionEffect", null, null); n.$properties = { Saturation: -0.04, Contrast: 0.04, Brightness: 0, TintColor: col([255, 240, 220]) }; return n; })(),
  ShopRays: (() => { const n = inst("SunRaysEffect", null, null); n.$properties = { Intensity: 0.04, Spread: 0.7 }; return n; })(),
};
const fiwFolder = { $className: "Folder", Config: { $path: "src/shared/Config.luau" } };
["FitPart", "StateSync", "ShopRequest", "Notify", "ShopAction"].forEach((r) => {
  fiwFolder[r] = { $className: "RemoteEvent" };
});

const project = {
  name: "FixItWrong",
  tree: {
    $className: "DataModel",
    Workspace: { $className: "Workspace", $properties: { FilteringEnabled: true }, FixItWrongShop: shop },
    Lighting: {
      $className: "Lighting",
      $properties: {
        ClockTime: 18.6, Brightness: 2, GlobalShadows: true,
        Ambient: col([36, 52, 48]), OutdoorAmbient: col([50, 62, 70]),
        EnvironmentSpecularScale: 0.35, FogEnd: 220,
      },
      ...lightingEffects,
    },
    ReplicatedFirst: { $className: "ReplicatedFirst" },
    ReplicatedStorage: { $className: "ReplicatedStorage", FIW: fiwFolder },
    ServerScriptService: {
      $className: "ServerScriptService",
      FIWServer: { $path: "src/server/FIWServer.server.luau" },
    },
    ServerStorage: { $className: "ServerStorage" },
    StarterGui: {
      $className: "StarterGui",
      FIWClient: { $path: "src/client/FIWClient.client.luau" },
    },
    StarterPack: {
      $className: "StarterPack",
      Wrench: {
        $className: "Tool",
        $properties: { CanBeDropped: false, RequiresHandle: true },
        Handle: inst("Part", { size: [0.4, 1.7, 0.4], material: MAT.corroded, color: COL.steel, anchored: false, collide: false }),
        Head: inst("Part", { size: [0.9, 0.22, 0.9], material: MAT.corroded, color: COL.steel, anchored: false, collide: false, ori: [0, 0, 90] }),
      },
    },
    StarterPlayer: {
      $className: "StarterPlayer",
      StarterPlayerScripts: { $className: "StarterPlayerScripts" },
      StarterCharacterScripts: { $className: "StarterCharacterScripts" },
    },
    SoundService: { $className: "SoundService", $properties: { RespectFilteringEnabled: true } },
    Teams: { $className: "Teams" },
  },
};

const outPath = path.join(__dirname, "..", "default.project.json");
fs.writeFileSync(outPath, JSON.stringify(project, null, 2) + "\n");
console.log("wrote", outPath, "| parts:", partCount);
