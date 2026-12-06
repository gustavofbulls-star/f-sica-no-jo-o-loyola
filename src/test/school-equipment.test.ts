import { readFileSync, readdirSync } from 'node:fs';
import { createContext, runInContext } from 'node:vm';
import { BufferGeometry, BufferAttribute, CanvasTexture, Group, Mesh, MeshStandardMaterial, TorusGeometry } from 'three';
import { describe, expect, it } from 'vitest';

function setupCape() {
  const ctx = { fillRect() {}, strokeRect() {}, beginPath() {}, moveTo() {}, lineTo() {}, closePath() {}, fill() {}, stroke() {}, save() {}, restore() {}, translate() {}, rotate() {}, ellipse() {}, arc() {} };
  const context = createContext({ window: { __JLT: { Geo: BufferGeometry, Attr: BufferAttribute, Std: MeshStandardMaterial, Mesh, Group, Torus: TorusGeometry, CanvasTex: CanvasTexture, SRGB: 'srgb' } }, document: { createElement: () => ({ getContext: () => ctx }) } });
  runInContext(readFileSync('paintball/host/integration/school-cape.js', 'utf8'), context);
  const api = runInContext('window.__JL_CAPE', context) as {
    step: (owner: object, rig: { chest: Group; sc: number }, on: boolean, p: { x: number; z: number; yaw: number }, dt: number, time: number, show: boolean, seated: boolean) => void;
    drop: (owner: object) => void;
    states: WeakMap<object, { root: Group; cloth: Mesh<BufferGeometry>; bend: number }>;
  };
  return api;
}

describe('Physics cape equipment', () => {
  it('grants the cape to the administrative inventory through the real import hook', () => {
    const file = readdirSync('public/assets').find(n => /^index-loyola-.*\.js$/.test(n));
    if (!file) throw new Error('School import missing');
    const source = readFileSync(`public/assets/${file}`, 'utf8');
    const begin = source.indexOf('var adminKinds=');
    const end = source.indexOf('try{g.availableMissions()', begin);
    if (begin < 0 || end < 0) throw new Error('Admin inventory hook missing');
    const g = { inventory: Array.from({ length: 28 }, () => null as null | { kind: string }) };
    runInContext(source.slice(begin, end), createContext({ g }));
    expect(g.inventory.filter(i => i?.kind === 'skillCapeFisica')).toHaveLength(1);
    runInContext(source.slice(begin, end), createContext({ g }));
    expect(g.inventory.filter(i => i?.kind === 'skillCapeFisica')).toHaveLength(1);
    const definition = source.match(/\{id:`skillCapeFisica`,[^}]+\}/)?.[0];
    if (!definition) throw new Error('Cape item definition missing');
    const item = runInContext(`(${definition})`, createContext({})) as { slot: string; healthLoss: number; needsSpeed: number };
    expect(item.slot).toBe('cape');
    expect(item.healthLoss).toBe(0);
    expect(item.needsSpeed).toBe(0);
  });

  it('anchors the cape to the shoulder, keeps its top fixed and animates the hem with movement', () => {
    const api = setupCape(), owner = {}, rig = { chest: new Group(), sc: 1 };
    const p = { x: 0, z: 0, yaw: 0 };
    api.step(owner, rig, true, p, 1 / 60, 0, true, false);
    const s = api.states.get(owner);
    if (!s) throw new Error('Cape not equipped');
    expect(s.root.parent).toBe(rig.chest);
    const attr = s.cloth.geometry.getAttribute('position'), top = attr.getZ(0), hem = attr.getZ(attr.count - 1);
    for (let i = 1; i <= 60; i++) { p.z = i * .05; api.step(owner, rig, true, p, 1 / 60, i / 60, true, false); }
    expect(attr.getZ(0)).toBe(top);
    expect(attr.getZ(attr.count - 1)).toBeGreaterThan(hem + .1);
    expect(s.bend).toBeGreaterThan(.15);
    expect(p.z).toBe(3);
    api.step(owner, rig, false, p, 1 / 60, 2, true, false);
    expect(rig.chest.children).toHaveLength(0);
    expect(api.states.has(owner)).toBe(false);
  });

  it('reattaches after avatar rebuild and hides in first person', () => {
    const api = setupCape(), owner = {}, rig = { chest: new Group(), sc: 1 }, replacement = { chest: new Group(), sc: 1 };
    const p = { x: 0, z: 0, yaw: 0 };
    api.step(owner, rig, true, p, .016, 0, true, false);
    api.step(owner, replacement, true, p, .016, 1, false, false);
    expect(rig.chest.children).toHaveLength(0);
    expect(api.states.get(owner)?.root.parent).toBe(replacement.chest);
    expect(api.states.get(owner)?.root.visible).toBe(false);
  });
});

describe('School locomotion refinement', () => {
  it('chains the original mocap, smooths joint changes and leaves seated poses unchanged', () => {
    const context = createContext({ window: {}, calls: 0 });
    runInContext('window.__JL_MOCAP = function(r,t,ret){ calls++; return ret; };', context);
    runInContext(readFileSync('paintball/host/integration/school-motion.js', 'utf8'), context);
    const mocap = runInContext('window.__JL_MOCAP', context) as (rig: { bones: Record<string, Group> }, input: { t: number; walk: number; seated: boolean }, ret: number) => number;
    const hips = new Group(), spine = new Group(), chest = new Group(), rig = { bones: { hips, spine, chest } };
    expect(mocap(rig, { t: 1, walk: 0, seated: false }, .03)).toBe(.03);
    chest.rotation.x = 1;
    mocap(rig, { t: 1 + 1 / 60, walk: 0, seated: false }, .03);
    expect(chest.rotation.x).toBeGreaterThan(0);
    expect(chest.rotation.x).toBeLessThan(.5);
    chest.rotation.x = 1.2;
    mocap(rig, { t: 2, walk: 0, seated: true }, .03);
    expect(chest.rotation.x).toBeCloseTo(1.2);
    expect(runInContext('calls', context)).toBe(3);
  });
});