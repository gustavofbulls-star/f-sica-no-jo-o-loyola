// Story quests: Loyola Oculta (McLovin), Sobrevivente do Ataque Zumbi do Loyola, Sobrevivi ao IT.
// Also: almoxarifado key/lock, hatch teleport, dark underground (phone flashlight), anti-limbo net, clues.
(function () {
  var T = function () { return window.__JLT; };
  var QX = 500;
  var Q = {
    oculta: { id: "q-oculta", title: "Loyola Oculta", desc: "O McLovin do 1°A descobriu um lugar sinistro ao lado do 3°C. Pegue a chave do almoxarifado com ele e desça pelo alçapão até a Escola Oculta.", hint: "Fale com o McLovin do 1°A (sala 1°A)." },
    zumbis: { id: "q-zumbis", title: "Sobrevivente do Ataque Zumbi do Loyola", desc: "No laboratório do esgoto existe uma porta escrita NÃO ABRA. Se você abrir... fuja dos zumbis até a porta da Escola Oculta.", hint: "Recompensa: 500 XP + Camiseta Lendária The Walking Dead." },
    it: { id: "q-it", title: "Sobrevivi ao IT", desc: "Um balão vermelho flutua em algum lugar do esgoto. Quem se aproxima dele nunca está sozinho. Fuja do IT até a porta entre o esgoto e a Escola Oculta.", hint: "Recompensa: 500 XP + Camiseta Lendária do IT." }
  };
  // ---------- sewer / school coordinates (meters, from the school's builder) ----------
  var ALMOX_IN = [22.6, 0, 8.4], ALMOX_SPAWN = [22.4, 0, 7.4];
  var OCULTA_BOTTOM = [18.0, -3.6, 2.8];
  var HATCH0 = { x0: 19.7, x1: 21.6, z0: 0.3, z1: 6.9 };
  var EXIT_DOOR = [4.2, -8.4, 5.3];
  var INNER_DOOR = [-83.4, -11.31, 2.03];
  var BALLOON = [-97.04, 1.01], IT_HIDE = [-104.36, 0.95];

  var nm = function (g) { return (((g.avatarProfile && g.avatarProfile.name) || "aluno") + "").trim().toLowerCase(); };
  var S = null, Sname = "";
  var load = function (g) {
    var n = nm(g); if (S && Sname === n) return S;
    Sname = n; S = null;
    try { S = JSON.parse(localStorage.getItem("jl_quests:" + n) || "null"); } catch (e) {}
    if (!S) S = { accepted: false, failed: {}, keyUsed: false };
    S.failed = S.failed || {};
    return S;
  };
  var save = function (g) { try { localStorage.setItem("jl_quests:" + nm(g), JSON.stringify(load(g))); } catch (e) {} };
  var done = function (g, k) { return g.completedMissions && g.completedMissions.has(Q[k].id); };

  // ---------- small DOM layer (letterbox, mission text, FUJA!, damage, quest scroll, portrait) ----------
  var ui = null;
  var css = "\
#jlq{position:fixed;inset:0;pointer-events:none;z-index:60;font-family:Georgia,'Times New Roman',serif}\
#jlq .bar{position:absolute;left:0;right:0;height:0;background:#000;transition:height .6s}\
#jlq .bar.t{top:0}#jlq .bar.b{bottom:0}#jlq.cut .bar{height:11vh}\
#jlq .mis{position:absolute;left:50%;bottom:14vh;transform:translateX(-50%);max-width:80vw;text-align:center;color:#ffdf6b;font:900 clamp(18px,2.4vw,30px) Georgia,serif;text-shadow:0 0 12px #000,2px 2px 0 #000;opacity:0;transition:opacity .5s}\
#jlq .mis.on{opacity:1}\
#jlq .run{position:absolute;left:50%;top:12vh;transform:translateX(-50%);color:#ff2a1a;font:900 clamp(34px,5vw,64px) Impact,'Arial Black',sans-serif;letter-spacing:.08em;text-shadow:0 0 18px #900,3px 3px 0 #000;display:none;animation:jlqp .7s infinite alternate}\
@keyframes jlqp{from{transform:translateX(-50%) scale(1);opacity:.75}to{transform:translateX(-50%) scale(1.12);opacity:1}}\
#jlq .dmg{position:absolute;inset:0;background:radial-gradient(ellipse at center,rgba(0,0,0,0) 35%,rgba(180,0,0,.85) 100%);opacity:0;transition:opacity .25s}\
#jlq .fear{position:absolute;inset:0;opacity:0;background:radial-gradient(ellipse at center,rgba(0,0,0,0) 30%,rgba(0,0,0,.92) 100%);mix-blend-mode:multiply}\
#jlq .noise{position:absolute;inset:-50%;opacity:0;background-image:repeating-radial-gradient(circle at 17% 32%,rgba(255,255,255,.18) 0 1px,transparent 1px 3px);animation:jlqn .12s steps(3) infinite}\
@keyframes jlqn{0%{transform:translate(0,0)}33%{transform:translate(-3%,2%)}66%{transform:translate(2%,-3%)}}\
#jlq .black{position:absolute;inset:0;background:#000;opacity:0;transition:opacity .7s}\
#jlq .red{position:absolute;inset:0;background:#5a0000;opacity:0;transition:opacity .4s}\
#jlq .scroll{position:absolute;left:50%;top:50%;width:min(520px,90vw);transform:translate(-50%,-50%) scale(.6);opacity:0;transition:all .45s cubic-bezier(.2,1.4,.4,1);background:linear-gradient(#e9d7a8,#d8bf86);border:4px solid #6b4a1e;border-radius:6px;box-shadow:0 0 0 3px #2a1a08,0 12px 40px rgba(0,0,0,.7);color:#2a1a08;padding:18px 22px 20px;text-align:center}\
#jlq .scroll.on{opacity:1;transform:translate(-50%,-50%) scale(1)}\
#jlq .scroll h2{margin:0 0 4px;font:900 26px Georgia,serif;color:#5a1a00}\
#jlq .scroll .qn{font:700 20px Georgia,serif;color:#1b3c8a;margin-bottom:10px}\
#jlq .scroll .rw{display:flex;gap:14px;align-items:center;justify-content:center;margin-top:8px}\
#jlq .scroll img{width:84px;height:84px;object-fit:contain;border:2px solid #6b4a1e;border-radius:6px;background:#f4e7c4}\
#jlq .scroll ul{list-style:none;margin:0;padding:0;text-align:left;font:700 16px Georgia,serif}\
#jlq .scroll .qp{margin-top:10px;font:italic 14px Georgia,serif;color:#5a3a10}\
#jlq .port{position:absolute;left:18px;bottom:190px;width:128px;border:3px solid #f6d34a;border-radius:10px;overflow:hidden;box-shadow:0 6px 18px rgba(0,0,0,.6);display:none;background:#000}\
#jlq .port img{display:block;width:100%}\
#jlq .port div{font:700 12px Arial,sans-serif;color:#f6d34a;text-align:center;padding:3px;background:#0b2e4f}\
#jlq .tip{position:absolute;left:50%;top:22vh;transform:translateX(-50%);color:#fff;font:700 16px Arial,sans-serif;background:rgba(0,0,0,.6);border:1px solid rgba(255,255,255,.25);padding:6px 12px;border-radius:8px;display:none}\
";
  var mkUI = function () {
    if (ui) return ui;
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    var r = document.createElement("div"); r.id = "jlq";
    r.innerHTML = '<div class="fear"></div><div class="noise"></div><div class="dmg"></div><div class="red"></div><div class="black"></div><div class="bar t"></div><div class="bar b"></div><div class="mis"></div><div class="run">FUJA!</div><div class="tip"></div><div class="scroll"></div><div class="port"><img alt=""><div>McLovin do 1°A</div></div>';
    document.body.appendChild(r);
    var q = function (s) { return r.querySelector(s); };
    ui = { root: r, mis: q(".mis"), run: q(".run"), dmg: q(".dmg"), fear: q(".fear"), noise: q(".noise"), black: q(".black"), red: q(".red"), scroll: q(".scroll"), port: q(".port"), tip: q(".tip") };
    ui.port.querySelector("img").src = "/assets/face_mclovin.jpg";
    return ui;
  };
  var misT = 0;
  var showMission = function (txt, secs) { var u = mkUI(); u.mis.textContent = txt; u.mis.classList.add("on"); misT = secs || 5; };
  var cutBars = function (on) { mkUI().root.classList.toggle("cut", !!on); };

  // ---------- audio (synthesized; routed through the game's effects bus) ----------
  var A = {
    ctx: function (g) { var s = g.sfx; if (!s || !s.ctx) return null; if (s.ctx.state === "suspended") { try { s.ctx.resume(); } catch (e) {} } return s.ctx; },
    out: function (g) { return (g.sfx && (g.sfx.fxBus || g.sfx.master)) || A.ctx(g).destination; },
    noise: null,
    nbuf: function (c) { if (A.noise) return A.noise; var b = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), d = b.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return (A.noise = b); },
    env: function (c, g0, t, a, h, r, v) { g0.gain.setValueAtTime(0.0001, t); g0.gain.exponentialRampToValueAtTime(v, t + a); g0.gain.setValueAtTime(v, t + a + h); g0.gain.exponentialRampToValueAtTime(0.0001, t + a + h + r); },
    groan: function (g, delay, pitch, vol) {
      var c = A.ctx(g); if (!c) return; var t = c.currentTime + (delay || 0), p = pitch || 1, dur = 1.4 + Math.random() * 0.8;
      var o = c.createOscillator(), o2 = c.createOscillator(), f = c.createBiquadFilter(), f2 = c.createBiquadFilter(), gg = c.createGain(), lfo = c.createOscillator(), lg = c.createGain();
      o.type = "sawtooth"; o2.type = "square"; o.frequency.setValueAtTime(95 * p, t); o.frequency.linearRampToValueAtTime(70 * p, t + dur); o2.frequency.setValueAtTime(48 * p, t); o2.frequency.linearRampToValueAtTime(40 * p, t + dur);
      lfo.frequency.value = 6 + Math.random() * 5; lg.gain.value = 9 * p; lfo.connect(lg); lg.connect(o.frequency);
      f.type = "bandpass"; f.frequency.setValueAtTime(520, t); f.frequency.linearRampToValueAtTime(380, t + dur); f.Q.value = 4; f2.type = "lowpass"; f2.frequency.value = 1400;
      o.connect(f); o2.connect(f); f.connect(f2); f2.connect(gg); gg.connect(A.out(g));
      A.env(c, gg, t, 0.25, dur * 0.5, dur * 0.5, (vol || 0.22));
      [o, o2, lfo].forEach(function (x) { x.start(t); x.stop(t + dur + 0.3); });
    },
    scream: function (g, delay, vol) {
      var c = A.ctx(g); if (!c) return; var t = c.currentTime + (delay || 0), dur = 1.3;
      var n = c.createBufferSource(); n.buffer = A.nbuf(c); var f = c.createBiquadFilter(); f.type = "bandpass"; f.Q.value = 6; f.frequency.setValueAtTime(900, t); f.frequency.exponentialRampToValueAtTime(2600, t + 0.3); f.frequency.exponentialRampToValueAtTime(700, t + dur);
      var o = c.createOscillator(); o.type = "sawtooth"; o.frequency.setValueAtTime(380, t); o.frequency.exponentialRampToValueAtTime(820, t + 0.25); o.frequency.exponentialRampToValueAtTime(260, t + dur);
      var lfo = c.createOscillator(), lg = c.createGain(); lfo.frequency.value = 23; lg.gain.value = 40; lfo.connect(lg); lg.connect(o.frequency);
      var of = c.createBiquadFilter(); of.type = "bandpass"; of.frequency.value = 1300; of.Q.value = 2;
      var gg = c.createGain(); n.connect(f); f.connect(gg); o.connect(of); of.connect(gg); gg.connect(A.out(g));
      A.env(c, gg, t, 0.04, 0.5, dur - 0.5, vol || 0.35);
      n.start(t); n.stop(t + dur + 0.1); o.start(t); o.stop(t + dur + 0.1); lfo.start(t); lfo.stop(t + dur + 0.1);
    },
    creak: function (g, delay) {
      var c = A.ctx(g); if (!c) return; var t = c.currentTime + (delay || 0), dur = 1.9;
      var o = c.createOscillator(); o.type = "sawtooth"; var f = c.createBiquadFilter(); f.type = "bandpass"; f.Q.value = 12; f.frequency.value = 900;
      for (var i = 0; i < 26; i++) o.frequency.setValueAtTime(110 + Math.random() * 120 + i * 4, t + i * dur / 26);
      var gg = c.createGain(); o.connect(f); f.connect(gg); gg.connect(A.out(g)); A.env(c, gg, t, 0.1, dur - 0.5, 0.4, 0.16); o.start(t); o.stop(t + dur + 0.1);
      // metal latch + thud
      var o2 = c.createOscillator(); o2.type = "square"; o2.frequency.setValueAtTime(1800, t); o2.frequency.exponentialRampToValueAtTime(300, t + 0.08);
      var g2 = c.createGain(); o2.connect(g2); g2.connect(A.out(g)); A.env(c, g2, t, 0.005, 0.02, 0.1, 0.12); o2.start(t); o2.stop(t + 0.2);
      var o3 = c.createOscillator(); o3.type = "sine"; o3.frequency.setValueAtTime(70, t + dur); o3.frequency.exponentialRampToValueAtTime(35, t + dur + 0.4);
      var g3 = c.createGain(); o3.connect(g3); g3.connect(A.out(g)); A.env(c, g3, t + dur, 0.01, 0.05, 0.4, 0.4); o3.start(t + dur); o3.stop(t + dur + 0.6);
    },
    laugh: function (g, delay, vol) {
      var c = A.ctx(g); if (!c) return; var t0 = c.currentTime + (delay || 0);
      for (var i = 0; i < 9; i++) {
        var t = t0 + i * 0.21 + (i > 5 ? (i - 5) * 0.05 : 0), p = 210 - i * 9 + (i % 2) * 18;
        var o = c.createOscillator(); o.type = "sawtooth"; o.frequency.setValueAtTime(p * 1.15, t); o.frequency.exponentialRampToValueAtTime(p * 0.8, t + 0.17);
        var f1 = c.createBiquadFilter(); f1.type = "bandpass"; f1.frequency.value = 760; f1.Q.value = 5;
        var f2 = c.createBiquadFilter(); f2.type = "bandpass"; f2.frequency.value = 1250; f2.Q.value = 6;
        var gg = c.createGain(); o.connect(f1); o.connect(f2); f1.connect(gg); f2.connect(gg);
        var d = c.createDelay(); d.delayTime.value = 0.23; var fb = c.createGain(); fb.gain.value = 0.35; gg.connect(d); d.connect(fb); fb.connect(d); d.connect(A.out(g));
        gg.connect(A.out(g)); A.env(c, gg, t, 0.015, 0.06, 0.1, (vol || 0.5) * (i < 7 ? 1 : 0.7)); o.start(t); o.stop(t + 0.25);
      }
    },
    heart: function (g, vol) {
      var c = A.ctx(g); if (!c) return; var t = c.currentTime;
      [0, 0.18].forEach(function (d, i) { var o = c.createOscillator(); o.type = "sine"; o.frequency.setValueAtTime(62 - i * 8, t + d); o.frequency.exponentialRampToValueAtTime(38, t + d + 0.14); var gg = c.createGain(); o.connect(gg); gg.connect(A.out(g)); A.env(c, gg, t + d, 0.01, 0.03, 0.14, vol * (i ? 0.7 : 1)); o.start(t + d); o.stop(t + d + 0.2); });
    },
    hit: function (g) {
      var c = A.ctx(g); if (!c) return; var t = c.currentTime; var n = c.createBufferSource(); n.buffer = A.nbuf(c); var f = c.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 900; var gg = c.createGain(); n.connect(f); f.connect(gg); gg.connect(A.out(g)); A.env(c, gg, t, 0.005, 0.05, 0.25, 0.5); n.start(t); n.stop(t + 0.35);
      var o = c.createOscillator(); o.type = "triangle"; o.frequency.setValueAtTime(220, t); o.frequency.exponentialRampToValueAtTime(90, t + 0.3); var g2 = c.createGain(); o.connect(g2); g2.connect(A.out(g)); A.env(c, g2, t, 0.01, 0.05, 0.25, 0.25); o.start(t); o.stop(t + 0.4);
    },
    sting: function (g) { // horror sting
      var c = A.ctx(g); if (!c) return; var t = c.currentTime;
      [233, 247, 349, 466].forEach(function (p, i) { var o = c.createOscillator(); o.type = i % 2 ? "sawtooth" : "square"; o.frequency.value = p; var gg = c.createGain(); var f = c.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 1800; o.connect(f); f.connect(gg); gg.connect(A.out(g)); A.env(c, gg, t, 0.02, 0.9, 1.6, 0.07); o.start(t); o.stop(t + 2.7); });
    },
    fanfare: function (g) { // RuneScape-like quest jingle
      var c = A.ctx(g); if (!c) return; var t = c.currentTime + 0.05;
      var notes = [[523, 0, 0.18], [659, 0.18, 0.18], [784, 0.36, 0.18], [1047, 0.54, 0.5], [988, 1.04, 0.16], [1047, 1.2, 0.16], [1175, 1.36, 0.16], [1319, 1.52, 0.9]];
      notes.forEach(function (n) { [1, 0.5].forEach(function (m, k) { var o = c.createOscillator(); o.type = k ? "triangle" : "square"; o.frequency.value = n[0] * m; var gg = c.createGain(); var f = c.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 2600; o.connect(f); f.connect(gg); gg.connect(A.out(g)); A.env(c, gg, t + n[1], 0.01, n[2] * 0.6, n[2] * 0.6, k ? 0.06 : 0.05); o.start(t + n[1]); o.stop(t + n[1] + n[2] * 1.4); }); });
    },
    drone: null,
    setDrone: function (g, on, k) {
      var c = A.ctx(g); if (!c) return;
      if (on && !A.drone) {
        var o = c.createOscillator(), o2 = c.createOscillator(), gg = c.createGain(), f = c.createBiquadFilter();
        o.type = "sawtooth"; o.frequency.value = 41; o2.type = "sawtooth"; o2.frequency.value = 43.7; f.type = "lowpass"; f.frequency.value = 220;
        o.connect(f); o2.connect(f); f.connect(gg); gg.connect(A.out(g)); gg.gain.value = 0.0001; o.start(); o2.start();
        A.drone = { o: o, o2: o2, g: gg, f: f };
      }
      if (A.drone) {
        A.drone.g.gain.setTargetAtTime(on ? 0.05 + 0.12 * (k || 0) : 0.0001, c.currentTime, 0.4);
        A.drone.f.frequency.setTargetAtTime(160 + 500 * (k || 0), c.currentTime, 0.4);
        if (!on) { var d = A.drone; A.drone = null; setTimeout(function () { try { d.o.stop(); d.o2.stop(); } catch (e) {} }, 2500); }
      }
    }
  };

  // ---------- shared materials / textures ----------
  var cvs = function (w, h, draw) { var c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); var t = new (T().CanvasTex)(c); t.colorSpace = T().SRGB; return t; };
  var glowTex = null;
  var glow = function () {
    if (glowTex) return glowTex;
    return (glowTex = cvs(64, 64, function (c, w) { var gr = c.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.25, "rgba(255,255,255,.55)"); gr.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = gr; c.fillRect(0, 0, w, w); }));
  };
  var sprite = function (color, size) { var m = new (T().SpriteMat)({ map: glow(), color: color, transparent: true, depthWrite: false, blending: 2 }); var s = new (T().Sprite)(m); s.scale.set(size, size, size); return s; };
  var skinTex = function (base, seed) {
    return cvs(128, 128, function (c, w, h) {
      c.fillStyle = base; c.fillRect(0, 0, w, h); var r = seed || 1;
      var rnd = function () { r = (r * 16807) % 2147483647; return r / 2147483647; };
      for (var i = 0; i < 260; i++) { c.fillStyle = "rgba(" + (rnd() < 0.5 ? "40,55,30" : "90,30,30") + "," + (0.05 + rnd() * 0.18) + ")"; c.beginPath(); c.arc(rnd() * w, rnd() * h, 1 + rnd() * 7, 0, 7); c.fill(); }
      for (var j = 0; j < 14; j++) { c.strokeStyle = "rgba(60,10,10," + (0.25 + rnd() * 0.4) + ")"; c.lineWidth = 1 + rnd() * 2; c.beginPath(); var x = rnd() * w, y = rnd() * h; c.moveTo(x, y); c.lineTo(x + (rnd() - 0.5) * 30, y + rnd() * 30); c.stroke(); }
    });
  };
  var clothTex = function (base, seed) {
    return cvs(128, 128, function (c, w, h) {
      c.fillStyle = base; c.fillRect(0, 0, w, h); var r = seed || 7; var rnd = function () { r = (r * 16807) % 2147483647; return r / 2147483647; };
      for (var i = 0; i < 40; i++) { c.fillStyle = "rgba(" + (rnd() < 0.6 ? "70,10,5" : "20,20,10") + "," + (0.12 + rnd() * 0.3) + ")"; c.beginPath(); c.ellipse(rnd() * w, rnd() * h, 2 + rnd() * 12, 2 + rnd() * 20, rnd() * 3, 0, 7); c.fill(); }
      c.fillStyle = "rgba(0,0,0,.85)"; for (var k = 0; k < 6; k++) { c.beginPath(); var x = rnd() * w, y = rnd() * h; c.moveTo(x, y); c.lineTo(x + 6 + rnd() * 10, y + 10 + rnd() * 18); c.lineTo(x - 4, y + 14); c.fill(); }
    });
  };

  // ---------- models ----------
  var limb = function (len, rTop, rBot, mat) {
    var t = T(), piv = new t.Group(), m = new t.Mesh(new t.Cyl(rTop, rBot, len, 7), mat); m.position.y = -len / 2; piv.add(m); return piv;
  };
  var makeZombie = function (seed) {
    var t = T(), root = new t.Group(), body = new t.Group(); root.add(body);
    var skins = ["#7d8a6a", "#8a9278", "#6f7d63", "#93947e"], clothes = ["#3c4b5c", "#5a4a3a", "#2f3a2a", "#6b6b6b"];
    var skin = new t.Lam({ map: skinTex(skins[seed % 4], 11 + seed), emissive: "#0d140c" });
    var cloth = new t.Lam({ map: clothTex(clothes[seed % 4], 3 + seed), emissive: "#050505" });
    var pants = new t.Lam({ map: clothTex(["#26303a", "#3a3026", "#1f2a22", "#2b2b2b"][seed % 4], 9 + seed) });
    var dark = new t.Basic({ color: "#140806" });
    var eyeM = new t.Basic({ color: "#ff2a10" });
    var hips = new t.Group(); hips.position.y = 0.95; body.add(hips);
    var torso = new t.Group(); hips.add(torso); torso.rotation.x = 0.38; // hunched
    var chest = new t.Mesh(new t.Box(0.42, 0.55, 0.24), cloth); chest.position.y = 0.3; torso.add(chest);
    var rib = new t.Mesh(new t.Box(0.18, 0.2, 0.05), skin); rib.position.set(0.08, 0.2, -0.125); rib.rotation.z = 0.3; torso.add(rib); // torn shirt, exposed skin
    var neck = new t.Mesh(new t.Cyl(0.06, 0.07, 0.12, 6), skin); neck.position.y = 0.62; torso.add(neck);
    var head = new t.Group(); head.position.set(0, 0.74, -0.03); torso.add(head);
    var skull = new t.Mesh(new t.Sphere(0.13, 10, 8), skin); skull.scale.set(1, 1.15, 1.05); head.add(skull);
    var jaw = new t.Mesh(new t.Box(0.16, 0.06, 0.12), skin); jaw.position.set(0, -0.12, -0.04); head.add(jaw);
    var mouth = new t.Mesh(new t.Box(0.11, 0.05, 0.02), dark); mouth.position.set(0, -0.1, -0.115); head.add(mouth);
    for (var i = 0; i < 5; i++) { var tooth = new t.Mesh(new t.Box(0.014, 0.022, 0.01), new t.Lam({ color: "#d8cf9a" })); tooth.position.set(-0.04 + i * 0.02, -0.083, -0.122); head.add(tooth); }
    var sockets = [];
    [-0.05, 0.05].forEach(function (x) {
      var so = new t.Mesh(new t.Sphere(0.032, 8, 6), dark); so.position.set(x, 0.02, -0.11); head.add(so);
      var ey = new t.Mesh(new t.Sphere(0.018, 8, 6), eyeM); ey.position.set(x, 0.02, -0.128); head.add(ey);
      var gl = sprite("#ff1a00", 0.17); gl.position.set(x, 0.02, -0.15); head.add(gl); sockets.push(gl);
    });
    var hair = new t.Mesh(new t.Sphere(0.135, 8, 6, 0, 6.3, 0, 1.3), new t.Lam({ color: "#1d1a14" })); hair.position.y = 0.02; hair.rotation.x = -0.4; head.add(hair);
    var mk = function (side) {
      var sh = new t.Group(); sh.position.set(0.25 * side, 0.52, 0); torso.add(sh);
      var up = limb(0.32, 0.05, 0.045, side > 0 ? cloth : skin); sh.add(up);
      var el = new t.Group(); el.position.y = -0.32; up.add(el);
      var lo = limb(0.3, 0.043, 0.035, skin); el.add(lo);
      var hand = new t.Mesh(new t.Box(0.07, 0.11, 0.035), skin); hand.position.y = -0.34; lo.add(hand);
      for (var f = 0; f < 3; f++) { var fi = new t.Mesh(new t.Box(0.012, 0.07, 0.012), skin); fi.position.set(-0.022 + f * 0.022, -0.42, -0.005); lo.add(fi); }
      var hp = new t.Group(); hp.position.set(0.11 * side, 0, 0); hips.add(hp);
      var th = limb(0.45, 0.075, 0.06, pants); hp.add(th);
      var kn = new t.Group(); kn.position.y = -0.45; th.add(kn);
      var sn = limb(0.45, 0.055, 0.045, side > 0 ? pants : skin); kn.add(sn);
      var foot = new t.Mesh(new t.Box(0.1, 0.06, 0.22), dark); foot.position.set(0, -0.47, -0.05); sn.add(foot);
      return { sh: sh, el: el, hp: hp, kn: kn };
    };
    var L = mk(-1), R = mk(1);
    var pelvis = new t.Mesh(new t.Box(0.36, 0.18, 0.22), pants); hips.add(pelvis);
    root.userData = { hips: hips, torso: torso, head: head, L: L, R: R, glows: sockets, phase: Math.random() * 6, eyeM: eyeM };
    return root;
  };
  var animZombie = function (z, dt, speed, lurch) {
    var u = z.userData; u.phase += dt * (2.2 + speed * 1.4);
    var s = Math.sin(u.phase), k = Math.min(1, speed / 2.5);
    u.L.hp.rotation.x = s * 0.6 * k; u.R.hp.rotation.x = -s * 0.6 * k; u.L.kn.rotation.x = Math.max(0, -s) * 0.7 * k + 0.1; u.R.kn.rotation.x = Math.max(0, s) * 0.7 * k + 0.1;
    // arms reach forward (model faces -z)
    var reach = 1.25 + Math.sin(u.phase * 0.5) * 0.12;
    u.L.sh.rotation.x = reach + s * 0.15; u.R.sh.rotation.x = reach - s * 0.15 + 0.15; u.L.el.rotation.x = 0.25; u.R.el.rotation.x = 0.4;
    u.torso.rotation.z = Math.sin(u.phase * 0.5) * 0.12 * (lurch || 1); u.head.rotation.z = Math.sin(u.phase * 0.37) * 0.35 + 0.2; u.head.rotation.x = -0.25 + Math.sin(u.phase * 0.8) * 0.08;
    u.hips.position.y = 0.95 + Math.abs(s) * 0.04 * k;
  };
  var faceTexIT = function () {
    return cvs(256, 256, function (c, w, h) {
      c.fillStyle = "#f1eee6"; c.fillRect(0, 0, w, h);
      var gr = c.createRadialGradient(128, 140, 40, 128, 140, 150); gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(1, "rgba(80,70,60,.35)"); c.fillStyle = gr; c.fillRect(0, 0, w, h);
      // red lines from eyes to mouth
      c.strokeStyle = "#b3121b"; c.lineWidth = 7; c.lineCap = "round";
      c.beginPath(); c.moveTo(92, 52); c.quadraticCurveTo(80, 120, 96, 176); c.stroke(); c.beginPath(); c.moveTo(164, 52); c.quadraticCurveTo(176, 120, 160, 176); c.stroke();
      // brows (furrowed)
      c.strokeStyle = "#6b5a4a"; c.lineWidth = 5; c.beginPath(); c.moveTo(70, 92); c.quadraticCurveTo(98, 78, 120, 98); c.stroke(); c.beginPath(); c.moveTo(186, 92); c.quadraticCurveTo(158, 78, 136, 98); c.stroke();
      // eye sockets
      ["#3a2e28"].forEach(function (col) { c.fillStyle = "rgba(60,40,30,.35)"; c.beginPath(); c.ellipse(98, 108, 20, 12, 0.2, 0, 7); c.fill(); c.beginPath(); c.ellipse(158, 108, 20, 12, -0.2, 0, 7); c.fill(); });
      // nose
      c.fillStyle = "#c2151e"; c.beginPath(); c.ellipse(128, 140, 14, 11, 0, 0, 7); c.fill();
      // grin
      c.fillStyle = "#c2151e"; c.beginPath(); c.moveTo(78, 168); c.quadraticCurveTo(128, 232, 178, 168); c.quadraticCurveTo(128, 196, 78, 168); c.fill();
      c.fillStyle = "#2a0606"; c.beginPath(); c.moveTo(92, 174); c.quadraticCurveTo(128, 214, 164, 174); c.quadraticCurveTo(128, 190, 92, 174); c.fill();
      c.fillStyle = "#e7d99a"; for (var i = 0; i < 7; i++) { c.beginPath(); c.moveTo(98 + i * 9.5, 178 + Math.abs(i - 3) * -1.5); c.lineTo(103 + i * 9.5, 192 - Math.abs(i - 3) * 2); c.lineTo(108 + i * 9.5, 178); c.fill(); }
    });
  };
  var makeIT = function () {
    var t = T(), root = new t.Group(), body = new t.Group(); root.add(body);
    var suit = new t.Lam({ color: "#cfcac0", emissive: "#141312" });
    var suitD = new t.Lam({ color: "#aaa59b" });
    var red = new t.Lam({ color: "#b3121b", emissive: "#2a0000" });
    var face = new t.Lam({ map: faceTexIT(), emissive: "#222018" });
    var hairM = new t.Lam({ color: "#c2461a", emissive: "#2a0c02", flatShading: true });
    var eyeM = new t.Basic({ color: "#ffcc22" });
    var hips = new t.Group(); hips.position.y = 1.08; body.add(hips);
    // puffy skirt (two tiers)
    var sk1 = new t.Mesh(new t.Cyl(0.26, 0.42, 0.32, 12, 1, true), suit); sk1.position.y = -0.08; hips.add(sk1);
    var sk2 = new t.Mesh(new t.Cyl(0.3, 0.5, 0.28, 12, 1, true), suitD); sk2.position.y = -0.3; hips.add(sk2);
    var torso = new t.Group(); hips.add(torso);
    var ch = new t.Mesh(new t.Cyl(0.22, 0.25, 0.62, 10), suit); ch.position.y = 0.32; torso.add(ch);
    var belt = new t.Mesh(new t.Torus(0.245, 0.02, 6, 18), red); belt.rotation.x = Math.PI / 2; belt.position.y = 0.08; torso.add(belt);
    [0.48, 0.32, 0.16, 0.0].forEach(function (y, i) { var p = new t.Mesh(new t.Sphere(0.04, 8, 6), red); p.position.set(0, y + 0.02, -0.23 - (i === 3 ? 0.02 : 0)); torso.add(p); });
    // ruff collar
    for (var i = 0; i < 14; i++) { var a = i / 14 * Math.PI * 2, rf = new t.Mesh(new t.Sphere(0.11, 7, 5), suitD); rf.position.set(Math.cos(a) * 0.2, 0.68, Math.sin(a) * 0.2); rf.scale.set(1, 0.55, 1); torso.add(rf); }
    var head = new t.Group(); head.position.set(0, 0.86, 0); torso.add(head);
    var sk = new t.Mesh(new t.Sphere(0.16, 16, 12), face); sk.scale.set(1, 1.28, 1.05); sk.rotation.y = Math.PI / 2 + Math.PI; head.add(sk);
    var forehead = new t.Mesh(new t.Sphere(0.15, 12, 8, 0, 6.3, 0, 1.4), face); forehead.position.set(0, 0.1, 0.01); forehead.scale.set(1.05, 1.0, 1.05); head.add(forehead);
    var eyes = [];
    [-0.055, 0.055].forEach(function (x) { var e = new t.Mesh(new t.Sphere(0.02, 8, 6), eyeM); e.position.set(x, 0.035, -0.148); head.add(e); var gl = sprite("#ffb000", 0.14); gl.position.set(x, 0.035, -0.17); head.add(gl); eyes.push(gl); });
    for (var h = 0; h < 9; h++) { var hb = new t.Mesh(new t.Ico(0.09, 0), hairM); var a2 = (h / 9) * Math.PI * 2; hb.position.set(Math.cos(a2) * 0.15, 0.12 + (h % 3) * 0.03, Math.sin(a2) * 0.13 + 0.03); hb.scale.set(1.2, 0.8, 1); head.add(hb); }
    var mk = function (side) {
      var sh = new t.Group(); sh.position.set(0.27 * side, 0.58, 0); torso.add(sh);
      var puff = new t.Mesh(new t.Sphere(0.14, 10, 8), suit); puff.position.y = -0.06; sh.add(puff);
      var up = limb(0.34, 0.05, 0.045, suit); sh.add(up);
      var el = new t.Group(); el.position.y = -0.34; up.add(el);
      var lo = limb(0.32, 0.045, 0.04, suit); el.add(lo);
      var cuff = new t.Mesh(new t.Cyl(0.06, 0.1, 0.1, 10, 1, true), suitD); cuff.position.y = -0.33; lo.add(cuff);
      var hand = new t.Mesh(new t.Box(0.07, 0.1, 0.03), new t.Lam({ color: "#e8e2d6" })); hand.position.y = -0.41; lo.add(hand);
      for (var f = 0; f < 4; f++) { var fi = new t.Mesh(new t.Cyl(0.007, 0.004, 0.12, 4), new t.Lam({ color: "#e8e2d6" })); fi.position.set(-0.027 + f * 0.018, -0.5, 0); lo.add(fi); }
      var hp = new t.Group(); hp.position.set(0.12 * side, -0.25, 0); hips.add(hp);
      var th = limb(0.42, 0.07, 0.06, suit); hp.add(th);
      var kn = new t.Group(); kn.position.y = -0.42; th.add(kn);
      var sn = limb(0.4, 0.06, 0.05, suit); kn.add(sn);
      var shoe = new t.Mesh(new t.Cyl(0.08, 0.13, 0.14, 10, 1, true), suitD); shoe.position.y = -0.38; sn.add(shoe);
      return { sh: sh, el: el, hp: hp, kn: kn };
    };
    var L = mk(-1), R = mk(1);
    root.scale.setScalar(1.12);
    root.userData = { hips: hips, torso: torso, head: head, L: L, R: R, glows: eyes, phase: 0 };
    return root;
  };
  var animIT = function (m, dt, speed, mode) {
    var u = m.userData; u.phase += dt * (2 + speed * 1.6); var s = Math.sin(u.phase), k = Math.min(1, speed / 3);
    u.L.hp.rotation.x = s * 0.7 * k; u.R.hp.rotation.x = -s * 0.7 * k; u.L.kn.rotation.x = Math.max(0, -s) * 0.8 * k; u.R.kn.rotation.x = Math.max(0, s) * 0.8 * k;
    if (mode === "laugh") {
      u.L.sh.rotation.set(0.3, 0, -0.9); u.R.sh.rotation.set(0.3, 0, 0.9); u.L.el.rotation.x = 1.0; u.R.el.rotation.x = 1.0;
      u.head.rotation.z = Math.sin(u.phase * 3) * 0.12 + 0.35; u.head.rotation.x = -0.2 + Math.sin(u.phase * 6) * 0.08; u.torso.rotation.x = Math.sin(u.phase * 6) * 0.05;
    } else {
      u.L.sh.rotation.set(1.1 + s * 0.2, 0, -0.15); u.R.sh.rotation.set(1.1 - s * 0.2, 0, 0.15); u.L.el.rotation.x = 0.35; u.R.el.rotation.x = 0.35;
      u.head.rotation.z = 0.28 + Math.sin(u.phase * 0.4) * 0.1; u.head.rotation.x = -0.12; u.torso.rotation.x = 0.12 * k;
    }
    u.hips.position.y = 1.08 + Math.abs(s) * 0.05 * k;
  };
  var makeBalloon = function () {
    var t = T(), g = new t.Group();
    var b = new t.Mesh(new t.Sphere(0.26, 18, 14), new t.Std({ color: "#d1121e", emissive: "#7a0008", emissiveIntensity: 1.1, roughness: 0.25, metalness: 0.05 }));
    b.scale.set(1, 1.18, 1); g.add(b);
    var knot = new t.Mesh(new t.Cone(0.035, 0.06, 6), b.material); knot.position.y = -0.32; knot.rotation.x = Math.PI; g.add(knot);
    var str = new t.Mesh(new t.Cyl(0.003, 0.003, 1.2, 4), new t.Basic({ color: "#dddddd" })); str.position.y = -0.92; g.add(str);
    var hl = sprite("#ff2020", 1.6); g.add(hl);
    return g;
  };
  var makeKey = function () {
    var t = T(), g = new t.Group(), m = new t.Std({ color: "#c9a23a", metalness: 0.8, roughness: 0.35 });
    var ring = new t.Mesh(new t.Torus(0.03, 0.008, 6, 14), m); g.add(ring);
    var sh = new t.Mesh(new t.Box(0.012, 0.09, 0.006), m); sh.position.y = -0.07; g.add(sh);
    return g;
  };

  // ---------- clues ----------
  var CLUES = [
    // Escola Oculta (abandoned 1989 school)
    { z: "oculta", at: [15.5, 3.0], kind: "book", name: "Registro de classe de 1989", text: "REGISTRO DE CLASSE — 8ª série B — Ano letivo de 1989. A última chamada é de 14 de novembro de 1989. Ao lado de vários nomes alguém escreveu a lápis: \"transferido\". Na última página, uma letra tremida: \"Fecharam o subsolo. Ninguém volta pra cá.\"" },
    { z: "oculta", at: [11.5, 7.5], kind: "paper", name: "Jornal amarelado", text: "Jornal de 16/11/1989: \"COLÉGIO DE CURITIBA INTERDITA SUBSOLO APÓS VAZAMENTO MISTERIOSO — caminhões do Exército foram vistos na madrugada; a direção fala em 'obra de esgoto'.\"" },
    { z: "oculta", at: [6.5, 2.5], kind: "box", name: "Lancheira de lata (anos 80)", text: "Uma lancheira de lata enferrujada, com adesivo dos Trapalhões. Dentro, um bilhete dobrado: \"Mãe, hoje teve treinamento de evacuação de novo. Os soldados disseram que é só um teste.\"" },
    { z: "oculta", at: [24.5, 7.8], kind: "paper", name: "Prova mimeografada de Física", text: "Prova de Física mimeografada (ainda tem cheiro de álcool!). Questão 3: \"Um corpo cai do repouso de uma altura de 20 m. Considere g = 10 m/s². Quanto tempo leva a queda?\" Alguém respondeu: h = g·t²/2 → t = 2 s. Nota: 10." },
    { z: "oculta", at: [19.0, 8.2], kind: "frame", name: "Foto da turma de 1989", text: "Uma foto desbotada da turma de 1989 na frente do colégio. Alguns rostos foram riscados com caneta vermelha. No verso: \"Os que desceram para ajudar os soldados não voltaram.\"" },
    { z: "oculta", at: [13.2, 8.2], kind: "radio", name: "Fita K7 \"Festa Junina 89\"", text: "Uma fita K7 escrita \"Festa Junina 89\" ao lado de um gravador velho. A fita está mastigada... só dá para ouvir um chiado e, no fundo, uma sirene." },
    // Escritório antigo (entrance room of the sewer)
    { z: "sewer", at: [1.2, 3.6], y: -8.4, kind: "folder", name: "Ofício do Exército — CONFIDENCIAL", text: "MINISTÉRIO DO EXÉRCITO — Ofício nº 117/87 — CONFIDENCIAL. Assunto: instalação do Posto Experimental Subterrâneo \"Projeto Araucária\" sob o colégio. À comunidade, a obra deve ser apresentada como \"reforma da rede de esgoto\"." },
    { z: "sewer", at: [-0.8, 6.6], y: -8.4, kind: "badge", name: "Crachá militar", text: "Crachá plastificado: \"Sgt. R. Albuquerque — Segurança — Projeto Araucária — Acesso nível 2\". Há uma mancha escura e seca no plástico." },
    // Câmara do esgoto
    { z: "sewer", at: [-46.0, -9.6], y: -8.4, kind: "paper", name: "Planta da base secreta", text: "Planta técnica carimbada \"RESERVADO\": \"Posto Experimental Araucária. As galerias de esgoto formam um labirinto proposital para confundir invasores. A única saída é pela escada da antiga escola.\"" },
    { z: "sewer", at: [-41.2, -8.0], y: -8.4, kind: "book", name: "Livro de ocorrências da guarda", text: "Livro de ocorrências, novembro de 1989: \"12/11 — cientistas pedem reforço nas grades. 13/11 — barulho de batidas no laboratório a noite toda. 14/11 — perdemos contato com a equipe do Dr. Moreira. 15/11 — ordem de evacuação.\"" },
    // Sala do portal (escritório do esgoto)
    { z: "sewer", at: [-42.4, 12.9], y: -8.4, kind: "folder", name: "Relatório do Coronel Teixeira", text: "Relatório do Cel. Teixeira: \"O agente viral Ômega-7 foi criado para recuperar soldados feridos em combate. Os resultados iniciais foram promissores... até a cobaia nº 4 se levantar duas horas depois de ter sido declarada morta.\"" },
    { z: "sewer", at: [-40.8, 10.6], y: -8.4, kind: "paper", name: "Ordem de evacuação", text: "ORDEM DE EVACUAÇÃO IMEDIATA — 15/11/1989. Selar o laboratório. Trancar a sala interna. Ninguém deve abrir aquela porta. Repito: NINGUÉM. Os registros devem ser destruídos." },
    // Laboratório do esgoto
    { z: "sewer", at: [-78.5, -1.8], y: -11.31, kind: "diary", name: "Diário do cientista-chefe (Dr. Moreira)", text: "DIÁRIO DO DR. MOREIRA — Dia 3: o Ômega-7 regenera tecido morto. Dia 9: a cobaia 4 voltou a se mexer duas horas após a morte cerebral. Não respira, não sente dor, só tem fome. Dia 11: dois soldados foram mordidos; a febre dura 40 minutos e depois eles... voltam. Os olhos ficam vermelhos e brilham no escuro. Dia 12: trancamos os infectados na sala interna e escrevi NÃO ABRA na porta. O experimento deu errado: os mortos voltaram à vida. Se alguém ler isto, fuja para a superfície." },
    { z: "sewer", at: [-76.0, 5.6], y: -11.31, kind: "jars", name: "Frascos do Ômega-7", text: "Uma prateleira com frascos rotulados \"Ω-7 — LOTE 4 — RISCO BIOLÓGICO\". Um deles está quebrado; o líquido verde secou no chão formando uma mancha que parece ter se arrastado." },
    { z: "sewer", at: [-80.6, 6.2], y: -11.31, kind: "folder", name: "Prancheta das cobaias", text: "Prancheta: \"Cobaia nº1 — sem reação. nº2 — óbito. nº3 — óbito. nº4 — REANIMADO. nº5 e nº6 (soldados mordidos) — REANIMADOS, AGRESSIVOS, ISOLADOS NA SALA INTERNA.\"" },
    { z: "sewer", at: [-75.2, -2.6], y: -11.31, kind: "radio", name: "Gravador do laboratório", text: "Você aperta PLAY: (chiado) \"...eles estão batendo na porta... a tranca não vai aguentar... se alguém ouvir isto, não abra a sala interna... diga à minha filha que—\" (gritos e a gravação termina)." }
  ];
  var clueBuilt = false;
  var findSpot = function (g, x, z, y) {
    for (var r = 0; r <= 3.2; r += 0.4) for (var a = 0; a < 6.28; a += r ? 0.5 / r : 7) {
      var px = x + Math.cos(a) * r, pz = z + Math.sin(a) * r, gy = g.world.ground(px, pz, y + 0.5);
      if (Math.abs(gy - y) < 0.06 && !g.hit(px, pz, gy, 0.42)) return [px, gy, pz];
    }
    return null;
  };
  var buildClues = function (g) {
    if (clueBuilt) return; clueBuilt = true;
    var t = T(), wood = new t.Lam({ color: "#5b4127" }), woodD = new t.Lam({ color: "#3e2c1b" }), paper = new t.Lam({ color: "#d9cfa8", emissive: "#1a170e" }), red = new t.Lam({ color: "#7a1c18" }), metal = new t.Lam({ color: "#6d6f6a" }), green = new t.Lam({ color: "#2e5a2c" });
    CLUES.forEach(function (c) {
      var y = c.y != null ? c.y : -3.6, p = findSpot(g, c.at[0], c.at[1], y);
      if (!p) { console.warn("[quests] sem lugar para", c.name); return; }
      var gr = new t.Group(); gr.position.set(p[0], p[1], p[2]); gr.rotation.y = (c.at[0] * 7.1) % 6.28;
      // small old table / crate
      var top = new t.Mesh(new t.Box(0.62, 0.05, 0.45), wood); top.position.y = 0.72; gr.add(top);
      [[-0.27, -0.19], [0.27, -0.19], [-0.27, 0.19], [0.27, 0.19]].forEach(function (q) { var l = new t.Mesh(new t.Box(0.05, 0.72, 0.05), woodD); l.position.set(q[0], 0.36, q[1]); gr.add(l); });
      var it, Y = 0.745;
      if (c.kind === "book" || c.kind === "diary") { it = new t.Mesh(new t.Box(0.26, 0.05, 0.34), c.kind === "diary" ? green : red); it.position.y = Y + 0.025; it.rotation.y = 0.2; gr.add(it); var pg = new t.Mesh(new t.Box(0.24, 0.04, 0.32), paper); pg.position.set(0.005, Y + 0.027, 0); pg.rotation.y = 0.2; gr.add(pg); }
      else if (c.kind === "paper" || c.kind === "folder") { for (var i = 0; i < 3; i++) { var s = new t.Mesh(new t.Box(0.22, 0.004, 0.3), c.kind === "folder" && i === 2 ? new t.Lam({ color: "#9a7a3a" }) : paper); s.position.set(i * 0.02 - 0.02, Y + 0.003 + i * 0.004, i * 0.015); s.rotation.y = i * 0.25 - 0.2; gr.add(s); } }
      else if (c.kind === "box") { it = new t.Mesh(new t.Box(0.28, 0.16, 0.16), new t.Lam({ color: "#b03a2e" })); it.position.y = Y + 0.08; gr.add(it); var hdl = new t.Mesh(new t.Torus(0.05, 0.008, 4, 10, Math.PI), metal); hdl.position.y = Y + 0.16; gr.add(hdl); }
      else if (c.kind === "frame") { it = new t.Mesh(new t.Box(0.3, 0.22, 0.02), woodD); it.position.set(0, Y + 0.12, 0); it.rotation.x = -0.25; gr.add(it); var ph = new t.Mesh(new t.Box(0.26, 0.18, 0.004), new t.Lam({ color: "#8f8a70", emissive: "#141410" })); ph.position.set(0, Y + 0.122, 0.012); ph.rotation.x = -0.25; gr.add(ph); }
      else if (c.kind === "radio") { it = new t.Mesh(new t.Box(0.3, 0.14, 0.1), new t.Lam({ color: "#222" })); it.position.y = Y + 0.07; gr.add(it); var sp = new t.Mesh(new t.Cyl(0.035, 0.035, 0.01, 10), metal); sp.rotation.x = Math.PI / 2; sp.position.set(-0.07, Y + 0.07, 0.051); gr.add(sp); }
      else if (c.kind === "badge") { it = new t.Mesh(new t.Box(0.09, 0.005, 0.13), new t.Lam({ color: "#e6e2d0" })); it.position.y = Y + 0.003; gr.add(it); }
      else if (c.kind === "jars") { for (var j = 0; j < 5; j++) { var jar = new t.Mesh(new t.Cyl(0.04, 0.04, 0.14, 8), new t.Lam({ color: j === 2 ? "#3a3a3a" : "#4fbf4a", emissive: j === 2 ? "#000" : "#0c3a0a", transparent: true, opacity: 0.8 })); jar.position.set(-0.2 + j * 0.1, Y + 0.07, 0); gr.add(jar); } }
      var spark = sprite("#fff2c0", 0.22); spark.position.y = Y + 0.18; gr.add(spark);
      gr.userData.spark = spark;
      g.scene.add(gr); c.obj = gr; c.pos = p;
    });
  };
  var nearClue = function (g) {
    var p = g.player, best = null, bd = 1.5;
    for (var i = 0; i < CLUES.length; i++) { var c = CLUES[i]; if (!c.pos) continue; var d = Math.hypot(p.x - c.pos[0], p.z - c.pos[2]); if (d < bd && Math.abs(p.y - c.pos[1]) < 1.2) { bd = d; best = c; } }
    return best;
  };

  // ---------- state ----------
  var R = { cut: null, chase: null, freeze: false, death: null, monsters: [], crumbs: [], built: false, mcl: null, mclGem: null, balloon: null, balloonLight: null, it: null, zombies: [], safe: null, safeT: 0, hb: 0, lastHitTip: 0, trailT: 0, keyMsg: false };
  var hasKey = function (g) { return g.inventory.some(function (i) { return i && i.kind === "chaveAlmox"; }) || Object.keys(g.equipment).some(function (k) { var i = g.equipment[k]; return i && i.kind === "chaveAlmox"; }); };
  var giveItem = function (g, kind) {
    var idx = g.inventory.findIndex(function (e) { return !e; }); if (idx < 0) return false;
    g.inventory[idx] = { uid: Date.now() + Math.floor(Math.random() * 1000), kind: kind }; try { g.notifyProgress(); } catch (e) {} try { g.pushHUD(true); } catch (e) {} return true;
  };
  var under = function (g) { return Math.max(g.hiddenK || 0, g.sewerK || 0); };
  var inSewer = function (g) { var p = g.player; return p.y < -4.4 && p.x < 26 && p.x > -130; };

  var completeQuest = function (g, k, item) {
    if (done(g, k)) return;
    g.completedMissions.add(Q[k].id);
    var st = load(g); st.failed[k] = false; save(g);
    try { g.gainXp("fisica", QX); } catch (e) { g.xp += QX; }
    try { g.addScore(QX, "📜 +" + QX + " XP — missão: " + Q[k].title); } catch (e) {}
    var gotItem = item ? giveItem(g, item) : false;
    try { g.notifyProgress(); g.pushHUD(true); } catch (e) {}
    A.fanfare(g);
    var u = mkUI(), icon = item === "camisetaTWD" ? "/assets/icon_twd.png" : item === "camisetaIT" ? "/assets/icon_it.png" : null;
    u.scroll.innerHTML = '<h2>Parabéns!</h2><div>Você completou a missão:</div><div class="qn">' + Q[k].title + '</div><div class="rw">' + (icon ? '<img src="' + icon + '" alt="">' : '<div style="font-size:60px">📜</div>') + '<ul><li>• 1 Ponto de Missão</li><li>• ' + QX + ' XP</li>' + (item ? '<li>• ' + (item === "camisetaTWD" ? "Camiseta Lendária The Walking Dead" : "Camiseta Lendária do IT") + (gotItem ? "" : " (mochila cheia!)") + '</li><li style="font-size:13px;font-weight:400">−20% de dano por perda de vitalidade</li>' : '') + '</ul></div><div class="qp">Pontos de missão: ' + countDone(g) + '</div>';
    u.scroll.classList.add("on");
    setTimeout(function () { u.scroll.classList.remove("on"); }, 6500);
    g.flash("📜 Missão concluída: " + Q[k].title + "! +" + QX + " XP" + (item && !gotItem ? " — libere espaço na mochila e fale com o McLovin para pegar a camiseta." : ""), 6);
    if (item && !gotItem) { st.pendingItem = st.pendingItem || []; st.pendingItem.push(item); save(g); }
  };
  var countDone = function (g) { var n = 0; for (var k in Q) if (done(g, k)) n++; return n; };

  // missions shown in the M panel (story quests first)
  var prevPB = window.__PB_MISSIONS;
  window.__PB_MISSIONS = function (g) {
    var st = load(g), list = [];
    ["oculta", "zumbis", "it"].forEach(function (k) {
      var q = Q[k], isDone = done(g, k), failed = !isDone && st.failed[k];
      var status = isDone ? "✓ Missão concluída" : failed ? "✗ Você morreu — tente novamente" : (k === "oculta" ? (st.accepted ? "Em andamento: vá ao almoxarifado e desça pelo alçapão" : "Fale com o McLovin do 1°A") : "Ainda não iniciada");
      list.push({ id: q.id, title: q.title, subject: "Missão", description: q.desc, hint: q.hint, reward: QX, story: true, failed: failed, status: status });
    });
    return list.concat(prevPB ? prevPB(g) : []);
  };
  window.__JL_MCLS = function (m, isDone) {
    if (m && m.story) return isDone ? "rounded-xl border-2 border-sky-300 bg-sky-700/45 p-3" : m.failed ? "rounded-xl border-2 border-yellow-300 bg-yellow-600/40 p-3" : "rounded-xl border border-white/15 bg-white/8 p-3";
    return "bg-white/8 rounded-xl border border-white/15 p-3";
  };

  // ---------- McLovin ----------
  var buildMcLovin = function (g) {
    var room = g.world.rooms["1°A"]; if (!room) return;
    var seat = room.seats[10] || room.seats[0];
    var n = g.makeNPC("student", "#f4f4f1", "#3b4a66", seat, false, 0.97, "camiseta");
    var look = { shirt: "#f4f4f1", pants: "#3b4a66", skin: "#d9a37c", hair: "#16110d", female: false, sc: 0.97, style: "plain", role: "student", hairStyle: "Curto", eyes: "#2a1a10", glasses: "Armação fina" };
    g.setNPCModel(n, "mclovin", look);
    n.displayName = "McLovin do 1°A"; n.roomName = "1°A"; g.setSit(n, true);
    // Hawaii driver's license print on the chest
    var t = T(), tex = new t.TexLoader().load("/assets/print_mclovin.jpg"); tex.colorSpace = t.SRGB;
    var pr = new t.Mesh(new t.Plane(0.2, 0.128), new t.Lam({ map: tex }));
    pr.rotation.y = Math.PI; pr.position.set(0, 0.1, -0.128); if (n.rig.chest) n.rig.chest.add(pr);
    // floating gem (quest giver)
    var gem = new t.Group(), gm = new t.Std({ color: "#2aa8ff", emissive: "#0a6cff", emissiveIntensity: 1, metalness: 0.35, roughness: 0.12, flatShading: true });
    var a = new t.Mesh(new t.Cone(0.12, 0.2, 6), gm); a.position.y = 0.1; var b = new t.Mesh(new t.Cone(0.12, 0.24, 6), gm); b.rotation.x = Math.PI; b.position.y = -0.12; gem.add(a, b);
    g.scene.add(gem); R.mcl = n; R.mclGem = gem;
  };
  var nearMcl = function (g) { var m = R.mcl, p = g.player; return !!m && Math.abs(p.y - m.y) < 0.8 && Math.hypot(p.x - m.x, p.z - m.z) < 1.9; };
  var mclLines = function (g) {
    var me = (g.avatarProfile && g.avatarProfile.name) || "Você", st = load(g);
    if (st.pendingItem && st.pendingItem.length) return [{ w: "m", t: "Ei! Guardei aquela camiseta pra você. Abre espaço na mochila que eu te entrego.", give: true }];
    if (done(g, "oculta")) {
      if (done(g, "zumbis") && done(g, "it")) return [{ w: "m", t: "Zumbis E o palhaço?! Cara, você é uma lenda do Loyola. Eu vou continuar matando aula aqui no 1°A mesmo." }];
      return [{ w: "p", t: "McLovin! Eu fui lá. Tem uma escola inteira abandonada lá embaixo, de 1989!" }, { w: "m", t: "Eu sabia!! E dizem que embaixo dela tem um esgoto que era uma base secreta do Exército..." }, { w: "m", t: "Se achar uma porta escrita NÃO ABRA... não abre, tá? E se vir um balão vermelho, corre!" }];
    }
    if (st.accepted) return [{ w: "m", t: "E aí, já foi no almoxarifado? É do lado do 3°C. Usa a chave que eu te dei e desce pelo alçapão!" }];
    return null;
  };
  var talkMcl = function (g) {
    if (g.dialog || g.activePanel) return;
    var m = R.mcl; if (m) m.yaw = Math.atan2(-(g.player.x - m.x), -(g.player.z - m.z));
    var me = (g.avatarProfile && g.avatarProfile.name) || "Você";
    var lines = mclLines(g);
    if (!lines) lines = [
      { w: "p", t: "Eae McLovin, BLZ?" }, { w: "m", t: "Tudo bem..." }, { w: "p", t: "O que foi? Você não parece bem!" },
      { w: "m", t: "É que eu estava gazeando aula e descobri um lugar sinistro dentro do colégio." }, { w: "p", t: "E que lugar é esse?" },
      { w: "m", t: "Fica lá do lado do 3°C. Eu fiquei com medo e não fui... quer ir lá comigo?" }, { w: "ask" }
    ];
    R.dlg = { lines: lines, i: 0, me: me };
    nextLine(g);
  };
  var say = function (g, who, text, extra) {
    var me = (g.avatarProfile && g.avatarProfile.name) || "Você";
    var d = { id: "q:mcl", speaker: who === "m" ? "McLovin do 1°A" : me, look: who === "m" ? (R.mcl && R.mcl.look) : (g.avatarProfile || null), text: text, continue: true };
    if (extra) for (var k in extra) d[k] = extra[k];
    if (g.dialog) g.dialog = null;
    g.openDialog(d);
    mkUI().port.style.display = who === "m" ? "block" : "none";
  };
  var nextLine = function (g) {
    var D = R.dlg; if (!D) return false;
    if (D.i >= D.lines.length) { R.dlg = null; mkUI().port.style.display = "none"; g.closeDialog(); return true; }
    var L = D.lines[D.i++];
    if (L.w === "ask") { say(g, "sys", "Aceitar missão do Loyola Oculto?", { id: "q:ask", speaker: "Missão: Loyola Oculta", look: null, continue: false, options: ["Sim", "Não"] }); return true; }
    if (L.give) { var st = load(g); while (st.pendingItem && st.pendingItem.length && giveItem(g, st.pendingItem[0])) st.pendingItem.shift(); save(g); }
    if (L.sys) { say(g, "sys", L.t, { speaker: "Loyola Oculta", look: null }); if (L.fn) L.fn(); return true; }
    say(g, L.w, L.t); if (L.fn) L.fn(); return true;
  };
  window.__JL_DLGC = function (g, d) {
    if (!d || !d.id || d.id.indexOf("q:") !== 0) return false;
    if (d.id === "q:clue") { g.closeDialog(); return true; }
    if (!R.dlg) { mkUI().port.style.display = "none"; g.closeDialog(); return true; }
    nextLine(g); return true;
  };
  window.__JL_DLG = function (g, d, i) {
    if (!d || d.id !== "q:ask") return false;
    try { g.pushChat(d.options[i], (g.avatarProfile && g.avatarProfile.name) || "Você"); } catch (e) {}
    if (i === 1) { R.dlg = { lines: [{ w: "m", t: "De boa, até mais." }], i: 0 }; nextLine(g); return true; }
    if (!g.inventory.some(function (e) { return !e; }) && !hasKey(g)) { R.dlg = { lines: [{ w: "m", t: "Ih, sua mochila tá cheia! Libera um espaço e fala comigo de novo." }], i: 0 }; nextLine(g); return true; }
    R.dlg = { i: 0, lines: [
      { w: "m", t: "Cara, quer saber? O lugar é muito sinistro, acho que nem vou lá... mas vou te dar uma cópia da chave do almoxarifado pra você ir lá ver." },
      { sys: true, t: "🗝️ Você ganhou a chave do almoxarifado!", fn: function () {
        var st = load(g); st.accepted = true; save(g); if (!hasKey(g)) giveItem(g, "chaveAlmox");
        if (window.__JL_GIVE_MAP) window.__JL_GIVE_MAP(g);
        try { g.sfx.good(); } catch (e) {} A.fanfare(g); showMission("Missão iniciada: Loyola Oculta", 4);
      } },
      { w: "m", t: "Depois me diz o que você viu lá, flw!", fn: function () { R.trailT = 0; } }
    ] };
    nextLine(g); return true;
  };

  // ---------- door / hatch / interaction hooks ----------
  window.__JL_DOOR = function (g, door) {
    if (door.roomName === "Almoxarifado" && !door.open) {
      if (!hasKey(g)) { g.flash("🔒 A porta do almoxarifado está trancada. Você precisa da chave (fale com o McLovin do 1°A).", 3.5); try { g.sfx.tone(160, 0.12, "square", 0.05, 0, -40); g.sfx.tone(120, 0.12, "square", 0.05, 0.12, -30); } catch (e) {} return true; }
      if (!R.keyMsg) { R.keyMsg = true; g.flash("🗝️ Você destrancou o almoxarifado com a chave do McLovin.", 3); }
      return false;
    }
    if (door.roomName === "Sala interna" && !door.open && !done(g, "zumbis")) {
      if (R.chase || R.cut || R.death) { g.flash("Agora não! Corra!", 1.5); return true; }
      startZombies(g, door); return true;
    }
    return false;
  };
  var fade = function (ms, mid) { var u = mkUI(); u.black.style.opacity = 1; setTimeout(function () { try { mid(); } catch (e) { console.error(e); } setTimeout(function () { u.black.style.opacity = 0; }, 250); }, ms || 650); };
  var teleport = function (g, x, y, z, yaw) { var p = g.player; p.seated = false; p.x = x; p.y = y; p.z = z; p.vy = 0; if (yaw != null) p.yaw = yaw; g.moveVelX = 0; g.moveVelZ = 0; try { g.keys.clear(); } catch (e) {} R.safe = { x: x, y: y, z: z }; };
  window.__JL_HATCH = function (g, idx) {
    if (idx !== 0) return false;
    if (g.player.y < -0.5) return false;
    var h = g.world.hatches[0]; if (h) h.open = false;
    R.freeze = true;
    try { g.sfx.tone(140, 0.35, "sawtooth", 0.06, 0, -50); g.sfx.tone(620, 0.22, "square", 0.025, 0.05, -260); } catch (e) {}
    fade(650, function () {
      teleport(g, OCULTA_BOTTOM[0], OCULTA_BOTTOM[1], OCULTA_BOTTOM[2], 0); R.freeze = false;
      g.flash("Você desceu pelo alçapão do almoxarifado... está muito escuro aqui embaixo.", 4);
    });
    return true;
  };
  var atOcultaStairs = function (g) { var p = g.player; return p.y < -0.5 && p.y > -3.75 && p.x > HATCH0.x0 && p.x < HATCH0.x1 && p.z > HATCH0.z0 && p.z < HATCH0.z1 + 0.4 && p.z > 0.2; };
  var climbUp = function (g) {
    R.freeze = true;
    fade(650, function () { teleport(g, 20.65, 0, 7.3, Math.PI); R.freeze = false; g.flash("Você subiu pelo alçapão e voltou ao almoxarifado.", 3); });
  };
  var prevE = window.__JL_MCL_E;
  window.__JL_MCL_E = function (g) {
    if (R.cut || R.death) return true;
    if (nearMcl(g)) { talkMcl(g); return true; }
    var c = nearClue(g);
    if (c) { g.openDialog({ id: "q:clue", speaker: "Examinar", title: c.name, look: null, text: c.text, continue: true }); try { g.sfx.pick(); } catch (e) {} c.seen = true; return true; }
    if (atOcultaStairs(g)) { climbUp(g); return true; }
    return prevE ? prevE(g) : false;
  };
  var prevP = window.__JL_MCL_P;
  window.__JL_MCL_P = function (g, i) {
    if (prevP) i = prevP(g, i);
    if (R.cut || R.death) return "";
    if (nearMcl(g)) return "E — Falar com o McLovin do 1°A";
    var c = nearClue(g); if (c) return "E — Examinar: " + c.name;
    if (atOcultaStairs(g)) return "E — Subir pelo alçapão (almoxarifado)";
    if (!i && under(g) > 0.5 && !g.isPhoneEquipped()) return "📱 Está muito escuro! Aperte F para equipar o celular (lanterna)";
    if (R.chase) return R.chase.kind === "it" ? "FUJA DO IT! Volte para a porta da Escola Oculta" : "FUJA! Volte para a porta da Escola Oculta";
    return i;
  };
  window.__JL_FREEZE = function () { return !!(R.freeze || R.cut || R.death); };

  // ---------- monsters ----------
  var groundAt = function (g, x, z, y) { var gy = g.world.ground(x, z, y + 0.6); return gy > -50 ? gy : y; };
  var resetZombies = function (g) {
    var spots = [[-85.2, 0.6], [-84.3, 1.6], [-85.3, 2.7], [-84.4, 3.8]];
    R.zombies.forEach(function (z, i) { var s = spots[i]; z.position.set(s[0], groundAt(g, s[0], s[1], -11.31), s[1]); z.rotation.y = Math.PI / 2 + (i - 1.5) * 0.3; z.userData.wake = 0; z.visible = true; z.userData.cd = 0; z.userData.ci = 0; });
    var door = g.world.doors.find(function (d) { return d.roomName === "Sala interna"; }); if (door) door.open = false;
  };
  var resetIT = function (g) {
    if (!R.it) return; R.it.position.set(IT_HIDE[0], groundAt(g, IT_HIDE[0], IT_HIDE[1], -8.9), IT_HIDE[1]); R.it.rotation.y = -Math.PI / 2; R.it.visible = true; R.it.userData.cd = 0; R.it.userData.ci = 0;
    if (R.balloon) R.balloon.visible = !done(g, "it");
  };
  var buildMonsters = function (g) {
    if (R.built) return; R.built = true;
    for (var i = 0; i < 4; i++) { var z = makeZombie(i); z.scale.setScalar(0.98 + i * 0.03); g.scene.add(z); R.zombies.push(z); }
    resetZombies(g);
    R.it = makeIT(); g.scene.add(R.it);
    R.balloon = makeBalloon(); g.scene.add(R.balloon);
    var by = groundAt(g, BALLOON[0], BALLOON[1], -8.9);
    R.balloon.position.set(BALLOON[0], by + 1.7, BALLOON[1]); R.balloon.userData.y0 = by + 1.7;
    // the balloon's own red light: a pooled point light source (no extra lights in the scene graph)
    var L = new (T().PointLight)("#ff1a1a", 2.4, 8, 1.4); L.position.copy(R.balloon.position); L.userData.keep = true;
    try { g.lightPool.sources.push(L); } catch (e) {}
    R.balloonLight = L;
    resetIT(g);
    if (done(g, "zumbis")) R.zombies.forEach(function (z) { z.visible = false; });
  };
  var startZombies = function (g, door) {
    buildMonsters(g);
    resetZombies(g);
    var p = g.player;
    R.cut = { kind: "zumbis", t: 0, dur: 6.2, door: door, from: { x: p.x, y: p.y + 1.6, z: p.z }, yaw: p.yaw };
    cutBars(true); mkUI().run.style.display = "none";
    A.creak(g, 0.25); A.groan(g, 1.6, 0.9, 0.25); A.groan(g, 2.1, 1.1, 0.25); A.scream(g, 3.0, 0.4); A.groan(g, 3.6, 0.8, 0.3); A.sting(g);
    setTimeout(function () { showMission("Missão: fuja dos zumbis e volte correndo para a superfície do colégio", 6); }, 2600);
  };
  var startIT = function (g) {
    buildMonsters(g);
    var p = g.player;
    R.cut = { kind: "it", t: 0, dur: 5.6, from: { x: p.x, y: p.y + 1.6, z: p.z }, yaw: p.yaw };
    cutBars(true);
    A.sting(g); A.laugh(g, 1.3, 0.55); A.laugh(g, 3.4, 0.35);
    setTimeout(function () { showMission("Missão desbloqueada: Sobrevivi ao IT. Fuja do IT voltando à escola em segurança!", 6); }, 2400);
  };
  var beginChase = function (g, kind) {
    var p = g.player;
    R.chase = { kind: kind, t: 0 };
    R.crumbs = [];
    if (kind === "zumbis") { R.crumbs.push([INNER_DOOR[0] + 0.6, INNER_DOOR[1], INNER_DOOR[2]]); R.zombies.forEach(function (z) { z.userData.ci = 0; }); }
    else { R.it.userData.ci = 0; }
    R.crumbs.push([p.x, p.y, p.z]);
    var u = mkUI(); u.run.style.display = "block"; u.run.textContent = "FUJA!";
    A.setDrone(g, true, 0.3);
  };
  var endChase = function (g) {
    R.chase = null; var u = mkUI(); u.run.style.display = "none"; u.fear.style.opacity = 0; u.noise.style.opacity = 0; A.setDrone(g, false);
  };
  var hurt = function (g, frac, who) {
    var red = 0; try { red = T().by(g.equipment).healthLoss || 0; } catch (e) {}
    var dmg = Math.round(100 * frac * (1 - red));
    g.health = Math.max(0, (g.health || 0) - dmg);
    A.hit(g); g.shake = Math.max(g.shake || 0, 0.6);
    var u = mkUI(); u.dmg.style.opacity = 1; setTimeout(function () { u.dmg.style.opacity = 0; }, 380);
    try { g.ui({ pop: { id: Date.now() + Math.random(), text: "❤ −" + dmg + " saúde (" + who + ")", good: false } }); } catch (e) {}
    try { g.pushHUD(true); } catch (e) {}
    if (g.health <= 0) die(g);
  };
  var die = function (g) {
    if (R.death) return;
    var kind = R.chase ? R.chase.kind : null, p = g.player;
    R.death = { t: 0, from: { x: p.x, y: p.y + 1.6, z: p.z }, yaw: p.yaw, kind: kind };
    A.scream(g, 0, 0.3); try { g.sfx.bad(); } catch (e) {}
    var u = mkUI(); u.red.style.opacity = 0.7; u.run.style.display = "none";
    if (kind) { var st = load(g); st.failed[kind] = true; save(g); }
    showMission(kind === "it" ? "O IT te pegou..." : "Os zumbis te pegaram...", 3.5);
  };
  var finishDeath = function (g) {
    var kind = R.death.kind; R.death = null; endChase(g); cutBars(false);
    var u = mkUI(); u.black.style.opacity = 1; u.red.style.opacity = 0;
    teleport(g, ALMOX_SPAWN[0], ALMOX_SPAWN[1], ALMOX_SPAWN[2], Math.PI);
    g.health = 100; try { g.pushHUD(true); g.notifyProgress(); } catch (e) {}
    if (kind === "zumbis") resetZombies(g); if (kind === "it") resetIT(g);
    setTimeout(function () { u.black.style.opacity = 0; }, 900);
    g.flash("Você desmaiou... e acordou no almoxarifado. A missão ficou em amarelo: tente de novo!", 6);
  };
  var stepMonster = function (g, m, dt, speed, reach) {
    var p = g.player, u = m.userData, tgt;
    var dP = Math.hypot(p.x - m.position.x, p.z - m.position.z);
    if (dP < 2.4 && Math.abs(p.y - m.position.y) < 1.2) tgt = [p.x, p.y, p.z];
    else {
      while (u.ci < R.crumbs.length - 1 && Math.hypot(R.crumbs[u.ci][0] - m.position.x, R.crumbs[u.ci][2] - m.position.z) < 0.55) u.ci++;
      tgt = R.crumbs[u.ci] || [p.x, p.y, p.z];
    }
    var dx = tgt[0] - m.position.x, dz = tgt[2] - m.position.z, d = Math.hypot(dx, dz);
    if (d > 0.05) {
      var st = Math.min(d, speed * dt); m.position.x += dx / d * st; m.position.z += dz / d * st;
      var want = Math.atan2(-dx, -dz), cur = m.rotation.y, df = Math.atan2(Math.sin(want - cur), Math.cos(want - cur)); m.rotation.y = cur + df * Math.min(1, dt * 8);
    }
    var gy = g.world.ground(m.position.x, m.position.z, m.position.y + 0.6); if (gy > -50) m.position.y += (gy - m.position.y) * Math.min(1, dt * 10); else m.position.y = tgt[1];
    u.cd = Math.max(0, (u.cd || 0) - dt);
    return dP;
  };
  var updateChase = function (g, dt) {
    var C = R.chase, p = g.player; C.t += dt;
    var last = R.crumbs[R.crumbs.length - 1];
    if (!last || Math.hypot(p.x - last[0], p.z - last[2]) > 0.6 || Math.abs(p.y - last[1]) > 0.5) { R.crumbs.push([p.x, p.y, p.z]); if (R.crumbs.length > 900) { R.crumbs.splice(0, 300); R.zombies.concat([R.it]).forEach(function (m) { if (m) m.userData.ci = Math.max(0, m.userData.ci - 300); }); } }
    var minD = 99;
    if (C.kind === "zumbis") {
      R.zombies.forEach(function (z, i) {
        if (!z.visible) return;
        var sp = 3.55 + i * 0.12, d = stepMonster(g, z, dt, sp);
        animZombie(z, dt, sp, 1.2);
        minD = Math.min(minD, d);
        if (d < 1.0 && Math.abs(p.y - z.position.y) < 1.2 && z.userData.cd <= 0) { z.userData.cd = 1.3; hurt(g, 0.2, "zumbi"); }
        if (Math.random() < dt * 0.25) A.groan(g, 0, 0.8 + Math.random() * 0.5, d < 10 ? 0.25 : 0.1);
      });
    } else {
      var m = R.it, sp = 4.5 + Math.min(0.6, C.t * 0.01);
      var d = stepMonster(g, m, dt, sp); animIT(m, dt, sp, "run"); minD = d;
      // Slenderman-like: if the player gets far ahead, the IT reappears behind them on their own path
      if (d > 24 && R.crumbs.length > 30 && C.t - (C.blink || 0) > 6) {
        C.blink = C.t; var idx = Math.max(m.userData.ci, R.crumbs.length - 22), c = R.crumbs[idx];
        m.position.set(c[0], c[1], c[2]); m.userData.ci = idx; A.laugh(g, 0, 0.3); mkUI().noise.style.opacity = 0.9; g.shake = 0.3;
      }
      if (d < 1.25 && Math.abs(p.y - m.position.y) < 1.3 && m.userData.cd <= 0) { m.userData.cd = 1.5; hurt(g, 0.25, "IT"); A.laugh(g, 0.1, 0.45); }
      if (Math.random() < dt * 0.08) A.laugh(g, 0, d < 12 ? 0.35 : 0.15);
    }
    // fear FX: heartbeat, vignette, static, drone
    var k = Math.max(0, Math.min(1, 1 - (minD - 2) / 18));
    R.hb -= dt; if (R.hb <= 0) { R.hb = 1.05 - 0.65 * k; A.heart(g, 0.18 + 0.4 * k); }
    var u = mkUI(); u.fear.style.opacity = (0.25 + 0.6 * k).toFixed(2);
    var nz = parseFloat(u.noise.style.opacity || 0); u.noise.style.opacity = Math.max(C.kind === "it" ? k * 0.55 : 0, nz - dt * 1.5).toFixed(2);
    A.setDrone(g, true, k);
    // goal: the door between the sewer and the hidden school
    var dExit = Math.hypot(p.x - EXIT_DOOR[0], p.z - EXIT_DOOR[2]);
    if (dExit < 1.9 || p.y > -6.5) {
      var kind = C.kind; endChase(g);
      if (kind === "zumbis") { R.zombies.forEach(function (z) { z.visible = false; }); A.groan(g, 0, 0.7, 0.2); completeQuest(g, "zumbis", "camisetaTWD"); }
      else { R.it.visible = false; if (R.balloon) R.balloon.visible = false; if (R.balloonLight) R.balloonLight.intensity = 0; A.laugh(g, 0.2, 0.2); completeQuest(g, "it", "camisetaIT"); }
    }
  };

  // ---------- cutscene camera ----------
  var V = function (x, y, z) { return new (T().V3)(x, y, z); };
  var ease = function (x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  window.__JL_CAM = function (g, cam, dt) {
    if (under(g) > 0.02 && g.world.hiddenLantern) g.world.hiddenLantern.intensity = 0;
    if (R.cut) {
      var C = R.cut, f = C.from;
      if (C.kind === "zumbis") {
        var c = R.zombies[1].position, k = ease(C.t / 2.2);
        var pos = V(f.x + (INNER_DOOR[0] + 1.6 - f.x) * k * 0.85, f.y + (INNER_DOOR[1] + 1.55 - f.y) * k * 0.85, f.z + (INNER_DOOR[2] - f.z) * k * 0.85);
        cam.position.copy(pos); cam.lookAt(c.x, c.y + 1.2, c.z);
      } else {
        var it = R.it.position, kk = ease(C.t / 1.5);
        cam.position.set(f.x, f.y, f.z); cam.lookAt(f.x + (it.x - f.x) * kk + (f.x - 1 - f.x) * (1 - kk), (it.y + 1.8) * kk + f.y * (1 - kk), f.z + (it.z - f.z) * kk);
        if (C.t > 1.2) { cam.position.x += (Math.random() - 0.5) * 0.02; cam.position.y += (Math.random() - 0.5) * 0.02; }
      }
      return;
    }
    if (R.death) {
      var D = R.death, k2 = ease(D.t / 1.3), fy = D.from;
      cam.position.set(fy.x, fy.y - 1.35 * k2, fy.z);
      cam.rotation.set(-0.15 - 0.9 * k2, D.yaw, 1.2 * k2, "YXZ");
      return;
    }
    // the IT makes your flashlight flicker when it is close
    if (R.chase && R.chase.kind === "it" && g.flashlight && g.flashlight.intensity > 0) {
      var dd = Math.hypot(g.player.x - R.it.position.x, g.player.z - R.it.position.z);
      if (dd < 9 && Math.random() < 0.35) g.flashlight.intensity *= Math.random() * 0.4;
    }
  };
  var updateCut = function (g, dt) {
    var C = R.cut; C.t += dt;
    if (C.kind === "zumbis") {
      if (C.t > 0.6 && C.door && !C.door.open) C.door.open = true;
      R.zombies.forEach(function (z, i) {
        var u = z.userData, w = ease((C.t - 1.4 - i * 0.25) / 1.4);
        var face = Math.atan2(-(g.player.x - z.position.x), -(g.player.z - z.position.z));
        var start = -Math.PI / 2 + (i - 1.5) * 0.3 + Math.PI; // facing the back wall
        var df = Math.atan2(Math.sin(face - start), Math.cos(face - start));
        z.rotation.y = start + df * w;
        animZombie(z, dt * (0.3 + w), 0.2 + w * 0.5, 0.6);
        u.glows.forEach(function (s) { s.scale.setScalar(0.08 + 0.14 * w + Math.random() * 0.02); });
      });
      if (C.t > 3.0 && !C.shook) { C.shook = true; g.shake = 0.6; }
    } else {
      var it = R.it, k = ease((C.t - 0.6) / 1.6), y = groundAt(g, it.position.x, it.position.z, -8.9);
      it.position.x = IT_HIDE[0] + 2.6 * k; it.position.y = y;
      it.rotation.y = Math.atan2(-(g.player.x - it.position.x), -(g.player.z - it.position.z));
      animIT(it, dt, C.t > 0.6 && C.t < 2.2 ? 1.2 : 0, C.t > 1.2 ? "laugh" : "run");
      if (C.t > 1.3 && !C.shook) { C.shook = true; g.shake = 0.5; }
    }
    if (C.t >= C.dur) {
      var kind = C.kind; R.cut = null; cutBars(false);
      if (kind === "zumbis") { var z0 = R.zombies[1].position; g.player.yaw = Math.atan2(-(z0.x - g.player.x), -(z0.z - g.player.z)); }
      else { g.player.yaw = Math.atan2(-(R.it.position.x - g.player.x), -(R.it.position.z - g.player.z)); }
      g.player.pitch = 0; beginChase(g, kind);
    }
  };

  // ---------- per-frame ----------
  var firstTick = true;
  window.__JL_TICK = function (g, dt) {
    try { if (window.__JL_NPC_TICK) window.__JL_NPC_TICK(g); } catch (e) { console.error(e); }
    if (firstTick) { firstTick = false; try { buildMcLovin(g); } catch (e) { console.error("[quests] mclovin", e); } load(g); }
    var p = g.player, u = mkUI();
    if (misT > 0) { misT -= dt; if (misT <= 0) u.mis.classList.remove("on"); }
    // McLovin gem + facing
    if (R.mcl && R.mclGem) {
      var m = R.mcl; R.mclGem.visible = m.mesh.visible !== false && (!done(g, "oculta") || !!(load(g).pendingItem || []).length);
      R.mclGem.position.set(m.x, m.y + (m.sit ? 1.75 : 2.25), m.z); R.mclGem.rotation.y += dt * 2; R.mclGem.position.y += Math.sin(g.time * 2.4) * 0.05;
      if (R.dlg && g.dialog) { var want = Math.atan2(-(p.x - m.x), -(p.z - m.z)); m.yaw += Math.atan2(Math.sin(want - m.yaw), Math.cos(want - m.yaw)) * Math.min(1, dt * 4); }
    }
    if (!g.dialog && u.port.style.display === "block") u.port.style.display = "none";
    // almoxarifado lock for NPC doors too
    var ad = g.world.doors.find(function (d) { return d.roomName === "Almoxarifado"; });
    if (ad) ad.locked = !hasKey(g);
    var st = load(g);
    // trail to the almoxarifado while the quest is active (surface only)
    if (st.accepted && !done(g, "oculta") && !R.chase && p.y > -0.6) {
      R.trailT -= dt;
      var inAlmox = p.x > 18.5 && p.x < 26.8 && p.z > 0.4 && p.z < 9.5;
      if (R.trailT <= 0) { R.trailT = 1.2; if (!inAlmox) { try { g.showTrail(0, V(ALMOX_IN[0], 0, ALMOX_IN[2])); } catch (e) {} } else if (g.trailTarget && Math.abs(g.trailTarget.x - ALMOX_IN[0]) < 0.01) g.hideTrail(); }
    }
    // quest: reaching the hidden school completes Loyola Oculta
    if (st.accepted && !done(g, "oculta") && (g.hiddenK || 0) > 0.6) { if (g.trailTarget && Math.abs(g.trailTarget.x - ALMOX_IN[0]) < 0.01) g.hideTrail(); completeQuest(g, "oculta"); }
    // darkness: no lamps underground, only the phone flashlight (and the IT balloon)
    var N = under(g);
    if (N > 0.02) {
      var src = g.lightPool && g.lightPool.sources;
      if (src) for (var i = 0; i < src.length; i++) { var s = src[i]; if (s.position.y < -0.5 && !s.userData.keep) s.intensity = 0; }
      if (g.hemi) g.hemi.intensity = Math.min(g.hemi.intensity, 1.25 - 1.23 * N);
      if (N > 0.4) { buildClues(g); }
    }
    if (inSewer(g) || (N > 0.5 && p.y < -5)) buildMonsters(g);
    // clue glints breathe
    if (clueBuilt && N > 0.2) for (var j = 0; j < CLUES.length; j++) { var cl = CLUES[j]; if (cl.obj) cl.obj.userData.spark.material.opacity = cl.seen ? 0.15 : 0.45 + 0.35 * Math.sin(g.time * 3 + j); }
    // monsters visible only underground
    var showM = p.y < -4;
    R.zombies.forEach(function (z) { if (!showM) z.visible = false; else if (!done(g, "zumbis") || R.chase) z.visible = z.visible || (!R.chase && !done(g, "zumbis")); });
    if (R.it) R.it.visible = showM && !done(g, "it") && (R.chase || R.cut || true);
    if (R.balloon) {
      R.balloon.visible = showM && !done(g, "it") && !(R.chase && R.chase.kind === "it");
      R.balloon.position.y = (R.balloon.userData.y0 || -7) + Math.sin(g.time * 1.3) * 0.12; R.balloon.rotation.z = Math.sin(g.time * 0.9) * 0.08;
      if (R.balloonLight) { R.balloonLight.intensity = R.balloon.visible ? 2.2 + Math.sin(g.time * 7) * 0.15 : 0; R.balloonLight.position.copy(R.balloon.position); }
    }
    // cutscenes, death, chases
    if (R.cut) { updateCut(g, dt); return; }
    if (R.death) { R.death.t += dt; if (R.death.t > 1.25 && !R.death.faded) { R.death.faded = true; u.black.style.opacity = 1; } if (R.death.t > 2.4) finishDeath(g); return; }
    if (R.chase) updateChase(g, dt);
    else if (R.it && R.it.visible && !done(g, "it") && showM) {
      // idle IT hides in the dark; approaching the balloon wakes it
      animIT(R.it, dt, 0, "run");
      if (Math.hypot(p.x - BALLOON[0], p.z - BALLOON[1]) < 6.5 && Math.abs(p.y - (R.balloon ? R.balloon.position.y - 1.7 : p.y)) < 2) startIT(g);
    }
    if (!R.chase && showM) R.zombies.forEach(function (z) { if (z.visible) animZombie(z, dt * 0.25, 0.05, 0.4); });
    // anti-limbo safety net (sewer holes, falling through floors)
    R.safeT -= dt;
    var gy = g.world.ground(p.x, p.z, p.y + 0.3);
    if (gy > -50 && Math.abs(p.y - gy) < 0.05 && R.safeT <= 0) { R.safeT = 0.3; R.safe = { x: p.x, y: p.y, z: p.z }; }
    if (R.safe && (p.y < -40 || (gy < -50 && p.y < R.safe.y - 3) || !isFinite(p.y))) {
      teleport(g, R.safe.x, R.safe.y, R.safe.z); g.flash("Você escorregou num buraco... e voltou para um lugar seguro.", 3);
    }
  };
  // save hooks for the RS-style "quest started" banner etc. are kept local; nothing else to export
  window.__JL_QUESTS = { R: R, Q: Q, CLUES: CLUES, complete: completeQuest, startIT: function () { startIT(window.__jlGame); }, startZombies: function () { var d = window.__jlGame.world.doors.find(function (x) { return x.roomName === "Sala interna"; }); startZombies(window.__jlGame, d); } };
})();
