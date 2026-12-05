// Third-person locomotion and heading fixes for the imported school bundle.
// Visual only: never changes player position, NPC simulation or what is sent online.
(function () {
  var TAU = Math.PI * 2;
  function wrap(a) { while (a > Math.PI) a -= TAU; while (a < -Math.PI) a += TAU; return a; }
  // Player: the body turns toward the movement direction (strafe and diagonals) and
  // walks backwards, with the stride reversed, when moving away from the camera direction.
  var P = { off: 0, back: false, dir: 1, last: null, acc: 0 };
  function moveAngle(g) {
    var t = g.player, vx = g.moveVelX || 0, vz = g.moveVelZ || 0;
    if (Math.hypot(vx, vz) < 2e-4 || t.seated || g.emote) return null;
    var s = Math.sin(t.yaw), c = Math.cos(t.yaw);
    return Math.atan2(vx * c - vz * s, -(vx * s + vz * c));
  }
  function stride(g, phase, dt) {
    dt = Math.min(dt || 0.016, 0.05);
    var a = g.cameraMode === 'third' ? moveAngle(g) : null, target = 0;
    if (a !== null) {
      var abs = Math.abs(a);
      if (P.back ? abs < 1.55 : abs > 1.95) P.back = !P.back;
      target = P.back ? -wrap(a - Math.PI) : -a;
      // Keep the back-pedal turn moderate so the character still faces the camera side.
      target = Math.max(-1.25, Math.min(1.25, target));
    }
    P.dir = a !== null && P.back ? -1 : 1;
    P.off += wrap(target - P.off) * Math.min(1, dt * 10);
    if (P.last === null) P.acc = phase;
    else P.acc += (phase - P.last) * P.dir;
    P.last = phase;
    return P.acc;
  }
  function bodyYaw(g) {
    var rig = g.playerRig, k = P.off;
    // Upper body and head counter-rotate a little so the character keeps looking ahead.
    if (rig && Math.abs(k) > 0.01) {
      if (rig.bones && rig.bones.chest) rig.bones.chest.rotation.y -= k * 0.22;
      if (rig.head) rig.head.rotation.y -= k * 0.3;
    }
    return g.player.yaw + k;
  }
  function renderYaw(g) { return g.player.yaw + P.off; }

  // NPCs: remote players face where they walk; seated staff-room teachers face the table.
  var npcState = new WeakMap(), STAFF = /^arrived:staff-recess-(\d+)$/;
  function npcYaw(g, n) {
    var m = n.sit && STAFF.exec(n.destKey || '');
    if (m) { n.yaw = (+m[1]) % 2 ? 0 : Math.PI; return n.yaw; }
    if (!n.__online) return n.yaw;
    var st = npcState.get(n);
    if (!st) { st = { x: n.x, z: n.z, t: g.time, yaw: n.yaw }; npcState.set(n, st); return n.yaw; }
    var dt = Math.min(0.1, Math.max(0, g.time - st.t)), dx = n.x - st.x, dz = n.z - st.z;
    st.x = n.x; st.z = n.z; st.t = g.time;
    var target = !n.sit && dt > 0 && Math.hypot(dx, dz) > 0.25 * dt ? Math.atan2(-dx, -dz) : n.yaw;
    st.yaw += wrap(target - st.yaw) * Math.min(1, dt * 9);
    return st.yaw;
  }
  window.__JL_MOTION = { stride: stride, bodyYaw: bodyYaw, renderYaw: renderYaw, npcYaw: npcYaw, state: P };
  window.__JL_STRIDE = stride;
  window.__JL_BODY_YAW = bodyYaw;
  window.__JL_BODY_YAW_R = renderYaw;
  window.__JL_NPC_YAW = npcYaw;
})();
