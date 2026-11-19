// Anti-travamento de NPCs: se um NPC com rota não avança, empurra para o próximo ponto; se persistir, leva ao destino.
(function () {
  var prev = window.__JL_POSTANIM;
  window.__JL_POSTANIM = function (g, dt) {
    if (prev) prev(g, dt);
    var list = g.npcs || [];
    for (var i = 0; i < list.length; i++) {
      var n = list[i];
      if (!n || n.sit || !n.path || !n.path.length) { if (n) n.__stk = 0; continue; }
      if (n.__lx === undefined) { n.__lx = n.x; n.__lz = n.z; n.__stk = 0; n.__chk = 0; }
      n.__chk = (n.__chk || 0) + dt;
      if (n.__chk < 0.6) continue;
      var moved = Math.hypot(n.x - n.__lx, n.z - n.__lz);
      n.__lx = n.x; n.__lz = n.z;
      n.__stk = moved < 0.12 ? (n.__stk || 0) + n.__chk : 0;
      n.__chk = 0;
      if (n.__stk >= 1.2) {
        var p = n.path[0];
        if (p && Math.hypot(p.x - n.x, p.z - n.z) < 2.2 && Math.abs((p.y || n.y) - n.y) < 0.6) { n.x = p.x; n.z = p.z; n.path.shift(); }
        if (n.__stk >= 4.5) {
          var last = n.path[n.path.length - 1] || p;
          if (last) { n.x = last.x; n.z = last.z; if (last.y !== undefined) n.y = last.y; n.path.length = 1; n.path[0] = last; }
          n.__stk = 0;
        }
        if (!n.path.length) n.moving = false;
        n.stuckTime = 0;
      }
    }
  };
})();
