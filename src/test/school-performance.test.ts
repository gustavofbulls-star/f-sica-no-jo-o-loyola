import { readFileSync } from 'node:fs';
import { createContext, runInContext } from 'node:vm';
import { BoxGeometry, Group, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, Scene } from 'three';
import { describe, expect, it } from 'vitest';

type Npc = { x: number; y: number; z: number; sit: boolean; mesh: Group; __online?: boolean };
type Game = {
  quality: { level: string }; perfLevel: number; state: string; time: number;
  scene: Scene; camera: { position: { x: number; y: number; z: number } };
  renderer: { shadowMap: { enabled: boolean } }; npcs: Npc[];
  world: { rooms: Record<string, { x0: number; x1: number; z0: number; z1: number; base: number }> };
};
type Api = {
  pixelRatio: (g: Game, level: number, width: number, height: number) => number;
  tick: (g: Game, dt: number) => void;
  skipPose: (g: Game, n: Npc) => boolean;
  posed: (g: Game, n: Npc, bob: number) => void;
};
function setup() {
  const context = createContext({ window: { devicePixelRatio: 2, innerWidth: 1920, innerHeight: 1080 }, navigator: { userAgent: 'Desktop' } });
  runInContext(readFileSync('paintball/host/integration/school-performance.js', 'utf8'), context);
  const api = runInContext('window.__JL_SCHOOL_PERFORMANCE', context) as Api;
  const g: Game = { quality: { level: 'medio' }, perfLevel: 0, state: 'play', time: 1,
    scene: new Scene(), camera: { position: { x: 0, y: 1.6, z: 0 } },
    renderer: { shadowMap: { enabled: true } }, npcs: [],
    world: { rooms: { classroom: { x0: 0, x1: 10, z0: 0, z1: 10, base: 0 } } } };
  return { api, g };
}
function npc(x: number, online = false): Npc {
  const mesh = new Group();
  const body = new Mesh(new BoxGeometry(), new MeshBasicMaterial());
  body.castShadow = true;
  mesh.add(body);
  return { x, y: 0, z: 0, mesh, sit: false, __online: online };
}
function batch(x: number, y: number, height: number) {
  const mesh = new InstancedMesh(new BoxGeometry(1, height, 1), new MeshBasicMaterial(), 1);
  mesh.setMatrixAt(0, new Matrix4().makeTranslation(x, y, 5));
  mesh.castShadow = true;
  return mesh;
}

describe('School visual performance without simulation changes', () => {
  it('caps internal pixel count on high-DPI displays and keeps the cap after resize', () => {
    const { api, g } = setup();
    const ratio = api.pixelRatio(g, 0, 1920, 1080);
    expect(ratio).toBeCloseTo(2 / 3);
    const resized = api.pixelRatio(g, 0, 3840, 2160);
    expect(resized * resized * 3840 * 2160).toBeCloseTo(921600);
    expect(api.pixelRatio(g, 5, 1280, 720)).toBe(0.6);
  });

  it('removes covered furniture shadows, including box geometry, but preserves roofs, walls and outdoor batches', () => {
    const { api, g } = setup();
    const desk = batch(5, 0.5, 1), roof = batch(5, 3.3, 0.2), wall = batch(5, 1.5, 3), outdoor = batch(15, 0.5, 1);
    g.scene.add(desk, roof, wall, outdoor);
    api.tick(g, 0.2);
    expect(desk.castShadow).toBe(false);
    expect(roof.castShadow).toBe(true);
    expect(wall.castShadow).toBe(true);
    expect(outdoor.castShadow).toBe(true);
  });

  it('limits NPC shadows to nearby characters and never creates a caster that originally had none', () => {
    const { api, g } = setup();
    const near = npc(3), far = npc(30);
    const detail = new Mesh(new BoxGeometry(), new MeshBasicMaterial());
    near.mesh.add(detail);
    g.npcs.push(near, far);
    api.tick(g, 0.2);
    expect(near.mesh.children[0]?.castShadow).toBe(true);
    expect(far.mesh.children[0]?.castShadow).toBe(false);
    expect(detail.castShadow).toBe(false);
    far.x = 2;
    api.tick(g, 0.2);
    expect(far.mesh.children[0]?.castShadow).toBe(true);
  });

  it('throttles even moving distant NPC poses without modifying position or walking state', () => {
    const { api, g } = setup();
    const far = Object.assign(npc(30), { moving: true, yaw: 0.5, path: [1, 2] });
    g.npcs.push(far);
    api.tick(g, 0.2);
    api.posed(g, far, 0.03);
    g.time += 0.01;
    expect(api.skipPose(g, far)).toBe(true);
    expect(far.x).toBe(30);
    expect(far.path).toEqual([1, 2]);
    expect(far.moving).toBe(true);
    expect(far.mesh.position.y).toBeCloseTo(0.03);
    g.time += 0.1;
    expect(api.skipPose(g, far)).toBe(false);
    api.posed(g, far, 0);
    far.sit = true;
    expect(api.skipPose(g, far)).toBe(false);
  });

  it('hides far local NPC render layers, restores original masks nearby, and exempts online players', () => {
    const { api, g } = setup();
    const far = npc(120), remote = npc(120, true);
    far.mesh.layers.enable(2);
    const original = far.mesh.layers.mask;
    g.npcs.push(far, remote);
    api.tick(g, 0.2);
    expect(far.mesh.layers.mask).toBe(1 << 7);
    expect(remote.mesh.layers.mask).toBe(1);
    api.posed(g, remote, 0);
    expect(api.skipPose(g, remote)).toBe(false);
    far.x = 2;
    api.tick(g, 0.2);
    expect(far.mesh.layers.mask).toBe(original);
    expect(api.skipPose(g, far)).toBe(false);
  });

  it('chains the prior tick without reducing its frequency', () => {
    const source = readFileSync('paintball/host/integration/school-performance.js', 'utf8');
    const context = createContext({ window: {}, navigator: { userAgent: '' }, calls: 0 });
    runInContext('window.__JL_TICK = function () { calls++; };', context);
    runInContext(source, context);
    runInContext('var g = {}; for (var i = 0; i < 60; i++) window.__JL_TICK(g, 1 / 60);', context);
    expect(runInContext('calls', context)).toBe(60);
  });
});