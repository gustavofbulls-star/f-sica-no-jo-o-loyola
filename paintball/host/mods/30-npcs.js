// NPC tweaks: director (look + eyes glued to his head) and the coordination staff (Vice-diretora Ângela + coordenadora).
(function () {
  var done = false;
  var glueEyes = function (g) {
    var d = g.director, eyes = g.dirEyes;
    if (!d || !eyes || !d.rig || !d.rig.head) return false;
    var T = window.__JLT, head = d.rig.head;
    d.mesh.updateMatrixWorld(true);
    // world pose of the eyes from the game's own formula (standing pose), converted into head-bone space
    var O = 0, k = eyes.position.y;
    eyes.position.set(d.x - 0.1984 * (1 + O * 0.12), k, d.z); eyes.rotation.set(0, d.yaw, 0); eyes.updateMatrixWorld(true);
    var inv = new T.M4().copy(head.matrixWorld).invert();
    var local = new T.M4().multiplyMatrices(inv, eyes.matrixWorld);
    head.add(eyes);
    local.decompose(eyes.position, eyes.quaternion, eyes.scale);
    return true;
  };
  window.__JL_NPC_TICK = function (g) {
    if (done || !g.director || !g.director.rig) return;
    done = true;
    try {
      var d = g.director;
      var look = Object.assign({}, d.look || {}, { shirt: "#f1f2f4", pants: "#34507e", skin: "#b98260", hair: "#55504a", hairStyle: "Curto", eyes: "#2b1d12" });
      // keep the eyes at the scene root while the rig is rebuilt, then glue them to the new head
      if (g.dirEyes && g.dirEyes.parent !== g.scene) g.scene.add(g.dirEyes);
      g.setNPCModel(d, "claudio", look);
      d.displayName = d.displayName || "Diretor Cláudio";
      // navy collar + school badge on the polo (follow the chest bone)
      var T = window.__JLT, chest = d.rig.chest;
      if (chest) {
        var navy = new T.Lam({ color: "#1d2a52" });
        var collar = new T.Mesh(new T.Torus(0.085, 0.022, 6, 16), navy); collar.rotation.x = Math.PI / 2; collar.position.set(0, 0.2, 0.0); chest.add(collar);
        var badge = new T.Mesh(new T.Circle(0.032, 12), new T.Lam({ color: "#2c4a8a" })); badge.position.set(0.075, 0.08, -0.125); badge.rotation.y = Math.PI; chest.add(badge);
      }
      glueEyes(g);
    } catch (e) { console.error("[npcs] director", e); }
    try {
      var y = 1, seats = [
        { x: 86.35, z: 29.7, y: y, yaw: Math.PI / 2, name: "Vice-diretora Ângela", look: { shirt: "#7a2b4a", pants: "#1f2433", skin: "#f0c8a8", hair: "#e3c472", female: true, sc: 0.97, style: "plain", role: "teacher", hairStyle: "Curto", eyes: "#3d6e8f" } },
        { x: 86.35, z: 32.6, y: y, yaw: Math.PI / 2, name: "Coordenadora Márcia", look: { shirt: "#2f6b5a", pants: "#2a2a35", skin: "#a8714f", hair: "#1e140c", female: true, sc: 0.96, style: "plain", role: "teacher", hairStyle: "Coque", eyes: "#2a1a10" } }
      ];
      seats.forEach(function (s, i) {
        var n = g.makeNPC("teacher", s.look.shirt, s.look.pants, { x: s.x, z: s.z, y: s.y, yaw: s.yaw }, true, s.look.sc, "plain");
        g.setNPCModel(n, "coord" + i, s.look);
        n.displayName = s.name; n.roomName = "Coordenação"; n.x = s.x; n.z = s.z; n.y = s.y; n.yaw = s.yaw; n.staffWork = true;
        g.setSit(n, true);
      });
    } catch (e) { console.error("[npcs] coordination", e); }
  };
})();
