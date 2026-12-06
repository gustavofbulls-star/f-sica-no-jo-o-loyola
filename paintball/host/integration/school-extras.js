// Extras patched into the imported school: admin crown/[ADM] tag, golden aura, subtle Inverted Loyola trail.
(function () {
  var T = function () { return window.__JLT; };
  var CROWN = '<svg viewBox="0 0 20 16" width="14" height="11" style="vertical-align:-1px;margin-right:2px"><path d="M2 13 1 4l5 4 4-7 4 7 5-4-1 9z" fill="#f2c230" stroke="#6b4a00" stroke-width="1.3" stroke-linejoin="round"/><rect x="2" y="13" width="16" height="2.4" fill="#d9a415" stroke="#6b4a00" stroke-width="1"/></svg>';
  window.__JL_ADM_HTML = '<span style="white-space:nowrap">' + CROWN + '<span style="color:#9a7209;font-weight:900;text-shadow:0 1px 0 #000">[ADM]</span></span> ';
  window.__JL_ME = window.__JL_ME || { admin: false, nick: '' };
  window.__JL_IS_ADM_LINE = function (o) { return !!(o.adm || (window.__JL_ME.admin && o.who && o.who === window.__JL_ME.nick && (o.kind === 'pub' || o.kind === 'online'))); };

  var drawCrown = function (x, cx, cy, s) {
    x.save(); x.translate(cx, cy); x.scale(s, s);
    x.beginPath(); x.moveTo(-10, 6); x.lineTo(-11, -5); x.lineTo(-5, 0); x.lineTo(0, -9); x.lineTo(5, 0); x.lineTo(11, -5); x.lineTo(10, 6); x.closePath();
    x.fillStyle = '#f2c230'; x.strokeStyle = '#4a3300'; x.lineWidth = 1.6; x.fill(); x.stroke();
    x.fillStyle = '#d9a415'; x.fillRect(-10, 6, 20, 3.4); x.strokeRect(-10, 6, 20, 3.4); x.restore();
  };
  // Remote name tag; admins get a crown and a dark-gold [ADM] prefix.
  window.__JL_NAMETAG = function (n, data, label) {
    var admin = !!(data && data.admin), r = { npc: n, aura: !!(admin && data.aura), cape: !!(admin && data.physicsCape), admin: admin };
    REMOTES.push(r);
    if (!admin) { r.tag = label(n.displayName); n.__jlR = r; return r.tag; }
    var t = T(), c = document.createElement('canvas'); c.width = 640; c.height = 96; var x = c.getContext('2d');
    x.font = 'bold 30px Georgia'; x.textBaseline = 'middle'; x.lineWidth = 6; x.strokeStyle = '#171511';
    var pre = '[ADM] ', w1 = x.measureText(pre).width, w2 = x.measureText(n.displayName).width, tot = 40 + w1 + w2, s0 = 320 - tot / 2;
    drawCrown(x, s0 + 15, 46, 1.5);
    x.strokeText(pre, s0 + 40, 48); x.fillStyle = '#9a7209'; x.fillText(pre, s0 + 40, 48);
    x.strokeText(n.displayName, s0 + 40 + w1, 48); x.fillStyle = '#ffe761'; x.fillText(n.displayName, s0 + 40 + w1, 48);
    var tx = new t.CanvasTex(c); tx.colorSpace = t.SRGB;
    var sp = new t.Sprite(new t.SpriteMat({ map: tx, transparent: true, depthWrite: false })); sp.scale.set(3.5, 0.55, 1);
    r.tag = sp; n.__jlR = r; return sp;
  };
  var REMOTES = [];
  window.__JL_REMOTE_UPD = function (r, d) { if (r && r.npc && r.npc.__jlR) { r.npc.__jlR.aura = !!(d && d.admin && d.aura); r.npc.__jlR.cape = !!(d && d.admin && d.physicsCape); } };

  // ---------- Aura ----------
  var flameTex = null, dotTex = null, discTex = null;
  var mkTex = function (w, h, fn) { var c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); var tx = new (T().CanvasTex)(c); tx.colorSpace = T().SRGB; return tx; };
  var textures = function () {
    if (flameTex) return;
    flameTex = mkTex(128, 256, function (x, w, h) {
      for (var i = 0; i < 9; i++) {
        var cx = 12 + i * 13, bw = 3 + i % 3, y0 = (i * 67) % h, len = 130 + i % 4 * 25;
        var g = x.createLinearGradient(0, y0, 0, y0 + len); g.addColorStop(0, 'rgba(255,200,60,0)'); g.addColorStop(.4, 'rgba(255,230,150,.65)'); g.addColorStop(1, 'rgba(255,180,30,0)');
        x.strokeStyle = g; x.lineWidth = bw; x.lineCap = 'round';
        for (var copy = -1; copy <= 0; copy++) { var yy = y0 + copy * h; x.beginPath(); x.moveTo(cx - 8, yy); x.bezierCurveTo(cx + 18, yy + len * .3, cx - 15, yy + len * .7, cx, yy + len); x.stroke(); }
      }
      var m = x.createLinearGradient(0, 0, w, 0); m.addColorStop(0, 'rgba(0,0,0,1)'); m.addColorStop(.25, 'rgba(0,0,0,0)'); m.addColorStop(.75, 'rgba(0,0,0,0)'); m.addColorStop(1, 'rgba(0,0,0,1)');
      x.globalCompositeOperation = 'destination-out'; x.fillStyle = m; x.fillRect(0, 0, w, h);
    });
    flameTex.wrapS = flameTex.wrapT = 1000; // RepeatWrapping
    dotTex = mkTex(64, 64, function (x) { var g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,250,220,1)'); g.addColorStop(.3, 'rgba(255,205,70,.9)'); g.addColorStop(1, 'rgba(255,170,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); });
    discTex = mkTex(128, 128, function (x) { var g = x.createRadialGradient(64, 64, 10, 64, 64, 64); g.addColorStop(0, 'rgba(255,215,90,.55)'); g.addColorStop(.6, 'rgba(255,180,40,.25)'); g.addColorStop(1, 'rgba(255,160,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); });
  };
  var N = 48;
  var makeAura = function (scene) {
    textures(); var t = T(), root = new t.Group(), shells = [];
    var fm = new t.Basic({ map: flameTex, transparent: true, depthWrite: false, blending: 2, side: 2, color: '#ffc93c', opacity: 0.75, fog: false });
    for (var i = 0; i < 6; i++) {
      // Curved ribbons avoid the intersecting flat sheets of the previous aura.
      var positions = [], uvs = [], indices = [], geo = new t.Geo();
      for (var row = 0; row <= 12; row++) for (var col = 0; col <= 6; col++) {
        var v = row / 12, u = col / 6, a = i / 6 * Math.PI * 2 + (u - .5) * 1.05;
        var radius = .31 + .1 * Math.sin(v * Math.PI) - .12 * v * v;
        positions.push(Math.sin(a) * radius, v * 1.95, Math.cos(a) * radius); uvs.push(u, v);
        if (row < 12 && col < 6) { var k = row * 7 + col; indices.push(k, k + 7, k + 1, k + 1, k + 7, k + 8); }
      }
      geo.setAttribute('position', new t.Attr(new Float32Array(positions), 3)); geo.setAttribute('uv', new t.Attr(new Float32Array(uvs), 2)); geo.setIndex(indices);
      var p = new t.Mesh(geo, fm); p.frustumCulled = false; root.add(p); shells.push(p);
    }
    var disc = new t.Mesh(new t.Circle(0.8, 24), new t.Basic({ map: discTex, transparent: true, depthWrite: false, blending: 2, fog: false }));
    disc.rotation.x = -Math.PI / 2; disc.position.y = 0.04; root.add(disc);
    var pos = new Float32Array(N * 3), geo = new t.Geo(); geo.setAttribute('position', new t.Attr(pos, 3));
    var pts = new t.Points(geo, new t.PointsMat({ map: dotTex, size: 0.09, transparent: true, depthWrite: false, blending: 2, color: '#ffd76a', fog: false }));
    pts.frustumCulled = false; scene.add(root); scene.add(pts);
    var life = []; for (var k = 0; k < N; k++) life.push({ t: Math.random() * 2, x: 0, y: -999, z: 0, vy: 0 });
    return { root: root, shells: shells, disc: disc, fm: fm, pts: pts, pos: pos, life: life, px: null, pz: 0, lean: 0, dir: 0 };
  };
  var dropAura = function (A, scene) { if (!A) return; scene.remove(A.root); scene.remove(A.pts); A.root.traverse(function(m) { if(m.geometry) m.geometry.dispose(); }); A.fm.dispose(); A.disc.material.dispose(); A.pts.geometry.dispose(); A.pts.material.dispose(); };
  var stepAura = function (A, x, y, z, dt, time, show) {
    A.root.visible = A.pts.visible = show; if (!show) { A.px = null; return; }
    var vx = 0, vz = 0; if (A.px !== null && dt > 0) { vx = (x - A.px) / dt; vz = (z - A.pz) / dt; } A.px = x; A.pz = z;
    var sp = Math.min(6, Math.hypot(vx, vz)); A.lean += (Math.min(0.35, sp * 0.07) - A.lean) * Math.min(1, dt * 6);
    if (sp > 0.2) A.dir = Math.atan2(vx, vz);
    A.root.position.set(x, y, z);
    A.root.rotation.set(0, 0, 0);
    // Lean the flames against the movement.
    A.root.rotateY(A.dir); A.root.rotateX(-A.lean); A.root.rotateY(-A.dir);
    flameTex.offset.y = -time * (0.7 + sp * 0.25);
    A.fm.opacity = 0.42 + 0.06 * Math.sin(time * 2.5) + Math.min(0.18, sp * 0.03);
    A.shells.forEach(function (s, i) { s.scale.y = 1 + 0.055 * Math.sin(time * 3 + i * 1.7) + sp * 0.025; s.rotation.y = .07 * Math.sin(time * 1.8 + i); });
    A.disc.rotation.set(-Math.PI / 2, 0, 0); A.disc.quaternion.premultiply(A.root.quaternion.clone().invert());
    // Sparks are world-space, so they stream behind a moving player.
    for (var k = 0; k < N; k++) {
      var L = A.life[k]; L.t -= dt;
      if (L.t <= 0) { var a = Math.random() * 6.283, r = 0.25 + Math.random() * 0.35; L.x = x + Math.sin(a) * r; L.z = z + Math.cos(a) * r; L.y = y + Math.random() * 1.6; L.vy = 0.4 + Math.random() * 0.8; L.t = 0.8 + Math.random() * 1.4; }
      L.y += L.vy * dt; L.x += Math.sin(time * 3 + k) * 0.08 * dt; A.pos[k * 3] = L.x; A.pos[k * 3 + 1] = L.y; A.pos[k * 3 + 2] = L.z;
    }
    A.pts.geometry.attributes.position.needsUpdate = true;
  };
  var MY = null, TIME = 0;
  var prevPost = window.__JL_POSTANIM;
  window.__JL_POSTANIM = function (g, dt) {
    if (prevPost) prevPost(g, dt);
    try {
      dt = Math.min(.05, Math.max(0, dt || 0)); TIME += dt; var kind = g.equipment && g.equipment.cape && g.equipment.cape.kind, on = kind === 'aura';
      window.__JL_AURA_ON = on;
      window.__JL_CAPE_ON = kind === 'skillCapeFisica';
      var p = g.player, show = !!(g.avatarMesh && g.avatarMesh.visible);
      window.__JL_CAPE.step(g, g.playerRig, window.__JL_CAPE_ON, {x:p.x,y:p.y,z:p.z,yaw:g.avatarMesh ? g.avatarMesh.rotation.y : p.yaw}, dt, TIME, show, p.seated);
      if (on && !MY) MY = makeAura(g.scene); if (!on && MY) { dropAura(MY, g.scene); MY = null; }
      if (MY) stepAura(MY, p.x, p.y, p.z, dt, TIME, show);
      for (var i = REMOTES.length - 1; i >= 0; i--) {
        var r = REMOTES[i], m = r.npc && r.npc.mesh, alive = m && m.parent;
        if (!alive) { dropAura(r.A, g.scene); window.__JL_CAPE.drop(r.npc); REMOTES.splice(i, 1); continue; }
        window.__JL_CAPE.step(r.npc, r.npc.rig, r.cape && !r.aura, {x:m.position.x,y:m.position.y,z:m.position.z,yaw:m.rotation.y}, dt, TIME, m.visible, r.npc.sit);
        if (r.aura && !r.A) r.A = makeAura(g.scene); if (!r.aura && r.A) { dropAura(r.A, g.scene); r.A = null; }
        if (r.A) stepAura(r.A, m.position.x, m.position.y, m.position.z, dt, TIME, m.visible);
      }
    } catch (e) {}
  };

  // ---------- Subtle Inverted Loyola trail ----------
  // The shared floor trail is bright yellow in the school; in the Upside Down it becomes faint drifting embers.
  var trailDone = false;
  var prevTick = window.__JL_TICK;
  window.__JL_TICK = function (g, dt) {
    if (prevTick) prevTick(g, dt);
    try {
      var tr = g.trail; if (!tr || trailDone) return; trailDone = true;
      var mat = tr.material, raw = mat.opacity, base = mat.color.clone(), ember = mat.color.clone().set('#ff7a4a');
      Object.defineProperty(mat, 'opacity', {
        configurable: true,
        get: function () { return window.__JL_INV_ON ? 0.16 + 0.1 * Math.max(0, Math.sin(TIME * 2.2)) : raw; },
        set: function (v) { raw = v; }
      });
      var prevT = window.__JL_TICK;
      window.__JL_TICK = function (g2, dt2) { prevT(g2, dt2); try { mat.color.copy(window.__JL_INV_ON ? ember : base); } catch (e) {} };
    } catch (e) {}
  };
})();
