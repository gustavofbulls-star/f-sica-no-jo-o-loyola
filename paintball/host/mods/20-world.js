// World additions built with the school's own builder (instanced boxes = cheap) plus a few shared-material meshes.
(function () {
  var L = window.__JL_MODS_LIST;
  var Z = function (u) { return u * 0.05; };
  L.push(function (n, scene, T) {
    var mats = {};
    var M = function (c, o) {
      var k = c + JSON.stringify(o || {});
      if (!mats[k]) { var p = { color: c, roughness: 0.6, metalness: 0 }; if (o) for (var q in o) p[q] = o[q]; mats[k] = new T.Std(p); }
      return mats[k];
    };
    var add = function (geo, mat, x, y, z, rx, ry, rz, sx, sy, sz) {
      var m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx || 0, ry || 0, rz || 0);
      if (sx) m.scale.set(sx, sy || sx, sz || sx);
      m.castShadow = false; m.receiveShadow = true; scene.add(m); return m;
    };
    var B = function (x0, y0, z0, x1, y1, z1, c, col) { n.box(x0, y0, z0, x1, y1, z1, c, !!col); };
    var tl = new T.TexLoader();
    var tex = function (url) { var t = tl.load(url); t.colorSpace = T.SRGB; t.anisotropy = 4; return t; };
    var canvasTex = function (w, h, draw) { var c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); var t = new T.CanvasTex(c); t.colorSpace = T.SRGB; return t; };
    var plane = function (w, h, mat, x, y, z, ry) { return add(new T.Plane(w, h), mat, x, y, z, 0, ry || 0, 0); };
    var cyl = function (rt, rb, h, seg) { return new T.Cyl(rt, rb, h, seg || 12); };
    // shelf of books along the x axis (front faces +z or -z)
    var books = function (x0, x1, y, zBack, zFront, seed) {
      var cols = ["#7a3029", "#315b83", "#b49a55", "#586d4b", "#513c58", "#a4572b", "#2d6a6a", "#8c2f4a", "#c9b27a"];
      var x = x0, i = seed || 0;
      while (x < x1 - 0.05) { var w = 0.03 + ((i * 37) % 5) * 0.008, h = 0.2 + ((i * 53) % 4) * 0.035; B(x, y, Math.min(zBack, zFront), Math.min(x + w, x1), y + h, Math.max(zBack, zFront), cols[i % cols.length]); x += w + 0.004; i++; }
    };
    var booksZ = function (z0, z1, y, xBack, xFront, seed) {
      var cols = ["#7a3029", "#315b83", "#b49a55", "#586d4b", "#513c58", "#a4572b", "#2d6a6a", "#8c2f4a"];
      var z = z0, i = seed || 0;
      while (z < z1 - 0.05) { var w = 0.03 + ((i * 37) % 5) * 0.008, h = 0.2 + ((i * 53) % 4) * 0.035; B(Math.min(xBack, xFront), y, z, Math.max(xBack, xFront), y + h, Math.min(z + w, z1), cols[i % cols.length]); z += w + 0.004; i++; }
    };
    var plant = function (x, y, z, s) {
      s = s || 1;
      add(cyl(0.17 * s, 0.13 * s, 0.34 * s, 12), M("#8a5a3a"), x, y + 0.17 * s, z);
      add(new T.Ico(0.32 * s, 1), M("#3f7d3a", { flatShading: true }), x, y + 0.62 * s, z, 0, 0.4, 0, 1, 1.25, 1);
      add(new T.Ico(0.22 * s, 1), M("#4f9446", { flatShading: true }), x + 0.12 * s, y + 0.9 * s, z - 0.05, 0, 1, 0);
    };
    var brasao = tex("/assets/brasao-colegio-DHMkxWYF.png");
    var flagTex = function (kind) {
      return canvasTex(210, 147, function (g, w, h) {
        if (kind === "br") { g.fillStyle = "#009c3b"; g.fillRect(0, 0, w, h); g.fillStyle = "#ffdf00"; g.beginPath(); g.moveTo(w / 2, 12); g.lineTo(w - 14, h / 2); g.lineTo(w / 2, h - 12); g.lineTo(14, h / 2); g.fill(); g.fillStyle = "#002776"; g.beginPath(); g.arc(w / 2, h / 2, 36, 0, 7); g.fill(); g.strokeStyle = "#fff"; g.lineWidth = 5; g.beginPath(); g.arc(w / 2 + 8, h / 2 + 40, 52, Math.PI * 1.13, Math.PI * 1.62); g.stroke(); }
        else { g.fillStyle = "#00843d"; g.fillRect(0, 0, w, h); g.fillStyle = "#fff"; g.beginPath(); g.moveTo(0, h); g.lineTo(0, h * 0.66); g.lineTo(w, 0); g.lineTo(w, h * 0.34); g.fill(); g.fillStyle = "#1b3f94"; g.beginPath(); g.arc(w / 2, h / 2, 30, 0, 7); g.fill(); }
      });
    };

    // ================= DIREÇÃO (y=1; x 77.9..89.75; z 34.3..41.4) =================
    (function () {
      var y = 1, X0 = Z(1558), X1 = Z(1795), Z0 = Z(686), Z1 = Z(828);
      n.pbox(1558, 686, 1795, 828, 1, 1.012, "#6e4b31");
      // parquet strips + rug
      for (var i = 0; i < 12; i++) B(X0 + 0.1, y + 0.0125, Z0 + 0.1 + i * 0.59, X1 - 0.1, y + 0.0135, Z0 + 0.12 + i * 0.59, "#5a3b25");
      B(81.6, y + 0.014, 35.4, 88.9, y + 0.02, 40.3, "#6d1f2a"); B(81.85, y + 0.0201, 35.65, 88.65, y + 0.022, 40.05, "#8a2c38");
      // wood wainscot
      B(X1 - 0.16, y, Z0 + 0.1, X1 - 0.1, y + 1.05, Z1 - 0.1, "#4a2f1c"); B(X1 - 0.17, y + 1.05, Z0 + 0.1, X1 - 0.09, y + 1.09, Z1 - 0.1, "#3a2414");
      B(X0 + 0.1, y, Z0 + 0.1, X1 - 0.1, y + 1.05, Z0 + 0.16, "#4a2f1c"); B(X0 + 0.1, y, Z1 - 0.16, X1 - 0.1, y + 1.05, Z1 - 0.1, "#4a2f1c");
      // executive desk (faces the door, west)
      var t = 85, r = 37.85;
      B(t - 0.55, y, r - 1.3, t + 0.55, y + 0.05, r + 1.3, "#2e1c10");
      B(t - 0.55, y + 0.05, r - 1.3, t + 0.35, y + 0.78, r - 0.75, "#4b2e1a", 1); B(t - 0.55, y + 0.05, r + 0.75, t + 0.35, y + 0.78, r + 1.3, "#4b2e1a", 1);
      B(t - 0.58, y + 0.1, r - 0.75, t - 0.5, y + 0.74, r + 0.75, "#3b2414", 1);
      B(t - 0.62, y + 0.78, r - 1.36, t + 0.58, y + 0.84, r + 1.36, "#5c3a22", 1);
      B(t - 0.55, y + 0.841, r - 0.6, t + 0.2, y + 0.845, r + 0.45, "#2b4a35");
      for (var k = 0; k < 3; k++) { B(t + 0.351, y + 0.15 + k * 0.22, r - 1.25, t + 0.36, y + 0.33 + k * 0.22, r - 0.8, "#5c3a22"); B(t + 0.36, y + 0.23 + k * 0.22, r - 1.06, t + 0.38, y + 0.25 + k * 0.22, r - 0.99, "#c5a767"); }
      // monitor (faces the director), keyboard, phone, papers, pen holder, trays
      B(t + 0.05, y + 0.845, r - 1.15, t + 0.25, y + 0.86, r - 0.85, "#222"); B(t + 0.12, y + 0.86, r - 1.03, t + 0.16, y + 1.0, r - 0.97, "#222");
      B(t + 0.02, y + 0.98, r - 1.3, t + 0.07, y + 1.36, r - 0.7, "#151515"); B(t + 0.071, y + 1.0, r - 1.27, t + 0.074, y + 1.34, r - 0.73, "e:#2e5f8c");
      B(t + 0.2, y + 0.845, r - 0.6, t + 0.36, y + 0.86, r - 0.15, "#1d1d1d");
      B(t - 0.2, y + 0.845, r + 0.75, t + 0.05, y + 0.9, r + 1.0, "#1c1c1c"); B(t - 0.17, y + 0.9, r + 0.8, t - 0.05, y + 0.93, r + 0.95, "#2c2c2c");
      B(t - 0.4, y + 0.845, r - 0.35, t - 0.1, y + 0.85, r - 0.12, "#f4f1e6"); B(t - 0.38, y + 0.85, r + 0.05, t - 0.08, y + 0.856, r + 0.28, "#ece6d4");
      add(cyl(0.04, 0.04, 0.11, 10), M("#202020"), t - 0.42, y + 0.9, r + 0.55);
      for (var pn = 0; pn < 3; pn++) add(cyl(0.006, 0.006, 0.16, 6), M(["#1b3f94", "#c01818", "#111"][pn]), t - 0.42 + (pn - 1) * 0.015, y + 0.97, r + 0.55, 0.15 * (pn - 1), 0, 0.1);
      B(t - 0.15, y + 0.845, r + 0.3, t + 0.15, y + 0.9, r + 0.6, "#3a2414"); B(t - 0.13, y + 0.9, r + 0.32, t + 0.13, y + 0.905, r + 0.58, "#f4f1e6");
      // name plate facing visitors
      var plate = canvasTex(256, 64, function (g, w, h) { g.fillStyle = "#c9a84a"; g.fillRect(0, 0, w, h); g.strokeStyle = "#7a5f20"; g.lineWidth = 4; g.strokeRect(3, 3, w - 6, h - 6); g.fillStyle = "#2a1d08"; g.font = "bold 22px Georgia"; g.textAlign = "center"; g.fillText("DIRETOR CLÁUDIO", w / 2, 40); });
      B(t - 0.6, y + 0.84, r - 0.33, t - 0.5, y + 0.92, r + 0.33, "#3a2414");
      plane(0.62, 0.075, new T.Basic({ map: plate }), t - 0.605, y + 0.885, r, -Math.PI / 2);
      // executive chair (director side)
      var cx = 86.25;
      B(cx - 0.28, y + 0.42, r - 0.3, cx + 0.28, y + 0.52, r + 0.3, "#111", 0); B(cx + 0.22, y + 0.52, r - 0.3, cx + 0.34, y + 1.55, r + 0.3, "#151515");
      B(cx - 0.03, y + 0.05, r - 0.03, cx + 0.03, y + 0.42, r + 0.03, "#555"); B(cx - 0.3, y, r - 0.04, cx + 0.3, y + 0.05, r + 0.04, "#333"); B(cx - 0.04, y, r - 0.3, cx + 0.04, y + 0.05, r + 0.3, "#333");
      B(cx - 0.2, y + 0.6, r - 0.34, cx + 0.15, y + 0.66, r - 0.29, "#111"); B(cx - 0.2, y + 0.6, r + 0.29, cx + 0.15, y + 0.66, r + 0.34, "#111");
      n.colliders.push({ x0: cx - 0.3, x1: cx + 0.35, y0: y, y1: y + 1.55, z0: r - 0.32, z1: r + 0.32 });
      // visitor chairs (well clear of the desk so standing up works)
      n.chair(83.25, r - 0.65, y, 1, 0, "#5a1f1f"); n.chair(83.25, r + 0.65, y, 1, 0, "#5a1f1f");
      // wall behind the director: crest, flags, diplomas
      var crestM = new T.Basic({ map: brasao, transparent: true, toneMapped: false });
      B(X1 - 0.12, y + 1.55, r - 0.42, X1 - 0.09, y + 2.55, r + 0.42, "#3a2414");
      plane(0.74, 0.92, crestM, X1 - 0.135, y + 2.05, r, -Math.PI / 2);
      [[r - 1.15, "br"], [r + 1.15, "pr"]].forEach(function (f) {
        add(cyl(0.02, 0.02, 2.1, 8), M("#c9a84a", { metalness: 0.6, roughness: 0.3 }), X1 - 0.45, y + 1.05, f[0]);
        add(cyl(0.16, 0.2, 0.06, 12), M("#2a2a2a"), X1 - 0.45, y + 0.03, f[0]);
        var fm = new T.Std({ map: flagTex(f[1]), side: 2, roughness: 0.9 });
        add(new T.Plane(0.7, 0.49), fm, X1 - 0.45, y + 1.78, f[0] + (f[1] === "br" ? -0.36 : 0.36), 0, Math.PI / 2, 0);
      });
      [[r - 2.4, "#f3efe0"], [r + 2.4, "#f3efe0"]].forEach(function (d) { B(X1 - 0.12, y + 1.65, d[0] - 0.3, X1 - 0.1, y + 2.1, d[0] + 0.3, "#5c3a22"); B(X1 - 0.125, y + 1.69, d[0] - 0.26, X1 - 0.12, y + 2.06, d[0] + 0.26, d[1]); });
      // bookcase (south wall)
      var bz0 = Z1 - 0.52, bz1 = Z1 - 0.12;
      B(85.9, y, bz0, 89.5, y + 2.25, bz1, "#4a2f1c", 1);
      for (var s = 0; s < 5; s++) { var sy = y + 0.12 + s * 0.44; B(85.95, sy, bz0 - 0.005, 89.45, sy + 0.025, bz1, "#5c3a22"); if (s < 4) books(86.05, 89.35, sy + 0.025, bz0 + 0.08, bz1 - 0.04, s * 7); }
      // filing cabinets + safe (north wall)
      B(87.4, y, Z0 + 0.12, 88.0, y + 1.32, Z0 + 0.72, "#7c8288", 1); for (var dI = 0; dI < 3; dI++) { B(87.42, y + 0.1 + dI * 0.42, Z0 + 0.721, 87.98, y + 0.48 + dI * 0.42, Z0 + 0.725, "#8d949a"); B(87.65, y + 0.36 + dI * 0.42, Z0 + 0.725, 87.75, y + 0.39 + dI * 0.42, Z0 + 0.74, "#333"); }
      B(88.2, y, Z0 + 0.12, 88.85, y + 0.8, Z0 + 0.72, "#3b3f44", 1); add(cyl(0.07, 0.07, 0.03, 16), M("#c0c4c8", { metalness: 0.7, roughness: 0.3 }), 88.52, y + 0.45, Z0 + 0.735, Math.PI / 2, 0, 0);
      // meeting corner: leather sofa + coffee table
      B(79.0, y, Z0 + 0.15, 81.6, y + 0.45, Z0 + 0.95, "#3a1b12", 1); B(79.0, y + 0.45, Z0 + 0.15, 81.6, y + 0.95, Z0 + 0.38, "#3a1b12"); B(78.85, y, Z0 + 0.15, 79.05, y + 0.7, Z0 + 0.95, "#30160e"); B(81.55, y, Z0 + 0.15, 81.75, y + 0.7, Z0 + 0.95, "#30160e");
      B(79.1, y + 0.45, Z0 + 0.38, 80.27, y + 0.53, Z0 + 0.92, "#4a2418"); B(80.33, y + 0.45, Z0 + 0.38, 81.5, y + 0.53, Z0 + 0.92, "#4a2418");
      B(79.6, y, Z0 + 1.35, 81.0, y + 0.42, Z0 + 1.95, "#2e1c10", 1); B(79.55, y + 0.42, Z0 + 1.3, 81.05, y + 0.46, Z0 + 2.0, "#5c3a22");
      B(80.0, y + 0.46, Z0 + 1.45, 80.35, y + 0.48, Z0 + 1.7, "#b03030");
      plant(X0 + 0.45, y, Z0 + 0.45, 1.1); plant(X1 - 0.45, y, Z1 - 0.95, 1.2);
      // wall clock above the door wall
      var clock = canvasTex(128, 128, function (g) { g.fillStyle = "#fff"; g.beginPath(); g.arc(64, 64, 60, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = "#222"; g.stroke(); g.fillStyle = "#222"; for (var a = 0; a < 12; a++) { var an = a / 12 * Math.PI * 2; g.fillRect(64 + Math.cos(an) * 48 - 3, 64 + Math.sin(an) * 48 - 3, 6, 6); } g.lineWidth = 5; g.beginPath(); g.moveTo(64, 64); g.lineTo(64, 26); g.moveTo(64, 64); g.lineTo(92, 70); g.stroke(); });
      plane(0.42, 0.42, new T.Basic({ map: clock, transparent: true }), X0 + 0.115, y + 2.55, 39.6, Math.PI / 2);
    })();

    // ================= COORDENAÇÃO (y=1; x 77.9..89.75; z 28.25..34.3) =================
    (function () {
      var y = 1, X0 = Z(1558), X1 = Z(1795), Z0 = Z(565), Z1 = Z(686);
      n.pbox(1558, 565, 1795, 686, 1, 1.012, "#cfc5b0");
      for (var i = 0; i < 20; i++) B(X0 + 0.1 + i * 0.6, y + 0.0125, Z0 + 0.1, X0 + 0.11 + i * 0.6, y + 0.0132, Z1 - 0.1, "#b8ae98");
      var desk = function (zc) {
        var x0 = 85.0, x1 = 85.8;
        B(x0, y + 0.74, zc - 0.85, x1, y + 0.78, zc + 0.85, "#d8c7a5", 1);
        B(x0 + 0.02, y, zc - 0.83, x0 + 0.06, y + 0.74, zc + 0.8, "#9a8a6c"); B(x0, y, zc + 0.35, x1, y + 0.74, zc + 0.83, "#b3a184", 1); B(x0, y, zc - 0.85, x1, y + 0.74, zc - 0.79, "#9a8a6c", 1);
        for (var d = 0; d < 3; d++) B(x1 + 0.001, y + 0.08 + d * 0.22, zc + 0.4, x1 + 0.006, y + 0.26 + d * 0.22, zc + 0.78, "#c4b393");
        // monitor faces the staff member (east side)
        B(x0 + 0.15, y + 0.78, zc - 0.33, x0 + 0.3, y + 0.79, zc - 0.03, "#222"); B(x0 + 0.2, y + 0.79, zc - 0.21, x0 + 0.24, y + 0.95, zc - 0.15, "#222");
        B(x0 + 0.12, y + 0.93, zc - 0.48, x0 + 0.17, y + 1.27, zc + 0.12, "#141414"); B(x0 + 0.171, y + 0.95, zc - 0.46, x0 + 0.174, y + 1.25, zc + 0.1, "e:#3d7fb5");
        B(x0 + 0.42, y + 0.78, zc - 0.4, x0 + 0.58, y + 0.795, zc + 0.05, "#1d1d1d"); B(x0 + 0.45, y + 0.78, zc + 0.12, x0 + 0.62, y + 0.784, zc + 0.3, "#24365a");
        B(x0 + 0.1, y + 0.78, zc + 0.35, x0 + 0.42, y + 0.84, zc + 0.75, "#3a5f8a"); B(x0 + 0.12, y + 0.84, zc + 0.37, x0 + 0.4, y + 0.845, zc + 0.73, "#f4f1e6");
        add(cyl(0.045, 0.04, 0.1, 10), M("#e9e3d6"), x0 + 0.62, y + 0.83, zc - 0.62);
        // staff chair + two visitor chairs
        n.chair(86.35, zc - 0.15, y, -1, 0, "#202634"); n.chair(84.3, zc - 0.45, y, 1, 0, "#6b7a8f"); n.chair(84.3, zc + 0.35, y, 1, 0, "#6b7a8f");
      };
      desk(29.85); desk(32.75);
      // binders shelves + filing cabinets on the east wall
      B(X1 - 0.5, y, Z0 + 0.2, X1 - 0.12, y + 2.1, Z0 + 2.4, "#8a6f4c", 1);
      for (var s = 0; s < 4; s++) { var sy = y + 0.1 + s * 0.5; B(X1 - 0.5, sy, Z0 + 0.2, X1 - 0.12, sy + 0.025, Z0 + 2.4, "#a2875f"); var cols = ["#2f5d9a", "#c0392b", "#27ae60", "#f1c40f", "#8e44ad", "#16a085"]; for (var b = 0; b < 16; b++) B(X1 - 0.46, sy + 0.025, Z0 + 0.26 + b * 0.13, X1 - 0.16, sy + 0.34, Z0 + 0.34 + b * 0.13, cols[(b + s) % 6]); }
      for (var f = 0; f < 3; f++) { var z0 = Z0 + 2.7 + f * 0.62; B(X1 - 0.62, y, z0, X1 - 0.12, y + 1.32, z0 + 0.55, "#7c8288", 1); for (var d2 = 0; d2 < 4; d2++) { B(X1 - 0.625, y + 0.06 + d2 * 0.32, z0 + 0.03, X1 - 0.62, y + 0.34 + d2 * 0.32, z0 + 0.52, "#8d949a"); B(X1 - 0.64, y + 0.25 + d2 * 0.32, z0 + 0.22, X1 - 0.625, y + 0.27 + d2 * 0.32, z0 + 0.33, "#333"); } }
      // cork board + calendar (north wall)
      B(80.0, y + 1.3, Z0 + 0.1, 83.2, y + 2.3, Z0 + 0.13, "#7a5a3a"); B(80.05, y + 1.35, Z0 + 0.13, 83.15, y + 2.25, Z0 + 0.135, "#b5895a");
      var pc = ["#fff7c2", "#ffffff", "#cfe8ff", "#ffd6d6", "#e2ffd6"];
      for (var p = 0; p < 9; p++) { var px = 80.25 + (p % 5) * 0.58, py = y + 1.45 + Math.floor(p / 5) * 0.42; B(px, py, Z0 + 0.135, px + 0.32, py + 0.3, Z0 + 0.14, pc[p % 5]); B(px + 0.14, py + 0.26, Z0 + 0.14, px + 0.18, py + 0.3, Z0 + 0.15, "#d22"); }
      // printer on a cabinet, water cooler, round meeting table
      B(81.0, y, Z1 - 0.62, 81.8, y + 0.72, Z1 - 0.12, "#9b8a6e", 1); B(81.08, y + 0.72, Z1 - 0.56, 81.72, y + 0.98, Z1 - 0.16, "#d9d9d9"); B(81.12, y + 0.98, Z1 - 0.52, 81.68, y + 1.02, Z1 - 0.2, "#bdbdbd"); B(81.2, y + 0.8, Z1 - 0.565, 81.6, y + 0.82, Z1 - 0.56, "#333");
      B(79.1, y, Z1 - 0.45, 79.45, y + 1.0, Z1 - 0.12, "#e8e8e8", 1); add(cyl(0.13, 0.13, 0.42, 14), M("#7fc4ec", { transparent: true, opacity: 0.6 }), 79.27, y + 1.21, Z1 - 0.29);
      add(cyl(0.6, 0.6, 0.04, 24), M("#d8c7a5"), 81.6, y + 0.76, 32.4); add(cyl(0.05, 0.05, 0.74, 8), M("#555"), 81.6, y + 0.37, 32.4);
      n.colliders.push({ x0: 81.0, x1: 82.2, y0: y, y1: y + 0.78, z0: 31.8, z1: 33.0 });
      n.chair(81.6, 31.55, y, 0, 1, "#6b7a8f"); n.chair(82.45, 32.75, y, -1, 0, "#6b7a8f"); n.chair(80.75, 32.75, y, 1, 0, "#6b7a8f");
      plant(X1 - 0.45, y, Z1 - 0.45, 1.05); plant(X0 + 0.4, y, Z0 + 0.4, 0.9);
      // "COORDENAÇÃO" sign by the door (outside, corridor side)
      var sign = canvasTex(256, 64, function (g, w, h) { g.fillStyle = "#0b2e4f"; g.fillRect(0, 0, w, h); g.fillStyle = "#f6d34a"; g.font = "bold 30px Arial"; g.textAlign = "center"; g.fillText("COORDENAÇÃO", w / 2, 43); });
      plane(1.1, 0.28, new T.Basic({ map: sign }), X0 - 0.115, y + 2.45, Z(609), -Math.PI / 2);
      var sign2 = canvasTex(256, 64, function (g, w, h) { g.fillStyle = "#5a0000"; g.fillRect(0, 0, w, h); g.fillStyle = "#f6d34a"; g.font = "bold 32px Arial"; g.textAlign = "center"; g.fillText("DIREÇÃO", w / 2, 44); });
      plane(1.1, 0.28, new T.Basic({ map: sign2 }), X0 - 0.115, y + 2.45, Z(742), -Math.PI / 2);
    })();

    // ================= SALA DOS PROFESSORES (y=3.5; x 47.4..65.35; z 0.4..5.15) =================
    (function () {
      var y = 3.5;
      // sofa under the window (north wall)
      var sx0 = 48.3, sx1 = 51.3, sz0 = 0.5;
      B(sx0, y, sz0, sx1, y + 0.42, sz0 + 0.85, "#34506e", 1);
      B(sx0, y + 0.42, sz0, sx1, y + 0.95, sz0 + 0.25, "#2c4560");
      B(sx0 - 0.18, y, sz0, sx0, y + 0.68, sz0 + 0.85, "#2c4560", 1); B(sx1, y, sz0, sx1 + 0.18, y + 0.68, sz0 + 0.85, "#2c4560", 1);
      for (var c = 0; c < 3; c++) { B(sx0 + 0.04 + c * 0.99, y + 0.42, sz0 + 0.27, sx0 + 0.97 + c * 0.99, y + 0.54, sz0 + 0.83, "#3e5f82"); B(sx0 + 0.06 + c * 0.99, y + 0.54, sz0 + 0.24, sx0 + 0.95 + c * 0.99, y + 0.9, sz0 + 0.36, "#3e5f82"); }
      B(48.9, y + 0.55, sz0 + 0.3, 49.25, y + 0.85, sz0 + 0.42, "#e5b54a");
      n.seats.push({ x: 49.3, z: sz0 + 0.62, y: y, yaw: Math.PI }, { x: 50.3, z: sz0 + 0.62, y: y, yaw: Math.PI });
      // coffee table
      B(49.1, y, 1.85, 50.5, y + 0.38, 2.35, "#5a3b22", 1); B(49.05, y + 0.38, 1.8, 50.55, y + 0.42, 2.4, "#7a5233");
      B(49.3, y + 0.42, 1.95, 49.6, y + 0.44, 2.2, "#c0392b"); add(cyl(0.04, 0.035, 0.09, 10), M("#fff"), 50.2, y + 0.465, 2.1);
      // metal cabinet with two doors (west wall, right) + shelf with school supplies (west wall, left)
      var wx = Z(948) + 0.12;
      B(wx, y, 1.25, wx + 0.55, y + 1.95, 2.55, "#8f99a2", 1);
      B(wx + 0.551, y + 0.05, 1.28, wx + 0.556, y + 1.9, 1.895, "#a3adb5"); B(wx + 0.551, y + 0.05, 1.905, wx + 0.556, y + 1.9, 2.52, "#9aa4ad");
      B(wx + 0.556, y + 0.9, 1.84, wx + 0.575, y + 1.1, 1.87, "#333"); B(wx + 0.556, y + 0.9, 1.93, wx + 0.575, y + 1.1, 1.96, "#333");
      for (var v = 0; v < 4; v++) B(wx + 0.556, y + 1.7 + v * 0.03, 1.4, wx + 0.558, y + 1.71 + v * 0.03, 1.75, "#6c757d");
      var shz0 = 2.95, shz1 = 4.25;
      B(wx, y, shz0, wx + 0.4, y + 0.04, shz1, "#7a5233", 1);
      B(wx, y, shz0, wx + 0.4, y + 1.85, shz0 + 0.03, "#6a4528"); B(wx, y, shz1 - 0.03, wx + 0.4, y + 1.85, shz1, "#6a4528"); B(wx, y, shz0, wx + 0.02, y + 1.85, shz1, "#6a4528");
      for (var s = 1; s <= 4; s++) B(wx, y + s * 0.44, shz0, wx + 0.4, y + s * 0.44 + 0.025, shz1, "#7a5233");
      n.colliders.push({ x0: wx, x1: wx + 0.4, y0: y, y1: y + 1.85, z0: shz0, z1: shz1 });
      // shelf 1: chalk boxes; 2: erasers; 3: paper reams + folders; 4: misc
      for (var k = 0; k < 6; k++) { var z = shz0 + 0.08 + k * 0.2; B(wx + 0.06, y + 0.465, z, wx + 0.22, y + 0.53, z + 0.12, k % 2 ? "#f2f2f2" : "#e9e2c8"); B(wx + 0.221, y + 0.475, z + 0.02, wx + 0.223, y + 0.52, z + 0.1, k % 3 ? "#2f6fc4" : "#d23b3b"); }
      for (var k2 = 0; k2 < 5; k2++) { var z2 = shz0 + 0.1 + k2 * 0.23; B(wx + 0.08, y + 0.905, z2, wx + 0.3, y + 0.94, z2 + 0.12, "#8a5a32"); B(wx + 0.08, y + 0.94, z2, wx + 0.3, y + 0.965, z2 + 0.12, "#3a3a3a"); }
      for (var k3 = 0; k3 < 4; k3++) { var z3 = shz0 + 0.08 + k3 * 0.3; B(wx + 0.05, y + 1.345, z3, wx + 0.35, y + 1.345 + 0.08 + (k3 % 2) * 0.05, z3 + 0.22, "#fbfbf7"); }
      booksZ(shz0 + 0.05, shz1 - 0.05, y + 1.785, wx + 0.05, wx + 0.33, 3);
      B(wx + 0.05, y + 0.045, shz0 + 0.1, wx + 0.36, y + 0.4, shz0 + 0.6, "#c9a36a"); B(wx + 0.05, y + 0.045, shz0 + 0.7, wx + 0.36, y + 0.32, shz0 + 1.2, "#e8e4da");
      // coffee counter (east wall, between the teacher desk and the lockers)
      var ex = Z(1307) - 0.12, cz0 = 2.05, cz1 = 4.4;
      B(ex - 0.6, y, cz0, ex, y + 0.86, cz1, "#7b5a3c", 1);
      B(ex - 0.63, y + 0.86, cz0 - 0.02, ex, y + 0.9, cz1 + 0.02, "#2f3236");
      for (var dd = 0; dd < 3; dd++) { B(ex - 0.605, y + 0.06, cz0 + 0.05 + dd * 0.78, ex - 0.6, y + 0.8, cz0 + 0.8 + dd * 0.78, "#8a6747"); B(ex - 0.62, y + 0.68, cz0 + 0.4 + dd * 0.78, ex - 0.605, y + 0.71, cz0 + 0.46 + dd * 0.78, "#c8c8c8"); }
      var ty = y + 0.9, chrome = M("#c7ccd1", { metalness: 0.8, roughness: 0.25 });
      // coffee machine + thermos
      B(ex - 0.45, ty, cz0 + 0.1, ex - 0.1, ty + 0.38, cz0 + 0.42, "#1e1e1e"); B(ex - 0.452, ty + 0.05, cz0 + 0.15, ex - 0.45, ty + 0.2, cz0 + 0.37, "#555");
      add(cyl(0.065, 0.065, 0.13, 14), M("#3a2a20", { transparent: true, opacity: 0.85 }), ex - 0.36, ty + 0.07, cz0 + 0.26);
      add(cyl(0.07, 0.07, 0.32, 14), M("#b0221e"), ex - 0.33, ty + 0.16, cz0 + 0.62); add(cyl(0.05, 0.07, 0.06, 14), M("#222"), ex - 0.33, ty + 0.35, cz0 + 0.62);
      // kettle
      var kz = cz0 + 0.95;
      add(new T.Sphere(0.11, 16, 12), chrome, ex - 0.32, ty + 0.12, kz, 0, 0, 0, 1, 1.05, 1);
      add(cyl(0.12, 0.12, 0.02, 16), M("#222"), ex - 0.32, ty + 0.01, kz);
      add(cyl(0.012, 0.022, 0.13, 8), chrome, ex - 0.45, ty + 0.16, kz, 0, 0, 0.9);
      add(new T.Torus(0.07, 0.012, 6, 14, Math.PI), M("#222"), ex - 0.32, ty + 0.23, kz, 0, Math.PI / 2, 0);
      // stack of plastic cups + mugs
      for (var u = 0; u < 4; u++) add(cyl(0.035, 0.026, 0.08, 10), M("#f4f4f4"), ex - 0.42, ty + 0.04 + u * 0.022, cz0 + 1.3);
      for (var u2 = 0; u2 < 3; u2++) { add(cyl(0.035, 0.026, 0.08, 10), M("#f4f4f4"), ex - 0.3 + u2 * 0.0, ty + 0.04, cz0 + 1.22 + u2 * 0.09); }
      [["#ffffff", cz0 + 1.55], ["#2f6fc4", cz0 + 1.7], ["#d23b3b", cz0 + 1.62]].forEach(function (m, i2) {
        var mx = ex - (i2 === 2 ? 0.2 : 0.38);
        add(cyl(0.04, 0.038, 0.095, 12), M(m[0]), mx, ty + 0.048, m[1]);
        add(new T.Torus(0.025, 0.007, 6, 10), M(m[0]), mx, ty + 0.05, m[1] + 0.045, 0, Math.PI / 2, 0);
      });
      // bread: basket with rolls + a loaf on a board
      var bz = cz0 + 1.95;
      B(ex - 0.47, ty, bz - 0.12, ex - 0.17, ty + 0.07, bz + 0.12, "#a77a45");
      for (var rl = 0; rl < 5; rl++) add(new T.Sphere(0.045, 10, 8), M("#d39a4f"), ex - 0.42 + (rl % 3) * 0.1, ty + 0.085, bz - 0.06 + Math.floor(rl / 3) * 0.1, 0, rl, 0, 1.3, 0.75, 1);
      B(ex - 0.5, ty, bz + 0.17, ex - 0.12, ty + 0.02, bz + 0.33, "#c79a62");
      add(new T.Capsule(0.05, 0.22, 4, 10), M("#c98a3e"), ex - 0.31, ty + 0.06, bz + 0.25, 0, 0, Math.PI / 2);
      // sugar jar + napkins
      add(cyl(0.05, 0.05, 0.12, 12), M("#e9eef2", { transparent: true, opacity: 0.7 }), ex - 0.15, ty + 0.06, cz0 + 0.95);
      B(ex - 0.2, ty, cz0 + 2.18, ex - 0.08, ty + 0.06, cz0 + 2.3, "#fafafa");
      // small wall cupboard above the counter
      B(ex - 0.33, y + 1.55, cz0 + 0.1, ex, y + 2.15, cz1 - 0.1, "#8a6747");
      B(ex - 0.335, y + 1.58, cz0 + 0.13, ex - 0.33, y + 2.12, (cz0 + cz1) / 2 - 0.01, "#9a7656"); B(ex - 0.335, y + 1.58, (cz0 + cz1) / 2 + 0.01, ex - 0.33, y + 2.12, cz1 - 0.13, "#9a7656");
      // objects on top of the lockers (y 5.5; z 4.58..5.03): globe, books, poster boards
      var ly = 5.5, lz = 4.8;
      var globeTex = canvasTex(256, 128, function (g, w, h) { g.fillStyle = "#2a6fb5"; g.fillRect(0, 0, w, h); g.fillStyle = "#4f9a46"; [[40, 40, 30, 24], [70, 85, 18, 30], [130, 38, 26, 20], [140, 75, 22, 28], [200, 50, 34, 22], [215, 95, 16, 12]].forEach(function (b) { g.beginPath(); g.ellipse(b[0], b[1], b[2], b[3], 0.3, 0, 7); g.fill(); }); g.fillStyle = "#e9eef2"; g.fillRect(0, 0, w, 8); g.fillRect(0, h - 8, w, 8); });
      add(new T.Sphere(0.16, 20, 14), new T.Std({ map: globeTex, roughness: 0.5 }), 53.3, ly + 0.27, lz, 0.4, 0, 0.41);
      add(new T.Torus(0.18, 0.008, 6, 24, Math.PI * 1.4), M("#c9a84a", { metalness: 0.6, roughness: 0.3 }), 53.3, ly + 0.27, lz, 0, Math.PI / 2, 0.41);
      add(cyl(0.012, 0.012, 0.09, 6), M("#c9a84a", { metalness: 0.6 }), 53.3, ly + 0.05, lz); add(cyl(0.08, 0.1, 0.03, 14), M("#3a2414"), 53.3, ly + 0.015, lz);
      var bk = new T.Box(1, 1, 1);
      [[55.0, 0.0, "#7a3029", 0.28, 0.05, 0.2], [55.05, 0.05, "#315b83", 0.26, 0.045, 0.19], [55.02, 0.095, "#b49a55", 0.3, 0.05, 0.21], [56.0, 0, "#586d4b", 0.24, 0.04, 0.18], [61.6, 0, "#513c58", 0.27, 0.05, 0.2], [61.65, 0.05, "#a4572b", 0.25, 0.04, 0.19]].forEach(function (b, i3) {
        add(bk, M(b[2]), b[0], ly + b[1] + b[4] / 2, lz, 0, 0.3 * (i3 % 3) - 0.3, 0, b[3], b[4], b[5]);
      });
      add(bk, M("#315b83"), 56.6, ly + 0.11, lz, 0, 0, 0.35, 0.04, 0.24, 0.18); add(bk, M("#8c2f4a"), 56.7, ly + 0.11, lz, 0, 0, 0.35, 0.04, 0.24, 0.18);
      // rolled and flat cartolinas
      [["#f5d76e", 58.2], ["#f28fb3", 58.35], ["#7fd3f0", 58.5], ["#9be37a", 58.3]].forEach(function (cart, i4) { add(cyl(0.035, 0.035, 0.66, 10), M(cart[0]), cart[1] + (i4 === 3 ? 0.08 : 0), ly + 0.035 + (i4 === 3 ? 0.065 : 0), lz, 0, 0.2 * i4, Math.PI / 2); });
      add(bk, M("#ff9f43"), 60.0, ly + 0.25, 4.95, -0.15, 0, 0, 0.66, 0.48, 0.006); add(bk, M("#ffffff"), 60.25, ly + 0.23, 4.93, -0.18, 0, 0, 0.66, 0.46, 0.006);
      add(bk, M("#c9a36a"), 63.7, ly + 0.14, lz, 0, 0.2, 0, 0.42, 0.28, 0.32);
      plant(52.55, ly, lz, 0.6);
    })();

    // ================= SALA DE TABLETS: 4th round table =================
    (function () {
      var y = 3.5, x = Z(1005), z = Z(712);
      add(new T.Cyl(0.75, 0.75, 0.05, 28), new T.Lam({ color: "#e8e2d4" }), x, 4.24, z);
      add(new T.Cyl(0.06, 0.25, 0.72, 10), new T.Lam({ color: "#555" }), x, 3.86, z);
      n.colliders.push({ x0: x - 0.7, x1: x + 0.7, y0: y, y1: 4.28, z0: z - 0.7, z1: z + 0.7 });
      for (var e = 0; e < 4; e++) { var a = e * Math.PI / 2, c = Math.cos(a), s = Math.sin(a); n.chair(x + c * 1.05, z + s * 1.05, y, -c, -s, "#e07b2a"); B(x + c * 0.45 - 0.12, 4.27, z + s * 0.45 - 0.12, x + c * 0.45 + 0.12, 4.285, z + s * 0.45 + 0.12, "#111"); B(x + c * 0.45 - 0.1, 4.286, z + s * 0.45 - 0.1, x + c * 0.45 + 0.1, 4.29, z + s * 0.45 + 0.1, "e:#4aa3ff"); }
    })();

    // ================= SALA DE INFORMÁTICA (y=3.5; x 53.2..65.5; z 28.15..37.9) =================
    (function () {
      var y = 3.5, X0 = Z(1064) + 0.1, X1 = Z(1310) - 0.1, Z0 = Z(563) + 0.1, Z1 = Z(758) - 0.1, D = 0.66, top = y + 0.74;
      var wood = "#c9ab7f", base = "#9c8462";
      var counter = function (x0, z0, x1, z1) { B(x0, top, z0, x1, top + 0.04, z1, wood, 1); B(x0 + 0.03, y, z0 + 0.03, x1 - 0.03, top, z1 - 0.03, base, 1); };
      counter(X0, Z0, X1, Z0 + D);                  // north (full)
      counter(X1 - D, Z0 + D, X1, Z1);              // east
      counter(X0, Z0 + D, X0 + D, Z1);              // west
      counter(57.7, Z1 - D, X1 - D, Z1);            // south, east of the door
      // central table (bigger)
      var cx = Z(1187), cz = Z(660);
      B(cx - 2.4, top, cz - 0.95, cx + 2.4, top + 0.05, cz + 0.95, "#d8c7a5", 1);
      [[-2.25, -0.8], [2.25, -0.8], [-2.25, 0.8], [2.25, 0.8], [0, -0.8], [0, 0.8]].forEach(function (l) { B(cx + l[0] - 0.04, y, cz + l[1] - 0.04, cx + l[0] + 0.04, top, cz + l[1] + 0.04, "#555"); });
      for (var i = 0; i < 4; i++) { var xx = cx - 1.65 + i * 1.1; n.chair(xx, cz - 1.35, y, 0, 1, "#2d5c9a"); n.chair(xx, cz + 1.35, y, 0, -1, "#2d5c9a"); }
      n.chair(cx - 2.85, cz, y, 1, 0, "#2d5c9a"); n.chair(cx + 2.85, cz, y, -1, 0, "#2d5c9a");
      // desktop computers along the counter (2/3 switched on with Linux Mint)
      var mint = new T.Basic({ map: tex("/pb/school/linux-mint.jpg"), toneMapped: false });
      var scrGeo = new T.Plane(0.5, 0.29);
      var rnd = (function (s) { return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; })(4242);
      var pcs = [];
      for (var px = 54.3; px <= 64.35; px += 1.25) pcs.push([px, Z0, 0, 1]);
      for (var pz = 29.7; pz <= 35.95; pz += 1.25) { pcs.push([X1, pz, -1, 0]); pcs.push([X0, pz, 1, 0]); }
      for (var sx = 58.4; sx <= 63.4; sx += 1.25) pcs.push([sx, Z1, 0, -1]);
      var nOn = Math.round(pcs.length * 2 / 3), order = pcs.map(function (_, k) { return k; }).sort(function () { return rnd() - 0.5; }), on = {};
      for (var o = 0; o < nOn; o++) on[order[o]] = 1;
      pcs.forEach(function (p, k) {
        var wx = p[0], wz = p[1], nx = p[2], nz = p[3];        // wall point and inward normal
        var ax = Math.abs(nz) > 0.5;                            // counter runs along x
        var P = function (along, depth) { return ax ? [wx + along, wz + nz * depth] : [wx + nx * depth, wz + along]; };
        var bx = function (a0, a1, d0, d1, y0, y1, c) { var p0 = P(a0, d0), p1 = P(a1, d1); B(Math.min(p0[0], p1[0]), y0, Math.min(p0[1], p1[1]), Math.max(p0[0], p1[0]), y1, Math.max(p0[1], p1[1]), c); };
        var t2 = top + 0.04;
        // monitor: stand, neck, bezel, screen
        bx(-0.12, 0.12, 0.12, 0.3, t2, t2 + 0.015, "#202020"); bx(-0.025, 0.025, 0.14, 0.18, t2, t2 + 0.2, "#202020");
        bx(-0.29, 0.29, 0.18, 0.22, t2 + 0.12, t2 + 0.47, "#151515");
        if (on[k]) { var sp = P(0, 0.222); var m = add(scrGeo, mint, sp[0], t2 + 0.295, sp[1], 0, Math.atan2(nx, nz), 0); m.receiveShadow = false; }
        else bx(-0.265, 0.265, 0.221, 0.223, t2 + 0.145, t2 + 0.445, "#0b0d10");
        // CPU tower beside the monitor
        bx(0.36, 0.56, 0.08, 0.5, t2, t2 + 0.42, "#2a2d31"); bx(0.37, 0.55, 0.501, 0.503, t2 + 0.3, t2 + 0.4, "#3a3f45");
        bx(0.44, 0.48, 0.503, 0.505, t2 + 0.36, t2 + 0.38, on[k] ? "e:#38d16a" : "#333");
        // keyboard, mousepad, mouse
        bx(-0.23, 0.2, 0.33, 0.48, t2, t2 + 0.02, "#1d1d1d"); bx(0.24, 0.45, 0.33, 0.52, t2, t2 + 0.004, "#1b2a44"); bx(0.32, 0.38, 0.4, 0.47, t2 + 0.004, t2 + 0.03, "#2f2f2f");
        var ch = P(0, 1.05); n.chair(ch[0], ch[1], y, -nx, -nz, "#1d1d1d");
      });
    })();

    // ================= BANHEIROS: toilets, sinks, tiles, urinals =================
    (function () {
      var white = M("#f7f7f5", { roughness: 0.25 }), chrome = M("#c7ccd1", { metalness: 0.85, roughness: 0.2 });
      (window.__JL_TOILETS || []).forEach(function (t) {
        var x = t[0], zw = t[1] + 0.25; // back wall side
        B(x - 0.2, 0.38, zw - 0.18, x + 0.2, 0.78, zw - 0.02, "#f2f2f0");
        B(x - 0.21, 0.78, zw - 0.19, x + 0.21, 0.8, zw - 0.01, "#e6e6e3"); B(x - 0.03, 0.8, zw - 0.12, x + 0.03, 0.81, zw - 0.06, "#c7ccd1");
        add(cyl(0.17, 0.12, 0.38, 16), white, x, 0.19, zw - 0.42, 0, 0, 0, 1, 1, 1.25);
        add(new T.Torus(0.15, 0.03, 8, 18), white, x, 0.4, zw - 0.43, Math.PI / 2, 0, 0, 1, 1.28, 1);
        add(cyl(0.16, 0.16, 0.015, 16), M("#ececea"), x, 0.43, zw - 0.43, -1.35, 0, 0, 1, 1, 1.28);
        add(cyl(0.05, 0.05, 0.1, 12), M("#ffffff"), x + 0.32, 0.62, zw - 0.06, Math.PI / 2, 0, 0);
      });
      (window.__JL_SINKS || []).forEach(function (s) {
        var a = s[0], o = s[1], fem = s[2], wallSide = fem ? a : a + 0.78, dir = fem ? 1 : -1;
        B(a, 0.82, o, a + 0.78, 0.88, o + 0.62, "#d7d2c8"); B(a + 0.02, 0, o + 0.03, a + 0.76, 0.82, o + 0.59, "#8f9aa3");
        var bx = a + 0.39 + dir * 0.03;
        add(cyl(0.2, 0.14, 0.1, 18), white, bx, 0.84, o + 0.31, 0, 0, 0, 1.1, 1, 1);
        add(cyl(0.17, 0.17, 0.005, 18), M("#c9d3d9"), bx, 0.885, o + 0.31, 0, 0, 0, 1.1, 1, 1);
        add(cyl(0.018, 0.022, 0.2, 10), chrome, wallSide + dir * 0.12, 0.98, o + 0.31);
        add(cyl(0.012, 0.012, 0.15, 8), chrome, wallSide + dir * 0.18, 1.07, o + 0.31, 0, 0, Math.PI / 2);
        B(wallSide + (fem ? 0.1 : -0.18), 0.88, o + 0.48, wallSide + (fem ? 0.18 : -0.1), 1.08, o + 0.56, "#2f6fc4");
      });
      // wall tiles (back + side walls) and floor tile lines
      var tileTex = canvasTex(128, 128, function (g, w, h) { g.fillStyle = "#e6f0f3"; g.fillRect(0, 0, w, h); g.strokeStyle = "#b7c7cd"; g.lineWidth = 3; for (var i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32, h); g.stroke(); g.beginPath(); g.moveTo(0, i * 32); g.lineTo(w, i * 32); g.stroke(); } });
      tileTex.wrapS = tileTex.wrapT = 1000;
      var tileFor = function (w, h) { var t = tileTex.clone(); t.needsUpdate = true; t.repeat.set(w / 0.6, h / 0.6); return new T.Std({ map: t, roughness: 0.35 }); };
      [[23.2, 29.6], [29.6, 36.5]].forEach(function (r) {
        var w = r[1] - r[0] - 0.2, zb = Z(448) - 0.105;
        plane(w, 1.6, tileFor(w, 1.6), (r[0] + r[1]) / 2, 0.8, zb, Math.PI);
        var d = Z(448) - Z(332) - 0.2;
        plane(d, 1.6, tileFor(d, 1.6), r[0] + 0.105, 0.8, (Z(332) + Z(448)) / 2, Math.PI / 2);
        plane(d, 1.6, tileFor(d, 1.6), r[1] - 0.105, 0.8, (Z(332) + Z(448)) / 2, -Math.PI / 2);
        for (var gx = r[0] + 0.6; gx < r[1] - 0.1; gx += 0.6) B(gx, 0.0125, Z(332) + 0.1, gx + 0.012, 0.0135, Z(448) - 0.1, "#b9c6cc");
        for (var gz = Z(332) + 0.6; gz < Z(448) - 0.1; gz += 0.6) B(r[0] + 0.1, 0.0125, gz, r[1] - 0.1, 0.0135, gz + 0.012, "#b9c6cc");
        // paper towel dispenser + bin
        B(r[0] + 0.11, 1.2, 18.0, r[0] + 0.24, 1.55, 18.35, "#e9e9e9"); add(cyl(0.16, 0.13, 0.5, 14), M("#3d4a55"), r[0] + 0.4, 0.25, 17.4);
      });
      // urinals (masculino, shared wall x=29.6)
      [17.6, 18.5].forEach(function (z) {
        var x = 29.7;
        B(x, 0.5, z - 0.2, x + 0.08, 1.15, z + 0.2, "#f2f2f0");
        add(new T.Sphere(0.2, 14, 10, 0, Math.PI), white, x + 0.06, 0.78, z, 0, Math.PI / 2, 0, 1, 1.5, 0.9);
        add(cyl(0.012, 0.012, 0.25, 8), chrome, x + 0.03, 1.28, z);
        B(x, 0.95, z + 0.28, x + 0.02, 1.4, z + 0.3, "#9aa4ad");
      });
    })();

    // ================= MURETA (left stairwell, 2nd floor edge) =================
    B(Z(600) + 0.1, 3.5, Z(150) - 0.1, Z(680), 4.5, Z(150) + 0.1, "#cfd3d8", 1);
    B(Z(600) + 0.1, 4.5, Z(150) - 0.13, Z(680), 4.56, Z(150) + 0.13, "#aeb4ba");

    // ================= ESCADA DO REFEITÓRIO: close the hole + always-open folding gate =================
    n.wall(1335, 160, 1335, 211, 3.38, 3.42, []);
    (function () {
      var y = 3.5, zg = Z(125) + 0.06, xa = Z(1335) + 0.08, xb = Z(1435) - 0.08, iron = "#2b2f33";
      // posts + header
      B(xa - 0.04, y, zg - 0.04, xa + 0.04, y + 2.25, zg + 0.04, iron, 1); B(xb - 0.04, y, zg - 0.04, xb + 0.04, y + 2.25, zg + 0.04, iron, 1);
      B(xa, y + 2.2, zg - 0.03, xb, y + 2.27, zg + 0.03, iron);
      // folded scissor gate bundles at both sides (open)
      [[xa + 0.05, 1], [xb - 0.05, -1]].forEach(function (s) {
        for (var i = 0; i < 7; i++) { var x = s[0] + s[1] * i * 0.045; B(Math.min(x, x + s[1] * 0.02), y + 0.05, zg - 0.03, Math.max(x, x + s[1] * 0.02), y + 2.15, zg + 0.03, iron); }
        for (var j = 0; j < 9; j++) { var yy = y + 0.15 + j * 0.24; B(Math.min(s[0], s[0] + s[1] * 0.3), yy, zg - 0.02, Math.max(s[0], s[0] + s[1] * 0.3), yy + 0.02, zg + 0.02, iron); }
        n.colliders.push({ x0: Math.min(s[0], s[0] + s[1] * 0.32), x1: Math.max(s[0], s[0] + s[1] * 0.32), y0: y, y1: y + 2.2, z0: zg - 0.05, z1: zg + 0.05 });
      });
      B(xa, y + 0.0, zg - 0.03, xb, y + 0.012, zg + 0.03, "#555");
    })();

    // ================= remove the small low clouds =================
    for (var ci = n.clouds.length - 1; ci >= 0; ci--) {
      var cl = n.clouds[ci];
      if (cl.position.y < 26.5) { scene.remove(cl); n.clouds.splice(ci, 1); }
    }

    // ================= CITY: north side (seen from the 3°C/3°B side and the teachers' room windows) =================
    (function () {
      var r = (function (s) { return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; })(777);
      // street + sidewalks + markings
      B(-30, 0.005, -17.5, 130, 0.03, -10.5, "#3a3c3f");
      B(-30, 0.005, -10.5, 130, 0.12, -8.6, "#bdb8ad"); B(-30, 0.005, -19.4, 130, 0.12, -17.5, "#bdb8ad");
      for (var mx = -28; mx < 128; mx += 4) B(mx, 0.031, -14.08, mx + 2, 0.035, -13.92, "#f2f2f2");
      // crosswalk in front of the school
      for (var cw = 0; cw < 8; cw++) B(54 + cw * 0.7, 0.031, -17.3, 54.35 + cw * 0.7, 0.035, -10.7, "#f4f4f4");
      // lamp posts
      for (var lx = -20; lx < 125; lx += 14) { B(lx, 0.12, -9.0, lx + 0.12, 5.2, -8.88, "#505860"); B(lx, 5.1, -9.9, lx + 0.12, 5.2, -8.88, "#505860"); B(lx - 0.12, 4.95, -10.15, lx + 0.24, 5.1, -9.75, "e:#fff3c4"); }
      // houses (front row, facing the school)
      var pal = ["#f2e2c4", "#d9e8f2", "#f5d0c5", "#e6f0d5", "#efe0f5", "#fbe7a6", "#d7d2c8", "#f6c7a0"];
      var roofs = ["#a5452f", "#7d3a2a", "#4d5a66", "#8b5a3c"];
      var roofGeo = new T.Cone(1, 1, 4, 1);
      for (var hx = -24; hx < 122; hx += 8.5 + r() * 2) {
        var w = 6 + r() * 1.5, d = 7, h = 3 + r() * 0.8, z1 = -21 - r() * 1.2, z0 = z1 - d, x0 = hx, x1 = hx + w, c = pal[Math.floor(r() * pal.length)];
        B(x0, 0, z0, x1, h, z1, c);
        var rf = add(roofGeo, M(roofs[Math.floor(r() * roofs.length)], { flatShading: true }), (x0 + x1) / 2, h + 0.9, (z0 + z1) / 2, 0, Math.PI / 4, 0, w * 0.75, 1.8, d * 0.75);
        rf.castShadow = false;
        B(x0 + w * 0.42, 0, z1, x0 + w * 0.42 + 0.95, 2.1, z1 + 0.05, "#6b4a32");
        B(x0 + 0.6, 1.0, z1, x0 + 1.9, 2.1, z1 + 0.05, "#5f7d95"); B(x1 - 1.9, 1.0, z1, x1 - 0.6, 2.1, z1 + 0.05, "#5f7d95");
        B(x0, 0, z1 + 0.05, x1, 0.9, z1 + 0.12, "#e7e3da"); // low front wall
        if (r() < 0.45) { var cc = ["#c0392b", "#2f6fc4", "#ecf0f1", "#2d2d2d", "#f1c40f"][Math.floor(r() * 5)]; var carx = x0 + 0.6; B(carx, 0.15, -17.3, carx + 3.6, 0.8, -15.7, cc); B(carx + 0.8, 0.8, -17.15, carx + 2.6, 1.35, -15.85, "#9fb4c4"); }
      }
      // apartment blocks + shops (second row)
      for (var ax = -20; ax < 120; ax += 13 + r() * 6) {
        var aw = 9 + r() * 4, ad = 9, floors = 3 + Math.floor(r() * 6), ah = floors * 3, az1 = -34 - r() * 3, az0 = az1 - ad;
        var ac = ["#c7cfd6", "#e8dcc8", "#b9c4b0", "#d6c3b0", "#cdd6e0", "#e3d1c5"][Math.floor(r() * 6)];
        B(ax, 0, az0, ax + aw, ah, az1, ac);
        B(ax - 0.1, ah, az0 - 0.1, ax + aw + 0.1, ah + 0.35, az1 + 0.1, "#8a8f94");
        for (var fl = 0; fl < floors; fl++) for (var wi = 0; wi < Math.floor(aw / 1.6); wi++) { var wx0 = ax + 0.6 + wi * 1.6, wy = fl * 3 + 1.1; B(wx0, wy, az1, wx0 + 0.9, wy + 1.2, az1 + 0.06, r() < 0.15 ? "e:#ffe29a" : "#58718a"); }
        if (r() < 0.5) { B(ax, 2.6, az1, ax + aw, 3.0, az1 + 1.2, ["#c0392b", "#27ae60", "#2f6fc4", "#e67e22"][Math.floor(r() * 4)]); }
      }
      // street trees (instanced: 2 draw calls)
      var trunks = [], tops = [];
      for (var tx = -26; tx < 126; tx += 7 + r() * 3) { trunks.push([tx, -18.6]); trunks.push([tx + 3.5, -9.6 + 0.0]); }
      var tg = new T.Cyl(0.13, 0.17, 2.4, 6), fg = new T.Ico(1.25, 1);
      var ti = new T.Inst(tg, M("#5a3a22"), trunks.length), fi = new T.Inst(fg, M("#3f7d3a", { flatShading: true }), trunks.length);
      var o3 = new T.Obj();
      trunks.forEach(function (p, i) {
        o3.position.set(p[0], 1.2, p[1]); o3.rotation.set(0, 0, 0); o3.scale.set(1, 1, 1); o3.updateMatrix(); ti.setMatrixAt(i, o3.matrix);
        var s2 = 0.85 + r() * 0.4; o3.position.set(p[0], 3.1 + s2 * 0.5, p[1]); o3.rotation.set(0, r() * 6, 0); o3.scale.set(s2, s2 * 1.1, s2); o3.updateMatrix(); fi.setMatrixAt(i, o3.matrix);
      });
      ti.instanceMatrix.needsUpdate = fi.instanceMatrix.needsUpdate = true; scene.add(ti, fi);
    })();
  });
})();
