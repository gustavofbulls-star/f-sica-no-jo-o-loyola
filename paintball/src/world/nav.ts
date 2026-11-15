// Layered 2.5D navigation grid (0.5 m cells) + A*. Built once when the arena loads.
import type { Physics } from "./collision";

const CS = 0.5;
const L = 3; // max layers per cell

export class NavGrid {
  x0: number; z0: number; w: number; h: number;
  hgt: Float32Array; // NaN = no node
  all: number[] = [];
  private g: Float32Array; private f: Float32Array; private par: Int32Array; private gen: Uint32Array; private closed: Uint32Array; private genId = 1;
  private heap: Int32Array; private heapN = 0;

  constructor(private phys: Physics, bounds: [number, number, number, number]) {
    this.x0 = bounds[0]; this.z0 = bounds[1];
    this.w = Math.ceil((bounds[2] - bounds[0]) / CS);
    this.h = Math.ceil((bounds[3] - bounds[1]) / CS);
    const N = this.w * this.h * L;
    this.hgt = new Float32Array(N).fill(NaN);
    this.g = new Float32Array(N); this.f = new Float32Array(N); this.par = new Int32Array(N);
    this.gen = new Uint32Array(N); this.closed = new Uint32Array(N);
    this.heap = new Int32Array(N);
    this.build();
  }

  cx(c: number) { return this.x0 + (c % this.w + 0.5) * CS; }
  cz(c: number) { return this.z0 + (Math.floor(c / this.w) + 0.5) * CS; }
  nodeX(n: number) { return this.cx(Math.floor(n / L)); }
  nodeZ(n: number) { return this.cz(Math.floor(n / L)); }
  nodeY(n: number) { return this.hgt[n]!; }

  private build() {
    const p = this.phys;
    for (let iz = 0; iz < this.h; iz++) for (let ix = 0; ix < this.w; ix++) {
      const c = iz * this.w + ix, x = this.cx(c), z = this.cz(c);
      const cand: number[] = [];
      for (const f of p.floors) if (x >= f[0] && x <= f[2] && z >= f[1] && z <= f[3]) cand.push(f[4]);
      for (const s of p.slopes) {
        if (x < s[0] || x > s[2] || z < s[1] || z > s[3]) continue;
        const a = s[4] === 1 ? (z - s[1]) / (s[3] - s[1]) : (x - s[0]) / (s[2] - s[0]);
        cand.push(s[5] + (s[6] - s[5]) * a);
      }
      cand.sort((a, b) => a - b);
      let k = 0, last = -99;
      for (const hc of cand) {
        if (hc - last < 0.25 || k >= L) continue;
        const gy = p.groundAt(x, z, hc, 0.2);
        if (Math.abs(gy - hc) > 0.12) continue;
        if (p.blocked(x, gy, z, 0.3, 1.6)) continue;
        this.hgt[c * L + k] = gy; k++; last = hc;
        this.all.push(c * L + k - 1);
      }
    }
  }

  nearest(x: number, y: number, z: number, maxR = 6): number {
    const ix = Math.floor((x - this.x0) / CS), iz = Math.floor((z - this.z0) / CS);
    let best = -1, bd = Infinity;
    for (let r = 0; r <= maxR && best < 0; r++) {
      for (let dz = -r; dz <= r; dz++) for (let dx = -r; dx <= r; dx++) {
        if (Math.max(Math.abs(dx), Math.abs(dz)) !== r) continue;
        const jx = ix + dx, jz = iz + dz;
        if (jx < 0 || jz < 0 || jx >= this.w || jz >= this.h) continue;
        const c = jz * this.w + jx;
        for (let l = 0; l < L; l++) {
          const hy = this.hgt[c * L + l]!;
          if (Number.isNaN(hy)) continue;
          const d = Math.abs(hy - y) * 3 + Math.hypot(dx, dz);
          if (d < bd && Math.abs(hy - y) < 2.2) { bd = d; best = c * L + l; }
        }
      }
    }
    return best;
  }

  private layerAt(c: number, y: number, tol = 0.55): number {
    for (let l = 0; l < L; l++) {
      const hy = this.hgt[c * L + l]!;
      if (!Number.isNaN(hy) && Math.abs(hy - y) <= tol) return c * L + l;
    }
    return -1;
  }

  /** Straight walkable line between two points on the grid (used for path smoothing). */
  walkable(ax: number, ay: number, az: number, bx: number, bz: number): boolean {
    const d = Math.hypot(bx - ax, bz - az);
    const n = Math.ceil(d / (CS * 0.5));
    let y = ay;
    for (let i = 1; i <= n; i++) {
      const t = i / n, x = ax + (bx - ax) * t, z = az + (bz - az) * t;
      const ix = Math.floor((x - this.x0) / CS), iz = Math.floor((z - this.z0) / CS);
      if (ix < 0 || iz < 0 || ix >= this.w || iz >= this.h) return false;
      const node = this.layerAt(iz * this.w + ix, y, 0.35);
      if (node < 0) return false;
      y = this.hgt[node]!;
    }
    return true;
  }

  private push(n: number) {
    const H = this.heap, F = this.f;
    let i = this.heapN++;
    H[i] = n;
    while (i > 0) { const p = (i - 1) >> 1; if (F[H[p]!]! <= F[n]!) break; H[i] = H[p]!; i = p; }
    H[i] = n;
  }
  private pop(): number {
    const H = this.heap, F = this.f;
    const top = H[0]!; const last = H[--this.heapN]!;
    let i = 0;
    for (;;) {
      const l = i * 2 + 1, r = l + 1;
      if (l >= this.heapN) break;
      const c = r < this.heapN && F[H[r]!]! < F[H[l]!]! ? r : l;
      if (F[H[c]!]! >= F[last]!) break;
      H[i] = H[c]!; i = c;
    }
    if (this.heapN > 0) H[i] = last;
    return top;
  }

  /** A* from node to node. Returns waypoints [x,y,z,...] (smoothed) or null. */
  path(from: number, to: number, maxExpand = 12000): number[] | null {
    if (from < 0 || to < 0) return null;
    const id = ++this.genId;
    const tx = this.nodeX(to), tz = this.nodeZ(to);
    this.heapN = 0;
    this.g[from] = 0; this.f[from] = Math.hypot(this.nodeX(from) - tx, this.nodeZ(from) - tz); this.par[from] = -1; this.gen[from] = id;
    this.push(from);
    let found = false, expand = 0;
    while (this.heapN > 0) {
      const n = this.pop();
      if (this.closed[n] === id) continue;
      this.closed[n] = id;
      if (n === to) { found = true; break; }
      if (++expand > maxExpand) break;
      const c = Math.floor(n / L), ix = c % this.w, iz = Math.floor(c / this.w), y = this.hgt[n]!;
      for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) {
        if (!dx && !dz) continue;
        const jx = ix + dx, jz = iz + dz;
        if (jx < 0 || jz < 0 || jx >= this.w || jz >= this.h) continue;
        const m = this.layerAt(jz * this.w + jx, y);
        if (m < 0 || this.closed[m] === id) continue;
        if (dx && dz) {
          if (this.layerAt(iz * this.w + jx, y) < 0 || this.layerAt(jz * this.w + ix, y) < 0) continue;
        }
        const cost = (dx && dz ? 1.414 : 1) * CS + Math.abs(this.hgt[m]! - y);
        const ng = this.g[n]! + cost;
        if (this.gen[m] === id && ng >= this.g[m]!) continue;
        this.gen[m] = id; this.g[m] = ng; this.par[m] = n;
        this.f[m] = ng + Math.hypot(this.nodeX(m) - tx, this.nodeZ(m) - tz) * 1.15;
        this.push(m);
      }
    }
    if (!found) return null;
    const raw: number[] = [];
    for (let n = to; n >= 0; n = this.par[n]!) { raw.push(n); if (n === from) break; }
    raw.reverse();
    // smooth: keep a waypoint only when the straight line to the next candidate is blocked
    const out: number[] = [];
    let i = 0;
    while (i < raw.length - 1) {
      let j = Math.min(raw.length - 1, i + 24);
      const a = raw[i]!;
      while (j > i + 1 && !this.walkable(this.nodeX(a), this.nodeY(a), this.nodeZ(a), this.nodeX(raw[j]!), this.nodeZ(raw[j]!))) j--;
      const b = raw[j]!;
      out.push(this.nodeX(b), this.nodeY(b), this.nodeZ(b));
      i = j;
    }
    return out;
  }

  randomNode(rand = Math.random): number { return this.all[Math.floor(rand() * this.all.length)] ?? -1; }

  nodesIn(x0: number, z0: number, x1: number, z1: number, yMin: number, yMax: number): number[] {
    const out: number[] = [];
    for (const n of this.all) {
      const x = this.nodeX(n), z = this.nodeZ(n), y = this.nodeY(n);
      if (x >= x0 && x <= x1 && z >= z0 && z <= z1 && y >= yMin && y <= yMax) out.push(n);
    }
    return out;
  }
}
