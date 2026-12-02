// Browser-only visual budget. Never throttle updateNPCs, the game clock or network hooks.
(function () {
  var states = new WeakMap(), poses = new WeakMap(), shadowFlags = new WeakMap(), layerFlags = new WeakMap();
  var profiles = {
    alto: { pixels: 2073600, ratio: 1.5, near: 20, far: 90, shadow: 14, hz: 12 },
    medio: { pixels: 921600, ratio: 1, near: 14, far: 70, shadow: 10, hz: 10 },
    baixo: { pixels: 518400, ratio: 0.8, near: 10, far: 50, shadow: 7, hz: 6 }
  };
  function profile(g) { return profiles[g.quality && g.quality.level] || profiles.medio; }
  function pixelRatio(g, level, width, height) {
    var p = profile(g), dpr = window.devicePixelRatio || 1;
    var w = width || window.innerWidth || 1, h = height || window.innerHeight || 1;
    var cap = Math.min(dpr, p.ratio, Math.sqrt(p.pixels / Math.max(1, w * h)));
    var quality = g.quality || {};
    if (quality.pixelRatioCap) cap = Math.min(cap, quality.pixelRatioCap);
    if (/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) && quality.pixelRatioCapMobile) cap = Math.min(cap, quality.pixelRatioCapMobile);
    return Math.min(cap, level >= 5 ? 0.6 : level >= 4 ? 0.72 : level >= 3 ? 0.9 : cap);
  }
  function state(g) {
    var s = states.get(g);
    if (!s || s.scene !== g.scene) {
      s = { scene: g.scene, elapsed: 1, furniture: null, furnitureCount: 0, hidden: 0, reduced: 0, nearbyShadows: 0 };
      states.set(g, s);
    }
    return s;
  }
  function shadow(root, on) {
    root.traverse(function (o) {
      if (!o.isMesh) return;
      if (!shadowFlags.has(o)) shadowFlags.set(o, o.castShadow);
      o.castShadow = on && shadowFlags.get(o);
    });
  }
  function layer(root, hide) {
    root.traverse(function (o) {
      if (hide) {
        if (!layerFlags.has(o)) layerFlags.set(o, o.layers.mask);
        o.layers.set(7);
      } else if (layerFlags.has(o)) {
        o.layers.mask = layerFlags.get(o);
        layerFlags.delete(o);
      }
    });
  }
  function rooms(g) {
    var r = Object.values(g.world && g.world.rooms || {});
    // The upstairs staff room is not listed in world.rooms in the uploaded build.
    return r.concat([{ x0: 47.4, x1: 65.35, z0: 0.4, z1: 5.15, base: 3.5 }]);
  }
  function coveredFurniture(o, covered) {
    if (!o.isInstancedMesh || !o.castShadow || !o.count || !o.geometry) return false;
    if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
    var b = o.geometry.boundingBox;
    if (!b) return false;
    var cx = (b.min.x + b.max.x) / 2, cy = (b.min.y + b.max.y) / 2, cz = (b.min.z + b.max.z) / 2;
    var hx = (b.max.x - b.min.x) / 2, hy = (b.max.y - b.min.y) / 2, hz = (b.max.z - b.min.z) / 2;
    var a = o.instanceMatrix.array, w = o.matrixWorld.elements;
    for (var i = 0; i < o.count; i++) {
      var k = i * 16;
      var ix = a[k] * cx + a[k + 4] * cy + a[k + 8] * cz + a[k + 12];
      var iy = a[k + 1] * cx + a[k + 5] * cy + a[k + 9] * cz + a[k + 13];
      var iz = a[k + 2] * cx + a[k + 6] * cy + a[k + 10] * cz + a[k + 14];
      var x = w[0] * ix + w[4] * iy + w[8] * iz + w[12];
      var y = w[1] * ix + w[5] * iy + w[9] * iz + w[13];
      var z = w[2] * ix + w[6] * iy + w[10] * iz + w[14];
      var ey = Math.abs(w[1] * a[k] + w[5] * a[k + 1] + w[9] * a[k + 2]) * hx
        + Math.abs(w[1] * a[k + 4] + w[5] * a[k + 5] + w[9] * a[k + 6]) * hy
        + Math.abs(w[1] * a[k + 8] + w[5] * a[k + 9] + w[9] * a[k + 10]) * hz;
      // Keep walls, roofs and mixed indoor/outdoor batches casting shadows.
      if (ey * 2 > 2.2 || !covered.some(function (r) {
        return x > r.x0 && x < r.x1 && z > r.z0 && z < r.z1
          && y - ey >= r.base - 0.1 && y + ey < r.base + 2.4;
      })) return false;
    }
    return true;
  }
  function tick(g, dt) {
    var s = state(g);
    s.elapsed += dt;
    if (s.elapsed < 0.2 || !g.scene || !g.camera || !g.renderer) return;
    s.elapsed = 0;
    if (!s.furniture) {
      s.furniture = [];
      g.scene.updateMatrixWorld(true);
      var covered = rooms(g);
      g.scene.traverse(function (o) {
        if (coveredFurniture(o, covered)) { o.castShadow = false; s.furniture.push(o); }
      });
      s.furnitureCount = s.furniture.length;
    }
    var p = profile(g), level = g.perfLevel || 0, cam = g.camera.position;
    var fog = g.scene.fog, far = Math.min(p.far, fog && fog.far ? fog.far + 2 : p.far);
    var radius = p.shadow * (level >= 3 ? 0.7 : 1);
    s.hidden = s.reduced = s.nearbyShadows = 0;
    (g.npcs || []).forEach(function (n) {
      if (!n.mesh) return;
      var dx = n.x - cam.x, dz = n.z - cam.z, dy = (n.y - cam.y) * 2;
      var d2 = dx * dx + dz * dz + dy * dy;
      var on = !!g.renderer.shadowMap.enabled && d2 < radius * radius;
      shadow(n.mesh, on);
      if (on) s.nearbyShadows++;
      // Remote players always animate at full rate; online interpolation stays untouched.
      var hide = !n.__online && g.state === 'play' && !window.__JL_INV_ON && d2 > far * far;
      layer(n.mesh, hide);
      var hz = n.__online || d2 <= p.near * p.near ? 0 : Math.max(4, p.hz - level);
      var pose = poses.get(n);
      if (!pose) { pose = { last: -Infinity, bob: 0, sit: n.sit }; poses.set(n, pose); }
      pose.hidden = hide;
      pose.interval = hz ? 1 / hz : 0;
      if (hide) s.hidden++; else if (hz) s.reduced++;
    });
  }
  function skipPose(g, n) {
    if (n.__online || g.state !== 'play' || window.__JL_INV_ON) return false;
    var p = poses.get(n);
    if (!p || p.sit !== n.sit || !p.interval || p.last === -Infinity) return false;
    if (!p.hidden && g.time - p.last >= p.interval) return false;
    // Root translation and heading still update every frame, even with frozen limbs.
    n.mesh.position.y = n.y + p.bob;
    return true;
  }
  function posed(g, n, bob) {
    var p = poses.get(n);
    if (p) { p.last = g.time; p.bob = bob; p.sit = n.sit; }
  }
  window.__JL_SCHOOL_PERFORMANCE = { pixelRatio: pixelRatio, tick: tick, skipPose: skipPose, posed: posed,
    stats: function (g) { var s = state(g); return { furniture: s.furnitureCount, hidden: s.hidden, reduced: s.reduced, nearbyShadows: s.nearbyShadows }; } };
  window.__JL_PIXEL_RATIO = pixelRatio;
  window.__JL_SKIP_NPC_POSE = skipPose;
  window.__JL_NPC_POSED = posed;
  // Disable the obsolete frame-count policy: the replacement budgets animation by time.
  window.__JL_PERF = function () {};
  var previous = window.__JL_TICK;
  window.__JL_TICK = function (g, dt) { if (previous) previous(g, dt); tick(g, dt); };
})();