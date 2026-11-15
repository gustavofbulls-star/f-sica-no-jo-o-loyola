// Builds collision sets from the map data (no three.js; also used by the offline layout tool).
import { Physics } from "./collision";
import type { MapData } from "./mapData";
import { BASES, BUNKERS } from "./layout";

export function buildPhysics(map: MapData, bunkers = true) {
  const H = map.header;
  const [bx0, bz0, bx1, bz1] = H.bounds;
  const move: number[] = Array.from(map.colliders);
  const ray: number[] = [];
  // every architecture box is solid for paint and line of sight
  const B = map.boxes;
  for (let i = 0; i < B.length; i += 7) ray.push(B[i]!, B[i + 1]!, B[i + 2]!, B[i + 3]!, B[i + 4]!, B[i + 5]!);
  for (let i = 0; i < move.length; i++) ray.push(move[i]!);
  // raised floors behave as solid slabs
  for (const f of H.floors) if (f[4] > 0.05 && f[2] - f[0] < 100) move.push(f[0], f[4] - 0.12, f[1], f[2], f[4], f[3]);
  // stairs/ramps as stepped boxes for paint rays
  for (const s of H.slopes) {
    const n = 8, lo = Math.min(s[5], s[6]);
    for (let k = 0; k < n; k++) {
      const a0 = k / n, a1 = (k + 1) / n, h = s[5] + (s[6] - s[5]) * ((s[6] > s[5] ? a1 : a0));
      if (s[4] === 1) ray.push(s[0], lo - 0.02, s[1] + (s[3] - s[1]) * a0, s[2], h, s[1] + (s[3] - s[1]) * a1);
      else ray.push(s[0] + (s[2] - s[0]) * a0, lo - 0.02, s[1], s[0] + (s[2] - s[0]) * a1, h, s[3]);
    }
  }
  // arena boundary (net fence)
  const T = 0.3, HH = 8;
  const fence = [
    [bx0 - T, 0, bz0 - T, bx1 + T, HH, bz0],
    [bx0 - T, 0, bz1, bx1 + T, HH, bz1 + T],
    [bx0 - T, 0, bz0, bx0, HH, bz1],
    [bx1, 0, bz0, bx1 + T, HH, bz1],
  ];
  for (const f of fence) { move.push(...f); ray.push(...f); }
  // base furniture
  for (const b of BASES) {
    const [ax, az] = b.ammo, y = b.floorY;
    const ab = [ax - 0.45, y, az - 0.45, ax + 0.45, y + 0.8, az + 0.45];
    move.push(...ab); ray.push(...ab);
  }
  for (const k of bunkers ? BUNKERS : []) {
    const bb = [k.x - k.hx, 0, k.z - k.hz, k.x + k.hx, k.h, k.z + k.hz];
    move.push(...bb); ray.push(...bb);
  }
  return new Physics(move, ray, H.floors, H.slopes, [bx0, bz0, bx1, bz1]);
}
