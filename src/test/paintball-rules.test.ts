import { describe, expect, it } from "vitest";
import { WEAPONS } from "../../paintball/src/game/weapons";
import { applyDamage, BOTS_PER_TEAM, canBuy, DECAL_SECONDS, RESPAWN_SECONDS } from "../../paintball/src/game/rules";
import { loadSave } from "../../paintball/src/store";
import { loadoutFor } from "../../paintball/src/ui/lobby";

describe("Paintball do Loyola rules", () => {
  it("pistol is automatically available to new players and not sold", () => {
    expect(WEAPONS.pistol.price).toBe(0);
    expect(canBuy([], "pistol", 0)).toEqual({ ok: false, reason: "invalid" });
    expect(loadSave("new-test-player").owned).toContain("pistol");
    expect(loadoutFor(loadSave("new-test-player"))).toEqual(["pistol", "knife"]);
  });

  it("sniper costs 3000 XP", () => {
    expect(WEAPONS.sniper.price).toBe(3000);
    expect(canBuy([], "sniper", 2999)).toEqual({ ok: false, reason: "xp" });
    expect(canBuy([], "sniper", 3000).ok).toBe(true);
  });

  it("rifle costs 3000 XP", () => {
    expect(WEAPONS.rifle.price).toBe(3000);
    expect(canBuy([], "rifle", 2999)).toEqual({ ok: false, reason: "xp" });
    expect(canBuy([], "rifle", 3000).ok).toBe(true);
  });

  it("each weapon can only be acquired once", () => {
    expect(canBuy(["pistol"], "pistol", 99999)).toEqual({ ok: false, reason: "owned" });
    expect(canBuy(["sniper"], "sniper", 99999)).toEqual({ ok: false, reason: "owned" });
  });

  it("player waits 5 seconds to respawn", () => {
    expect(RESPAWN_SECONDS).toBe(5);
  });

  it("paint on walls stays 5 seconds", () => {
    expect(DECAL_SECONDS).toBe(5);
  });

  it("each team has 6 bots", () => {
    expect(BOTS_PER_TEAM).toBe(6);
  });

  it("the vest absorbs part of body damage and leg hits ignore it", () => {
    expect(applyDamage({ hp: 100, armor: 100 }, 30, "body", 0.3)).toMatchObject({ hp: 79, armor: 91 });
    expect(applyDamage({ hp: 100, armor: 100 }, 30, "legs", 0.3)).toMatchObject({ hp: 70, armor: 100 });
  });
});
