// Gameplay layout on top of the school replica: team bases, ammo boxes, exit portals, bunkers.
// Coordinates are meters in the original school's world space.
export type TeamId = 0 | 1; // 0 = 3°C, 1 = Cantina

export interface BaseDef {
  team: TeamId;
  name: string;
  area: [number, number, number, number]; // spawn area x0,z0,x1,z1
  floorY: number;
  ammo: [number, number, number]; // x, z, yaw
  portal: [number, number, number];
  face: number; // yaw players face on spawn
}

export const BASES: [BaseDef, BaseDef] = [
  { team: 0, name: "3°C", area: [1.3, 1.0, 17.2, 9.2], floorY: 0, ammo: [0.75, 7.7, Math.PI / 2], portal: [0.42, 4.5, Math.PI / 2], face: Math.PI / 2 },
  { team: 1, name: "Cantina", area: [66.2, 11.0, 88.6, 27.6], floorY: 1, ammo: [89.05, 16.6, -Math.PI / 2], portal: [89.4, 12.7, -Math.PI / 2], face: Math.PI / 2 },
];

/** Inflatable paintball bunkers placed in the open areas (cover for long sight lines). */
export interface Bunker { kind: "can" | "brick" | "dorito" | "wall"; x: number; z: number; hx: number; hz: number; h: number; color: string }
const can = (x: number, z: number, color = "#e8452c"): Bunker => ({ kind: "can", x, z, hx: 0.6, hz: 0.6, h: 1.5, color });
const brick = (x: number, z: number, rot = false, color = "#2c8be8"): Bunker => ({ kind: "brick", x, z, hx: rot ? 0.45 : 0.85, hz: rot ? 0.85 : 0.45, h: 1.15, color });
const dorito = (x: number, z: number, color = "#f2c230"): Bunker => ({ kind: "dorito", x, z, hx: 0.75, hz: 0.75, h: 1.35, color });
const wall = (x: number, z: number, rot = false, color = "#3fbf5a"): Bunker => ({ kind: "wall", x, z, hx: rot ? 0.25 : 1.5, hz: rot ? 1.5 : 0.25, h: 1.7, color });
export const BUNKERS: Bunker[] = [
  // main lane between the 3°C wing and the ramp to the cantina
  can(9.5, 13.4), brick(16.5, 11.8), dorito(23.5, 14.6), brick(30.5, 12.2, false, "#e8452c"), can(38.5, 14.2, "#2c8be8"), wall(45.5, 12.6), dorito(51.5, 14.4),
  // west lane
  brick(13.3, 22, true), dorito(13.3, 30.5), can(13.3, 37.8, "#f2c230"),
  // middle lane
  can(39.2, 21), wall(39.2, 30, true, "#e8452c"), brick(39.2, 37.6, true, "#3fbf5a"),
  // yard in front of the 1°B / 2°B block
  dorito(46.5, 21.2), can(52, 25.5, "#3fbf5a"), brick(47.5, 25.8, false, "#f2c230"),
  // outside ring
  can(-3.6, 6), brick(-3.6, 25, true), dorito(-3.6, 36), brick(20, 45.6), can(48, 45.6, "#2c8be8"), wall(75, 45.4, false, "#e8452c"),
  can(93.2, 8), brick(93.2, 31, true, "#3fbf5a"), dorito(30, -4.6), can(60, -4.6, "#f2c230"),
];

export const TEAM_INFO = [
  { name: "3°C", color: "#2f86ff", paint: "#36d2ff", css: "team-a", spawnLine: "Sala do 3°C" },
  { name: "Cantina", color: "#ff7a1a", paint: "#ffb21f", css: "team-b", spawnLine: "Cantina" },
] as const;
