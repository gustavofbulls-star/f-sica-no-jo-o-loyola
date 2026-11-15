// Static collision world: axis-aligned boxes in a uniform XZ grid (CSR layout).
// Movement uses the school's original colliders; paint/LOS rays also hit every visible wall box.

export const STEP = 0.45;
const CELL = 2;

export class BoxSet {
  readonly b: Float32Array; // x0,y0,z0,x1,y1,z1
  readonly n: number;
  private start!: Int32Array;
  private items!: Int32Array;
  private gx0: number; private gz0: number; private gw: number; private gh: number;
  private stamp: Uint32Array; private stampId = 1;

  constructor(boxes: number[] | Float32Array, bounds: [number, number, number, number]) {
    this.b = boxes instanceof Float32Array ? boxes : new Float32Array(boxes);
    this.n = this.b.length / 6;
    this.gx0 = Math.floor(bounds[0] / CELL) - 1;
    this.gz0 = Math.floor(bounds[1] / CELL) - 1;
    this.gw = Math.ceil(bounds[2] / CELL) - this.gx0 + 2;
    this.gh = Math.ceil(bounds[3] / CELL) - this.gz0 + 2;
    this.stamp = new Uint32Array(this.n);
    this.build();
  }

  private cellRange(i: number) {
    const b = this.b, o = i * 6;
    return [
      Math.max(0, Math.floor(b[o]! / CELL) - this.gx0), Math.min(this.gw - 1, Math.floor(b[o + 3]! / CELL) - this.gx0),
      Math.max(0, Math.floor(b[o + 2]! / CELL) - this.gz0), Math.min(this.gh - 1, Math.floor(b[o + 5]! / CELL) - this.gz0),
    ] as const;
  }

  private build() {
    const counts = new Int32Array(this.gw * this.gh + 1);
    for (let i = 0; i < this.n; i++) {
      const [a, bx, c, d] = this.cellRange(i);
      for (let z = c; z <= d; z++) for (let x = a; x <= bx; x++) counts[z * this.gw + x]!++;
    }
    this.start = new Int32Array(this.gw * this.gh + 1);
    let acc = 0;
    for (let k = 0; k < this.gw * this.gh; k++) { this.start[k] = acc; acc += counts[k]!; }
    this.start[this.gw * this.gh] = acc;
    this.items = new Int32Array(acc);
    const fill = new Int32Array(this.gw * this.gh);
    for (let i = 0; i < this.n; i++) {
      const [a, bx, c, d] = this.cellRange(i);
      for (let z = c; z <= d; z++) for (let x = a; x <= bx; x++) {
        const k = z * this.gw + x;
        this.items[this.start[k]! + fill[k]!++] = i;
      }
    }
  }

  /** Calls fn for each box whose XZ footprint may overlap the rectangle. */
  query(x0: number, z0: number, x1: number, z1: number, fn: (i: number) => void) {
    const id = ++this.stampId;
    if (id > 4e9) { this.stamp.fill(0); this.stampId = 1; }
    const a = Math.max(0, Math.floor(x0 / CELL) - this.gx0), bx = Math.min(this.gw - 1, Math.floor(x1 / CELL) - this.gx0);
    const c = Math.max(0, Math.floor(z0 / CELL) - this.gz0), d = Math.min(this.gh - 1, Math.floor(z1 / CELL) - this.gz0);
    for (let z = c; z <= d; z++) for (let x = a; x <= bx; x++) {
      const k = z * this.gw + x;
      for (let j = this.start[k]!, e = this.start[k + 1]!; j < e; j++) {
        const i = this.items[j]!;
        if (this.stamp[i] === id) continue;
        this.stamp[i] = id;
        fn(i);
      }
    }
  }

  /** Ray vs boxes. Returns distance or Infinity; writes the hit normal into out. */
  raycast(ox: number, oy: number, oz: number, dx: number, dy: number, dz: number, maxT: number, out?: RayHit): number {
    const b = this.b;
    let best = maxT, bn = -1, bi = -1;
    const id = ++this.stampId;
    if (id > 4e9) { this.stamp.fill(0); this.stampId = 1; }
    const test = (k: number) => {
      for (let j = this.start[k]!, e = this.start[k + 1]!; j < e; j++) {
        const i = this.items[j]!;
        if (this.stamp[i] === id) continue;
        this.stamp[i] = id;
        const o = i * 6;
        let tmin = 0, tmax = best, axis = -1;
        // slab test per axis
        for (let ax = 0; ax < 3; ax++) {
          const oo = ax === 0 ? ox : ax === 1 ? oy : oz;
          const dd = ax === 0 ? dx : ax === 1 ? dy : dz;
          const lo = b[o + ax]!, hi = b[o + 3 + ax]!;
          if (Math.abs(dd) < 1e-9) { if (oo < lo || oo > hi) { tmin = Infinity; break; } continue; }
          let t1 = (lo - oo) / dd, t2 = (hi - oo) / dd;
          let enterAxis = ax * 2 + (dd > 0 ? 0 : 1);
          if (t1 > t2) { const s = t1; t1 = t2; t2 = s; }
          if (t1 > tmin) { tmin = t1; axis = enterAxis; }
          if (t2 < tmax) tmax = t2;
          if (tmin > tmax) { tmin = Infinity; break; }
        }
        if (tmin < best && tmin >= 0 && axis >= 0) { best = tmin; bn = axis; bi = i; }
      }
    };
    // 2D DDA across the grid
    let cx = Math.floor(ox / CELL), cz = Math.floor(oz / CELL);
    const stepX = dx > 0 ? 1 : -1, stepZ = dz > 0 ? 1 : -1;
    const tdx = Math.abs(dx) > 1e-9 ? CELL / Math.abs(dx) : Infinity;
    const tdz = Math.abs(dz) > 1e-9 ? CELL / Math.abs(dz) : Infinity;
    let tmx = Math.abs(dx) > 1e-9 ? ((dx > 0 ? (cx + 1) * CELL - ox : ox - cx * CELL) / Math.abs(dx)) : Infinity;
    let tmz = Math.abs(dz) > 1e-9 ? ((dz > 0 ? (cz + 1) * CELL - oz : oz - cz * CELL) / Math.abs(dz)) : Infinity;
    let t = 0;
    for (let guard = 0; guard < 400; guard++) {
      const gx = cx - this.gx0, gz = cz - this.gz0;
      if (gx >= 0 && gz >= 0 && gx < this.gw && gz < this.gh) test(gz * this.gw + gx);
      const next = Math.min(tmx, tmz);
      if (best <= next || next > maxT) break;
      t = next;
      if (tmx < tmz) { cx += stepX; tmx += tdx; } else { cz += stepZ; tmz += tdz; }
    }
    void t;
    if (out && bi >= 0) {
      out.box = bi;
      out.nx = bn === 0 ? -1 : bn === 1 ? 1 : 0;
      out.ny = bn === 2 ? -1 : bn === 3 ? 1 : 0;
      out.nz = bn === 4 ? -1 : bn === 5 ? 1 : 0;
    }
    return bi >= 0 ? best : Infinity;
  }
}

export interface RayHit { box: number; nx: number; ny: number; nz: number }

export interface Body { x: number; y: number; z: number; vy: number; onGround: boolean }

export class Physics {
  move: BoxSet;
  ray: BoxSet;
  floors: [number, number, number, number, number][];
  slopes: [number, number, number, number, number, number, number][];
  bounds: [number, number, number, number];

  constructor(move: number[], ray: number[], floors: Physics["floors"], slopes: Physics["slopes"], bounds: Physics["bounds"]) {
    this.move = new BoxSet(move, bounds);
    this.ray = new BoxSet(ray, bounds);
    this.floors = floors;
    this.slopes = slopes;
    this.bounds = bounds;
  }

  /** Highest walkable surface under (x,z) that is at most STEP above feetY. */
  groundAt(x: number, z: number, feetY: number, r = 0.25): number {
    let best = -50;
    const lim = feetY + STEP;
    for (const f of this.floors) if (x >= f[0] && x <= f[2] && z >= f[1] && z <= f[3] && f[4] <= lim && f[4] > best) best = f[4];
    for (const s of this.slopes) {
      if (x < s[0] || x > s[2] || z < s[1] || z > s[3]) continue;
      const a = s[4] === 1 ? (z - s[1]) / (s[3] - s[1]) : (x - s[0]) / (s[2] - s[0]);
      const h = s[5] + (s[6] - s[5]) * a;
      if (h <= lim + 0.05 && h > best) best = h;
    }
    const b = this.move.b;
    this.move.query(x - r, z - r, x + r, z + r, (i) => {
      const o = i * 6;
      if (b[o]! > x + r || b[o + 3]! < x - r || b[o + 2]! > z + r || b[o + 5]! < z - r) return;
      const top = b[o + 4]!;
      if (top <= lim && top > best) best = top;
    });
    return best;
  }

  /** True if a body of radius r and height h at (x,y,z) overlaps a blocking box. */
  blocked(x: number, y: number, z: number, r: number, h: number): boolean {
    const b = this.move.b;
    let hit = false;
    this.move.query(x - r, z - r, x + r, z + r, (i) => {
      if (hit) return;
      const o = i * 6;
      if (b[o]! >= x + r || b[o + 3]! <= x - r || b[o + 2]! >= z + r || b[o + 5]! <= z - r) return;
      if (b[o + 4]! <= y + STEP || b[o + 1]! >= y + h) return;
      hit = true;
    });
    return hit;
  }

  /** Moves a body horizontally with axis-separated sliding, then applies gravity / ground snapping. */
  step(p: Body, dx: number, dz: number, dt: number, r: number, h: number, gravity: number) {
    const dist = Math.hypot(dx, dz);
    const n = Math.max(1, Math.ceil(dist / 0.2));
    for (let s = 0; s < n; s++) {
      this.slideAxis(p, dx / n, 0, r, h);
      this.slideAxis(p, 0, dz / n, r, h);
    }
    // vertical
    const ground = this.groundAt(p.x, p.z, p.y, r * 0.85);
    p.vy -= gravity * dt;
    let ny = p.y + p.vy * dt;
    if (p.vy > 0) {
      // ceiling
      const b = this.move.b;
      let ceil = Infinity;
      this.move.query(p.x - r, p.z - r, p.x + r, p.z + r, (i) => {
        const o = i * 6;
        if (b[o]! >= p.x + r || b[o + 3]! <= p.x - r || b[o + 2]! >= p.z + r || b[o + 5]! <= p.z - r) return;
        const y0 = b[o + 1]!;
        if (y0 >= p.y + h - 0.05 && y0 < ceil) ceil = y0;
      });
      if (ny + h > ceil) { ny = ceil - h; p.vy = 0; }
    }
    const wasGround = p.onGround;
    if (ny <= ground + 0.001) {
      ny = ground; p.vy = 0; p.onGround = true;
    } else if (wasGround && p.vy <= 0 && p.y - ground < STEP + 0.05 && p.y - ground > 0) {
      // walking down steps / ramps
      ny = ground; p.vy = 0; p.onGround = true;
    } else p.onGround = false;
    p.y = ny;
    // arena bounds
    const B = this.bounds;
    p.x = Math.min(B[2] - r, Math.max(B[0] + r, p.x));
    p.z = Math.min(B[3] - r, Math.max(B[1] + r, p.z));
  }

  private slideAxis(p: Body, dx: number, dz: number, r: number, h: number) {
    if (dx === 0 && dz === 0) return;
    let nx = p.x + dx, nz = p.z + dz;
    const b = this.move.b;
    const feet = p.y, lim = feet + STEP, top = feet + h;
    this.move.query(Math.min(p.x, nx) - r, Math.min(p.z, nz) - r, Math.max(p.x, nx) + r, Math.max(p.z, nz) + r, (i) => {
      const o = i * 6;
      if (b[o + 4]! <= lim || b[o + 1]! >= top) return;
      if (b[o]! >= nx + r || b[o + 3]! <= nx - r || b[o + 2]! >= nz + r || b[o + 5]! <= nz - r) return;
      if (dx > 0) nx = Math.min(nx, b[o]! - r - 1e-4);
      else if (dx < 0) nx = Math.max(nx, b[o + 3]! + r + 1e-4);
      if (dz > 0) nz = Math.min(nz, b[o + 2]! - r - 1e-4);
      else if (dz < 0) nz = Math.max(nz, b[o + 5]! + r + 1e-4);
    });
    // stepping up onto something: make sure head room exists at the new height
    if (dx !== 0 && Math.abs(nx - p.x) > 1e-6) p.x = nx;
    if (dz !== 0 && Math.abs(nz - p.z) > 1e-6) p.z = nz;
  }

  /** Ray against everything visible (walls, ceilings, floors, props) and the ground plane. */
  raycast(ox: number, oy: number, oz: number, dx: number, dy: number, dz: number, maxT: number, out: RayHit): number {
    let t = this.ray.raycast(ox, oy, oz, dx, dy, dz, maxT, out);
    if (dy < -1e-6) {
      const tg = -oy / dy;
      if (tg >= 0 && tg < t && tg <= maxT) { t = tg; out.box = -1; out.nx = 0; out.ny = 1; out.nz = 0; }
    }
    return t;
  }

  lineOfSight(ax: number, ay: number, az: number, bx: number, by: number, bz: number): boolean {
    const dx = bx - ax, dy = by - ay, dz = bz - az;
    const d = Math.hypot(dx, dy, dz);
    if (d < 1e-4) return true;
    return this.ray.raycast(ax, ay, az, dx / d, dy / d, dz / d, d - 0.05) === Infinity;
  }
}
