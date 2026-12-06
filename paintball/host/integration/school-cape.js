// Lightweight shoulder-mounted cloth. No physics, movement or online timers are changed.
(function () {
  var texture = null, states = new WeakMap(), COLS = 10, ROWS = 16;
  function capeTexture(T) {
    if (texture) return texture;
    var c = document.createElement('canvas'); c.width = 512; c.height = 768;
    var x = c.getContext('2d');
    x.fillStyle = '#12646a'; x.fillRect(0, 0, 512, 768);
    for (var i = 0; i < 512; i += 2) {
      x.fillStyle = i % 4 ? 'rgba(255,255,255,.035)' : 'rgba(0,0,0,.04)'; x.fillRect(i, 0, 1, 768);
    }
    x.strokeStyle = '#d5ad4e'; x.lineWidth = 22; x.strokeRect(18, 16, 476, 736);
    x.strokeStyle = '#f3d68b'; x.lineWidth = 3; x.strokeRect(35, 31, 442, 704);
    x.fillStyle = '#0e4049'; x.beginPath(); x.moveTo(256, 180); x.lineTo(376, 245);
    x.lineTo(363, 419); x.lineTo(256, 480); x.lineTo(149, 419); x.lineTo(136, 245); x.closePath(); x.fill();
    x.strokeStyle = '#d5ad4e'; x.lineWidth = 6; x.stroke();
    x.save(); x.translate(256, 330); x.strokeStyle = '#f3d68b'; x.lineWidth = 7;
    for (var j = 0; j < 3; j++) { x.save(); x.rotate(j * Math.PI / 3); x.beginPath(); x.ellipse(0, 0, 94, 30, 0, 0, Math.PI * 2); x.stroke(); x.restore(); }
    x.fillStyle = '#f7df97'; x.beginPath(); x.arc(0, 0, 14, 0, Math.PI * 2); x.fill(); x.restore();
    for (var k = 0; k < 7; k++) { var cx = 64 + k * 64; x.beginPath(); x.moveTo(cx, 676); x.lineTo(cx + 15, 697); x.lineTo(cx, 718); x.lineTo(cx - 15, 697); x.closePath(); x.fill(); }
    texture = new T.CanvasTex(c); texture.colorSpace = T.SRGB; return texture;
  }
  function make(bone, T) {
    var geo = new T.Geo(), pos = [], uv = [], indices = [];
    for (var row = 0; row <= ROWS; row++) for (var col = 0; col <= COLS; col++) {
      pos.push(0, 0, 0); uv.push(col / COLS, 1 - row / ROWS);
      if (row < ROWS && col < COLS) { var a = row * (COLS + 1) + col, b = a + COLS + 1; indices.push(a, b, a + 1, a + 1, b, b + 1); }
    }
    geo.setAttribute('position', new T.Attr(new Float32Array(pos), 3));
    geo.setAttribute('uv', new T.Attr(new Float32Array(uv), 2)); geo.setIndex(indices);
    var mat = new T.Std({ map: capeTexture(T), side: 2, roughness: .88, metalness: .08 });
    var cloth = new T.Mesh(geo, mat); cloth.name = 'Skill cape de física — tecido'; cloth.frustumCulled = false;
    var root = new T.Group(); root.name = 'Skill cape de física'; root.position.set(0, .12, .19); root.add(cloth);
    var clasp = new T.Mesh(new T.Torus(.19, .035, 5, 14, Math.PI), new T.Std({ color: '#d5ad4e', metalness: .55, roughness: .4 }));
    clasp.rotation.x = Math.PI / 2; clasp.position.set(0, .005, -.1); root.add(clasp); bone.add(root);
    return { root: root, cloth: cloth, bone: bone, bend: 0, velocity: 0, side: 0, px: null, pz: 0 };
  }
  function drop(owner) {
    var s = states.get(owner); if (!s) return;
    s.root.removeFromParent(); s.root.traverse(function (m) { if (m.geometry) m.geometry.dispose(); if (m.material) m.material.dispose(); }); states.delete(owner);
  }
  function step(owner, rig, on, p, dt, time, show, seated) {
    var bone = rig && (rig.chest || (rig.bones && rig.bones.chest)), s = states.get(owner);
    if (!on || !bone) { drop(owner); return; }
    if (s && s.bone !== bone) { drop(owner); s = null; }
    if (!s) { s = make(bone, window.__JLT); states.set(owner, s); }
    s.root.visible = show; if (!show) { s.px = null; return; }
    dt = Math.min(.05, Math.max(0, dt || 0));
    var vx = s.px !== null && dt > 0 ? (p.x - s.px) / dt : 0, vz = s.px !== null && dt > 0 ? (p.z - s.pz) / dt : 0;
    s.px = p.x; s.pz = p.z;
    var speed = Math.min(6, Math.hypot(vx, vz)), yaw = p.yaw || 0;
    var target = Math.min(.5, speed * .075);
    s.velocity += ((target - s.bend) * 45 - s.velocity * 12) * dt; s.bend += s.velocity * dt;
    s.side += (Math.max(-.18, Math.min(.18, (vx * Math.cos(yaw) - vz * Math.sin(yaw)) * .035)) - s.side) * (1 - Math.exp(-dt * 8));
    var attr = s.cloth.geometry.attributes.position, sc = rig.sc || 1;
    for (var row = 0; row <= ROWS; row++) for (var col = 0; col <= COLS; col++) {
      var v = row / ROWS, u = col / COLS, edge = u * 2 - 1;
      var flutter = Math.sin(time * (3 + speed) - v * 7 + edge * 1.7) * (.008 + speed * .008) * v * v;
      attr.setXYZ(row * (COLS + 1) + col,
        (edge * (.23 + v * .13) - s.side * v * v) * sc,
        (-v * (seated ? .72 : 1.1) + Math.abs(edge) * .035 * v + s.bend * .14 * v * v) * sc,
        (.035 + .13 * v + .045 * edge * edge + s.bend * v * v + flutter) * sc);
    }
    attr.needsUpdate = true; s.cloth.geometry.computeVertexNormals();
  }
  window.__JL_CAPE = { step: step, drop: drop, states: states };
})();