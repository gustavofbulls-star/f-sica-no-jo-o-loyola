// Loads the pre-baked replica of the school surface (extracted from the main game).
export interface TexMesh { t: number; p: string; u: string; basic: boolean; alpha: boolean; c: [number, number, number]; ds: boolean; rep: number[] }
export interface MapHeader {
  v: number;
  bounds: [number, number, number, number];
  yq: [number, number];
  palette: string[];
  pcolors: [number, number, number][];
  layout: Record<string, [number, number, string, number]>;
  floors: [number, number, number, number, number][];
  slopes: [number, number, number, number, number, number, number][];
  rooms: Record<string, { x0: number; x1: number; z0: number; z1: number; base: number }>;
  interact: { n: string; x: number; z: number; y: number }[];
  tex: string[];
  texMeshes: TexMesh[];
}
export interface MapData {
  header: MapHeader;
  boxes: Float32Array; // x0,y0,z0,x1,y1,z1,colorIdx
  colliders: Float32Array; // x0,y0,z0,x1,y1,z1
  ppos: Uint16Array; // quantized
  pcol: Uint16Array;
  pidx: Uint32Array;
  buffer: ArrayBuffer;
  base: string;
}

async function readMaybeGzip(res: Response): Promise<ArrayBuffer> {
  const raw = await res.arrayBuffer();
  const u = new Uint8Array(raw, 0, Math.min(2, raw.byteLength));
  // Some servers already strip the gzip layer (Content-Encoding); only inflate when the magic bytes are there.
  if (u[0] !== 0x1f || u[1] !== 0x8b) return raw;
  const DS = (globalThis as unknown as { DecompressionStream?: new (f: string) => TransformStream }).DecompressionStream;
  if (!DS) throw new Error("Seu navegador não suporta DecompressionStream. Atualize o navegador.");
  const stream = new Blob([raw]).stream().pipeThrough(new DS("gzip"));
  return await new Response(stream).arrayBuffer();
}

export async function loadMap(base: string, onProgress?: (p: number) => void): Promise<MapData> {
  const [hRes, bRes] = await Promise.all([fetch(base + "map.json"), fetch(base + "map.dat")]);
  if (!hRes.ok || !bRes.ok) throw new Error("Não foi possível carregar o mapa do paintball.");
  const header = (await hRes.json()) as MapHeader;
  onProgress?.(0.3);
  const buffer = await readMaybeGzip(bRes);
  onProgress?.(0.6);
  const get = <T extends ArrayBufferView>(name: string, C: { new (b: ArrayBuffer, o: number, l: number): T }) => {
    const l = header.layout[name];
    if (!l) throw new Error("map: missing " + name);
    return new C(buffer, l[0], l[3]);
  };
  return {
    header,
    boxes: get("boxes", Float32Array),
    colliders: get("colliders", Float32Array),
    ppos: get("ppos", Uint16Array),
    pcol: get("pcol", Uint16Array),
    pidx: get("pidx", Uint32Array),
    buffer,
    base,
  };
}

export function texArrays(map: MapData, m: TexMesh) {
  const lp = map.header.layout[m.p]!, lu = map.header.layout[m.u]!;
  return { pos: new Float32Array(map.buffer, lp[0], lp[3]), uv: new Float32Array(map.buffer, lu[0], lu[3]) };
}
