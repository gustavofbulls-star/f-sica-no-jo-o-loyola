// Account persistence, same-room speech bubbles, desk/door clearance, paintball missions.
(function () {
  var nm = function (g, t) { return (((t && t.name) || (g.avatarProfile && g.avatarProfile.name) || "aluno") + "").trim().toLowerCase(); };
  // Lobby keeps XP, items, missions; lessons restart on day 1.
  window.__JL_ACC = function (g, t, n, disc) {
    var name = nm(g, t), base = null;
    try {
      var p = JSON.parse(localStorage.getItem("jl_current_progress") || "null");
      if (p && ((p.display_name || "") + "").trim().toLowerCase() === name) base = p;
    } catch (e) {}
    if (!base && n && ((n.display_name || "") + "").trim().toLowerCase() === name) base = n;
    if (!base) return n;
    var o = {}; for (var k in base) o[k] = base[k];
    o.discipline = disc; o.phase = 1;
    return o;
  };
  window.__JL_ACCS = function (g) {
    try { localStorage.setItem("jl_acc_items:" + nm(g), JSON.stringify({ inventory: g.inventory, equipment: g.equipment })); } catch (e) {}
  };
  window.__JL_ACCR = function (g, n) {
    if (n) try {
      var s = JSON.parse(localStorage.getItem("jl_acc_items:" + nm(g)) || "null");
      if (s && Array.isArray(s.inventory) && s.inventory.length === g.inventory.length) g.inventory = s.inventory;
      if (s && s.equipment && typeof s.equipment === "object") for (var k in g.equipment) if (k in s.equipment) g.equipment[k] = s.equipment[k];
    } catch (e) {}
    setTimeout(function () { try { window.__PB_MCHECK && window.__PB_MCHECK(g); } catch (e) {} }, 1500);
  };

  // Teacher bubbles: only visible to a player in the same room as the teacher.
  var STAFF = { x0: 47.4, x1: 65.35, z0: 0.4, z1: 5.15, base: 3.5 };
  var roomOf = function (g, x, y, z) {
    var R = g.world.rooms;
    for (var k in R) { var r = R[k]; if (x > r.x0 - 0.25 && x < r.x1 + 0.25 && z > r.z0 - 0.25 && z < r.z1 + 0.25 && Math.abs(y - r.base) < 1.6) return r; }
    if (x > STAFF.x0 && x < STAFF.x1 && z > STAFF.z0 && z < STAFF.z1 && Math.abs(y - STAFF.base) < 1.6) return STAFF;
    return null;
  };
  window.__JL_SAMEROOM = function (g, npc) {
    if (!npc) return true;
    var r = roomOf(g, npc.x, npc.y, npc.z);
    if (!r) return true;
    return roomOf(g, g.player.x, g.player.y, g.player.z) === r;
  };

  // Desks that a door would sweep over are pushed away from that door's wall.
  var DOORS = {
    "3°C": [1.75, 9.6, "x"], "3°A": [10.25, 19.625, "z"], "3°B": [10.25, 39.875, "z"], "1°A": [23.2, 25.125, "z"], "2°A": [23.2, 34.3, "z"],
    "1°C": [46.95, 7.5, "x"], "2°C": [62.575, 7.5, "x"], "1°B": [44.375, 37.9, "x"], "2°B": [55.7, 37.9, "x"], "9° B": [44.55, 5.15, "x"]
  };
  window.__JL_DESK_REACH = 1.6; // door leaf (~1.05 m) + half a desk
  window.__JL_DESKSH = function (room, dx, dz, cx, cz) {
    var d = DOORS[room]; if (!d) return null;
    var reach = window.__JL_DESK_REACH, half = 0.95, need = 0, sign = 0;
    [[dx, dz], [cx, cz]].forEach(function (p) {
      var along = d[2] === "x" ? Math.abs(p[0] - d[0]) : Math.abs(p[1] - d[1]);
      var off = d[2] === "x" ? p[1] - d[1] : p[0] - d[0];
      if (along < half && Math.abs(off) < reach) { var n = reach - Math.abs(off); if (n > need) { need = n; sign = off >= 0 ? 1 : -1; } }
    });
    if (!need) return null;
    return d[2] === "x" ? [0, sign * need] : [sign * need, 0];
  };

  // Paintball missions (completion list is written by the paintball module).
  var PBM = [
    { id: "pb-play", title: "Paintball do Loyola", description: "Jogue pelo menos uma partida completa no Paintball do Loyola (portal do laboratório de física).", hint: "Entre no portal do laboratório de física e termine uma partida." },
    { id: "pb-pistol20", title: "Paintball · 20 abates de pistola", description: "Faça 20 abates com a pistola no Paintball do Loyola (soma todas as partidas).", hint: "Use a pistola (tecla 2) nas partidas de paintball." },
    { id: "pb-rifle20", title: "Paintball · 20 abates de fuzil", description: "Faça 20 abates com o fuzil no Paintball do Loyola (soma todas as partidas).", hint: "Compre o fuzil no shop do portal e use-o nas partidas." },
    { id: "pb-sniper20", title: "Paintball · 20 abates de sniper", description: "Faça 20 abates com a sniper no Paintball do Loyola (soma todas as partidas).", hint: "Compre a sniper no shop do portal e use-a nas partidas." }
  ];
  window.__PB_MISSION_XP = 500;
  window.__PB_MISSIONS = function (g) {
    return PBM.map(function (m) { return { id: m.id, title: m.title, subject: "Paintball do Loyola", description: m.description, hint: m.hint, reward: window.__PB_MISSION_XP }; });
  };
  window.__PB_MCHECK = function (g) {
    var save = null;
    try { save = JSON.parse(localStorage.getItem("jl_paintball:" + nm(g)) || "null"); } catch (e) {}
    var done = (save && Array.isArray(save.missions)) ? save.missions : [];
    var got = 0;
    PBM.forEach(function (m) {
      if (done.indexOf(m.id) < 0 || g.completedMissions.has(m.id)) return;
      g.completedMissions.add(m.id); got++;
      try { g.gainXp("fisica", window.__PB_MISSION_XP); } catch (e) { g.xp += window.__PB_MISSION_XP; }
      try { g.addScore(window.__PB_MISSION_XP, "🎯 +" + window.__PB_MISSION_XP + " XP — missão: " + m.title); } catch (e) {}
    });
    if (got) { try { g.sfx.good(); } catch (e) {} try { g.flash("Missão de paintball concluída! +" + (got * window.__PB_MISSION_XP) + " XP", 4); } catch (e) {} try { g.notifyProgress(); } catch (e) {} try { g.pushHUD(!0); } catch (e) {} }
    return got;
  };
})();
