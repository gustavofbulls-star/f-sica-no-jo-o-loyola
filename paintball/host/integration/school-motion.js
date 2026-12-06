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

  // Keep the imported mocap and foot-contact solution, then soften joint transitions.
  // Cached quaternions avoid allocations per frame; seated/actions keep their exact poses.
  var previousMocap = window.__JL_MOCAP, poses = new WeakMap();
  var joints = ['hips', 'spine', 'chest', 'head', 'shL', 'shR', 'elL', 'elR', 'thL', 'thR', 'knL', 'knR', 'anL', 'anR'];
  window.__JL_MOCAP = function (rig, input, ret) {
    if (previousMocap) ret = previousMocap(rig, input, ret);
    if (!rig || !rig.bones) return ret;
    if (input.seated || input.busy || window.__JL_MOCAP_OFF) { poses.delete(rig); return ret; }
    var st = poses.get(rig), now = input.t || 0;
    if (!st) { st = { time: now, joints: {} }; poses.set(rig, st); }
    var delta = now - st.time, dt = Math.max(0, Math.min(.1, delta)); st.time = now;
    var walk = Math.max(0, Math.min(1, input.walk || 0));
    // A gentle pelvis roll and counter-sway make weight transfer read clearly.
    if (walk > .02) {
      var wave = Math.sin(input.phase || 0) * walk;
      rig.bones.hips.rotation.z *= .7;
      rig.bones.spine.rotation.z -= wave * .012;
      rig.bones.chest.rotation.y *= .85;
    }
    joints.forEach(function (key) {
      var bone = rig.bones[key]; if (!bone) return;
      var cached = st.joints[key];
      if (!cached) { st.joints[key] = bone.quaternion.clone(); return; }
      if (delta <= 0 || delta > .15) { cached.copy(bone.quaternion); return; }
      // Feet respond faster than shoulders to preserve heel/toe contact.
      var rate = /^(an|kn|th)/.test(key) ? 32 : key === 'head' ? 18 : 22;
      cached.slerp(bone.quaternion, 1 - Math.exp(-dt * rate)); bone.quaternion.copy(cached);
    });
    return ret;
  };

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
