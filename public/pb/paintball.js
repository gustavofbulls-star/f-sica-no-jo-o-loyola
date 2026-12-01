//#region \0rolldown/runtime.js
var e = Object.defineProperty, t = (e, t, n) => () => {
	if (n) throw n[0];
	try {
		return e && (t = e(e = 0)), t;
	} catch (e) {
		throw n = [e], e;
	}
}, n = (t, n) => {
	let r = {};
	for (var i in t) e(r, i, {
		get: t[i],
		enumerable: !0
	});
	return n || e(r, Symbol.toStringTag, { value: "Module" }), r;
}, r = "\n#pb-root{position:fixed;inset:0;z-index:2147483000;font-family:\"PT Sans Narrow\",\"Outfit\",Arial,sans-serif;color:#e9edf2;user-select:none;-webkit-user-select:none;\n --pb-bg:#0b0e12;--pb-panel:rgba(16,20,26,.92);--pb-line:rgba(255,255,255,.1);--pb-acc:#f5a623;--pb-acc2:#ffd166;--pb-a:#2f86ff;--pb-b:#ff7a1a;--pb-green:#3dff7a;--pb-red:#ff3b3b}\n#pb-root *{box-sizing:border-box}\n#pb-root button{font-family:inherit;cursor:pointer}\n#pb-root .pb-hidden{display:none!important}\n/* ---------- lobby ---------- */\n.pb-lobby{position:absolute;inset:0;overflow:auto;background:radial-gradient(1200px 700px at 50% 35%,rgba(61,255,122,.18),transparent 60%),linear-gradient(180deg,#0d1218 0%,#07090c 100%)}\n.pb-swirl{position:absolute;left:50%;top:38%;width:900px;height:900px;margin:-450px 0 0 -450px;border-radius:50%;opacity:.28;pointer-events:none;\n background:conic-gradient(from 0deg,transparent,rgba(61,255,122,.6),transparent 30%,rgba(54,210,255,.5),transparent 60%,rgba(61,255,122,.6),transparent);filter:blur(30px);animation:pbspin 14s linear infinite}\n@keyframes pbspin{to{transform:rotate(360deg)}}\n.pb-wrap{position:relative;max-width:1240px;margin:0 auto;padding:22px 26px 30px}\n.pb-top{display:flex;align-items:center;gap:18px;border-bottom:2px solid var(--pb-acc);padding-bottom:12px}\n.pb-logo{font-family:\"Outfit\",Arial,sans-serif;font-weight:800;font-size:38px;letter-spacing:.04em;line-height:1;text-transform:uppercase;\n background:linear-gradient(180deg,#fff 0%,#ffd166 55%,#f5a623 100%);-webkit-background-clip:text;background-clip:text;color:transparent;text-shadow:0 2px 0 rgba(0,0,0,.3)}\n.pb-logo small{display:block;font-size:13px;letter-spacing:.3em;color:var(--pb-green);-webkit-text-fill-color:var(--pb-green);margin-top:4px}\n.pb-xp{margin-left:auto;display:flex;gap:10px;align-items:center}\n.pb-chip{background:#151a21;border:1px solid var(--pb-line);padding:8px 14px;clip-path:polygon(10px 0,100% 0,calc(100% - 10px) 100%,0 100%);font-size:16px;letter-spacing:.05em}\n.pb-chip b{color:var(--pb-acc2);font-size:20px}\n.pb-grid{display:grid;grid-template-columns:1.25fr 1fr 0.9fr;gap:16px;margin-top:16px}\n@media (max-width:1000px){.pb-grid{grid-template-columns:1fr}}\n.pb-panel{background:var(--pb-panel);border:1px solid var(--pb-line);position:relative;clip-path:polygon(0 0,calc(100% - 16px) 0,100% 16px,100% 100%,16px 100%,0 calc(100% - 16px))}\n.pb-panel h3{margin:0;padding:10px 14px;font-size:15px;letter-spacing:.18em;text-transform:uppercase;color:var(--pb-acc);border-bottom:1px solid var(--pb-line);background:linear-gradient(90deg,rgba(245,166,35,.14),transparent)}\n.pb-pad{padding:12px 14px}\n.pb-teams{display:grid;grid-template-columns:1fr 1fr;gap:10px}\n.pb-team{border:2px solid transparent;background:#10151b;padding:10px;cursor:pointer;transition:.15s;text-align:left;color:inherit}\n.pb-team:hover{transform:translateY(-2px)}\n.pb-team.sel.a{border-color:var(--pb-a);box-shadow:0 0 22px rgba(47,134,255,.35) inset}\n.pb-team.sel.b{border-color:var(--pb-b);box-shadow:0 0 22px rgba(255,122,26,.35) inset}\n.pb-team .tn{font-family:\"Outfit\";font-weight:800;font-size:24px;letter-spacing:.04em}\n.pb-team.a .tn{color:#7fb6ff}.pb-team.b .tn{color:#ffb070}\n.pb-team .ts{font-size:13px;opacity:.75;margin-bottom:6px}\n.pb-slot{display:flex;align-items:center;gap:8px;font-size:15px;padding:3px 6px;margin:2px 0;background:rgba(255,255,255,.04)}\n.pb-slot i{width:8px;height:8px;border-radius:50%;background:#7a8594}\n.pb-team.a .pb-slot i{background:var(--pb-a)}.pb-team.b .pb-slot i{background:var(--pb-b)}\n.pb-slot.me{background:rgba(245,166,35,.18);color:var(--pb-acc2);font-weight:700}\n.pb-info p{margin:0 0 8px;font-size:15px;line-height:1.35;color:#c9d1db}\n.pb-kv{display:grid;grid-template-columns:auto 1fr;gap:4px 12px;font-size:15px;margin:6px 0 10px}\n.pb-kv span{color:#8e99a8;text-transform:uppercase;letter-spacing:.08em;font-size:13px}\n.pb-keys{display:grid;grid-template-columns:auto 1fr;gap:4px 10px;font-size:14px;color:#c9d1db}\n.pb-keys kbd{font-family:inherit;background:#1d242d;border:1px solid #34404e;border-bottom-width:3px;padding:1px 7px;border-radius:3px;color:#fff;font-size:13px;white-space:nowrap}\n.pb-seg{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}\n.pb-seg button{background:#141a21;border:1px solid #2a333e;color:#cfd6df;padding:10px 4px;font-size:16px;letter-spacing:.06em;text-transform:uppercase}\n.pb-seg button.sel{background:linear-gradient(180deg,#f5a623,#c97d0a);color:#140d00;border-color:#ffd166;font-weight:700}\n.pb-arsenal{display:grid;gap:6px}\n.pb-wrow{display:flex;align-items:center;gap:10px;background:#11161c;border:1px solid #232b35;padding:6px 8px}\n.pb-wrow svg{width:96px;height:34px;flex:none}\n.pb-wrow .wn{font-size:16px;font-weight:700;letter-spacing:.04em}\n.pb-wrow .ws{font-size:12px;color:#8e99a8;text-transform:uppercase;letter-spacing:.1em}\n.pb-wrow.locked{opacity:.38}\n.pb-wrow.eq{border-color:var(--pb-acc)}\n.pb-btn{display:block;width:100%;border:0;padding:13px 10px;font-size:19px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;clip-path:polygon(12px 0,100% 0,calc(100% - 12px) 100%,0 100%);transition:.12s}\n.pb-btn:hover{filter:brightness(1.12);transform:translateY(-1px)}\n.pb-btn.go{background:linear-gradient(180deg,#5dff94,#1fb954);color:#04170a;font-size:24px;padding:16px}\n.pb-btn.shop{background:linear-gradient(180deg,#ffd166,#f5a623);color:#1b1000}\n.pb-btn.dark{background:#1b222b;color:#dfe5ec;border:1px solid #2f3a47}\n.pb-stack{display:grid;gap:10px}\n.pb-note{font-size:13px;color:#8e99a8;line-height:1.3}\n.pb-warn{color:#ffcf6b}\n.pb-modal{position:absolute;inset:0;background:rgba(3,5,8,.82);display:flex;align-items:center;justify-content:center;padding:20px;z-index:5}\n.pb-modal .pb-panel{width:min(1040px,100%);max-height:92vh;overflow:auto}\n.pb-shop{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}\n@media (max-width:860px){.pb-shop{grid-template-columns:1fr}}\n.pb-card{background:#10151b;border:1px solid #26303b;padding:12px;display:flex;flex-direction:column;gap:8px}\n.pb-card svg{width:100%;height:86px;background:radial-gradient(circle at 50% 60%,rgba(245,166,35,.16),transparent 65%)}\n.pb-card .cn{font-family:\"Outfit\";font-weight:800;font-size:20px}\n.pb-card .cd{font-size:14px;color:#aeb8c4;min-height:38px}\n.pb-bar{display:grid;grid-template-columns:86px 1fr;align-items:center;gap:8px;font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:#8e99a8}\n.pb-bar div{height:7px;background:#1d242d}.pb-bar div b{display:block;height:100%;background:linear-gradient(90deg,#f5a623,#ffd166)}\n.pb-price{font-size:22px;font-weight:700;color:var(--pb-acc2)}\n.pb-price.free{color:var(--pb-green)}\n.pb-msg{min-height:22px;margin-top:10px;font-size:16px;text-align:center}\n.pb-close{position:absolute;right:14px;top:8px;background:none;border:0;color:#fff;font-size:26px;z-index:2}\n/* ---------- loading ---------- */\n.pb-loading{position:absolute;inset:0;background:#05070a;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px}\n.pb-loading .ring{width:150px;height:150px;border-radius:50%;background:conic-gradient(#3dff7a,#36d2ff,#3dff7a);animation:pbspin 1.2s linear infinite;-webkit-mask:radial-gradient(circle,transparent 58%,#000 60%);mask:radial-gradient(circle,transparent 58%,#000 60%)}\n.pb-loading .lt{font-family:\"Outfit\";font-weight:800;font-size:28px;letter-spacing:.1em;text-transform:uppercase}\n.pb-loading .lb{width:340px;height:6px;background:#1a2028}.pb-loading .lb b{display:block;height:100%;width:0;background:linear-gradient(90deg,#3dff7a,#36d2ff);transition:width .2s}\n/* ---------- game ---------- */\n.pb-game{position:absolute;inset:0;background:#000;cursor:none}\n.pb-game canvas{display:block;width:100%;height:100%}\n.pb-hud{position:absolute;inset:0;pointer-events:none;text-shadow:0 1px 2px rgba(0,0,0,.9)}\n.pb-cross{position:absolute;left:50%;top:50%;width:0;height:0}\n.pb-cross i{position:absolute;background:#5dff7a;box-shadow:0 0 0 1px rgba(0,0,0,.6)}\n.pb-cross .u,.pb-cross .d{width:2px;height:9px;left:-1px}.pb-cross .l,.pb-cross .r{height:2px;width:9px;top:-1px}\n.pb-cross .dot{width:2px;height:2px;left:-1px;top:-1px}\n.pb-hit{position:absolute;left:50%;top:50%;width:30px;height:30px;margin:-15px 0 0 -15px;opacity:0}\n.pb-hit:before,.pb-hit:after{content:\"\";position:absolute;left:14px;top:-2px;width:2px;height:34px;background:#fff;transform:rotate(45deg);box-shadow:0 0 2px #000}\n.pb-hit:after{transform:rotate(-45deg)}\n.pb-hit.head:before,.pb-hit.head:after{background:#ff4040}\n.pb-hit.show{animation:pbhit .28s ease-out}\n@keyframes pbhit{0%{opacity:1;transform:scale(1.25)}100%{opacity:0;transform:scale(.9)}}\n.pb-vit{position:absolute;left:22px;bottom:20px;display:flex;gap:10px}\n.pb-vbox{background:linear-gradient(180deg,rgba(14,18,24,.85),rgba(8,10,14,.85));border-left:4px solid var(--pb-green);padding:6px 14px 8px 12px;min-width:150px;clip-path:polygon(0 0,100% 0,calc(100% - 12px) 100%,0 100%)}\n.pb-vbox.ac{border-left-color:#5fb4ff}\n.pb-vbox .lab{font-size:13px;letter-spacing:.2em;color:#9aa6b4}\n.pb-vbox .num{font-family:\"Outfit\";font-weight:800;font-size:44px;line-height:1;display:flex;align-items:center;gap:8px}\n.pb-vbox .num svg{width:26px;height:26px}\n.pb-vbox .bar{height:5px;background:rgba(255,255,255,.12);margin-top:4px}.pb-vbox .bar b{display:block;height:100%;background:var(--pb-green);transition:width .15s}\n.pb-vbox.ac .bar b{background:#5fb4ff}\n.pb-vbox.low{border-left-color:var(--pb-red)}.pb-vbox.low .num{color:#ff6464}.pb-vbox.low .bar b{background:var(--pb-red)}\n.pb-dmg{position:absolute;left:22px;bottom:118px;font-size:14px;color:#ffb3a1;letter-spacing:.05em;display:grid;gap:2px}\n.pb-dmg div{background:rgba(0,0,0,.45);padding:2px 8px;animation:pbfade 3s forwards}\n@keyframes pbfade{0%,70%{opacity:1}100%{opacity:0}}\n.pb-wep{position:absolute;right:22px;bottom:20px;text-align:right}\n.pb-slots{display:flex;gap:6px;justify-content:flex-end;margin-bottom:6px}\n.pb-slots div{background:rgba(10,13,18,.75);border:1px solid rgba(255,255,255,.12);padding:3px 9px;font-size:13px;letter-spacing:.08em;color:#9aa6b4}\n.pb-slots div.on{border-color:var(--pb-acc);color:#fff;background:rgba(245,166,35,.22)}\n.pb-wbox{background:linear-gradient(180deg,rgba(14,18,24,.85),rgba(8,10,14,.85));border-right:4px solid var(--pb-acc);padding:6px 14px 8px;display:flex;align-items:center;gap:16px;clip-path:polygon(12px 0,100% 0,100% 100%,0 100%)}\n.pb-wbox svg{width:150px;height:52px}\n.pb-wbox .wn{font-size:15px;letter-spacing:.14em;color:#c9d1db;text-transform:uppercase}\n.pb-ammo{font-family:\"Outfit\";font-weight:800;font-size:46px;line-height:1}\n.pb-ammo small{font-size:24px;color:#9aa6b4;font-weight:600}\n.pb-ammo.low{color:#ff6464}\n.pb-reload{font-size:14px;color:var(--pb-acc2);letter-spacing:.2em;height:16px}\n.pb-score{position:absolute;left:50%;top:10px;transform:translateX(-50%);display:flex;align-items:stretch;gap:0;font-family:\"Outfit\";font-weight:800}\n.pb-score .s{min-width:92px;padding:4px 14px;font-size:30px;text-align:center;display:flex;flex-direction:column;justify-content:center}\n.pb-score .s small{font-size:12px;letter-spacing:.2em;font-family:\"PT Sans Narrow\";font-weight:700}\n.pb-score .a{background:linear-gradient(180deg,rgba(47,134,255,.85),rgba(20,60,130,.85));clip-path:polygon(0 0,100% 0,100% 100%,14px 100%)}\n.pb-score .b{background:linear-gradient(180deg,rgba(255,122,26,.85),rgba(140,55,5,.85));clip-path:polygon(0 0,100% 0,calc(100% - 14px) 100%,0 100%)}\n.pb-score .t{background:rgba(8,10,14,.9);padding:4px 16px;font-size:26px;display:flex;flex-direction:column;align-items:center;justify-content:center}\n.pb-score .t small{font-size:11px;letter-spacing:.2em;color:#9aa6b4;font-family:\"PT Sans Narrow\"}\n.pb-feed{position:absolute;right:16px;top:12px;display:grid;gap:4px;justify-items:end}\n.pb-feed div{background:rgba(8,10,14,.72);padding:4px 10px;font-size:16px;display:flex;align-items:center;gap:8px;animation:pbfeed 6s forwards}\n.pb-feed div.me{border:1px solid var(--pb-acc);background:rgba(60,40,5,.75)}\n.pb-feed .ka{color:#7fb6ff}.pb-feed .kb{color:#ffb070}\n.pb-feed svg{width:46px;height:16px}\n@keyframes pbfeed{0%{opacity:0;transform:translateX(20px)}6%{opacity:1;transform:none}85%{opacity:1}100%{opacity:0}}\n.pb-hs{color:#ff4b4b;font-weight:700;font-size:13px;letter-spacing:.08em}\n.pb-killmsg{position:absolute;left:50%;top:62%;transform:translateX(-50%);text-align:center;font-family:\"Outfit\";font-weight:800;letter-spacing:.08em}\n.pb-killmsg .big{font-size:34px;color:#fff;animation:pbpop .9s ease-out forwards}\n.pb-killmsg .big.hs{color:#ff4b4b}\n.pb-killmsg .sm{font-size:16px;color:var(--pb-acc2)}\n@keyframes pbpop{0%{opacity:0;transform:scale(1.8)}15%{opacity:1;transform:scale(1)}80%{opacity:1}100%{opacity:0}}\n.pb-prompt{position:absolute;left:50%;top:58%;transform:translateX(-50%);background:rgba(8,10,14,.75);border:1px solid rgba(255,255,255,.18);padding:6px 14px;font-size:18px;letter-spacing:.06em}\n.pb-prompt kbd{font-family:inherit;background:var(--pb-acc);color:#000;padding:0 7px;margin-right:6px;font-weight:700}\n.pb-dirs{position:absolute;left:50%;top:50%;width:0;height:0}\n.pb-dirs div{position:absolute;left:-60px;top:-60px;width:120px;height:120px;border-radius:50%;border:5px solid transparent;border-top-color:rgba(255,40,40,.85);filter:drop-shadow(0 0 4px rgba(255,0,0,.7));animation:pbdir 1.1s forwards}\n@keyframes pbdir{0%{opacity:1}100%{opacity:0}}\n.pb-splats{position:absolute;inset:0;overflow:hidden}\n.pb-splats canvas{position:absolute;opacity:.92;animation:pbsplat 2.6s ease-in forwards;filter:drop-shadow(0 2px 6px rgba(0,0,0,.35))}\n@keyframes pbsplat{0%{opacity:.95;transform:scale(.7)}8%{transform:scale(1.04)}60%{opacity:.85}100%{opacity:0;transform:translateY(40px) scale(1.02)}}\n.pb-vign{position:absolute;inset:0;background:radial-gradient(circle,transparent 55%,rgba(180,0,0,.55));opacity:0;transition:opacity .3s}\n.pb-protect{position:absolute;left:50%;top:22%;transform:translateX(-50%);font-size:16px;letter-spacing:.2em;color:#9fe8ff}\n.pb-scope{position:absolute;inset:0;background:radial-gradient(circle at 50% 50%,transparent 0,transparent 33vmin,#000 33.4vmin)}\n.pb-scope:before{content:\"\";position:absolute;left:0;right:0;top:50%;height:1px;background:#000}\n.pb-scope:after{content:\"\";position:absolute;top:0;bottom:0;left:50%;width:1px;background:#000}\n.pb-scope i{position:absolute;left:50%;top:50%;width:6px;height:6px;margin:-3px;border-radius:50%;background:#ff3030}\n.pb-dead{position:absolute;inset:0;background:radial-gradient(circle,rgba(40,0,0,.25),rgba(20,0,0,.7));display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;font-family:\"Outfit\"}\n.pb-dead .k{font-size:22px;letter-spacing:.1em;color:#ffb3a1}\n.pb-dead .c{font-size:76px;font-weight:800;line-height:1}\n.pb-dead .h{font-size:15px;letter-spacing:.2em;color:#c9d1db;font-family:\"PT Sans Narrow\"}\n.pb-board{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(880px,94vw);background:rgba(8,10,14,.92);border:1px solid rgba(255,255,255,.12);pointer-events:none}\n.pb-board .bh{display:flex;justify-content:space-between;padding:10px 16px;font-family:\"Outfit\";font-weight:800;font-size:20px;border-bottom:2px solid var(--pb-acc)}\n.pb-board .cols{display:grid;grid-template-columns:1fr 1fr}\n.pb-board table{width:100%;border-collapse:collapse;font-size:16px}\n.pb-board th{font-size:12px;letter-spacing:.14em;color:#9aa6b4;text-align:right;padding:6px 10px}\n.pb-board th:first-child,.pb-board td:first-child{text-align:left}\n.pb-board td{padding:5px 10px;text-align:right;border-top:1px solid rgba(255,255,255,.06)}\n.pb-board .ta th{color:#7fb6ff}.pb-board .tb th{color:#ffb070}\n.pb-board tr.me td{background:rgba(245,166,35,.16);color:var(--pb-acc2)}\n.pb-board tr.dead td{opacity:.45}\n.pb-menu{position:absolute;inset:0;background:rgba(3,5,8,.72);display:flex;align-items:center;justify-content:center;pointer-events:auto;cursor:default}\n.pb-menu .pb-panel{width:min(460px,92vw)}\n.pb-menu label{display:grid;grid-template-columns:120px 1fr 48px;align-items:center;gap:10px;font-size:15px;margin:8px 0}\n.pb-menu input[type=range]{width:100%;accent-color:#f5a623}\n.pb-click{position:absolute;left:50%;top:40%;transform:translateX(-50%);background:rgba(8,10,14,.85);padding:12px 20px;font-size:20px;letter-spacing:.1em;border:1px solid var(--pb-acc)}\n.pb-end{position:absolute;inset:0;background:rgba(3,5,8,.86);display:flex;align-items:center;justify-content:center;pointer-events:auto;cursor:default}\n.pb-end .pb-panel{width:min(760px,94vw)}\n.pb-end .res{font-family:\"Outfit\";font-weight:800;font-size:54px;text-align:center;letter-spacing:.06em}\n.pb-end .res.win{color:var(--pb-green)}.pb-end .res.lose{color:#ff6464}\n.pb-statgrid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:12px 0}\n.pb-statgrid div{background:#11161c;padding:10px;text-align:center}\n.pb-statgrid b{display:block;font-family:\"Outfit\";font-size:30px}\n.pb-statgrid span{font-size:12px;letter-spacing:.14em;color:#8e99a8;text-transform:uppercase}\n.pb-row3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px}\n.pb-fps{position:absolute;left:8px;top:6px;font-size:12px;color:#9aa6b4}\n";
//#endregion
//#region paintball/src/game/weapons.ts
function i(e) {
	return {
		dano: Math.min(1, e.damage / 115),
		cadencia: e.interval > 0 ? Math.min(1, .095 / e.interval) : 0,
		precisao: Math.max(0, 1 - (e.scopedSpread ?? e.spread) / 3),
		alcance: Math.min(1, e.range / 90),
		mobilidade: Math.min(1, (e.moveSpeed - 4) / 2.4)
	};
}
var a, o, s, c = t((() => {
	a = {
		knife: {
			id: "knife",
			name: "Faca de Treino",
			short: "FACA",
			slot: 3,
			price: 0,
			auto: !1,
			damage: 45,
			headMul: 1,
			legMul: 1,
			armorAbsorb: .3,
			interval: .45,
			mag: 0,
			reserve: 0,
			reload: 0,
			speed: 0,
			spread: 0,
			moveSpread: 0,
			bloomPerShot: 0,
			bloomMax: 0,
			recoil: 0,
			moveSpeed: 6.4,
			zoom: 1,
			range: 1.9,
			desc: "Ataque corpo a corpo. Com a faca empunhada você corre mais rápido. Botão direito: golpe forte."
		},
		pistol: {
			id: "pistol",
			name: "Pistola Marcadora P-12",
			short: "PISTOLA",
			slot: 2,
			price: 0,
			auto: !1,
			damage: 26,
			headMul: 4,
			legMul: .75,
			armorAbsorb: .3,
			interval: .17,
			mag: 12,
			reserve: 60,
			reload: 1.5,
			speed: 80,
			spread: .7,
			moveSpread: 1.8,
			bloomPerShot: .55,
			bloomMax: 3,
			recoil: 1.3,
			moveSpeed: 5.8,
			zoom: 1,
			range: 30,
			desc: "Leve e precisa. Semiautomática, ótima como arma secundária."
		},
		rifle: {
			id: "rifle",
			name: "Fuzil Marcador TK-30",
			short: "FUZIL",
			slot: 1,
			price: 3e3,
			auto: !0,
			damage: 32,
			headMul: 4,
			legMul: .75,
			armorAbsorb: .3,
			interval: .095,
			mag: 30,
			reserve: 120,
			reload: 2.3,
			speed: 95,
			spread: .9,
			moveSpread: 3.2,
			bloomPerShot: .32,
			bloomMax: 4.2,
			recoil: .9,
			moveSpeed: 5.3,
			zoom: .8,
			range: 48,
			desc: "Automático, com carregador de 30 bolinhas. Domina a média distância."
		},
		sniper: {
			id: "sniper",
			name: "Sniper Marcadora LR-5",
			short: "SNIPER",
			slot: 1,
			price: 3e3,
			auto: !1,
			damage: 115,
			headMul: 2.5,
			legMul: .8,
			armorAbsorb: .1,
			interval: 1.3,
			mag: 5,
			reserve: 25,
			reload: 3,
			speed: 150,
			spread: 7,
			moveSpread: 6,
			bloomPerShot: 0,
			bloomMax: 0,
			recoil: 4,
			moveSpeed: 4.8,
			zoom: .25,
			scopedSpread: .04,
			range: 90,
			desc: "Elimina com um tiro no corpo. Botão direito ativa a luneta."
		}
	}, o = {
		damage: 90,
		interval: 1
	}, s = [
		"pistol",
		"rifle",
		"sniper"
	];
}));
//#endregion
//#region paintball/src/game/rules.ts
function l(e, t, n, r) {
	let i = t, a = n === "head" ? Math.min(r, .2) : n === "legs" ? 0 : r, o = e.armor > 0 ? i * a : 0, s = i - o, c = e.armor - o;
	return c < 0 && (s += -c, o += c, c = 0), {
		hp: Math.max(0, e.hp - s),
		armor: c,
		dealt: Math.min(e.hp, s)
	};
}
function u(e, t, n = !1) {
	let r = a[e];
	return e === "knife" ? n ? 90 : r.damage : r.damage * (t === "head" ? r.headMul : t === "legs" ? r.legMul : 1);
}
function d(e, t, n) {
	return t === "knife" ? {
		ok: !1,
		reason: "invalid"
	} : e.includes(t) ? {
		ok: !1,
		reason: "owned"
	} : t === "pistol" ? {
		ok: !1,
		reason: "invalid"
	} : n < a[t].price ? {
		ok: !1,
		reason: "xp"
	} : { ok: !0 };
}
function f(e, t, n) {
	return n < .5 && e === 0 ? 0 : Math.min(300, e * 5 + (t ? 60 : 0) + 20);
}
function p(e) {
	let t = [];
	e.matches >= 1 && t.push("pb-play");
	let n = e.wk || {};
	return (n.pistol || 0) >= 20 && t.push("pb-pistol20"), (n.rifle || 0) >= 20 && t.push("pb-rifle20"), (n.sniper || 0) >= 20 && t.push("pb-sniper20"), t;
}
var m, h = t((() => {
	c(), m = {
		facil: {
			id: "facil",
			label: "Fácil",
			reaction: .85,
			aimError: 4.2,
			turnSpeed: 2.6,
			viewRange: 32,
			fov: 100,
			headChance: .03,
			lead: 0,
			strafe: .15,
			burst: 3,
			dmgTakenMul: .75
		},
		medio: {
			id: "medio",
			label: "Médio",
			reaction: .5,
			aimError: 2.2,
			turnSpeed: 4.2,
			viewRange: 48,
			fov: 120,
			headChance: .12,
			lead: .55,
			strafe: .5,
			burst: 5,
			dmgTakenMul: 1
		},
		dificil: {
			id: "dificil",
			label: "Difícil",
			reaction: .26,
			aimError: 1,
			turnSpeed: 7,
			viewRange: 70,
			fov: 140,
			headChance: .28,
			lead: .95,
			strafe: .9,
			burst: 8,
			dmgTakenMul: 1
		}
	};
}));
//#endregion
//#region paintball/src/ui/icons.ts
function g(e, t = "currentColor") {
	return `<svg viewBox="0 0 144 50" fill="${t}" xmlns="http://www.w3.org/2000/svg">${_[e]}</svg>`;
}
var _, v, y, b = t((() => {
	_ = {
		pistol: "<path d=\"M18 14h62l4 4v6H52l-3 4H40l-6 18H20l6-18-8-2z\"/><rect x=\"84\" y=\"17\" width=\"16\" height=\"4\"/><circle cx=\"66\" cy=\"12\" r=\"0\"/>",
		rifle: "<path d=\"M8 22h22l6-6h70v8h22v4h-22v4H76l-4 6h-8l3-6H54l-6 16H36l5-16h-8l-6 6H8z\"/><ellipse cx=\"62\" cy=\"10\" rx=\"13\" ry=\"8\"/><rect x=\"58\" y=\"14\" width=\"6\" height=\"4\"/><rect x=\"18\" y=\"34\" width=\"20\" height=\"6\" rx=\"3\"/>",
		sniper: "<path d=\"M4 24h26l6-6h64v7h40v3h-40v4H72l-3 6h-8l3-6H50l-6 14H32l5-14h-6l-6 5H4z\"/><rect x=\"44\" y=\"8\" width=\"40\" height=\"7\" rx=\"3\"/><rect x=\"50\" y=\"15\" width=\"4\" height=\"3\"/><rect x=\"74\" y=\"15\" width=\"4\" height=\"3\"/>",
		knife: "<path d=\"M8 22h30v-4h6v4h12c30 0 50 4 70 10-24 2-46 2-70 0H44v4h-6v-4H8z\"/>"
	}, v = "<svg viewBox=\"0 0 24 24\" fill=\"#3dff7a\"><path d=\"M9 2h6v7h7v6h-7v7H9v-7H2V9h7z\"/></svg>", y = "<svg viewBox=\"0 0 24 24\" fill=\"#5fb4ff\"><path d=\"M12 1l9 4v6c0 6-4 10-9 12C7 21 3 17 3 11V5z\"/></svg>";
})), x, S, C, w, T, E, D, O = t((() => {
	x = [{
		team: 0,
		name: "3°C",
		area: [
			1.3,
			1,
			17.2,
			9.2
		],
		floorY: 0,
		ammo: [
			.75,
			7.7,
			Math.PI / 2
		],
		portal: [
			.42,
			4.5,
			Math.PI / 2
		],
		face: Math.PI / 2
	}, {
		team: 1,
		name: "Cantina",
		area: [
			66.2,
			11,
			88.6,
			27.6
		],
		floorY: 1,
		ammo: [
			89.05,
			16.6,
			-Math.PI / 2
		],
		portal: [
			89.4,
			12.7,
			-Math.PI / 2
		],
		face: Math.PI / 2
	}], S = (e, t, n = "#e8452c") => ({
		kind: "can",
		x: e,
		z: t,
		hx: .6,
		hz: .6,
		h: 1.5,
		color: n
	}), C = (e, t, n = !1, r = "#2c8be8") => ({
		kind: "brick",
		x: e,
		z: t,
		hx: n ? .45 : .85,
		hz: n ? .85 : .45,
		h: 1.15,
		color: r
	}), w = (e, t, n = "#f2c230") => ({
		kind: "dorito",
		x: e,
		z: t,
		hx: .75,
		hz: .75,
		h: 1.35,
		color: n
	}), T = (e, t, n = !1, r = "#3fbf5a") => ({
		kind: "wall",
		x: e,
		z: t,
		hx: n ? .25 : 1.5,
		hz: n ? 1.5 : .25,
		h: 1.7,
		color: r
	}), E = [
		S(9.5, 13.4),
		C(16.5, 11.8),
		w(23.5, 14.6),
		C(30.5, 12.2, !1, "#e8452c"),
		S(38.5, 14.2, "#2c8be8"),
		T(45.5, 12.6),
		w(51.5, 14.4),
		C(13.3, 22, !0),
		w(13.3, 30.5),
		S(13.3, 37.8, "#f2c230"),
		S(39.2, 21),
		T(39.2, 30, !0, "#e8452c"),
		C(39.2, 37.6, !0, "#3fbf5a"),
		w(46.5, 21.2),
		S(52, 25.5, "#3fbf5a"),
		C(47.5, 25.8, !1, "#f2c230"),
		S(-3.6, 6),
		C(-3.6, 25, !0),
		w(-3.6, 36),
		C(20, 45.6),
		S(48, 45.6, "#2c8be8"),
		T(75, 45.4, !1, "#e8452c"),
		S(93.2, 8),
		C(93.2, 31, !0, "#3fbf5a"),
		w(30, -4.6),
		S(60, -4.6, "#f2c230")
	], D = [{
		name: "3°C",
		color: "#2f86ff",
		paint: "#36d2ff",
		css: "team-a",
		spawnLine: "Sala do 3°C"
	}, {
		name: "Cantina",
		color: "#ff7a1a",
		paint: "#ffb21f",
		css: "team-b",
		spawnLine: "Cantina"
	}];
}));
//#endregion
//#region \0@oxc-project+runtime@0.142.0/helpers/esm/typeof.js
function k(e) {
	"@babel/helpers - typeof";
	return k = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, k(e);
}
var A = t((() => {}));
//#endregion
//#region \0@oxc-project+runtime@0.142.0/helpers/esm/toPrimitive.js
function ee(e, t) {
	if (k(e) != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (k(r) != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var te = t((() => {
	A();
}));
//#endregion
//#region \0@oxc-project+runtime@0.142.0/helpers/esm/toPropertyKey.js
function j(e) {
	var t = ee(e, "string");
	return k(t) == "symbol" ? t : t + "";
}
var M = t((() => {
	A(), te();
}));
//#endregion
//#region \0@oxc-project+runtime@0.142.0/helpers/esm/defineProperty.js
function N(e, t, n) {
	return (t = j(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
var ne = t((() => {
	M();
}));
c(), h(), b(), O(), ne();
var re = [[
	"Enzo",
	"Valentina",
	"Davi",
	"Helena",
	"Arthur",
	"Laura"
], [
	"Coxinha",
	"Pastel",
	"Pão de Queijo",
	"Brigadeiro",
	"Esfiha",
	"Guaraná"
]], ie = (e) => Math.floor(e).toLocaleString("pt-BR");
function ae(e) {
	let t = [], n = ["rifle", "sniper"].filter((t) => e.owned.includes(t));
	return n.length === 2 && e.primary === "sniper" && n.reverse(), t.push(...n), t.push("pistol"), t.push("knife"), t;
}
var oe = class {
	constructor(e, t) {
		N(this, "api", void 0), N(this, "el", void 0), N(this, "shopOpen", !1), N(this, "msg", ""), N(this, "msgOk", !0), N(this, "onClick", (e) => {
			let t = e.target.closest("[data-a]");
			if (!t) return;
			let n = t.dataset.a, r = t.dataset.v ?? "";
			if (!n) return;
			let i = this.api.save;
			if (this.api.click(), n === "team") i.team = Number(r);
			else if (n === "map") i.map = r;
			else if (n === "diff") i.difficulty = r;
			else if (n === "quality") i.quality = r;
			else if (n === "fs") i.fullscreen = !i.fullscreen;
			else if (n === "primary") i.owned.includes(r) && (i.primary = r);
			else if (n === "shop") this.shopOpen = !0, this.msg = "";
			else if (n === "close") this.shopOpen = !1;
			else if (n === "buy") {
				let e = this.api.buy(r);
				this.msg = e.msg, this.msgOk = e.ok;
			} else if (n === "enter") {
				this.api.persist(), this.api.enter();
				return;
			} else if (n === "leave") {
				this.api.persist(), this.api.leave();
				return;
			}
			this.api.persist(), this.render();
		}), this.api = t, this.el = document.createElement("div"), this.el.className = "pb-lobby", e.appendChild(this.el), this.el.addEventListener("click", this.onClick), this.render();
	}
	render() {
		let e = this.api.save, t = this.api.xp(), n = (t) => t === "knife" || e.owned.includes(t), r = ae(e), i = (t) => {
			let n = D[t], r = re[t].map((e) => `<div class="pb-slot"><i></i>${e} <span style="margin-left:auto;opacity:.5">BOT</span></div>`);
			return e.team === t && r.unshift(`<div class="pb-slot me"><i></i>${this.api.name || "Você"} <span style="margin-left:auto">VOCÊ</span></div>`), `<button class="pb-team ${t ? "b" : "a"} ${e.team === t ? "sel" : ""}" data-a="team" data-v="${t}">
        <div class="tn">${t ? "TIME DA CANTINA" : "TIME DO 3°C"}</div><div class="ts">Renasce: ${n.spawnLine} · tinta ${t ? "laranja" : "azul"}</div>${r.join("")}</button>`;
		}, o = (t) => {
			let i = a[t], o = n(t), s = r.includes(t), c = (t === "rifle" || t === "sniper") && o && e.owned.includes("rifle") && e.owned.includes("sniper");
			return `<div class="pb-wrow ${o ? "" : "locked"} ${s && c && e.primary === t ? "eq" : ""}" ${c ? `data-a="primary" data-v="${t}" style="cursor:pointer"` : ""}>
        ${g(t, o ? "#e9edf2" : "#59626e")}<div><div class="wn">${i.name}</div><div class="ws">Slot ${i.slot} · ${o ? c ? e.primary === t ? "Principal (tecla 1)" : "Clique p/ principal" : "Equipada" : "Bloqueada — Shop"}</div></div></div>`;
		}, s = [
			"facil",
			"medio",
			"dificil"
		].map((t) => `<button class="${e.difficulty === t ? "sel" : ""}" data-a="diff" data-v="${t}">${m[t].label}</button>`).join(""), c = [
			"baixa",
			"media",
			"alta"
		].map((t) => `<button class="${e.quality === t ? "sel" : ""}" data-a="quality" data-v="${t}">${t === "media" ? "Média" : t.charAt(0).toUpperCase() + t.slice(1)}</button>`).join(""), l = e.stats;
		this.el.innerHTML = `<div class="pb-swirl"></div><div class="pb-wrap">
      <div class="pb-top"><div class="pb-logo">Paintball do Loyola<small>PORTAL DO LABORATÓRIO DE FÍSICA</small></div>
        <div class="pb-xp"><div class="pb-chip">XP <b>${ie(t)}</b></div><div class="pb-chip">Abates <b>${l.kills}</b></div><div class="pb-chip">Vitórias <b>${l.wins}</b></div></div></div>
      <div class="pb-grid">
        <div class="pb-panel"><h3>Escolha seu time</h3><div class="pb-pad"><div class="pb-teams">${i(0)}${i(1)}</div>
          <div class="pb-note" style="margin-top:10px">Cada time tem 6 bots. Os bots enxergam, escutam passos e tiros, avisam os colegas e cercam sua posição.</div></div></div>
        <div class="pb-panel pb-info"><h3>Informações da partida</h3><div class="pb-pad">
          <p>Um portal instável no laboratório de física leva a uma <b>réplica do Colégio Loyola</b> — sem portas e sem janelas — transformada em arena de paintball.</p>
          <div class="pb-kv"><span>Modo</span><b>Mata-mata em equipe</b><span>Meta</span><b>40 eliminações ou ${600 / 60} min</b><span>Renascer</span><b>5 s na base</b><span>Bases</span><b>Caixa de munição + portal de saída</b></div>
          <div class="pb-keys"><kbd>WASD</kbd><span>Mover · <kbd>Espaço</kbd> pular</span><kbd>Shift</kbd><span>Andar devagar (sem barulho)</span><span><kbd>Ctrl</kbd> <kbd>C</kbd></span><span>Agachar (mais precisão)</span><kbd>Mouse</kbd><span>Atirar · botão direito: mira/luneta</span><kbd>1 2 3</kbd><span>Principal · Pistola · Faca (Q troca rápida)</span><kbd>R</kbd><span>Recarregar · <kbd>E</kbd> munição/portal</span><kbd>Tab</kbd><span>Placar · <kbd>Esc</kbd> pausa</span></div>
        </div></div>
        <div class="pb-panel"><h3>Arsenal & Preparação</h3><div class="pb-pad pb-stack">
          <div class="pb-arsenal">${[
			"rifle",
			"sniper",
			"pistol",
			"knife"
		].map(o).join("")}</div>
          <button class="pb-btn shop" data-a="shop">Shop de armas</button>
          <div><div class="pb-note" style="margin-bottom:4px">MAPA</div><div class="pb-seg"><button class="${(e.map || "v1") === "v1" ? "sel" : ""}" data-a="map" data-v="v1">Loyola V1</button><button class="${e.map === "v2" ? "sel" : ""}" data-a="map" data-v="v2">Loyola V2</button></div><div class="pb-note">${e.map === "v2" ? "V2: o próprio colégio, sem carteiras, cadeiras, mesas, portas e janelas." : "V1: escola com barricadas infláveis de paintball."}</div></div>
          <div><div class="pb-note" style="margin-bottom:4px">DIFICULDADE DOS BOTS</div><div class="pb-seg">${s}</div></div>
          <div><div class="pb-note" style="margin-bottom:4px">GRÁFICOS</div><div class="pb-seg">${c}</div></div>
          <button class="pb-btn dark" data-a="fs">${e.fullscreen ? "☑" : "☐"} Tela cheia ao entrar (protege o Ctrl)</button>
          <button class="pb-btn go" data-a="enter">Entrar no portal</button>
          <button class="pb-btn dark" data-a="leave">Voltar ao laboratório</button>
        </div></div>
      </div>
    </div>${this.shopOpen ? this.shopHtml(t) : ""}`;
	}
	shopHtml(e) {
		let t = this.api.save;
		return `<div class="pb-modal"><div class="pb-panel"><button class="pb-close" data-a="close">✕</button><h3>Shop · Armas de paintball</h3><div class="pb-pad">
      <div class="pb-note" style="margin-bottom:10px">Seu XP: <b style="color:#ffd166;font-size:18px">${ie(e)}</b>. Cada arma só pode ser adquirida uma vez e fica disponível apenas dentro do Paintball do Loyola.</div>
      <div class="pb-shop">${s.filter((e) => e !== "pistol").map((n) => {
			let r = a[n], o = i(r), s = t.owned.includes(n), c = d(t.owned, n, e), l = (e, t) => `<div class="pb-bar">${e}<div><b style="width:${Math.round(t * 100)}%"></b></div></div>`, u = s ? "<button class=\"pb-btn dark\" disabled>Adquirida ✓</button>" : `<button class="pb-btn ${c.ok ? "go" : "dark"}" data-a="buy" data-v="${n}" style="font-size:18px;padding:12px">${r.price ? `Comprar · ${ie(r.price)} XP` : "Pegar grátis"}</button>`;
			return `<div class="pb-card">${g(n, s ? "#ffd166" : "#e9edf2")}<div class="cn">${r.name}</div>
        <div class="pb-price ${r.price ? "" : "free"}">${r.price ? ie(r.price) + " XP" : "GRÁTIS"}</div><div class="cd">${r.desc}</div>
        ${l("Dano", o.dano)}${l("Cadência", o.cadencia)}${l("Precisão", o.precisao)}${l("Alcance", o.alcance)}${l("Mobilidade", o.mobilidade)}
        <div class="pb-note">Dano ${r.damage} · Cabeça ×${r.headMul} · Pente ${r.mag}/${r.reserve}</div>${u}</div>`;
		}).join("")}</div>
      <div class="pb-msg" style="color:${this.msgOk ? "#5dff94" : "#ff8080"}">${this.msg}</div></div></div></div>`;
	}
	dispose() {
		this.el.removeEventListener("click", this.onClick), this.el.remove();
	}
}, se = {
	owned: ["pistol"],
	primary: "rifle",
	team: 0,
	difficulty: "facil",
	sens: 1,
	quality: "media",
	volume: .8,
	fullscreen: !0,
	spent: 0,
	missions: [],
	stats: {
		kills: 0,
		deaths: 0,
		wins: 0,
		matches: 0,
		headshots: 0,
		xp: 0,
		wk: {}
	}
}, ce = (e) => `jl_paintball:${(e || "aluno").trim().toLowerCase()}`;
function le(e) {
	try {
		let t = JSON.parse(localStorage.getItem(ce(e)) || "null");
		if (t && typeof t == "object") return {
			...se,
			...t,
			difficulty: "facil",
			owned: Array.from(/* @__PURE__ */ new Set(["pistol", ...Array.isArray(t.owned) ? t.owned.filter((e) => [
				"pistol",
				"rifle",
				"sniper"
			].includes(e)) : []])),
			stats: {
				...se.stats,
				...t.stats || {}
			}
		};
	} catch {}
	return structuredClone(se);
}
function P(e, t) {
	try {
		localStorage.setItem(ce(e), JSON.stringify(t));
	} catch {}
}
//#endregion
//#region paintball/src/game/audio.ts
var ue, de = t((() => {
	ne(), ue = class {
		constructor() {
			N(this, "ctx", null), N(this, "master", null), N(this, "noise", null), N(this, "volume", .8), N(this, "listener", {
				x: 0,
				y: 0,
				z: 0,
				yaw: 0
			});
		}
		init() {
			if (!this.ctx) try {
				let e = window.AudioContext || window.webkitAudioContext;
				this.ctx = new e(), this.master = this.ctx.createGain(), this.master.gain.value = this.volume, this.master.connect(this.ctx.destination);
				let t = this.ctx.sampleRate * .6;
				this.noise = this.ctx.createBuffer(1, t, this.ctx.sampleRate);
				let n = this.noise.getChannelData(0);
				for (let e = 0; e < t; e++) n[e] = Math.random() * 2 - 1;
			} catch {
				this.ctx = null;
			}
		}
		resume() {
			this.ctx?.resume();
		}
		setVolume(e) {
			this.volume = e, this.master && (this.master.gain.value = e);
		}
		out(e, t, n, r = 1) {
			let i = this.ctx;
			if (!i || !this.master) return null;
			let a = i.createGain(), o = r, s = 0;
			if (e !== void 0 && n !== void 0) {
				let i = this.listener, a = e - i.x, c = n - i.z, l = (t ?? i.y) - i.y, u = Math.hypot(a, l, c);
				if (o = r / (1 + u * u * .012), o < .01) return null;
				let d = Math.cos(i.yaw), f = -Math.sin(i.yaw);
				s = u > .5 ? Math.max(-1, Math.min(1, (a * d + c * f) / u)) * .85 : 0;
			}
			if (a.gain.value = o, s && i.createStereoPanner) {
				let e = i.createStereoPanner();
				e.pan.value = s, a.connect(e), e.connect(this.master);
			} else a.connect(this.master);
			return a;
		}
		burst(e, t, n, r, i, a = "bandpass", o = 0) {
			let s = this.ctx, c = s.currentTime + o, l = s.createBufferSource();
			l.buffer = this.noise;
			let u = s.createBiquadFilter();
			u.type = a, u.frequency.value = n, u.Q.value = r;
			let d = s.createGain();
			d.gain.setValueAtTime(i, c), d.gain.exponentialRampToValueAtTime(8e-4, c + t), l.connect(u), u.connect(d), d.connect(e), l.start(c), l.stop(c + t + .02);
		}
		tone(e, t, n, r, i, a = "sine", o = 0) {
			let s = this.ctx, c = s.currentTime + o, l = s.createOscillator();
			l.type = a, l.frequency.setValueAtTime(t, c), l.frequency.exponentialRampToValueAtTime(Math.max(20, n), c + r);
			let u = s.createGain();
			u.gain.setValueAtTime(i, c), u.gain.exponentialRampToValueAtTime(8e-4, c + r), l.connect(u), u.connect(e), l.start(c), l.stop(c + r + .02);
		}
		shot(e, t, n, r) {
			let i = this.out(t, n, r, t === void 0 ? .9 : 1.1);
			i && (e === "sniper" ? (this.burst(i, .22, 900, .8, .9), this.tone(i, 140, 50, .25, .6, "triangle"), this.burst(i, .08, 3500, 1.5, .4)) : e === "rifle" ? (this.burst(i, .09, 1300, 1, .7), this.tone(i, 190, 70, .1, .5, "triangle")) : (this.burst(i, .08, 1700, 1.2, .6), this.tone(i, 230, 90, .08, .38, "triangle")));
		}
		splat(e, t, n) {
			let r = this.out(e, t, n, .45);
			r && this.burst(r, .07, 700 + Math.random() * 500, .9, .7, "lowpass");
		}
		hitPlayer() {
			let e = this.out(void 0, void 0, void 0, .8);
			e && (this.burst(e, .12, 500, .7, .9, "lowpass"), this.tone(e, 300, 160, .12, .25, "square"));
		}
		hitMarker(e) {
			let t = this.out(void 0, void 0, void 0, .35);
			t && this.tone(t, e ? 1900 : 1300, e ? 1700 : 1200, .06, .4, "square");
		}
		kill(e) {
			let t = this.out(void 0, void 0, void 0, .45);
			t && (this.tone(t, 880, 880, .09, .4, "triangle"), this.tone(t, e ? 1760 : 1320, e ? 1760 : 1320, .16, .4, "triangle", .08));
		}
		step(e, t, n, r = 1) {
			let i = this.out(e, t, n, .18 * r);
			i && this.burst(i, .05, 260 + Math.random() * 120, .8, .8, "lowpass");
		}
		jump() {
			let e = this.out(void 0, void 0, void 0, .2);
			e && this.burst(e, .06, 400, .7, .6, "lowpass");
		}
		reload() {
			let e = this.out(void 0, void 0, void 0, .35);
			e && (this.burst(e, .04, 2500, 2, .6, "bandpass"), this.burst(e, .05, 1800, 2, .6, "bandpass", .35), this.tone(e, 600, 900, .05, .2, "square", .6));
		}
		empty() {
			let e = this.out(void 0, void 0, void 0, .35);
			e && this.tone(e, 1200, 1100, .03, .3, "square");
		}
		knife(e, t, n) {
			let r = this.out(e, t, n, .5);
			r && this.burst(r, .15, 3e3, .6, .5, "highpass");
		}
		ammo() {
			let e = this.out(void 0, void 0, void 0, .4);
			e && (this.tone(e, 500, 1e3, .12, .3, "triangle"), this.tone(e, 1e3, 1500, .12, .25, "triangle", .1));
		}
		respawn() {
			let e = this.out(void 0, void 0, void 0, .4);
			e && (this.tone(e, 200, 900, .5, .25, "sine"), this.burst(e, .5, 1200, .5, .2, "bandpass"));
		}
		portal() {
			let e = this.out(void 0, void 0, void 0, .5);
			e && (this.tone(e, 120, 600, .9, .3, "sine"), this.tone(e, 60, 300, 1, .2, "triangle"));
		}
		click() {
			let e = this.out(void 0, void 0, void 0, .3);
			e && this.tone(e, 900, 700, .04, .25, "square");
		}
		bad() {
			let e = this.out(void 0, void 0, void 0, .3);
			e && this.tone(e, 220, 140, .18, .3, "square");
		}
		good() {
			let e = this.out(void 0, void 0, void 0, .35);
			e && (this.tone(e, 660, 660, .08, .3, "triangle"), this.tone(e, 990, 990, .14, .3, "triangle", .08));
		}
		dispose() {
			this.ctx?.close(), this.ctx = null;
		}
	};
}));
//#endregion
//#region node_modules/three/build/three.core.js
function fe(e) {
	for (let t = e.length - 1; t >= 0; --t) if (e[t] >= 65535) return !0;
	return !1;
}
function pe(e) {
	return document.createElementNS("http://www.w3.org/1999/xhtml", e);
}
function me() {
	let e = pe("canvas");
	return e.style.display = "block", e;
}
function he(...e) {
	let t = "THREE." + e.shift();
	jr ? jr("log", t, ...e) : console.log(t, ...e);
}
function F(...e) {
	let t = "THREE." + e.shift();
	jr ? jr("warn", t, ...e) : console.warn(t, ...e);
}
function I(...e) {
	let t = "THREE." + e.shift();
	jr ? jr("error", t, ...e) : console.error(t, ...e);
}
function ge(...e) {
	let t = e.join(" ");
	t in Ar || (Ar[t] = !0, F(...e));
}
function _e(e, t, n) {
	return new Promise(function(r, i) {
		function a() {
			switch (e.clientWaitSync(t, e.SYNC_FLUSH_COMMANDS_BIT, 0)) {
				case e.WAIT_FAILED:
					i();
					break;
				case e.TIMEOUT_EXPIRED:
					setTimeout(a, n);
					break;
				default: r();
			}
		}
		setTimeout(a, n);
	});
}
function ve() {
	let e = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, n = Math.random() * 4294967295 | 0, r = Math.random() * 4294967295 | 0;
	return (Nr[e & 255] + Nr[e >> 8 & 255] + Nr[e >> 16 & 255] + Nr[e >> 24 & 255] + "-" + Nr[t & 255] + Nr[t >> 8 & 255] + "-" + Nr[t >> 16 & 15 | 64] + Nr[t >> 24 & 255] + "-" + Nr[n & 63 | 128] + Nr[n >> 8 & 255] + "-" + Nr[n >> 16 & 255] + Nr[n >> 24 & 255] + Nr[r & 255] + Nr[r >> 8 & 255] + Nr[r >> 16 & 255] + Nr[r >> 24 & 255]).toLowerCase();
}
function L(e, t, n) {
	return Math.max(t, Math.min(n, e));
}
function ye(e, t) {
	return (e % t + t) % t;
}
function be(e, t, n, r, i) {
	return r + (e - t) * (i - r) / (n - t);
}
function xe(e, t, n) {
	return e === t ? 0 : (n - e) / (t - e);
}
function R(e, t, n) {
	return (1 - n) * e + n * t;
}
function Se(e, t, n, r) {
	return R(e, t, 1 - Math.exp(-n * r));
}
function z(e, t = 1) {
	return t - Math.abs(ye(e, t * 2) - t);
}
function B(e, t, n) {
	return e <= t ? 0 : e >= n ? 1 : (e = (e - t) / (n - t), e * e * (3 - 2 * e));
}
function Ce(e, t, n) {
	return e <= t ? 0 : e >= n ? 1 : (e = (e - t) / (n - t), e * e * e * (e * (e * 6 - 15) + 10));
}
function we(e, t) {
	return e + Math.floor(Math.random() * (t - e + 1));
}
function Te(e, t) {
	return e + Math.random() * (t - e);
}
function Ee(e) {
	return e * (.5 - Math.random());
}
function De(e) {
	e !== void 0 && (Pr = e);
	let t = Pr += 1831565813;
	return t = Math.imul(t ^ t >>> 15, t | 1), t ^= t + Math.imul(t ^ t >>> 7, t | 61), ((t ^ t >>> 14) >>> 0) / 4294967296;
}
function Oe(e) {
	return e * Fr;
}
function ke(e) {
	return e * Ir;
}
function Ae(e) {
	return !(e & e - 1) && e !== 0;
}
function je(e) {
	return 2 ** Math.ceil(Math.log(e) / Math.LN2);
}
function Me(e) {
	return 2 ** Math.floor(Math.log(e) / Math.LN2);
}
function Ne(e, t, n, r, i) {
	let a = Math.cos, o = Math.sin, s = a(n / 2), c = o(n / 2), l = a((t + r) / 2), u = o((t + r) / 2), d = a((t - r) / 2), f = o((t - r) / 2), p = a((r - t) / 2), m = o((r - t) / 2);
	switch (i) {
		case "XYX":
			e.set(s * u, c * d, c * f, s * l);
			break;
		case "YZY":
			e.set(c * f, s * u, c * d, s * l);
			break;
		case "ZXZ":
			e.set(c * d, c * f, s * u, s * l);
			break;
		case "XZX":
			e.set(s * u, c * m, c * p, s * l);
			break;
		case "YXY":
			e.set(c * p, s * u, c * m, s * l);
			break;
		case "ZYZ":
			e.set(c * m, c * p, s * u, s * l);
			break;
		default: F("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: " + i);
	}
}
function Pe(e, t) {
	switch (t.constructor) {
		case Float32Array: return e;
		case Uint32Array: return e / 4294967295;
		case Uint16Array: return e / 65535;
		case Uint8Array: return e / 255;
		case Int32Array: return Math.max(e / 2147483647, -1);
		case Int16Array: return Math.max(e / 32767, -1);
		case Int8Array: return Math.max(e / 127, -1);
		default: throw Error("Invalid component type.");
	}
}
function V(e, t) {
	switch (t.constructor) {
		case Float32Array: return e;
		case Uint32Array: return Math.round(e * 4294967295);
		case Uint16Array: return Math.round(e * 65535);
		case Uint8Array: return Math.round(e * 255);
		case Int32Array: return Math.round(e * 2147483647);
		case Int16Array: return Math.round(e * 32767);
		case Int8Array: return Math.round(e * 127);
		default: throw Error("Invalid component type.");
	}
}
function Fe() {
	let e = {
		enabled: !0,
		workingColorSpace: wr,
		spaces: {},
		convert: function(e, t, n) {
			return this.enabled === !1 || t === n || !t || !n ? e : (this.spaces[t].transfer === "srgb" && (e.r = Ie(e.r), e.g = Ie(e.g), e.b = Ie(e.b)), this.spaces[t].primaries !== this.spaces[n].primaries && (e.applyMatrix3(this.spaces[t].toXYZ), e.applyMatrix3(this.spaces[n].fromXYZ)), this.spaces[n].transfer === "srgb" && (e.r = Le(e.r), e.g = Le(e.g), e.b = Le(e.b)), e);
		},
		workingToColorSpace: function(e, t) {
			return this.convert(e, this.workingColorSpace, t);
		},
		colorSpaceToWorking: function(e, t) {
			return this.convert(e, t, this.workingColorSpace);
		},
		getPrimaries: function(e) {
			return this.spaces[e].primaries;
		},
		getTransfer: function(e) {
			return e === "" ? Tr : this.spaces[e].transfer;
		},
		getToneMappingMode: function(e) {
			return this.spaces[e].outputColorSpaceConfig.toneMappingMode || "standard";
		},
		getLuminanceCoefficients: function(e, t = this.workingColorSpace) {
			return e.fromArray(this.spaces[t].luminanceCoefficients);
		},
		define: function(e) {
			Object.assign(this.spaces, e);
		},
		_getMatrix: function(e, t, n) {
			return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ);
		},
		_getDrawingBufferColorSpace: function(e) {
			return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace;
		},
		_getUnpackColorSpace: function(e = this.workingColorSpace) {
			return this.spaces[e].workingColorSpaceConfig.unpackColorSpace;
		},
		fromWorkingColorSpace: function(t, n) {
			return ge("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."), e.workingToColorSpace(t, n);
		},
		toWorkingColorSpace: function(t, n) {
			return ge("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."), e.colorSpaceToWorking(t, n);
		}
	}, t = [
		.64,
		.33,
		.3,
		.6,
		.15,
		.06
	], n = [
		.2126,
		.7152,
		.0722
	], r = [.3127, .329];
	return e.define({
		[wr]: {
			primaries: t,
			whitePoint: r,
			transfer: Tr,
			toXYZ: Hr,
			fromXYZ: Ur,
			luminanceCoefficients: n,
			workingColorSpaceConfig: { unpackColorSpace: Cr },
			outputColorSpaceConfig: { drawingBufferColorSpace: Cr }
		},
		[Cr]: {
			primaries: t,
			whitePoint: r,
			transfer: Er,
			toXYZ: Hr,
			fromXYZ: Ur,
			luminanceCoefficients: n,
			outputColorSpaceConfig: { drawingBufferColorSpace: Cr }
		}
	}), e;
}
function Ie(e) {
	return e < .04045 ? e * .0773993808 : (e * .9478672986 + .0521327014) ** 2.4;
}
function Le(e) {
	return e < .0031308 ? e * 12.92 : 1.055 * e ** .41666 - .055;
}
function Re(e) {
	return typeof HTMLImageElement < "u" && e instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && e instanceof ImageBitmap ? Gr.getDataURL(e) : e.data ? {
		data: Array.from(e.data),
		width: e.width,
		height: e.height,
		type: e.data.constructor.name
	} : (F("Texture: Unable to serialize Texture."), {});
}
function ze(e, t, n, r, i) {
	for (let a = 0, o = e.length - 3; a <= o; a += 3) {
		hi.fromArray(e, a);
		let o = i.x * Math.abs(hi.x) + i.y * Math.abs(hi.y) + i.z * Math.abs(hi.z), s = t.dot(hi), c = n.dot(hi), l = r.dot(hi);
		if (Math.max(-Math.max(s, c, l), Math.min(s, c, l)) > o) return !1;
	}
	return !0;
}
function Be(e, t, n) {
	return n < 0 && (n += 1), n > 1 && --n, n < 1 / 6 ? e + (t - e) * 6 * n : n < 1 / 2 ? t : n < 2 / 3 ? e + (t - e) * 6 * (2 / 3 - n) : e;
}
function Ve(e, t, n, r, i, a, o, s) {
	let c;
	if (c = t.side === 1 ? r.intersectTriangle(o, a, i, !0, s) : r.intersectTriangle(i, a, o, t.side === 0, s), c === null) return null;
	Ka.copy(s), Ka.applyMatrix4(e.matrixWorld);
	let l = n.ray.origin.distanceTo(Ka);
	return l < n.near || l > n.far ? null : {
		distance: l,
		point: Ka.clone(),
		object: e
	};
}
function He(e, t, n, r, i, a, o, s, c, l) {
	e.getVertexPosition(s, Ba), e.getVertexPosition(c, Va), e.getVertexPosition(l, Ha);
	let u = Ve(e, t, n, r, Ba, Va, Ha, Ga);
	if (u) {
		let e = new U();
		ma.getBarycoord(Ga, Ba, Va, Ha, e), i && (u.uv = ma.getInterpolatedAttribute(i, s, c, l, e, new H())), a && (u.uv1 = ma.getInterpolatedAttribute(a, s, c, l, e, new H())), o && (u.normal = ma.getInterpolatedAttribute(o, s, c, l, e, new U()), u.normal.dot(r.direction) > 0 && u.normal.multiplyScalar(-1));
		let t = {
			a: s,
			b: c,
			c: l,
			normal: new U(),
			materialIndex: 0
		};
		ma.getNormal(Ba, Va, Ha, t.normal), u.face = t, u.barycoord = e;
	}
	return u;
}
function Ue(e) {
	let t = {};
	for (let n in e) {
		t[n] = {};
		for (let r in e[n]) {
			let i = e[n][r];
			i && (i.isColor || i.isMatrix3 || i.isMatrix4 || i.isVector2 || i.isVector3 || i.isVector4 || i.isTexture || i.isQuaternion) ? i.isRenderTargetTexture ? (F("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), t[n][r] = null) : t[n][r] = i.clone() : Array.isArray(i) ? t[n][r] = i.slice() : t[n][r] = i;
		}
	}
	return t;
}
function We(e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = Ue(e[n]);
		for (let e in r) t[e] = r[e];
	}
	return t;
}
function Ge(e) {
	let t = [];
	for (let n = 0; n < e.length; n++) t.push(e[n].clone());
	return t;
}
function Ke(e) {
	let t = e.getRenderTarget();
	return t === null ? e.outputColorSpace : t.isXRRenderTarget === !0 ? t.texture.colorSpace : G.workingColorSpace;
}
function qe(e, t, n, r, i, a) {
	So.subVectors(e, n).addScalar(.5).multiply(r), i === void 0 ? Co.copy(So) : (Co.x = a * So.x - i * So.y, Co.y = i * So.x + a * So.y), e.copy(t), e.x += Co.x, e.y += Co.y, e.applyMatrix4(wo);
}
function Je(e, t, n, r, i, a, o) {
	let s = e.geometry.attributes.position;
	if (ds.fromBufferAttribute(s, i), fs.fromBufferAttribute(s, a), n.distanceSqToSegment(ds, fs, gs, _s) > r) return;
	gs.applyMatrix4(e.matrixWorld);
	let c = t.ray.origin.distanceTo(gs);
	if (!(c < t.near || c > t.far)) return {
		distance: c,
		point: _s.clone().applyMatrix4(e.matrixWorld),
		index: o,
		face: null,
		faceIndex: null,
		barycoord: null,
		object: e
	};
}
function Ye(e, t, n, r, i, a, o) {
	let s = Ts.distanceSqToPoint(e);
	if (s < n) {
		let n = new U();
		Ts.closestPointToPoint(e, n), n.applyMatrix4(r);
		let c = i.ray.origin.distanceTo(n);
		if (c < i.near || c > i.far) return;
		a.push({
			distance: c,
			distanceToRay: Math.sqrt(s),
			point: n,
			index: t,
			face: null,
			faceIndex: null,
			barycoord: null,
			object: o
		});
	}
}
function Xe() {
	let e = 0, t = 0, n = 0, r = 0;
	function i(i, a, o, s) {
		e = i, t = o, n = -3 * i + 3 * a - 2 * o - s, r = 2 * i - 2 * a + o + s;
	}
	return {
		initCatmullRom: function(e, t, n, r, a) {
			i(t, n, a * (n - e), a * (r - t));
		},
		initNonuniformCatmullRom: function(e, t, n, r, a, o, s) {
			let c = (t - e) / a - (n - e) / (a + o) + (n - t) / o, l = (n - t) / o - (r - t) / (o + s) + (r - n) / s;
			c *= o, l *= o, i(t, n, c, l);
		},
		calc: function(i) {
			let a = i * i, o = a * i;
			return e + t * i + n * a + r * o;
		}
	};
}
function Ze(e, t, n, r, i) {
	let a = (r - t) * .5, o = (i - n) * .5, s = e * e, c = e * s;
	return (2 * n - 2 * r + a + o) * c + (-3 * n + 3 * r - 2 * a - o) * s + a * e + n;
}
function Qe(e, t) {
	let n = 1 - e;
	return n * n * t;
}
function $e(e, t) {
	return 2 * (1 - e) * e * t;
}
function et(e, t) {
	return e * e * t;
}
function tt(e, t, n, r) {
	return Qe(e, t) + $e(e, n) + et(e, r);
}
function nt(e, t) {
	let n = 1 - e;
	return n * n * n * t;
}
function rt(e, t) {
	let n = 1 - e;
	return 3 * n * n * e * t;
}
function it(e, t) {
	return 3 * (1 - e) * e * e * t;
}
function at(e, t) {
	return e * e * e * t;
}
function ot(e, t, n, r, i) {
	return nt(e, t) + rt(e, n) + it(e, r) + at(e, i);
}
function st(e, t, n = 2) {
	let r = t && t.length, i = r ? t[0] * n : e.length, a = ct(e, 0, i, n, !0), o = [];
	if (!a || a.next === a.prev) return o;
	let s, c, l;
	if (r && (a = ht(e, t, a, n)), e.length > 80 * n) {
		s = e[0], c = e[1];
		let t = s, r = c;
		for (let a = n; a < i; a += n) {
			let n = e[a], i = e[a + 1];
			n < s && (s = n), i < c && (c = i), n > t && (t = n), i > r && (r = i);
		}
		l = Math.max(t - s, r - c), l = l === 0 ? 0 : 32767 / l;
	}
	return ut(a, o, n, s, c, l, 0), o;
}
function ct(e, t, n, r, i) {
	let a;
	if (i === zt(e, t, n, r) > 0) for (let i = t; i < n; i += r) a = It(i / r | 0, e[i], e[i + 1], a);
	else for (let i = n - r; i >= t; i -= r) a = It(i / r | 0, e[i], e[i + 1], a);
	return a && Ot(a, a.next) && (Lt(a), a = a.next), a;
}
function lt(e, t) {
	if (!e) return e;
	t || (t = e);
	let n = e, r;
	do
		if (r = !1, !n.steiner && (Ot(n, n.next) || Dt(n.prev, n, n.next) === 0)) {
			if (Lt(n), n = t = n.prev, n === n.next) break;
			r = !0;
		} else n = n.next;
	while (r || n !== t);
	return t;
}
function ut(e, t, n, r, i, a, o) {
	if (!e) return;
	!o && a && bt(e, r, i, a);
	let s = e;
	for (; e.prev !== e.next;) {
		let c = e.prev, l = e.next;
		if (a ? ft(e, r, i, a) : dt(e)) {
			t.push(c.i, e.i, l.i), Lt(e), e = l.next, s = l.next;
			continue;
		}
		if (e = l, e === s) {
			o ? o === 1 ? (e = pt(lt(e), t), ut(e, t, n, r, i, a, 2)) : o === 2 && mt(e, t, n, r, i, a) : ut(lt(e), t, n, r, i, a, 1);
			break;
		}
	}
}
function dt(e) {
	let t = e.prev, n = e, r = e.next;
	if (Dt(t, n, r) >= 0) return !1;
	let i = t.x, a = n.x, o = r.x, s = t.y, c = n.y, l = r.y, u = Math.min(i, a, o), d = Math.min(s, c, l), f = Math.max(i, a, o), p = Math.max(s, c, l), m = r.next;
	for (; m !== t;) {
		if (m.x >= u && m.x <= f && m.y >= d && m.y <= p && Tt(i, s, a, c, o, l, m.x, m.y) && Dt(m.prev, m, m.next) >= 0) return !1;
		m = m.next;
	}
	return !0;
}
function ft(e, t, n, r) {
	let i = e.prev, a = e, o = e.next;
	if (Dt(i, a, o) >= 0) return !1;
	let s = i.x, c = a.x, l = o.x, u = i.y, d = a.y, f = o.y, p = Math.min(s, c, l), m = Math.min(u, d, f), h = Math.max(s, c, l), g = Math.max(u, d, f), _ = St(p, m, t, n, r), v = St(h, g, t, n, r), y = e.prevZ, b = e.nextZ;
	for (; y && y.z >= _ && b && b.z <= v;) {
		if (y.x >= p && y.x <= h && y.y >= m && y.y <= g && y !== i && y !== o && Tt(s, u, c, d, l, f, y.x, y.y) && Dt(y.prev, y, y.next) >= 0 || (y = y.prevZ, b.x >= p && b.x <= h && b.y >= m && b.y <= g && b !== i && b !== o && Tt(s, u, c, d, l, f, b.x, b.y) && Dt(b.prev, b, b.next) >= 0)) return !1;
		b = b.nextZ;
	}
	for (; y && y.z >= _;) {
		if (y.x >= p && y.x <= h && y.y >= m && y.y <= g && y !== i && y !== o && Tt(s, u, c, d, l, f, y.x, y.y) && Dt(y.prev, y, y.next) >= 0) return !1;
		y = y.prevZ;
	}
	for (; b && b.z <= v;) {
		if (b.x >= p && b.x <= h && b.y >= m && b.y <= g && b !== i && b !== o && Tt(s, u, c, d, l, f, b.x, b.y) && Dt(b.prev, b, b.next) >= 0) return !1;
		b = b.nextZ;
	}
	return !0;
}
function pt(e, t) {
	let n = e;
	do {
		let r = n.prev, i = n.next.next;
		!Ot(r, i) && kt(r, n, n.next, i) && Nt(r, i) && Nt(i, r) && (t.push(r.i, n.i, i.i), Lt(n), Lt(n.next), n = e = i), n = n.next;
	} while (n !== e);
	return lt(n);
}
function mt(e, t, n, r, i, a) {
	let o = e;
	do {
		let e = o.next.next;
		for (; e !== o.prev;) {
			if (o.i !== e.i && Et(o, e)) {
				let s = Ft(o, e);
				o = lt(o, o.next), s = lt(s, s.next), ut(o, t, n, r, i, a, 0), ut(s, t, n, r, i, a, 0);
				return;
			}
			e = e.next;
		}
		o = o.next;
	} while (o !== e);
}
function ht(e, t, n, r) {
	let i = [];
	for (let n = 0, a = t.length; n < a; n++) {
		let o = ct(e, t[n] * r, n < a - 1 ? t[n + 1] * r : e.length, r, !1);
		o === o.next && (o.steiner = !0), i.push(Ct(o));
	}
	i.sort(gt);
	for (let e = 0; e < i.length; e++) n = _t(i[e], n);
	return n;
}
function gt(e, t) {
	let n = e.x - t.x;
	return n === 0 && (n = e.y - t.y, n === 0 && (n = (e.next.y - e.y) / (e.next.x - e.x) - (t.next.y - t.y) / (t.next.x - t.x))), n;
}
function _t(e, t) {
	let n = vt(e, t);
	if (!n) return t;
	let r = Ft(n, e);
	return lt(r, r.next), lt(n, n.next);
}
function vt(e, t) {
	let n = t, r = e.x, i = e.y, a = -Infinity, o;
	if (Ot(e, n)) return n;
	do {
		if (Ot(e, n.next)) return n.next;
		if (i <= n.y && i >= n.next.y && n.next.y !== n.y) {
			let e = n.x + (i - n.y) * (n.next.x - n.x) / (n.next.y - n.y);
			if (e <= r && e > a && (a = e, o = n.x < n.next.x ? n : n.next, e === r)) return o;
		}
		n = n.next;
	} while (n !== t);
	if (!o) return null;
	let s = o, c = o.x, l = o.y, u = Infinity;
	n = o;
	do {
		if (r >= n.x && n.x >= c && r !== n.x && wt(i < l ? r : a, i, c, l, i < l ? a : r, i, n.x, n.y)) {
			let t = Math.abs(i - n.y) / (r - n.x);
			Nt(n, e) && (t < u || t === u && (n.x > o.x || n.x === o.x && yt(o, n))) && (o = n, u = t);
		}
		n = n.next;
	} while (n !== s);
	return o;
}
function yt(e, t) {
	return Dt(e.prev, e, t.prev) < 0 && Dt(t.next, e, e.next) < 0;
}
function bt(e, t, n, r) {
	let i = e;
	do
		i.z === 0 && (i.z = St(i.x, i.y, t, n, r)), i.prevZ = i.prev, i.nextZ = i.next, i = i.next;
	while (i !== e);
	i.prevZ.nextZ = null, i.prevZ = null, xt(i);
}
function xt(e) {
	let t, n = 1;
	do {
		let r = e, i;
		e = null;
		let a = null;
		for (t = 0; r;) {
			t++;
			let o = r, s = 0;
			for (let e = 0; e < n && (s++, o = o.nextZ, o); e++);
			let c = n;
			for (; s > 0 || c > 0 && o;) s !== 0 && (c === 0 || !o || r.z <= o.z) ? (i = r, r = r.nextZ, s--) : (i = o, o = o.nextZ, c--), a ? a.nextZ = i : e = i, i.prevZ = a, a = i;
			r = o;
		}
		a.nextZ = null, n *= 2;
	} while (t > 1);
	return e;
}
function St(e, t, n, r, i) {
	return e = (e - n) * i | 0, t = (t - r) * i | 0, e = (e | e << 8) & 16711935, e = (e | e << 4) & 252645135, e = (e | e << 2) & 858993459, e = (e | e << 1) & 1431655765, t = (t | t << 8) & 16711935, t = (t | t << 4) & 252645135, t = (t | t << 2) & 858993459, t = (t | t << 1) & 1431655765, e | t << 1;
}
function Ct(e) {
	let t = e, n = e;
	do
		(t.x < n.x || t.x === n.x && t.y < n.y) && (n = t), t = t.next;
	while (t !== e);
	return n;
}
function wt(e, t, n, r, i, a, o, s) {
	return (i - o) * (t - s) >= (e - o) * (a - s) && (e - o) * (r - s) >= (n - o) * (t - s) && (n - o) * (a - s) >= (i - o) * (r - s);
}
function Tt(e, t, n, r, i, a, o, s) {
	return (e !== o || t !== s) && wt(e, t, n, r, i, a, o, s);
}
function Et(e, t) {
	return e.next.i !== t.i && e.prev.i !== t.i && !Mt(e, t) && (Nt(e, t) && Nt(t, e) && Pt(e, t) && (Dt(e.prev, e, t.prev) || Dt(e, t.prev, t)) || Ot(e, t) && Dt(e.prev, e, e.next) > 0 && Dt(t.prev, t, t.next) > 0);
}
function Dt(e, t, n) {
	return (t.y - e.y) * (n.x - t.x) - (t.x - e.x) * (n.y - t.y);
}
function Ot(e, t) {
	return e.x === t.x && e.y === t.y;
}
function kt(e, t, n, r) {
	let i = jt(Dt(e, t, n)), a = jt(Dt(e, t, r)), o = jt(Dt(n, r, e)), s = jt(Dt(n, r, t));
	return !!(i !== a && o !== s || i === 0 && At(e, n, t) || a === 0 && At(e, r, t) || o === 0 && At(n, e, r) || s === 0 && At(n, t, r));
}
function At(e, t, n) {
	return t.x <= Math.max(e.x, n.x) && t.x >= Math.min(e.x, n.x) && t.y <= Math.max(e.y, n.y) && t.y >= Math.min(e.y, n.y);
}
function jt(e) {
	return e > 0 ? 1 : e < 0 ? -1 : 0;
}
function Mt(e, t) {
	let n = e;
	do {
		if (n.i !== e.i && n.next.i !== e.i && n.i !== t.i && n.next.i !== t.i && kt(n, n.next, e, t)) return !0;
		n = n.next;
	} while (n !== e);
	return !1;
}
function Nt(e, t) {
	return Dt(e.prev, e, e.next) < 0 ? Dt(e, t, e.next) >= 0 && Dt(e, e.prev, t) >= 0 : Dt(e, t, e.prev) < 0 || Dt(e, e.next, t) < 0;
}
function Pt(e, t) {
	let n = e, r = !1, i = (e.x + t.x) / 2, a = (e.y + t.y) / 2;
	do
		n.y > a != n.next.y > a && n.next.y !== n.y && i < (n.next.x - n.x) * (a - n.y) / (n.next.y - n.y) + n.x && (r = !r), n = n.next;
	while (n !== e);
	return r;
}
function Ft(e, t) {
	let n = Rt(e.i, e.x, e.y), r = Rt(t.i, t.x, t.y), i = e.next, a = t.prev;
	return e.next = t, t.prev = e, n.next = i, i.prev = n, r.next = n, n.prev = r, a.next = r, r.prev = a, r;
}
function It(e, t, n, r) {
	let i = Rt(e, t, n);
	return r ? (i.next = r.next, i.prev = r, r.next.prev = i, r.next = i) : (i.prev = i, i.next = i), i;
}
function Lt(e) {
	e.next.prev = e.prev, e.prev.next = e.next, e.prevZ && (e.prevZ.nextZ = e.nextZ), e.nextZ && (e.nextZ.prevZ = e.prevZ);
}
function Rt(e, t, n) {
	return {
		i: e,
		x: t,
		y: n,
		prev: null,
		next: null,
		z: 0,
		prevZ: null,
		nextZ: null,
		steiner: !1
	};
}
function zt(e, t, n, r) {
	let i = 0;
	for (let a = t, o = n - r; a < n; a += r) i += (e[o] - e[a]) * (e[a + 1] + e[o + 1]), o = a;
	return i;
}
function Bt(e) {
	let t = e.length;
	t > 2 && e[t - 1].equals(e[0]) && e.pop();
}
function Vt(e, t) {
	for (let n = 0; n < t.length; n++) e.push(t[n].x), e.push(t[n].y);
}
function Ht(e, t, n) {
	if (n.shapes = [], Array.isArray(e)) for (let t = 0, r = e.length; t < r; t++) {
		let r = e[t];
		n.shapes.push(r.uuid);
	}
	else n.shapes.push(e.uuid);
	return n.options = Object.assign({}, t), t.extrudePath !== void 0 && (n.options.extrudePath = t.extrudePath.toJSON()), n;
}
function Ut(e, t) {
	return !e || e.constructor === t ? e : typeof t.BYTES_PER_ELEMENT == "number" ? new t(e) : Array.prototype.slice.call(e);
}
function Wt(e) {
	return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function Gt(e) {
	function t(t, n) {
		return e[t] - e[n];
	}
	let n = e.length, r = Array(n);
	for (let e = 0; e !== n; ++e) r[e] = e;
	return r.sort(t), r;
}
function Kt(e, t, n) {
	let r = e.length, i = new e.constructor(r);
	for (let a = 0, o = 0; o !== r; ++a) {
		let r = n[a] * t;
		for (let n = 0; n !== t; ++n) i[o++] = e[r + n];
	}
	return i;
}
function qt(e, t, n, r) {
	let i = 1, a = e[0];
	for (; a !== void 0 && a[r] === void 0;) a = e[i++];
	if (a === void 0) return;
	let o = a[r];
	if (o !== void 0) if (Array.isArray(o)) do
		o = a[r], o !== void 0 && (t.push(a.time), n.push(...o)), a = e[i++];
	while (a !== void 0);
	else if (o.toArray !== void 0) do
		o = a[r], o !== void 0 && (t.push(a.time), o.toArray(n, n.length)), a = e[i++];
	while (a !== void 0);
	else do
		o = a[r], o !== void 0 && (t.push(a.time), n.push(o)), a = e[i++];
	while (a !== void 0);
}
function Jt(e) {
	switch (e.toLowerCase()) {
		case "scalar":
		case "double":
		case "float":
		case "number":
		case "integer": return xc;
		case "vector":
		case "vector2":
		case "vector3":
		case "vector4": return Tc;
		case "color": return bc;
		case "quaternion": return Cc;
		case "bool":
		case "boolean": return yc;
		case "string": return wc;
	}
	throw Error("THREE.KeyframeTrack: Unsupported typeName: " + e);
}
function Yt(e) {
	if (e.type === void 0) throw Error("THREE.KeyframeTrack: track type undefined, can not parse");
	let t = Jt(e.type);
	if (e.times === void 0) {
		let t = [], n = [];
		qt(e.keys, t, n, "value"), e.times = t, e.values = n;
	}
	return t.parse === void 0 ? new t(e.name, e.times, e.values, e.interpolation) : t.parse(e);
}
function Xt(e, t, n, r) {
	let i = Zt(r);
	switch (n) {
		case Sn: return e * t;
		case Dn: return e * t / i.components * i.byteLength;
		case On: return e * t / i.components * i.byteLength;
		case kn: return e * t * 2 / i.components * i.byteLength;
		case An: return e * t * 2 / i.components * i.byteLength;
		case Cn: return e * t * 3 / i.components * i.byteLength;
		case wn: return e * t * 4 / i.components * i.byteLength;
		case jn: return e * t * 4 / i.components * i.byteLength;
		case Mn:
		case Nn: return Math.floor((e + 3) / 4) * Math.floor((t + 3) / 4) * 8;
		case Pn:
		case Fn: return Math.floor((e + 3) / 4) * Math.floor((t + 3) / 4) * 16;
		case Ln:
		case zn: return Math.max(e, 16) * Math.max(t, 8) / 4;
		case In:
		case Rn: return Math.max(e, 8) * Math.max(t, 8) / 2;
		case Bn:
		case Vn: return Math.floor((e + 3) / 4) * Math.floor((t + 3) / 4) * 8;
		case Hn: return Math.floor((e + 3) / 4) * Math.floor((t + 3) / 4) * 16;
		case Un: return Math.floor((e + 3) / 4) * Math.floor((t + 3) / 4) * 16;
		case Wn: return Math.floor((e + 4) / 5) * Math.floor((t + 3) / 4) * 16;
		case Gn: return Math.floor((e + 4) / 5) * Math.floor((t + 4) / 5) * 16;
		case Kn: return Math.floor((e + 5) / 6) * Math.floor((t + 4) / 5) * 16;
		case qn: return Math.floor((e + 5) / 6) * Math.floor((t + 5) / 6) * 16;
		case Jn: return Math.floor((e + 7) / 8) * Math.floor((t + 4) / 5) * 16;
		case Yn: return Math.floor((e + 7) / 8) * Math.floor((t + 5) / 6) * 16;
		case Xn: return Math.floor((e + 7) / 8) * Math.floor((t + 7) / 8) * 16;
		case Zn: return Math.floor((e + 9) / 10) * Math.floor((t + 4) / 5) * 16;
		case Qn: return Math.floor((e + 9) / 10) * Math.floor((t + 5) / 6) * 16;
		case $n: return Math.floor((e + 9) / 10) * Math.floor((t + 7) / 8) * 16;
		case er: return Math.floor((e + 9) / 10) * Math.floor((t + 9) / 10) * 16;
		case tr: return Math.floor((e + 11) / 12) * Math.floor((t + 9) / 10) * 16;
		case nr: return Math.floor((e + 11) / 12) * Math.floor((t + 11) / 12) * 16;
		case rr:
		case ir:
		case ar: return Math.ceil(e / 4) * Math.ceil(t / 4) * 16;
		case or:
		case sr: return Math.ceil(e / 4) * Math.ceil(t / 4) * 8;
		case cr:
		case lr: return Math.ceil(e / 4) * Math.ceil(t / 4) * 16;
	}
	throw Error(`Unable to determine texture byte length for ${n} format.`);
}
function Zt(e) {
	switch (e) {
		case ln:
		case un: return {
			byteLength: 1,
			components: 1
		};
		case fn:
		case dn:
		case gn: return {
			byteLength: 2,
			components: 1
		};
		case _n:
		case vn: return {
			byteLength: 2,
			components: 4
		};
		case mn:
		case pn:
		case hn: return {
			byteLength: 4,
			components: 1
		};
		case bn:
		case xn: return {
			byteLength: 4,
			components: 3
		};
	}
	throw Error(`Unknown texture type ${e}.`);
}
var Qt, $t, en, tn, nn, rn, an, on, sn, cn, ln, un, dn, fn, pn, mn, hn, gn, _n, vn, yn, bn, xn, Sn, Cn, wn, Tn, En, Dn, On, kn, An, jn, Mn, Nn, Pn, Fn, In, Ln, Rn, zn, Bn, Vn, Hn, Un, Wn, Gn, Kn, qn, Jn, Yn, Xn, Zn, Qn, $n, er, tr, nr, rr, ir, ar, or, sr, cr, lr, ur, dr, fr, pr, mr, hr, gr, _r, vr, yr, br, xr, Sr, Cr, wr, Tr, Er, Dr, Or, kr, Ar, jr, Mr, Nr, Pr, Fr, Ir, Lr, H, Rr, U, zr, Br, W, Vr, Hr, Ur, G, Wr, Gr, Kr, qr, Jr, Yr, Xr, Zr, Qr, $r, ei, ti, ni, ri, ii, ai, oi, si, ci, li, ui, di, fi, pi, mi, hi, gi, _i, vi, yi, bi, xi, Si, Ci, wi, Ti, Ei, Di, K, Oi, ki, Ai, ji, Mi, Ni, Pi, Fi, Ii, Li, Ri, zi, Bi, Vi, Hi, Ui, Wi, Gi, Ki, qi, Ji, Yi, Xi, Zi, Qi, $i, ea, ta, na, ra, ia, aa, oa, sa, ca, la, ua, da, fa, pa, ma, ha, ga, _a, q, va, ya, ba, xa, Sa, Ca, wa, Ta, Ea, Da, J, Oa, ka, Aa, ja, Ma, Na, Pa, Fa, Ia, La, Ra, za, Ba, Va, Ha, Ua, Wa, Ga, Ka, Y, qa, Ja, Ya, Xa, Za, Qa, $a, eo, to, no, ro, io, ao, oo, so, co, lo, uo, fo, po, mo, ho, go, _o, vo, yo, bo, xo, So, Co, wo, To, Eo, Do, Oo, ko, Ao, jo, Mo, No, Po, Fo, Io, Lo, Ro, zo, Bo, Vo, Ho, Uo, Wo, Go, Ko, qo, Jo, Yo, Xo, Zo, Qo, $o, es, ts, ns, rs, is, as, os, ss, cs, ls, us, ds, fs, ps, ms, hs, gs, _s, vs, ys, bs, xs, Ss, Cs, ws, Ts, Es, Ds, Os, ks, As, js, Ms, Ns, Ps, Fs, Is, Ls, Rs, zs, Bs, Vs, Hs, Us, Ws, Gs, Ks, qs, Js, Ys, Xs, Zs, Qs, $s, ec, tc, nc, rc, ic, ac, oc, sc, cc, lc, uc, dc, fc, pc, mc, hc, gc, _c, vc, yc, bc, xc, Sc, Cc, wc, Tc, Ec, Dc, Oc, kc, Ac, jc, Mc, Nc, Pc, Fc, Ic, Lc, Rc, zc, Bc, Vc, Hc, Uc, Wc, Gc, Kc, qc, Jc, Yc, Xc, Zc, Qc, $c, el, tl, nl, rl, il, al, ol, sl, cl, ll, ul, dl, fl, pl, ml, hl, gl, _l, vl, yl = t((() => {
	Qt = "attached", $t = 1e3, en = 1001, tn = 1002, nn = 1003, rn = 1004, an = 1005, on = 1006, sn = 1007, cn = 1008, ln = 1009, un = 1010, dn = 1011, fn = 1012, pn = 1013, mn = 1014, hn = 1015, gn = 1016, _n = 1017, vn = 1018, yn = 1020, bn = 35902, xn = 35899, Sn = 1021, Cn = 1022, wn = 1023, Tn = 1026, En = 1027, Dn = 1028, On = 1029, kn = 1030, An = 1031, jn = 1033, Mn = 33776, Nn = 33777, Pn = 33778, Fn = 33779, In = 35840, Ln = 35841, Rn = 35842, zn = 35843, Bn = 36196, Vn = 37492, Hn = 37496, Un = 37808, Wn = 37809, Gn = 37810, Kn = 37811, qn = 37812, Jn = 37813, Yn = 37814, Xn = 37815, Zn = 37816, Qn = 37817, $n = 37818, er = 37819, tr = 37820, nr = 37821, rr = 36492, ir = 36494, ar = 36495, or = 36283, sr = 36284, cr = 36285, lr = 36286, ur = 2200, dr = 2201, fr = 2202, pr = 2300, mr = 2301, hr = 2302, gr = 2400, _r = 2401, vr = 2402, yr = 2500, br = 2501, xr = 3200, Sr = 3201, Cr = "srgb", wr = "srgb-linear", Tr = "linear", Er = "srgb", Dr = 7680, Or = 35044, kr = 2e3, Ar = {}, jr = null, Mr = class {
		addEventListener(e, t) {
			this._listeners === void 0 && (this._listeners = {});
			let n = this._listeners;
			n[e] === void 0 && (n[e] = []), n[e].indexOf(t) === -1 && n[e].push(t);
		}
		hasEventListener(e, t) {
			let n = this._listeners;
			return n !== void 0 && n[e] !== void 0 && n[e].indexOf(t) !== -1;
		}
		removeEventListener(e, t) {
			let n = this._listeners;
			if (n === void 0) return;
			let r = n[e];
			if (r !== void 0) {
				let e = r.indexOf(t);
				e !== -1 && r.splice(e, 1);
			}
		}
		dispatchEvent(e) {
			let t = this._listeners;
			if (t === void 0) return;
			let n = t[e.type];
			if (n !== void 0) {
				e.target = this;
				let t = n.slice(0);
				for (let n = 0, r = t.length; n < r; n++) t[n].call(this, e);
				e.target = null;
			}
		}
	}, Nr = /* @__PURE__ */ "00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff".split("."), Pr = 1234567, Fr = Math.PI / 180, Ir = 180 / Math.PI, Lr = {
		DEG2RAD: Fr,
		RAD2DEG: Ir,
		generateUUID: ve,
		clamp: L,
		euclideanModulo: ye,
		mapLinear: be,
		inverseLerp: xe,
		lerp: R,
		damp: Se,
		pingpong: z,
		smoothstep: B,
		smootherstep: Ce,
		randInt: we,
		randFloat: Te,
		randFloatSpread: Ee,
		seededRandom: De,
		degToRad: Oe,
		radToDeg: ke,
		isPowerOfTwo: Ae,
		ceilPowerOfTwo: je,
		floorPowerOfTwo: Me,
		setQuaternionFromProperEuler: Ne,
		normalize: V,
		denormalize: Pe
	}, H = class e {
		constructor(t = 0, n = 0) {
			e.prototype.isVector2 = !0, this.x = t, this.y = n;
		}
		get width() {
			return this.x;
		}
		set width(e) {
			this.x = e;
		}
		get height() {
			return this.y;
		}
		set height(e) {
			this.y = e;
		}
		set(e, t) {
			return this.x = e, this.y = t, this;
		}
		setScalar(e) {
			return this.x = e, this.y = e, this;
		}
		setX(e) {
			return this.x = e, this;
		}
		setY(e) {
			return this.y = e, this;
		}
		setComponent(e, t) {
			switch (e) {
				case 0:
					this.x = t;
					break;
				case 1:
					this.y = t;
					break;
				default: throw Error("index is out of range: " + e);
			}
			return this;
		}
		getComponent(e) {
			switch (e) {
				case 0: return this.x;
				case 1: return this.y;
				default: throw Error("index is out of range: " + e);
			}
		}
		clone() {
			return new this.constructor(this.x, this.y);
		}
		copy(e) {
			return this.x = e.x, this.y = e.y, this;
		}
		add(e) {
			return this.x += e.x, this.y += e.y, this;
		}
		addScalar(e) {
			return this.x += e, this.y += e, this;
		}
		addVectors(e, t) {
			return this.x = e.x + t.x, this.y = e.y + t.y, this;
		}
		addScaledVector(e, t) {
			return this.x += e.x * t, this.y += e.y * t, this;
		}
		sub(e) {
			return this.x -= e.x, this.y -= e.y, this;
		}
		subScalar(e) {
			return this.x -= e, this.y -= e, this;
		}
		subVectors(e, t) {
			return this.x = e.x - t.x, this.y = e.y - t.y, this;
		}
		multiply(e) {
			return this.x *= e.x, this.y *= e.y, this;
		}
		multiplyScalar(e) {
			return this.x *= e, this.y *= e, this;
		}
		divide(e) {
			return this.x /= e.x, this.y /= e.y, this;
		}
		divideScalar(e) {
			return this.multiplyScalar(1 / e);
		}
		applyMatrix3(e) {
			let t = this.x, n = this.y, r = e.elements;
			return this.x = r[0] * t + r[3] * n + r[6], this.y = r[1] * t + r[4] * n + r[7], this;
		}
		min(e) {
			return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this;
		}
		max(e) {
			return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this;
		}
		clamp(e, t) {
			return this.x = L(this.x, e.x, t.x), this.y = L(this.y, e.y, t.y), this;
		}
		clampScalar(e, t) {
			return this.x = L(this.x, e, t), this.y = L(this.y, e, t), this;
		}
		clampLength(e, t) {
			let n = this.length();
			return this.divideScalar(n || 1).multiplyScalar(L(n, e, t));
		}
		floor() {
			return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
		}
		ceil() {
			return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
		}
		round() {
			return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
		}
		roundToZero() {
			return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
		}
		negate() {
			return this.x = -this.x, this.y = -this.y, this;
		}
		dot(e) {
			return this.x * e.x + this.y * e.y;
		}
		cross(e) {
			return this.x * e.y - this.y * e.x;
		}
		lengthSq() {
			return this.x * this.x + this.y * this.y;
		}
		length() {
			return Math.sqrt(this.x * this.x + this.y * this.y);
		}
		manhattanLength() {
			return Math.abs(this.x) + Math.abs(this.y);
		}
		normalize() {
			return this.divideScalar(this.length() || 1);
		}
		angle() {
			return Math.atan2(-this.y, -this.x) + Math.PI;
		}
		angleTo(e) {
			let t = Math.sqrt(this.lengthSq() * e.lengthSq());
			if (t === 0) return Math.PI / 2;
			let n = this.dot(e) / t;
			return Math.acos(L(n, -1, 1));
		}
		distanceTo(e) {
			return Math.sqrt(this.distanceToSquared(e));
		}
		distanceToSquared(e) {
			let t = this.x - e.x, n = this.y - e.y;
			return t * t + n * n;
		}
		manhattanDistanceTo(e) {
			return Math.abs(this.x - e.x) + Math.abs(this.y - e.y);
		}
		setLength(e) {
			return this.normalize().multiplyScalar(e);
		}
		lerp(e, t) {
			return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this;
		}
		lerpVectors(e, t, n) {
			return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this;
		}
		equals(e) {
			return e.x === this.x && e.y === this.y;
		}
		fromArray(e, t = 0) {
			return this.x = e[t], this.y = e[t + 1], this;
		}
		toArray(e = [], t = 0) {
			return e[t] = this.x, e[t + 1] = this.y, e;
		}
		fromBufferAttribute(e, t) {
			return this.x = e.getX(t), this.y = e.getY(t), this;
		}
		rotateAround(e, t) {
			let n = Math.cos(t), r = Math.sin(t), i = this.x - e.x, a = this.y - e.y;
			return this.x = i * n - a * r + e.x, this.y = i * r + a * n + e.y, this;
		}
		random() {
			return this.x = Math.random(), this.y = Math.random(), this;
		}
		*[Symbol.iterator]() {
			yield this.x, yield this.y;
		}
	}, Rr = class {
		constructor(e = 0, t = 0, n = 0, r = 1) {
			this.isQuaternion = !0, this._x = e, this._y = t, this._z = n, this._w = r;
		}
		static slerpFlat(e, t, n, r, i, a, o) {
			let s = n[r + 0], c = n[r + 1], l = n[r + 2], u = n[r + 3], d = i[a + 0], f = i[a + 1], p = i[a + 2], m = i[a + 3];
			if (o <= 0) {
				e[t + 0] = s, e[t + 1] = c, e[t + 2] = l, e[t + 3] = u;
				return;
			}
			if (o >= 1) {
				e[t + 0] = d, e[t + 1] = f, e[t + 2] = p, e[t + 3] = m;
				return;
			}
			if (u !== m || s !== d || c !== f || l !== p) {
				let e = s * d + c * f + l * p + u * m;
				e < 0 && (d = -d, f = -f, p = -p, m = -m, e = -e);
				let t = 1 - o;
				if (e < .9995) {
					let n = Math.acos(e), r = Math.sin(n);
					t = Math.sin(t * n) / r, o = Math.sin(o * n) / r, s = s * t + d * o, c = c * t + f * o, l = l * t + p * o, u = u * t + m * o;
				} else {
					s = s * t + d * o, c = c * t + f * o, l = l * t + p * o, u = u * t + m * o;
					let e = 1 / Math.sqrt(s * s + c * c + l * l + u * u);
					s *= e, c *= e, l *= e, u *= e;
				}
			}
			e[t] = s, e[t + 1] = c, e[t + 2] = l, e[t + 3] = u;
		}
		static multiplyQuaternionsFlat(e, t, n, r, i, a) {
			let o = n[r], s = n[r + 1], c = n[r + 2], l = n[r + 3], u = i[a], d = i[a + 1], f = i[a + 2], p = i[a + 3];
			return e[t] = o * p + l * u + s * f - c * d, e[t + 1] = s * p + l * d + c * u - o * f, e[t + 2] = c * p + l * f + o * d - s * u, e[t + 3] = l * p - o * u - s * d - c * f, e;
		}
		get x() {
			return this._x;
		}
		set x(e) {
			this._x = e, this._onChangeCallback();
		}
		get y() {
			return this._y;
		}
		set y(e) {
			this._y = e, this._onChangeCallback();
		}
		get z() {
			return this._z;
		}
		set z(e) {
			this._z = e, this._onChangeCallback();
		}
		get w() {
			return this._w;
		}
		set w(e) {
			this._w = e, this._onChangeCallback();
		}
		set(e, t, n, r) {
			return this._x = e, this._y = t, this._z = n, this._w = r, this._onChangeCallback(), this;
		}
		clone() {
			return new this.constructor(this._x, this._y, this._z, this._w);
		}
		copy(e) {
			return this._x = e.x, this._y = e.y, this._z = e.z, this._w = e.w, this._onChangeCallback(), this;
		}
		setFromEuler(e, t = !0) {
			let n = e._x, r = e._y, i = e._z, a = e._order, o = Math.cos, s = Math.sin, c = o(n / 2), l = o(r / 2), u = o(i / 2), d = s(n / 2), f = s(r / 2), p = s(i / 2);
			switch (a) {
				case "XYZ":
					this._x = d * l * u + c * f * p, this._y = c * f * u - d * l * p, this._z = c * l * p + d * f * u, this._w = c * l * u - d * f * p;
					break;
				case "YXZ":
					this._x = d * l * u + c * f * p, this._y = c * f * u - d * l * p, this._z = c * l * p - d * f * u, this._w = c * l * u + d * f * p;
					break;
				case "ZXY":
					this._x = d * l * u - c * f * p, this._y = c * f * u + d * l * p, this._z = c * l * p + d * f * u, this._w = c * l * u - d * f * p;
					break;
				case "ZYX":
					this._x = d * l * u - c * f * p, this._y = c * f * u + d * l * p, this._z = c * l * p - d * f * u, this._w = c * l * u + d * f * p;
					break;
				case "YZX":
					this._x = d * l * u + c * f * p, this._y = c * f * u + d * l * p, this._z = c * l * p - d * f * u, this._w = c * l * u - d * f * p;
					break;
				case "XZY":
					this._x = d * l * u - c * f * p, this._y = c * f * u - d * l * p, this._z = c * l * p + d * f * u, this._w = c * l * u + d * f * p;
					break;
				default: F("Quaternion: .setFromEuler() encountered an unknown order: " + a);
			}
			return t === !0 && this._onChangeCallback(), this;
		}
		setFromAxisAngle(e, t) {
			let n = t / 2, r = Math.sin(n);
			return this._x = e.x * r, this._y = e.y * r, this._z = e.z * r, this._w = Math.cos(n), this._onChangeCallback(), this;
		}
		setFromRotationMatrix(e) {
			let t = e.elements, n = t[0], r = t[4], i = t[8], a = t[1], o = t[5], s = t[9], c = t[2], l = t[6], u = t[10], d = n + o + u;
			if (d > 0) {
				let e = .5 / Math.sqrt(d + 1);
				this._w = .25 / e, this._x = (l - s) * e, this._y = (i - c) * e, this._z = (a - r) * e;
			} else if (n > o && n > u) {
				let e = 2 * Math.sqrt(1 + n - o - u);
				this._w = (l - s) / e, this._x = .25 * e, this._y = (r + a) / e, this._z = (i + c) / e;
			} else if (o > u) {
				let e = 2 * Math.sqrt(1 + o - n - u);
				this._w = (i - c) / e, this._x = (r + a) / e, this._y = .25 * e, this._z = (s + l) / e;
			} else {
				let e = 2 * Math.sqrt(1 + u - n - o);
				this._w = (a - r) / e, this._x = (i + c) / e, this._y = (s + l) / e, this._z = .25 * e;
			}
			return this._onChangeCallback(), this;
		}
		setFromUnitVectors(e, t) {
			let n = e.dot(t) + 1;
			return n < 1e-8 ? (n = 0, Math.abs(e.x) > Math.abs(e.z) ? (this._x = -e.y, this._y = e.x, this._z = 0, this._w = n) : (this._x = 0, this._y = -e.z, this._z = e.y, this._w = n)) : (this._x = e.y * t.z - e.z * t.y, this._y = e.z * t.x - e.x * t.z, this._z = e.x * t.y - e.y * t.x, this._w = n), this.normalize();
		}
		angleTo(e) {
			return 2 * Math.acos(Math.abs(L(this.dot(e), -1, 1)));
		}
		rotateTowards(e, t) {
			let n = this.angleTo(e);
			if (n === 0) return this;
			let r = Math.min(1, t / n);
			return this.slerp(e, r), this;
		}
		identity() {
			return this.set(0, 0, 0, 1);
		}
		invert() {
			return this.conjugate();
		}
		conjugate() {
			return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
		}
		dot(e) {
			return this._x * e._x + this._y * e._y + this._z * e._z + this._w * e._w;
		}
		lengthSq() {
			return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
		}
		length() {
			return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
		}
		normalize() {
			let e = this.length();
			return e === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (e = 1 / e, this._x *= e, this._y *= e, this._z *= e, this._w *= e), this._onChangeCallback(), this;
		}
		multiply(e) {
			return this.multiplyQuaternions(this, e);
		}
		premultiply(e) {
			return this.multiplyQuaternions(e, this);
		}
		multiplyQuaternions(e, t) {
			let n = e._x, r = e._y, i = e._z, a = e._w, o = t._x, s = t._y, c = t._z, l = t._w;
			return this._x = n * l + a * o + r * c - i * s, this._y = r * l + a * s + i * o - n * c, this._z = i * l + a * c + n * s - r * o, this._w = a * l - n * o - r * s - i * c, this._onChangeCallback(), this;
		}
		slerp(e, t) {
			if (t <= 0) return this;
			if (t >= 1) return this.copy(e);
			let n = e._x, r = e._y, i = e._z, a = e._w, o = this.dot(e);
			o < 0 && (n = -n, r = -r, i = -i, a = -a, o = -o);
			let s = 1 - t;
			if (o < .9995) {
				let e = Math.acos(o), c = Math.sin(e);
				s = Math.sin(s * e) / c, t = Math.sin(t * e) / c, this._x = this._x * s + n * t, this._y = this._y * s + r * t, this._z = this._z * s + i * t, this._w = this._w * s + a * t, this._onChangeCallback();
			} else this._x = this._x * s + n * t, this._y = this._y * s + r * t, this._z = this._z * s + i * t, this._w = this._w * s + a * t, this.normalize();
			return this;
		}
		slerpQuaternions(e, t, n) {
			return this.copy(e).slerp(t, n);
		}
		random() {
			let e = 2 * Math.PI * Math.random(), t = 2 * Math.PI * Math.random(), n = Math.random(), r = Math.sqrt(1 - n), i = Math.sqrt(n);
			return this.set(r * Math.sin(e), r * Math.cos(e), i * Math.sin(t), i * Math.cos(t));
		}
		equals(e) {
			return e._x === this._x && e._y === this._y && e._z === this._z && e._w === this._w;
		}
		fromArray(e, t = 0) {
			return this._x = e[t], this._y = e[t + 1], this._z = e[t + 2], this._w = e[t + 3], this._onChangeCallback(), this;
		}
		toArray(e = [], t = 0) {
			return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._w, e;
		}
		fromBufferAttribute(e, t) {
			return this._x = e.getX(t), this._y = e.getY(t), this._z = e.getZ(t), this._w = e.getW(t), this._onChangeCallback(), this;
		}
		toJSON() {
			return this.toArray();
		}
		_onChange(e) {
			return this._onChangeCallback = e, this;
		}
		_onChangeCallback() {}
		*[Symbol.iterator]() {
			yield this._x, yield this._y, yield this._z, yield this._w;
		}
	}, U = class e {
		constructor(t = 0, n = 0, r = 0) {
			e.prototype.isVector3 = !0, this.x = t, this.y = n, this.z = r;
		}
		set(e, t, n) {
			return n === void 0 && (n = this.z), this.x = e, this.y = t, this.z = n, this;
		}
		setScalar(e) {
			return this.x = e, this.y = e, this.z = e, this;
		}
		setX(e) {
			return this.x = e, this;
		}
		setY(e) {
			return this.y = e, this;
		}
		setZ(e) {
			return this.z = e, this;
		}
		setComponent(e, t) {
			switch (e) {
				case 0:
					this.x = t;
					break;
				case 1:
					this.y = t;
					break;
				case 2:
					this.z = t;
					break;
				default: throw Error("index is out of range: " + e);
			}
			return this;
		}
		getComponent(e) {
			switch (e) {
				case 0: return this.x;
				case 1: return this.y;
				case 2: return this.z;
				default: throw Error("index is out of range: " + e);
			}
		}
		clone() {
			return new this.constructor(this.x, this.y, this.z);
		}
		copy(e) {
			return this.x = e.x, this.y = e.y, this.z = e.z, this;
		}
		add(e) {
			return this.x += e.x, this.y += e.y, this.z += e.z, this;
		}
		addScalar(e) {
			return this.x += e, this.y += e, this.z += e, this;
		}
		addVectors(e, t) {
			return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this;
		}
		addScaledVector(e, t) {
			return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this;
		}
		sub(e) {
			return this.x -= e.x, this.y -= e.y, this.z -= e.z, this;
		}
		subScalar(e) {
			return this.x -= e, this.y -= e, this.z -= e, this;
		}
		subVectors(e, t) {
			return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this;
		}
		multiply(e) {
			return this.x *= e.x, this.y *= e.y, this.z *= e.z, this;
		}
		multiplyScalar(e) {
			return this.x *= e, this.y *= e, this.z *= e, this;
		}
		multiplyVectors(e, t) {
			return this.x = e.x * t.x, this.y = e.y * t.y, this.z = e.z * t.z, this;
		}
		applyEuler(e) {
			return this.applyQuaternion(Br.setFromEuler(e));
		}
		applyAxisAngle(e, t) {
			return this.applyQuaternion(Br.setFromAxisAngle(e, t));
		}
		applyMatrix3(e) {
			let t = this.x, n = this.y, r = this.z, i = e.elements;
			return this.x = i[0] * t + i[3] * n + i[6] * r, this.y = i[1] * t + i[4] * n + i[7] * r, this.z = i[2] * t + i[5] * n + i[8] * r, this;
		}
		applyNormalMatrix(e) {
			return this.applyMatrix3(e).normalize();
		}
		applyMatrix4(e) {
			let t = this.x, n = this.y, r = this.z, i = e.elements, a = 1 / (i[3] * t + i[7] * n + i[11] * r + i[15]);
			return this.x = (i[0] * t + i[4] * n + i[8] * r + i[12]) * a, this.y = (i[1] * t + i[5] * n + i[9] * r + i[13]) * a, this.z = (i[2] * t + i[6] * n + i[10] * r + i[14]) * a, this;
		}
		applyQuaternion(e) {
			let t = this.x, n = this.y, r = this.z, i = e.x, a = e.y, o = e.z, s = e.w, c = 2 * (a * r - o * n), l = 2 * (o * t - i * r), u = 2 * (i * n - a * t);
			return this.x = t + s * c + a * u - o * l, this.y = n + s * l + o * c - i * u, this.z = r + s * u + i * l - a * c, this;
		}
		project(e) {
			return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix);
		}
		unproject(e) {
			return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld);
		}
		transformDirection(e) {
			let t = this.x, n = this.y, r = this.z, i = e.elements;
			return this.x = i[0] * t + i[4] * n + i[8] * r, this.y = i[1] * t + i[5] * n + i[9] * r, this.z = i[2] * t + i[6] * n + i[10] * r, this.normalize();
		}
		divide(e) {
			return this.x /= e.x, this.y /= e.y, this.z /= e.z, this;
		}
		divideScalar(e) {
			return this.multiplyScalar(1 / e);
		}
		min(e) {
			return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this;
		}
		max(e) {
			return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this;
		}
		clamp(e, t) {
			return this.x = L(this.x, e.x, t.x), this.y = L(this.y, e.y, t.y), this.z = L(this.z, e.z, t.z), this;
		}
		clampScalar(e, t) {
			return this.x = L(this.x, e, t), this.y = L(this.y, e, t), this.z = L(this.z, e, t), this;
		}
		clampLength(e, t) {
			let n = this.length();
			return this.divideScalar(n || 1).multiplyScalar(L(n, e, t));
		}
		floor() {
			return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
		}
		ceil() {
			return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
		}
		round() {
			return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
		}
		roundToZero() {
			return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this;
		}
		negate() {
			return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
		}
		dot(e) {
			return this.x * e.x + this.y * e.y + this.z * e.z;
		}
		lengthSq() {
			return this.x * this.x + this.y * this.y + this.z * this.z;
		}
		length() {
			return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
		}
		manhattanLength() {
			return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
		}
		normalize() {
			return this.divideScalar(this.length() || 1);
		}
		setLength(e) {
			return this.normalize().multiplyScalar(e);
		}
		lerp(e, t) {
			return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this;
		}
		lerpVectors(e, t, n) {
			return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this.z = e.z + (t.z - e.z) * n, this;
		}
		cross(e) {
			return this.crossVectors(this, e);
		}
		crossVectors(e, t) {
			let n = e.x, r = e.y, i = e.z, a = t.x, o = t.y, s = t.z;
			return this.x = r * s - i * o, this.y = i * a - n * s, this.z = n * o - r * a, this;
		}
		projectOnVector(e) {
			let t = e.lengthSq();
			if (t === 0) return this.set(0, 0, 0);
			let n = e.dot(this) / t;
			return this.copy(e).multiplyScalar(n);
		}
		projectOnPlane(e) {
			return zr.copy(this).projectOnVector(e), this.sub(zr);
		}
		reflect(e) {
			return this.sub(zr.copy(e).multiplyScalar(2 * this.dot(e)));
		}
		angleTo(e) {
			let t = Math.sqrt(this.lengthSq() * e.lengthSq());
			if (t === 0) return Math.PI / 2;
			let n = this.dot(e) / t;
			return Math.acos(L(n, -1, 1));
		}
		distanceTo(e) {
			return Math.sqrt(this.distanceToSquared(e));
		}
		distanceToSquared(e) {
			let t = this.x - e.x, n = this.y - e.y, r = this.z - e.z;
			return t * t + n * n + r * r;
		}
		manhattanDistanceTo(e) {
			return Math.abs(this.x - e.x) + Math.abs(this.y - e.y) + Math.abs(this.z - e.z);
		}
		setFromSpherical(e) {
			return this.setFromSphericalCoords(e.radius, e.phi, e.theta);
		}
		setFromSphericalCoords(e, t, n) {
			let r = Math.sin(t) * e;
			return this.x = r * Math.sin(n), this.y = Math.cos(t) * e, this.z = r * Math.cos(n), this;
		}
		setFromCylindrical(e) {
			return this.setFromCylindricalCoords(e.radius, e.theta, e.y);
		}
		setFromCylindricalCoords(e, t, n) {
			return this.x = e * Math.sin(t), this.y = n, this.z = e * Math.cos(t), this;
		}
		setFromMatrixPosition(e) {
			let t = e.elements;
			return this.x = t[12], this.y = t[13], this.z = t[14], this;
		}
		setFromMatrixScale(e) {
			let t = this.setFromMatrixColumn(e, 0).length(), n = this.setFromMatrixColumn(e, 1).length(), r = this.setFromMatrixColumn(e, 2).length();
			return this.x = t, this.y = n, this.z = r, this;
		}
		setFromMatrixColumn(e, t) {
			return this.fromArray(e.elements, t * 4);
		}
		setFromMatrix3Column(e, t) {
			return this.fromArray(e.elements, t * 3);
		}
		setFromEuler(e) {
			return this.x = e._x, this.y = e._y, this.z = e._z, this;
		}
		setFromColor(e) {
			return this.x = e.r, this.y = e.g, this.z = e.b, this;
		}
		equals(e) {
			return e.x === this.x && e.y === this.y && e.z === this.z;
		}
		fromArray(e, t = 0) {
			return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this;
		}
		toArray(e = [], t = 0) {
			return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e;
		}
		fromBufferAttribute(e, t) {
			return this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this;
		}
		random() {
			return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
		}
		randomDirection() {
			let e = Math.random() * Math.PI * 2, t = Math.random() * 2 - 1, n = Math.sqrt(1 - t * t);
			return this.x = n * Math.cos(e), this.y = t, this.z = n * Math.sin(e), this;
		}
		*[Symbol.iterator]() {
			yield this.x, yield this.y, yield this.z;
		}
	}, zr = /*@__PURE__*/ new U(), Br = /*@__PURE__*/ new Rr(), W = class e {
		constructor(t, n, r, i, a, o, s, c, l) {
			e.prototype.isMatrix3 = !0, this.elements = [
				1,
				0,
				0,
				0,
				1,
				0,
				0,
				0,
				1
			], t !== void 0 && this.set(t, n, r, i, a, o, s, c, l);
		}
		set(e, t, n, r, i, a, o, s, c) {
			let l = this.elements;
			return l[0] = e, l[1] = r, l[2] = o, l[3] = t, l[4] = i, l[5] = s, l[6] = n, l[7] = a, l[8] = c, this;
		}
		identity() {
			return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this;
		}
		copy(e) {
			let t = this.elements, n = e.elements;
			return t[0] = n[0], t[1] = n[1], t[2] = n[2], t[3] = n[3], t[4] = n[4], t[5] = n[5], t[6] = n[6], t[7] = n[7], t[8] = n[8], this;
		}
		extractBasis(e, t, n) {
			return e.setFromMatrix3Column(this, 0), t.setFromMatrix3Column(this, 1), n.setFromMatrix3Column(this, 2), this;
		}
		setFromMatrix4(e) {
			let t = e.elements;
			return this.set(t[0], t[4], t[8], t[1], t[5], t[9], t[2], t[6], t[10]), this;
		}
		multiply(e) {
			return this.multiplyMatrices(this, e);
		}
		premultiply(e) {
			return this.multiplyMatrices(e, this);
		}
		multiplyMatrices(e, t) {
			let n = e.elements, r = t.elements, i = this.elements, a = n[0], o = n[3], s = n[6], c = n[1], l = n[4], u = n[7], d = n[2], f = n[5], p = n[8], m = r[0], h = r[3], g = r[6], _ = r[1], v = r[4], y = r[7], b = r[2], x = r[5], S = r[8];
			return i[0] = a * m + o * _ + s * b, i[3] = a * h + o * v + s * x, i[6] = a * g + o * y + s * S, i[1] = c * m + l * _ + u * b, i[4] = c * h + l * v + u * x, i[7] = c * g + l * y + u * S, i[2] = d * m + f * _ + p * b, i[5] = d * h + f * v + p * x, i[8] = d * g + f * y + p * S, this;
		}
		multiplyScalar(e) {
			let t = this.elements;
			return t[0] *= e, t[3] *= e, t[6] *= e, t[1] *= e, t[4] *= e, t[7] *= e, t[2] *= e, t[5] *= e, t[8] *= e, this;
		}
		determinant() {
			let e = this.elements, t = e[0], n = e[1], r = e[2], i = e[3], a = e[4], o = e[5], s = e[6], c = e[7], l = e[8];
			return t * a * l - t * o * c - n * i * l + n * o * s + r * i * c - r * a * s;
		}
		invert() {
			let e = this.elements, t = e[0], n = e[1], r = e[2], i = e[3], a = e[4], o = e[5], s = e[6], c = e[7], l = e[8], u = l * a - o * c, d = o * s - l * i, f = c * i - a * s, p = t * u + n * d + r * f;
			if (p === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
			let m = 1 / p;
			return e[0] = u * m, e[1] = (r * c - l * n) * m, e[2] = (o * n - r * a) * m, e[3] = d * m, e[4] = (l * t - r * s) * m, e[5] = (r * i - o * t) * m, e[6] = f * m, e[7] = (n * s - c * t) * m, e[8] = (a * t - n * i) * m, this;
		}
		transpose() {
			let e, t = this.elements;
			return e = t[1], t[1] = t[3], t[3] = e, e = t[2], t[2] = t[6], t[6] = e, e = t[5], t[5] = t[7], t[7] = e, this;
		}
		getNormalMatrix(e) {
			return this.setFromMatrix4(e).invert().transpose();
		}
		transposeIntoArray(e) {
			let t = this.elements;
			return e[0] = t[0], e[1] = t[3], e[2] = t[6], e[3] = t[1], e[4] = t[4], e[5] = t[7], e[6] = t[2], e[7] = t[5], e[8] = t[8], this;
		}
		setUvTransform(e, t, n, r, i, a, o) {
			let s = Math.cos(i), c = Math.sin(i);
			return this.set(n * s, n * c, -n * (s * a + c * o) + a + e, -r * c, r * s, -r * (-c * a + s * o) + o + t, 0, 0, 1), this;
		}
		scale(e, t) {
			return this.premultiply(Vr.makeScale(e, t)), this;
		}
		rotate(e) {
			return this.premultiply(Vr.makeRotation(-e)), this;
		}
		translate(e, t) {
			return this.premultiply(Vr.makeTranslation(e, t)), this;
		}
		makeTranslation(e, t) {
			return e.isVector2 ? this.set(1, 0, e.x, 0, 1, e.y, 0, 0, 1) : this.set(1, 0, e, 0, 1, t, 0, 0, 1), this;
		}
		makeRotation(e) {
			let t = Math.cos(e), n = Math.sin(e);
			return this.set(t, -n, 0, n, t, 0, 0, 0, 1), this;
		}
		makeScale(e, t) {
			return this.set(e, 0, 0, 0, t, 0, 0, 0, 1), this;
		}
		equals(e) {
			let t = this.elements, n = e.elements;
			for (let e = 0; e < 9; e++) if (t[e] !== n[e]) return !1;
			return !0;
		}
		fromArray(e, t = 0) {
			for (let n = 0; n < 9; n++) this.elements[n] = e[n + t];
			return this;
		}
		toArray(e = [], t = 0) {
			let n = this.elements;
			return e[t] = n[0], e[t + 1] = n[1], e[t + 2] = n[2], e[t + 3] = n[3], e[t + 4] = n[4], e[t + 5] = n[5], e[t + 6] = n[6], e[t + 7] = n[7], e[t + 8] = n[8], e;
		}
		clone() {
			return new this.constructor().fromArray(this.elements);
		}
	}, Vr = /*@__PURE__*/ new W(), Hr = /*@__PURE__*/ new W().set(.4123908, .3575843, .1804808, .212639, .7151687, .0721923, .0193308, .1191948, .9505322), Ur = /*@__PURE__*/ new W().set(3.2409699, -1.5373832, -.4986108, -.9692436, 1.8759675, .0415551, .0556301, -.203977, 1.0569715), G = /*@__PURE__*/ Fe(), Gr = class {
		static getDataURL(e, t = "image/png") {
			if (/^data:/i.test(e.src) || typeof HTMLCanvasElement > "u") return e.src;
			let n;
			if (e instanceof HTMLCanvasElement) n = e;
			else {
				Wr === void 0 && (Wr = pe("canvas")), Wr.width = e.width, Wr.height = e.height;
				let t = Wr.getContext("2d");
				e instanceof ImageData ? t.putImageData(e, 0, 0) : t.drawImage(e, 0, 0, e.width, e.height), n = Wr;
			}
			return n.toDataURL(t);
		}
		static sRGBToLinear(e) {
			if (typeof HTMLImageElement < "u" && e instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && e instanceof ImageBitmap) {
				let t = pe("canvas");
				t.width = e.width, t.height = e.height;
				let n = t.getContext("2d");
				n.drawImage(e, 0, 0, e.width, e.height);
				let r = n.getImageData(0, 0, e.width, e.height), i = r.data;
				for (let e = 0; e < i.length; e++) i[e] = Ie(i[e] / 255) * 255;
				return n.putImageData(r, 0, 0), t;
			}
			if (e.data) {
				let t = e.data.slice(0);
				for (let e = 0; e < t.length; e++) t instanceof Uint8Array || t instanceof Uint8ClampedArray ? t[e] = Math.floor(Ie(t[e] / 255) * 255) : t[e] = Ie(t[e]);
				return {
					data: t,
					width: e.width,
					height: e.height
				};
			}
			return F("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), e;
		}
	}, Kr = 0, qr = class {
		constructor(e = null) {
			this.isSource = !0, Object.defineProperty(this, "id", { value: Kr++ }), this.uuid = ve(), this.data = e, this.dataReady = !0, this.version = 0;
		}
		getSize(e) {
			let t = this.data;
			return typeof HTMLVideoElement < "u" && t instanceof HTMLVideoElement ? e.set(t.videoWidth, t.videoHeight, 0) : t instanceof VideoFrame ? e.set(t.displayHeight, t.displayWidth, 0) : t === null ? e.set(0, 0, 0) : e.set(t.width, t.height, t.depth || 0), e;
		}
		set needsUpdate(e) {
			e === !0 && this.version++;
		}
		toJSON(e) {
			let t = e === void 0 || typeof e == "string";
			if (!t && e.images[this.uuid] !== void 0) return e.images[this.uuid];
			let n = {
				uuid: this.uuid,
				url: ""
			}, r = this.data;
			if (r !== null) {
				let e;
				if (Array.isArray(r)) {
					e = [];
					for (let t = 0, n = r.length; t < n; t++) r[t].isDataTexture ? e.push(Re(r[t].image)) : e.push(Re(r[t]));
				} else e = Re(r);
				n.url = e;
			}
			return t || (e.images[this.uuid] = n), n;
		}
	}, Jr = 0, Yr = /*@__PURE__*/ new U(), Xr = class e extends Mr {
		constructor(t = e.DEFAULT_IMAGE, n = e.DEFAULT_MAPPING, r = en, i = en, a = on, o = cn, s = wn, c = ln, l = e.DEFAULT_ANISOTROPY, u = "") {
			super(), this.isTexture = !0, Object.defineProperty(this, "id", { value: Jr++ }), this.uuid = ve(), this.name = "", this.source = new qr(t), this.mipmaps = [], this.mapping = n, this.channel = 0, this.wrapS = r, this.wrapT = i, this.magFilter = a, this.minFilter = o, this.anisotropy = l, this.format = s, this.internalFormat = null, this.type = c, this.offset = new H(0, 0), this.repeat = new H(1, 1), this.center = new H(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new W(), this.generateMipmaps = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.colorSpace = u, this.userData = {}, this.updateRanges = [], this.version = 0, this.onUpdate = null, this.renderTarget = null, this.isRenderTargetTexture = !1, this.isArrayTexture = !!(t && t.depth && t.depth > 1), this.pmremVersion = 0;
		}
		get width() {
			return this.source.getSize(Yr).x;
		}
		get height() {
			return this.source.getSize(Yr).y;
		}
		get depth() {
			return this.source.getSize(Yr).z;
		}
		get image() {
			return this.source.data;
		}
		set image(e = null) {
			this.source.data = e;
		}
		updateMatrix() {
			this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
		}
		addUpdateRange(e, t) {
			this.updateRanges.push({
				start: e,
				count: t
			});
		}
		clearUpdateRanges() {
			this.updateRanges.length = 0;
		}
		clone() {
			return new this.constructor().copy(this);
		}
		copy(e) {
			return this.name = e.name, this.source = e.source, this.mipmaps = e.mipmaps.slice(0), this.mapping = e.mapping, this.channel = e.channel, this.wrapS = e.wrapS, this.wrapT = e.wrapT, this.magFilter = e.magFilter, this.minFilter = e.minFilter, this.anisotropy = e.anisotropy, this.format = e.format, this.internalFormat = e.internalFormat, this.type = e.type, this.offset.copy(e.offset), this.repeat.copy(e.repeat), this.center.copy(e.center), this.rotation = e.rotation, this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrix.copy(e.matrix), this.generateMipmaps = e.generateMipmaps, this.premultiplyAlpha = e.premultiplyAlpha, this.flipY = e.flipY, this.unpackAlignment = e.unpackAlignment, this.colorSpace = e.colorSpace, this.renderTarget = e.renderTarget, this.isRenderTargetTexture = e.isRenderTargetTexture, this.isArrayTexture = e.isArrayTexture, this.userData = JSON.parse(JSON.stringify(e.userData)), this.needsUpdate = !0, this;
		}
		setValues(e) {
			for (let t in e) {
				let n = e[t];
				if (n === void 0) {
					F(`Texture.setValues(): parameter '${t}' has value of undefined.`);
					continue;
				}
				let r = this[t];
				if (r === void 0) {
					F(`Texture.setValues(): property '${t}' does not exist.`);
					continue;
				}
				r && n && r.isVector2 && n.isVector2 || r && n && r.isVector3 && n.isVector3 || r && n && r.isMatrix3 && n.isMatrix3 ? r.copy(n) : this[t] = n;
			}
		}
		toJSON(e) {
			let t = e === void 0 || typeof e == "string";
			if (!t && e.textures[this.uuid] !== void 0) return e.textures[this.uuid];
			let n = {
				metadata: {
					version: 4.7,
					type: "Texture",
					generator: "Texture.toJSON"
				},
				uuid: this.uuid,
				name: this.name,
				image: this.source.toJSON(e).uuid,
				mapping: this.mapping,
				channel: this.channel,
				repeat: [this.repeat.x, this.repeat.y],
				offset: [this.offset.x, this.offset.y],
				center: [this.center.x, this.center.y],
				rotation: this.rotation,
				wrap: [this.wrapS, this.wrapT],
				format: this.format,
				internalFormat: this.internalFormat,
				type: this.type,
				colorSpace: this.colorSpace,
				minFilter: this.minFilter,
				magFilter: this.magFilter,
				anisotropy: this.anisotropy,
				flipY: this.flipY,
				generateMipmaps: this.generateMipmaps,
				premultiplyAlpha: this.premultiplyAlpha,
				unpackAlignment: this.unpackAlignment
			};
			return Object.keys(this.userData).length > 0 && (n.userData = this.userData), t || (e.textures[this.uuid] = n), n;
		}
		dispose() {
			this.dispatchEvent({ type: "dispose" });
		}
		transformUv(e) {
			if (this.mapping !== 300) return e;
			if (e.applyMatrix3(this.matrix), e.x < 0 || e.x > 1) switch (this.wrapS) {
				case $t:
					e.x -= Math.floor(e.x);
					break;
				case en:
					e.x = e.x < 0 ? 0 : 1;
					break;
				case tn: Math.abs(Math.floor(e.x) % 2) === 1 ? e.x = Math.ceil(e.x) - e.x : e.x -= Math.floor(e.x);
			}
			if (e.y < 0 || e.y > 1) switch (this.wrapT) {
				case $t:
					e.y -= Math.floor(e.y);
					break;
				case en:
					e.y = e.y < 0 ? 0 : 1;
					break;
				case tn: Math.abs(Math.floor(e.y) % 2) === 1 ? e.y = Math.ceil(e.y) - e.y : e.y -= Math.floor(e.y);
			}
			return this.flipY && (e.y = 1 - e.y), e;
		}
		set needsUpdate(e) {
			e === !0 && (this.version++, this.source.needsUpdate = !0);
		}
		set needsPMREMUpdate(e) {
			e === !0 && this.pmremVersion++;
		}
	}, Xr.DEFAULT_IMAGE = null, Xr.DEFAULT_MAPPING = 300, Xr.DEFAULT_ANISOTROPY = 1, Zr = class e {
		constructor(t = 0, n = 0, r = 0, i = 1) {
			e.prototype.isVector4 = !0, this.x = t, this.y = n, this.z = r, this.w = i;
		}
		get width() {
			return this.z;
		}
		set width(e) {
			this.z = e;
		}
		get height() {
			return this.w;
		}
		set height(e) {
			this.w = e;
		}
		set(e, t, n, r) {
			return this.x = e, this.y = t, this.z = n, this.w = r, this;
		}
		setScalar(e) {
			return this.x = e, this.y = e, this.z = e, this.w = e, this;
		}
		setX(e) {
			return this.x = e, this;
		}
		setY(e) {
			return this.y = e, this;
		}
		setZ(e) {
			return this.z = e, this;
		}
		setW(e) {
			return this.w = e, this;
		}
		setComponent(e, t) {
			switch (e) {
				case 0:
					this.x = t;
					break;
				case 1:
					this.y = t;
					break;
				case 2:
					this.z = t;
					break;
				case 3:
					this.w = t;
					break;
				default: throw Error("index is out of range: " + e);
			}
			return this;
		}
		getComponent(e) {
			switch (e) {
				case 0: return this.x;
				case 1: return this.y;
				case 2: return this.z;
				case 3: return this.w;
				default: throw Error("index is out of range: " + e);
			}
		}
		clone() {
			return new this.constructor(this.x, this.y, this.z, this.w);
		}
		copy(e) {
			return this.x = e.x, this.y = e.y, this.z = e.z, this.w = e.w === void 0 ? 1 : e.w, this;
		}
		add(e) {
			return this.x += e.x, this.y += e.y, this.z += e.z, this.w += e.w, this;
		}
		addScalar(e) {
			return this.x += e, this.y += e, this.z += e, this.w += e, this;
		}
		addVectors(e, t) {
			return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this.w = e.w + t.w, this;
		}
		addScaledVector(e, t) {
			return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this.w += e.w * t, this;
		}
		sub(e) {
			return this.x -= e.x, this.y -= e.y, this.z -= e.z, this.w -= e.w, this;
		}
		subScalar(e) {
			return this.x -= e, this.y -= e, this.z -= e, this.w -= e, this;
		}
		subVectors(e, t) {
			return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this.w = e.w - t.w, this;
		}
		multiply(e) {
			return this.x *= e.x, this.y *= e.y, this.z *= e.z, this.w *= e.w, this;
		}
		multiplyScalar(e) {
			return this.x *= e, this.y *= e, this.z *= e, this.w *= e, this;
		}
		applyMatrix4(e) {
			let t = this.x, n = this.y, r = this.z, i = this.w, a = e.elements;
			return this.x = a[0] * t + a[4] * n + a[8] * r + a[12] * i, this.y = a[1] * t + a[5] * n + a[9] * r + a[13] * i, this.z = a[2] * t + a[6] * n + a[10] * r + a[14] * i, this.w = a[3] * t + a[7] * n + a[11] * r + a[15] * i, this;
		}
		divide(e) {
			return this.x /= e.x, this.y /= e.y, this.z /= e.z, this.w /= e.w, this;
		}
		divideScalar(e) {
			return this.multiplyScalar(1 / e);
		}
		setAxisAngleFromQuaternion(e) {
			this.w = 2 * Math.acos(e.w);
			let t = Math.sqrt(1 - e.w * e.w);
			return t < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = e.x / t, this.y = e.y / t, this.z = e.z / t), this;
		}
		setAxisAngleFromRotationMatrix(e) {
			let t, n, r, i, a = .01, o = .1, s = e.elements, c = s[0], l = s[4], u = s[8], d = s[1], f = s[5], p = s[9], m = s[2], h = s[6], g = s[10];
			if (Math.abs(l - d) < a && Math.abs(u - m) < a && Math.abs(p - h) < a) {
				if (Math.abs(l + d) < o && Math.abs(u + m) < o && Math.abs(p + h) < o && Math.abs(c + f + g - 3) < o) return this.set(1, 0, 0, 0), this;
				t = Math.PI;
				let e = (c + 1) / 2, s = (f + 1) / 2, _ = (g + 1) / 2, v = (l + d) / 4, y = (u + m) / 4, b = (p + h) / 4;
				return e > s && e > _ ? e < a ? (n = 0, r = .707106781, i = .707106781) : (n = Math.sqrt(e), r = v / n, i = y / n) : s > _ ? s < a ? (n = .707106781, r = 0, i = .707106781) : (r = Math.sqrt(s), n = v / r, i = b / r) : _ < a ? (n = .707106781, r = .707106781, i = 0) : (i = Math.sqrt(_), n = y / i, r = b / i), this.set(n, r, i, t), this;
			}
			let _ = Math.sqrt((h - p) * (h - p) + (u - m) * (u - m) + (d - l) * (d - l));
			return Math.abs(_) < .001 && (_ = 1), this.x = (h - p) / _, this.y = (u - m) / _, this.z = (d - l) / _, this.w = Math.acos((c + f + g - 1) / 2), this;
		}
		setFromMatrixPosition(e) {
			let t = e.elements;
			return this.x = t[12], this.y = t[13], this.z = t[14], this.w = t[15], this;
		}
		min(e) {
			return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this.w = Math.min(this.w, e.w), this;
		}
		max(e) {
			return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this.w = Math.max(this.w, e.w), this;
		}
		clamp(e, t) {
			return this.x = L(this.x, e.x, t.x), this.y = L(this.y, e.y, t.y), this.z = L(this.z, e.z, t.z), this.w = L(this.w, e.w, t.w), this;
		}
		clampScalar(e, t) {
			return this.x = L(this.x, e, t), this.y = L(this.y, e, t), this.z = L(this.z, e, t), this.w = L(this.w, e, t), this;
		}
		clampLength(e, t) {
			let n = this.length();
			return this.divideScalar(n || 1).multiplyScalar(L(n, e, t));
		}
		floor() {
			return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this;
		}
		ceil() {
			return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this;
		}
		round() {
			return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this;
		}
		roundToZero() {
			return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this.w = Math.trunc(this.w), this;
		}
		negate() {
			return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this;
		}
		dot(e) {
			return this.x * e.x + this.y * e.y + this.z * e.z + this.w * e.w;
		}
		lengthSq() {
			return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
		}
		length() {
			return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
		}
		manhattanLength() {
			return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
		}
		normalize() {
			return this.divideScalar(this.length() || 1);
		}
		setLength(e) {
			return this.normalize().multiplyScalar(e);
		}
		lerp(e, t) {
			return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this.w += (e.w - this.w) * t, this;
		}
		lerpVectors(e, t, n) {
			return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this.z = e.z + (t.z - e.z) * n, this.w = e.w + (t.w - e.w) * n, this;
		}
		equals(e) {
			return e.x === this.x && e.y === this.y && e.z === this.z && e.w === this.w;
		}
		fromArray(e, t = 0) {
			return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this.w = e[t + 3], this;
		}
		toArray(e = [], t = 0) {
			return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e[t + 3] = this.w, e;
		}
		fromBufferAttribute(e, t) {
			return this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this.w = e.getW(t), this;
		}
		random() {
			return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
		}
		*[Symbol.iterator]() {
			yield this.x, yield this.y, yield this.z, yield this.w;
		}
	}, Qr = class extends Mr {
		constructor(e = 1, t = 1, n = {}) {
			super(), n = Object.assign({
				generateMipmaps: !1,
				internalFormat: null,
				minFilter: on,
				depthBuffer: !0,
				stencilBuffer: !1,
				resolveDepthBuffer: !0,
				resolveStencilBuffer: !0,
				depthTexture: null,
				samples: 0,
				count: 1,
				depth: 1,
				multiview: !1
			}, n), this.isRenderTarget = !0, this.width = e, this.height = t, this.depth = n.depth, this.scissor = new Zr(0, 0, e, t), this.scissorTest = !1, this.viewport = new Zr(0, 0, e, t);
			let r = {
				width: e,
				height: t,
				depth: n.depth
			}, i = new Xr(r);
			this.textures = [];
			let a = n.count;
			for (let e = 0; e < a; e++) this.textures[e] = i.clone(), this.textures[e].isRenderTargetTexture = !0, this.textures[e].renderTarget = this;
			this._setTextureOptions(n), this.depthBuffer = n.depthBuffer, this.stencilBuffer = n.stencilBuffer, this.resolveDepthBuffer = n.resolveDepthBuffer, this.resolveStencilBuffer = n.resolveStencilBuffer, this._depthTexture = null, this.depthTexture = n.depthTexture, this.samples = n.samples, this.multiview = n.multiview;
		}
		_setTextureOptions(e = {}) {
			let t = {
				minFilter: on,
				generateMipmaps: !1,
				flipY: !1,
				internalFormat: null
			};
			e.mapping !== void 0 && (t.mapping = e.mapping), e.wrapS !== void 0 && (t.wrapS = e.wrapS), e.wrapT !== void 0 && (t.wrapT = e.wrapT), e.wrapR !== void 0 && (t.wrapR = e.wrapR), e.magFilter !== void 0 && (t.magFilter = e.magFilter), e.minFilter !== void 0 && (t.minFilter = e.minFilter), e.format !== void 0 && (t.format = e.format), e.type !== void 0 && (t.type = e.type), e.anisotropy !== void 0 && (t.anisotropy = e.anisotropy), e.colorSpace !== void 0 && (t.colorSpace = e.colorSpace), e.flipY !== void 0 && (t.flipY = e.flipY), e.generateMipmaps !== void 0 && (t.generateMipmaps = e.generateMipmaps), e.internalFormat !== void 0 && (t.internalFormat = e.internalFormat);
			for (let e = 0; e < this.textures.length; e++) this.textures[e].setValues(t);
		}
		get texture() {
			return this.textures[0];
		}
		set texture(e) {
			this.textures[0] = e;
		}
		set depthTexture(e) {
			this._depthTexture !== null && (this._depthTexture.renderTarget = null), e !== null && (e.renderTarget = this), this._depthTexture = e;
		}
		get depthTexture() {
			return this._depthTexture;
		}
		setSize(e, t, n = 1) {
			if (this.width !== e || this.height !== t || this.depth !== n) {
				this.width = e, this.height = t, this.depth = n;
				for (let r = 0, i = this.textures.length; r < i; r++) this.textures[r].image.width = e, this.textures[r].image.height = t, this.textures[r].image.depth = n, this.textures[r].isData3DTexture !== !0 && (this.textures[r].isArrayTexture = this.textures[r].image.depth > 1);
				this.dispose();
			}
			this.viewport.set(0, 0, e, t), this.scissor.set(0, 0, e, t);
		}
		clone() {
			return new this.constructor().copy(this);
		}
		copy(e) {
			this.width = e.width, this.height = e.height, this.depth = e.depth, this.scissor.copy(e.scissor), this.scissorTest = e.scissorTest, this.viewport.copy(e.viewport), this.textures.length = 0;
			for (let t = 0, n = e.textures.length; t < n; t++) {
				this.textures[t] = e.textures[t].clone(), this.textures[t].isRenderTargetTexture = !0, this.textures[t].renderTarget = this;
				let n = Object.assign({}, e.textures[t].image);
				this.textures[t].source = new qr(n);
			}
			return this.depthBuffer = e.depthBuffer, this.stencilBuffer = e.stencilBuffer, this.resolveDepthBuffer = e.resolveDepthBuffer, this.resolveStencilBuffer = e.resolveStencilBuffer, e.depthTexture !== null && (this.depthTexture = e.depthTexture.clone()), this.samples = e.samples, this;
		}
		dispose() {
			this.dispatchEvent({ type: "dispose" });
		}
	}, $r = class extends Qr {
		constructor(e = 1, t = 1, n = {}) {
			super(e, t, n), this.isWebGLRenderTarget = !0;
		}
	}, ei = class extends Xr {
		constructor(e = null, t = 1, n = 1, r = 1) {
			super(null), this.isDataArrayTexture = !0, this.image = {
				data: e,
				width: t,
				height: n,
				depth: r
			}, this.magFilter = nn, this.minFilter = nn, this.wrapR = en, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1, this.layerUpdates = /* @__PURE__ */ new Set();
		}
		addLayerUpdate(e) {
			this.layerUpdates.add(e);
		}
		clearLayerUpdates() {
			this.layerUpdates.clear();
		}
	}, ti = class extends Xr {
		constructor(e = null, t = 1, n = 1, r = 1) {
			super(null), this.isData3DTexture = !0, this.image = {
				data: e,
				width: t,
				height: n,
				depth: r
			}, this.magFilter = nn, this.minFilter = nn, this.wrapR = en, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
		}
	}, ni = class {
		constructor(e = new U(Infinity, Infinity, Infinity), t = new U(-Infinity, -Infinity, -Infinity)) {
			this.isBox3 = !0, this.min = e, this.max = t;
		}
		set(e, t) {
			return this.min.copy(e), this.max.copy(t), this;
		}
		setFromArray(e) {
			this.makeEmpty();
			for (let t = 0, n = e.length; t < n; t += 3) this.expandByPoint(ii.fromArray(e, t));
			return this;
		}
		setFromBufferAttribute(e) {
			this.makeEmpty();
			for (let t = 0, n = e.count; t < n; t++) this.expandByPoint(ii.fromBufferAttribute(e, t));
			return this;
		}
		setFromPoints(e) {
			this.makeEmpty();
			for (let t = 0, n = e.length; t < n; t++) this.expandByPoint(e[t]);
			return this;
		}
		setFromCenterAndSize(e, t) {
			let n = ii.copy(t).multiplyScalar(.5);
			return this.min.copy(e).sub(n), this.max.copy(e).add(n), this;
		}
		setFromObject(e, t = !1) {
			return this.makeEmpty(), this.expandByObject(e, t);
		}
		clone() {
			return new this.constructor().copy(this);
		}
		copy(e) {
			return this.min.copy(e.min), this.max.copy(e.max), this;
		}
		makeEmpty() {
			return this.min.x = this.min.y = this.min.z = Infinity, this.max.x = this.max.y = this.max.z = -Infinity, this;
		}
		isEmpty() {
			return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
		}
		getCenter(e) {
			return this.isEmpty() ? e.set(0, 0, 0) : e.addVectors(this.min, this.max).multiplyScalar(.5);
		}
		getSize(e) {
			return this.isEmpty() ? e.set(0, 0, 0) : e.subVectors(this.max, this.min);
		}
		expandByPoint(e) {
			return this.min.min(e), this.max.max(e), this;
		}
		expandByVector(e) {
			return this.min.sub(e), this.max.add(e), this;
		}
		expandByScalar(e) {
			return this.min.addScalar(-e), this.max.addScalar(e), this;
		}
		expandByObject(e, t = !1) {
			e.updateWorldMatrix(!1, !1);
			let n = e.geometry;
			if (n !== void 0) {
				let r = n.getAttribute("position");
				if (t === !0 && r !== void 0 && e.isInstancedMesh !== !0) for (let t = 0, n = r.count; t < n; t++) e.isMesh === !0 ? e.getVertexPosition(t, ii) : ii.fromBufferAttribute(r, t), ii.applyMatrix4(e.matrixWorld), this.expandByPoint(ii);
				else e.boundingBox === void 0 ? (n.boundingBox === null && n.computeBoundingBox(), ai.copy(n.boundingBox)) : (e.boundingBox === null && e.computeBoundingBox(), ai.copy(e.boundingBox)), ai.applyMatrix4(e.matrixWorld), this.union(ai);
			}
			let r = e.children;
			for (let e = 0, n = r.length; e < n; e++) this.expandByObject(r[e], t);
			return this;
		}
		containsPoint(e) {
			return e.x >= this.min.x && e.x <= this.max.x && e.y >= this.min.y && e.y <= this.max.y && e.z >= this.min.z && e.z <= this.max.z;
		}
		containsBox(e) {
			return this.min.x <= e.min.x && e.max.x <= this.max.x && this.min.y <= e.min.y && e.max.y <= this.max.y && this.min.z <= e.min.z && e.max.z <= this.max.z;
		}
		getParameter(e, t) {
			return t.set((e.x - this.min.x) / (this.max.x - this.min.x), (e.y - this.min.y) / (this.max.y - this.min.y), (e.z - this.min.z) / (this.max.z - this.min.z));
		}
		intersectsBox(e) {
			return e.max.x >= this.min.x && e.min.x <= this.max.x && e.max.y >= this.min.y && e.min.y <= this.max.y && e.max.z >= this.min.z && e.min.z <= this.max.z;
		}
		intersectsSphere(e) {
			return this.clampPoint(e.center, ii), ii.distanceToSquared(e.center) <= e.radius * e.radius;
		}
		intersectsPlane(e) {
			let t, n;
			return e.normal.x > 0 ? (t = e.normal.x * this.min.x, n = e.normal.x * this.max.x) : (t = e.normal.x * this.max.x, n = e.normal.x * this.min.x), e.normal.y > 0 ? (t += e.normal.y * this.min.y, n += e.normal.y * this.max.y) : (t += e.normal.y * this.max.y, n += e.normal.y * this.min.y), e.normal.z > 0 ? (t += e.normal.z * this.min.z, n += e.normal.z * this.max.z) : (t += e.normal.z * this.max.z, n += e.normal.z * this.min.z), t <= -e.constant && n >= -e.constant;
		}
		intersectsTriangle(e) {
			if (this.isEmpty()) return !1;
			this.getCenter(fi), pi.subVectors(this.max, fi), oi.subVectors(e.a, fi), si.subVectors(e.b, fi), ci.subVectors(e.c, fi), li.subVectors(si, oi), ui.subVectors(ci, si), di.subVectors(oi, ci);
			let t = [
				0,
				-li.z,
				li.y,
				0,
				-ui.z,
				ui.y,
				0,
				-di.z,
				di.y,
				li.z,
				0,
				-li.x,
				ui.z,
				0,
				-ui.x,
				di.z,
				0,
				-di.x,
				-li.y,
				li.x,
				0,
				-ui.y,
				ui.x,
				0,
				-di.y,
				di.x,
				0
			];
			return !ze(t, oi, si, ci, pi) || (t = [
				1,
				0,
				0,
				0,
				1,
				0,
				0,
				0,
				1
			], !ze(t, oi, si, ci, pi)) ? !1 : (mi.crossVectors(li, ui), t = [
				mi.x,
				mi.y,
				mi.z
			], ze(t, oi, si, ci, pi));
		}
		clampPoint(e, t) {
			return t.copy(e).clamp(this.min, this.max);
		}
		distanceToPoint(e) {
			return this.clampPoint(e, ii).distanceTo(e);
		}
		getBoundingSphere(e) {
			return this.isEmpty() ? e.makeEmpty() : (this.getCenter(e.center), e.radius = this.getSize(ii).length() * .5), e;
		}
		intersect(e) {
			return this.min.max(e.min), this.max.min(e.max), this.isEmpty() && this.makeEmpty(), this;
		}
		union(e) {
			return this.min.min(e.min), this.max.max(e.max), this;
		}
		applyMatrix4(e) {
			return this.isEmpty() ? this : (ri[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(e), ri[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(e), ri[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(e), ri[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(e), ri[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(e), ri[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(e), ri[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(e), ri[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(e), this.setFromPoints(ri), this);
		}
		translate(e) {
			return this.min.add(e), this.max.add(e), this;
		}
		equals(e) {
			return e.min.equals(this.min) && e.max.equals(this.max);
		}
		toJSON() {
			return {
				min: this.min.toArray(),
				max: this.max.toArray()
			};
		}
		fromJSON(e) {
			return this.min.fromArray(e.min), this.max.fromArray(e.max), this;
		}
	}, ri = [
		/*@__PURE__*/ new U(),
		/*@__PURE__*/ new U(),
		/*@__PURE__*/ new U(),
		/*@__PURE__*/ new U(),
		/*@__PURE__*/ new U(),
		/*@__PURE__*/ new U(),
		/*@__PURE__*/ new U(),
		/*@__PURE__*/ new U()
	], ii = /*@__PURE__*/ new U(), ai = /*@__PURE__*/ new ni(), oi = /*@__PURE__*/ new U(), si = /*@__PURE__*/ new U(), ci = /*@__PURE__*/ new U(), li = /*@__PURE__*/ new U(), ui = /*@__PURE__*/ new U(), di = /*@__PURE__*/ new U(), fi = /*@__PURE__*/ new U(), pi = /*@__PURE__*/ new U(), mi = /*@__PURE__*/ new U(), hi = /*@__PURE__*/ new U(), gi = /*@__PURE__*/ new ni(), _i = /*@__PURE__*/ new U(), vi = /*@__PURE__*/ new U(), yi = class {
		constructor(e = new U(), t = -1) {
			this.isSphere = !0, this.center = e, this.radius = t;
		}
		set(e, t) {
			return this.center.copy(e), this.radius = t, this;
		}
		setFromPoints(e, t) {
			let n = this.center;
			t === void 0 ? gi.setFromPoints(e).getCenter(n) : n.copy(t);
			let r = 0;
			for (let t = 0, i = e.length; t < i; t++) r = Math.max(r, n.distanceToSquared(e[t]));
			return this.radius = Math.sqrt(r), this;
		}
		copy(e) {
			return this.center.copy(e.center), this.radius = e.radius, this;
		}
		isEmpty() {
			return this.radius < 0;
		}
		makeEmpty() {
			return this.center.set(0, 0, 0), this.radius = -1, this;
		}
		containsPoint(e) {
			return e.distanceToSquared(this.center) <= this.radius * this.radius;
		}
		distanceToPoint(e) {
			return e.distanceTo(this.center) - this.radius;
		}
		intersectsSphere(e) {
			let t = this.radius + e.radius;
			return e.center.distanceToSquared(this.center) <= t * t;
		}
		intersectsBox(e) {
			return e.intersectsSphere(this);
		}
		intersectsPlane(e) {
			return Math.abs(e.distanceToPoint(this.center)) <= this.radius;
		}
		clampPoint(e, t) {
			let n = this.center.distanceToSquared(e);
			return t.copy(e), n > this.radius * this.radius && (t.sub(this.center).normalize(), t.multiplyScalar(this.radius).add(this.center)), t;
		}
		getBoundingBox(e) {
			return this.isEmpty() ? (e.makeEmpty(), e) : (e.set(this.center, this.center), e.expandByScalar(this.radius), e);
		}
		applyMatrix4(e) {
			return this.center.applyMatrix4(e), this.radius *= e.getMaxScaleOnAxis(), this;
		}
		translate(e) {
			return this.center.add(e), this;
		}
		expandByPoint(e) {
			if (this.isEmpty()) return this.center.copy(e), this.radius = 0, this;
			_i.subVectors(e, this.center);
			let t = _i.lengthSq();
			if (t > this.radius * this.radius) {
				let e = Math.sqrt(t), n = (e - this.radius) * .5;
				this.center.addScaledVector(_i, n / e), this.radius += n;
			}
			return this;
		}
		union(e) {
			return e.isEmpty() ? this : this.isEmpty() ? (this.copy(e), this) : (this.center.equals(e.center) === !0 ? this.radius = Math.max(this.radius, e.radius) : (vi.subVectors(e.center, this.center).setLength(e.radius), this.expandByPoint(_i.copy(e.center).add(vi)), this.expandByPoint(_i.copy(e.center).sub(vi))), this);
		}
		equals(e) {
			return e.center.equals(this.center) && e.radius === this.radius;
		}
		clone() {
			return new this.constructor().copy(this);
		}
		toJSON() {
			return {
				radius: this.radius,
				center: this.center.toArray()
			};
		}
		fromJSON(e) {
			return this.radius = e.radius, this.center.fromArray(e.center), this;
		}
	}, bi = /*@__PURE__*/ new U(), xi = /*@__PURE__*/ new U(), Si = /*@__PURE__*/ new U(), Ci = /*@__PURE__*/ new U(), wi = /*@__PURE__*/ new U(), Ti = /*@__PURE__*/ new U(), Ei = /*@__PURE__*/ new U(), Di = class {
		constructor(e = new U(), t = new U(0, 0, -1)) {
			this.origin = e, this.direction = t;
		}
		set(e, t) {
			return this.origin.copy(e), this.direction.copy(t), this;
		}
		copy(e) {
			return this.origin.copy(e.origin), this.direction.copy(e.direction), this;
		}
		at(e, t) {
			return t.copy(this.origin).addScaledVector(this.direction, e);
		}
		lookAt(e) {
			return this.direction.copy(e).sub(this.origin).normalize(), this;
		}
		recast(e) {
			return this.origin.copy(this.at(e, bi)), this;
		}
		closestPointToPoint(e, t) {
			t.subVectors(e, this.origin);
			let n = t.dot(this.direction);
			return n < 0 ? t.copy(this.origin) : t.copy(this.origin).addScaledVector(this.direction, n);
		}
		distanceToPoint(e) {
			return Math.sqrt(this.distanceSqToPoint(e));
		}
		distanceSqToPoint(e) {
			let t = bi.subVectors(e, this.origin).dot(this.direction);
			return t < 0 ? this.origin.distanceToSquared(e) : (bi.copy(this.origin).addScaledVector(this.direction, t), bi.distanceToSquared(e));
		}
		distanceSqToSegment(e, t, n, r) {
			xi.copy(e).add(t).multiplyScalar(.5), Si.copy(t).sub(e).normalize(), Ci.copy(this.origin).sub(xi);
			let i = e.distanceTo(t) * .5, a = -this.direction.dot(Si), o = Ci.dot(this.direction), s = -Ci.dot(Si), c = Ci.lengthSq(), l = Math.abs(1 - a * a), u, d, f, p;
			if (l > 0) if (u = a * s - o, d = a * o - s, p = i * l, u >= 0) if (d >= -p) if (d <= p) {
				let e = 1 / l;
				u *= e, d *= e, f = u * (u + a * d + 2 * o) + d * (a * u + d + 2 * s) + c;
			} else d = i, u = Math.max(0, -(a * d + o)), f = -u * u + d * (d + 2 * s) + c;
			else d = -i, u = Math.max(0, -(a * d + o)), f = -u * u + d * (d + 2 * s) + c;
			else d <= -p ? (u = Math.max(0, -(-a * i + o)), d = u > 0 ? -i : Math.min(Math.max(-i, -s), i), f = -u * u + d * (d + 2 * s) + c) : d <= p ? (u = 0, d = Math.min(Math.max(-i, -s), i), f = d * (d + 2 * s) + c) : (u = Math.max(0, -(a * i + o)), d = u > 0 ? i : Math.min(Math.max(-i, -s), i), f = -u * u + d * (d + 2 * s) + c);
			else d = a > 0 ? -i : i, u = Math.max(0, -(a * d + o)), f = -u * u + d * (d + 2 * s) + c;
			return n && n.copy(this.origin).addScaledVector(this.direction, u), r && r.copy(xi).addScaledVector(Si, d), f;
		}
		intersectSphere(e, t) {
			bi.subVectors(e.center, this.origin);
			let n = bi.dot(this.direction), r = bi.dot(bi) - n * n, i = e.radius * e.radius;
			if (r > i) return null;
			let a = Math.sqrt(i - r), o = n - a, s = n + a;
			return s < 0 ? null : o < 0 ? this.at(s, t) : this.at(o, t);
		}
		intersectsSphere(e) {
			return e.radius < 0 ? !1 : this.distanceSqToPoint(e.center) <= e.radius * e.radius;
		}
		distanceToPlane(e) {
			let t = e.normal.dot(this.direction);
			if (t === 0) return e.distanceToPoint(this.origin) === 0 ? 0 : null;
			let n = -(this.origin.dot(e.normal) + e.constant) / t;
			return n >= 0 ? n : null;
		}
		intersectPlane(e, t) {
			let n = this.distanceToPlane(e);
			return n === null ? null : this.at(n, t);
		}
		intersectsPlane(e) {
			let t = e.distanceToPoint(this.origin);
			return t === 0 || e.normal.dot(this.direction) * t < 0;
		}
		intersectBox(e, t) {
			let n, r, i, a, o, s, c = 1 / this.direction.x, l = 1 / this.direction.y, u = 1 / this.direction.z, d = this.origin;
			return c >= 0 ? (n = (e.min.x - d.x) * c, r = (e.max.x - d.x) * c) : (n = (e.max.x - d.x) * c, r = (e.min.x - d.x) * c), l >= 0 ? (i = (e.min.y - d.y) * l, a = (e.max.y - d.y) * l) : (i = (e.max.y - d.y) * l, a = (e.min.y - d.y) * l), n > a || i > r || ((i > n || isNaN(n)) && (n = i), (a < r || isNaN(r)) && (r = a), u >= 0 ? (o = (e.min.z - d.z) * u, s = (e.max.z - d.z) * u) : (o = (e.max.z - d.z) * u, s = (e.min.z - d.z) * u), n > s || o > r) || ((o > n || n !== n) && (n = o), (s < r || r !== r) && (r = s), r < 0) ? null : this.at(n >= 0 ? n : r, t);
		}
		intersectsBox(e) {
			return this.intersectBox(e, bi) !== null;
		}
		intersectTriangle(e, t, n, r, i) {
			wi.subVectors(t, e), Ti.subVectors(n, e), Ei.crossVectors(wi, Ti);
			let a = this.direction.dot(Ei), o;
			if (a > 0) {
				if (r) return null;
				o = 1;
			} else if (a < 0) o = -1, a = -a;
			else return null;
			Ci.subVectors(this.origin, e);
			let s = o * this.direction.dot(Ti.crossVectors(Ci, Ti));
			if (s < 0) return null;
			let c = o * this.direction.dot(wi.cross(Ci));
			if (c < 0 || s + c > a) return null;
			let l = -o * Ci.dot(Ei);
			return l < 0 ? null : this.at(l / a, i);
		}
		applyMatrix4(e) {
			return this.origin.applyMatrix4(e), this.direction.transformDirection(e), this;
		}
		equals(e) {
			return e.origin.equals(this.origin) && e.direction.equals(this.direction);
		}
		clone() {
			return new this.constructor().copy(this);
		}
	}, K = class e {
		constructor(t, n, r, i, a, o, s, c, l, u, d, f, p, m, h, g) {
			e.prototype.isMatrix4 = !0, this.elements = [
				1,
				0,
				0,
				0,
				0,
				1,
				0,
				0,
				0,
				0,
				1,
				0,
				0,
				0,
				0,
				1
			], t !== void 0 && this.set(t, n, r, i, a, o, s, c, l, u, d, f, p, m, h, g);
		}
		set(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h) {
			let g = this.elements;
			return g[0] = e, g[4] = t, g[8] = n, g[12] = r, g[1] = i, g[5] = a, g[9] = o, g[13] = s, g[2] = c, g[6] = l, g[10] = u, g[14] = d, g[3] = f, g[7] = p, g[11] = m, g[15] = h, this;
		}
		identity() {
			return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
		}
		clone() {
			return new e().fromArray(this.elements);
		}
		copy(e) {
			let t = this.elements, n = e.elements;
			return t[0] = n[0], t[1] = n[1], t[2] = n[2], t[3] = n[3], t[4] = n[4], t[5] = n[5], t[6] = n[6], t[7] = n[7], t[8] = n[8], t[9] = n[9], t[10] = n[10], t[11] = n[11], t[12] = n[12], t[13] = n[13], t[14] = n[14], t[15] = n[15], this;
		}
		copyPosition(e) {
			let t = this.elements, n = e.elements;
			return t[12] = n[12], t[13] = n[13], t[14] = n[14], this;
		}
		setFromMatrix3(e) {
			let t = e.elements;
			return this.set(t[0], t[3], t[6], 0, t[1], t[4], t[7], 0, t[2], t[5], t[8], 0, 0, 0, 0, 1), this;
		}
		extractBasis(e, t, n) {
			return e.setFromMatrixColumn(this, 0), t.setFromMatrixColumn(this, 1), n.setFromMatrixColumn(this, 2), this;
		}
		makeBasis(e, t, n) {
			return this.set(e.x, t.x, n.x, 0, e.y, t.y, n.y, 0, e.z, t.z, n.z, 0, 0, 0, 0, 1), this;
		}
		extractRotation(e) {
			let t = this.elements, n = e.elements, r = 1 / Oi.setFromMatrixColumn(e, 0).length(), i = 1 / Oi.setFromMatrixColumn(e, 1).length(), a = 1 / Oi.setFromMatrixColumn(e, 2).length();
			return t[0] = n[0] * r, t[1] = n[1] * r, t[2] = n[2] * r, t[3] = 0, t[4] = n[4] * i, t[5] = n[5] * i, t[6] = n[6] * i, t[7] = 0, t[8] = n[8] * a, t[9] = n[9] * a, t[10] = n[10] * a, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
		}
		makeRotationFromEuler(e) {
			let t = this.elements, n = e.x, r = e.y, i = e.z, a = Math.cos(n), o = Math.sin(n), s = Math.cos(r), c = Math.sin(r), l = Math.cos(i), u = Math.sin(i);
			if (e.order === "XYZ") {
				let e = a * l, n = a * u, r = o * l, i = o * u;
				t[0] = s * l, t[4] = -s * u, t[8] = c, t[1] = n + r * c, t[5] = e - i * c, t[9] = -o * s, t[2] = i - e * c, t[6] = r + n * c, t[10] = a * s;
			} else if (e.order === "YXZ") {
				let e = s * l, n = s * u, r = c * l, i = c * u;
				t[0] = e + i * o, t[4] = r * o - n, t[8] = a * c, t[1] = a * u, t[5] = a * l, t[9] = -o, t[2] = n * o - r, t[6] = i + e * o, t[10] = a * s;
			} else if (e.order === "ZXY") {
				let e = s * l, n = s * u, r = c * l, i = c * u;
				t[0] = e - i * o, t[4] = -a * u, t[8] = r + n * o, t[1] = n + r * o, t[5] = a * l, t[9] = i - e * o, t[2] = -a * c, t[6] = o, t[10] = a * s;
			} else if (e.order === "ZYX") {
				let e = a * l, n = a * u, r = o * l, i = o * u;
				t[0] = s * l, t[4] = r * c - n, t[8] = e * c + i, t[1] = s * u, t[5] = i * c + e, t[9] = n * c - r, t[2] = -c, t[6] = o * s, t[10] = a * s;
			} else if (e.order === "YZX") {
				let e = a * s, n = a * c, r = o * s, i = o * c;
				t[0] = s * l, t[4] = i - e * u, t[8] = r * u + n, t[1] = u, t[5] = a * l, t[9] = -o * l, t[2] = -c * l, t[6] = n * u + r, t[10] = e - i * u;
			} else if (e.order === "XZY") {
				let e = a * s, n = a * c, r = o * s, i = o * c;
				t[0] = s * l, t[4] = -u, t[8] = c * l, t[1] = e * u + i, t[5] = a * l, t[9] = n * u - r, t[2] = r * u - n, t[6] = o * l, t[10] = i * u + e;
			}
			return t[3] = 0, t[7] = 0, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
		}
		makeRotationFromQuaternion(e) {
			return this.compose(Ai, e, ji);
		}
		lookAt(e, t, n) {
			let r = this.elements;
			return Pi.subVectors(e, t), Pi.lengthSq() === 0 && (Pi.z = 1), Pi.normalize(), Mi.crossVectors(n, Pi), Mi.lengthSq() === 0 && (Math.abs(n.z) === 1 ? Pi.x += 1e-4 : Pi.z += 1e-4, Pi.normalize(), Mi.crossVectors(n, Pi)), Mi.normalize(), Ni.crossVectors(Pi, Mi), r[0] = Mi.x, r[4] = Ni.x, r[8] = Pi.x, r[1] = Mi.y, r[5] = Ni.y, r[9] = Pi.y, r[2] = Mi.z, r[6] = Ni.z, r[10] = Pi.z, this;
		}
		multiply(e) {
			return this.multiplyMatrices(this, e);
		}
		premultiply(e) {
			return this.multiplyMatrices(e, this);
		}
		multiplyMatrices(e, t) {
			let n = e.elements, r = t.elements, i = this.elements, a = n[0], o = n[4], s = n[8], c = n[12], l = n[1], u = n[5], d = n[9], f = n[13], p = n[2], m = n[6], h = n[10], g = n[14], _ = n[3], v = n[7], y = n[11], b = n[15], x = r[0], S = r[4], C = r[8], w = r[12], T = r[1], E = r[5], D = r[9], O = r[13], k = r[2], A = r[6], ee = r[10], te = r[14], j = r[3], M = r[7], N = r[11], ne = r[15];
			return i[0] = a * x + o * T + s * k + c * j, i[4] = a * S + o * E + s * A + c * M, i[8] = a * C + o * D + s * ee + c * N, i[12] = a * w + o * O + s * te + c * ne, i[1] = l * x + u * T + d * k + f * j, i[5] = l * S + u * E + d * A + f * M, i[9] = l * C + u * D + d * ee + f * N, i[13] = l * w + u * O + d * te + f * ne, i[2] = p * x + m * T + h * k + g * j, i[6] = p * S + m * E + h * A + g * M, i[10] = p * C + m * D + h * ee + g * N, i[14] = p * w + m * O + h * te + g * ne, i[3] = _ * x + v * T + y * k + b * j, i[7] = _ * S + v * E + y * A + b * M, i[11] = _ * C + v * D + y * ee + b * N, i[15] = _ * w + v * O + y * te + b * ne, this;
		}
		multiplyScalar(e) {
			let t = this.elements;
			return t[0] *= e, t[4] *= e, t[8] *= e, t[12] *= e, t[1] *= e, t[5] *= e, t[9] *= e, t[13] *= e, t[2] *= e, t[6] *= e, t[10] *= e, t[14] *= e, t[3] *= e, t[7] *= e, t[11] *= e, t[15] *= e, this;
		}
		determinant() {
			let e = this.elements, t = e[0], n = e[4], r = e[8], i = e[12], a = e[1], o = e[5], s = e[9], c = e[13], l = e[2], u = e[6], d = e[10], f = e[14], p = e[3], m = e[7], h = e[11], g = e[15];
			return p * (+i * s * u - r * c * u - i * o * d + n * c * d + r * o * f - n * s * f) + m * (+t * s * f - t * c * d + i * a * d - r * a * f + r * c * l - i * s * l) + h * (+t * c * u - t * o * f - i * a * u + n * a * f + i * o * l - n * c * l) + g * (-r * o * l - t * s * u + t * o * d + r * a * u - n * a * d + n * s * l);
		}
		transpose() {
			let e = this.elements, t;
			return t = e[1], e[1] = e[4], e[4] = t, t = e[2], e[2] = e[8], e[8] = t, t = e[6], e[6] = e[9], e[9] = t, t = e[3], e[3] = e[12], e[12] = t, t = e[7], e[7] = e[13], e[13] = t, t = e[11], e[11] = e[14], e[14] = t, this;
		}
		setPosition(e, t, n) {
			let r = this.elements;
			return e.isVector3 ? (r[12] = e.x, r[13] = e.y, r[14] = e.z) : (r[12] = e, r[13] = t, r[14] = n), this;
		}
		invert() {
			let e = this.elements, t = e[0], n = e[1], r = e[2], i = e[3], a = e[4], o = e[5], s = e[6], c = e[7], l = e[8], u = e[9], d = e[10], f = e[11], p = e[12], m = e[13], h = e[14], g = e[15], _ = u * h * c - m * d * c + m * s * f - o * h * f - u * s * g + o * d * g, v = p * d * c - l * h * c - p * s * f + a * h * f + l * s * g - a * d * g, y = l * m * c - p * u * c + p * o * f - a * m * f - l * o * g + a * u * g, b = p * u * s - l * m * s - p * o * d + a * m * d + l * o * h - a * u * h, x = t * _ + n * v + r * y + i * b;
			if (x === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
			let S = 1 / x;
			return e[0] = _ * S, e[1] = (m * d * i - u * h * i - m * r * f + n * h * f + u * r * g - n * d * g) * S, e[2] = (o * h * i - m * s * i + m * r * c - n * h * c - o * r * g + n * s * g) * S, e[3] = (u * s * i - o * d * i - u * r * c + n * d * c + o * r * f - n * s * f) * S, e[4] = v * S, e[5] = (l * h * i - p * d * i + p * r * f - t * h * f - l * r * g + t * d * g) * S, e[6] = (p * s * i - a * h * i - p * r * c + t * h * c + a * r * g - t * s * g) * S, e[7] = (a * d * i - l * s * i + l * r * c - t * d * c - a * r * f + t * s * f) * S, e[8] = y * S, e[9] = (p * u * i - l * m * i - p * n * f + t * m * f + l * n * g - t * u * g) * S, e[10] = (a * m * i - p * o * i + p * n * c - t * m * c - a * n * g + t * o * g) * S, e[11] = (l * o * i - a * u * i - l * n * c + t * u * c + a * n * f - t * o * f) * S, e[12] = b * S, e[13] = (l * m * r - p * u * r + p * n * d - t * m * d - l * n * h + t * u * h) * S, e[14] = (p * o * r - a * m * r - p * n * s + t * m * s + a * n * h - t * o * h) * S, e[15] = (a * u * r - l * o * r + l * n * s - t * u * s - a * n * d + t * o * d) * S, this;
		}
		scale(e) {
			let t = this.elements, n = e.x, r = e.y, i = e.z;
			return t[0] *= n, t[4] *= r, t[8] *= i, t[1] *= n, t[5] *= r, t[9] *= i, t[2] *= n, t[6] *= r, t[10] *= i, t[3] *= n, t[7] *= r, t[11] *= i, this;
		}
		getMaxScaleOnAxis() {
			let e = this.elements, t = e[0] * e[0] + e[1] * e[1] + e[2] * e[2], n = e[4] * e[4] + e[5] * e[5] + e[6] * e[6], r = e[8] * e[8] + e[9] * e[9] + e[10] * e[10];
			return Math.sqrt(Math.max(t, n, r));
		}
		makeTranslation(e, t, n) {
			return e.isVector3 ? this.set(1, 0, 0, e.x, 0, 1, 0, e.y, 0, 0, 1, e.z, 0, 0, 0, 1) : this.set(1, 0, 0, e, 0, 1, 0, t, 0, 0, 1, n, 0, 0, 0, 1), this;
		}
		makeRotationX(e) {
			let t = Math.cos(e), n = Math.sin(e);
			return this.set(1, 0, 0, 0, 0, t, -n, 0, 0, n, t, 0, 0, 0, 0, 1), this;
		}
		makeRotationY(e) {
			let t = Math.cos(e), n = Math.sin(e);
			return this.set(t, 0, n, 0, 0, 1, 0, 0, -n, 0, t, 0, 0, 0, 0, 1), this;
		}
		makeRotationZ(e) {
			let t = Math.cos(e), n = Math.sin(e);
			return this.set(t, -n, 0, 0, n, t, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
		}
		makeRotationAxis(e, t) {
			let n = Math.cos(t), r = Math.sin(t), i = 1 - n, a = e.x, o = e.y, s = e.z, c = i * a, l = i * o;
			return this.set(c * a + n, c * o - r * s, c * s + r * o, 0, c * o + r * s, l * o + n, l * s - r * a, 0, c * s - r * o, l * s + r * a, i * s * s + n, 0, 0, 0, 0, 1), this;
		}
		makeScale(e, t, n) {
			return this.set(e, 0, 0, 0, 0, t, 0, 0, 0, 0, n, 0, 0, 0, 0, 1), this;
		}
		makeShear(e, t, n, r, i, a) {
			return this.set(1, n, i, 0, e, 1, a, 0, t, r, 1, 0, 0, 0, 0, 1), this;
		}
		compose(e, t, n) {
			let r = this.elements, i = t._x, a = t._y, o = t._z, s = t._w, c = i + i, l = a + a, u = o + o, d = i * c, f = i * l, p = i * u, m = a * l, h = a * u, g = o * u, _ = s * c, v = s * l, y = s * u, b = n.x, x = n.y, S = n.z;
			return r[0] = (1 - (m + g)) * b, r[1] = (f + y) * b, r[2] = (p - v) * b, r[3] = 0, r[4] = (f - y) * x, r[5] = (1 - (d + g)) * x, r[6] = (h + _) * x, r[7] = 0, r[8] = (p + v) * S, r[9] = (h - _) * S, r[10] = (1 - (d + m)) * S, r[11] = 0, r[12] = e.x, r[13] = e.y, r[14] = e.z, r[15] = 1, this;
		}
		decompose(e, t, n) {
			let r = this.elements, i = Oi.set(r[0], r[1], r[2]).length(), a = Oi.set(r[4], r[5], r[6]).length(), o = Oi.set(r[8], r[9], r[10]).length();
			this.determinant() < 0 && (i = -i), e.x = r[12], e.y = r[13], e.z = r[14], ki.copy(this);
			let s = 1 / i, c = 1 / a, l = 1 / o;
			return ki.elements[0] *= s, ki.elements[1] *= s, ki.elements[2] *= s, ki.elements[4] *= c, ki.elements[5] *= c, ki.elements[6] *= c, ki.elements[8] *= l, ki.elements[9] *= l, ki.elements[10] *= l, t.setFromRotationMatrix(ki), n.x = i, n.y = a, n.z = o, this;
		}
		makePerspective(e, t, n, r, i, a, o = kr, s = !1) {
			let c = this.elements, l = 2 * i / (t - e), u = 2 * i / (n - r), d = (t + e) / (t - e), f = (n + r) / (n - r), p, m;
			if (s) p = i / (a - i), m = a * i / (a - i);
			else if (o === 2e3) p = -(a + i) / (a - i), m = -2 * a * i / (a - i);
			else if (o === 2001) p = -a / (a - i), m = -a * i / (a - i);
			else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + o);
			return c[0] = l, c[4] = 0, c[8] = d, c[12] = 0, c[1] = 0, c[5] = u, c[9] = f, c[13] = 0, c[2] = 0, c[6] = 0, c[10] = p, c[14] = m, c[3] = 0, c[7] = 0, c[11] = -1, c[15] = 0, this;
		}
		makeOrthographic(e, t, n, r, i, a, o = kr, s = !1) {
			let c = this.elements, l = 2 / (t - e), u = 2 / (n - r), d = -(t + e) / (t - e), f = -(n + r) / (n - r), p, m;
			if (s) p = 1 / (a - i), m = a / (a - i);
			else if (o === 2e3) p = -2 / (a - i), m = -(a + i) / (a - i);
			else if (o === 2001) p = -1 / (a - i), m = -i / (a - i);
			else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + o);
			return c[0] = l, c[4] = 0, c[8] = 0, c[12] = d, c[1] = 0, c[5] = u, c[9] = 0, c[13] = f, c[2] = 0, c[6] = 0, c[10] = p, c[14] = m, c[3] = 0, c[7] = 0, c[11] = 0, c[15] = 1, this;
		}
		equals(e) {
			let t = this.elements, n = e.elements;
			for (let e = 0; e < 16; e++) if (t[e] !== n[e]) return !1;
			return !0;
		}
		fromArray(e, t = 0) {
			for (let n = 0; n < 16; n++) this.elements[n] = e[n + t];
			return this;
		}
		toArray(e = [], t = 0) {
			let n = this.elements;
			return e[t] = n[0], e[t + 1] = n[1], e[t + 2] = n[2], e[t + 3] = n[3], e[t + 4] = n[4], e[t + 5] = n[5], e[t + 6] = n[6], e[t + 7] = n[7], e[t + 8] = n[8], e[t + 9] = n[9], e[t + 10] = n[10], e[t + 11] = n[11], e[t + 12] = n[12], e[t + 13] = n[13], e[t + 14] = n[14], e[t + 15] = n[15], e;
		}
	}, Oi = /*@__PURE__*/ new U(), ki = /*@__PURE__*/ new K(), Ai = /*@__PURE__*/ new U(0, 0, 0), ji = /*@__PURE__*/ new U(1, 1, 1), Mi = /*@__PURE__*/ new U(), Ni = /*@__PURE__*/ new U(), Pi = /*@__PURE__*/ new U(), Fi = /*@__PURE__*/ new K(), Ii = /*@__PURE__*/ new Rr(), Li = class e {
		constructor(t = 0, n = 0, r = 0, i = e.DEFAULT_ORDER) {
			this.isEuler = !0, this._x = t, this._y = n, this._z = r, this._order = i;
		}
		get x() {
			return this._x;
		}
		set x(e) {
			this._x = e, this._onChangeCallback();
		}
		get y() {
			return this._y;
		}
		set y(e) {
			this._y = e, this._onChangeCallback();
		}
		get z() {
			return this._z;
		}
		set z(e) {
			this._z = e, this._onChangeCallback();
		}
		get order() {
			return this._order;
		}
		set order(e) {
			this._order = e, this._onChangeCallback();
		}
		set(e, t, n, r = this._order) {
			return this._x = e, this._y = t, this._z = n, this._order = r, this._onChangeCallback(), this;
		}
		clone() {
			return new this.constructor(this._x, this._y, this._z, this._order);
		}
		copy(e) {
			return this._x = e._x, this._y = e._y, this._z = e._z, this._order = e._order, this._onChangeCallback(), this;
		}
		setFromRotationMatrix(e, t = this._order, n = !0) {
			let r = e.elements, i = r[0], a = r[4], o = r[8], s = r[1], c = r[5], l = r[9], u = r[2], d = r[6], f = r[10];
			switch (t) {
				case "XYZ":
					this._y = Math.asin(L(o, -1, 1)), Math.abs(o) < .9999999 ? (this._x = Math.atan2(-l, f), this._z = Math.atan2(-a, i)) : (this._x = Math.atan2(d, c), this._z = 0);
					break;
				case "YXZ":
					this._x = Math.asin(-L(l, -1, 1)), Math.abs(l) < .9999999 ? (this._y = Math.atan2(o, f), this._z = Math.atan2(s, c)) : (this._y = Math.atan2(-u, i), this._z = 0);
					break;
				case "ZXY":
					this._x = Math.asin(L(d, -1, 1)), Math.abs(d) < .9999999 ? (this._y = Math.atan2(-u, f), this._z = Math.atan2(-a, c)) : (this._y = 0, this._z = Math.atan2(s, i));
					break;
				case "ZYX":
					this._y = Math.asin(-L(u, -1, 1)), Math.abs(u) < .9999999 ? (this._x = Math.atan2(d, f), this._z = Math.atan2(s, i)) : (this._x = 0, this._z = Math.atan2(-a, c));
					break;
				case "YZX":
					this._z = Math.asin(L(s, -1, 1)), Math.abs(s) < .9999999 ? (this._x = Math.atan2(-l, c), this._y = Math.atan2(-u, i)) : (this._x = 0, this._y = Math.atan2(o, f));
					break;
				case "XZY":
					this._z = Math.asin(-L(a, -1, 1)), Math.abs(a) < .9999999 ? (this._x = Math.atan2(d, c), this._y = Math.atan2(o, i)) : (this._x = Math.atan2(-l, f), this._y = 0);
					break;
				default: F("Euler: .setFromRotationMatrix() encountered an unknown order: " + t);
			}
			return this._order = t, n === !0 && this._onChangeCallback(), this;
		}
		setFromQuaternion(e, t, n) {
			return Fi.makeRotationFromQuaternion(e), this.setFromRotationMatrix(Fi, t, n);
		}
		setFromVector3(e, t = this._order) {
			return this.set(e.x, e.y, e.z, t);
		}
		reorder(e) {
			return Ii.setFromEuler(this), this.setFromQuaternion(Ii, e);
		}
		equals(e) {
			return e._x === this._x && e._y === this._y && e._z === this._z && e._order === this._order;
		}
		fromArray(e) {
			return this._x = e[0], this._y = e[1], this._z = e[2], e[3] !== void 0 && (this._order = e[3]), this._onChangeCallback(), this;
		}
		toArray(e = [], t = 0) {
			return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._order, e;
		}
		_onChange(e) {
			return this._onChangeCallback = e, this;
		}
		_onChangeCallback() {}
		*[Symbol.iterator]() {
			yield this._x, yield this._y, yield this._z, yield this._order;
		}
	}, Li.DEFAULT_ORDER = "XYZ", Ri = class {
		constructor() {
			this.mask = 1;
		}
		set(e) {
			this.mask = (1 << e | 0) >>> 0;
		}
		enable(e) {
			this.mask |= 1 << e | 0;
		}
		enableAll() {
			this.mask = -1;
		}
		toggle(e) {
			this.mask ^= 1 << e | 0;
		}
		disable(e) {
			this.mask &= ~(1 << e | 0);
		}
		disableAll() {
			this.mask = 0;
		}
		test(e) {
			return (this.mask & e.mask) !== 0;
		}
		isEnabled(e) {
			return !!(this.mask & (1 << e | 0));
		}
	}, zi = 0, Bi = /*@__PURE__*/ new U(), Vi = /*@__PURE__*/ new Rr(), Hi = /*@__PURE__*/ new K(), Ui = /*@__PURE__*/ new U(), Wi = /*@__PURE__*/ new U(), Gi = /*@__PURE__*/ new U(), Ki = /*@__PURE__*/ new Rr(), qi = /*@__PURE__*/ new U(1, 0, 0), Ji = /*@__PURE__*/ new U(0, 1, 0), Yi = /*@__PURE__*/ new U(0, 0, 1), Xi = { type: "added" }, Zi = { type: "removed" }, Qi = {
		type: "childadded",
		child: null
	}, $i = {
		type: "childremoved",
		child: null
	}, ea = class e extends Mr {
		constructor() {
			super(), this.isObject3D = !0, Object.defineProperty(this, "id", { value: zi++ }), this.uuid = ve(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = e.DEFAULT_UP.clone();
			let t = new U(), n = new Li(), r = new Rr(), i = new U(1, 1, 1);
			function a() {
				r.setFromEuler(n, !1);
			}
			function o() {
				n.setFromQuaternion(r, void 0, !1);
			}
			n._onChange(a), r._onChange(o), Object.defineProperties(this, {
				position: {
					configurable: !0,
					enumerable: !0,
					value: t
				},
				rotation: {
					configurable: !0,
					enumerable: !0,
					value: n
				},
				quaternion: {
					configurable: !0,
					enumerable: !0,
					value: r
				},
				scale: {
					configurable: !0,
					enumerable: !0,
					value: i
				},
				modelViewMatrix: { value: new K() },
				normalMatrix: { value: new W() }
			}), this.matrix = new K(), this.matrixWorld = new K(), this.matrixAutoUpdate = e.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = !1, this.layers = new Ri(), this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.customDepthMaterial = void 0, this.customDistanceMaterial = void 0, this.userData = {};
		}
		onBeforeShadow() {}
		onAfterShadow() {}
		onBeforeRender() {}
		onAfterRender() {}
		applyMatrix4(e) {
			this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(e), this.matrix.decompose(this.position, this.quaternion, this.scale);
		}
		applyQuaternion(e) {
			return this.quaternion.premultiply(e), this;
		}
		setRotationFromAxisAngle(e, t) {
			this.quaternion.setFromAxisAngle(e, t);
		}
		setRotationFromEuler(e) {
			this.quaternion.setFromEuler(e, !0);
		}
		setRotationFromMatrix(e) {
			this.quaternion.setFromRotationMatrix(e);
		}
		setRotationFromQuaternion(e) {
			this.quaternion.copy(e);
		}
		rotateOnAxis(e, t) {
			return Vi.setFromAxisAngle(e, t), this.quaternion.multiply(Vi), this;
		}
		rotateOnWorldAxis(e, t) {
			return Vi.setFromAxisAngle(e, t), this.quaternion.premultiply(Vi), this;
		}
		rotateX(e) {
			return this.rotateOnAxis(qi, e);
		}
		rotateY(e) {
			return this.rotateOnAxis(Ji, e);
		}
		rotateZ(e) {
			return this.rotateOnAxis(Yi, e);
		}
		translateOnAxis(e, t) {
			return Bi.copy(e).applyQuaternion(this.quaternion), this.position.add(Bi.multiplyScalar(t)), this;
		}
		translateX(e) {
			return this.translateOnAxis(qi, e);
		}
		translateY(e) {
			return this.translateOnAxis(Ji, e);
		}
		translateZ(e) {
			return this.translateOnAxis(Yi, e);
		}
		localToWorld(e) {
			return this.updateWorldMatrix(!0, !1), e.applyMatrix4(this.matrixWorld);
		}
		worldToLocal(e) {
			return this.updateWorldMatrix(!0, !1), e.applyMatrix4(Hi.copy(this.matrixWorld).invert());
		}
		lookAt(e, t, n) {
			e.isVector3 ? Ui.copy(e) : Ui.set(e, t, n);
			let r = this.parent;
			this.updateWorldMatrix(!0, !1), Wi.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? Hi.lookAt(Wi, Ui, this.up) : Hi.lookAt(Ui, Wi, this.up), this.quaternion.setFromRotationMatrix(Hi), r && (Hi.extractRotation(r.matrixWorld), Vi.setFromRotationMatrix(Hi), this.quaternion.premultiply(Vi.invert()));
		}
		add(e) {
			if (arguments.length > 1) {
				for (let e = 0; e < arguments.length; e++) this.add(arguments[e]);
				return this;
			}
			return e === this ? (I("Object3D.add: object can't be added as a child of itself.", e), this) : (e && e.isObject3D ? (e.removeFromParent(), e.parent = this, this.children.push(e), e.dispatchEvent(Xi), Qi.child = e, this.dispatchEvent(Qi), Qi.child = null) : I("Object3D.add: object not an instance of THREE.Object3D.", e), this);
		}
		remove(e) {
			if (arguments.length > 1) {
				for (let e = 0; e < arguments.length; e++) this.remove(arguments[e]);
				return this;
			}
			let t = this.children.indexOf(e);
			return t !== -1 && (e.parent = null, this.children.splice(t, 1), e.dispatchEvent(Zi), $i.child = e, this.dispatchEvent($i), $i.child = null), this;
		}
		removeFromParent() {
			let e = this.parent;
			return e !== null && e.remove(this), this;
		}
		clear() {
			return this.remove(...this.children);
		}
		attach(e) {
			return this.updateWorldMatrix(!0, !1), Hi.copy(this.matrixWorld).invert(), e.parent !== null && (e.parent.updateWorldMatrix(!0, !1), Hi.multiply(e.parent.matrixWorld)), e.applyMatrix4(Hi), e.removeFromParent(), e.parent = this, this.children.push(e), e.updateWorldMatrix(!1, !0), e.dispatchEvent(Xi), Qi.child = e, this.dispatchEvent(Qi), Qi.child = null, this;
		}
		getObjectById(e) {
			return this.getObjectByProperty("id", e);
		}
		getObjectByName(e) {
			return this.getObjectByProperty("name", e);
		}
		getObjectByProperty(e, t) {
			if (this[e] === t) return this;
			for (let n = 0, r = this.children.length; n < r; n++) {
				let r = this.children[n].getObjectByProperty(e, t);
				if (r !== void 0) return r;
			}
		}
		getObjectsByProperty(e, t, n = []) {
			this[e] === t && n.push(this);
			let r = this.children;
			for (let i = 0, a = r.length; i < a; i++) r[i].getObjectsByProperty(e, t, n);
			return n;
		}
		getWorldPosition(e) {
			return this.updateWorldMatrix(!0, !1), e.setFromMatrixPosition(this.matrixWorld);
		}
		getWorldQuaternion(e) {
			return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Wi, e, Gi), e;
		}
		getWorldScale(e) {
			return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Wi, Ki, e), e;
		}
		getWorldDirection(e) {
			this.updateWorldMatrix(!0, !1);
			let t = this.matrixWorld.elements;
			return e.set(t[8], t[9], t[10]).normalize();
		}
		raycast() {}
		traverse(e) {
			e(this);
			let t = this.children;
			for (let n = 0, r = t.length; n < r; n++) t[n].traverse(e);
		}
		traverseVisible(e) {
			if (this.visible === !1) return;
			e(this);
			let t = this.children;
			for (let n = 0, r = t.length; n < r; n++) t[n].traverseVisible(e);
		}
		traverseAncestors(e) {
			let t = this.parent;
			t !== null && (e(t), t.traverseAncestors(e));
		}
		updateMatrix() {
			this.matrix.compose(this.position, this.quaternion, this.scale), this.matrixWorldNeedsUpdate = !0;
		}
		updateMatrixWorld(e) {
			this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || e) && (this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, e = !0);
			let t = this.children;
			for (let n = 0, r = t.length; n < r; n++) t[n].updateMatrixWorld(e);
		}
		updateWorldMatrix(e, t) {
			let n = this.parent;
			if (e === !0 && n !== null && n.updateWorldMatrix(!0, !1), this.matrixAutoUpdate && this.updateMatrix(), this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), t === !0) {
				let e = this.children;
				for (let t = 0, n = e.length; t < n; t++) e[t].updateWorldMatrix(!1, !0);
			}
		}
		toJSON(e) {
			let t = e === void 0 || typeof e == "string", n = {};
			t && (e = {
				geometries: {},
				materials: {},
				textures: {},
				images: {},
				shapes: {},
				skeletons: {},
				animations: {},
				nodes: {}
			}, n.metadata = {
				version: 4.7,
				type: "Object",
				generator: "Object3D.toJSON"
			});
			let r = {};
			r.uuid = this.uuid, r.type = this.type, this.name !== "" && (r.name = this.name), this.castShadow === !0 && (r.castShadow = !0), this.receiveShadow === !0 && (r.receiveShadow = !0), this.visible === !1 && (r.visible = !1), this.frustumCulled === !1 && (r.frustumCulled = !1), this.renderOrder !== 0 && (r.renderOrder = this.renderOrder), Object.keys(this.userData).length > 0 && (r.userData = this.userData), r.layers = this.layers.mask, r.matrix = this.matrix.toArray(), r.up = this.up.toArray(), this.matrixAutoUpdate === !1 && (r.matrixAutoUpdate = !1), this.isInstancedMesh && (r.type = "InstancedMesh", r.count = this.count, r.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (r.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (r.type = "BatchedMesh", r.perObjectFrustumCulled = this.perObjectFrustumCulled, r.sortObjects = this.sortObjects, r.drawRanges = this._drawRanges, r.reservedRanges = this._reservedRanges, r.geometryInfo = this._geometryInfo.map((e) => ({
				...e,
				boundingBox: e.boundingBox ? e.boundingBox.toJSON() : void 0,
				boundingSphere: e.boundingSphere ? e.boundingSphere.toJSON() : void 0
			})), r.instanceInfo = this._instanceInfo.map((e) => ({ ...e })), r.availableInstanceIds = this._availableInstanceIds.slice(), r.availableGeometryIds = this._availableGeometryIds.slice(), r.nextIndexStart = this._nextIndexStart, r.nextVertexStart = this._nextVertexStart, r.geometryCount = this._geometryCount, r.maxInstanceCount = this._maxInstanceCount, r.maxVertexCount = this._maxVertexCount, r.maxIndexCount = this._maxIndexCount, r.geometryInitialized = this._geometryInitialized, r.matricesTexture = this._matricesTexture.toJSON(e), r.indirectTexture = this._indirectTexture.toJSON(e), this._colorsTexture !== null && (r.colorsTexture = this._colorsTexture.toJSON(e)), this.boundingSphere !== null && (r.boundingSphere = this.boundingSphere.toJSON()), this.boundingBox !== null && (r.boundingBox = this.boundingBox.toJSON()));
			function i(t, n) {
				return t[n.uuid] === void 0 && (t[n.uuid] = n.toJSON(e)), n.uuid;
			}
			if (this.isScene) this.background && (this.background.isColor ? r.background = this.background.toJSON() : this.background.isTexture && (r.background = this.background.toJSON(e).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== !0 && (r.environment = this.environment.toJSON(e).uuid);
			else if (this.isMesh || this.isLine || this.isPoints) {
				r.geometry = i(e.geometries, this.geometry);
				let t = this.geometry.parameters;
				if (t !== void 0 && t.shapes !== void 0) {
					let n = t.shapes;
					if (Array.isArray(n)) for (let t = 0, r = n.length; t < r; t++) {
						let r = n[t];
						i(e.shapes, r);
					}
					else i(e.shapes, n);
				}
			}
			if (this.isSkinnedMesh && (r.bindMode = this.bindMode, r.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (i(e.skeletons, this.skeleton), r.skeleton = this.skeleton.uuid)), this.material !== void 0) if (Array.isArray(this.material)) {
				let t = [];
				for (let n = 0, r = this.material.length; n < r; n++) t.push(i(e.materials, this.material[n]));
				r.material = t;
			} else r.material = i(e.materials, this.material);
			if (this.children.length > 0) {
				r.children = [];
				for (let t = 0; t < this.children.length; t++) r.children.push(this.children[t].toJSON(e).object);
			}
			if (this.animations.length > 0) {
				r.animations = [];
				for (let t = 0; t < this.animations.length; t++) {
					let n = this.animations[t];
					r.animations.push(i(e.animations, n));
				}
			}
			if (t) {
				let t = a(e.geometries), r = a(e.materials), i = a(e.textures), o = a(e.images), s = a(e.shapes), c = a(e.skeletons), l = a(e.animations), u = a(e.nodes);
				t.length > 0 && (n.geometries = t), r.length > 0 && (n.materials = r), i.length > 0 && (n.textures = i), o.length > 0 && (n.images = o), s.length > 0 && (n.shapes = s), c.length > 0 && (n.skeletons = c), l.length > 0 && (n.animations = l), u.length > 0 && (n.nodes = u);
			}
			return n.object = r, n;
			function a(e) {
				let t = [];
				for (let n in e) {
					let r = e[n];
					delete r.metadata, t.push(r);
				}
				return t;
			}
		}
		clone(e) {
			return new this.constructor().copy(this, e);
		}
		copy(e, t = !0) {
			if (this.name = e.name, this.up.copy(e.up), this.position.copy(e.position), this.rotation.order = e.rotation.order, this.quaternion.copy(e.quaternion), this.scale.copy(e.scale), this.matrix.copy(e.matrix), this.matrixWorld.copy(e.matrixWorld), this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrixWorldAutoUpdate = e.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = e.matrixWorldNeedsUpdate, this.layers.mask = e.layers.mask, this.visible = e.visible, this.castShadow = e.castShadow, this.receiveShadow = e.receiveShadow, this.frustumCulled = e.frustumCulled, this.renderOrder = e.renderOrder, this.animations = e.animations.slice(), this.userData = JSON.parse(JSON.stringify(e.userData)), t === !0) for (let t = 0; t < e.children.length; t++) {
				let n = e.children[t];
				this.add(n.clone());
			}
			return this;
		}
	}, ea.DEFAULT_UP = /*@__PURE__*/ new U(0, 1, 0), ea.DEFAULT_MATRIX_AUTO_UPDATE = !0, ea.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0, ta = /*@__PURE__*/ new U(), na = /*@__PURE__*/ new U(), ra = /*@__PURE__*/ new U(), ia = /*@__PURE__*/ new U(), aa = /*@__PURE__*/ new U(), oa = /*@__PURE__*/ new U(), sa = /*@__PURE__*/ new U(), ca = /*@__PURE__*/ new U(), la = /*@__PURE__*/ new U(), ua = /*@__PURE__*/ new U(), da = /*@__PURE__*/ new Zr(), fa = /*@__PURE__*/ new Zr(), pa = /*@__PURE__*/ new Zr(), ma = class e {
		constructor(e = new U(), t = new U(), n = new U()) {
			this.a = e, this.b = t, this.c = n;
		}
		static getNormal(e, t, n, r) {
			r.subVectors(n, t), ta.subVectors(e, t), r.cross(ta);
			let i = r.lengthSq();
			return i > 0 ? r.multiplyScalar(1 / Math.sqrt(i)) : r.set(0, 0, 0);
		}
		static getBarycoord(e, t, n, r, i) {
			ta.subVectors(r, t), na.subVectors(n, t), ra.subVectors(e, t);
			let a = ta.dot(ta), o = ta.dot(na), s = ta.dot(ra), c = na.dot(na), l = na.dot(ra), u = a * c - o * o;
			if (u === 0) return i.set(0, 0, 0), null;
			let d = 1 / u, f = (c * s - o * l) * d, p = (a * l - o * s) * d;
			return i.set(1 - f - p, p, f);
		}
		static containsPoint(e, t, n, r) {
			return this.getBarycoord(e, t, n, r, ia) !== null && ia.x >= 0 && ia.y >= 0 && ia.x + ia.y <= 1;
		}
		static getInterpolation(e, t, n, r, i, a, o, s) {
			return this.getBarycoord(e, t, n, r, ia) === null ? (s.x = 0, s.y = 0, "z" in s && (s.z = 0), "w" in s && (s.w = 0), null) : (s.setScalar(0), s.addScaledVector(i, ia.x), s.addScaledVector(a, ia.y), s.addScaledVector(o, ia.z), s);
		}
		static getInterpolatedAttribute(e, t, n, r, i, a) {
			return da.setScalar(0), fa.setScalar(0), pa.setScalar(0), da.fromBufferAttribute(e, t), fa.fromBufferAttribute(e, n), pa.fromBufferAttribute(e, r), a.setScalar(0), a.addScaledVector(da, i.x), a.addScaledVector(fa, i.y), a.addScaledVector(pa, i.z), a;
		}
		static isFrontFacing(e, t, n, r) {
			return ta.subVectors(n, t), na.subVectors(e, t), ta.cross(na).dot(r) < 0;
		}
		set(e, t, n) {
			return this.a.copy(e), this.b.copy(t), this.c.copy(n), this;
		}
		setFromPointsAndIndices(e, t, n, r) {
			return this.a.copy(e[t]), this.b.copy(e[n]), this.c.copy(e[r]), this;
		}
		setFromAttributeAndIndices(e, t, n, r) {
			return this.a.fromBufferAttribute(e, t), this.b.fromBufferAttribute(e, n), this.c.fromBufferAttribute(e, r), this;
		}
		clone() {
			return new this.constructor().copy(this);
		}
		copy(e) {
			return this.a.copy(e.a), this.b.copy(e.b), this.c.copy(e.c), this;
		}
		getArea() {
			return ta.subVectors(this.c, this.b), na.subVectors(this.a, this.b), ta.cross(na).length() * .5;
		}
		getMidpoint(e) {
			return e.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
		}
		getNormal(t) {
			return e.getNormal(this.a, this.b, this.c, t);
		}
		getPlane(e) {
			return e.setFromCoplanarPoints(this.a, this.b, this.c);
		}
		getBarycoord(t, n) {
			return e.getBarycoord(t, this.a, this.b, this.c, n);
		}
		getInterpolation(t, n, r, i, a) {
			return e.getInterpolation(t, this.a, this.b, this.c, n, r, i, a);
		}
		containsPoint(t) {
			return e.containsPoint(t, this.a, this.b, this.c);
		}
		isFrontFacing(t) {
			return e.isFrontFacing(this.a, this.b, this.c, t);
		}
		intersectsBox(e) {
			return e.intersectsTriangle(this);
		}
		closestPointToPoint(e, t) {
			let n = this.a, r = this.b, i = this.c, a, o;
			aa.subVectors(r, n), oa.subVectors(i, n), ca.subVectors(e, n);
			let s = aa.dot(ca), c = oa.dot(ca);
			if (s <= 0 && c <= 0) return t.copy(n);
			la.subVectors(e, r);
			let l = aa.dot(la), u = oa.dot(la);
			if (l >= 0 && u <= l) return t.copy(r);
			let d = s * u - l * c;
			if (d <= 0 && s >= 0 && l <= 0) return a = s / (s - l), t.copy(n).addScaledVector(aa, a);
			ua.subVectors(e, i);
			let f = aa.dot(ua), p = oa.dot(ua);
			if (p >= 0 && f <= p) return t.copy(i);
			let m = f * c - s * p;
			if (m <= 0 && c >= 0 && p <= 0) return o = c / (c - p), t.copy(n).addScaledVector(oa, o);
			let h = l * p - f * u;
			if (h <= 0 && u - l >= 0 && f - p >= 0) return sa.subVectors(i, r), o = (u - l) / (u - l + (f - p)), t.copy(r).addScaledVector(sa, o);
			let g = 1 / (h + m + d);
			return a = m * g, o = d * g, t.copy(n).addScaledVector(aa, a).addScaledVector(oa, o);
		}
		equals(e) {
			return e.a.equals(this.a) && e.b.equals(this.b) && e.c.equals(this.c);
		}
	}, ha = {
		aliceblue: 15792383,
		antiquewhite: 16444375,
		aqua: 65535,
		aquamarine: 8388564,
		azure: 15794175,
		beige: 16119260,
		bisque: 16770244,
		black: 0,
		blanchedalmond: 16772045,
		blue: 255,
		blueviolet: 9055202,
		brown: 10824234,
		burlywood: 14596231,
		cadetblue: 6266528,
		chartreuse: 8388352,
		chocolate: 13789470,
		coral: 16744272,
		cornflowerblue: 6591981,
		cornsilk: 16775388,
		crimson: 14423100,
		cyan: 65535,
		darkblue: 139,
		darkcyan: 35723,
		darkgoldenrod: 12092939,
		darkgray: 11119017,
		darkgreen: 25600,
		darkgrey: 11119017,
		darkkhaki: 12433259,
		darkmagenta: 9109643,
		darkolivegreen: 5597999,
		darkorange: 16747520,
		darkorchid: 10040012,
		darkred: 9109504,
		darksalmon: 15308410,
		darkseagreen: 9419919,
		darkslateblue: 4734347,
		darkslategray: 3100495,
		darkslategrey: 3100495,
		darkturquoise: 52945,
		darkviolet: 9699539,
		deeppink: 16716947,
		deepskyblue: 49151,
		dimgray: 6908265,
		dimgrey: 6908265,
		dodgerblue: 2003199,
		firebrick: 11674146,
		floralwhite: 16775920,
		forestgreen: 2263842,
		fuchsia: 16711935,
		gainsboro: 14474460,
		ghostwhite: 16316671,
		gold: 16766720,
		goldenrod: 14329120,
		gray: 8421504,
		green: 32768,
		greenyellow: 11403055,
		grey: 8421504,
		honeydew: 15794160,
		hotpink: 16738740,
		indianred: 13458524,
		indigo: 4915330,
		ivory: 16777200,
		khaki: 15787660,
		lavender: 15132410,
		lavenderblush: 16773365,
		lawngreen: 8190976,
		lemonchiffon: 16775885,
		lightblue: 11393254,
		lightcoral: 15761536,
		lightcyan: 14745599,
		lightgoldenrodyellow: 16448210,
		lightgray: 13882323,
		lightgreen: 9498256,
		lightgrey: 13882323,
		lightpink: 16758465,
		lightsalmon: 16752762,
		lightseagreen: 2142890,
		lightskyblue: 8900346,
		lightslategray: 7833753,
		lightslategrey: 7833753,
		lightsteelblue: 11584734,
		lightyellow: 16777184,
		lime: 65280,
		limegreen: 3329330,
		linen: 16445670,
		magenta: 16711935,
		maroon: 8388608,
		mediumaquamarine: 6737322,
		mediumblue: 205,
		mediumorchid: 12211667,
		mediumpurple: 9662683,
		mediumseagreen: 3978097,
		mediumslateblue: 8087790,
		mediumspringgreen: 64154,
		mediumturquoise: 4772300,
		mediumvioletred: 13047173,
		midnightblue: 1644912,
		mintcream: 16121850,
		mistyrose: 16770273,
		moccasin: 16770229,
		navajowhite: 16768685,
		navy: 128,
		oldlace: 16643558,
		olive: 8421376,
		olivedrab: 7048739,
		orange: 16753920,
		orangered: 16729344,
		orchid: 14315734,
		palegoldenrod: 15657130,
		palegreen: 10025880,
		paleturquoise: 11529966,
		palevioletred: 14381203,
		papayawhip: 16773077,
		peachpuff: 16767673,
		peru: 13468991,
		pink: 16761035,
		plum: 14524637,
		powderblue: 11591910,
		purple: 8388736,
		rebeccapurple: 6697881,
		red: 16711680,
		rosybrown: 12357519,
		royalblue: 4286945,
		saddlebrown: 9127187,
		salmon: 16416882,
		sandybrown: 16032864,
		seagreen: 3050327,
		seashell: 16774638,
		sienna: 10506797,
		silver: 12632256,
		skyblue: 8900331,
		slateblue: 6970061,
		slategray: 7372944,
		slategrey: 7372944,
		snow: 16775930,
		springgreen: 65407,
		steelblue: 4620980,
		tan: 13808780,
		teal: 32896,
		thistle: 14204888,
		tomato: 16737095,
		turquoise: 4251856,
		violet: 15631086,
		wheat: 16113331,
		white: 16777215,
		whitesmoke: 16119285,
		yellow: 16776960,
		yellowgreen: 10145074
	}, ga = {
		h: 0,
		s: 0,
		l: 0
	}, _a = {
		h: 0,
		s: 0,
		l: 0
	}, q = class {
		constructor(e, t, n) {
			return this.isColor = !0, this.r = 1, this.g = 1, this.b = 1, this.set(e, t, n);
		}
		set(e, t, n) {
			if (t === void 0 && n === void 0) {
				let t = e;
				t && t.isColor ? this.copy(t) : typeof t == "number" ? this.setHex(t) : typeof t == "string" && this.setStyle(t);
			} else this.setRGB(e, t, n);
			return this;
		}
		setScalar(e) {
			return this.r = e, this.g = e, this.b = e, this;
		}
		setHex(e, t = Cr) {
			return e = Math.floor(e), this.r = (e >> 16 & 255) / 255, this.g = (e >> 8 & 255) / 255, this.b = (e & 255) / 255, G.colorSpaceToWorking(this, t), this;
		}
		setRGB(e, t, n, r = G.workingColorSpace) {
			return this.r = e, this.g = t, this.b = n, G.colorSpaceToWorking(this, r), this;
		}
		setHSL(e, t, n, r = G.workingColorSpace) {
			if (e = ye(e, 1), t = L(t, 0, 1), n = L(n, 0, 1), t === 0) this.r = this.g = this.b = n;
			else {
				let r = n <= .5 ? n * (1 + t) : n + t - n * t, i = 2 * n - r;
				this.r = Be(i, r, e + 1 / 3), this.g = Be(i, r, e), this.b = Be(i, r, e - 1 / 3);
			}
			return G.colorSpaceToWorking(this, r), this;
		}
		setStyle(e, t = Cr) {
			function n(t) {
				t !== void 0 && parseFloat(t) < 1 && F("Color: Alpha component of " + e + " will be ignored.");
			}
			let r;
			if (r = /^(\w+)\(([^\)]*)\)/.exec(e)) {
				let i, a = r[1], o = r[2];
				switch (a) {
					case "rgb":
					case "rgba":
						if (i = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)) return n(i[4]), this.setRGB(Math.min(255, parseInt(i[1], 10)) / 255, Math.min(255, parseInt(i[2], 10)) / 255, Math.min(255, parseInt(i[3], 10)) / 255, t);
						if (i = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)) return n(i[4]), this.setRGB(Math.min(100, parseInt(i[1], 10)) / 100, Math.min(100, parseInt(i[2], 10)) / 100, Math.min(100, parseInt(i[3], 10)) / 100, t);
						break;
					case "hsl":
					case "hsla":
						if (i = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)) return n(i[4]), this.setHSL(parseFloat(i[1]) / 360, parseFloat(i[2]) / 100, parseFloat(i[3]) / 100, t);
						break;
					default: F("Color: Unknown color model " + e);
				}
			} else if (r = /^\#([A-Fa-f\d]+)$/.exec(e)) {
				let n = r[1], i = n.length;
				if (i === 3) return this.setRGB(parseInt(n.charAt(0), 16) / 15, parseInt(n.charAt(1), 16) / 15, parseInt(n.charAt(2), 16) / 15, t);
				if (i === 6) return this.setHex(parseInt(n, 16), t);
				F("Color: Invalid hex color " + e);
			} else if (e && e.length > 0) return this.setColorName(e, t);
			return this;
		}
		setColorName(e, t = Cr) {
			let n = ha[e.toLowerCase()];
			return n === void 0 ? F("Color: Unknown color " + e) : this.setHex(n, t), this;
		}
		clone() {
			return new this.constructor(this.r, this.g, this.b);
		}
		copy(e) {
			return this.r = e.r, this.g = e.g, this.b = e.b, this;
		}
		copySRGBToLinear(e) {
			return this.r = Ie(e.r), this.g = Ie(e.g), this.b = Ie(e.b), this;
		}
		copyLinearToSRGB(e) {
			return this.r = Le(e.r), this.g = Le(e.g), this.b = Le(e.b), this;
		}
		convertSRGBToLinear() {
			return this.copySRGBToLinear(this), this;
		}
		convertLinearToSRGB() {
			return this.copyLinearToSRGB(this), this;
		}
		getHex(e = Cr) {
			return G.workingToColorSpace(va.copy(this), e), Math.round(L(va.r * 255, 0, 255)) * 65536 + Math.round(L(va.g * 255, 0, 255)) * 256 + Math.round(L(va.b * 255, 0, 255));
		}
		getHexString(e = Cr) {
			return ("000000" + this.getHex(e).toString(16)).slice(-6);
		}
		getHSL(e, t = G.workingColorSpace) {
			G.workingToColorSpace(va.copy(this), t);
			let n = va.r, r = va.g, i = va.b, a = Math.max(n, r, i), o = Math.min(n, r, i), s, c, l = (o + a) / 2;
			if (o === a) s = 0, c = 0;
			else {
				let e = a - o;
				switch (c = l <= .5 ? e / (a + o) : e / (2 - a - o), a) {
					case n:
						s = (r - i) / e + (r < i ? 6 : 0);
						break;
					case r:
						s = (i - n) / e + 2;
						break;
					case i: s = (n - r) / e + 4;
				}
				s /= 6;
			}
			return e.h = s, e.s = c, e.l = l, e;
		}
		getRGB(e, t = G.workingColorSpace) {
			return G.workingToColorSpace(va.copy(this), t), e.r = va.r, e.g = va.g, e.b = va.b, e;
		}
		getStyle(e = Cr) {
			G.workingToColorSpace(va.copy(this), e);
			let t = va.r, n = va.g, r = va.b;
			return e === "srgb" ? `rgb(${Math.round(t * 255)},${Math.round(n * 255)},${Math.round(r * 255)})` : `color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`;
		}
		offsetHSL(e, t, n) {
			return this.getHSL(ga), this.setHSL(ga.h + e, ga.s + t, ga.l + n);
		}
		add(e) {
			return this.r += e.r, this.g += e.g, this.b += e.b, this;
		}
		addColors(e, t) {
			return this.r = e.r + t.r, this.g = e.g + t.g, this.b = e.b + t.b, this;
		}
		addScalar(e) {
			return this.r += e, this.g += e, this.b += e, this;
		}
		sub(e) {
			return this.r = Math.max(0, this.r - e.r), this.g = Math.max(0, this.g - e.g), this.b = Math.max(0, this.b - e.b), this;
		}
		multiply(e) {
			return this.r *= e.r, this.g *= e.g, this.b *= e.b, this;
		}
		multiplyScalar(e) {
			return this.r *= e, this.g *= e, this.b *= e, this;
		}
		lerp(e, t) {
			return this.r += (e.r - this.r) * t, this.g += (e.g - this.g) * t, this.b += (e.b - this.b) * t, this;
		}
		lerpColors(e, t, n) {
			return this.r = e.r + (t.r - e.r) * n, this.g = e.g + (t.g - e.g) * n, this.b = e.b + (t.b - e.b) * n, this;
		}
		lerpHSL(e, t) {
			this.getHSL(ga), e.getHSL(_a);
			let n = R(ga.h, _a.h, t), r = R(ga.s, _a.s, t), i = R(ga.l, _a.l, t);
			return this.setHSL(n, r, i), this;
		}
		setFromVector3(e) {
			return this.r = e.x, this.g = e.y, this.b = e.z, this;
		}
		applyMatrix3(e) {
			let t = this.r, n = this.g, r = this.b, i = e.elements;
			return this.r = i[0] * t + i[3] * n + i[6] * r, this.g = i[1] * t + i[4] * n + i[7] * r, this.b = i[2] * t + i[5] * n + i[8] * r, this;
		}
		equals(e) {
			return e.r === this.r && e.g === this.g && e.b === this.b;
		}
		fromArray(e, t = 0) {
			return this.r = e[t], this.g = e[t + 1], this.b = e[t + 2], this;
		}
		toArray(e = [], t = 0) {
			return e[t] = this.r, e[t + 1] = this.g, e[t + 2] = this.b, e;
		}
		fromBufferAttribute(e, t) {
			return this.r = e.getX(t), this.g = e.getY(t), this.b = e.getZ(t), this;
		}
		toJSON() {
			return this.getHex();
		}
		*[Symbol.iterator]() {
			yield this.r, yield this.g, yield this.b;
		}
	}, va = /*@__PURE__*/ new q(), q.NAMES = ha, ya = 0, ba = class extends Mr {
		constructor() {
			super(), this.isMaterial = !0, Object.defineProperty(this, "id", { value: ya++ }), this.uuid = ve(), this.name = "", this.type = "Material", this.blending = 1, this.side = 0, this.vertexColors = !1, this.opacity = 1, this.transparent = !1, this.alphaHash = !1, this.blendSrc = 204, this.blendDst = 205, this.blendEquation = 100, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new q(0, 0, 0), this.blendAlpha = 0, this.depthFunc = 3, this.depthTest = !0, this.depthWrite = !0, this.stencilWriteMask = 255, this.stencilFunc = 519, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = Dr, this.stencilZFail = Dr, this.stencilZPass = Dr, this.stencilWrite = !1, this.clippingPlanes = null, this.clipIntersection = !1, this.clipShadows = !1, this.shadowSide = null, this.colorWrite = !0, this.precision = null, this.polygonOffset = !1, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = !1, this.alphaToCoverage = !1, this.premultipliedAlpha = !1, this.forceSinglePass = !1, this.allowOverride = !0, this.visible = !0, this.toneMapped = !0, this.userData = {}, this.version = 0, this._alphaTest = 0;
		}
		get alphaTest() {
			return this._alphaTest;
		}
		set alphaTest(e) {
			this._alphaTest > 0 != e > 0 && this.version++, this._alphaTest = e;
		}
		onBeforeRender() {}
		onBeforeCompile() {}
		customProgramCacheKey() {
			return this.onBeforeCompile.toString();
		}
		setValues(e) {
			if (e !== void 0) for (let t in e) {
				let n = e[t];
				if (n === void 0) {
					F(`Material: parameter '${t}' has value of undefined.`);
					continue;
				}
				let r = this[t];
				if (r === void 0) {
					F(`Material: '${t}' is not a property of THREE.${this.type}.`);
					continue;
				}
				r && r.isColor ? r.set(n) : r && r.isVector3 && n && n.isVector3 ? r.copy(n) : this[t] = n;
			}
		}
		toJSON(e) {
			let t = e === void 0 || typeof e == "string";
			t && (e = {
				textures: {},
				images: {}
			});
			let n = { metadata: {
				version: 4.7,
				type: "Material",
				generator: "Material.toJSON"
			} };
			n.uuid = this.uuid, n.type = this.type, this.name !== "" && (n.name = this.name), this.color && this.color.isColor && (n.color = this.color.getHex()), this.roughness !== void 0 && (n.roughness = this.roughness), this.metalness !== void 0 && (n.metalness = this.metalness), this.sheen !== void 0 && (n.sheen = this.sheen), this.sheenColor && this.sheenColor.isColor && (n.sheenColor = this.sheenColor.getHex()), this.sheenRoughness !== void 0 && (n.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (n.emissive = this.emissive.getHex()), this.emissiveIntensity !== void 0 && this.emissiveIntensity !== 1 && (n.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (n.specular = this.specular.getHex()), this.specularIntensity !== void 0 && (n.specularIntensity = this.specularIntensity), this.specularColor && this.specularColor.isColor && (n.specularColor = this.specularColor.getHex()), this.shininess !== void 0 && (n.shininess = this.shininess), this.clearcoat !== void 0 && (n.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (n.clearcoatRoughness = this.clearcoatRoughness), this.clearcoatMap && this.clearcoatMap.isTexture && (n.clearcoatMap = this.clearcoatMap.toJSON(e).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (n.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(e).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (n.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(e).uuid, n.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.sheenColorMap && this.sheenColorMap.isTexture && (n.sheenColorMap = this.sheenColorMap.toJSON(e).uuid), this.sheenRoughnessMap && this.sheenRoughnessMap.isTexture && (n.sheenRoughnessMap = this.sheenRoughnessMap.toJSON(e).uuid), this.dispersion !== void 0 && (n.dispersion = this.dispersion), this.iridescence !== void 0 && (n.iridescence = this.iridescence), this.iridescenceIOR !== void 0 && (n.iridescenceIOR = this.iridescenceIOR), this.iridescenceThicknessRange !== void 0 && (n.iridescenceThicknessRange = this.iridescenceThicknessRange), this.iridescenceMap && this.iridescenceMap.isTexture && (n.iridescenceMap = this.iridescenceMap.toJSON(e).uuid), this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (n.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(e).uuid), this.anisotropy !== void 0 && (n.anisotropy = this.anisotropy), this.anisotropyRotation !== void 0 && (n.anisotropyRotation = this.anisotropyRotation), this.anisotropyMap && this.anisotropyMap.isTexture && (n.anisotropyMap = this.anisotropyMap.toJSON(e).uuid), this.map && this.map.isTexture && (n.map = this.map.toJSON(e).uuid), this.matcap && this.matcap.isTexture && (n.matcap = this.matcap.toJSON(e).uuid), this.alphaMap && this.alphaMap.isTexture && (n.alphaMap = this.alphaMap.toJSON(e).uuid), this.lightMap && this.lightMap.isTexture && (n.lightMap = this.lightMap.toJSON(e).uuid, n.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (n.aoMap = this.aoMap.toJSON(e).uuid, n.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (n.bumpMap = this.bumpMap.toJSON(e).uuid, n.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (n.normalMap = this.normalMap.toJSON(e).uuid, n.normalMapType = this.normalMapType, n.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (n.displacementMap = this.displacementMap.toJSON(e).uuid, n.displacementScale = this.displacementScale, n.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (n.roughnessMap = this.roughnessMap.toJSON(e).uuid), this.metalnessMap && this.metalnessMap.isTexture && (n.metalnessMap = this.metalnessMap.toJSON(e).uuid), this.emissiveMap && this.emissiveMap.isTexture && (n.emissiveMap = this.emissiveMap.toJSON(e).uuid), this.specularMap && this.specularMap.isTexture && (n.specularMap = this.specularMap.toJSON(e).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (n.specularIntensityMap = this.specularIntensityMap.toJSON(e).uuid), this.specularColorMap && this.specularColorMap.isTexture && (n.specularColorMap = this.specularColorMap.toJSON(e).uuid), this.envMap && this.envMap.isTexture && (n.envMap = this.envMap.toJSON(e).uuid, this.combine !== void 0 && (n.combine = this.combine)), this.envMapRotation !== void 0 && (n.envMapRotation = this.envMapRotation.toArray()), this.envMapIntensity !== void 0 && (n.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (n.reflectivity = this.reflectivity), this.refractionRatio !== void 0 && (n.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (n.gradientMap = this.gradientMap.toJSON(e).uuid), this.transmission !== void 0 && (n.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (n.transmissionMap = this.transmissionMap.toJSON(e).uuid), this.thickness !== void 0 && (n.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (n.thicknessMap = this.thicknessMap.toJSON(e).uuid), this.attenuationDistance !== void 0 && this.attenuationDistance !== Infinity && (n.attenuationDistance = this.attenuationDistance), this.attenuationColor !== void 0 && (n.attenuationColor = this.attenuationColor.getHex()), this.size !== void 0 && (n.size = this.size), this.shadowSide !== null && (n.shadowSide = this.shadowSide), this.sizeAttenuation !== void 0 && (n.sizeAttenuation = this.sizeAttenuation), this.blending !== 1 && (n.blending = this.blending), this.side !== 0 && (n.side = this.side), this.vertexColors === !0 && (n.vertexColors = !0), this.opacity < 1 && (n.opacity = this.opacity), this.transparent === !0 && (n.transparent = !0), this.blendSrc !== 204 && (n.blendSrc = this.blendSrc), this.blendDst !== 205 && (n.blendDst = this.blendDst), this.blendEquation !== 100 && (n.blendEquation = this.blendEquation), this.blendSrcAlpha !== null && (n.blendSrcAlpha = this.blendSrcAlpha), this.blendDstAlpha !== null && (n.blendDstAlpha = this.blendDstAlpha), this.blendEquationAlpha !== null && (n.blendEquationAlpha = this.blendEquationAlpha), this.blendColor && this.blendColor.isColor && (n.blendColor = this.blendColor.getHex()), this.blendAlpha !== 0 && (n.blendAlpha = this.blendAlpha), this.depthFunc !== 3 && (n.depthFunc = this.depthFunc), this.depthTest === !1 && (n.depthTest = this.depthTest), this.depthWrite === !1 && (n.depthWrite = this.depthWrite), this.colorWrite === !1 && (n.colorWrite = this.colorWrite), this.stencilWriteMask !== 255 && (n.stencilWriteMask = this.stencilWriteMask), this.stencilFunc !== 519 && (n.stencilFunc = this.stencilFunc), this.stencilRef !== 0 && (n.stencilRef = this.stencilRef), this.stencilFuncMask !== 255 && (n.stencilFuncMask = this.stencilFuncMask), this.stencilFail !== 7680 && (n.stencilFail = this.stencilFail), this.stencilZFail !== 7680 && (n.stencilZFail = this.stencilZFail), this.stencilZPass !== 7680 && (n.stencilZPass = this.stencilZPass), this.stencilWrite === !0 && (n.stencilWrite = this.stencilWrite), this.rotation !== void 0 && this.rotation !== 0 && (n.rotation = this.rotation), this.polygonOffset === !0 && (n.polygonOffset = !0), this.polygonOffsetFactor !== 0 && (n.polygonOffsetFactor = this.polygonOffsetFactor), this.polygonOffsetUnits !== 0 && (n.polygonOffsetUnits = this.polygonOffsetUnits), this.linewidth !== void 0 && this.linewidth !== 1 && (n.linewidth = this.linewidth), this.dashSize !== void 0 && (n.dashSize = this.dashSize), this.gapSize !== void 0 && (n.gapSize = this.gapSize), this.scale !== void 0 && (n.scale = this.scale), this.dithering === !0 && (n.dithering = !0), this.alphaTest > 0 && (n.alphaTest = this.alphaTest), this.alphaHash === !0 && (n.alphaHash = !0), this.alphaToCoverage === !0 && (n.alphaToCoverage = !0), this.premultipliedAlpha === !0 && (n.premultipliedAlpha = !0), this.forceSinglePass === !0 && (n.forceSinglePass = !0), this.wireframe === !0 && (n.wireframe = !0), this.wireframeLinewidth > 1 && (n.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== "round" && (n.wireframeLinecap = this.wireframeLinecap), this.wireframeLinejoin !== "round" && (n.wireframeLinejoin = this.wireframeLinejoin), this.flatShading === !0 && (n.flatShading = !0), this.visible === !1 && (n.visible = !1), this.toneMapped === !1 && (n.toneMapped = !1), this.fog === !1 && (n.fog = !1), Object.keys(this.userData).length > 0 && (n.userData = this.userData);
			function r(e) {
				let t = [];
				for (let n in e) {
					let r = e[n];
					delete r.metadata, t.push(r);
				}
				return t;
			}
			if (t) {
				let t = r(e.textures), i = r(e.images);
				t.length > 0 && (n.textures = t), i.length > 0 && (n.images = i);
			}
			return n;
		}
		clone() {
			return new this.constructor().copy(this);
		}
		copy(e) {
			this.name = e.name, this.blending = e.blending, this.side = e.side, this.vertexColors = e.vertexColors, this.opacity = e.opacity, this.transparent = e.transparent, this.blendSrc = e.blendSrc, this.blendDst = e.blendDst, this.blendEquation = e.blendEquation, this.blendSrcAlpha = e.blendSrcAlpha, this.blendDstAlpha = e.blendDstAlpha, this.blendEquationAlpha = e.blendEquationAlpha, this.blendColor.copy(e.blendColor), this.blendAlpha = e.blendAlpha, this.depthFunc = e.depthFunc, this.depthTest = e.depthTest, this.depthWrite = e.depthWrite, this.stencilWriteMask = e.stencilWriteMask, this.stencilFunc = e.stencilFunc, this.stencilRef = e.stencilRef, this.stencilFuncMask = e.stencilFuncMask, this.stencilFail = e.stencilFail, this.stencilZFail = e.stencilZFail, this.stencilZPass = e.stencilZPass, this.stencilWrite = e.stencilWrite;
			let t = e.clippingPlanes, n = null;
			if (t !== null) {
				let e = t.length;
				n = Array(e);
				for (let r = 0; r !== e; ++r) n[r] = t[r].clone();
			}
			return this.clippingPlanes = n, this.clipIntersection = e.clipIntersection, this.clipShadows = e.clipShadows, this.shadowSide = e.shadowSide, this.colorWrite = e.colorWrite, this.precision = e.precision, this.polygonOffset = e.polygonOffset, this.polygonOffsetFactor = e.polygonOffsetFactor, this.polygonOffsetUnits = e.polygonOffsetUnits, this.dithering = e.dithering, this.alphaTest = e.alphaTest, this.alphaHash = e.alphaHash, this.alphaToCoverage = e.alphaToCoverage, this.premultipliedAlpha = e.premultipliedAlpha, this.forceSinglePass = e.forceSinglePass, this.visible = e.visible, this.toneMapped = e.toneMapped, this.userData = JSON.parse(JSON.stringify(e.userData)), this;
		}
		dispose() {
			this.dispatchEvent({ type: "dispose" });
		}
		set needsUpdate(e) {
			e === !0 && this.version++;
		}
	}, xa = class extends ba {
		constructor(e) {
			super(), this.isMeshBasicMaterial = !0, this.type = "MeshBasicMaterial", this.color = new q(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Li(), this.combine = 0, this.reflectivity = 1, this.refractionRatio = .98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = !0, this.setValues(e);
		}
		copy(e) {
			return super.copy(e), this.color.copy(e.color), this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.specularMap = e.specularMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.combine = e.combine, this.reflectivity = e.reflectivity, this.refractionRatio = e.refractionRatio, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.fog = e.fog, this;
		}
	}, Sa = /*@__PURE__*/ new U(), Ca = /*@__PURE__*/ new H(), wa = 0, Ta = class {
		constructor(e, t, n = !1) {
			if (Array.isArray(e)) throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");
			this.isBufferAttribute = !0, Object.defineProperty(this, "id", { value: wa++ }), this.name = "", this.array = e, this.itemSize = t, this.count = e === void 0 ? 0 : e.length / t, this.normalized = n, this.usage = Or, this.updateRanges = [], this.gpuType = hn, this.version = 0;
		}
		onUploadCallback() {}
		set needsUpdate(e) {
			e === !0 && this.version++;
		}
		setUsage(e) {
			return this.usage = e, this;
		}
		addUpdateRange(e, t) {
			this.updateRanges.push({
				start: e,
				count: t
			});
		}
		clearUpdateRanges() {
			this.updateRanges.length = 0;
		}
		copy(e) {
			return this.name = e.name, this.array = new e.array.constructor(e.array), this.itemSize = e.itemSize, this.count = e.count, this.normalized = e.normalized, this.usage = e.usage, this.gpuType = e.gpuType, this;
		}
		copyAt(e, t, n) {
			e *= this.itemSize, n *= t.itemSize;
			for (let r = 0, i = this.itemSize; r < i; r++) this.array[e + r] = t.array[n + r];
			return this;
		}
		copyArray(e) {
			return this.array.set(e), this;
		}
		applyMatrix3(e) {
			if (this.itemSize === 2) for (let t = 0, n = this.count; t < n; t++) Ca.fromBufferAttribute(this, t), Ca.applyMatrix3(e), this.setXY(t, Ca.x, Ca.y);
			else if (this.itemSize === 3) for (let t = 0, n = this.count; t < n; t++) Sa.fromBufferAttribute(this, t), Sa.applyMatrix3(e), this.setXYZ(t, Sa.x, Sa.y, Sa.z);
			return this;
		}
		applyMatrix4(e) {
			for (let t = 0, n = this.count; t < n; t++) Sa.fromBufferAttribute(this, t), Sa.applyMatrix4(e), this.setXYZ(t, Sa.x, Sa.y, Sa.z);
			return this;
		}
		applyNormalMatrix(e) {
			for (let t = 0, n = this.count; t < n; t++) Sa.fromBufferAttribute(this, t), Sa.applyNormalMatrix(e), this.setXYZ(t, Sa.x, Sa.y, Sa.z);
			return this;
		}
		transformDirection(e) {
			for (let t = 0, n = this.count; t < n; t++) Sa.fromBufferAttribute(this, t), Sa.transformDirection(e), this.setXYZ(t, Sa.x, Sa.y, Sa.z);
			return this;
		}
		set(e, t = 0) {
			return this.array.set(e, t), this;
		}
		getComponent(e, t) {
			let n = this.array[e * this.itemSize + t];
			return this.normalized && (n = Pe(n, this.array)), n;
		}
		setComponent(e, t, n) {
			return this.normalized && (n = V(n, this.array)), this.array[e * this.itemSize + t] = n, this;
		}
		getX(e) {
			let t = this.array[e * this.itemSize];
			return this.normalized && (t = Pe(t, this.array)), t;
		}
		setX(e, t) {
			return this.normalized && (t = V(t, this.array)), this.array[e * this.itemSize] = t, this;
		}
		getY(e) {
			let t = this.array[e * this.itemSize + 1];
			return this.normalized && (t = Pe(t, this.array)), t;
		}
		setY(e, t) {
			return this.normalized && (t = V(t, this.array)), this.array[e * this.itemSize + 1] = t, this;
		}
		getZ(e) {
			let t = this.array[e * this.itemSize + 2];
			return this.normalized && (t = Pe(t, this.array)), t;
		}
		setZ(e, t) {
			return this.normalized && (t = V(t, this.array)), this.array[e * this.itemSize + 2] = t, this;
		}
		getW(e) {
			let t = this.array[e * this.itemSize + 3];
			return this.normalized && (t = Pe(t, this.array)), t;
		}
		setW(e, t) {
			return this.normalized && (t = V(t, this.array)), this.array[e * this.itemSize + 3] = t, this;
		}
		setXY(e, t, n) {
			return e *= this.itemSize, this.normalized && (t = V(t, this.array), n = V(n, this.array)), this.array[e + 0] = t, this.array[e + 1] = n, this;
		}
		setXYZ(e, t, n, r) {
			return e *= this.itemSize, this.normalized && (t = V(t, this.array), n = V(n, this.array), r = V(r, this.array)), this.array[e + 0] = t, this.array[e + 1] = n, this.array[e + 2] = r, this;
		}
		setXYZW(e, t, n, r, i) {
			return e *= this.itemSize, this.normalized && (t = V(t, this.array), n = V(n, this.array), r = V(r, this.array), i = V(i, this.array)), this.array[e + 0] = t, this.array[e + 1] = n, this.array[e + 2] = r, this.array[e + 3] = i, this;
		}
		onUpload(e) {
			return this.onUploadCallback = e, this;
		}
		clone() {
			return new this.constructor(this.array, this.itemSize).copy(this);
		}
		toJSON() {
			let e = {
				itemSize: this.itemSize,
				type: this.array.constructor.name,
				array: Array.from(this.array),
				normalized: this.normalized
			};
			return this.name !== "" && (e.name = this.name), this.usage !== 35044 && (e.usage = this.usage), e;
		}
	}, Ea = class extends Ta {
		constructor(e, t, n) {
			super(new Uint16Array(e), t, n);
		}
	}, Da = class extends Ta {
		constructor(e, t, n) {
			super(new Uint32Array(e), t, n);
		}
	}, J = class extends Ta {
		constructor(e, t, n) {
			super(new Float32Array(e), t, n);
		}
	}, Oa = 0, ka = /*@__PURE__*/ new K(), Aa = /*@__PURE__*/ new ea(), ja = /*@__PURE__*/ new U(), Ma = /*@__PURE__*/ new ni(), Na = /*@__PURE__*/ new ni(), Pa = /*@__PURE__*/ new U(), Fa = class e extends Mr {
		constructor() {
			super(), this.isBufferGeometry = !0, Object.defineProperty(this, "id", { value: Oa++ }), this.uuid = ve(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = {
				start: 0,
				count: Infinity
			}, this.userData = {};
		}
		getIndex() {
			return this.index;
		}
		setIndex(e) {
			return this.index = Array.isArray(e) ? new (fe(e) ? Da : Ea)(e, 1) : e, this;
		}
		setIndirect(e) {
			return this.indirect = e, this;
		}
		getIndirect() {
			return this.indirect;
		}
		getAttribute(e) {
			return this.attributes[e];
		}
		setAttribute(e, t) {
			return this.attributes[e] = t, this;
		}
		deleteAttribute(e) {
			return delete this.attributes[e], this;
		}
		hasAttribute(e) {
			return this.attributes[e] !== void 0;
		}
		addGroup(e, t, n = 0) {
			this.groups.push({
				start: e,
				count: t,
				materialIndex: n
			});
		}
		clearGroups() {
			this.groups = [];
		}
		setDrawRange(e, t) {
			this.drawRange.start = e, this.drawRange.count = t;
		}
		applyMatrix4(e) {
			let t = this.attributes.position;
			t !== void 0 && (t.applyMatrix4(e), t.needsUpdate = !0);
			let n = this.attributes.normal;
			if (n !== void 0) {
				let t = new W().getNormalMatrix(e);
				n.applyNormalMatrix(t), n.needsUpdate = !0;
			}
			let r = this.attributes.tangent;
			return r !== void 0 && (r.transformDirection(e), r.needsUpdate = !0), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this;
		}
		applyQuaternion(e) {
			return ka.makeRotationFromQuaternion(e), this.applyMatrix4(ka), this;
		}
		rotateX(e) {
			return ka.makeRotationX(e), this.applyMatrix4(ka), this;
		}
		rotateY(e) {
			return ka.makeRotationY(e), this.applyMatrix4(ka), this;
		}
		rotateZ(e) {
			return ka.makeRotationZ(e), this.applyMatrix4(ka), this;
		}
		translate(e, t, n) {
			return ka.makeTranslation(e, t, n), this.applyMatrix4(ka), this;
		}
		scale(e, t, n) {
			return ka.makeScale(e, t, n), this.applyMatrix4(ka), this;
		}
		lookAt(e) {
			return Aa.lookAt(e), Aa.updateMatrix(), this.applyMatrix4(Aa.matrix), this;
		}
		center() {
			return this.computeBoundingBox(), this.boundingBox.getCenter(ja).negate(), this.translate(ja.x, ja.y, ja.z), this;
		}
		setFromPoints(e) {
			let t = this.getAttribute("position");
			if (t === void 0) {
				let t = [];
				for (let n = 0, r = e.length; n < r; n++) {
					let r = e[n];
					t.push(r.x, r.y, r.z || 0);
				}
				this.setAttribute("position", new J(t, 3));
			} else {
				let n = Math.min(e.length, t.count);
				for (let r = 0; r < n; r++) {
					let n = e[r];
					t.setXYZ(r, n.x, n.y, n.z || 0);
				}
				e.length > t.count && F("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), t.needsUpdate = !0;
			}
			return this;
		}
		computeBoundingBox() {
			this.boundingBox === null && (this.boundingBox = new ni());
			let e = this.attributes.position, t = this.morphAttributes.position;
			if (e && e.isGLBufferAttribute) {
				I("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(new U(-Infinity, -Infinity, -Infinity), new U(Infinity, Infinity, Infinity));
				return;
			}
			if (e !== void 0) {
				if (this.boundingBox.setFromBufferAttribute(e), t) for (let e = 0, n = t.length; e < n; e++) {
					let n = t[e];
					Ma.setFromBufferAttribute(n), this.morphTargetsRelative ? (Pa.addVectors(this.boundingBox.min, Ma.min), this.boundingBox.expandByPoint(Pa), Pa.addVectors(this.boundingBox.max, Ma.max), this.boundingBox.expandByPoint(Pa)) : (this.boundingBox.expandByPoint(Ma.min), this.boundingBox.expandByPoint(Ma.max));
				}
			} else this.boundingBox.makeEmpty();
			(isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && I("BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The \"position\" attribute is likely to have NaN values.", this);
		}
		computeBoundingSphere() {
			this.boundingSphere === null && (this.boundingSphere = new yi());
			let e = this.attributes.position, t = this.morphAttributes.position;
			if (e && e.isGLBufferAttribute) {
				I("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new U(), Infinity);
				return;
			}
			if (e) {
				let n = this.boundingSphere.center;
				if (Ma.setFromBufferAttribute(e), t) for (let e = 0, n = t.length; e < n; e++) {
					let n = t[e];
					Na.setFromBufferAttribute(n), this.morphTargetsRelative ? (Pa.addVectors(Ma.min, Na.min), Ma.expandByPoint(Pa), Pa.addVectors(Ma.max, Na.max), Ma.expandByPoint(Pa)) : (Ma.expandByPoint(Na.min), Ma.expandByPoint(Na.max));
				}
				Ma.getCenter(n);
				let r = 0;
				for (let t = 0, i = e.count; t < i; t++) Pa.fromBufferAttribute(e, t), r = Math.max(r, n.distanceToSquared(Pa));
				if (t) for (let i = 0, a = t.length; i < a; i++) {
					let a = t[i], o = this.morphTargetsRelative;
					for (let t = 0, i = a.count; t < i; t++) Pa.fromBufferAttribute(a, t), o && (ja.fromBufferAttribute(e, t), Pa.add(ja)), r = Math.max(r, n.distanceToSquared(Pa));
				}
				this.boundingSphere.radius = Math.sqrt(r), isNaN(this.boundingSphere.radius) && I("BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The \"position\" attribute is likely to have NaN values.", this);
			}
		}
		computeTangents() {
			let e = this.index, t = this.attributes;
			if (e === null || t.position === void 0 || t.normal === void 0 || t.uv === void 0) {
				I("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
				return;
			}
			let n = t.position, r = t.normal, i = t.uv;
			this.hasAttribute("tangent") === !1 && this.setAttribute("tangent", new Ta(new Float32Array(4 * n.count), 4));
			let a = this.getAttribute("tangent"), o = [], s = [];
			for (let e = 0; e < n.count; e++) o[e] = new U(), s[e] = new U();
			let c = new U(), l = new U(), u = new U(), d = new H(), f = new H(), p = new H(), m = new U(), h = new U();
			function g(e, t, r) {
				c.fromBufferAttribute(n, e), l.fromBufferAttribute(n, t), u.fromBufferAttribute(n, r), d.fromBufferAttribute(i, e), f.fromBufferAttribute(i, t), p.fromBufferAttribute(i, r), l.sub(c), u.sub(c), f.sub(d), p.sub(d);
				let a = 1 / (f.x * p.y - p.x * f.y);
				isFinite(a) && (m.copy(l).multiplyScalar(p.y).addScaledVector(u, -f.y).multiplyScalar(a), h.copy(u).multiplyScalar(f.x).addScaledVector(l, -p.x).multiplyScalar(a), o[e].add(m), o[t].add(m), o[r].add(m), s[e].add(h), s[t].add(h), s[r].add(h));
			}
			let _ = this.groups;
			_.length === 0 && (_ = [{
				start: 0,
				count: e.count
			}]);
			for (let t = 0, n = _.length; t < n; ++t) {
				let n = _[t], r = n.start, i = n.count;
				for (let t = r, n = r + i; t < n; t += 3) g(e.getX(t + 0), e.getX(t + 1), e.getX(t + 2));
			}
			let v = new U(), y = new U(), b = new U(), x = new U();
			function S(e) {
				b.fromBufferAttribute(r, e), x.copy(b);
				let t = o[e];
				v.copy(t), v.sub(b.multiplyScalar(b.dot(t))).normalize(), y.crossVectors(x, t);
				let n = y.dot(s[e]) < 0 ? -1 : 1;
				a.setXYZW(e, v.x, v.y, v.z, n);
			}
			for (let t = 0, n = _.length; t < n; ++t) {
				let n = _[t], r = n.start, i = n.count;
				for (let t = r, n = r + i; t < n; t += 3) S(e.getX(t + 0)), S(e.getX(t + 1)), S(e.getX(t + 2));
			}
		}
		computeVertexNormals() {
			let e = this.index, t = this.getAttribute("position");
			if (t !== void 0) {
				let n = this.getAttribute("normal");
				if (n === void 0) n = new Ta(new Float32Array(t.count * 3), 3), this.setAttribute("normal", n);
				else for (let e = 0, t = n.count; e < t; e++) n.setXYZ(e, 0, 0, 0);
				let r = new U(), i = new U(), a = new U(), o = new U(), s = new U(), c = new U(), l = new U(), u = new U();
				if (e) for (let d = 0, f = e.count; d < f; d += 3) {
					let f = e.getX(d + 0), p = e.getX(d + 1), m = e.getX(d + 2);
					r.fromBufferAttribute(t, f), i.fromBufferAttribute(t, p), a.fromBufferAttribute(t, m), l.subVectors(a, i), u.subVectors(r, i), l.cross(u), o.fromBufferAttribute(n, f), s.fromBufferAttribute(n, p), c.fromBufferAttribute(n, m), o.add(l), s.add(l), c.add(l), n.setXYZ(f, o.x, o.y, o.z), n.setXYZ(p, s.x, s.y, s.z), n.setXYZ(m, c.x, c.y, c.z);
				}
				else for (let e = 0, o = t.count; e < o; e += 3) r.fromBufferAttribute(t, e + 0), i.fromBufferAttribute(t, e + 1), a.fromBufferAttribute(t, e + 2), l.subVectors(a, i), u.subVectors(r, i), l.cross(u), n.setXYZ(e + 0, l.x, l.y, l.z), n.setXYZ(e + 1, l.x, l.y, l.z), n.setXYZ(e + 2, l.x, l.y, l.z);
				this.normalizeNormals(), n.needsUpdate = !0;
			}
		}
		normalizeNormals() {
			let e = this.attributes.normal;
			for (let t = 0, n = e.count; t < n; t++) Pa.fromBufferAttribute(e, t), Pa.normalize(), e.setXYZ(t, Pa.x, Pa.y, Pa.z);
		}
		toNonIndexed() {
			function t(e, t) {
				let n = e.array, r = e.itemSize, i = e.normalized, a = new n.constructor(t.length * r), o = 0, s = 0;
				for (let i = 0, c = t.length; i < c; i++) {
					o = e.isInterleavedBufferAttribute ? t[i] * e.data.stride + e.offset : t[i] * r;
					for (let e = 0; e < r; e++) a[s++] = n[o++];
				}
				return new Ta(a, r, i);
			}
			if (this.index === null) return F("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
			let n = new e(), r = this.index.array, i = this.attributes;
			for (let e in i) {
				let a = i[e], o = t(a, r);
				n.setAttribute(e, o);
			}
			let a = this.morphAttributes;
			for (let e in a) {
				let i = [], o = a[e];
				for (let e = 0, n = o.length; e < n; e++) {
					let n = o[e], a = t(n, r);
					i.push(a);
				}
				n.morphAttributes[e] = i;
			}
			n.morphTargetsRelative = this.morphTargetsRelative;
			let o = this.groups;
			for (let e = 0, t = o.length; e < t; e++) {
				let t = o[e];
				n.addGroup(t.start, t.count, t.materialIndex);
			}
			return n;
		}
		toJSON() {
			let e = { metadata: {
				version: 4.7,
				type: "BufferGeometry",
				generator: "BufferGeometry.toJSON"
			} };
			if (e.uuid = this.uuid, e.type = this.type, this.name !== "" && (e.name = this.name), Object.keys(this.userData).length > 0 && (e.userData = this.userData), this.parameters !== void 0) {
				let t = this.parameters;
				for (let n in t) t[n] !== void 0 && (e[n] = t[n]);
				return e;
			}
			e.data = { attributes: {} };
			let t = this.index;
			t !== null && (e.data.index = {
				type: t.array.constructor.name,
				array: Array.prototype.slice.call(t.array)
			});
			let n = this.attributes;
			for (let t in n) {
				let r = n[t];
				e.data.attributes[t] = r.toJSON(e.data);
			}
			let r = {}, i = !1;
			for (let t in this.morphAttributes) {
				let n = this.morphAttributes[t], a = [];
				for (let t = 0, r = n.length; t < r; t++) {
					let r = n[t];
					a.push(r.toJSON(e.data));
				}
				a.length > 0 && (r[t] = a, i = !0);
			}
			i && (e.data.morphAttributes = r, e.data.morphTargetsRelative = this.morphTargetsRelative);
			let a = this.groups;
			a.length > 0 && (e.data.groups = JSON.parse(JSON.stringify(a)));
			let o = this.boundingSphere;
			return o !== null && (e.data.boundingSphere = o.toJSON()), e;
		}
		clone() {
			return new this.constructor().copy(this);
		}
		copy(e) {
			this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
			let t = {};
			this.name = e.name;
			let n = e.index;
			n !== null && this.setIndex(n.clone());
			let r = e.attributes;
			for (let e in r) {
				let n = r[e];
				this.setAttribute(e, n.clone(t));
			}
			let i = e.morphAttributes;
			for (let e in i) {
				let n = [], r = i[e];
				for (let e = 0, i = r.length; e < i; e++) n.push(r[e].clone(t));
				this.morphAttributes[e] = n;
			}
			this.morphTargetsRelative = e.morphTargetsRelative;
			let a = e.groups;
			for (let e = 0, t = a.length; e < t; e++) {
				let t = a[e];
				this.addGroup(t.start, t.count, t.materialIndex);
			}
			let o = e.boundingBox;
			o !== null && (this.boundingBox = o.clone());
			let s = e.boundingSphere;
			return s !== null && (this.boundingSphere = s.clone()), this.drawRange.start = e.drawRange.start, this.drawRange.count = e.drawRange.count, this.userData = e.userData, this;
		}
		dispose() {
			this.dispatchEvent({ type: "dispose" });
		}
	}, Ia = /*@__PURE__*/ new K(), La = /*@__PURE__*/ new Di(), Ra = /*@__PURE__*/ new yi(), za = /*@__PURE__*/ new U(), Ba = /*@__PURE__*/ new U(), Va = /*@__PURE__*/ new U(), Ha = /*@__PURE__*/ new U(), Ua = /*@__PURE__*/ new U(), Wa = /*@__PURE__*/ new U(), Ga = /*@__PURE__*/ new U(), Ka = /*@__PURE__*/ new U(), Y = class extends ea {
		constructor(e = new Fa(), t = new xa()) {
			super(), this.isMesh = !0, this.type = "Mesh", this.geometry = e, this.material = t, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.count = 1, this.updateMorphTargets();
		}
		copy(e, t) {
			return super.copy(e, t), e.morphTargetInfluences !== void 0 && (this.morphTargetInfluences = e.morphTargetInfluences.slice()), e.morphTargetDictionary !== void 0 && (this.morphTargetDictionary = Object.assign({}, e.morphTargetDictionary)), this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
		}
		updateMorphTargets() {
			let e = this.geometry.morphAttributes, t = Object.keys(e);
			if (t.length > 0) {
				let n = e[t[0]];
				if (n !== void 0) {
					this.morphTargetInfluences = [], this.morphTargetDictionary = {};
					for (let e = 0, t = n.length; e < t; e++) {
						let t = n[e].name || String(e);
						this.morphTargetInfluences.push(0), this.morphTargetDictionary[t] = e;
					}
				}
			}
		}
		getVertexPosition(e, t) {
			let n = this.geometry, r = n.attributes.position, i = n.morphAttributes.position, a = n.morphTargetsRelative;
			t.fromBufferAttribute(r, e);
			let o = this.morphTargetInfluences;
			if (i && o) {
				Wa.set(0, 0, 0);
				for (let n = 0, r = i.length; n < r; n++) {
					let r = o[n], s = i[n];
					r !== 0 && (Ua.fromBufferAttribute(s, e), a ? Wa.addScaledVector(Ua, r) : Wa.addScaledVector(Ua.sub(t), r));
				}
				t.add(Wa);
			}
			return t;
		}
		raycast(e, t) {
			let n = this.geometry, r = this.material, i = this.matrixWorld;
			r !== void 0 && (n.boundingSphere === null && n.computeBoundingSphere(), Ra.copy(n.boundingSphere), Ra.applyMatrix4(i), La.copy(e.ray).recast(e.near), !(Ra.containsPoint(La.origin) === !1 && (La.intersectSphere(Ra, za) === null || La.origin.distanceToSquared(za) > (e.far - e.near) ** 2)) && (Ia.copy(i).invert(), La.copy(e.ray).applyMatrix4(Ia), (n.boundingBox === null || La.intersectsBox(n.boundingBox) !== !1) && this._computeIntersections(e, t, La)));
		}
		_computeIntersections(e, t, n) {
			let r, i = this.geometry, a = this.material, o = i.index, s = i.attributes.position, c = i.attributes.uv, l = i.attributes.uv1, u = i.attributes.normal, d = i.groups, f = i.drawRange;
			if (o !== null) if (Array.isArray(a)) for (let i = 0, s = d.length; i < s; i++) {
				let s = d[i], p = a[s.materialIndex], m = Math.max(s.start, f.start), h = Math.min(o.count, Math.min(s.start + s.count, f.start + f.count));
				for (let i = m, a = h; i < a; i += 3) {
					let a = o.getX(i), d = o.getX(i + 1), f = o.getX(i + 2);
					r = He(this, p, e, n, c, l, u, a, d, f), r && (r.faceIndex = Math.floor(i / 3), r.face.materialIndex = s.materialIndex, t.push(r));
				}
			}
			else {
				let i = Math.max(0, f.start), s = Math.min(o.count, f.start + f.count);
				for (let d = i, f = s; d < f; d += 3) {
					let i = o.getX(d), s = o.getX(d + 1), f = o.getX(d + 2);
					r = He(this, a, e, n, c, l, u, i, s, f), r && (r.faceIndex = Math.floor(d / 3), t.push(r));
				}
			}
			else if (s !== void 0) if (Array.isArray(a)) for (let i = 0, o = d.length; i < o; i++) {
				let o = d[i], p = a[o.materialIndex], m = Math.max(o.start, f.start), h = Math.min(s.count, Math.min(o.start + o.count, f.start + f.count));
				for (let i = m, a = h; i < a; i += 3) {
					let a = i, s = i + 1, d = i + 2;
					r = He(this, p, e, n, c, l, u, a, s, d), r && (r.faceIndex = Math.floor(i / 3), r.face.materialIndex = o.materialIndex, t.push(r));
				}
			}
			else {
				let i = Math.max(0, f.start), o = Math.min(s.count, f.start + f.count);
				for (let s = i, d = o; s < d; s += 3) {
					let i = s, o = s + 1, d = s + 2;
					r = He(this, a, e, n, c, l, u, i, o, d), r && (r.faceIndex = Math.floor(s / 3), t.push(r));
				}
			}
		}
	}, qa = class e extends Fa {
		constructor(e = 1, t = 1, n = 1, r = 1, i = 1, a = 1) {
			super(), this.type = "BoxGeometry", this.parameters = {
				width: e,
				height: t,
				depth: n,
				widthSegments: r,
				heightSegments: i,
				depthSegments: a
			};
			let o = this;
			r = Math.floor(r), i = Math.floor(i), a = Math.floor(a);
			let s = [], c = [], l = [], u = [], d = 0, f = 0;
			p("z", "y", "x", -1, -1, n, t, e, a, i, 0), p("z", "y", "x", 1, -1, n, t, -e, a, i, 1), p("x", "z", "y", 1, 1, e, n, t, r, a, 2), p("x", "z", "y", 1, -1, e, n, -t, r, a, 3), p("x", "y", "z", 1, -1, e, t, n, r, i, 4), p("x", "y", "z", -1, -1, e, t, -n, r, i, 5), this.setIndex(s), this.setAttribute("position", new J(c, 3)), this.setAttribute("normal", new J(l, 3)), this.setAttribute("uv", new J(u, 2));
			function p(e, t, n, r, i, a, p, m, h, g, _) {
				let v = a / h, y = p / g, b = a / 2, x = p / 2, S = m / 2, C = h + 1, w = g + 1, T = 0, E = 0, D = new U();
				for (let a = 0; a < w; a++) {
					let o = a * y - x;
					for (let s = 0; s < C; s++) D[e] = (s * v - b) * r, D[t] = o * i, D[n] = S, c.push(D.x, D.y, D.z), D[e] = 0, D[t] = 0, D[n] = m > 0 ? 1 : -1, l.push(D.x, D.y, D.z), u.push(s / h), u.push(1 - a / g), T += 1;
				}
				for (let e = 0; e < g; e++) for (let t = 0; t < h; t++) {
					let n = d + t + C * e, r = d + t + C * (e + 1), i = d + (t + 1) + C * (e + 1), a = d + (t + 1) + C * e;
					s.push(n, r, a), s.push(r, i, a), E += 6;
				}
				o.addGroup(f, E, _), f += E, d += T;
			}
		}
		copy(e) {
			return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
		}
		static fromJSON(t) {
			return new e(t.width, t.height, t.depth, t.widthSegments, t.heightSegments, t.depthSegments);
		}
	}, Ja = {
		clone: Ue,
		merge: We
	}, Ya = "void main() {\n	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n}", Xa = "void main() {\n	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );\n}", Za = class extends ba {
		constructor(e) {
			super(), this.isShaderMaterial = !0, this.type = "ShaderMaterial", this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = Ya, this.fragmentShader = Xa, this.linewidth = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.fog = !1, this.lights = !1, this.clipping = !1, this.forceSinglePass = !0, this.extensions = {
				clipCullDistance: !1,
				multiDraw: !1
			}, this.defaultAttributeValues = {
				color: [
					1,
					1,
					1
				],
				uv: [0, 0],
				uv1: [0, 0]
			}, this.index0AttributeName = void 0, this.uniformsNeedUpdate = !1, this.glslVersion = null, e !== void 0 && this.setValues(e);
		}
		copy(e) {
			return super.copy(e), this.fragmentShader = e.fragmentShader, this.vertexShader = e.vertexShader, this.uniforms = Ue(e.uniforms), this.uniformsGroups = Ge(e.uniformsGroups), this.defines = Object.assign({}, e.defines), this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.fog = e.fog, this.lights = e.lights, this.clipping = e.clipping, this.extensions = Object.assign({}, e.extensions), this.glslVersion = e.glslVersion, this;
		}
		toJSON(e) {
			let t = super.toJSON(e);
			t.glslVersion = this.glslVersion, t.uniforms = {};
			for (let n in this.uniforms) {
				let r = this.uniforms[n].value;
				r && r.isTexture ? t.uniforms[n] = {
					type: "t",
					value: r.toJSON(e).uuid
				} : r && r.isColor ? t.uniforms[n] = {
					type: "c",
					value: r.getHex()
				} : r && r.isVector2 ? t.uniforms[n] = {
					type: "v2",
					value: r.toArray()
				} : r && r.isVector3 ? t.uniforms[n] = {
					type: "v3",
					value: r.toArray()
				} : r && r.isVector4 ? t.uniforms[n] = {
					type: "v4",
					value: r.toArray()
				} : r && r.isMatrix3 ? t.uniforms[n] = {
					type: "m3",
					value: r.toArray()
				} : r && r.isMatrix4 ? t.uniforms[n] = {
					type: "m4",
					value: r.toArray()
				} : t.uniforms[n] = { value: r };
			}
			Object.keys(this.defines).length > 0 && (t.defines = this.defines), t.vertexShader = this.vertexShader, t.fragmentShader = this.fragmentShader, t.lights = this.lights, t.clipping = this.clipping;
			let n = {};
			for (let e in this.extensions) this.extensions[e] === !0 && (n[e] = !0);
			return Object.keys(n).length > 0 && (t.extensions = n), t;
		}
	}, Qa = class extends ea {
		constructor() {
			super(), this.isCamera = !0, this.type = "Camera", this.matrixWorldInverse = new K(), this.projectionMatrix = new K(), this.projectionMatrixInverse = new K(), this.coordinateSystem = kr, this._reversedDepth = !1;
		}
		get reversedDepth() {
			return this._reversedDepth;
		}
		copy(e, t) {
			return super.copy(e, t), this.matrixWorldInverse.copy(e.matrixWorldInverse), this.projectionMatrix.copy(e.projectionMatrix), this.projectionMatrixInverse.copy(e.projectionMatrixInverse), this.coordinateSystem = e.coordinateSystem, this;
		}
		getWorldDirection(e) {
			return super.getWorldDirection(e).negate();
		}
		updateMatrixWorld(e) {
			super.updateMatrixWorld(e), this.matrixWorldInverse.copy(this.matrixWorld).invert();
		}
		updateWorldMatrix(e, t) {
			super.updateWorldMatrix(e, t), this.matrixWorldInverse.copy(this.matrixWorld).invert();
		}
		clone() {
			return new this.constructor().copy(this);
		}
	}, $a = /*@__PURE__*/ new U(), eo = /*@__PURE__*/ new H(), to = /*@__PURE__*/ new H(), no = class extends Qa {
		constructor(e = 50, t = 1, n = .1, r = 2e3) {
			super(), this.isPerspectiveCamera = !0, this.type = "PerspectiveCamera", this.fov = e, this.zoom = 1, this.near = n, this.far = r, this.focus = 10, this.aspect = t, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
		}
		copy(e, t) {
			return super.copy(e, t), this.fov = e.fov, this.zoom = e.zoom, this.near = e.near, this.far = e.far, this.focus = e.focus, this.aspect = e.aspect, this.view = e.view === null ? null : Object.assign({}, e.view), this.filmGauge = e.filmGauge, this.filmOffset = e.filmOffset, this;
		}
		setFocalLength(e) {
			let t = .5 * this.getFilmHeight() / e;
			this.fov = Ir * 2 * Math.atan(t), this.updateProjectionMatrix();
		}
		getFocalLength() {
			let e = Math.tan(Fr * .5 * this.fov);
			return .5 * this.getFilmHeight() / e;
		}
		getEffectiveFOV() {
			return Ir * 2 * Math.atan(Math.tan(Fr * .5 * this.fov) / this.zoom);
		}
		getFilmWidth() {
			return this.filmGauge * Math.min(this.aspect, 1);
		}
		getFilmHeight() {
			return this.filmGauge / Math.max(this.aspect, 1);
		}
		getViewBounds(e, t, n) {
			$a.set(-1, -1, .5).applyMatrix4(this.projectionMatrixInverse), t.set($a.x, $a.y).multiplyScalar(-e / $a.z), $a.set(1, 1, .5).applyMatrix4(this.projectionMatrixInverse), n.set($a.x, $a.y).multiplyScalar(-e / $a.z);
		}
		getViewSize(e, t) {
			return this.getViewBounds(e, eo, to), t.subVectors(to, eo);
		}
		setViewOffset(e, t, n, r, i, a) {
			this.aspect = e / t, this.view === null && (this.view = {
				enabled: !0,
				fullWidth: 1,
				fullHeight: 1,
				offsetX: 0,
				offsetY: 0,
				width: 1,
				height: 1
			}), this.view.enabled = !0, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = n, this.view.offsetY = r, this.view.width = i, this.view.height = a, this.updateProjectionMatrix();
		}
		clearViewOffset() {
			this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
		}
		updateProjectionMatrix() {
			let e = this.near, t = e * Math.tan(Fr * .5 * this.fov) / this.zoom, n = 2 * t, r = this.aspect * n, i = -.5 * r, a = this.view;
			if (this.view !== null && this.view.enabled) {
				let e = a.fullWidth, o = a.fullHeight;
				i += a.offsetX * r / e, t -= a.offsetY * n / o, r *= a.width / e, n *= a.height / o;
			}
			let o = this.filmOffset;
			o !== 0 && (i += e * o / this.getFilmWidth()), this.projectionMatrix.makePerspective(i, i + r, t, t - n, e, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
		}
		toJSON(e) {
			let t = super.toJSON(e);
			return t.object.fov = this.fov, t.object.zoom = this.zoom, t.object.near = this.near, t.object.far = this.far, t.object.focus = this.focus, t.object.aspect = this.aspect, this.view !== null && (t.object.view = Object.assign({}, this.view)), t.object.filmGauge = this.filmGauge, t.object.filmOffset = this.filmOffset, t;
		}
	}, ro = -90, io = 1, ao = class extends ea {
		constructor(e, t, n) {
			super(), this.type = "CubeCamera", this.renderTarget = n, this.coordinateSystem = null, this.activeMipmapLevel = 0;
			let r = new no(ro, io, e, t);
			r.layers = this.layers, this.add(r);
			let i = new no(ro, io, e, t);
			i.layers = this.layers, this.add(i);
			let a = new no(ro, io, e, t);
			a.layers = this.layers, this.add(a);
			let o = new no(ro, io, e, t);
			o.layers = this.layers, this.add(o);
			let s = new no(ro, io, e, t);
			s.layers = this.layers, this.add(s);
			let c = new no(ro, io, e, t);
			c.layers = this.layers, this.add(c);
		}
		updateCoordinateSystem() {
			let e = this.coordinateSystem, t = this.children.concat(), [n, r, i, a, o, s] = t;
			for (let e of t) this.remove(e);
			if (e === 2e3) n.up.set(0, 1, 0), n.lookAt(1, 0, 0), r.up.set(0, 1, 0), r.lookAt(-1, 0, 0), i.up.set(0, 0, -1), i.lookAt(0, 1, 0), a.up.set(0, 0, 1), a.lookAt(0, -1, 0), o.up.set(0, 1, 0), o.lookAt(0, 0, 1), s.up.set(0, 1, 0), s.lookAt(0, 0, -1);
			else if (e === 2001) n.up.set(0, -1, 0), n.lookAt(-1, 0, 0), r.up.set(0, -1, 0), r.lookAt(1, 0, 0), i.up.set(0, 0, 1), i.lookAt(0, 1, 0), a.up.set(0, 0, -1), a.lookAt(0, -1, 0), o.up.set(0, -1, 0), o.lookAt(0, 0, 1), s.up.set(0, -1, 0), s.lookAt(0, 0, -1);
			else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + e);
			for (let e of t) this.add(e), e.updateMatrixWorld();
		}
		update(e, t) {
			this.parent === null && this.updateMatrixWorld();
			let { renderTarget: n, activeMipmapLevel: r } = this;
			this.coordinateSystem !== e.coordinateSystem && (this.coordinateSystem = e.coordinateSystem, this.updateCoordinateSystem());
			let [i, a, o, s, c, l] = this.children, u = e.getRenderTarget(), d = e.getActiveCubeFace(), f = e.getActiveMipmapLevel(), p = e.xr.enabled;
			e.xr.enabled = !1;
			let m = n.texture.generateMipmaps;
			n.texture.generateMipmaps = !1, e.setRenderTarget(n, 0, r), e.render(t, i), e.setRenderTarget(n, 1, r), e.render(t, a), e.setRenderTarget(n, 2, r), e.render(t, o), e.setRenderTarget(n, 3, r), e.render(t, s), e.setRenderTarget(n, 4, r), e.render(t, c), n.texture.generateMipmaps = m, e.setRenderTarget(n, 5, r), e.render(t, l), e.setRenderTarget(u, d, f), e.xr.enabled = p, n.texture.needsPMREMUpdate = !0;
		}
	}, oo = class extends Xr {
		constructor(e = [], t = 301, n, r, i, a, o, s, c, l) {
			super(e, t, n, r, i, a, o, s, c, l), this.isCubeTexture = !0, this.flipY = !1;
		}
		get images() {
			return this.image;
		}
		set images(e) {
			this.image = e;
		}
	}, so = class extends $r {
		constructor(e = 1, t = {}) {
			super(e, e, t), this.isWebGLCubeRenderTarget = !0;
			let n = {
				width: e,
				height: e,
				depth: 1
			}, r = [
				n,
				n,
				n,
				n,
				n,
				n
			];
			this.texture = new oo(r), this._setTextureOptions(t), this.texture.isRenderTargetTexture = !0;
		}
		fromEquirectangularTexture(e, t) {
			this.texture.type = t.type, this.texture.colorSpace = t.colorSpace, this.texture.generateMipmaps = t.generateMipmaps, this.texture.minFilter = t.minFilter, this.texture.magFilter = t.magFilter;
			let n = {
				uniforms: { tEquirect: { value: null } },
				vertexShader: "\n\n				varying vec3 vWorldDirection;\n\n				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {\n\n					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );\n\n				}\n\n				void main() {\n\n					vWorldDirection = transformDirection( position, modelMatrix );\n\n					#include <begin_vertex>\n					#include <project_vertex>\n\n				}\n			",
				fragmentShader: "\n\n				uniform sampler2D tEquirect;\n\n				varying vec3 vWorldDirection;\n\n				#include <common>\n\n				void main() {\n\n					vec3 direction = normalize( vWorldDirection );\n\n					vec2 sampleUV = equirectUv( direction );\n\n					gl_FragColor = texture2D( tEquirect, sampleUV );\n\n				}\n			"
			}, r = new qa(5, 5, 5), i = new Za({
				name: "CubemapFromEquirect",
				uniforms: Ue(n.uniforms),
				vertexShader: n.vertexShader,
				fragmentShader: n.fragmentShader,
				side: 1,
				blending: 0
			});
			i.uniforms.tEquirect.value = t;
			let a = new Y(r, i), o = t.minFilter;
			return t.minFilter === 1008 && (t.minFilter = on), new ao(1, 10, this).update(e, a), t.minFilter = o, a.geometry.dispose(), a.material.dispose(), this;
		}
		clear(e, t = !0, n = !0, r = !0) {
			let i = e.getRenderTarget();
			for (let i = 0; i < 6; i++) e.setRenderTarget(this, i), e.clear(t, n, r);
			e.setRenderTarget(i);
		}
	}, co = class extends ea {
		constructor() {
			super(), this.isGroup = !0, this.type = "Group";
		}
	}, lo = { type: "move" }, uo = class {
		constructor() {
			this._targetRay = null, this._grip = null, this._hand = null;
		}
		getHandSpace() {
			return this._hand === null && (this._hand = new co(), this._hand.matrixAutoUpdate = !1, this._hand.visible = !1, this._hand.joints = {}, this._hand.inputState = { pinching: !1 }), this._hand;
		}
		getTargetRaySpace() {
			return this._targetRay === null && (this._targetRay = new co(), this._targetRay.matrixAutoUpdate = !1, this._targetRay.visible = !1, this._targetRay.hasLinearVelocity = !1, this._targetRay.linearVelocity = new U(), this._targetRay.hasAngularVelocity = !1, this._targetRay.angularVelocity = new U()), this._targetRay;
		}
		getGripSpace() {
			return this._grip === null && (this._grip = new co(), this._grip.matrixAutoUpdate = !1, this._grip.visible = !1, this._grip.hasLinearVelocity = !1, this._grip.linearVelocity = new U(), this._grip.hasAngularVelocity = !1, this._grip.angularVelocity = new U()), this._grip;
		}
		dispatchEvent(e) {
			return this._targetRay !== null && this._targetRay.dispatchEvent(e), this._grip !== null && this._grip.dispatchEvent(e), this._hand !== null && this._hand.dispatchEvent(e), this;
		}
		connect(e) {
			if (e && e.hand) {
				let t = this._hand;
				if (t) for (let n of e.hand.values()) this._getHandJoint(t, n);
			}
			return this.dispatchEvent({
				type: "connected",
				data: e
			}), this;
		}
		disconnect(e) {
			return this.dispatchEvent({
				type: "disconnected",
				data: e
			}), this._targetRay !== null && (this._targetRay.visible = !1), this._grip !== null && (this._grip.visible = !1), this._hand !== null && (this._hand.visible = !1), this;
		}
		update(e, t, n) {
			let r = null, i = null, a = null, o = this._targetRay, s = this._grip, c = this._hand;
			if (e && t.session.visibilityState !== "visible-blurred") {
				if (c && e.hand) {
					a = !0;
					for (let r of e.hand.values()) {
						let e = t.getJointPose(r, n), i = this._getHandJoint(c, r);
						e !== null && (i.matrix.fromArray(e.transform.matrix), i.matrix.decompose(i.position, i.rotation, i.scale), i.matrixWorldNeedsUpdate = !0, i.jointRadius = e.radius), i.visible = e !== null;
					}
					let r = c.joints["index-finger-tip"], i = c.joints["thumb-tip"], o = r.position.distanceTo(i.position);
					c.inputState.pinching && o > .025 ? (c.inputState.pinching = !1, this.dispatchEvent({
						type: "pinchend",
						handedness: e.handedness,
						target: this
					})) : !c.inputState.pinching && o <= .015 && (c.inputState.pinching = !0, this.dispatchEvent({
						type: "pinchstart",
						handedness: e.handedness,
						target: this
					}));
				} else s !== null && e.gripSpace && (i = t.getPose(e.gripSpace, n), i !== null && (s.matrix.fromArray(i.transform.matrix), s.matrix.decompose(s.position, s.rotation, s.scale), s.matrixWorldNeedsUpdate = !0, i.linearVelocity ? (s.hasLinearVelocity = !0, s.linearVelocity.copy(i.linearVelocity)) : s.hasLinearVelocity = !1, i.angularVelocity ? (s.hasAngularVelocity = !0, s.angularVelocity.copy(i.angularVelocity)) : s.hasAngularVelocity = !1));
				o !== null && (r = t.getPose(e.targetRaySpace, n), r === null && i !== null && (r = i), r !== null && (o.matrix.fromArray(r.transform.matrix), o.matrix.decompose(o.position, o.rotation, o.scale), o.matrixWorldNeedsUpdate = !0, r.linearVelocity ? (o.hasLinearVelocity = !0, o.linearVelocity.copy(r.linearVelocity)) : o.hasLinearVelocity = !1, r.angularVelocity ? (o.hasAngularVelocity = !0, o.angularVelocity.copy(r.angularVelocity)) : o.hasAngularVelocity = !1, this.dispatchEvent(lo)));
			}
			return o !== null && (o.visible = r !== null), s !== null && (s.visible = i !== null), c !== null && (c.visible = a !== null), this;
		}
		_getHandJoint(e, t) {
			if (e.joints[t.jointName] === void 0) {
				let n = new co();
				n.matrixAutoUpdate = !1, n.visible = !1, e.joints[t.jointName] = n, e.add(n);
			}
			return e.joints[t.jointName];
		}
	}, fo = class e {
		constructor(e, t = 1, n = 1e3) {
			this.isFog = !0, this.name = "", this.color = new q(e), this.near = t, this.far = n;
		}
		clone() {
			return new e(this.color, this.near, this.far);
		}
		toJSON() {
			return {
				type: "Fog",
				name: this.name,
				color: this.color.getHex(),
				near: this.near,
				far: this.far
			};
		}
	}, po = class extends ea {
		constructor() {
			super(), this.isScene = !0, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new Li(), this.environmentIntensity = 1, this.environmentRotation = new Li(), this.overrideMaterial = null, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
		}
		copy(e, t) {
			return super.copy(e, t), e.background !== null && (this.background = e.background.clone()), e.environment !== null && (this.environment = e.environment.clone()), e.fog !== null && (this.fog = e.fog.clone()), this.backgroundBlurriness = e.backgroundBlurriness, this.backgroundIntensity = e.backgroundIntensity, this.backgroundRotation.copy(e.backgroundRotation), this.environmentIntensity = e.environmentIntensity, this.environmentRotation.copy(e.environmentRotation), e.overrideMaterial !== null && (this.overrideMaterial = e.overrideMaterial.clone()), this.matrixAutoUpdate = e.matrixAutoUpdate, this;
		}
		toJSON(e) {
			let t = super.toJSON(e);
			return this.fog !== null && (t.object.fog = this.fog.toJSON()), this.backgroundBlurriness > 0 && (t.object.backgroundBlurriness = this.backgroundBlurriness), this.backgroundIntensity !== 1 && (t.object.backgroundIntensity = this.backgroundIntensity), t.object.backgroundRotation = this.backgroundRotation.toArray(), this.environmentIntensity !== 1 && (t.object.environmentIntensity = this.environmentIntensity), t.object.environmentRotation = this.environmentRotation.toArray(), t;
		}
	}, mo = class {
		constructor(e, t) {
			this.isInterleavedBuffer = !0, this.array = e, this.stride = t, this.count = e === void 0 ? 0 : e.length / t, this.usage = Or, this.updateRanges = [], this.version = 0, this.uuid = ve();
		}
		onUploadCallback() {}
		set needsUpdate(e) {
			e === !0 && this.version++;
		}
		setUsage(e) {
			return this.usage = e, this;
		}
		addUpdateRange(e, t) {
			this.updateRanges.push({
				start: e,
				count: t
			});
		}
		clearUpdateRanges() {
			this.updateRanges.length = 0;
		}
		copy(e) {
			return this.array = new e.array.constructor(e.array), this.count = e.count, this.stride = e.stride, this.usage = e.usage, this;
		}
		copyAt(e, t, n) {
			e *= this.stride, n *= t.stride;
			for (let r = 0, i = this.stride; r < i; r++) this.array[e + r] = t.array[n + r];
			return this;
		}
		set(e, t = 0) {
			return this.array.set(e, t), this;
		}
		clone(e) {
			e.arrayBuffers === void 0 && (e.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = ve()), e.arrayBuffers[this.array.buffer._uuid] === void 0 && (e.arrayBuffers[this.array.buffer._uuid] = this.array.slice(0).buffer);
			let t = new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]), n = new this.constructor(t, this.stride);
			return n.setUsage(this.usage), n;
		}
		onUpload(e) {
			return this.onUploadCallback = e, this;
		}
		toJSON(e) {
			return e.arrayBuffers === void 0 && (e.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = ve()), e.arrayBuffers[this.array.buffer._uuid] === void 0 && (e.arrayBuffers[this.array.buffer._uuid] = Array.from(new Uint32Array(this.array.buffer))), {
				uuid: this.uuid,
				buffer: this.array.buffer._uuid,
				type: this.array.constructor.name,
				stride: this.stride
			};
		}
	}, ho = /*@__PURE__*/ new U(), go = class e {
		constructor(e, t, n, r = !1) {
			this.isInterleavedBufferAttribute = !0, this.name = "", this.data = e, this.itemSize = t, this.offset = n, this.normalized = r;
		}
		get count() {
			return this.data.count;
		}
		get array() {
			return this.data.array;
		}
		set needsUpdate(e) {
			this.data.needsUpdate = e;
		}
		applyMatrix4(e) {
			for (let t = 0, n = this.data.count; t < n; t++) ho.fromBufferAttribute(this, t), ho.applyMatrix4(e), this.setXYZ(t, ho.x, ho.y, ho.z);
			return this;
		}
		applyNormalMatrix(e) {
			for (let t = 0, n = this.count; t < n; t++) ho.fromBufferAttribute(this, t), ho.applyNormalMatrix(e), this.setXYZ(t, ho.x, ho.y, ho.z);
			return this;
		}
		transformDirection(e) {
			for (let t = 0, n = this.count; t < n; t++) ho.fromBufferAttribute(this, t), ho.transformDirection(e), this.setXYZ(t, ho.x, ho.y, ho.z);
			return this;
		}
		getComponent(e, t) {
			let n = this.array[e * this.data.stride + this.offset + t];
			return this.normalized && (n = Pe(n, this.array)), n;
		}
		setComponent(e, t, n) {
			return this.normalized && (n = V(n, this.array)), this.data.array[e * this.data.stride + this.offset + t] = n, this;
		}
		setX(e, t) {
			return this.normalized && (t = V(t, this.array)), this.data.array[e * this.data.stride + this.offset] = t, this;
		}
		setY(e, t) {
			return this.normalized && (t = V(t, this.array)), this.data.array[e * this.data.stride + this.offset + 1] = t, this;
		}
		setZ(e, t) {
			return this.normalized && (t = V(t, this.array)), this.data.array[e * this.data.stride + this.offset + 2] = t, this;
		}
		setW(e, t) {
			return this.normalized && (t = V(t, this.array)), this.data.array[e * this.data.stride + this.offset + 3] = t, this;
		}
		getX(e) {
			let t = this.data.array[e * this.data.stride + this.offset];
			return this.normalized && (t = Pe(t, this.array)), t;
		}
		getY(e) {
			let t = this.data.array[e * this.data.stride + this.offset + 1];
			return this.normalized && (t = Pe(t, this.array)), t;
		}
		getZ(e) {
			let t = this.data.array[e * this.data.stride + this.offset + 2];
			return this.normalized && (t = Pe(t, this.array)), t;
		}
		getW(e) {
			let t = this.data.array[e * this.data.stride + this.offset + 3];
			return this.normalized && (t = Pe(t, this.array)), t;
		}
		setXY(e, t, n) {
			return e = e * this.data.stride + this.offset, this.normalized && (t = V(t, this.array), n = V(n, this.array)), this.data.array[e + 0] = t, this.data.array[e + 1] = n, this;
		}
		setXYZ(e, t, n, r) {
			return e = e * this.data.stride + this.offset, this.normalized && (t = V(t, this.array), n = V(n, this.array), r = V(r, this.array)), this.data.array[e + 0] = t, this.data.array[e + 1] = n, this.data.array[e + 2] = r, this;
		}
		setXYZW(e, t, n, r, i) {
			return e = e * this.data.stride + this.offset, this.normalized && (t = V(t, this.array), n = V(n, this.array), r = V(r, this.array), i = V(i, this.array)), this.data.array[e + 0] = t, this.data.array[e + 1] = n, this.data.array[e + 2] = r, this.data.array[e + 3] = i, this;
		}
		clone(t) {
			if (t === void 0) {
				he("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");
				let e = [];
				for (let t = 0; t < this.count; t++) {
					let n = t * this.data.stride + this.offset;
					for (let t = 0; t < this.itemSize; t++) e.push(this.data.array[n + t]);
				}
				return new Ta(new this.array.constructor(e), this.itemSize, this.normalized);
			}
			return t.interleavedBuffers === void 0 && (t.interleavedBuffers = {}), t.interleavedBuffers[this.data.uuid] === void 0 && (t.interleavedBuffers[this.data.uuid] = this.data.clone(t)), new e(t.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized);
		}
		toJSON(e) {
			if (e === void 0) {
				he("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");
				let e = [];
				for (let t = 0; t < this.count; t++) {
					let n = t * this.data.stride + this.offset;
					for (let t = 0; t < this.itemSize; t++) e.push(this.data.array[n + t]);
				}
				return {
					itemSize: this.itemSize,
					type: this.array.constructor.name,
					array: e,
					normalized: this.normalized
				};
			}
			return e.interleavedBuffers === void 0 && (e.interleavedBuffers = {}), e.interleavedBuffers[this.data.uuid] === void 0 && (e.interleavedBuffers[this.data.uuid] = this.data.toJSON(e)), {
				isInterleavedBufferAttribute: !0,
				itemSize: this.itemSize,
				data: this.data.uuid,
				offset: this.offset,
				normalized: this.normalized
			};
		}
	}, _o = class extends ba {
		constructor(e) {
			super(), this.isSpriteMaterial = !0, this.type = "SpriteMaterial", this.color = new q(16777215), this.map = null, this.alphaMap = null, this.rotation = 0, this.sizeAttenuation = !0, this.transparent = !0, this.fog = !0, this.setValues(e);
		}
		copy(e) {
			return super.copy(e), this.color.copy(e.color), this.map = e.map, this.alphaMap = e.alphaMap, this.rotation = e.rotation, this.sizeAttenuation = e.sizeAttenuation, this.fog = e.fog, this;
		}
	}, yo = /*@__PURE__*/ new U(), bo = /*@__PURE__*/ new U(), xo = /*@__PURE__*/ new U(), So = /*@__PURE__*/ new H(), Co = /*@__PURE__*/ new H(), wo = /*@__PURE__*/ new K(), To = /*@__PURE__*/ new U(), Eo = /*@__PURE__*/ new U(), Do = /*@__PURE__*/ new U(), Oo = /*@__PURE__*/ new H(), ko = /*@__PURE__*/ new H(), Ao = /*@__PURE__*/ new H(), jo = class extends ea {
		constructor(e = new _o()) {
			if (super(), this.isSprite = !0, this.type = "Sprite", vo === void 0) {
				vo = new Fa();
				let e = new Float32Array([
					-.5,
					-.5,
					0,
					0,
					0,
					.5,
					-.5,
					0,
					1,
					0,
					.5,
					.5,
					0,
					1,
					1,
					-.5,
					.5,
					0,
					0,
					1
				]), t = new mo(e, 5);
				vo.setIndex([
					0,
					1,
					2,
					0,
					2,
					3
				]), vo.setAttribute("position", new go(t, 3, 0, !1)), vo.setAttribute("uv", new go(t, 2, 3, !1));
			}
			this.geometry = vo, this.material = e, this.center = new H(.5, .5), this.count = 1;
		}
		raycast(e, t) {
			e.camera === null && I("Sprite: \"Raycaster.camera\" needs to be set in order to raycast against sprites."), bo.setFromMatrixScale(this.matrixWorld), wo.copy(e.camera.matrixWorld), this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse, this.matrixWorld), xo.setFromMatrixPosition(this.modelViewMatrix), e.camera.isPerspectiveCamera && this.material.sizeAttenuation === !1 && bo.multiplyScalar(-xo.z);
			let n = this.material.rotation, r, i;
			n !== 0 && (i = Math.cos(n), r = Math.sin(n));
			let a = this.center;
			qe(To.set(-.5, -.5, 0), xo, a, bo, r, i), qe(Eo.set(.5, -.5, 0), xo, a, bo, r, i), qe(Do.set(.5, .5, 0), xo, a, bo, r, i), Oo.set(0, 0), ko.set(1, 0), Ao.set(1, 1);
			let o = e.ray.intersectTriangle(To, Eo, Do, !1, yo);
			if (o === null && (qe(Eo.set(-.5, .5, 0), xo, a, bo, r, i), ko.set(0, 1), o = e.ray.intersectTriangle(To, Do, Eo, !1, yo), o === null)) return;
			let s = e.ray.origin.distanceTo(yo);
			s < e.near || s > e.far || t.push({
				distance: s,
				point: yo.clone(),
				uv: ma.getInterpolation(yo, To, Eo, Do, Oo, ko, Ao, new H()),
				face: null,
				object: this
			});
		}
		copy(e, t) {
			return super.copy(e, t), e.center !== void 0 && this.center.copy(e.center), this.material = e.material, this;
		}
	}, Mo = /*@__PURE__*/ new U(), No = /*@__PURE__*/ new Zr(), Po = /*@__PURE__*/ new Zr(), Fo = /*@__PURE__*/ new U(), Io = /*@__PURE__*/ new K(), Lo = /*@__PURE__*/ new U(), Ro = /*@__PURE__*/ new yi(), zo = /*@__PURE__*/ new K(), Bo = /*@__PURE__*/ new Di(), Vo = class extends Y {
		constructor(e, t) {
			super(e, t), this.isSkinnedMesh = !0, this.type = "SkinnedMesh", this.bindMode = Qt, this.bindMatrix = new K(), this.bindMatrixInverse = new K(), this.boundingBox = null, this.boundingSphere = null;
		}
		computeBoundingBox() {
			let e = this.geometry;
			this.boundingBox === null && (this.boundingBox = new ni()), this.boundingBox.makeEmpty();
			let t = e.getAttribute("position");
			for (let e = 0; e < t.count; e++) this.getVertexPosition(e, Lo), this.boundingBox.expandByPoint(Lo);
		}
		computeBoundingSphere() {
			let e = this.geometry;
			this.boundingSphere === null && (this.boundingSphere = new yi()), this.boundingSphere.makeEmpty();
			let t = e.getAttribute("position");
			for (let e = 0; e < t.count; e++) this.getVertexPosition(e, Lo), this.boundingSphere.expandByPoint(Lo);
		}
		copy(e, t) {
			return super.copy(e, t), this.bindMode = e.bindMode, this.bindMatrix.copy(e.bindMatrix), this.bindMatrixInverse.copy(e.bindMatrixInverse), this.skeleton = e.skeleton, e.boundingBox !== null && (this.boundingBox = e.boundingBox.clone()), e.boundingSphere !== null && (this.boundingSphere = e.boundingSphere.clone()), this;
		}
		raycast(e, t) {
			let n = this.material, r = this.matrixWorld;
			n !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(), Ro.copy(this.boundingSphere), Ro.applyMatrix4(r), e.ray.intersectsSphere(Ro) !== !1 && (zo.copy(r).invert(), Bo.copy(e.ray).applyMatrix4(zo), (this.boundingBox === null || Bo.intersectsBox(this.boundingBox) !== !1) && this._computeIntersections(e, t, Bo)));
		}
		getVertexPosition(e, t) {
			return super.getVertexPosition(e, t), this.applyBoneTransform(e, t), t;
		}
		bind(e, t) {
			this.skeleton = e, t === void 0 && (this.updateMatrixWorld(!0), this.skeleton.calculateInverses(), t = this.matrixWorld), this.bindMatrix.copy(t), this.bindMatrixInverse.copy(t).invert();
		}
		pose() {
			this.skeleton.pose();
		}
		normalizeSkinWeights() {
			let e = new Zr(), t = this.geometry.attributes.skinWeight;
			for (let n = 0, r = t.count; n < r; n++) {
				e.fromBufferAttribute(t, n);
				let r = 1 / e.manhattanLength();
				r === Infinity ? e.set(1, 0, 0, 0) : e.multiplyScalar(r), t.setXYZW(n, e.x, e.y, e.z, e.w);
			}
		}
		updateMatrixWorld(e) {
			super.updateMatrixWorld(e), this.bindMode === "attached" ? this.bindMatrixInverse.copy(this.matrixWorld).invert() : this.bindMode === "detached" ? this.bindMatrixInverse.copy(this.bindMatrix).invert() : F("SkinnedMesh: Unrecognized bindMode: " + this.bindMode);
		}
		applyBoneTransform(e, t) {
			let n = this.skeleton, r = this.geometry;
			No.fromBufferAttribute(r.attributes.skinIndex, e), Po.fromBufferAttribute(r.attributes.skinWeight, e), Mo.copy(t).applyMatrix4(this.bindMatrix), t.set(0, 0, 0);
			for (let e = 0; e < 4; e++) {
				let r = Po.getComponent(e);
				if (r !== 0) {
					let i = No.getComponent(e);
					Io.multiplyMatrices(n.bones[i].matrixWorld, n.boneInverses[i]), t.addScaledVector(Fo.copy(Mo).applyMatrix4(Io), r);
				}
			}
			return t.applyMatrix4(this.bindMatrixInverse);
		}
	}, Ho = class extends ea {
		constructor() {
			super(), this.isBone = !0, this.type = "Bone";
		}
	}, Uo = class extends Xr {
		constructor(e = null, t = 1, n = 1, r, i, a, o, s, c = nn, l = nn, u, d) {
			super(null, a, o, s, c, l, r, i, u, d), this.isDataTexture = !0, this.image = {
				data: e,
				width: t,
				height: n
			}, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
		}
	}, Wo = /*@__PURE__*/ new K(), Go = /*@__PURE__*/ new K(), Ko = class e {
		constructor(e = [], t = []) {
			this.uuid = ve(), this.bones = e.slice(0), this.boneInverses = t, this.boneMatrices = null, this.boneTexture = null, this.init();
		}
		init() {
			let e = this.bones, t = this.boneInverses;
			if (this.boneMatrices = new Float32Array(e.length * 16), t.length === 0) this.calculateInverses();
			else if (e.length !== t.length) {
				F("Skeleton: Number of inverse bone matrices does not match amount of bones."), this.boneInverses = [];
				for (let e = 0, t = this.bones.length; e < t; e++) this.boneInverses.push(new K());
			}
		}
		calculateInverses() {
			this.boneInverses.length = 0;
			for (let e = 0, t = this.bones.length; e < t; e++) {
				let t = new K();
				this.bones[e] && t.copy(this.bones[e].matrixWorld).invert(), this.boneInverses.push(t);
			}
		}
		pose() {
			for (let e = 0, t = this.bones.length; e < t; e++) {
				let t = this.bones[e];
				t && t.matrixWorld.copy(this.boneInverses[e]).invert();
			}
			for (let e = 0, t = this.bones.length; e < t; e++) {
				let t = this.bones[e];
				t && (t.parent && t.parent.isBone ? (t.matrix.copy(t.parent.matrixWorld).invert(), t.matrix.multiply(t.matrixWorld)) : t.matrix.copy(t.matrixWorld), t.matrix.decompose(t.position, t.quaternion, t.scale));
			}
		}
		update() {
			let e = this.bones, t = this.boneInverses, n = this.boneMatrices, r = this.boneTexture;
			for (let r = 0, i = e.length; r < i; r++) {
				let i = e[r] ? e[r].matrixWorld : Go;
				Wo.multiplyMatrices(i, t[r]), Wo.toArray(n, r * 16);
			}
			r !== null && (r.needsUpdate = !0);
		}
		clone() {
			return new e(this.bones, this.boneInverses);
		}
		computeBoneTexture() {
			let e = Math.sqrt(this.bones.length * 4);
			e = Math.ceil(e / 4) * 4, e = Math.max(e, 4);
			let t = new Float32Array(e * e * 4);
			t.set(this.boneMatrices);
			let n = new Uo(t, e, e, wn, hn);
			return n.needsUpdate = !0, this.boneMatrices = t, this.boneTexture = n, this;
		}
		getBoneByName(e) {
			for (let t = 0, n = this.bones.length; t < n; t++) {
				let n = this.bones[t];
				if (n.name === e) return n;
			}
		}
		dispose() {
			this.boneTexture !== null && (this.boneTexture.dispose(), this.boneTexture = null);
		}
		fromJSON(e, t) {
			this.uuid = e.uuid;
			for (let n = 0, r = e.bones.length; n < r; n++) {
				let r = e.bones[n], i = t[r];
				i === void 0 && (F("Skeleton: No bone found with UUID:", r), i = new Ho()), this.bones.push(i), this.boneInverses.push(new K().fromArray(e.boneInverses[n]));
			}
			return this.init(), this;
		}
		toJSON() {
			let e = {
				metadata: {
					version: 4.7,
					type: "Skeleton",
					generator: "Skeleton.toJSON"
				},
				bones: [],
				boneInverses: []
			};
			e.uuid = this.uuid;
			let t = this.bones, n = this.boneInverses;
			for (let r = 0, i = t.length; r < i; r++) {
				let i = t[r];
				e.bones.push(i.uuid);
				let a = n[r];
				e.boneInverses.push(a.toArray());
			}
			return e;
		}
	}, qo = class extends Ta {
		constructor(e, t, n, r = 1) {
			super(e, t, n), this.isInstancedBufferAttribute = !0, this.meshPerAttribute = r;
		}
		copy(e) {
			return super.copy(e), this.meshPerAttribute = e.meshPerAttribute, this;
		}
		toJSON() {
			let e = super.toJSON();
			return e.meshPerAttribute = this.meshPerAttribute, e.isInstancedBufferAttribute = !0, e;
		}
	}, Jo = /*@__PURE__*/ new K(), Yo = /*@__PURE__*/ new K(), Xo = [], Zo = /*@__PURE__*/ new ni(), Qo = /*@__PURE__*/ new K(), $o = /*@__PURE__*/ new Y(), es = /*@__PURE__*/ new yi(), ts = class extends Y {
		constructor(e, t, n) {
			super(e, t), this.isInstancedMesh = !0, this.instanceMatrix = new qo(new Float32Array(n * 16), 16), this.instanceColor = null, this.morphTexture = null, this.count = n, this.boundingBox = null, this.boundingSphere = null;
			for (let e = 0; e < n; e++) this.setMatrixAt(e, Qo);
		}
		computeBoundingBox() {
			let e = this.geometry, t = this.count;
			this.boundingBox === null && (this.boundingBox = new ni()), e.boundingBox === null && e.computeBoundingBox(), this.boundingBox.makeEmpty();
			for (let n = 0; n < t; n++) this.getMatrixAt(n, Jo), Zo.copy(e.boundingBox).applyMatrix4(Jo), this.boundingBox.union(Zo);
		}
		computeBoundingSphere() {
			let e = this.geometry, t = this.count;
			this.boundingSphere === null && (this.boundingSphere = new yi()), e.boundingSphere === null && e.computeBoundingSphere(), this.boundingSphere.makeEmpty();
			for (let n = 0; n < t; n++) this.getMatrixAt(n, Jo), es.copy(e.boundingSphere).applyMatrix4(Jo), this.boundingSphere.union(es);
		}
		copy(e, t) {
			return super.copy(e, t), this.instanceMatrix.copy(e.instanceMatrix), e.morphTexture !== null && (this.morphTexture = e.morphTexture.clone()), e.instanceColor !== null && (this.instanceColor = e.instanceColor.clone()), this.count = e.count, e.boundingBox !== null && (this.boundingBox = e.boundingBox.clone()), e.boundingSphere !== null && (this.boundingSphere = e.boundingSphere.clone()), this;
		}
		getColorAt(e, t) {
			t.fromArray(this.instanceColor.array, e * 3);
		}
		getMatrixAt(e, t) {
			t.fromArray(this.instanceMatrix.array, e * 16);
		}
		getMorphAt(e, t) {
			let n = t.morphTargetInfluences, r = this.morphTexture.source.data.data, i = e * (n.length + 1) + 1;
			for (let e = 0; e < n.length; e++) n[e] = r[i + e];
		}
		raycast(e, t) {
			let n = this.matrixWorld, r = this.count;
			if ($o.geometry = this.geometry, $o.material = this.material, $o.material !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(), es.copy(this.boundingSphere), es.applyMatrix4(n), e.ray.intersectsSphere(es) !== !1)) for (let i = 0; i < r; i++) {
				this.getMatrixAt(i, Jo), Yo.multiplyMatrices(n, Jo), $o.matrixWorld = Yo, $o.raycast(e, Xo);
				for (let e = 0, n = Xo.length; e < n; e++) {
					let n = Xo[e];
					n.instanceId = i, n.object = this, t.push(n);
				}
				Xo.length = 0;
			}
		}
		setColorAt(e, t) {
			this.instanceColor === null && (this.instanceColor = new qo(new Float32Array(this.instanceMatrix.count * 3).fill(1), 3)), t.toArray(this.instanceColor.array, e * 3);
		}
		setMatrixAt(e, t) {
			t.toArray(this.instanceMatrix.array, e * 16);
		}
		setMorphAt(e, t) {
			let n = t.morphTargetInfluences, r = n.length + 1;
			this.morphTexture === null && (this.morphTexture = new Uo(new Float32Array(r * this.count), r, this.count, Dn, hn));
			let i = this.morphTexture.source.data.data, a = 0;
			for (let e = 0; e < n.length; e++) a += n[e];
			let o = this.geometry.morphTargetsRelative ? 1 : 1 - a, s = r * e;
			i[s] = o, i.set(n, s + 1);
		}
		updateMorphTargets() {}
		dispose() {
			this.dispatchEvent({ type: "dispose" }), this.morphTexture !== null && (this.morphTexture.dispose(), this.morphTexture = null);
		}
	}, ns = /*@__PURE__*/ new U(), rs = /*@__PURE__*/ new U(), is = /*@__PURE__*/ new W(), as = class {
		constructor(e = new U(1, 0, 0), t = 0) {
			this.isPlane = !0, this.normal = e, this.constant = t;
		}
		set(e, t) {
			return this.normal.copy(e), this.constant = t, this;
		}
		setComponents(e, t, n, r) {
			return this.normal.set(e, t, n), this.constant = r, this;
		}
		setFromNormalAndCoplanarPoint(e, t) {
			return this.normal.copy(e), this.constant = -t.dot(this.normal), this;
		}
		setFromCoplanarPoints(e, t, n) {
			let r = ns.subVectors(n, t).cross(rs.subVectors(e, t)).normalize();
			return this.setFromNormalAndCoplanarPoint(r, e), this;
		}
		copy(e) {
			return this.normal.copy(e.normal), this.constant = e.constant, this;
		}
		normalize() {
			let e = 1 / this.normal.length();
			return this.normal.multiplyScalar(e), this.constant *= e, this;
		}
		negate() {
			return this.constant *= -1, this.normal.negate(), this;
		}
		distanceToPoint(e) {
			return this.normal.dot(e) + this.constant;
		}
		distanceToSphere(e) {
			return this.distanceToPoint(e.center) - e.radius;
		}
		projectPoint(e, t) {
			return t.copy(e).addScaledVector(this.normal, -this.distanceToPoint(e));
		}
		intersectLine(e, t) {
			let n = e.delta(ns), r = this.normal.dot(n);
			if (r === 0) return this.distanceToPoint(e.start) === 0 ? t.copy(e.start) : null;
			let i = -(e.start.dot(this.normal) + this.constant) / r;
			return i < 0 || i > 1 ? null : t.copy(e.start).addScaledVector(n, i);
		}
		intersectsLine(e) {
			let t = this.distanceToPoint(e.start), n = this.distanceToPoint(e.end);
			return t < 0 && n > 0 || n < 0 && t > 0;
		}
		intersectsBox(e) {
			return e.intersectsPlane(this);
		}
		intersectsSphere(e) {
			return e.intersectsPlane(this);
		}
		coplanarPoint(e) {
			return e.copy(this.normal).multiplyScalar(-this.constant);
		}
		applyMatrix4(e, t) {
			let n = t || is.getNormalMatrix(e), r = this.coplanarPoint(ns).applyMatrix4(e), i = this.normal.applyMatrix3(n).normalize();
			return this.constant = -r.dot(i), this;
		}
		translate(e) {
			return this.constant -= e.dot(this.normal), this;
		}
		equals(e) {
			return e.normal.equals(this.normal) && e.constant === this.constant;
		}
		clone() {
			return new this.constructor().copy(this);
		}
	}, os = /*@__PURE__*/ new yi(), ss = /*@__PURE__*/ new H(.5, .5), cs = /*@__PURE__*/ new U(), ls = class {
		constructor(e = new as(), t = new as(), n = new as(), r = new as(), i = new as(), a = new as()) {
			this.planes = [
				e,
				t,
				n,
				r,
				i,
				a
			];
		}
		set(e, t, n, r, i, a) {
			let o = this.planes;
			return o[0].copy(e), o[1].copy(t), o[2].copy(n), o[3].copy(r), o[4].copy(i), o[5].copy(a), this;
		}
		copy(e) {
			let t = this.planes;
			for (let n = 0; n < 6; n++) t[n].copy(e.planes[n]);
			return this;
		}
		setFromProjectionMatrix(e, t = kr, n = !1) {
			let r = this.planes, i = e.elements, a = i[0], o = i[1], s = i[2], c = i[3], l = i[4], u = i[5], d = i[6], f = i[7], p = i[8], m = i[9], h = i[10], g = i[11], _ = i[12], v = i[13], y = i[14], b = i[15];
			if (r[0].setComponents(c - a, f - l, g - p, b - _).normalize(), r[1].setComponents(c + a, f + l, g + p, b + _).normalize(), r[2].setComponents(c + o, f + u, g + m, b + v).normalize(), r[3].setComponents(c - o, f - u, g - m, b - v).normalize(), n) r[4].setComponents(s, d, h, y).normalize(), r[5].setComponents(c - s, f - d, g - h, b - y).normalize();
			else if (r[4].setComponents(c - s, f - d, g - h, b - y).normalize(), t === 2e3) r[5].setComponents(c + s, f + d, g + h, b + y).normalize();
			else if (t === 2001) r[5].setComponents(s, d, h, y).normalize();
			else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + t);
			return this;
		}
		intersectsObject(e) {
			if (e.boundingSphere !== void 0) e.boundingSphere === null && e.computeBoundingSphere(), os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);
			else {
				let t = e.geometry;
				t.boundingSphere === null && t.computeBoundingSphere(), os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld);
			}
			return this.intersectsSphere(os);
		}
		intersectsSprite(e) {
			os.center.set(0, 0, 0);
			let t = ss.distanceTo(e.center);
			return os.radius = .7071067811865476 + t, os.applyMatrix4(e.matrixWorld), this.intersectsSphere(os);
		}
		intersectsSphere(e) {
			let t = this.planes, n = e.center, r = -e.radius;
			for (let e = 0; e < 6; e++) if (t[e].distanceToPoint(n) < r) return !1;
			return !0;
		}
		intersectsBox(e) {
			let t = this.planes;
			for (let n = 0; n < 6; n++) {
				let r = t[n];
				if (cs.x = r.normal.x > 0 ? e.max.x : e.min.x, cs.y = r.normal.y > 0 ? e.max.y : e.min.y, cs.z = r.normal.z > 0 ? e.max.z : e.min.z, r.distanceToPoint(cs) < 0) return !1;
			}
			return !0;
		}
		containsPoint(e) {
			let t = this.planes;
			for (let n = 0; n < 6; n++) if (t[n].distanceToPoint(e) < 0) return !1;
			return !0;
		}
		clone() {
			return new this.constructor().copy(this);
		}
	}, us = class extends ba {
		constructor(e) {
			super(), this.isLineBasicMaterial = !0, this.type = "LineBasicMaterial", this.color = new q(16777215), this.map = null, this.linewidth = 1, this.linecap = "round", this.linejoin = "round", this.fog = !0, this.setValues(e);
		}
		copy(e) {
			return super.copy(e), this.color.copy(e.color), this.map = e.map, this.linewidth = e.linewidth, this.linecap = e.linecap, this.linejoin = e.linejoin, this.fog = e.fog, this;
		}
	}, ds = /*@__PURE__*/ new U(), fs = /*@__PURE__*/ new U(), ps = /*@__PURE__*/ new K(), ms = /*@__PURE__*/ new Di(), hs = /*@__PURE__*/ new yi(), gs = /*@__PURE__*/ new U(), _s = /*@__PURE__*/ new U(), vs = class extends ea {
		constructor(e = new Fa(), t = new us()) {
			super(), this.isLine = !0, this.type = "Line", this.geometry = e, this.material = t, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.updateMorphTargets();
		}
		copy(e, t) {
			return super.copy(e, t), this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
		}
		computeLineDistances() {
			let e = this.geometry;
			if (e.index === null) {
				let t = e.attributes.position, n = [0];
				for (let e = 1, r = t.count; e < r; e++) ds.fromBufferAttribute(t, e - 1), fs.fromBufferAttribute(t, e), n[e] = n[e - 1], n[e] += ds.distanceTo(fs);
				e.setAttribute("lineDistance", new J(n, 1));
			} else F("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
			return this;
		}
		raycast(e, t) {
			let n = this.geometry, r = this.matrixWorld, i = e.params.Line.threshold, a = n.drawRange;
			if (n.boundingSphere === null && n.computeBoundingSphere(), hs.copy(n.boundingSphere), hs.applyMatrix4(r), hs.radius += i, e.ray.intersectsSphere(hs) === !1) return;
			ps.copy(r).invert(), ms.copy(e.ray).applyMatrix4(ps);
			let o = i / ((this.scale.x + this.scale.y + this.scale.z) / 3), s = o * o, c = this.isLineSegments ? 2 : 1, l = n.index, u = n.attributes.position;
			if (l !== null) {
				let n = Math.max(0, a.start), r = Math.min(l.count, a.start + a.count);
				for (let i = n, a = r - 1; i < a; i += c) {
					let n = l.getX(i), r = l.getX(i + 1), a = Je(this, e, ms, s, n, r, i);
					a && t.push(a);
				}
				if (this.isLineLoop) {
					let i = l.getX(r - 1), a = l.getX(n), o = Je(this, e, ms, s, i, a, r - 1);
					o && t.push(o);
				}
			} else {
				let n = Math.max(0, a.start), r = Math.min(u.count, a.start + a.count);
				for (let i = n, a = r - 1; i < a; i += c) {
					let n = Je(this, e, ms, s, i, i + 1, i);
					n && t.push(n);
				}
				if (this.isLineLoop) {
					let i = Je(this, e, ms, s, r - 1, n, r - 1);
					i && t.push(i);
				}
			}
		}
		updateMorphTargets() {
			let e = this.geometry.morphAttributes, t = Object.keys(e);
			if (t.length > 0) {
				let n = e[t[0]];
				if (n !== void 0) {
					this.morphTargetInfluences = [], this.morphTargetDictionary = {};
					for (let e = 0, t = n.length; e < t; e++) {
						let t = n[e].name || String(e);
						this.morphTargetInfluences.push(0), this.morphTargetDictionary[t] = e;
					}
				}
			}
		}
	}, ys = /*@__PURE__*/ new U(), bs = /*@__PURE__*/ new U(), xs = class extends vs {
		constructor(e, t) {
			super(e, t), this.isLineSegments = !0, this.type = "LineSegments";
		}
		computeLineDistances() {
			let e = this.geometry;
			if (e.index === null) {
				let t = e.attributes.position, n = [];
				for (let e = 0, r = t.count; e < r; e += 2) ys.fromBufferAttribute(t, e), bs.fromBufferAttribute(t, e + 1), n[e] = e === 0 ? 0 : n[e - 1], n[e + 1] = n[e] + ys.distanceTo(bs);
				e.setAttribute("lineDistance", new J(n, 1));
			} else F("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
			return this;
		}
	}, Ss = class extends vs {
		constructor(e, t) {
			super(e, t), this.isLineLoop = !0, this.type = "LineLoop";
		}
	}, Cs = class extends ba {
		constructor(e) {
			super(), this.isPointsMaterial = !0, this.type = "PointsMaterial", this.color = new q(16777215), this.map = null, this.alphaMap = null, this.size = 1, this.sizeAttenuation = !0, this.fog = !0, this.setValues(e);
		}
		copy(e) {
			return super.copy(e), this.color.copy(e.color), this.map = e.map, this.alphaMap = e.alphaMap, this.size = e.size, this.sizeAttenuation = e.sizeAttenuation, this.fog = e.fog, this;
		}
	}, ws = /*@__PURE__*/ new K(), Ts = /*@__PURE__*/ new Di(), Es = /*@__PURE__*/ new yi(), Ds = /*@__PURE__*/ new U(), Os = class extends ea {
		constructor(e = new Fa(), t = new Cs()) {
			super(), this.isPoints = !0, this.type = "Points", this.geometry = e, this.material = t, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.updateMorphTargets();
		}
		copy(e, t) {
			return super.copy(e, t), this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
		}
		raycast(e, t) {
			let n = this.geometry, r = this.matrixWorld, i = e.params.Points.threshold, a = n.drawRange;
			if (n.boundingSphere === null && n.computeBoundingSphere(), Es.copy(n.boundingSphere), Es.applyMatrix4(r), Es.radius += i, e.ray.intersectsSphere(Es) === !1) return;
			ws.copy(r).invert(), Ts.copy(e.ray).applyMatrix4(ws);
			let o = i / ((this.scale.x + this.scale.y + this.scale.z) / 3), s = o * o, c = n.index, l = n.attributes.position;
			if (c !== null) {
				let n = Math.max(0, a.start), i = Math.min(c.count, a.start + a.count);
				for (let a = n, o = i; a < o; a++) {
					let n = c.getX(a);
					Ds.fromBufferAttribute(l, n), Ye(Ds, n, s, r, e, t, this);
				}
			} else {
				let n = Math.max(0, a.start), i = Math.min(l.count, a.start + a.count);
				for (let a = n, o = i; a < o; a++) Ds.fromBufferAttribute(l, a), Ye(Ds, a, s, r, e, t, this);
			}
		}
		updateMorphTargets() {
			let e = this.geometry.morphAttributes, t = Object.keys(e);
			if (t.length > 0) {
				let n = e[t[0]];
				if (n !== void 0) {
					this.morphTargetInfluences = [], this.morphTargetDictionary = {};
					for (let e = 0, t = n.length; e < t; e++) {
						let t = n[e].name || String(e);
						this.morphTargetInfluences.push(0), this.morphTargetDictionary[t] = e;
					}
				}
			}
		}
	}, ks = class extends Xr {
		constructor(e, t, n, r, i, a, o, s, c) {
			super(e, t, n, r, i, a, o, s, c), this.isCanvasTexture = !0, this.needsUpdate = !0;
		}
	}, As = class extends Xr {
		constructor(e, t, n = mn, r, i, a, o = nn, s = nn, c, l = Tn, u = 1) {
			if (l !== 1026 && l !== 1027) throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
			super({
				width: e,
				height: t,
				depth: u
			}, r, i, a, o, s, l, n, c), this.isDepthTexture = !0, this.flipY = !1, this.generateMipmaps = !1, this.compareFunction = null;
		}
		copy(e) {
			return super.copy(e), this.source = new qr(Object.assign({}, e.image)), this.compareFunction = e.compareFunction, this;
		}
		toJSON(e) {
			let t = super.toJSON(e);
			return this.compareFunction !== null && (t.compareFunction = this.compareFunction), t;
		}
	}, js = class extends Xr {
		constructor(e = null) {
			super(), this.sourceTexture = e, this.isExternalTexture = !0;
		}
		copy(e) {
			return super.copy(e), this.sourceTexture = e.sourceTexture, this;
		}
	}, Ms = class e extends Fa {
		constructor(e = 1, t = 32, n = 0, r = Math.PI * 2) {
			super(), this.type = "CircleGeometry", this.parameters = {
				radius: e,
				segments: t,
				thetaStart: n,
				thetaLength: r
			}, t = Math.max(3, t);
			let i = [], a = [], o = [], s = [], c = new U(), l = new H();
			a.push(0, 0, 0), o.push(0, 0, 1), s.push(.5, .5);
			for (let i = 0, u = 3; i <= t; i++, u += 3) {
				let d = n + i / t * r;
				c.x = e * Math.cos(d), c.y = e * Math.sin(d), a.push(c.x, c.y, c.z), o.push(0, 0, 1), l.x = (a[u] / e + 1) / 2, l.y = (a[u + 1] / e + 1) / 2, s.push(l.x, l.y);
			}
			for (let e = 1; e <= t; e++) i.push(e, e + 1, 0);
			this.setIndex(i), this.setAttribute("position", new J(a, 3)), this.setAttribute("normal", new J(o, 3)), this.setAttribute("uv", new J(s, 2));
		}
		copy(e) {
			return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
		}
		static fromJSON(t) {
			return new e(t.radius, t.segments, t.thetaStart, t.thetaLength);
		}
	}, Ns = class e extends Fa {
		constructor(e = 1, t = 1, n = 1, r = 32, i = 1, a = !1, o = 0, s = Math.PI * 2) {
			super(), this.type = "CylinderGeometry", this.parameters = {
				radiusTop: e,
				radiusBottom: t,
				height: n,
				radialSegments: r,
				heightSegments: i,
				openEnded: a,
				thetaStart: o,
				thetaLength: s
			};
			let c = this;
			r = Math.floor(r), i = Math.floor(i);
			let l = [], u = [], d = [], f = [], p = 0, m = [], h = n / 2, g = 0;
			_(), a === !1 && (e > 0 && v(!0), t > 0 && v(!1)), this.setIndex(l), this.setAttribute("position", new J(u, 3)), this.setAttribute("normal", new J(d, 3)), this.setAttribute("uv", new J(f, 2));
			function _() {
				let a = new U(), _ = new U(), v = 0, y = (t - e) / n;
				for (let c = 0; c <= i; c++) {
					let l = [], g = c / i, v = g * (t - e) + e;
					for (let e = 0; e <= r; e++) {
						let t = e / r, i = t * s + o, c = Math.sin(i), m = Math.cos(i);
						_.x = v * c, _.y = -g * n + h, _.z = v * m, u.push(_.x, _.y, _.z), a.set(c, y, m).normalize(), d.push(a.x, a.y, a.z), f.push(t, 1 - g), l.push(p++);
					}
					m.push(l);
				}
				for (let n = 0; n < r; n++) for (let r = 0; r < i; r++) {
					let a = m[r][n], o = m[r + 1][n], s = m[r + 1][n + 1], c = m[r][n + 1];
					(e > 0 || r !== 0) && (l.push(a, o, c), v += 3), (t > 0 || r !== i - 1) && (l.push(o, s, c), v += 3);
				}
				c.addGroup(g, v, 0), g += v;
			}
			function v(n) {
				let i = p, a = new H(), m = new U(), _ = 0, v = n === !0 ? e : t, y = n === !0 ? 1 : -1;
				for (let e = 1; e <= r; e++) u.push(0, h * y, 0), d.push(0, y, 0), f.push(.5, .5), p++;
				let b = p;
				for (let e = 0; e <= r; e++) {
					let t = e / r * s + o, n = Math.cos(t), i = Math.sin(t);
					m.x = v * i, m.y = h * y, m.z = v * n, u.push(m.x, m.y, m.z), d.push(0, y, 0), a.x = n * .5 + .5, a.y = i * .5 * y + .5, f.push(a.x, a.y), p++;
				}
				for (let e = 0; e < r; e++) {
					let t = i + e, r = b + e;
					n === !0 ? l.push(r, r + 1, t) : l.push(r + 1, r, t), _ += 3;
				}
				c.addGroup(g, _, n === !0 ? 1 : 2), g += _;
			}
		}
		copy(e) {
			return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
		}
		static fromJSON(t) {
			return new e(t.radiusTop, t.radiusBottom, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength);
		}
	}, Ps = class e extends Ns {
		constructor(e = 1, t = 1, n = 32, r = 1, i = !1, a = 0, o = Math.PI * 2) {
			super(0, e, t, n, r, i, a, o), this.type = "ConeGeometry", this.parameters = {
				radius: e,
				height: t,
				radialSegments: n,
				heightSegments: r,
				openEnded: i,
				thetaStart: a,
				thetaLength: o
			};
		}
		static fromJSON(t) {
			return new e(t.radius, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength);
		}
	}, Fs = class e extends Fa {
		constructor(e = [], t = [], n = 1, r = 0) {
			super(), this.type = "PolyhedronGeometry", this.parameters = {
				vertices: e,
				indices: t,
				radius: n,
				detail: r
			};
			let i = [], a = [];
			o(r), c(n), l(), this.setAttribute("position", new J(i, 3)), this.setAttribute("normal", new J(i.slice(), 3)), this.setAttribute("uv", new J(a, 2)), r === 0 ? this.computeVertexNormals() : this.normalizeNormals();
			function o(e) {
				let n = new U(), r = new U(), i = new U();
				for (let a = 0; a < t.length; a += 3) f(t[a + 0], n), f(t[a + 1], r), f(t[a + 2], i), s(n, r, i, e);
			}
			function s(e, t, n, r) {
				let i = r + 1, a = [];
				for (let r = 0; r <= i; r++) {
					a[r] = [];
					let o = e.clone().lerp(n, r / i), s = t.clone().lerp(n, r / i), c = i - r;
					for (let e = 0; e <= c; e++) e === 0 && r === i ? a[r][e] = o : a[r][e] = o.clone().lerp(s, e / c);
				}
				for (let e = 0; e < i; e++) for (let t = 0; t < 2 * (i - e) - 1; t++) {
					let n = Math.floor(t / 2);
					t % 2 == 0 ? (d(a[e][n + 1]), d(a[e + 1][n]), d(a[e][n])) : (d(a[e][n + 1]), d(a[e + 1][n + 1]), d(a[e + 1][n]));
				}
			}
			function c(e) {
				let t = new U();
				for (let n = 0; n < i.length; n += 3) t.x = i[n + 0], t.y = i[n + 1], t.z = i[n + 2], t.normalize().multiplyScalar(e), i[n + 0] = t.x, i[n + 1] = t.y, i[n + 2] = t.z;
			}
			function l() {
				let e = new U();
				for (let t = 0; t < i.length; t += 3) {
					e.x = i[t + 0], e.y = i[t + 1], e.z = i[t + 2];
					let n = h(e) / 2 / Math.PI + .5, r = g(e) / Math.PI + .5;
					a.push(n, 1 - r);
				}
				p(), u();
			}
			function u() {
				for (let e = 0; e < a.length; e += 6) {
					let t = a[e + 0], n = a[e + 2], r = a[e + 4];
					Math.max(t, n, r) > .9 && Math.min(t, n, r) < .1 && (t < .2 && (a[e + 0] += 1), n < .2 && (a[e + 2] += 1), r < .2 && (a[e + 4] += 1));
				}
			}
			function d(e) {
				i.push(e.x, e.y, e.z);
			}
			function f(t, n) {
				let r = t * 3;
				n.x = e[r + 0], n.y = e[r + 1], n.z = e[r + 2];
			}
			function p() {
				let e = new U(), t = new U(), n = new U(), r = new U(), o = new H(), s = new H(), c = new H();
				for (let l = 0, u = 0; l < i.length; l += 9, u += 6) {
					e.set(i[l + 0], i[l + 1], i[l + 2]), t.set(i[l + 3], i[l + 4], i[l + 5]), n.set(i[l + 6], i[l + 7], i[l + 8]), o.set(a[u + 0], a[u + 1]), s.set(a[u + 2], a[u + 3]), c.set(a[u + 4], a[u + 5]), r.copy(e).add(t).add(n).divideScalar(3);
					let d = h(r);
					m(o, u + 0, e, d), m(s, u + 2, t, d), m(c, u + 4, n, d);
				}
			}
			function m(e, t, n, r) {
				r < 0 && e.x === 1 && (a[t] = e.x - 1), n.x === 0 && n.z === 0 && (a[t] = r / 2 / Math.PI + .5);
			}
			function h(e) {
				return Math.atan2(e.z, -e.x);
			}
			function g(e) {
				return Math.atan2(-e.y, Math.sqrt(e.x * e.x + e.z * e.z));
			}
		}
		copy(e) {
			return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
		}
		static fromJSON(t) {
			return new e(t.vertices, t.indices, t.radius, t.details);
		}
	}, Is = class {
		constructor() {
			this.type = "Curve", this.arcLengthDivisions = 200, this.needsUpdate = !1, this.cacheArcLengths = null;
		}
		getPoint() {
			F("Curve: .getPoint() not implemented.");
		}
		getPointAt(e, t) {
			let n = this.getUtoTmapping(e);
			return this.getPoint(n, t);
		}
		getPoints(e = 5) {
			let t = [];
			for (let n = 0; n <= e; n++) t.push(this.getPoint(n / e));
			return t;
		}
		getSpacedPoints(e = 5) {
			let t = [];
			for (let n = 0; n <= e; n++) t.push(this.getPointAt(n / e));
			return t;
		}
		getLength() {
			let e = this.getLengths();
			return e[e.length - 1];
		}
		getLengths(e = this.arcLengthDivisions) {
			if (this.cacheArcLengths && this.cacheArcLengths.length === e + 1 && !this.needsUpdate) return this.cacheArcLengths;
			this.needsUpdate = !1;
			let t = [], n, r = this.getPoint(0), i = 0;
			t.push(0);
			for (let a = 1; a <= e; a++) n = this.getPoint(a / e), i += n.distanceTo(r), t.push(i), r = n;
			return this.cacheArcLengths = t, t;
		}
		updateArcLengths() {
			this.needsUpdate = !0, this.getLengths();
		}
		getUtoTmapping(e, t = null) {
			let n = this.getLengths(), r = 0, i = n.length, a;
			a = t || e * n[i - 1];
			let o = 0, s = i - 1, c;
			for (; o <= s;) if (r = Math.floor(o + (s - o) / 2), c = n[r] - a, c < 0) o = r + 1;
			else if (c > 0) s = r - 1;
			else {
				s = r;
				break;
			}
			if (r = s, n[r] === a) return r / (i - 1);
			let l = n[r], u = n[r + 1] - l, d = (a - l) / u;
			return (r + d) / (i - 1);
		}
		getTangent(e, t) {
			let n = 1e-4, r = e - n, i = e + n;
			r < 0 && (r = 0), i > 1 && (i = 1);
			let a = this.getPoint(r), o = this.getPoint(i), s = t || (a.isVector2 ? new H() : new U());
			return s.copy(o).sub(a).normalize(), s;
		}
		getTangentAt(e, t) {
			let n = this.getUtoTmapping(e);
			return this.getTangent(n, t);
		}
		computeFrenetFrames(e, t = !1) {
			let n = new U(), r = [], i = [], a = [], o = new U(), s = new K();
			for (let t = 0; t <= e; t++) {
				let n = t / e;
				r[t] = this.getTangentAt(n, new U());
			}
			i[0] = new U(), a[0] = new U();
			let c = Number.MAX_VALUE, l = Math.abs(r[0].x), u = Math.abs(r[0].y), d = Math.abs(r[0].z);
			l <= c && (c = l, n.set(1, 0, 0)), u <= c && (c = u, n.set(0, 1, 0)), d <= c && n.set(0, 0, 1), o.crossVectors(r[0], n).normalize(), i[0].crossVectors(r[0], o), a[0].crossVectors(r[0], i[0]);
			for (let t = 1; t <= e; t++) {
				if (i[t] = i[t - 1].clone(), a[t] = a[t - 1].clone(), o.crossVectors(r[t - 1], r[t]), o.length() > 2 ** -52) {
					o.normalize();
					let e = Math.acos(L(r[t - 1].dot(r[t]), -1, 1));
					i[t].applyMatrix4(s.makeRotationAxis(o, e));
				}
				a[t].crossVectors(r[t], i[t]);
			}
			if (t === !0) {
				let t = Math.acos(L(i[0].dot(i[e]), -1, 1));
				t /= e, r[0].dot(o.crossVectors(i[0], i[e])) > 0 && (t = -t);
				for (let n = 1; n <= e; n++) i[n].applyMatrix4(s.makeRotationAxis(r[n], t * n)), a[n].crossVectors(r[n], i[n]);
			}
			return {
				tangents: r,
				normals: i,
				binormals: a
			};
		}
		clone() {
			return new this.constructor().copy(this);
		}
		copy(e) {
			return this.arcLengthDivisions = e.arcLengthDivisions, this;
		}
		toJSON() {
			let e = { metadata: {
				version: 4.7,
				type: "Curve",
				generator: "Curve.toJSON"
			} };
			return e.arcLengthDivisions = this.arcLengthDivisions, e.type = this.type, e;
		}
		fromJSON(e) {
			return this.arcLengthDivisions = e.arcLengthDivisions, this;
		}
	}, Ls = class extends Is {
		constructor(e = 0, t = 0, n = 1, r = 1, i = 0, a = Math.PI * 2, o = !1, s = 0) {
			super(), this.isEllipseCurve = !0, this.type = "EllipseCurve", this.aX = e, this.aY = t, this.xRadius = n, this.yRadius = r, this.aStartAngle = i, this.aEndAngle = a, this.aClockwise = o, this.aRotation = s;
		}
		getPoint(e, t = new H()) {
			let n = t, r = Math.PI * 2, i = this.aEndAngle - this.aStartAngle, a = Math.abs(i) < 2 ** -52;
			for (; i < 0;) i += r;
			for (; i > r;) i -= r;
			i < 2 ** -52 && (i = a ? 0 : r), this.aClockwise === !0 && !a && (i === r ? i = -r : i -= r);
			let o = this.aStartAngle + e * i, s = this.aX + this.xRadius * Math.cos(o), c = this.aY + this.yRadius * Math.sin(o);
			if (this.aRotation !== 0) {
				let e = Math.cos(this.aRotation), t = Math.sin(this.aRotation), n = s - this.aX, r = c - this.aY;
				s = n * e - r * t + this.aX, c = n * t + r * e + this.aY;
			}
			return n.set(s, c);
		}
		copy(e) {
			return super.copy(e), this.aX = e.aX, this.aY = e.aY, this.xRadius = e.xRadius, this.yRadius = e.yRadius, this.aStartAngle = e.aStartAngle, this.aEndAngle = e.aEndAngle, this.aClockwise = e.aClockwise, this.aRotation = e.aRotation, this;
		}
		toJSON() {
			let e = super.toJSON();
			return e.aX = this.aX, e.aY = this.aY, e.xRadius = this.xRadius, e.yRadius = this.yRadius, e.aStartAngle = this.aStartAngle, e.aEndAngle = this.aEndAngle, e.aClockwise = this.aClockwise, e.aRotation = this.aRotation, e;
		}
		fromJSON(e) {
			return super.fromJSON(e), this.aX = e.aX, this.aY = e.aY, this.xRadius = e.xRadius, this.yRadius = e.yRadius, this.aStartAngle = e.aStartAngle, this.aEndAngle = e.aEndAngle, this.aClockwise = e.aClockwise, this.aRotation = e.aRotation, this;
		}
	}, Rs = class extends Ls {
		constructor(e, t, n, r, i, a) {
			super(e, t, n, n, r, i, a), this.isArcCurve = !0, this.type = "ArcCurve";
		}
	}, zs = /*@__PURE__*/ new U(), Bs = /*@__PURE__*/ new Xe(), Vs = /*@__PURE__*/ new Xe(), Hs = /*@__PURE__*/ new Xe(), Us = class extends Is {
		constructor(e = [], t = !1, n = "centripetal", r = .5) {
			super(), this.isCatmullRomCurve3 = !0, this.type = "CatmullRomCurve3", this.points = e, this.closed = t, this.curveType = n, this.tension = r;
		}
		getPoint(e, t = new U()) {
			let n = t, r = this.points, i = r.length, a = (i - +!this.closed) * e, o = Math.floor(a), s = a - o;
			this.closed ? o += o > 0 ? 0 : (Math.floor(Math.abs(o) / i) + 1) * i : s === 0 && o === i - 1 && (o = i - 2, s = 1);
			let c, l;
			this.closed || o > 0 ? c = r[(o - 1) % i] : (zs.subVectors(r[0], r[1]).add(r[0]), c = zs);
			let u = r[o % i], d = r[(o + 1) % i];
			if (this.closed || o + 2 < i ? l = r[(o + 2) % i] : (zs.subVectors(r[i - 1], r[i - 2]).add(r[i - 1]), l = zs), this.curveType === "centripetal" || this.curveType === "chordal") {
				let e = this.curveType === "chordal" ? .5 : .25, t = c.distanceToSquared(u) ** +e, n = u.distanceToSquared(d) ** +e, r = d.distanceToSquared(l) ** +e;
				n < 1e-4 && (n = 1), t < 1e-4 && (t = n), r < 1e-4 && (r = n), Bs.initNonuniformCatmullRom(c.x, u.x, d.x, l.x, t, n, r), Vs.initNonuniformCatmullRom(c.y, u.y, d.y, l.y, t, n, r), Hs.initNonuniformCatmullRom(c.z, u.z, d.z, l.z, t, n, r);
			} else this.curveType === "catmullrom" && (Bs.initCatmullRom(c.x, u.x, d.x, l.x, this.tension), Vs.initCatmullRom(c.y, u.y, d.y, l.y, this.tension), Hs.initCatmullRom(c.z, u.z, d.z, l.z, this.tension));
			return n.set(Bs.calc(s), Vs.calc(s), Hs.calc(s)), n;
		}
		copy(e) {
			super.copy(e), this.points = [];
			for (let t = 0, n = e.points.length; t < n; t++) {
				let n = e.points[t];
				this.points.push(n.clone());
			}
			return this.closed = e.closed, this.curveType = e.curveType, this.tension = e.tension, this;
		}
		toJSON() {
			let e = super.toJSON();
			e.points = [];
			for (let t = 0, n = this.points.length; t < n; t++) {
				let n = this.points[t];
				e.points.push(n.toArray());
			}
			return e.closed = this.closed, e.curveType = this.curveType, e.tension = this.tension, e;
		}
		fromJSON(e) {
			super.fromJSON(e), this.points = [];
			for (let t = 0, n = e.points.length; t < n; t++) {
				let n = e.points[t];
				this.points.push(new U().fromArray(n));
			}
			return this.closed = e.closed, this.curveType = e.curveType, this.tension = e.tension, this;
		}
	}, Ws = class extends Is {
		constructor(e = new H(), t = new H(), n = new H(), r = new H()) {
			super(), this.isCubicBezierCurve = !0, this.type = "CubicBezierCurve", this.v0 = e, this.v1 = t, this.v2 = n, this.v3 = r;
		}
		getPoint(e, t = new H()) {
			let n = t, r = this.v0, i = this.v1, a = this.v2, o = this.v3;
			return n.set(ot(e, r.x, i.x, a.x, o.x), ot(e, r.y, i.y, a.y, o.y)), n;
		}
		copy(e) {
			return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this.v3.copy(e.v3), this;
		}
		toJSON() {
			let e = super.toJSON();
			return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e.v3 = this.v3.toArray(), e;
		}
		fromJSON(e) {
			return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this.v3.fromArray(e.v3), this;
		}
	}, Gs = class extends Is {
		constructor(e = new U(), t = new U(), n = new U(), r = new U()) {
			super(), this.isCubicBezierCurve3 = !0, this.type = "CubicBezierCurve3", this.v0 = e, this.v1 = t, this.v2 = n, this.v3 = r;
		}
		getPoint(e, t = new U()) {
			let n = t, r = this.v0, i = this.v1, a = this.v2, o = this.v3;
			return n.set(ot(e, r.x, i.x, a.x, o.x), ot(e, r.y, i.y, a.y, o.y), ot(e, r.z, i.z, a.z, o.z)), n;
		}
		copy(e) {
			return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this.v3.copy(e.v3), this;
		}
		toJSON() {
			let e = super.toJSON();
			return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e.v3 = this.v3.toArray(), e;
		}
		fromJSON(e) {
			return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this.v3.fromArray(e.v3), this;
		}
	}, Ks = class extends Is {
		constructor(e = new H(), t = new H()) {
			super(), this.isLineCurve = !0, this.type = "LineCurve", this.v1 = e, this.v2 = t;
		}
		getPoint(e, t = new H()) {
			let n = t;
			return e === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(e).add(this.v1)), n;
		}
		getPointAt(e, t) {
			return this.getPoint(e, t);
		}
		getTangent(e, t = new H()) {
			return t.subVectors(this.v2, this.v1).normalize();
		}
		getTangentAt(e, t) {
			return this.getTangent(e, t);
		}
		copy(e) {
			return super.copy(e), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
		}
		toJSON() {
			let e = super.toJSON();
			return e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
		}
		fromJSON(e) {
			return super.fromJSON(e), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
		}
	}, qs = class extends Is {
		constructor(e = new U(), t = new U()) {
			super(), this.isLineCurve3 = !0, this.type = "LineCurve3", this.v1 = e, this.v2 = t;
		}
		getPoint(e, t = new U()) {
			let n = t;
			return e === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(e).add(this.v1)), n;
		}
		getPointAt(e, t) {
			return this.getPoint(e, t);
		}
		getTangent(e, t = new U()) {
			return t.subVectors(this.v2, this.v1).normalize();
		}
		getTangentAt(e, t) {
			return this.getTangent(e, t);
		}
		copy(e) {
			return super.copy(e), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
		}
		toJSON() {
			let e = super.toJSON();
			return e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
		}
		fromJSON(e) {
			return super.fromJSON(e), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
		}
	}, Js = class extends Is {
		constructor(e = new H(), t = new H(), n = new H()) {
			super(), this.isQuadraticBezierCurve = !0, this.type = "QuadraticBezierCurve", this.v0 = e, this.v1 = t, this.v2 = n;
		}
		getPoint(e, t = new H()) {
			let n = t, r = this.v0, i = this.v1, a = this.v2;
			return n.set(tt(e, r.x, i.x, a.x), tt(e, r.y, i.y, a.y)), n;
		}
		copy(e) {
			return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
		}
		toJSON() {
			let e = super.toJSON();
			return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
		}
		fromJSON(e) {
			return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
		}
	}, Ys = class extends Is {
		constructor(e = new U(), t = new U(), n = new U()) {
			super(), this.isQuadraticBezierCurve3 = !0, this.type = "QuadraticBezierCurve3", this.v0 = e, this.v1 = t, this.v2 = n;
		}
		getPoint(e, t = new U()) {
			let n = t, r = this.v0, i = this.v1, a = this.v2;
			return n.set(tt(e, r.x, i.x, a.x), tt(e, r.y, i.y, a.y), tt(e, r.z, i.z, a.z)), n;
		}
		copy(e) {
			return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
		}
		toJSON() {
			let e = super.toJSON();
			return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
		}
		fromJSON(e) {
			return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
		}
	}, Xs = class extends Is {
		constructor(e = []) {
			super(), this.isSplineCurve = !0, this.type = "SplineCurve", this.points = e;
		}
		getPoint(e, t = new H()) {
			let n = t, r = this.points, i = (r.length - 1) * e, a = Math.floor(i), o = i - a, s = r[a === 0 ? a : a - 1], c = r[a], l = r[a > r.length - 2 ? r.length - 1 : a + 1], u = r[a > r.length - 3 ? r.length - 1 : a + 2];
			return n.set(Ze(o, s.x, c.x, l.x, u.x), Ze(o, s.y, c.y, l.y, u.y)), n;
		}
		copy(e) {
			super.copy(e), this.points = [];
			for (let t = 0, n = e.points.length; t < n; t++) {
				let n = e.points[t];
				this.points.push(n.clone());
			}
			return this;
		}
		toJSON() {
			let e = super.toJSON();
			e.points = [];
			for (let t = 0, n = this.points.length; t < n; t++) {
				let n = this.points[t];
				e.points.push(n.toArray());
			}
			return e;
		}
		fromJSON(e) {
			super.fromJSON(e), this.points = [];
			for (let t = 0, n = e.points.length; t < n; t++) {
				let n = e.points[t];
				this.points.push(new H().fromArray(n));
			}
			return this;
		}
	}, Zs = /*#__PURE__*/ Object.freeze({
		__proto__: null,
		ArcCurve: Rs,
		CatmullRomCurve3: Us,
		CubicBezierCurve: Ws,
		CubicBezierCurve3: Gs,
		EllipseCurve: Ls,
		LineCurve: Ks,
		LineCurve3: qs,
		QuadraticBezierCurve: Js,
		QuadraticBezierCurve3: Ys,
		SplineCurve: Xs
	}), Qs = class extends Is {
		constructor() {
			super(), this.type = "CurvePath", this.curves = [], this.autoClose = !1;
		}
		add(e) {
			this.curves.push(e);
		}
		closePath() {
			let e = this.curves[0].getPoint(0), t = this.curves[this.curves.length - 1].getPoint(1);
			if (!e.equals(t)) {
				let n = e.isVector2 === !0 ? "LineCurve" : "LineCurve3";
				this.curves.push(new Zs[n](t, e));
			}
			return this;
		}
		getPoint(e, t) {
			let n = e * this.getLength(), r = this.getCurveLengths(), i = 0;
			for (; i < r.length;) {
				if (r[i] >= n) {
					let e = r[i] - n, a = this.curves[i], o = a.getLength(), s = o === 0 ? 0 : 1 - e / o;
					return a.getPointAt(s, t);
				}
				i++;
			}
			return null;
		}
		getLength() {
			let e = this.getCurveLengths();
			return e[e.length - 1];
		}
		updateArcLengths() {
			this.needsUpdate = !0, this.cacheLengths = null, this.getCurveLengths();
		}
		getCurveLengths() {
			if (this.cacheLengths && this.cacheLengths.length === this.curves.length) return this.cacheLengths;
			let e = [], t = 0;
			for (let n = 0, r = this.curves.length; n < r; n++) t += this.curves[n].getLength(), e.push(t);
			return this.cacheLengths = e, e;
		}
		getSpacedPoints(e = 40) {
			let t = [];
			for (let n = 0; n <= e; n++) t.push(this.getPoint(n / e));
			return this.autoClose && t.push(t[0]), t;
		}
		getPoints(e = 12) {
			let t = [], n;
			for (let r = 0, i = this.curves; r < i.length; r++) {
				let a = i[r], o = a.isEllipseCurve ? e * 2 : a.isLineCurve || a.isLineCurve3 ? 1 : a.isSplineCurve ? e * a.points.length : e, s = a.getPoints(o);
				for (let e = 0; e < s.length; e++) {
					let r = s[e];
					n && n.equals(r) || (t.push(r), n = r);
				}
			}
			return this.autoClose && t.length > 1 && !t[t.length - 1].equals(t[0]) && t.push(t[0]), t;
		}
		copy(e) {
			super.copy(e), this.curves = [];
			for (let t = 0, n = e.curves.length; t < n; t++) {
				let n = e.curves[t];
				this.curves.push(n.clone());
			}
			return this.autoClose = e.autoClose, this;
		}
		toJSON() {
			let e = super.toJSON();
			e.autoClose = this.autoClose, e.curves = [];
			for (let t = 0, n = this.curves.length; t < n; t++) {
				let n = this.curves[t];
				e.curves.push(n.toJSON());
			}
			return e;
		}
		fromJSON(e) {
			super.fromJSON(e), this.autoClose = e.autoClose, this.curves = [];
			for (let t = 0, n = e.curves.length; t < n; t++) {
				let n = e.curves[t];
				this.curves.push(new Zs[n.type]().fromJSON(n));
			}
			return this;
		}
	}, $s = class extends Qs {
		constructor(e) {
			super(), this.type = "Path", this.currentPoint = new H(), e && this.setFromPoints(e);
		}
		setFromPoints(e) {
			this.moveTo(e[0].x, e[0].y);
			for (let t = 1, n = e.length; t < n; t++) this.lineTo(e[t].x, e[t].y);
			return this;
		}
		moveTo(e, t) {
			return this.currentPoint.set(e, t), this;
		}
		lineTo(e, t) {
			let n = new Ks(this.currentPoint.clone(), new H(e, t));
			return this.curves.push(n), this.currentPoint.set(e, t), this;
		}
		quadraticCurveTo(e, t, n, r) {
			let i = new Js(this.currentPoint.clone(), new H(e, t), new H(n, r));
			return this.curves.push(i), this.currentPoint.set(n, r), this;
		}
		bezierCurveTo(e, t, n, r, i, a) {
			let o = new Ws(this.currentPoint.clone(), new H(e, t), new H(n, r), new H(i, a));
			return this.curves.push(o), this.currentPoint.set(i, a), this;
		}
		splineThru(e) {
			let t = [this.currentPoint.clone()].concat(e), n = new Xs(t);
			return this.curves.push(n), this.currentPoint.copy(e[e.length - 1]), this;
		}
		arc(e, t, n, r, i, a) {
			let o = this.currentPoint.x, s = this.currentPoint.y;
			return this.absarc(e + o, t + s, n, r, i, a), this;
		}
		absarc(e, t, n, r, i, a) {
			return this.absellipse(e, t, n, n, r, i, a), this;
		}
		ellipse(e, t, n, r, i, a, o, s) {
			let c = this.currentPoint.x, l = this.currentPoint.y;
			return this.absellipse(e + c, t + l, n, r, i, a, o, s), this;
		}
		absellipse(e, t, n, r, i, a, o, s) {
			let c = new Ls(e, t, n, r, i, a, o, s);
			if (this.curves.length > 0) {
				let e = c.getPoint(0);
				e.equals(this.currentPoint) || this.lineTo(e.x, e.y);
			}
			this.curves.push(c);
			let l = c.getPoint(1);
			return this.currentPoint.copy(l), this;
		}
		copy(e) {
			return super.copy(e), this.currentPoint.copy(e.currentPoint), this;
		}
		toJSON() {
			let e = super.toJSON();
			return e.currentPoint = this.currentPoint.toArray(), e;
		}
		fromJSON(e) {
			return super.fromJSON(e), this.currentPoint.fromArray(e.currentPoint), this;
		}
	}, ec = class extends $s {
		constructor(e) {
			super(e), this.uuid = ve(), this.type = "Shape", this.holes = [];
		}
		getPointsHoles(e) {
			let t = [];
			for (let n = 0, r = this.holes.length; n < r; n++) t[n] = this.holes[n].getPoints(e);
			return t;
		}
		extractPoints(e) {
			return {
				shape: this.getPoints(e),
				holes: this.getPointsHoles(e)
			};
		}
		copy(e) {
			super.copy(e), this.holes = [];
			for (let t = 0, n = e.holes.length; t < n; t++) {
				let n = e.holes[t];
				this.holes.push(n.clone());
			}
			return this;
		}
		toJSON() {
			let e = super.toJSON();
			e.uuid = this.uuid, e.holes = [];
			for (let t = 0, n = this.holes.length; t < n; t++) {
				let n = this.holes[t];
				e.holes.push(n.toJSON());
			}
			return e;
		}
		fromJSON(e) {
			super.fromJSON(e), this.uuid = e.uuid, this.holes = [];
			for (let t = 0, n = e.holes.length; t < n; t++) {
				let n = e.holes[t];
				this.holes.push(new $s().fromJSON(n));
			}
			return this;
		}
	}, tc = class {
		static triangulate(e, t, n = 2) {
			return st(e, t, n);
		}
	}, nc = class e {
		static area(e) {
			let t = e.length, n = 0;
			for (let r = t - 1, i = 0; i < t; r = i++) n += e[r].x * e[i].y - e[i].x * e[r].y;
			return n * .5;
		}
		static isClockWise(t) {
			return e.area(t) < 0;
		}
		static triangulateShape(e, t) {
			let n = [], r = [], i = [];
			Bt(e), Vt(n, e);
			let a = e.length;
			t.forEach(Bt);
			for (let e = 0; e < t.length; e++) r.push(a), a += t[e].length, Vt(n, t[e]);
			let o = tc.triangulate(n, r);
			for (let e = 0; e < o.length; e += 3) i.push(o.slice(e, e + 3));
			return i;
		}
	}, rc = class e extends Fa {
		constructor(e = new ec([
			new H(.5, .5),
			new H(-.5, .5),
			new H(-.5, -.5),
			new H(.5, -.5)
		]), t = {}) {
			super(), this.type = "ExtrudeGeometry", this.parameters = {
				shapes: e,
				options: t
			}, e = Array.isArray(e) ? e : [e];
			let n = this, r = [], i = [];
			for (let t = 0, n = e.length; t < n; t++) {
				let n = e[t];
				a(n);
			}
			this.setAttribute("position", new J(r, 3)), this.setAttribute("uv", new J(i, 2)), this.computeVertexNormals();
			function a(e) {
				let a = [], o = t.curveSegments === void 0 ? 12 : t.curveSegments, s = t.steps === void 0 ? 1 : t.steps, c = t.depth === void 0 ? 1 : t.depth, l = t.bevelEnabled === void 0 || t.bevelEnabled, u = t.bevelThickness === void 0 ? .2 : t.bevelThickness, d = t.bevelSize === void 0 ? u - .1 : t.bevelSize, f = t.bevelOffset === void 0 ? 0 : t.bevelOffset, p = t.bevelSegments === void 0 ? 3 : t.bevelSegments, m = t.extrudePath, h = t.UVGenerator === void 0 ? ic : t.UVGenerator, g, _ = !1, v, y, b, x;
				m && (g = m.getSpacedPoints(s), _ = !0, l = !1, v = m.computeFrenetFrames(s, !1), y = new U(), b = new U(), x = new U()), l || (p = 0, u = 0, d = 0, f = 0);
				let S = e.extractPoints(o), C = S.shape, w = S.holes;
				if (!nc.isClockWise(C)) {
					C = C.reverse();
					for (let e = 0, t = w.length; e < t; e++) {
						let t = w[e];
						nc.isClockWise(t) && (w[e] = t.reverse());
					}
				}
				function T(e) {
					let t = e[0];
					for (let n = 1; n <= e.length; n++) {
						let r = n % e.length, i = e[r], a = i.x - t.x, o = i.y - t.y, s = a * a + o * o, c = Math.max(Math.abs(i.x), Math.abs(i.y), Math.abs(t.x), Math.abs(t.y));
						if (s <= 10000000000000001e-36 * c * c) {
							e.splice(r, 1), n--;
							continue;
						}
						t = i;
					}
				}
				T(C), w.forEach(T);
				let E = w.length, D = C;
				for (let e = 0; e < E; e++) {
					let t = w[e];
					C = C.concat(t);
				}
				function O(e, t, n) {
					return t || I("ExtrudeGeometry: vec does not exist"), e.clone().addScaledVector(t, n);
				}
				let k = C.length;
				function A(e, t, n) {
					let r, i, a, o = e.x - t.x, s = e.y - t.y, c = n.x - e.x, l = n.y - e.y, u = o * o + s * s, d = o * l - s * c;
					if (Math.abs(d) > 2 ** -52) {
						let d = Math.sqrt(u), f = Math.sqrt(c * c + l * l), p = t.x - s / d, m = t.y + o / d, h = n.x - l / f, g = n.y + c / f, _ = ((h - p) * l - (g - m) * c) / (o * l - s * c);
						r = p + o * _ - e.x, i = m + s * _ - e.y;
						let v = r * r + i * i;
						if (v <= 2) return new H(r, i);
						a = Math.sqrt(v / 2);
					} else {
						let e = !1;
						o > 2 ** -52 ? c > 2 ** -52 && (e = !0) : o < -(2 ** -52) ? c < -(2 ** -52) && (e = !0) : Math.sign(s) === Math.sign(l) && (e = !0), e ? (r = -s, i = o, a = Math.sqrt(u)) : (r = o, i = s, a = Math.sqrt(u / 2));
					}
					return new H(r / a, i / a);
				}
				let ee = [];
				for (let e = 0, t = D.length, n = t - 1, r = e + 1; e < t; e++, n++, r++) n === t && (n = 0), r === t && (r = 0), ee[e] = A(D[e], D[n], D[r]);
				let te = [], j, M = ee.concat();
				for (let e = 0, t = E; e < t; e++) {
					let t = w[e];
					j = [];
					for (let e = 0, n = t.length, r = n - 1, i = e + 1; e < n; e++, r++, i++) r === n && (r = 0), i === n && (i = 0), j[e] = A(t[e], t[r], t[i]);
					te.push(j), M = M.concat(j);
				}
				let N;
				if (p === 0) N = nc.triangulateShape(D, w);
				else {
					let e = [], t = [];
					for (let n = 0; n < p; n++) {
						let r = n / p, i = u * Math.cos(r * Math.PI / 2), a = d * Math.sin(r * Math.PI / 2) + f;
						for (let t = 0, n = D.length; t < n; t++) {
							let n = O(D[t], ee[t], a);
							se(n.x, n.y, -i), r === 0 && e.push(n);
						}
						for (let e = 0, n = E; e < n; e++) {
							let n = w[e];
							j = te[e];
							let o = [];
							for (let e = 0, t = n.length; e < t; e++) {
								let t = O(n[e], j[e], a);
								se(t.x, t.y, -i), r === 0 && o.push(t);
							}
							r === 0 && t.push(o);
						}
					}
					N = nc.triangulateShape(e, t);
				}
				let ne = N.length, re = d + f;
				for (let e = 0; e < k; e++) {
					let t = l ? O(C[e], M[e], re) : C[e];
					_ ? (b.copy(v.normals[0]).multiplyScalar(t.x), y.copy(v.binormals[0]).multiplyScalar(t.y), x.copy(g[0]).add(b).add(y), se(x.x, x.y, x.z)) : se(t.x, t.y, 0);
				}
				for (let e = 1; e <= s; e++) for (let t = 0; t < k; t++) {
					let n = l ? O(C[t], M[t], re) : C[t];
					_ ? (b.copy(v.normals[e]).multiplyScalar(n.x), y.copy(v.binormals[e]).multiplyScalar(n.y), x.copy(g[e]).add(b).add(y), se(x.x, x.y, x.z)) : se(n.x, n.y, c / s * e);
				}
				for (let e = p - 1; e >= 0; e--) {
					let t = e / p, n = u * Math.cos(t * Math.PI / 2), r = d * Math.sin(t * Math.PI / 2) + f;
					for (let e = 0, t = D.length; e < t; e++) {
						let t = O(D[e], ee[e], r);
						se(t.x, t.y, c + n);
					}
					for (let e = 0, t = w.length; e < t; e++) {
						let t = w[e];
						j = te[e];
						for (let e = 0, i = t.length; e < i; e++) {
							let i = O(t[e], j[e], r);
							_ ? se(i.x, i.y + g[s - 1].y, g[s - 1].x + n) : se(i.x, i.y, c + n);
						}
					}
				}
				ie(), ae();
				function ie() {
					let e = r.length / 3;
					if (l) {
						let e = 0, t = k * e;
						for (let e = 0; e < ne; e++) {
							let n = N[e];
							ce(n[2] + t, n[1] + t, n[0] + t);
						}
						e = s + p * 2, t = k * e;
						for (let e = 0; e < ne; e++) {
							let n = N[e];
							ce(n[0] + t, n[1] + t, n[2] + t);
						}
					} else {
						for (let e = 0; e < ne; e++) {
							let t = N[e];
							ce(t[2], t[1], t[0]);
						}
						for (let e = 0; e < ne; e++) {
							let t = N[e];
							ce(t[0] + k * s, t[1] + k * s, t[2] + k * s);
						}
					}
					n.addGroup(e, r.length / 3 - e, 0);
				}
				function ae() {
					let e = r.length / 3, t = 0;
					oe(D, t), t += D.length;
					for (let e = 0, n = w.length; e < n; e++) {
						let n = w[e];
						oe(n, t), t += n.length;
					}
					n.addGroup(e, r.length / 3 - e, 1);
				}
				function oe(e, t) {
					let n = e.length;
					for (; --n >= 0;) {
						let r = n, i = n - 1;
						i < 0 && (i = e.length - 1);
						for (let e = 0, n = s + p * 2; e < n; e++) {
							let n = k * e, a = k * (e + 1);
							le(t + r + n, t + i + n, t + i + a, t + r + a);
						}
					}
				}
				function se(e, t, n) {
					a.push(e), a.push(t), a.push(n);
				}
				function ce(e, t, i) {
					P(e), P(t), P(i);
					let a = r.length / 3, o = h.generateTopUV(n, r, a - 3, a - 2, a - 1);
					ue(o[0]), ue(o[1]), ue(o[2]);
				}
				function le(e, t, i, a) {
					P(e), P(t), P(a), P(t), P(i), P(a);
					let o = r.length / 3, s = h.generateSideWallUV(n, r, o - 6, o - 3, o - 2, o - 1);
					ue(s[0]), ue(s[1]), ue(s[3]), ue(s[1]), ue(s[2]), ue(s[3]);
				}
				function P(e) {
					r.push(a[e * 3 + 0]), r.push(a[e * 3 + 1]), r.push(a[e * 3 + 2]);
				}
				function ue(e) {
					i.push(e.x), i.push(e.y);
				}
			}
		}
		copy(e) {
			return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
		}
		toJSON() {
			let e = super.toJSON(), t = this.parameters.shapes, n = this.parameters.options;
			return Ht(t, n, e);
		}
		static fromJSON(t, n) {
			let r = [];
			for (let e = 0, i = t.shapes.length; e < i; e++) {
				let i = n[t.shapes[e]];
				r.push(i);
			}
			let i = t.options.extrudePath;
			return i !== void 0 && (t.options.extrudePath = new Zs[i.type]().fromJSON(i)), new e(r, t.options);
		}
	}, ic = {
		generateTopUV: function(e, t, n, r, i) {
			let a = t[n * 3], o = t[n * 3 + 1], s = t[r * 3], c = t[r * 3 + 1], l = t[i * 3], u = t[i * 3 + 1];
			return [
				new H(a, o),
				new H(s, c),
				new H(l, u)
			];
		},
		generateSideWallUV: function(e, t, n, r, i, a) {
			let o = t[n * 3], s = t[n * 3 + 1], c = t[n * 3 + 2], l = t[r * 3], u = t[r * 3 + 1], d = t[r * 3 + 2], f = t[i * 3], p = t[i * 3 + 1], m = t[i * 3 + 2], h = t[a * 3], g = t[a * 3 + 1], _ = t[a * 3 + 2];
			return Math.abs(s - u) < Math.abs(o - l) ? [
				new H(o, 1 - c),
				new H(l, 1 - d),
				new H(f, 1 - m),
				new H(h, 1 - _)
			] : [
				new H(s, 1 - c),
				new H(u, 1 - d),
				new H(p, 1 - m),
				new H(g, 1 - _)
			];
		}
	}, ac = class e extends Fs {
		constructor(e = 1, t = 0) {
			let n = (1 + Math.sqrt(5)) / 2, r = [
				-1,
				n,
				0,
				1,
				n,
				0,
				-1,
				-n,
				0,
				1,
				-n,
				0,
				0,
				-1,
				n,
				0,
				1,
				n,
				0,
				-1,
				-n,
				0,
				1,
				-n,
				n,
				0,
				-1,
				n,
				0,
				1,
				-n,
				0,
				-1,
				-n,
				0,
				1
			];
			super(r, [
				0,
				11,
				5,
				0,
				5,
				1,
				0,
				1,
				7,
				0,
				7,
				10,
				0,
				10,
				11,
				1,
				5,
				9,
				5,
				11,
				4,
				11,
				10,
				2,
				10,
				7,
				6,
				7,
				1,
				8,
				3,
				9,
				4,
				3,
				4,
				2,
				3,
				2,
				6,
				3,
				6,
				8,
				3,
				8,
				9,
				4,
				9,
				5,
				2,
				4,
				11,
				6,
				2,
				10,
				8,
				6,
				7,
				9,
				8,
				1
			], e, t), this.type = "IcosahedronGeometry", this.parameters = {
				radius: e,
				detail: t
			};
		}
		static fromJSON(t) {
			return new e(t.radius, t.detail);
		}
	}, oc = class e extends Fa {
		constructor(e = 1, t = 1, n = 1, r = 1) {
			super(), this.type = "PlaneGeometry", this.parameters = {
				width: e,
				height: t,
				widthSegments: n,
				heightSegments: r
			};
			let i = e / 2, a = t / 2, o = Math.floor(n), s = Math.floor(r), c = o + 1, l = s + 1, u = e / o, d = t / s, f = [], p = [], m = [], h = [];
			for (let e = 0; e < l; e++) {
				let t = e * d - a;
				for (let n = 0; n < c; n++) {
					let r = n * u - i;
					p.push(r, -t, 0), m.push(0, 0, 1), h.push(n / o), h.push(1 - e / s);
				}
			}
			for (let e = 0; e < s; e++) for (let t = 0; t < o; t++) {
				let n = t + c * e, r = t + c * (e + 1), i = t + 1 + c * (e + 1), a = t + 1 + c * e;
				f.push(n, r, a), f.push(r, i, a);
			}
			this.setIndex(f), this.setAttribute("position", new J(p, 3)), this.setAttribute("normal", new J(m, 3)), this.setAttribute("uv", new J(h, 2));
		}
		copy(e) {
			return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
		}
		static fromJSON(t) {
			return new e(t.width, t.height, t.widthSegments, t.heightSegments);
		}
	}, sc = class e extends Fa {
		constructor(e = 1, t = 32, n = 16, r = 0, i = Math.PI * 2, a = 0, o = Math.PI) {
			super(), this.type = "SphereGeometry", this.parameters = {
				radius: e,
				widthSegments: t,
				heightSegments: n,
				phiStart: r,
				phiLength: i,
				thetaStart: a,
				thetaLength: o
			}, t = Math.max(3, Math.floor(t)), n = Math.max(2, Math.floor(n));
			let s = Math.min(a + o, Math.PI), c = 0, l = [], u = new U(), d = new U(), f = [], p = [], m = [], h = [];
			for (let f = 0; f <= n; f++) {
				let g = [], _ = f / n, v = 0;
				f === 0 && a === 0 ? v = .5 / t : f === n && s === Math.PI && (v = -.5 / t);
				for (let n = 0; n <= t; n++) {
					let s = n / t;
					u.x = -e * Math.cos(r + s * i) * Math.sin(a + _ * o), u.y = e * Math.cos(a + _ * o), u.z = e * Math.sin(r + s * i) * Math.sin(a + _ * o), p.push(u.x, u.y, u.z), d.copy(u).normalize(), m.push(d.x, d.y, d.z), h.push(s + v, 1 - _), g.push(c++);
				}
				l.push(g);
			}
			for (let e = 0; e < n; e++) for (let r = 0; r < t; r++) {
				let t = l[e][r + 1], i = l[e][r], o = l[e + 1][r], c = l[e + 1][r + 1];
				(e !== 0 || a > 0) && f.push(t, i, c), (e !== n - 1 || s < Math.PI) && f.push(i, o, c);
			}
			this.setIndex(f), this.setAttribute("position", new J(p, 3)), this.setAttribute("normal", new J(m, 3)), this.setAttribute("uv", new J(h, 2));
		}
		copy(e) {
			return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
		}
		static fromJSON(t) {
			return new e(t.radius, t.widthSegments, t.heightSegments, t.phiStart, t.phiLength, t.thetaStart, t.thetaLength);
		}
	}, cc = class e extends Fa {
		constructor(e = 1, t = .4, n = 12, r = 48, i = Math.PI * 2) {
			super(), this.type = "TorusGeometry", this.parameters = {
				radius: e,
				tube: t,
				radialSegments: n,
				tubularSegments: r,
				arc: i
			}, n = Math.floor(n), r = Math.floor(r);
			let a = [], o = [], s = [], c = [], l = new U(), u = new U(), d = new U();
			for (let a = 0; a <= n; a++) for (let f = 0; f <= r; f++) {
				let p = f / r * i, m = a / n * Math.PI * 2;
				u.x = (e + t * Math.cos(m)) * Math.cos(p), u.y = (e + t * Math.cos(m)) * Math.sin(p), u.z = t * Math.sin(m), o.push(u.x, u.y, u.z), l.x = e * Math.cos(p), l.y = e * Math.sin(p), d.subVectors(u, l).normalize(), s.push(d.x, d.y, d.z), c.push(f / r), c.push(a / n);
			}
			for (let e = 1; e <= n; e++) for (let t = 1; t <= r; t++) {
				let n = (r + 1) * e + t - 1, i = (r + 1) * (e - 1) + t - 1, o = (r + 1) * (e - 1) + t, s = (r + 1) * e + t;
				a.push(n, i, s), a.push(i, o, s);
			}
			this.setIndex(a), this.setAttribute("position", new J(o, 3)), this.setAttribute("normal", new J(s, 3)), this.setAttribute("uv", new J(c, 2));
		}
		copy(e) {
			return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
		}
		static fromJSON(t) {
			return new e(t.radius, t.tube, t.radialSegments, t.tubularSegments, t.arc);
		}
	}, lc = class extends ba {
		constructor(e) {
			super(), this.isMeshStandardMaterial = !0, this.type = "MeshStandardMaterial", this.defines = { STANDARD: "" }, this.color = new q(16777215), this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new q(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = 0, this.normalScale = new H(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Li(), this.envMapIntensity = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = !1, this.fog = !0, this.setValues(e);
		}
		copy(e) {
			return super.copy(e), this.defines = { STANDARD: "" }, this.color.copy(e.color), this.roughness = e.roughness, this.metalness = e.metalness, this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.emissive.copy(e.emissive), this.emissiveMap = e.emissiveMap, this.emissiveIntensity = e.emissiveIntensity, this.bumpMap = e.bumpMap, this.bumpScale = e.bumpScale, this.normalMap = e.normalMap, this.normalMapType = e.normalMapType, this.normalScale.copy(e.normalScale), this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.roughnessMap = e.roughnessMap, this.metalnessMap = e.metalnessMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.envMapIntensity = e.envMapIntensity, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.flatShading = e.flatShading, this.fog = e.fog, this;
		}
	}, uc = class extends lc {
		constructor(e) {
			super(), this.isMeshPhysicalMaterial = !0, this.defines = {
				STANDARD: "",
				PHYSICAL: ""
			}, this.type = "MeshPhysicalMaterial", this.anisotropyRotation = 0, this.anisotropyMap = null, this.clearcoatMap = null, this.clearcoatRoughness = 0, this.clearcoatRoughnessMap = null, this.clearcoatNormalScale = new H(1, 1), this.clearcoatNormalMap = null, this.ior = 1.5, Object.defineProperty(this, "reflectivity", {
				get: function() {
					return L(2.5 * (this.ior - 1) / (this.ior + 1), 0, 1);
				},
				set: function(e) {
					this.ior = (1 + .4 * e) / (1 - .4 * e);
				}
			}), this.iridescenceMap = null, this.iridescenceIOR = 1.3, this.iridescenceThicknessRange = [100, 400], this.iridescenceThicknessMap = null, this.sheenColor = new q(0), this.sheenColorMap = null, this.sheenRoughness = 1, this.sheenRoughnessMap = null, this.transmissionMap = null, this.thickness = 0, this.thicknessMap = null, this.attenuationDistance = Infinity, this.attenuationColor = new q(1, 1, 1), this.specularIntensity = 1, this.specularIntensityMap = null, this.specularColor = new q(1, 1, 1), this.specularColorMap = null, this._anisotropy = 0, this._clearcoat = 0, this._dispersion = 0, this._iridescence = 0, this._sheen = 0, this._transmission = 0, this.setValues(e);
		}
		get anisotropy() {
			return this._anisotropy;
		}
		set anisotropy(e) {
			this._anisotropy > 0 != e > 0 && this.version++, this._anisotropy = e;
		}
		get clearcoat() {
			return this._clearcoat;
		}
		set clearcoat(e) {
			this._clearcoat > 0 != e > 0 && this.version++, this._clearcoat = e;
		}
		get iridescence() {
			return this._iridescence;
		}
		set iridescence(e) {
			this._iridescence > 0 != e > 0 && this.version++, this._iridescence = e;
		}
		get dispersion() {
			return this._dispersion;
		}
		set dispersion(e) {
			this._dispersion > 0 != e > 0 && this.version++, this._dispersion = e;
		}
		get sheen() {
			return this._sheen;
		}
		set sheen(e) {
			this._sheen > 0 != e > 0 && this.version++, this._sheen = e;
		}
		get transmission() {
			return this._transmission;
		}
		set transmission(e) {
			this._transmission > 0 != e > 0 && this.version++, this._transmission = e;
		}
		copy(e) {
			return super.copy(e), this.defines = {
				STANDARD: "",
				PHYSICAL: ""
			}, this.anisotropy = e.anisotropy, this.anisotropyRotation = e.anisotropyRotation, this.anisotropyMap = e.anisotropyMap, this.clearcoat = e.clearcoat, this.clearcoatMap = e.clearcoatMap, this.clearcoatRoughness = e.clearcoatRoughness, this.clearcoatRoughnessMap = e.clearcoatRoughnessMap, this.clearcoatNormalMap = e.clearcoatNormalMap, this.clearcoatNormalScale.copy(e.clearcoatNormalScale), this.dispersion = e.dispersion, this.ior = e.ior, this.iridescence = e.iridescence, this.iridescenceMap = e.iridescenceMap, this.iridescenceIOR = e.iridescenceIOR, this.iridescenceThicknessRange = [...e.iridescenceThicknessRange], this.iridescenceThicknessMap = e.iridescenceThicknessMap, this.sheen = e.sheen, this.sheenColor.copy(e.sheenColor), this.sheenColorMap = e.sheenColorMap, this.sheenRoughness = e.sheenRoughness, this.sheenRoughnessMap = e.sheenRoughnessMap, this.transmission = e.transmission, this.transmissionMap = e.transmissionMap, this.thickness = e.thickness, this.thicknessMap = e.thicknessMap, this.attenuationDistance = e.attenuationDistance, this.attenuationColor.copy(e.attenuationColor), this.specularIntensity = e.specularIntensity, this.specularIntensityMap = e.specularIntensityMap, this.specularColor.copy(e.specularColor), this.specularColorMap = e.specularColorMap, this;
		}
	}, dc = class extends ba {
		constructor(e) {
			super(), this.isMeshLambertMaterial = !0, this.type = "MeshLambertMaterial", this.color = new q(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new q(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = 0, this.normalScale = new H(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Li(), this.combine = 0, this.reflectivity = 1, this.refractionRatio = .98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = !1, this.fog = !0, this.setValues(e);
		}
		copy(e) {
			return super.copy(e), this.color.copy(e.color), this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.emissive.copy(e.emissive), this.emissiveMap = e.emissiveMap, this.emissiveIntensity = e.emissiveIntensity, this.bumpMap = e.bumpMap, this.bumpScale = e.bumpScale, this.normalMap = e.normalMap, this.normalMapType = e.normalMapType, this.normalScale.copy(e.normalScale), this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.specularMap = e.specularMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.combine = e.combine, this.reflectivity = e.reflectivity, this.refractionRatio = e.refractionRatio, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.flatShading = e.flatShading, this.fog = e.fog, this;
		}
	}, fc = class extends ba {
		constructor(e) {
			super(), this.isMeshDepthMaterial = !0, this.type = "MeshDepthMaterial", this.depthPacking = xr, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = !1, this.wireframeLinewidth = 1, this.setValues(e);
		}
		copy(e) {
			return super.copy(e), this.depthPacking = e.depthPacking, this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this;
		}
	}, pc = class extends ba {
		constructor(e) {
			super(), this.isMeshDistanceMaterial = !0, this.type = "MeshDistanceMaterial", this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.setValues(e);
		}
		copy(e) {
			return super.copy(e), this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this;
		}
	}, mc = class {
		constructor(e, t, n, r) {
			this.parameterPositions = e, this._cachedIndex = 0, this.resultBuffer = r === void 0 ? new t.constructor(n) : r, this.sampleValues = t, this.valueSize = n, this.settings = null, this.DefaultSettings_ = {};
		}
		evaluate(e) {
			let t = this.parameterPositions, n = this._cachedIndex, r = t[n], i = t[n - 1];
			validate_interval: {
				seek: {
					let a;
					linear_scan: {
						forward_scan: if (!(e < r)) {
							for (let a = n + 2;;) {
								if (r === void 0) {
									if (e < i) break forward_scan;
									return n = t.length, this._cachedIndex = n, this.copySampleValue_(n - 1);
								}
								if (n === a) break;
								if (i = r, r = t[++n], e < r) break seek;
							}
							a = t.length;
							break linear_scan;
						}
						if (!(e >= i)) {
							let o = t[1];
							e < o && (n = 2, i = o);
							for (let a = n - 2;;) {
								if (i === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
								if (n === a) break;
								if (r = i, i = t[--n - 1], e >= i) break seek;
							}
							a = n, n = 0;
							break linear_scan;
						}
						break validate_interval;
					}
					for (; n < a;) {
						let r = n + a >>> 1;
						e < t[r] ? a = r : n = r + 1;
					}
					if (r = t[n], i = t[n - 1], i === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
					if (r === void 0) return n = t.length, this._cachedIndex = n, this.copySampleValue_(n - 1);
				}
				this._cachedIndex = n, this.intervalChanged_(n, i, r);
			}
			return this.interpolate_(n, i, e, r);
		}
		getSettings_() {
			return this.settings || this.DefaultSettings_;
		}
		copySampleValue_(e) {
			let t = this.resultBuffer, n = this.sampleValues, r = this.valueSize, i = e * r;
			for (let e = 0; e !== r; ++e) t[e] = n[i + e];
			return t;
		}
		interpolate_() {
			throw Error("call to abstract method");
		}
		intervalChanged_() {}
	}, hc = class extends mc {
		constructor(e, t, n, r) {
			super(e, t, n, r), this._weightPrev = -0, this._offsetPrev = -0, this._weightNext = -0, this._offsetNext = -0, this.DefaultSettings_ = {
				endingStart: gr,
				endingEnd: gr
			};
		}
		intervalChanged_(e, t, n) {
			let r = this.parameterPositions, i = e - 2, a = e + 1, o = r[i], s = r[a];
			if (o === void 0) switch (this.getSettings_().endingStart) {
				case _r:
					i = e, o = 2 * t - n;
					break;
				case vr:
					i = r.length - 2, o = t + r[i] - r[i + 1];
					break;
				default: i = e, o = n;
			}
			if (s === void 0) switch (this.getSettings_().endingEnd) {
				case _r:
					a = e, s = 2 * n - t;
					break;
				case vr:
					a = 1, s = n + r[1] - r[0];
					break;
				default: a = e - 1, s = t;
			}
			let c = (n - t) * .5, l = this.valueSize;
			this._weightPrev = c / (t - o), this._weightNext = c / (s - n), this._offsetPrev = i * l, this._offsetNext = a * l;
		}
		interpolate_(e, t, n, r) {
			let i = this.resultBuffer, a = this.sampleValues, o = this.valueSize, s = e * o, c = s - o, l = this._offsetPrev, u = this._offsetNext, d = this._weightPrev, f = this._weightNext, p = (n - t) / (r - t), m = p * p, h = m * p, g = -d * h + 2 * d * m - d * p, _ = (1 + d) * h + (-1.5 - 2 * d) * m + (-.5 + d) * p + 1, v = (-1 - f) * h + (1.5 + f) * m + .5 * p, y = f * h - f * m;
			for (let e = 0; e !== o; ++e) i[e] = g * a[l + e] + _ * a[c + e] + v * a[s + e] + y * a[u + e];
			return i;
		}
	}, gc = class extends mc {
		constructor(e, t, n, r) {
			super(e, t, n, r);
		}
		interpolate_(e, t, n, r) {
			let i = this.resultBuffer, a = this.sampleValues, o = this.valueSize, s = e * o, c = s - o, l = (n - t) / (r - t), u = 1 - l;
			for (let e = 0; e !== o; ++e) i[e] = a[c + e] * u + a[s + e] * l;
			return i;
		}
	}, _c = class extends mc {
		constructor(e, t, n, r) {
			super(e, t, n, r);
		}
		interpolate_(e) {
			return this.copySampleValue_(e - 1);
		}
	}, vc = class {
		constructor(e, t, n, r) {
			if (e === void 0) throw Error("THREE.KeyframeTrack: track name is undefined");
			if (t === void 0 || t.length === 0) throw Error("THREE.KeyframeTrack: no keyframes in track named " + e);
			this.name = e, this.times = Ut(t, this.TimeBufferType), this.values = Ut(n, this.ValueBufferType), this.setInterpolation(r || this.DefaultInterpolation);
		}
		static toJSON(e) {
			let t = e.constructor, n;
			if (t.toJSON !== this.toJSON) n = t.toJSON(e);
			else {
				n = {
					name: e.name,
					times: Ut(e.times, Array),
					values: Ut(e.values, Array)
				};
				let t = e.getInterpolation();
				t !== e.DefaultInterpolation && (n.interpolation = t);
			}
			return n.type = e.ValueTypeName, n;
		}
		InterpolantFactoryMethodDiscrete(e) {
			return new _c(this.times, this.values, this.getValueSize(), e);
		}
		InterpolantFactoryMethodLinear(e) {
			return new gc(this.times, this.values, this.getValueSize(), e);
		}
		InterpolantFactoryMethodSmooth(e) {
			return new hc(this.times, this.values, this.getValueSize(), e);
		}
		setInterpolation(e) {
			let t;
			switch (e) {
				case pr:
					t = this.InterpolantFactoryMethodDiscrete;
					break;
				case mr:
					t = this.InterpolantFactoryMethodLinear;
					break;
				case hr: t = this.InterpolantFactoryMethodSmooth;
			}
			if (t === void 0) {
				let t = "unsupported interpolation for " + this.ValueTypeName + " keyframe track named " + this.name;
				if (this.createInterpolant === void 0) if (e !== this.DefaultInterpolation) this.setInterpolation(this.DefaultInterpolation);
				else throw Error(t);
				return F("KeyframeTrack:", t), this;
			}
			return this.createInterpolant = t, this;
		}
		getInterpolation() {
			switch (this.createInterpolant) {
				case this.InterpolantFactoryMethodDiscrete: return pr;
				case this.InterpolantFactoryMethodLinear: return mr;
				case this.InterpolantFactoryMethodSmooth: return hr;
			}
		}
		getValueSize() {
			return this.values.length / this.times.length;
		}
		shift(e) {
			if (e !== 0) {
				let t = this.times;
				for (let n = 0, r = t.length; n !== r; ++n) t[n] += e;
			}
			return this;
		}
		scale(e) {
			if (e !== 1) {
				let t = this.times;
				for (let n = 0, r = t.length; n !== r; ++n) t[n] *= e;
			}
			return this;
		}
		trim(e, t) {
			let n = this.times, r = n.length, i = 0, a = r - 1;
			for (; i !== r && n[i] < e;) ++i;
			for (; a !== -1 && n[a] > t;) --a;
			if (++a, i !== 0 || a !== r) {
				i >= a && (a = Math.max(a, 1), i = a - 1);
				let e = this.getValueSize();
				this.times = n.slice(i, a), this.values = this.values.slice(i * e, a * e);
			}
			return this;
		}
		validate() {
			let e = !0, t = this.getValueSize();
			t - Math.floor(t) !== 0 && (I("KeyframeTrack: Invalid value size in track.", this), e = !1);
			let n = this.times, r = this.values, i = n.length;
			i === 0 && (I("KeyframeTrack: Track is empty.", this), e = !1);
			let a = null;
			for (let t = 0; t !== i; t++) {
				let r = n[t];
				if (typeof r == "number" && isNaN(r)) {
					I("KeyframeTrack: Time is not a valid number.", this, t, r), e = !1;
					break;
				}
				if (a !== null && a > r) {
					I("KeyframeTrack: Out of order keys.", this, t, r, a), e = !1;
					break;
				}
				a = r;
			}
			if (r !== void 0 && Wt(r)) for (let t = 0, n = r.length; t !== n; ++t) {
				let n = r[t];
				if (isNaN(n)) {
					I("KeyframeTrack: Value is not a valid number.", this, t, n), e = !1;
					break;
				}
			}
			return e;
		}
		optimize() {
			let e = this.times.slice(), t = this.values.slice(), n = this.getValueSize(), r = this.getInterpolation() === hr, i = e.length - 1, a = 1;
			for (let o = 1; o < i; ++o) {
				let i = !1, s = e[o];
				if (s !== e[o + 1] && (o !== 1 || s !== e[0])) if (r) i = !0;
				else {
					let e = o * n, r = e - n, a = e + n;
					for (let o = 0; o !== n; ++o) {
						let n = t[e + o];
						if (n !== t[r + o] || n !== t[a + o]) {
							i = !0;
							break;
						}
					}
				}
				if (i) {
					if (o !== a) {
						e[a] = e[o];
						let r = o * n, i = a * n;
						for (let e = 0; e !== n; ++e) t[i + e] = t[r + e];
					}
					++a;
				}
			}
			if (i > 0) {
				e[a] = e[i];
				for (let e = i * n, r = a * n, o = 0; o !== n; ++o) t[r + o] = t[e + o];
				++a;
			}
			return a === e.length ? (this.times = e, this.values = t) : (this.times = e.slice(0, a), this.values = t.slice(0, a * n)), this;
		}
		clone() {
			let e = this.times.slice(), t = this.values.slice(), n = this.constructor, r = new n(this.name, e, t);
			return r.createInterpolant = this.createInterpolant, r;
		}
	}, vc.prototype.ValueTypeName = "", vc.prototype.TimeBufferType = Float32Array, vc.prototype.ValueBufferType = Float32Array, vc.prototype.DefaultInterpolation = mr, yc = class extends vc {
		constructor(e, t, n) {
			super(e, t, n);
		}
	}, yc.prototype.ValueTypeName = "bool", yc.prototype.ValueBufferType = Array, yc.prototype.DefaultInterpolation = pr, yc.prototype.InterpolantFactoryMethodLinear = void 0, yc.prototype.InterpolantFactoryMethodSmooth = void 0, bc = class extends vc {
		constructor(e, t, n, r) {
			super(e, t, n, r);
		}
	}, bc.prototype.ValueTypeName = "color", xc = class extends vc {
		constructor(e, t, n, r) {
			super(e, t, n, r);
		}
	}, xc.prototype.ValueTypeName = "number", Sc = class extends mc {
		constructor(e, t, n, r) {
			super(e, t, n, r);
		}
		interpolate_(e, t, n, r) {
			let i = this.resultBuffer, a = this.sampleValues, o = this.valueSize, s = (n - t) / (r - t), c = e * o;
			for (let e = c + o; c !== e; c += 4) Rr.slerpFlat(i, 0, a, c - o, a, c, s);
			return i;
		}
	}, Cc = class extends vc {
		constructor(e, t, n, r) {
			super(e, t, n, r);
		}
		InterpolantFactoryMethodLinear(e) {
			return new Sc(this.times, this.values, this.getValueSize(), e);
		}
	}, Cc.prototype.ValueTypeName = "quaternion", Cc.prototype.InterpolantFactoryMethodSmooth = void 0, wc = class extends vc {
		constructor(e, t, n) {
			super(e, t, n);
		}
	}, wc.prototype.ValueTypeName = "string", wc.prototype.ValueBufferType = Array, wc.prototype.DefaultInterpolation = pr, wc.prototype.InterpolantFactoryMethodLinear = void 0, wc.prototype.InterpolantFactoryMethodSmooth = void 0, Tc = class extends vc {
		constructor(e, t, n, r) {
			super(e, t, n, r);
		}
	}, Tc.prototype.ValueTypeName = "vector", Ec = class {
		constructor(e = "", t = -1, n = [], r = yr) {
			this.name = e, this.tracks = n, this.duration = t, this.blendMode = r, this.uuid = ve(), this.userData = {}, this.duration < 0 && this.resetDuration();
		}
		static parse(e) {
			let t = [], n = e.tracks, r = 1 / (e.fps || 1);
			for (let e = 0, i = n.length; e !== i; ++e) t.push(Yt(n[e]).scale(r));
			let i = new this(e.name, e.duration, t, e.blendMode);
			return i.uuid = e.uuid, i.userData = JSON.parse(e.userData || "{}"), i;
		}
		static toJSON(e) {
			let t = [], n = e.tracks, r = {
				name: e.name,
				duration: e.duration,
				tracks: t,
				uuid: e.uuid,
				blendMode: e.blendMode,
				userData: JSON.stringify(e.userData)
			};
			for (let e = 0, r = n.length; e !== r; ++e) t.push(vc.toJSON(n[e]));
			return r;
		}
		static CreateFromMorphTargetSequence(e, t, n, r) {
			let i = t.length, a = [];
			for (let e = 0; e < i; e++) {
				let o = [], s = [];
				o.push((e + i - 1) % i, e, (e + 1) % i), s.push(0, 1, 0);
				let c = Gt(o);
				o = Kt(o, 1, c), s = Kt(s, 1, c), !r && o[0] === 0 && (o.push(i), s.push(s[0])), a.push(new xc(".morphTargetInfluences[" + t[e].name + "]", o, s).scale(1 / n));
			}
			return new this(e, -1, a);
		}
		static findByName(e, t) {
			let n = e;
			if (!Array.isArray(e)) {
				let t = e;
				n = t.geometry && t.geometry.animations || t.animations;
			}
			for (let e = 0; e < n.length; e++) if (n[e].name === t) return n[e];
			return null;
		}
		static CreateClipsFromMorphTargetSequences(e, t, n) {
			let r = {}, i = /^([\w-]*?)([\d]+)$/;
			for (let t = 0, n = e.length; t < n; t++) {
				let n = e[t], a = n.name.match(i);
				if (a && a.length > 1) {
					let e = a[1], t = r[e];
					t || (r[e] = t = []), t.push(n);
				}
			}
			let a = [];
			for (let e in r) a.push(this.CreateFromMorphTargetSequence(e, r[e], t, n));
			return a;
		}
		static parseAnimation(e, t) {
			if (F("AnimationClip: parseAnimation() is deprecated and will be removed with r185"), !e) return I("AnimationClip: No animation in JSONLoader data."), null;
			let n = function(e, t, n, r, i) {
				if (n.length !== 0) {
					let a = [], o = [];
					qt(n, a, o, r), a.length !== 0 && i.push(new e(t, a, o));
				}
			}, r = [], i = e.name || "default", a = e.fps || 30, o = e.blendMode, s = e.length || -1, c = e.hierarchy || [];
			for (let e = 0; e < c.length; e++) {
				let i = c[e].keys;
				if (!(!i || i.length === 0)) if (i[0].morphTargets) {
					let e = {}, t;
					for (t = 0; t < i.length; t++) if (i[t].morphTargets) for (let n = 0; n < i[t].morphTargets.length; n++) e[i[t].morphTargets[n]] = -1;
					for (let n in e) {
						let e = [], a = [];
						for (let r = 0; r !== i[t].morphTargets.length; ++r) {
							let r = i[t];
							e.push(r.time), a.push(+(r.morphTarget === n));
						}
						r.push(new xc(".morphTargetInfluence[" + n + "]", e, a));
					}
					s = e.length * a;
				} else {
					let a = ".bones[" + t[e].name + "]";
					n(Tc, a + ".position", i, "pos", r), n(Cc, a + ".quaternion", i, "rot", r), n(Tc, a + ".scale", i, "scl", r);
				}
			}
			return r.length === 0 ? null : new this(i, s, r, o);
		}
		resetDuration() {
			let e = this.tracks, t = 0;
			for (let n = 0, r = e.length; n !== r; ++n) {
				let e = this.tracks[n];
				t = Math.max(t, e.times[e.times.length - 1]);
			}
			return this.duration = t, this;
		}
		trim() {
			for (let e = 0; e < this.tracks.length; e++) this.tracks[e].trim(0, this.duration);
			return this;
		}
		validate() {
			let e = !0;
			for (let t = 0; t < this.tracks.length; t++) e = e && this.tracks[t].validate();
			return e;
		}
		optimize() {
			for (let e = 0; e < this.tracks.length; e++) this.tracks[e].optimize();
			return this;
		}
		clone() {
			let e = [];
			for (let t = 0; t < this.tracks.length; t++) e.push(this.tracks[t].clone());
			let t = new this.constructor(this.name, this.duration, e, this.blendMode);
			return t.userData = JSON.parse(JSON.stringify(this.userData)), t;
		}
		toJSON() {
			return this.constructor.toJSON(this);
		}
	}, Dc = {
		enabled: !1,
		files: {},
		add: function(e, t) {
			this.enabled !== !1 && (this.files[e] = t);
		},
		get: function(e) {
			if (this.enabled !== !1) return this.files[e];
		},
		remove: function(e) {
			delete this.files[e];
		},
		clear: function() {
			this.files = {};
		}
	}, Oc = class {
		constructor(e, t, n) {
			let r = this, i = !1, a = 0, o = 0, s, c = [];
			this.onStart = void 0, this.onLoad = e, this.onProgress = t, this.onError = n, this._abortController = null, this.itemStart = function(e) {
				o++, i === !1 && r.onStart !== void 0 && r.onStart(e, a, o), i = !0;
			}, this.itemEnd = function(e) {
				a++, r.onProgress !== void 0 && r.onProgress(e, a, o), a === o && (i = !1, r.onLoad !== void 0 && r.onLoad());
			}, this.itemError = function(e) {
				r.onError !== void 0 && r.onError(e);
			}, this.resolveURL = function(e) {
				return s ? s(e) : e;
			}, this.setURLModifier = function(e) {
				return s = e, this;
			}, this.addHandler = function(e, t) {
				return c.push(e, t), this;
			}, this.removeHandler = function(e) {
				let t = c.indexOf(e);
				return t !== -1 && c.splice(t, 2), this;
			}, this.getHandler = function(e) {
				for (let t = 0, n = c.length; t < n; t += 2) {
					let n = c[t], r = c[t + 1];
					if (n.global && (n.lastIndex = 0), n.test(e)) return r;
				}
				return null;
			}, this.abort = function() {
				return this.abortController.abort(), this._abortController = null, this;
			};
		}
		get abortController() {
			return this._abortController || (this._abortController = new AbortController()), this._abortController;
		}
	}, kc = /*@__PURE__*/ new Oc(), Ac = class {
		constructor(e) {
			this.manager = e === void 0 ? kc : e, this.crossOrigin = "anonymous", this.withCredentials = !1, this.path = "", this.resourcePath = "", this.requestHeader = {};
		}
		load() {}
		loadAsync(e, t) {
			let n = this;
			return new Promise(function(r, i) {
				n.load(e, r, t, i);
			});
		}
		parse() {}
		setCrossOrigin(e) {
			return this.crossOrigin = e, this;
		}
		setWithCredentials(e) {
			return this.withCredentials = e, this;
		}
		setPath(e) {
			return this.path = e, this;
		}
		setResourcePath(e) {
			return this.resourcePath = e, this;
		}
		setRequestHeader(e) {
			return this.requestHeader = e, this;
		}
		abort() {
			return this;
		}
	}, Ac.DEFAULT_MATERIAL_NAME = "__DEFAULT", jc = {}, Mc = class extends Error {
		constructor(e, t) {
			super(e), this.response = t;
		}
	}, Nc = class extends Ac {
		constructor(e) {
			super(e), this.mimeType = "", this.responseType = "", this._abortController = new AbortController();
		}
		load(e, t, n, r) {
			e === void 0 && (e = ""), this.path !== void 0 && (e = this.path + e), e = this.manager.resolveURL(e);
			let i = Dc.get(`file:${e}`);
			if (i !== void 0) return this.manager.itemStart(e), setTimeout(() => {
				t && t(i), this.manager.itemEnd(e);
			}, 0), i;
			if (jc[e] !== void 0) {
				jc[e].push({
					onLoad: t,
					onProgress: n,
					onError: r
				});
				return;
			}
			jc[e] = [], jc[e].push({
				onLoad: t,
				onProgress: n,
				onError: r
			});
			let a = new Request(e, {
				headers: new Headers(this.requestHeader),
				credentials: this.withCredentials ? "include" : "same-origin",
				signal: typeof AbortSignal.any == "function" ? AbortSignal.any([this._abortController.signal, this.manager.abortController.signal]) : this._abortController.signal
			}), o = this.mimeType, s = this.responseType;
			fetch(a).then((t) => {
				if (t.status === 200 || t.status === 0) {
					if (t.status === 0 && F("FileLoader: HTTP Status 0 received."), typeof ReadableStream > "u" || t.body === void 0 || t.body.getReader === void 0) return t;
					let n = jc[e], r = t.body.getReader(), i = t.headers.get("X-File-Size") || t.headers.get("Content-Length"), a = i ? parseInt(i) : 0, o = a !== 0, s = 0, c = new ReadableStream({ start(e) {
						t();
						function t() {
							r.read().then(({ done: r, value: i }) => {
								if (r) e.close();
								else {
									s += i.byteLength;
									let r = new ProgressEvent("progress", {
										lengthComputable: o,
										loaded: s,
										total: a
									});
									for (let e = 0, t = n.length; e < t; e++) {
										let t = n[e];
										t.onProgress && t.onProgress(r);
									}
									e.enqueue(i), t();
								}
							}, (t) => {
								e.error(t);
							});
						}
					} });
					return new Response(c);
				}
				throw new Mc(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`, t);
			}).then((e) => {
				switch (s) {
					case "arraybuffer": return e.arrayBuffer();
					case "blob": return e.blob();
					case "document": return e.text().then((e) => new DOMParser().parseFromString(e, o));
					case "json": return e.json();
					default:
						if (o === "") return e.text();
						{
							let t = /charset="?([^;"\s]*)"?/i.exec(o), n = t && t[1] ? t[1].toLowerCase() : void 0, r = new TextDecoder(n);
							return e.arrayBuffer().then((e) => r.decode(e));
						}
				}
			}).then((t) => {
				Dc.add(`file:${e}`, t);
				let n = jc[e];
				delete jc[e];
				for (let e = 0, r = n.length; e < r; e++) {
					let r = n[e];
					r.onLoad && r.onLoad(t);
				}
			}).catch((t) => {
				let n = jc[e];
				if (n === void 0) throw this.manager.itemError(e), t;
				delete jc[e];
				for (let e = 0, r = n.length; e < r; e++) {
					let r = n[e];
					r.onError && r.onError(t);
				}
				this.manager.itemError(e);
			}).finally(() => {
				this.manager.itemEnd(e);
			}), this.manager.itemStart(e);
		}
		setResponseType(e) {
			return this.responseType = e, this;
		}
		setMimeType(e) {
			return this.mimeType = e, this;
		}
		abort() {
			return this._abortController.abort(), this._abortController = new AbortController(), this;
		}
	}, Pc = /* @__PURE__ */ new WeakMap(), Fc = class extends Ac {
		constructor(e) {
			super(e);
		}
		load(e, t, n, r) {
			this.path !== void 0 && (e = this.path + e), e = this.manager.resolveURL(e);
			let i = this, a = Dc.get(`image:${e}`);
			if (a !== void 0) {
				if (a.complete === !0) i.manager.itemStart(e), setTimeout(function() {
					t && t(a), i.manager.itemEnd(e);
				}, 0);
				else {
					let e = Pc.get(a);
					e === void 0 && (e = [], Pc.set(a, e)), e.push({
						onLoad: t,
						onError: r
					});
				}
				return a;
			}
			let o = pe("img");
			function s() {
				l(), t && t(this);
				let n = Pc.get(this) || [];
				for (let e = 0; e < n.length; e++) {
					let t = n[e];
					t.onLoad && t.onLoad(this);
				}
				Pc.delete(this), i.manager.itemEnd(e);
			}
			function c(t) {
				l(), r && r(t), Dc.remove(`image:${e}`);
				let n = Pc.get(this) || [];
				for (let e = 0; e < n.length; e++) {
					let r = n[e];
					r.onError && r.onError(t);
				}
				Pc.delete(this), i.manager.itemError(e), i.manager.itemEnd(e);
			}
			function l() {
				o.removeEventListener("load", s, !1), o.removeEventListener("error", c, !1);
			}
			return o.addEventListener("load", s, !1), o.addEventListener("error", c, !1), e.slice(0, 5) !== "data:" && this.crossOrigin !== void 0 && (o.crossOrigin = this.crossOrigin), Dc.add(`image:${e}`, o), i.manager.itemStart(e), o.src = e, o;
		}
	}, Ic = class extends Ac {
		constructor(e) {
			super(e);
		}
		load(e, t, n, r) {
			let i = new Xr(), a = new Fc(this.manager);
			return a.setCrossOrigin(this.crossOrigin), a.setPath(this.path), a.load(e, function(e) {
				i.image = e, i.needsUpdate = !0, t !== void 0 && t(i);
			}, n, r), i;
		}
	}, Lc = class extends ea {
		constructor(e, t = 1) {
			super(), this.isLight = !0, this.type = "Light", this.color = new q(e), this.intensity = t;
		}
		dispose() {}
		copy(e, t) {
			return super.copy(e, t), this.color.copy(e.color), this.intensity = e.intensity, this;
		}
		toJSON(e) {
			let t = super.toJSON(e);
			return t.object.color = this.color.getHex(), t.object.intensity = this.intensity, this.groundColor !== void 0 && (t.object.groundColor = this.groundColor.getHex()), this.distance !== void 0 && (t.object.distance = this.distance), this.angle !== void 0 && (t.object.angle = this.angle), this.decay !== void 0 && (t.object.decay = this.decay), this.penumbra !== void 0 && (t.object.penumbra = this.penumbra), this.shadow !== void 0 && (t.object.shadow = this.shadow.toJSON()), this.target !== void 0 && (t.object.target = this.target.uuid), t;
		}
	}, Rc = class extends Lc {
		constructor(e, t, n) {
			super(e, n), this.isHemisphereLight = !0, this.type = "HemisphereLight", this.position.copy(ea.DEFAULT_UP), this.updateMatrix(), this.groundColor = new q(t);
		}
		copy(e, t) {
			return super.copy(e, t), this.groundColor.copy(e.groundColor), this;
		}
	}, zc = /*@__PURE__*/ new K(), Bc = /*@__PURE__*/ new U(), Vc = /*@__PURE__*/ new U(), Hc = class {
		constructor(e) {
			this.camera = e, this.intensity = 1, this.bias = 0, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new H(512, 512), this.mapType = ln, this.map = null, this.mapPass = null, this.matrix = new K(), this.autoUpdate = !0, this.needsUpdate = !1, this._frustum = new ls(), this._frameExtents = new H(1, 1), this._viewportCount = 1, this._viewports = [new Zr(0, 0, 1, 1)];
		}
		getViewportCount() {
			return this._viewportCount;
		}
		getFrustum() {
			return this._frustum;
		}
		updateMatrices(e) {
			let t = this.camera, n = this.matrix;
			Bc.setFromMatrixPosition(e.matrixWorld), t.position.copy(Bc), Vc.setFromMatrixPosition(e.target.matrixWorld), t.lookAt(Vc), t.updateMatrixWorld(), zc.multiplyMatrices(t.projectionMatrix, t.matrixWorldInverse), this._frustum.setFromProjectionMatrix(zc, t.coordinateSystem, t.reversedDepth), t.reversedDepth ? n.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, 1, 0, 0, 0, 0, 1) : n.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1), n.multiply(zc);
		}
		getViewport(e) {
			return this._viewports[e];
		}
		getFrameExtents() {
			return this._frameExtents;
		}
		dispose() {
			this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose();
		}
		copy(e) {
			return this.camera = e.camera.clone(), this.intensity = e.intensity, this.bias = e.bias, this.radius = e.radius, this.autoUpdate = e.autoUpdate, this.needsUpdate = e.needsUpdate, this.normalBias = e.normalBias, this.blurSamples = e.blurSamples, this.mapSize.copy(e.mapSize), this;
		}
		clone() {
			return new this.constructor().copy(this);
		}
		toJSON() {
			let e = {};
			return this.intensity !== 1 && (e.intensity = this.intensity), this.bias !== 0 && (e.bias = this.bias), this.normalBias !== 0 && (e.normalBias = this.normalBias), this.radius !== 1 && (e.radius = this.radius), (this.mapSize.x !== 512 || this.mapSize.y !== 512) && (e.mapSize = this.mapSize.toArray()), e.camera = this.camera.toJSON(!1).object, delete e.camera.matrix, e;
		}
	}, Uc = class extends Hc {
		constructor() {
			super(new no(50, 1, .5, 500)), this.isSpotLightShadow = !0, this.focus = 1, this.aspect = 1;
		}
		updateMatrices(e) {
			let t = this.camera, n = Ir * 2 * e.angle * this.focus, r = this.mapSize.width / this.mapSize.height * this.aspect, i = e.distance || t.far;
			(n !== t.fov || r !== t.aspect || i !== t.far) && (t.fov = n, t.aspect = r, t.far = i, t.updateProjectionMatrix()), super.updateMatrices(e);
		}
		copy(e) {
			return super.copy(e), this.focus = e.focus, this;
		}
	}, Wc = class extends Lc {
		constructor(e, t, n = 0, r = Math.PI / 3, i = 0, a = 2) {
			super(e, t), this.isSpotLight = !0, this.type = "SpotLight", this.position.copy(ea.DEFAULT_UP), this.updateMatrix(), this.target = new ea(), this.distance = n, this.angle = r, this.penumbra = i, this.decay = a, this.map = null, this.shadow = new Uc();
		}
		get power() {
			return this.intensity * Math.PI;
		}
		set power(e) {
			this.intensity = e / Math.PI;
		}
		dispose() {
			this.shadow.dispose();
		}
		copy(e, t) {
			return super.copy(e, t), this.distance = e.distance, this.angle = e.angle, this.penumbra = e.penumbra, this.decay = e.decay, this.target = e.target.clone(), this.shadow = e.shadow.clone(), this;
		}
	}, Gc = /*@__PURE__*/ new K(), Kc = /*@__PURE__*/ new U(), qc = /*@__PURE__*/ new U(), Jc = class extends Hc {
		constructor() {
			super(new no(90, 1, .5, 500)), this.isPointLightShadow = !0, this._frameExtents = new H(4, 2), this._viewportCount = 6, this._viewports = [
				new Zr(2, 1, 1, 1),
				new Zr(0, 1, 1, 1),
				new Zr(3, 1, 1, 1),
				new Zr(1, 1, 1, 1),
				new Zr(3, 0, 1, 1),
				new Zr(1, 0, 1, 1)
			], this._cubeDirections = [
				new U(1, 0, 0),
				new U(-1, 0, 0),
				new U(0, 0, 1),
				new U(0, 0, -1),
				new U(0, 1, 0),
				new U(0, -1, 0)
			], this._cubeUps = [
				new U(0, 1, 0),
				new U(0, 1, 0),
				new U(0, 1, 0),
				new U(0, 1, 0),
				new U(0, 0, 1),
				new U(0, 0, -1)
			];
		}
		updateMatrices(e, t = 0) {
			let n = this.camera, r = this.matrix, i = e.distance || n.far;
			i !== n.far && (n.far = i, n.updateProjectionMatrix()), Kc.setFromMatrixPosition(e.matrixWorld), n.position.copy(Kc), qc.copy(n.position), qc.add(this._cubeDirections[t]), n.up.copy(this._cubeUps[t]), n.lookAt(qc), n.updateMatrixWorld(), r.makeTranslation(-Kc.x, -Kc.y, -Kc.z), Gc.multiplyMatrices(n.projectionMatrix, n.matrixWorldInverse), this._frustum.setFromProjectionMatrix(Gc, n.coordinateSystem, n.reversedDepth);
		}
	}, Yc = class extends Lc {
		constructor(e, t, n = 0, r = 2) {
			super(e, t), this.isPointLight = !0, this.type = "PointLight", this.distance = n, this.decay = r, this.shadow = new Jc();
		}
		get power() {
			return this.intensity * 4 * Math.PI;
		}
		set power(e) {
			this.intensity = e / (4 * Math.PI);
		}
		dispose() {
			this.shadow.dispose();
		}
		copy(e, t) {
			return super.copy(e, t), this.distance = e.distance, this.decay = e.decay, this.shadow = e.shadow.clone(), this;
		}
	}, Xc = class extends Qa {
		constructor(e = -1, t = 1, n = 1, r = -1, i = .1, a = 2e3) {
			super(), this.isOrthographicCamera = !0, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = e, this.right = t, this.top = n, this.bottom = r, this.near = i, this.far = a, this.updateProjectionMatrix();
		}
		copy(e, t) {
			return super.copy(e, t), this.left = e.left, this.right = e.right, this.top = e.top, this.bottom = e.bottom, this.near = e.near, this.far = e.far, this.zoom = e.zoom, this.view = e.view === null ? null : Object.assign({}, e.view), this;
		}
		setViewOffset(e, t, n, r, i, a) {
			this.view === null && (this.view = {
				enabled: !0,
				fullWidth: 1,
				fullHeight: 1,
				offsetX: 0,
				offsetY: 0,
				width: 1,
				height: 1
			}), this.view.enabled = !0, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = n, this.view.offsetY = r, this.view.width = i, this.view.height = a, this.updateProjectionMatrix();
		}
		clearViewOffset() {
			this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
		}
		updateProjectionMatrix() {
			let e = (this.right - this.left) / (2 * this.zoom), t = (this.top - this.bottom) / (2 * this.zoom), n = (this.right + this.left) / 2, r = (this.top + this.bottom) / 2, i = n - e, a = n + e, o = r + t, s = r - t;
			if (this.view !== null && this.view.enabled) {
				let e = (this.right - this.left) / this.view.fullWidth / this.zoom, t = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
				i += e * this.view.offsetX, a = i + e * this.view.width, o -= t * this.view.offsetY, s = o - t * this.view.height;
			}
			this.projectionMatrix.makeOrthographic(i, a, o, s, this.near, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
		}
		toJSON(e) {
			let t = super.toJSON(e);
			return t.object.zoom = this.zoom, t.object.left = this.left, t.object.right = this.right, t.object.top = this.top, t.object.bottom = this.bottom, t.object.near = this.near, t.object.far = this.far, this.view !== null && (t.object.view = Object.assign({}, this.view)), t;
		}
	}, Zc = class extends Hc {
		constructor() {
			super(new Xc(-5, 5, 5, -5, .5, 500)), this.isDirectionalLightShadow = !0;
		}
	}, Qc = class extends Lc {
		constructor(e, t) {
			super(e, t), this.isDirectionalLight = !0, this.type = "DirectionalLight", this.position.copy(ea.DEFAULT_UP), this.updateMatrix(), this.target = new ea(), this.shadow = new Zc();
		}
		dispose() {
			this.shadow.dispose();
		}
		copy(e) {
			return super.copy(e), this.target = e.target.clone(), this.shadow = e.shadow.clone(), this;
		}
	}, $c = class {
		static extractUrlBase(e) {
			let t = e.lastIndexOf("/");
			return t === -1 ? "./" : e.slice(0, t + 1);
		}
		static resolveURL(e, t) {
			return typeof e != "string" || e === "" ? "" : (/^https?:\/\//i.test(t) && /^\//.test(e) && (t = t.replace(/(^https?:\/\/[^\/]+).*/i, "$1")), /^(https?:)?\/\//i.test(e) || /^data:.*,.*$/i.test(e) || /^blob:.*$/i.test(e) ? e : t + e);
		}
	}, el = /* @__PURE__ */ new WeakMap(), tl = class extends Ac {
		constructor(e) {
			super(e), this.isImageBitmapLoader = !0, typeof createImageBitmap > "u" && F("ImageBitmapLoader: createImageBitmap() not supported."), typeof fetch > "u" && F("ImageBitmapLoader: fetch() not supported."), this.options = { premultiplyAlpha: "none" }, this._abortController = new AbortController();
		}
		setOptions(e) {
			return this.options = e, this;
		}
		load(e, t, n, r) {
			e === void 0 && (e = ""), this.path !== void 0 && (e = this.path + e), e = this.manager.resolveURL(e);
			let i = this, a = Dc.get(`image-bitmap:${e}`);
			if (a !== void 0) {
				if (i.manager.itemStart(e), a.then) {
					a.then((n) => {
						if (el.has(a) === !0) r && r(el.get(a)), i.manager.itemError(e), i.manager.itemEnd(e);
						else return t && t(n), i.manager.itemEnd(e), n;
					});
					return;
				}
				return setTimeout(function() {
					t && t(a), i.manager.itemEnd(e);
				}, 0), a;
			}
			let o = {};
			o.credentials = this.crossOrigin === "anonymous" ? "same-origin" : "include", o.headers = this.requestHeader, o.signal = typeof AbortSignal.any == "function" ? AbortSignal.any([this._abortController.signal, this.manager.abortController.signal]) : this._abortController.signal;
			let s = fetch(e, o).then(function(e) {
				return e.blob();
			}).then(function(e) {
				return createImageBitmap(e, Object.assign(i.options, { colorSpaceConversion: "none" }));
			}).then(function(n) {
				return Dc.add(`image-bitmap:${e}`, n), t && t(n), i.manager.itemEnd(e), n;
			}).catch(function(t) {
				r && r(t), el.set(s, t), Dc.remove(`image-bitmap:${e}`), i.manager.itemError(e), i.manager.itemEnd(e);
			});
			Dc.add(`image-bitmap:${e}`, s), i.manager.itemStart(e);
		}
		abort() {
			return this._abortController.abort(), this._abortController = new AbortController(), this;
		}
	}, nl = class extends no {
		constructor(e = []) {
			super(), this.isArrayCamera = !0, this.isMultiViewCamera = !1, this.cameras = e;
		}
	}, rl = class {
		constructor(e, t, n) {
			this.binding = e, this.valueSize = n;
			let r, i, a;
			switch (t) {
				case "quaternion":
					r = this._slerp, i = this._slerpAdditive, a = this._setAdditiveIdentityQuaternion, this.buffer = new Float64Array(n * 6), this._workIndex = 5;
					break;
				case "string":
				case "bool":
					r = this._select, i = this._select, a = this._setAdditiveIdentityOther, this.buffer = Array(n * 5);
					break;
				default: r = this._lerp, i = this._lerpAdditive, a = this._setAdditiveIdentityNumeric, this.buffer = new Float64Array(n * 5);
			}
			this._mixBufferRegion = r, this._mixBufferRegionAdditive = i, this._setIdentity = a, this._origIndex = 3, this._addIndex = 4, this.cumulativeWeight = 0, this.cumulativeWeightAdditive = 0, this.useCount = 0, this.referenceCount = 0;
		}
		accumulate(e, t) {
			let n = this.buffer, r = this.valueSize, i = e * r + r, a = this.cumulativeWeight;
			if (a === 0) {
				for (let e = 0; e !== r; ++e) n[i + e] = n[e];
				a = t;
			} else {
				a += t;
				let e = t / a;
				this._mixBufferRegion(n, i, 0, e, r);
			}
			this.cumulativeWeight = a;
		}
		accumulateAdditive(e) {
			let t = this.buffer, n = this.valueSize, r = n * this._addIndex;
			this.cumulativeWeightAdditive === 0 && this._setIdentity(), this._mixBufferRegionAdditive(t, r, 0, e, n), this.cumulativeWeightAdditive += e;
		}
		apply(e) {
			let t = this.valueSize, n = this.buffer, r = e * t + t, i = this.cumulativeWeight, a = this.cumulativeWeightAdditive, o = this.binding;
			if (this.cumulativeWeight = 0, this.cumulativeWeightAdditive = 0, i < 1) {
				let e = t * this._origIndex;
				this._mixBufferRegion(n, r, e, 1 - i, t);
			}
			a > 0 && this._mixBufferRegionAdditive(n, r, this._addIndex * t, 1, t);
			for (let e = t, i = t + t; e !== i; ++e) if (n[e] !== n[e + t]) {
				o.setValue(n, r);
				break;
			}
		}
		saveOriginalState() {
			let e = this.binding, t = this.buffer, n = this.valueSize, r = n * this._origIndex;
			e.getValue(t, r);
			for (let e = n, i = r; e !== i; ++e) t[e] = t[r + e % n];
			this._setIdentity(), this.cumulativeWeight = 0, this.cumulativeWeightAdditive = 0;
		}
		restoreOriginalState() {
			let e = this.valueSize * 3;
			this.binding.setValue(this.buffer, e);
		}
		_setAdditiveIdentityNumeric() {
			let e = this._addIndex * this.valueSize, t = e + this.valueSize;
			for (let n = e; n < t; n++) this.buffer[n] = 0;
		}
		_setAdditiveIdentityQuaternion() {
			this._setAdditiveIdentityNumeric(), this.buffer[this._addIndex * this.valueSize + 3] = 1;
		}
		_setAdditiveIdentityOther() {
			let e = this._origIndex * this.valueSize, t = this._addIndex * this.valueSize;
			for (let n = 0; n < this.valueSize; n++) this.buffer[t + n] = this.buffer[e + n];
		}
		_select(e, t, n, r, i) {
			if (r >= .5) for (let r = 0; r !== i; ++r) e[t + r] = e[n + r];
		}
		_slerp(e, t, n, r) {
			Rr.slerpFlat(e, t, e, t, e, n, r);
		}
		_slerpAdditive(e, t, n, r, i) {
			let a = this._workIndex * i;
			Rr.multiplyQuaternionsFlat(e, a, e, t, e, n), Rr.slerpFlat(e, t, e, t, e, a, r);
		}
		_lerp(e, t, n, r, i) {
			let a = 1 - r;
			for (let o = 0; o !== i; ++o) {
				let i = t + o;
				e[i] = e[i] * a + e[n + o] * r;
			}
		}
		_lerpAdditive(e, t, n, r, i) {
			for (let a = 0; a !== i; ++a) {
				let i = t + a;
				e[i] = e[i] + e[n + a] * r;
			}
		}
	}, il = "\\[\\]\\.:\\/", al = /* @__PURE__ */ RegExp("[\\[\\]\\.:\\/]", "g"), ol = "[^\\[\\]\\.:\\/]", sl = "[^" + il.replace("\\.", "") + "]", cl = /*@__PURE__*/ "((?:WC+[\\/:])*)".replace("WC", ol), ll = /*@__PURE__*/ "(WCOD+)?".replace("WCOD", sl), ul = /*@__PURE__*/ "(?:\\.(WC+)(?:\\[(.+)\\])?)?".replace("WC", ol), dl = /*@__PURE__*/ "\\.(WC+)(?:\\[(.+)\\])?".replace("WC", ol), fl = RegExp("^" + cl + ll + ul + dl + "$"), pl = [
		"material",
		"materials",
		"bones",
		"map"
	], ml = class {
		constructor(e, t, n) {
			let r = n || hl.parseTrackName(t);
			this._targetGroup = e, this._bindings = e.subscribe_(t, r);
		}
		getValue(e, t) {
			this.bind();
			let n = this._targetGroup.nCachedObjects_, r = this._bindings[n];
			r !== void 0 && r.getValue(e, t);
		}
		setValue(e, t) {
			let n = this._bindings;
			for (let r = this._targetGroup.nCachedObjects_, i = n.length; r !== i; ++r) n[r].setValue(e, t);
		}
		bind() {
			let e = this._bindings;
			for (let t = this._targetGroup.nCachedObjects_, n = e.length; t !== n; ++t) e[t].bind();
		}
		unbind() {
			let e = this._bindings;
			for (let t = this._targetGroup.nCachedObjects_, n = e.length; t !== n; ++t) e[t].unbind();
		}
	}, hl = class e {
		constructor(t, n, r) {
			this.path = n, this.parsedPath = r || e.parseTrackName(n), this.node = e.findNode(t, this.parsedPath.nodeName), this.rootNode = t, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
		}
		static create(t, n, r) {
			return t && t.isAnimationObjectGroup ? new e.Composite(t, n, r) : new e(t, n, r);
		}
		static sanitizeNodeName(e) {
			return e.replace(/\s/g, "_").replace(al, "");
		}
		static parseTrackName(e) {
			let t = fl.exec(e);
			if (t === null) throw Error("PropertyBinding: Cannot parse trackName: " + e);
			let n = {
				nodeName: t[2],
				objectName: t[3],
				objectIndex: t[4],
				propertyName: t[5],
				propertyIndex: t[6]
			}, r = n.nodeName && n.nodeName.lastIndexOf(".");
			if (r !== void 0 && r !== -1) {
				let e = n.nodeName.substring(r + 1);
				pl.indexOf(e) !== -1 && (n.nodeName = n.nodeName.substring(0, r), n.objectName = e);
			}
			if (n.propertyName === null || n.propertyName.length === 0) throw Error("PropertyBinding: can not parse propertyName from trackName: " + e);
			return n;
		}
		static findNode(e, t) {
			if (t === void 0 || t === "" || t === "." || t === -1 || t === e.name || t === e.uuid) return e;
			if (e.skeleton) {
				let n = e.skeleton.getBoneByName(t);
				if (n !== void 0) return n;
			}
			if (e.children) {
				let n = function(e) {
					for (let r = 0; r < e.length; r++) {
						let i = e[r];
						if (i.name === t || i.uuid === t) return i;
						let a = n(i.children);
						if (a) return a;
					}
					return null;
				}, r = n(e.children);
				if (r) return r;
			}
			return null;
		}
		_getValue_unavailable() {}
		_setValue_unavailable() {}
		_getValue_direct(e, t) {
			e[t] = this.targetObject[this.propertyName];
		}
		_getValue_array(e, t) {
			let n = this.resolvedProperty;
			for (let r = 0, i = n.length; r !== i; ++r) e[t++] = n[r];
		}
		_getValue_arrayElement(e, t) {
			e[t] = this.resolvedProperty[this.propertyIndex];
		}
		_getValue_toArray(e, t) {
			this.resolvedProperty.toArray(e, t);
		}
		_setValue_direct(e, t) {
			this.targetObject[this.propertyName] = e[t];
		}
		_setValue_direct_setNeedsUpdate(e, t) {
			this.targetObject[this.propertyName] = e[t], this.targetObject.needsUpdate = !0;
		}
		_setValue_direct_setMatrixWorldNeedsUpdate(e, t) {
			this.targetObject[this.propertyName] = e[t], this.targetObject.matrixWorldNeedsUpdate = !0;
		}
		_setValue_array(e, t) {
			let n = this.resolvedProperty;
			for (let r = 0, i = n.length; r !== i; ++r) n[r] = e[t++];
		}
		_setValue_array_setNeedsUpdate(e, t) {
			let n = this.resolvedProperty;
			for (let r = 0, i = n.length; r !== i; ++r) n[r] = e[t++];
			this.targetObject.needsUpdate = !0;
		}
		_setValue_array_setMatrixWorldNeedsUpdate(e, t) {
			let n = this.resolvedProperty;
			for (let r = 0, i = n.length; r !== i; ++r) n[r] = e[t++];
			this.targetObject.matrixWorldNeedsUpdate = !0;
		}
		_setValue_arrayElement(e, t) {
			this.resolvedProperty[this.propertyIndex] = e[t];
		}
		_setValue_arrayElement_setNeedsUpdate(e, t) {
			this.resolvedProperty[this.propertyIndex] = e[t], this.targetObject.needsUpdate = !0;
		}
		_setValue_arrayElement_setMatrixWorldNeedsUpdate(e, t) {
			this.resolvedProperty[this.propertyIndex] = e[t], this.targetObject.matrixWorldNeedsUpdate = !0;
		}
		_setValue_fromArray(e, t) {
			this.resolvedProperty.fromArray(e, t);
		}
		_setValue_fromArray_setNeedsUpdate(e, t) {
			this.resolvedProperty.fromArray(e, t), this.targetObject.needsUpdate = !0;
		}
		_setValue_fromArray_setMatrixWorldNeedsUpdate(e, t) {
			this.resolvedProperty.fromArray(e, t), this.targetObject.matrixWorldNeedsUpdate = !0;
		}
		_getValue_unbound(e, t) {
			this.bind(), this.getValue(e, t);
		}
		_setValue_unbound(e, t) {
			this.bind(), this.setValue(e, t);
		}
		bind() {
			let t = this.node, n = this.parsedPath, r = n.objectName, i = n.propertyName, a = n.propertyIndex;
			if (t || (t = e.findNode(this.rootNode, n.nodeName), this.node = t), this.getValue = this._getValue_unavailable, this.setValue = this._setValue_unavailable, !t) {
				F("PropertyBinding: No target node found for track: " + this.path + ".");
				return;
			}
			if (r) {
				let e = n.objectIndex;
				switch (r) {
					case "materials":
						if (!t.material) {
							I("PropertyBinding: Can not bind to material as node does not have a material.", this);
							return;
						}
						if (!t.material.materials) {
							I("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.", this);
							return;
						}
						t = t.material.materials;
						break;
					case "bones":
						if (!t.skeleton) {
							I("PropertyBinding: Can not bind to bones as node does not have a skeleton.", this);
							return;
						}
						t = t.skeleton.bones;
						for (let n = 0; n < t.length; n++) if (t[n].name === e) {
							e = n;
							break;
						}
						break;
					case "map":
						if ("map" in t) {
							t = t.map;
							break;
						}
						if (!t.material) {
							I("PropertyBinding: Can not bind to material as node does not have a material.", this);
							return;
						}
						if (!t.material.map) {
							I("PropertyBinding: Can not bind to material.map as node.material does not have a map.", this);
							return;
						}
						t = t.material.map;
						break;
					default:
						if (t[r] === void 0) {
							I("PropertyBinding: Can not bind to objectName of node undefined.", this);
							return;
						}
						t = t[r];
				}
				if (e !== void 0) {
					if (t[e] === void 0) {
						I("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.", this, t);
						return;
					}
					t = t[e];
				}
			}
			let o = t[i];
			if (o === void 0) {
				let e = n.nodeName;
				I("PropertyBinding: Trying to update property for track: " + e + "." + i + " but it wasn't found.", t);
				return;
			}
			let s = this.Versioning.None;
			this.targetObject = t, t.isMaterial === !0 ? s = this.Versioning.NeedsUpdate : t.isObject3D === !0 && (s = this.Versioning.MatrixWorldNeedsUpdate);
			let c = this.BindingType.Direct;
			if (a !== void 0) {
				if (i === "morphTargetInfluences") {
					if (!t.geometry) {
						I("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.", this);
						return;
					}
					if (!t.geometry.morphAttributes) {
						I("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.", this);
						return;
					}
					t.morphTargetDictionary[a] !== void 0 && (a = t.morphTargetDictionary[a]);
				}
				c = this.BindingType.ArrayElement, this.resolvedProperty = o, this.propertyIndex = a;
			} else o.fromArray !== void 0 && o.toArray !== void 0 ? (c = this.BindingType.HasFromToArray, this.resolvedProperty = o) : Array.isArray(o) ? (c = this.BindingType.EntireArray, this.resolvedProperty = o) : this.propertyName = i;
			this.getValue = this.GetterByBindingType[c], this.setValue = this.SetterByBindingTypeAndVersioning[c][s];
		}
		unbind() {
			this.node = null, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
		}
	}, hl.Composite = ml, hl.prototype.BindingType = {
		Direct: 0,
		EntireArray: 1,
		ArrayElement: 2,
		HasFromToArray: 3
	}, hl.prototype.Versioning = {
		None: 0,
		NeedsUpdate: 1,
		MatrixWorldNeedsUpdate: 2
	}, hl.prototype.GetterByBindingType = [
		hl.prototype._getValue_direct,
		hl.prototype._getValue_array,
		hl.prototype._getValue_arrayElement,
		hl.prototype._getValue_toArray
	], hl.prototype.SetterByBindingTypeAndVersioning = [
		[
			hl.prototype._setValue_direct,
			hl.prototype._setValue_direct_setNeedsUpdate,
			hl.prototype._setValue_direct_setMatrixWorldNeedsUpdate
		],
		[
			hl.prototype._setValue_array,
			hl.prototype._setValue_array_setNeedsUpdate,
			hl.prototype._setValue_array_setMatrixWorldNeedsUpdate
		],
		[
			hl.prototype._setValue_arrayElement,
			hl.prototype._setValue_arrayElement_setNeedsUpdate,
			hl.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate
		],
		[
			hl.prototype._setValue_fromArray,
			hl.prototype._setValue_fromArray_setNeedsUpdate,
			hl.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate
		]
	], gl = class {
		constructor(e, t, n = null, r = t.blendMode) {
			this._mixer = e, this._clip = t, this._localRoot = n, this.blendMode = r;
			let i = t.tracks, a = i.length, o = Array(a), s = {
				endingStart: gr,
				endingEnd: gr
			};
			for (let e = 0; e !== a; ++e) {
				let t = i[e].createInterpolant(null);
				o[e] = t, t.settings = s;
			}
			this._interpolantSettings = s, this._interpolants = o, this._propertyBindings = Array(a), this._cacheIndex = null, this._byClipCacheIndex = null, this._timeScaleInterpolant = null, this._weightInterpolant = null, this.loop = dr, this._loopCount = -1, this._startTime = null, this.time = 0, this.timeScale = 1, this._effectiveTimeScale = 1, this.weight = 1, this._effectiveWeight = 1, this.repetitions = Infinity, this.paused = !1, this.enabled = !0, this.clampWhenFinished = !1, this.zeroSlopeAtStart = !0, this.zeroSlopeAtEnd = !0;
		}
		play() {
			return this._mixer._activateAction(this), this;
		}
		stop() {
			return this._mixer._deactivateAction(this), this.reset();
		}
		reset() {
			return this.paused = !1, this.enabled = !0, this.time = 0, this._loopCount = -1, this._startTime = null, this.stopFading().stopWarping();
		}
		isRunning() {
			return this.enabled && !this.paused && this.timeScale !== 0 && this._startTime === null && this._mixer._isActiveAction(this);
		}
		isScheduled() {
			return this._mixer._isActiveAction(this);
		}
		startAt(e) {
			return this._startTime = e, this;
		}
		setLoop(e, t) {
			return this.loop = e, this.repetitions = t, this;
		}
		setEffectiveWeight(e) {
			return this.weight = e, this._effectiveWeight = this.enabled ? e : 0, this.stopFading();
		}
		getEffectiveWeight() {
			return this._effectiveWeight;
		}
		fadeIn(e) {
			return this._scheduleFading(e, 0, 1);
		}
		fadeOut(e) {
			return this._scheduleFading(e, 1, 0);
		}
		crossFadeFrom(e, t, n = !1) {
			if (e.fadeOut(t), this.fadeIn(t), n === !0) {
				let n = this._clip.duration, r = e._clip.duration, i = r / n, a = n / r;
				e.warp(1, i, t), this.warp(a, 1, t);
			}
			return this;
		}
		crossFadeTo(e, t, n = !1) {
			return e.crossFadeFrom(this, t, n);
		}
		stopFading() {
			let e = this._weightInterpolant;
			return e !== null && (this._weightInterpolant = null, this._mixer._takeBackControlInterpolant(e)), this;
		}
		setEffectiveTimeScale(e) {
			return this.timeScale = e, this._effectiveTimeScale = this.paused ? 0 : e, this.stopWarping();
		}
		getEffectiveTimeScale() {
			return this._effectiveTimeScale;
		}
		setDuration(e) {
			return this.timeScale = this._clip.duration / e, this.stopWarping();
		}
		syncWith(e) {
			return this.time = e.time, this.timeScale = e.timeScale, this.stopWarping();
		}
		halt(e) {
			return this.warp(this._effectiveTimeScale, 0, e);
		}
		warp(e, t, n) {
			let r = this._mixer, i = r.time, a = this.timeScale, o = this._timeScaleInterpolant;
			o === null && (o = r._lendControlInterpolant(), this._timeScaleInterpolant = o);
			let s = o.parameterPositions, c = o.sampleValues;
			return s[0] = i, s[1] = i + n, c[0] = e / a, c[1] = t / a, this;
		}
		stopWarping() {
			let e = this._timeScaleInterpolant;
			return e !== null && (this._timeScaleInterpolant = null, this._mixer._takeBackControlInterpolant(e)), this;
		}
		getMixer() {
			return this._mixer;
		}
		getClip() {
			return this._clip;
		}
		getRoot() {
			return this._localRoot || this._mixer._root;
		}
		_update(e, t, n, r) {
			if (!this.enabled) {
				this._updateWeight(e);
				return;
			}
			let i = this._startTime;
			if (i !== null) {
				let r = (e - i) * n;
				r < 0 || n === 0 ? t = 0 : (this._startTime = null, t = n * r);
			}
			t *= this._updateTimeScale(e);
			let a = this._updateTime(t), o = this._updateWeight(e);
			if (o > 0) {
				let e = this._interpolants, t = this._propertyBindings;
				switch (this.blendMode) {
					case br:
						for (let n = 0, r = e.length; n !== r; ++n) e[n].evaluate(a), t[n].accumulateAdditive(o);
						break;
					case yr:
					default: for (let n = 0, i = e.length; n !== i; ++n) e[n].evaluate(a), t[n].accumulate(r, o);
				}
			}
		}
		_updateWeight(e) {
			let t = 0;
			if (this.enabled) {
				t = this.weight;
				let n = this._weightInterpolant;
				if (n !== null) {
					let r = n.evaluate(e)[0];
					t *= r, e > n.parameterPositions[1] && (this.stopFading(), r === 0 && (this.enabled = !1));
				}
			}
			return this._effectiveWeight = t, t;
		}
		_updateTimeScale(e) {
			let t = 0;
			if (!this.paused) {
				t = this.timeScale;
				let n = this._timeScaleInterpolant;
				if (n !== null) {
					let r = n.evaluate(e)[0];
					t *= r, e > n.parameterPositions[1] && (this.stopWarping(), t === 0 ? this.paused = !0 : this.timeScale = t);
				}
			}
			return this._effectiveTimeScale = t, t;
		}
		_updateTime(e) {
			let t = this._clip.duration, n = this.loop, r = this.time + e, i = this._loopCount, a = n === fr;
			if (e === 0) return i === -1 ? r : a && (i & 1) == 1 ? t - r : r;
			if (n === 2200) {
				i === -1 && (this._loopCount = 0, this._setEndings(!0, !0, !1));
				handle_stop: {
					if (r >= t) r = t;
					else if (r < 0) r = 0;
					else {
						this.time = r;
						break handle_stop;
					}
					this.clampWhenFinished ? this.paused = !0 : this.enabled = !1, this.time = r, this._mixer.dispatchEvent({
						type: "finished",
						action: this,
						direction: e < 0 ? -1 : 1
					});
				}
			} else {
				if (i === -1 && (e >= 0 ? (i = 0, this._setEndings(!0, this.repetitions === 0, a)) : this._setEndings(this.repetitions === 0, !0, a)), r >= t || r < 0) {
					let n = Math.floor(r / t);
					r -= t * n, i += Math.abs(n);
					let o = this.repetitions - i;
					if (o <= 0) this.clampWhenFinished ? this.paused = !0 : this.enabled = !1, r = e > 0 ? t : 0, this.time = r, this._mixer.dispatchEvent({
						type: "finished",
						action: this,
						direction: e > 0 ? 1 : -1
					});
					else {
						if (o === 1) {
							let t = e < 0;
							this._setEndings(t, !t, a);
						} else this._setEndings(!1, !1, a);
						this._loopCount = i, this.time = r, this._mixer.dispatchEvent({
							type: "loop",
							action: this,
							loopDelta: n
						});
					}
				} else this.time = r;
				if (a && (i & 1) == 1) return t - r;
			}
			return r;
		}
		_setEndings(e, t, n) {
			let r = this._interpolantSettings;
			n ? (r.endingStart = _r, r.endingEnd = _r) : (r.endingStart = e ? this.zeroSlopeAtStart ? _r : gr : vr, r.endingEnd = t ? this.zeroSlopeAtEnd ? _r : gr : vr);
		}
		_scheduleFading(e, t, n) {
			let r = this._mixer, i = r.time, a = this._weightInterpolant;
			a === null && (a = r._lendControlInterpolant(), this._weightInterpolant = a);
			let o = a.parameterPositions, s = a.sampleValues;
			return o[0] = i, s[0] = t, o[1] = i + e, s[1] = n, this;
		}
	}, _l = /* @__PURE__ */ new Float32Array(1), vl = class extends Mr {
		constructor(e) {
			super(), this._root = e, this._initMemoryManager(), this._accuIndex = 0, this.time = 0, this.timeScale = 1;
		}
		_bindAction(e, t) {
			let n = e._localRoot || this._root, r = e._clip.tracks, i = r.length, a = e._propertyBindings, o = e._interpolants, s = n.uuid, c = this._bindingsByRootAndName, l = c[s];
			l === void 0 && (l = {}, c[s] = l);
			for (let e = 0; e !== i; ++e) {
				let i = r[e], c = i.name, u = l[c];
				if (u !== void 0) ++u.referenceCount, a[e] = u;
				else {
					if (u = a[e], u !== void 0) {
						u._cacheIndex === null && (++u.referenceCount, this._addInactiveBinding(u, s, c));
						continue;
					}
					let r = t && t._propertyBindings[e].binding.parsedPath;
					u = new rl(hl.create(n, c, r), i.ValueTypeName, i.getValueSize()), ++u.referenceCount, this._addInactiveBinding(u, s, c), a[e] = u;
				}
				o[e].resultBuffer = u.buffer;
			}
		}
		_activateAction(e) {
			if (!this._isActiveAction(e)) {
				if (e._cacheIndex === null) {
					let t = (e._localRoot || this._root).uuid, n = e._clip.uuid, r = this._actionsByClip[n];
					this._bindAction(e, r && r.knownActions[0]), this._addInactiveAction(e, n, t);
				}
				let t = e._propertyBindings;
				for (let e = 0, n = t.length; e !== n; ++e) {
					let n = t[e];
					n.useCount++ === 0 && (this._lendBinding(n), n.saveOriginalState());
				}
				this._lendAction(e);
			}
		}
		_deactivateAction(e) {
			if (this._isActiveAction(e)) {
				let t = e._propertyBindings;
				for (let e = 0, n = t.length; e !== n; ++e) {
					let n = t[e];
					--n.useCount === 0 && (n.restoreOriginalState(), this._takeBackBinding(n));
				}
				this._takeBackAction(e);
			}
		}
		_initMemoryManager() {
			this._actions = [], this._nActiveActions = 0, this._actionsByClip = {}, this._bindings = [], this._nActiveBindings = 0, this._bindingsByRootAndName = {}, this._controlInterpolants = [], this._nActiveControlInterpolants = 0;
			let e = this;
			this.stats = {
				actions: {
					get total() {
						return e._actions.length;
					},
					get inUse() {
						return e._nActiveActions;
					}
				},
				bindings: {
					get total() {
						return e._bindings.length;
					},
					get inUse() {
						return e._nActiveBindings;
					}
				},
				controlInterpolants: {
					get total() {
						return e._controlInterpolants.length;
					},
					get inUse() {
						return e._nActiveControlInterpolants;
					}
				}
			};
		}
		_isActiveAction(e) {
			let t = e._cacheIndex;
			return t !== null && t < this._nActiveActions;
		}
		_addInactiveAction(e, t, n) {
			let r = this._actions, i = this._actionsByClip, a = i[t];
			if (a === void 0) a = {
				knownActions: [e],
				actionByRoot: {}
			}, e._byClipCacheIndex = 0, i[t] = a;
			else {
				let t = a.knownActions;
				e._byClipCacheIndex = t.length, t.push(e);
			}
			e._cacheIndex = r.length, r.push(e), a.actionByRoot[n] = e;
		}
		_removeInactiveAction(e) {
			let t = this._actions, n = t[t.length - 1], r = e._cacheIndex;
			n._cacheIndex = r, t[r] = n, t.pop(), e._cacheIndex = null;
			let i = e._clip.uuid, a = this._actionsByClip, o = a[i], s = o.knownActions, c = s[s.length - 1], l = e._byClipCacheIndex;
			c._byClipCacheIndex = l, s[l] = c, s.pop(), e._byClipCacheIndex = null;
			let u = o.actionByRoot, d = (e._localRoot || this._root).uuid;
			delete u[d], s.length === 0 && delete a[i], this._removeInactiveBindingsForAction(e);
		}
		_removeInactiveBindingsForAction(e) {
			let t = e._propertyBindings;
			for (let e = 0, n = t.length; e !== n; ++e) {
				let n = t[e];
				--n.referenceCount === 0 && this._removeInactiveBinding(n);
			}
		}
		_lendAction(e) {
			let t = this._actions, n = e._cacheIndex, r = this._nActiveActions++, i = t[r];
			e._cacheIndex = r, t[r] = e, i._cacheIndex = n, t[n] = i;
		}
		_takeBackAction(e) {
			let t = this._actions, n = e._cacheIndex, r = --this._nActiveActions, i = t[r];
			e._cacheIndex = r, t[r] = e, i._cacheIndex = n, t[n] = i;
		}
		_addInactiveBinding(e, t, n) {
			let r = this._bindingsByRootAndName, i = this._bindings, a = r[t];
			a === void 0 && (a = {}, r[t] = a), a[n] = e, e._cacheIndex = i.length, i.push(e);
		}
		_removeInactiveBinding(e) {
			let t = this._bindings, n = e.binding, r = n.rootNode.uuid, i = n.path, a = this._bindingsByRootAndName, o = a[r], s = t[t.length - 1], c = e._cacheIndex;
			s._cacheIndex = c, t[c] = s, t.pop(), delete o[i], Object.keys(o).length === 0 && delete a[r];
		}
		_lendBinding(e) {
			let t = this._bindings, n = e._cacheIndex, r = this._nActiveBindings++, i = t[r];
			e._cacheIndex = r, t[r] = e, i._cacheIndex = n, t[n] = i;
		}
		_takeBackBinding(e) {
			let t = this._bindings, n = e._cacheIndex, r = --this._nActiveBindings, i = t[r];
			e._cacheIndex = r, t[r] = e, i._cacheIndex = n, t[n] = i;
		}
		_lendControlInterpolant() {
			let e = this._controlInterpolants, t = this._nActiveControlInterpolants++, n = e[t];
			return n === void 0 && (n = new gc(/* @__PURE__ */ new Float32Array(2), /* @__PURE__ */ new Float32Array(2), 1, _l), n.__cacheIndex = t, e[t] = n), n;
		}
		_takeBackControlInterpolant(e) {
			let t = this._controlInterpolants, n = e.__cacheIndex, r = --this._nActiveControlInterpolants, i = t[r];
			e.__cacheIndex = r, t[r] = e, i.__cacheIndex = n, t[n] = i;
		}
		clipAction(e, t, n) {
			let r = t || this._root, i = r.uuid, a = typeof e == "string" ? Ec.findByName(r, e) : e, o = a === null ? e : a.uuid, s = this._actionsByClip[o], c = null;
			if (n === void 0 && (n = a === null ? yr : a.blendMode), s !== void 0) {
				let e = s.actionByRoot[i];
				if (e !== void 0 && e.blendMode === n) return e;
				c = s.knownActions[0], a === null && (a = c._clip);
			}
			if (a === null) return null;
			let l = new gl(this, a, t, n);
			return this._bindAction(l, c), this._addInactiveAction(l, o, i), l;
		}
		existingAction(e, t) {
			let n = t || this._root, r = n.uuid, i = typeof e == "string" ? Ec.findByName(n, e) : e, a = i ? i.uuid : e, o = this._actionsByClip[a];
			return o === void 0 ? null : o.actionByRoot[r] || null;
		}
		stopAllAction() {
			let e = this._actions, t = this._nActiveActions;
			for (let n = t - 1; n >= 0; --n) e[n].stop();
			return this;
		}
		update(e) {
			e *= this.timeScale;
			let t = this._actions, n = this._nActiveActions, r = this.time += e, i = Math.sign(e), a = this._accuIndex ^= 1;
			for (let o = 0; o !== n; ++o) t[o]._update(r, e, i, a);
			let o = this._bindings, s = this._nActiveBindings;
			for (let e = 0; e !== s; ++e) o[e].apply(a);
			return this;
		}
		setTime(e) {
			this.time = 0;
			for (let e = 0; e < this._actions.length; e++) this._actions[e].time = 0;
			return this.update(e);
		}
		getRoot() {
			return this._root;
		}
		uncacheClip(e) {
			let t = this._actions, n = e.uuid, r = this._actionsByClip, i = r[n];
			if (i !== void 0) {
				let e = i.knownActions;
				for (let n = 0, r = e.length; n !== r; ++n) {
					let r = e[n];
					this._deactivateAction(r);
					let i = r._cacheIndex, a = t[t.length - 1];
					r._cacheIndex = null, r._byClipCacheIndex = null, a._cacheIndex = i, t[i] = a, t.pop(), this._removeInactiveBindingsForAction(r);
				}
				delete r[n];
			}
		}
		uncacheRoot(e) {
			let t = e.uuid, n = this._actionsByClip;
			for (let e in n) {
				let r = n[e].actionByRoot[t];
				r !== void 0 && (this._deactivateAction(r), this._removeInactiveAction(r));
			}
			let r = this._bindingsByRootAndName[t];
			if (r !== void 0) for (let e in r) {
				let t = r[e];
				t.restoreOriginalState(), this._removeInactiveBinding(t);
			}
		}
		uncacheAction(e, t) {
			let n = this.existingAction(e, t);
			n !== null && (this._deactivateAction(n), this._removeInactiveAction(n));
		}
	}, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: { revision: "181" } })), typeof window < "u" && (window.__THREE__ ? F("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = "181");
}));
//#endregion
//#region node_modules/three/build/three.module.js
function bl() {
	let e = null, t = !1, n = null, r = null;
	function i(t, a) {
		n(t, a), r = e.requestAnimationFrame(i);
	}
	return {
		start: function() {
			t !== !0 && n !== null && (r = e.requestAnimationFrame(i), t = !0);
		},
		stop: function() {
			e.cancelAnimationFrame(r), t = !1;
		},
		setAnimationLoop: function(e) {
			n = e;
		},
		setContext: function(t) {
			e = t;
		}
	};
}
function xl(e) {
	let t = /* @__PURE__ */ new WeakMap();
	function n(t, n) {
		let r = t.array, i = t.usage, a = r.byteLength, o = e.createBuffer();
		e.bindBuffer(n, o), e.bufferData(n, r, i), t.onUploadCallback();
		let s;
		if (r instanceof Float32Array) s = e.FLOAT;
		else if (typeof Float16Array < "u" && r instanceof Float16Array) s = e.HALF_FLOAT;
		else if (r instanceof Uint16Array) s = t.isFloat16BufferAttribute ? e.HALF_FLOAT : e.UNSIGNED_SHORT;
		else if (r instanceof Int16Array) s = e.SHORT;
		else if (r instanceof Uint32Array) s = e.UNSIGNED_INT;
		else if (r instanceof Int32Array) s = e.INT;
		else if (r instanceof Int8Array) s = e.BYTE;
		else if (r instanceof Uint8Array) s = e.UNSIGNED_BYTE;
		else if (r instanceof Uint8ClampedArray) s = e.UNSIGNED_BYTE;
		else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: " + r);
		return {
			buffer: o,
			type: s,
			bytesPerElement: r.BYTES_PER_ELEMENT,
			version: t.version,
			size: a
		};
	}
	function r(t, n, r) {
		let i = n.array, a = n.updateRanges;
		if (e.bindBuffer(r, t), a.length === 0) e.bufferSubData(r, 0, i);
		else {
			a.sort((e, t) => e.start - t.start);
			let t = 0;
			for (let e = 1; e < a.length; e++) {
				let n = a[t], r = a[e];
				r.start <= n.start + n.count + 1 ? n.count = Math.max(n.count, r.start + r.count - n.start) : (++t, a[t] = r);
			}
			a.length = t + 1;
			for (let t = 0, n = a.length; t < n; t++) {
				let n = a[t];
				e.bufferSubData(r, n.start * i.BYTES_PER_ELEMENT, i, n.start, n.count);
			}
			n.clearUpdateRanges();
		}
		n.onUploadCallback();
	}
	function i(e) {
		return e.isInterleavedBufferAttribute && (e = e.data), t.get(e);
	}
	function a(n) {
		n.isInterleavedBufferAttribute && (n = n.data);
		let r = t.get(n);
		r && (e.deleteBuffer(r.buffer), t.delete(n));
	}
	function o(e, i) {
		if (e.isInterleavedBufferAttribute && (e = e.data), e.isGLBufferAttribute) {
			let n = t.get(e);
			(!n || n.version < e.version) && t.set(e, {
				buffer: e.buffer,
				type: e.type,
				bytesPerElement: e.elementSize,
				version: e.version
			});
			return;
		}
		let a = t.get(e);
		if (a === void 0) t.set(e, n(e, i));
		else if (a.version < e.version) {
			if (a.size !== e.array.byteLength) throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
			r(a.buffer, e, i), a.version = e.version;
		}
	}
	return {
		get: i,
		remove: a,
		update: o
	};
}
function Sl(e, t, n, r, i, a, o) {
	let s = new q(0), c = a === !0 ? 0 : 1, l, u, d = null, f = 0, p = null;
	function m(e) {
		let r = e.isScene === !0 ? e.background : null;
		return r && r.isTexture && (r = (e.backgroundBlurriness > 0 ? n : t).get(r)), r;
	}
	function h(t) {
		let n = !1, i = m(t);
		i === null ? _(s, c) : i && i.isColor && (_(i, 1), n = !0);
		let a = e.xr.getEnvironmentBlendMode();
		a === "additive" ? r.buffers.color.setClear(0, 0, 0, 1, o) : a === "alpha-blend" && r.buffers.color.setClear(0, 0, 0, 0, o), (e.autoClear || n) && (r.buffers.depth.setTest(!0), r.buffers.depth.setMask(!0), r.buffers.color.setMask(!0), e.clear(e.autoClearColor, e.autoClearDepth, e.autoClearStencil));
	}
	function g(t, n) {
		let r = m(n);
		r && (r.isCubeTexture || r.mapping === 306) ? (u === void 0 && (u = new Y(new qa(1, 1, 1), new Za({
			name: "BackgroundCubeMaterial",
			uniforms: Ue(wd.backgroundCube.uniforms),
			vertexShader: wd.backgroundCube.vertexShader,
			fragmentShader: wd.backgroundCube.fragmentShader,
			side: 1,
			depthTest: !1,
			depthWrite: !1,
			fog: !1,
			allowOverride: !1
		})), u.geometry.deleteAttribute("normal"), u.geometry.deleteAttribute("uv"), u.onBeforeRender = function(e, t, n) {
			this.matrixWorld.copyPosition(n.matrixWorld);
		}, Object.defineProperty(u.material, "envMap", { get: function() {
			return this.uniforms.envMap.value;
		} }), i.update(u)), Ed.copy(n.backgroundRotation), Ed.x *= -1, Ed.y *= -1, Ed.z *= -1, r.isCubeTexture && r.isRenderTargetTexture === !1 && (Ed.y *= -1, Ed.z *= -1), u.material.uniforms.envMap.value = r, u.material.uniforms.flipEnvMap.value = r.isCubeTexture && r.isRenderTargetTexture === !1 ? -1 : 1, u.material.uniforms.backgroundBlurriness.value = n.backgroundBlurriness, u.material.uniforms.backgroundIntensity.value = n.backgroundIntensity, u.material.uniforms.backgroundRotation.value.setFromMatrix4(Dd.makeRotationFromEuler(Ed)), u.material.toneMapped = G.getTransfer(r.colorSpace) !== Er, (d !== r || f !== r.version || p !== e.toneMapping) && (u.material.needsUpdate = !0, d = r, f = r.version, p = e.toneMapping), u.layers.enableAll(), t.unshift(u, u.geometry, u.material, 0, 0, null)) : r && r.isTexture && (l === void 0 && (l = new Y(new oc(2, 2), new Za({
			name: "BackgroundMaterial",
			uniforms: Ue(wd.background.uniforms),
			vertexShader: wd.background.vertexShader,
			fragmentShader: wd.background.fragmentShader,
			side: 0,
			depthTest: !1,
			depthWrite: !1,
			fog: !1,
			allowOverride: !1
		})), l.geometry.deleteAttribute("normal"), Object.defineProperty(l.material, "map", { get: function() {
			return this.uniforms.t2D.value;
		} }), i.update(l)), l.material.uniforms.t2D.value = r, l.material.uniforms.backgroundIntensity.value = n.backgroundIntensity, l.material.toneMapped = G.getTransfer(r.colorSpace) !== Er, r.matrixAutoUpdate === !0 && r.updateMatrix(), l.material.uniforms.uvTransform.value.copy(r.matrix), (d !== r || f !== r.version || p !== e.toneMapping) && (l.material.needsUpdate = !0, d = r, f = r.version, p = e.toneMapping), l.layers.enableAll(), t.unshift(l, l.geometry, l.material, 0, 0, null));
	}
	function _(t, n) {
		t.getRGB(Td, Ke(e)), r.buffers.color.setClear(Td.r, Td.g, Td.b, n, o);
	}
	function v() {
		u !== void 0 && (u.geometry.dispose(), u.material.dispose(), u = void 0), l !== void 0 && (l.geometry.dispose(), l.material.dispose(), l = void 0);
	}
	return {
		getClearColor: function() {
			return s;
		},
		setClearColor: function(e, t = 1) {
			s.set(e), c = t, _(s, c);
		},
		getClearAlpha: function() {
			return c;
		},
		setClearAlpha: function(e) {
			c = e, _(s, c);
		},
		render: h,
		addToRenderList: g,
		dispose: v
	};
}
function Cl(e, t) {
	let n = e.getParameter(e.MAX_VERTEX_ATTRIBS), r = {}, i = f(null), a = i, o = !1;
	function s(n, r, i, s, c) {
		let u = !1, f = d(s, i, r);
		a !== f && (a = f, l(a.object)), u = p(n, s, i, c), u && m(n, s, i, c), c !== null && t.update(c, e.ELEMENT_ARRAY_BUFFER), (u || o) && (o = !1, b(n, r, i, s), c !== null && e.bindBuffer(e.ELEMENT_ARRAY_BUFFER, t.get(c).buffer));
	}
	function c() {
		return e.createVertexArray();
	}
	function l(t) {
		return e.bindVertexArray(t);
	}
	function u(t) {
		return e.deleteVertexArray(t);
	}
	function d(e, t, n) {
		let i = n.wireframe === !0, a = r[e.id];
		a === void 0 && (a = {}, r[e.id] = a);
		let o = a[t.id];
		o === void 0 && (o = {}, a[t.id] = o);
		let s = o[i];
		return s === void 0 && (s = f(c()), o[i] = s), s;
	}
	function f(e) {
		let t = [], r = [], i = [];
		for (let e = 0; e < n; e++) t[e] = 0, r[e] = 0, i[e] = 0;
		return {
			geometry: null,
			program: null,
			wireframe: !1,
			newAttributes: t,
			enabledAttributes: r,
			attributeDivisors: i,
			object: e,
			attributes: {},
			index: null
		};
	}
	function p(e, t, n, r) {
		let i = a.attributes, o = t.attributes, s = 0, c = n.getAttributes();
		for (let t in c) if (c[t].location >= 0) {
			let n = i[t], r = o[t];
			if (r === void 0 && (t === "instanceMatrix" && e.instanceMatrix && (r = e.instanceMatrix), t === "instanceColor" && e.instanceColor && (r = e.instanceColor)), n === void 0 || n.attribute !== r || r && n.data !== r.data) return !0;
			s++;
		}
		return a.attributesNum !== s || a.index !== r;
	}
	function m(e, t, n, r) {
		let i = {}, o = t.attributes, s = 0, c = n.getAttributes();
		for (let t in c) if (c[t].location >= 0) {
			let n = o[t];
			n === void 0 && (t === "instanceMatrix" && e.instanceMatrix && (n = e.instanceMatrix), t === "instanceColor" && e.instanceColor && (n = e.instanceColor));
			let r = {};
			r.attribute = n, n && n.data && (r.data = n.data), i[t] = r, s++;
		}
		a.attributes = i, a.attributesNum = s, a.index = r;
	}
	function h() {
		let e = a.newAttributes;
		for (let t = 0, n = e.length; t < n; t++) e[t] = 0;
	}
	function g(e) {
		_(e, 0);
	}
	function _(t, n) {
		let r = a.newAttributes, i = a.enabledAttributes, o = a.attributeDivisors;
		r[t] = 1, i[t] === 0 && (e.enableVertexAttribArray(t), i[t] = 1), o[t] !== n && (e.vertexAttribDivisor(t, n), o[t] = n);
	}
	function v() {
		let t = a.newAttributes, n = a.enabledAttributes;
		for (let r = 0, i = n.length; r < i; r++) n[r] !== t[r] && (e.disableVertexAttribArray(r), n[r] = 0);
	}
	function y(t, n, r, i, a, o, s) {
		s === !0 ? e.vertexAttribIPointer(t, n, r, a, o) : e.vertexAttribPointer(t, n, r, i, a, o);
	}
	function b(n, r, i, a) {
		h();
		let o = a.attributes, s = i.getAttributes(), c = r.defaultAttributeValues;
		for (let r in s) {
			let i = s[r];
			if (i.location >= 0) {
				let s = o[r];
				if (s === void 0 && (r === "instanceMatrix" && n.instanceMatrix && (s = n.instanceMatrix), r === "instanceColor" && n.instanceColor && (s = n.instanceColor)), s !== void 0) {
					let r = s.normalized, o = s.itemSize, c = t.get(s);
					if (c === void 0) continue;
					let l = c.buffer, u = c.type, d = c.bytesPerElement, f = u === e.INT || u === e.UNSIGNED_INT || s.gpuType === 1013;
					if (s.isInterleavedBufferAttribute) {
						let t = s.data, c = t.stride, p = s.offset;
						if (t.isInstancedInterleavedBuffer) {
							for (let e = 0; e < i.locationSize; e++) _(i.location + e, t.meshPerAttribute);
							n.isInstancedMesh !== !0 && a._maxInstanceCount === void 0 && (a._maxInstanceCount = t.meshPerAttribute * t.count);
						} else for (let e = 0; e < i.locationSize; e++) g(i.location + e);
						e.bindBuffer(e.ARRAY_BUFFER, l);
						for (let e = 0; e < i.locationSize; e++) y(i.location + e, o / i.locationSize, u, r, c * d, (p + o / i.locationSize * e) * d, f);
					} else {
						if (s.isInstancedBufferAttribute) {
							for (let e = 0; e < i.locationSize; e++) _(i.location + e, s.meshPerAttribute);
							n.isInstancedMesh !== !0 && a._maxInstanceCount === void 0 && (a._maxInstanceCount = s.meshPerAttribute * s.count);
						} else for (let e = 0; e < i.locationSize; e++) g(i.location + e);
						e.bindBuffer(e.ARRAY_BUFFER, l);
						for (let e = 0; e < i.locationSize; e++) y(i.location + e, o / i.locationSize, u, r, o * d, o / i.locationSize * e * d, f);
					}
				} else if (c !== void 0) {
					let t = c[r];
					if (t !== void 0) switch (t.length) {
						case 2:
							e.vertexAttrib2fv(i.location, t);
							break;
						case 3:
							e.vertexAttrib3fv(i.location, t);
							break;
						case 4:
							e.vertexAttrib4fv(i.location, t);
							break;
						default: e.vertexAttrib1fv(i.location, t);
					}
				}
			}
		}
		v();
	}
	function x() {
		w();
		for (let e in r) {
			let t = r[e];
			for (let e in t) {
				let n = t[e];
				for (let e in n) u(n[e].object), delete n[e];
				delete t[e];
			}
			delete r[e];
		}
	}
	function S(e) {
		if (r[e.id] === void 0) return;
		let t = r[e.id];
		for (let e in t) {
			let n = t[e];
			for (let e in n) u(n[e].object), delete n[e];
			delete t[e];
		}
		delete r[e.id];
	}
	function C(e) {
		for (let t in r) {
			let n = r[t];
			if (n[e.id] === void 0) continue;
			let i = n[e.id];
			for (let e in i) u(i[e].object), delete i[e];
			delete n[e.id];
		}
	}
	function w() {
		T(), o = !0, a !== i && (a = i, l(a.object));
	}
	function T() {
		i.geometry = null, i.program = null, i.wireframe = !1;
	}
	return {
		setup: s,
		reset: w,
		resetDefaultState: T,
		dispose: x,
		releaseStatesOfGeometry: S,
		releaseStatesOfProgram: C,
		initAttributes: h,
		enableAttribute: g,
		disableUnusedAttributes: v
	};
}
function wl(e, t, n) {
	let r;
	function i(e) {
		r = e;
	}
	function a(t, i) {
		e.drawArrays(r, t, i), n.update(i, r, 1);
	}
	function o(t, i, a) {
		a !== 0 && (e.drawArraysInstanced(r, t, i, a), n.update(i, r, a));
	}
	function s(e, i, a) {
		if (a === 0) return;
		t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r, e, 0, i, 0, a);
		let o = 0;
		for (let e = 0; e < a; e++) o += i[e];
		n.update(o, r, 1);
	}
	function c(e, i, a, s) {
		if (a === 0) return;
		let c = t.get("WEBGL_multi_draw");
		if (c === null) for (let t = 0; t < e.length; t++) o(e[t], i[t], s[t]);
		else {
			c.multiDrawArraysInstancedWEBGL(r, e, 0, i, 0, s, 0, a);
			let t = 0;
			for (let e = 0; e < a; e++) t += i[e] * s[e];
			n.update(t, r, 1);
		}
	}
	this.setMode = i, this.render = a, this.renderInstances = o, this.renderMultiDraw = s, this.renderMultiDrawInstances = c;
}
function Tl(e, t, n, r) {
	let i;
	function a() {
		if (i !== void 0) return i;
		if (t.has("EXT_texture_filter_anisotropic") === !0) {
			let n = t.get("EXT_texture_filter_anisotropic");
			i = e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
		} else i = 0;
		return i;
	}
	function o(t) {
		return t === 1023 || r.convert(t) === e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT);
	}
	function s(n) {
		let i = n === 1016 && (t.has("EXT_color_buffer_half_float") || t.has("EXT_color_buffer_float"));
		return !(n !== 1009 && r.convert(n) !== e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE) && n !== 1015 && !i);
	}
	function c(t) {
		if (t === "highp") {
			if (e.getShaderPrecisionFormat(e.VERTEX_SHADER, e.HIGH_FLOAT).precision > 0 && e.getShaderPrecisionFormat(e.FRAGMENT_SHADER, e.HIGH_FLOAT).precision > 0) return "highp";
			t = "mediump";
		}
		return t === "mediump" && e.getShaderPrecisionFormat(e.VERTEX_SHADER, e.MEDIUM_FLOAT).precision > 0 && e.getShaderPrecisionFormat(e.FRAGMENT_SHADER, e.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
	}
	let l = n.precision === void 0 ? "highp" : n.precision, u = c(l);
	u !== l && (F("WebGLRenderer:", l, "not supported, using", u, "instead."), l = u);
	let d = n.logarithmicDepthBuffer === !0, f = n.reversedDepthBuffer === !0 && t.has("EXT_clip_control"), p = e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS), m = e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS), h = e.getParameter(e.MAX_TEXTURE_SIZE), g = e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE), _ = e.getParameter(e.MAX_VERTEX_ATTRIBS), v = e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS), y = e.getParameter(e.MAX_VARYING_VECTORS), b = e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS), x = m > 0, S = e.getParameter(e.MAX_SAMPLES);
	return {
		isWebGL2: !0,
		getMaxAnisotropy: a,
		getMaxPrecision: c,
		textureFormatReadable: o,
		textureTypeReadable: s,
		precision: l,
		logarithmicDepthBuffer: d,
		reversedDepthBuffer: f,
		maxTextures: p,
		maxVertexTextures: m,
		maxTextureSize: h,
		maxCubemapSize: g,
		maxAttributes: _,
		maxVertexUniforms: v,
		maxVaryings: y,
		maxFragmentUniforms: b,
		vertexTextures: x,
		maxSamples: S
	};
}
function El(e) {
	let t = this, n = null, r = 0, i = !1, a = !1, o = new as(), s = new W(), c = {
		value: null,
		needsUpdate: !1
	};
	this.uniform = c, this.numPlanes = 0, this.numIntersection = 0, this.init = function(e, t) {
		let n = e.length !== 0 || t || r !== 0 || i;
		return i = t, r = e.length, n;
	}, this.beginShadows = function() {
		a = !0, u(null);
	}, this.endShadows = function() {
		a = !1;
	}, this.setGlobalState = function(e, t) {
		n = u(e, t, 0);
	}, this.setState = function(t, o, s) {
		let d = t.clippingPlanes, f = t.clipIntersection, p = t.clipShadows, m = e.get(t);
		if (!i || d === null || d.length === 0 || a && !p) a ? u(null) : l();
		else {
			let e = a ? 0 : r, t = e * 4, i = m.clippingState || null;
			c.value = i, i = u(d, o, t, s);
			for (let e = 0; e !== t; ++e) i[e] = n[e];
			m.clippingState = i, this.numIntersection = f ? this.numPlanes : 0, this.numPlanes += e;
		}
	};
	function l() {
		c.value !== n && (c.value = n, c.needsUpdate = r > 0), t.numPlanes = r, t.numIntersection = 0;
	}
	function u(e, n, r, i) {
		let a = e === null ? 0 : e.length, l = null;
		if (a !== 0) {
			if (l = c.value, i !== !0 || l === null) {
				let t = r + a * 4, i = n.matrixWorldInverse;
				s.getNormalMatrix(i), (l === null || l.length < t) && (l = new Float32Array(t));
				for (let t = 0, n = r; t !== a; ++t, n += 4) o.copy(e[t]).applyMatrix4(i, s), o.normal.toArray(l, n), l[n + 3] = o.constant;
			}
			c.value = l, c.needsUpdate = !0;
		}
		return t.numPlanes = a, t.numIntersection = 0, l;
	}
}
function Dl(e) {
	let t = /* @__PURE__ */ new WeakMap();
	function n(e, t) {
		return t === 303 ? e.mapping = 301 : t === 304 && (e.mapping = 302), e;
	}
	function r(r) {
		if (r && r.isTexture) {
			let a = r.mapping;
			if (a === 303 || a === 304) if (t.has(r)) {
				let e = t.get(r).texture;
				return n(e, r.mapping);
			} else {
				let a = r.image;
				if (a && a.height > 0) {
					let o = new so(a.height);
					return o.fromEquirectangularTexture(e, r), t.set(r, o), r.addEventListener("dispose", i), n(o.texture, r.mapping);
				}
				return null;
			}
		}
		return r;
	}
	function i(e) {
		let n = e.target;
		n.removeEventListener("dispose", i);
		let r = t.get(n);
		r !== void 0 && (t.delete(n), r.dispose());
	}
	function a() {
		t = /* @__PURE__ */ new WeakMap();
	}
	return {
		get: r,
		dispose: a
	};
}
function Ol(e) {
	let t = [], n = [], r = [], i = e, a = e - Od + 1 + kd.length;
	for (let o = 0; o < a; o++) {
		let a = 2 ** i;
		t.push(a);
		let s = 1 / a;
		o > e - Od ? s = kd[o - e + Od - 1] : o === 0 && (s = 0), n.push(s);
		let c = 1 / (a - 2), l = -c, u = 1 + c, d = [
			l,
			l,
			u,
			l,
			u,
			u,
			l,
			l,
			u,
			u,
			l,
			u
		], f = /* @__PURE__ */ new Float32Array(108), p = /* @__PURE__ */ new Float32Array(72), m = /* @__PURE__ */ new Float32Array(36);
		for (let e = 0; e < 6; e++) {
			let t = e % 3 * 2 / 3 - 1, n = e > 2 ? 0 : -1, r = [
				t,
				n,
				0,
				t + 2 / 3,
				n,
				0,
				t + 2 / 3,
				n + 1,
				0,
				t,
				n,
				0,
				t + 2 / 3,
				n + 1,
				0,
				t,
				n + 1,
				0
			];
			f.set(r, 18 * e), p.set(d, 12 * e);
			let i = [
				e,
				e,
				e,
				e,
				e,
				e
			];
			m.set(i, 6 * e);
		}
		let h = new Fa();
		h.setAttribute("position", new Ta(f, 3)), h.setAttribute("uv", new Ta(p, 2)), h.setAttribute("faceIndex", new Ta(m, 1)), r.push(new Y(h, null)), i > Od && i--;
	}
	return {
		lodMeshes: r,
		sizeLods: t,
		sigmas: n
	};
}
function kl(e, t, n) {
	let r = new $r(e, t, n);
	return r.texture.mapping = 306, r.texture.name = "PMREM.cubeUv", r.scissorTest = !0, r;
}
function Al(e, t, n, r, i) {
	e.viewport.set(t, n, r, i), e.scissor.set(t, n, r, i);
}
function jl(e, t, n) {
	return new Za({
		name: "PMREMGGXConvolution",
		defines: {
			GGX_SAMPLES: jd,
			CUBEUV_TEXEL_WIDTH: 1 / t,
			CUBEUV_TEXEL_HEIGHT: 1 / n,
			CUBEUV_MAX_MIP: `${e}.0`
		},
		uniforms: {
			envMap: { value: null },
			roughness: { value: 0 },
			mipInt: { value: 0 }
		},
		vertexShader: Fl(),
		fragmentShader: "\n\n			precision highp float;\n			precision highp int;\n\n			varying vec3 vOutputDirection;\n\n			uniform sampler2D envMap;\n			uniform float roughness;\n			uniform float mipInt;\n\n			#define ENVMAP_TYPE_CUBE_UV\n			#include <cube_uv_reflection_fragment>\n\n			#define PI 3.14159265359\n\n			// Van der Corput radical inverse\n			float radicalInverse_VdC(uint bits) {\n				bits = (bits << 16u) | (bits >> 16u);\n				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);\n				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);\n				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);\n				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);\n				return float(bits) * 2.3283064365386963e-10; // / 0x100000000\n			}\n\n			// Hammersley sequence\n			vec2 hammersley(uint i, uint N) {\n				return vec2(float(i) / float(N), radicalInverse_VdC(i));\n			}\n\n			// GGX VNDF importance sampling (Eric Heitz 2018)\n			// \"Sampling the GGX Distribution of Visible Normals\"\n			// https://jcgt.org/published/0007/04/01/\n			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {\n				float alpha = roughness * roughness;\n\n				// Section 3.2: Transform view direction to hemisphere configuration\n				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));\n\n				// Section 4.1: Orthonormal basis\n				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;\n				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);\n				vec3 T2 = cross(Vh, T1);\n\n				// Section 4.2: Parameterization of projected area\n				float r = sqrt(Xi.x);\n				float phi = 2.0 * PI * Xi.y;\n				float t1 = r * cos(phi);\n				float t2 = r * sin(phi);\n				float s = 0.5 * (1.0 + Vh.z);\n				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;\n\n				// Section 4.3: Reprojection onto hemisphere\n				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;\n\n				// Section 3.4: Transform back to ellipsoid configuration\n				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));\n			}\n\n			void main() {\n				vec3 N = normalize(vOutputDirection);\n				vec3 V = N; // Assume view direction equals normal for pre-filtering\n\n				vec3 prefilteredColor = vec3(0.0);\n				float totalWeight = 0.0;\n\n				// For very low roughness, just sample the environment directly\n				if (roughness < 0.001) {\n					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);\n					return;\n				}\n\n				// Tangent space basis for VNDF sampling\n				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);\n				vec3 tangent = normalize(cross(up, N));\n				vec3 bitangent = cross(N, tangent);\n\n				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {\n					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));\n\n					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)\n					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);\n\n					// Transform H back to world space\n					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);\n					vec3 L = normalize(2.0 * dot(V, H) * H - V);\n\n					float NdotL = max(dot(N, L), 0.0);\n\n					if(NdotL > 0.0) {\n						// Sample environment at fixed mip level\n						// VNDF importance sampling handles the distribution filtering\n						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);\n\n						// Weight by NdotL for the split-sum approximation\n						// VNDF PDF naturally accounts for the visible microfacet distribution\n						prefilteredColor += sampleColor * NdotL;\n						totalWeight += NdotL;\n					}\n				}\n\n				if (totalWeight > 0.0) {\n					prefilteredColor = prefilteredColor / totalWeight;\n				}\n\n				gl_FragColor = vec4(prefilteredColor, 1.0);\n			}\n		",
		blending: 0,
		depthTest: !1,
		depthWrite: !1
	});
}
function Ml(e, t, n) {
	let r = new Float32Array(Ad), i = new U(0, 1, 0);
	return new Za({
		name: "SphericalGaussianBlur",
		defines: {
			n: Ad,
			CUBEUV_TEXEL_WIDTH: 1 / t,
			CUBEUV_TEXEL_HEIGHT: 1 / n,
			CUBEUV_MAX_MIP: `${e}.0`
		},
		uniforms: {
			envMap: { value: null },
			samples: { value: 1 },
			weights: { value: r },
			latitudinal: { value: !1 },
			dTheta: { value: 0 },
			mipInt: { value: 0 },
			poleAxis: { value: i }
		},
		vertexShader: Fl(),
		fragmentShader: "\n\n			precision mediump float;\n			precision mediump int;\n\n			varying vec3 vOutputDirection;\n\n			uniform sampler2D envMap;\n			uniform int samples;\n			uniform float weights[ n ];\n			uniform bool latitudinal;\n			uniform float dTheta;\n			uniform float mipInt;\n			uniform vec3 poleAxis;\n\n			#define ENVMAP_TYPE_CUBE_UV\n			#include <cube_uv_reflection_fragment>\n\n			vec3 getSample( float theta, vec3 axis ) {\n\n				float cosTheta = cos( theta );\n				// Rodrigues' axis-angle rotation\n				vec3 sampleDirection = vOutputDirection * cosTheta\n					+ cross( axis, vOutputDirection ) * sin( theta )\n					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );\n\n				return bilinearCubeUV( envMap, sampleDirection, mipInt );\n\n			}\n\n			void main() {\n\n				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );\n\n				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {\n\n					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );\n\n				}\n\n				axis = normalize( axis );\n\n				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );\n				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );\n\n				for ( int i = 1; i < n; i++ ) {\n\n					if ( i >= samples ) {\n\n						break;\n\n					}\n\n					float theta = dTheta * float( i );\n					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );\n					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );\n\n				}\n\n			}\n		",
		blending: 0,
		depthTest: !1,
		depthWrite: !1
	});
}
function Nl() {
	return new Za({
		name: "EquirectangularToCubeUV",
		uniforms: { envMap: { value: null } },
		vertexShader: Fl(),
		fragmentShader: "\n\n			precision mediump float;\n			precision mediump int;\n\n			varying vec3 vOutputDirection;\n\n			uniform sampler2D envMap;\n\n			#include <common>\n\n			void main() {\n\n				vec3 outputDirection = normalize( vOutputDirection );\n				vec2 uv = equirectUv( outputDirection );\n\n				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );\n\n			}\n		",
		blending: 0,
		depthTest: !1,
		depthWrite: !1
	});
}
function Pl() {
	return new Za({
		name: "CubemapToCubeUV",
		uniforms: {
			envMap: { value: null },
			flipEnvMap: { value: -1 }
		},
		vertexShader: Fl(),
		fragmentShader: "\n\n			precision mediump float;\n			precision mediump int;\n\n			uniform float flipEnvMap;\n\n			varying vec3 vOutputDirection;\n\n			uniform samplerCube envMap;\n\n			void main() {\n\n				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );\n\n			}\n		",
		blending: 0,
		depthTest: !1,
		depthWrite: !1
	});
}
function Fl() {
	return "\n\n		precision mediump float;\n		precision mediump int;\n\n		attribute float faceIndex;\n\n		varying vec3 vOutputDirection;\n\n		// RH coordinate system; PMREM face-indexing convention\n		vec3 getDirection( vec2 uv, float face ) {\n\n			uv = 2.0 * uv - 1.0;\n\n			vec3 direction = vec3( uv, 1.0 );\n\n			if ( face == 0.0 ) {\n\n				direction = direction.zyx; // ( 1, v, u ) pos x\n\n			} else if ( face == 1.0 ) {\n\n				direction = direction.xzy;\n				direction.xz *= -1.0; // ( -u, 1, -v ) pos y\n\n			} else if ( face == 2.0 ) {\n\n				direction.x *= -1.0; // ( -u, v, 1 ) pos z\n\n			} else if ( face == 3.0 ) {\n\n				direction = direction.zyx;\n				direction.xz *= -1.0; // ( -1, v, -u ) neg x\n\n			} else if ( face == 4.0 ) {\n\n				direction = direction.xzy;\n				direction.xy *= -1.0; // ( -u, -1, v ) neg y\n\n			} else if ( face == 5.0 ) {\n\n				direction.z *= -1.0; // ( u, v, -1 ) neg z\n\n			}\n\n			return direction;\n\n		}\n\n		void main() {\n\n			vOutputDirection = getDirection( uv, faceIndex );\n			gl_Position = vec4( position, 1.0 );\n\n		}\n	";
}
function Il(e) {
	let t = /* @__PURE__ */ new WeakMap(), n = null;
	function r(r) {
		if (r && r.isTexture) {
			let o = r.mapping, s = o === 303 || o === 304, c = o === 301 || o === 302;
			if (s || c) {
				let o = t.get(r), l = o === void 0 ? 0 : o.texture.pmremVersion;
				if (r.isRenderTargetTexture && r.pmremVersion !== l) return n === null && (n = new zd(e)), o = s ? n.fromEquirectangular(r, o) : n.fromCubemap(r, o), o.texture.pmremVersion = r.pmremVersion, t.set(r, o), o.texture;
				if (o !== void 0) return o.texture;
				{
					let l = r.image;
					return s && l && l.height > 0 || c && l && i(l) ? (n === null && (n = new zd(e)), o = s ? n.fromEquirectangular(r) : n.fromCubemap(r), o.texture.pmremVersion = r.pmremVersion, t.set(r, o), r.addEventListener("dispose", a), o.texture) : null;
				}
			}
		}
		return r;
	}
	function i(e) {
		let t = 0;
		for (let n = 0; n < 6; n++) e[n] !== void 0 && t++;
		return t === 6;
	}
	function a(e) {
		let n = e.target;
		n.removeEventListener("dispose", a);
		let r = t.get(n);
		r !== void 0 && (t.delete(n), r.dispose());
	}
	function o() {
		t = /* @__PURE__ */ new WeakMap(), n !== null && (n.dispose(), n = null);
	}
	return {
		get: r,
		dispose: o
	};
}
function Ll(e) {
	let t = {};
	function n(n) {
		if (t[n] !== void 0) return t[n];
		let r = e.getExtension(n);
		return t[n] = r, r;
	}
	return {
		has: function(e) {
			return n(e) !== null;
		},
		init: function() {
			n("EXT_color_buffer_float"), n("WEBGL_clip_cull_distance"), n("OES_texture_float_linear"), n("EXT_color_buffer_half_float"), n("WEBGL_multisampled_render_to_texture"), n("WEBGL_render_shared_exponent");
		},
		get: function(e) {
			let t = n(e);
			return t === null && ge("WebGLRenderer: " + e + " extension not supported."), t;
		}
	};
}
function Rl(e, t, n, r) {
	let i = {}, a = /* @__PURE__ */ new WeakMap();
	function o(e) {
		let s = e.target;
		s.index !== null && t.remove(s.index);
		for (let e in s.attributes) t.remove(s.attributes[e]);
		s.removeEventListener("dispose", o), delete i[s.id];
		let c = a.get(s);
		c && (t.remove(c), a.delete(s)), r.releaseStatesOfGeometry(s), s.isInstancedBufferGeometry === !0 && delete s._maxInstanceCount, n.memory.geometries--;
	}
	function s(e, t) {
		return i[t.id] === !0 ? t : (t.addEventListener("dispose", o), i[t.id] = !0, n.memory.geometries++, t);
	}
	function c(n) {
		let r = n.attributes;
		for (let n in r) t.update(r[n], e.ARRAY_BUFFER);
	}
	function l(e) {
		let n = [], r = e.index, i = e.attributes.position, o = 0;
		if (r !== null) {
			let e = r.array;
			o = r.version;
			for (let t = 0, r = e.length; t < r; t += 3) {
				let r = e[t + 0], i = e[t + 1], a = e[t + 2];
				n.push(r, i, i, a, a, r);
			}
		} else if (i !== void 0) {
			let e = i.array;
			o = i.version;
			for (let t = 0, r = e.length / 3 - 1; t < r; t += 3) {
				let e = t + 0, r = t + 1, i = t + 2;
				n.push(e, r, r, i, i, e);
			}
		} else return;
		let s = new (fe(n) ? Da : Ea)(n, 1);
		s.version = o;
		let c = a.get(e);
		c && t.remove(c), a.set(e, s);
	}
	function u(e) {
		let t = a.get(e);
		if (t) {
			let n = e.index;
			n !== null && t.version < n.version && l(e);
		} else l(e);
		return a.get(e);
	}
	return {
		get: s,
		update: c,
		getWireframeAttribute: u
	};
}
function zl(e, t, n) {
	let r;
	function i(e) {
		r = e;
	}
	let a, o;
	function s(e) {
		a = e.type, o = e.bytesPerElement;
	}
	function c(t, i) {
		e.drawElements(r, i, a, t * o), n.update(i, r, 1);
	}
	function l(t, i, s) {
		s !== 0 && (e.drawElementsInstanced(r, i, a, t * o, s), n.update(i, r, s));
	}
	function u(e, i, o) {
		if (o === 0) return;
		t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r, i, 0, a, e, 0, o);
		let s = 0;
		for (let e = 0; e < o; e++) s += i[e];
		n.update(s, r, 1);
	}
	function d(e, i, s, c) {
		if (s === 0) return;
		let u = t.get("WEBGL_multi_draw");
		if (u === null) for (let t = 0; t < e.length; t++) l(e[t] / o, i[t], c[t]);
		else {
			u.multiDrawElementsInstancedWEBGL(r, i, 0, a, e, 0, c, 0, s);
			let t = 0;
			for (let e = 0; e < s; e++) t += i[e] * c[e];
			n.update(t, r, 1);
		}
	}
	this.setMode = i, this.setIndex = s, this.render = c, this.renderInstances = l, this.renderMultiDraw = u, this.renderMultiDrawInstances = d;
}
function Bl(e) {
	let t = {
		geometries: 0,
		textures: 0
	}, n = {
		frame: 0,
		calls: 0,
		triangles: 0,
		points: 0,
		lines: 0
	};
	function r(t, r, i) {
		switch (n.calls++, r) {
			case e.TRIANGLES:
				n.triangles += t / 3 * i;
				break;
			case e.LINES:
				n.lines += t / 2 * i;
				break;
			case e.LINE_STRIP:
				n.lines += i * (t - 1);
				break;
			case e.LINE_LOOP:
				n.lines += i * t;
				break;
			case e.POINTS:
				n.points += i * t;
				break;
			default: I("WebGLInfo: Unknown draw mode:", r);
		}
	}
	function i() {
		n.calls = 0, n.triangles = 0, n.points = 0, n.lines = 0;
	}
	return {
		memory: t,
		render: n,
		programs: null,
		autoReset: !0,
		reset: i,
		update: r
	};
}
function Vl(e, t, n) {
	let r = /* @__PURE__ */ new WeakMap(), i = new Zr();
	function a(a, o, s) {
		let c = a.morphTargetInfluences, l = o.morphAttributes.position || o.morphAttributes.normal || o.morphAttributes.color, u = l === void 0 ? 0 : l.length, d = r.get(o);
		if (d === void 0 || d.count !== u) {
			d !== void 0 && d.texture.dispose();
			let e = o.morphAttributes.position !== void 0, n = o.morphAttributes.normal !== void 0, a = o.morphAttributes.color !== void 0, s = o.morphAttributes.position || [], c = o.morphAttributes.normal || [], l = o.morphAttributes.color || [], f = 0;
			e === !0 && (f = 1), n === !0 && (f = 2), a === !0 && (f = 3);
			let p = o.attributes.position.count * f, m = 1;
			p > t.maxTextureSize && (m = Math.ceil(p / t.maxTextureSize), p = t.maxTextureSize);
			let h = new Float32Array(p * m * 4 * u), g = new ei(h, p, m, u);
			g.type = hn, g.needsUpdate = !0;
			let _ = f * 4;
			for (let t = 0; t < u; t++) {
				let r = s[t], o = c[t], u = l[t], d = p * m * 4 * t;
				for (let t = 0; t < r.count; t++) {
					let s = t * _;
					e === !0 && (i.fromBufferAttribute(r, t), h[d + s + 0] = i.x, h[d + s + 1] = i.y, h[d + s + 2] = i.z, h[d + s + 3] = 0), n === !0 && (i.fromBufferAttribute(o, t), h[d + s + 4] = i.x, h[d + s + 5] = i.y, h[d + s + 6] = i.z, h[d + s + 7] = 0), a === !0 && (i.fromBufferAttribute(u, t), h[d + s + 8] = i.x, h[d + s + 9] = i.y, h[d + s + 10] = i.z, h[d + s + 11] = u.itemSize === 4 ? i.w : 1);
				}
			}
			d = {
				count: u,
				texture: g,
				size: new H(p, m)
			}, r.set(o, d);
			function v() {
				g.dispose(), r.delete(o), o.removeEventListener("dispose", v);
			}
			o.addEventListener("dispose", v);
		}
		if (a.isInstancedMesh === !0 && a.morphTexture !== null) s.getUniforms().setValue(e, "morphTexture", a.morphTexture, n);
		else {
			let t = 0;
			for (let e = 0; e < c.length; e++) t += c[e];
			let n = o.morphTargetsRelative ? 1 : 1 - t;
			s.getUniforms().setValue(e, "morphTargetBaseInfluence", n), s.getUniforms().setValue(e, "morphTargetInfluences", c);
		}
		s.getUniforms().setValue(e, "morphTargetsTexture", d.texture, n), s.getUniforms().setValue(e, "morphTargetsTextureSize", d.size);
	}
	return { update: a };
}
function Hl(e, t, n, r) {
	let i = /* @__PURE__ */ new WeakMap();
	function a(a) {
		let o = r.render.frame, c = a.geometry, l = t.get(a, c);
		if (i.get(l) !== o && (t.update(l), i.set(l, o)), a.isInstancedMesh && (a.hasEventListener("dispose", s) === !1 && a.addEventListener("dispose", s), i.get(a) !== o && (n.update(a.instanceMatrix, e.ARRAY_BUFFER), a.instanceColor !== null && n.update(a.instanceColor, e.ARRAY_BUFFER), i.set(a, o))), a.isSkinnedMesh) {
			let e = a.skeleton;
			i.get(e) !== o && (e.update(), i.set(e, o));
		}
		return l;
	}
	function o() {
		i = /* @__PURE__ */ new WeakMap();
	}
	function s(e) {
		let t = e.target;
		t.removeEventListener("dispose", s), n.remove(t.instanceMatrix), t.instanceColor !== null && n.remove(t.instanceColor);
	}
	return {
		update: a,
		dispose: o
	};
}
function Ul(e, t, n) {
	let r = e[0];
	if (r <= 0 || r > 0) return e;
	let i = t * n, a = Gd[i];
	if (a === void 0 && (a = new Float32Array(i), Gd[i] = a), t !== 0) {
		r.toArray(a, 0);
		for (let r = 1, i = 0; r !== t; ++r) i += n, e[r].toArray(a, i);
	}
	return a;
}
function Wl(e, t) {
	if (e.length !== t.length) return !1;
	for (let n = 0, r = e.length; n < r; n++) if (e[n] !== t[n]) return !1;
	return !0;
}
function Gl(e, t) {
	for (let n = 0, r = t.length; n < r; n++) e[n] = t[n];
}
function Kl(e, t) {
	let n = Kd[t];
	n === void 0 && (n = new Int32Array(t), Kd[t] = n);
	for (let r = 0; r !== t; ++r) n[r] = e.allocateTextureUnit();
	return n;
}
function ql(e, t) {
	let n = this.cache;
	n[0] !== t && (e.uniform1f(this.addr, t), n[0] = t);
}
function Jl(e, t) {
	let n = this.cache;
	if (t.x !== void 0) (n[0] !== t.x || n[1] !== t.y) && (e.uniform2f(this.addr, t.x, t.y), n[0] = t.x, n[1] = t.y);
	else {
		if (Wl(n, t)) return;
		e.uniform2fv(this.addr, t), Gl(n, t);
	}
}
function Yl(e, t) {
	let n = this.cache;
	if (t.x !== void 0) (n[0] !== t.x || n[1] !== t.y || n[2] !== t.z) && (e.uniform3f(this.addr, t.x, t.y, t.z), n[0] = t.x, n[1] = t.y, n[2] = t.z);
	else if (t.r !== void 0) (n[0] !== t.r || n[1] !== t.g || n[2] !== t.b) && (e.uniform3f(this.addr, t.r, t.g, t.b), n[0] = t.r, n[1] = t.g, n[2] = t.b);
	else {
		if (Wl(n, t)) return;
		e.uniform3fv(this.addr, t), Gl(n, t);
	}
}
function Xl(e, t) {
	let n = this.cache;
	if (t.x !== void 0) (n[0] !== t.x || n[1] !== t.y || n[2] !== t.z || n[3] !== t.w) && (e.uniform4f(this.addr, t.x, t.y, t.z, t.w), n[0] = t.x, n[1] = t.y, n[2] = t.z, n[3] = t.w);
	else {
		if (Wl(n, t)) return;
		e.uniform4fv(this.addr, t), Gl(n, t);
	}
}
function Zl(e, t) {
	let n = this.cache, r = t.elements;
	if (r === void 0) {
		if (Wl(n, t)) return;
		e.uniformMatrix2fv(this.addr, !1, t), Gl(n, t);
	} else {
		if (Wl(n, r)) return;
		Yd.set(r), e.uniformMatrix2fv(this.addr, !1, Yd), Gl(n, r);
	}
}
function Ql(e, t) {
	let n = this.cache, r = t.elements;
	if (r === void 0) {
		if (Wl(n, t)) return;
		e.uniformMatrix3fv(this.addr, !1, t), Gl(n, t);
	} else {
		if (Wl(n, r)) return;
		Jd.set(r), e.uniformMatrix3fv(this.addr, !1, Jd), Gl(n, r);
	}
}
function $l(e, t) {
	let n = this.cache, r = t.elements;
	if (r === void 0) {
		if (Wl(n, t)) return;
		e.uniformMatrix4fv(this.addr, !1, t), Gl(n, t);
	} else {
		if (Wl(n, r)) return;
		qd.set(r), e.uniformMatrix4fv(this.addr, !1, qd), Gl(n, r);
	}
}
function eu(e, t) {
	let n = this.cache;
	n[0] !== t && (e.uniform1i(this.addr, t), n[0] = t);
}
function tu(e, t) {
	let n = this.cache;
	if (t.x !== void 0) (n[0] !== t.x || n[1] !== t.y) && (e.uniform2i(this.addr, t.x, t.y), n[0] = t.x, n[1] = t.y);
	else {
		if (Wl(n, t)) return;
		e.uniform2iv(this.addr, t), Gl(n, t);
	}
}
function nu(e, t) {
	let n = this.cache;
	if (t.x !== void 0) (n[0] !== t.x || n[1] !== t.y || n[2] !== t.z) && (e.uniform3i(this.addr, t.x, t.y, t.z), n[0] = t.x, n[1] = t.y, n[2] = t.z);
	else {
		if (Wl(n, t)) return;
		e.uniform3iv(this.addr, t), Gl(n, t);
	}
}
function ru(e, t) {
	let n = this.cache;
	if (t.x !== void 0) (n[0] !== t.x || n[1] !== t.y || n[2] !== t.z || n[3] !== t.w) && (e.uniform4i(this.addr, t.x, t.y, t.z, t.w), n[0] = t.x, n[1] = t.y, n[2] = t.z, n[3] = t.w);
	else {
		if (Wl(n, t)) return;
		e.uniform4iv(this.addr, t), Gl(n, t);
	}
}
function iu(e, t) {
	let n = this.cache;
	n[0] !== t && (e.uniform1ui(this.addr, t), n[0] = t);
}
function au(e, t) {
	let n = this.cache;
	if (t.x !== void 0) (n[0] !== t.x || n[1] !== t.y) && (e.uniform2ui(this.addr, t.x, t.y), n[0] = t.x, n[1] = t.y);
	else {
		if (Wl(n, t)) return;
		e.uniform2uiv(this.addr, t), Gl(n, t);
	}
}
function ou(e, t) {
	let n = this.cache;
	if (t.x !== void 0) (n[0] !== t.x || n[1] !== t.y || n[2] !== t.z) && (e.uniform3ui(this.addr, t.x, t.y, t.z), n[0] = t.x, n[1] = t.y, n[2] = t.z);
	else {
		if (Wl(n, t)) return;
		e.uniform3uiv(this.addr, t), Gl(n, t);
	}
}
function su(e, t) {
	let n = this.cache;
	if (t.x !== void 0) (n[0] !== t.x || n[1] !== t.y || n[2] !== t.z || n[3] !== t.w) && (e.uniform4ui(this.addr, t.x, t.y, t.z, t.w), n[0] = t.x, n[1] = t.y, n[2] = t.z, n[3] = t.w);
	else {
		if (Wl(n, t)) return;
		e.uniform4uiv(this.addr, t), Gl(n, t);
	}
}
function cu(e, t, n) {
	let r = this.cache, i = n.allocateTextureUnit();
	r[0] !== i && (e.uniform1i(this.addr, i), r[0] = i);
	let a;
	this.type === e.SAMPLER_2D_SHADOW ? (Vd.compareFunction = 515, a = Vd) : a = Bd, n.setTexture2D(t || a, i);
}
function lu(e, t, n) {
	let r = this.cache, i = n.allocateTextureUnit();
	r[0] !== i && (e.uniform1i(this.addr, i), r[0] = i), n.setTexture3D(t || Ud, i);
}
function uu(e, t, n) {
	let r = this.cache, i = n.allocateTextureUnit();
	r[0] !== i && (e.uniform1i(this.addr, i), r[0] = i), n.setTextureCube(t || Wd, i);
}
function du(e, t, n) {
	let r = this.cache, i = n.allocateTextureUnit();
	r[0] !== i && (e.uniform1i(this.addr, i), r[0] = i), n.setTexture2DArray(t || Hd, i);
}
function fu(e) {
	switch (e) {
		case 5126: return ql;
		case 35664: return Jl;
		case 35665: return Yl;
		case 35666: return Xl;
		case 35674: return Zl;
		case 35675: return Ql;
		case 35676: return $l;
		case 5124:
		case 35670: return eu;
		case 35667:
		case 35671: return tu;
		case 35668:
		case 35672: return nu;
		case 35669:
		case 35673: return ru;
		case 5125: return iu;
		case 36294: return au;
		case 36295: return ou;
		case 36296: return su;
		case 35678:
		case 36198:
		case 36298:
		case 36306:
		case 35682: return cu;
		case 35679:
		case 36299:
		case 36307: return lu;
		case 35680:
		case 36300:
		case 36308:
		case 36293: return uu;
		case 36289:
		case 36303:
		case 36311:
		case 36292: return du;
	}
}
function pu(e, t) {
	e.uniform1fv(this.addr, t);
}
function mu(e, t) {
	let n = Ul(t, this.size, 2);
	e.uniform2fv(this.addr, n);
}
function hu(e, t) {
	let n = Ul(t, this.size, 3);
	e.uniform3fv(this.addr, n);
}
function gu(e, t) {
	let n = Ul(t, this.size, 4);
	e.uniform4fv(this.addr, n);
}
function _u(e, t) {
	let n = Ul(t, this.size, 4);
	e.uniformMatrix2fv(this.addr, !1, n);
}
function vu(e, t) {
	let n = Ul(t, this.size, 9);
	e.uniformMatrix3fv(this.addr, !1, n);
}
function yu(e, t) {
	let n = Ul(t, this.size, 16);
	e.uniformMatrix4fv(this.addr, !1, n);
}
function bu(e, t) {
	e.uniform1iv(this.addr, t);
}
function xu(e, t) {
	e.uniform2iv(this.addr, t);
}
function Su(e, t) {
	e.uniform3iv(this.addr, t);
}
function Cu(e, t) {
	e.uniform4iv(this.addr, t);
}
function wu(e, t) {
	e.uniform1uiv(this.addr, t);
}
function Tu(e, t) {
	e.uniform2uiv(this.addr, t);
}
function Eu(e, t) {
	e.uniform3uiv(this.addr, t);
}
function Du(e, t) {
	e.uniform4uiv(this.addr, t);
}
function Ou(e, t, n) {
	let r = this.cache, i = t.length, a = Kl(n, i);
	Wl(r, a) || (e.uniform1iv(this.addr, a), Gl(r, a));
	for (let e = 0; e !== i; ++e) n.setTexture2D(t[e] || Bd, a[e]);
}
function ku(e, t, n) {
	let r = this.cache, i = t.length, a = Kl(n, i);
	Wl(r, a) || (e.uniform1iv(this.addr, a), Gl(r, a));
	for (let e = 0; e !== i; ++e) n.setTexture3D(t[e] || Ud, a[e]);
}
function Au(e, t, n) {
	let r = this.cache, i = t.length, a = Kl(n, i);
	Wl(r, a) || (e.uniform1iv(this.addr, a), Gl(r, a));
	for (let e = 0; e !== i; ++e) n.setTextureCube(t[e] || Wd, a[e]);
}
function ju(e, t, n) {
	let r = this.cache, i = t.length, a = Kl(n, i);
	Wl(r, a) || (e.uniform1iv(this.addr, a), Gl(r, a));
	for (let e = 0; e !== i; ++e) n.setTexture2DArray(t[e] || Hd, a[e]);
}
function Mu(e) {
	switch (e) {
		case 5126: return pu;
		case 35664: return mu;
		case 35665: return hu;
		case 35666: return gu;
		case 35674: return _u;
		case 35675: return vu;
		case 35676: return yu;
		case 5124:
		case 35670: return bu;
		case 35667:
		case 35671: return xu;
		case 35668:
		case 35672: return Su;
		case 35669:
		case 35673: return Cu;
		case 5125: return wu;
		case 36294: return Tu;
		case 36295: return Eu;
		case 36296: return Du;
		case 35678:
		case 36198:
		case 36298:
		case 36306:
		case 35682: return Ou;
		case 35679:
		case 36299:
		case 36307: return ku;
		case 35680:
		case 36300:
		case 36308:
		case 36293: return Au;
		case 36289:
		case 36303:
		case 36311:
		case 36292: return ju;
	}
}
function Nu(e, t) {
	e.seq.push(t), e.map[t.id] = t;
}
function Pu(e, t, n) {
	let r = e.name, i = r.length;
	for ($d.lastIndex = 0;;) {
		let a = $d.exec(r), o = $d.lastIndex, s = a[1], c = a[2] === "]", l = a[3];
		if (c && (s |= 0), l === void 0 || l === "[" && o + 2 === i) {
			Nu(n, l === void 0 ? new Xd(s, e, t) : new Zd(s, e, t));
			break;
		}
		{
			let e = n.map[s];
			e === void 0 && (e = new Qd(s), Nu(n, e)), n = e;
		}
	}
}
function Fu(e, t, n) {
	let r = e.createShader(t);
	return e.shaderSource(r, n), e.compileShader(r), r;
}
function Iu(e, t) {
	let n = e.split("\n"), r = [], i = Math.max(t - 6, 0), a = Math.min(t + 6, n.length);
	for (let e = i; e < a; e++) {
		let i = e + 1;
		r.push(`${i === t ? ">" : " "} ${i}: ${n[e]}`);
	}
	return r.join("\n");
}
function Lu(e) {
	G._getMatrix(rf, G.workingColorSpace, e);
	let t = `mat3( ${rf.elements.map((e) => e.toFixed(4))} )`;
	switch (G.getTransfer(e)) {
		case Tr: return [t, "LinearTransferOETF"];
		case Er: return [t, "sRGBTransferOETF"];
		default: return F("WebGLProgram: Unsupported color space: ", e), [t, "LinearTransferOETF"];
	}
}
function Ru(e, t, n) {
	let r = e.getShaderParameter(t, e.COMPILE_STATUS), i = (e.getShaderInfoLog(t) || "").trim();
	if (r && i === "") return "";
	let a = /ERROR: 0:(\d+)/.exec(i);
	if (a) {
		let r = parseInt(a[1]);
		return n.toUpperCase() + "\n\n" + i + "\n\n" + Iu(e.getShaderSource(t), r);
	}
	return i;
}
function zu(e, t) {
	let n = Lu(t);
	return [
		`vec4 ${e}( vec4 value ) {`,
		`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,
		"}"
	].join("\n");
}
function Bu(e, t) {
	let n;
	switch (t) {
		case 1:
			n = "Linear";
			break;
		case 2:
			n = "Reinhard";
			break;
		case 3:
			n = "Cineon";
			break;
		case 4:
			n = "ACESFilmic";
			break;
		case 6:
			n = "AgX";
			break;
		case 7:
			n = "Neutral";
			break;
		case 5:
			n = "Custom";
			break;
		default: F("WebGLProgram: Unsupported toneMapping:", t), n = "Linear";
	}
	return "vec3 " + e + "( vec3 color ) { return " + n + "ToneMapping( color ); }";
}
function Vu() {
	return G.getLuminanceCoefficients(af), [
		"float luminance( const in vec3 rgb ) {",
		`	const vec3 weights = vec3( ${af.x.toFixed(4)}, ${af.y.toFixed(4)}, ${af.z.toFixed(4)} );`,
		"	return dot( weights, rgb );",
		"}"
	].join("\n");
}
function Hu(e) {
	return [e.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "", e.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""].filter(Gu).join("\n");
}
function Uu(e) {
	let t = [];
	for (let n in e) {
		let r = e[n];
		r !== !1 && t.push("#define " + n + " " + r);
	}
	return t.join("\n");
}
function Wu(e, t) {
	let n = {}, r = e.getProgramParameter(t, e.ACTIVE_ATTRIBUTES);
	for (let i = 0; i < r; i++) {
		let r = e.getActiveAttrib(t, i), a = r.name, o = 1;
		r.type === e.FLOAT_MAT2 && (o = 2), r.type === e.FLOAT_MAT3 && (o = 3), r.type === e.FLOAT_MAT4 && (o = 4), n[a] = {
			type: r.type,
			location: e.getAttribLocation(t, a),
			locationSize: o
		};
	}
	return n;
}
function Gu(e) {
	return e !== "";
}
function Ku(e, t) {
	let n = t.numSpotLightShadows + t.numSpotLightMaps - t.numSpotLightShadowsWithMaps;
	return e.replace(/NUM_DIR_LIGHTS/g, t.numDirLights).replace(/NUM_SPOT_LIGHTS/g, t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, n).replace(/NUM_RECT_AREA_LIGHTS/g, t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, t.numPointLights).replace(/NUM_HEMI_LIGHTS/g, t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g, t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, t.numPointLightShadows);
}
function qu(e, t) {
	return e.replace(/NUM_CLIPPING_PLANES/g, t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, t.numClippingPlanes - t.numClipIntersection);
}
function Ju(e) {
	return e.replace(of, Yu);
}
function Yu(e, t) {
	let n = X[t];
	if (n === void 0) {
		let e = sf.get(t);
		if (e !== void 0) n = X[e], F("WebGLRenderer: Shader chunk \"%s\" has been deprecated. Use \"%s\" instead.", t, e);
		else throw Error("Can not resolve #include <" + t + ">");
	}
	return Ju(n);
}
function Xu(e) {
	return e.replace(cf, Zu);
}
function Zu(e, t, n, r) {
	let i = "";
	for (let e = parseInt(t); e < parseInt(n); e++) i += r.replace(/\[\s*i\s*\]/g, "[ " + e + " ]").replace(/UNROLLED_LOOP_INDEX/g, e);
	return i;
}
function Qu(e) {
	let t = `precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;
	return e.precision === "highp" ? t += "\n#define HIGH_PRECISION" : e.precision === "mediump" ? t += "\n#define MEDIUM_PRECISION" : e.precision === "lowp" && (t += "\n#define LOW_PRECISION"), t;
}
function $u(e) {
	let t = "SHADOWMAP_TYPE_BASIC";
	return e.shadowMapType === 1 ? t = "SHADOWMAP_TYPE_PCF" : e.shadowMapType === 2 ? t = "SHADOWMAP_TYPE_PCF_SOFT" : e.shadowMapType === 3 && (t = "SHADOWMAP_TYPE_VSM"), t;
}
function ed(e) {
	let t = "ENVMAP_TYPE_CUBE";
	if (e.envMap) switch (e.envMapMode) {
		case 301:
		case 302:
			t = "ENVMAP_TYPE_CUBE";
			break;
		case 306: t = "ENVMAP_TYPE_CUBE_UV";
	}
	return t;
}
function td(e) {
	let t = "ENVMAP_MODE_REFLECTION";
	if (e.envMap) switch (e.envMapMode) {
		case 302: t = "ENVMAP_MODE_REFRACTION";
	}
	return t;
}
function nd(e) {
	let t = "ENVMAP_BLENDING_NONE";
	if (e.envMap) switch (e.combine) {
		case 0:
			t = "ENVMAP_BLENDING_MULTIPLY";
			break;
		case 1:
			t = "ENVMAP_BLENDING_MIX";
			break;
		case 2: t = "ENVMAP_BLENDING_ADD";
	}
	return t;
}
function rd(e) {
	let t = e.envMapCubeUVHeight;
	if (t === null) return null;
	let n = Math.log2(t) - 2, r = 1 / t;
	return {
		texelWidth: 1 / (3 * Math.max(2 ** n, 112)),
		texelHeight: r,
		maxMip: n
	};
}
function id(e, t, n, r) {
	let i = e.getContext(), a = n.defines, o = n.vertexShader, s = n.fragmentShader, c = $u(n), l = ed(n), u = td(n), d = nd(n), f = rd(n), p = Hu(n), m = Uu(a), h = i.createProgram(), g, _, v = n.glslVersion ? "#version " + n.glslVersion + "\n" : "";
	n.isRawShaderMaterial ? (g = [
		"#define SHADER_TYPE " + n.shaderType,
		"#define SHADER_NAME " + n.shaderName,
		m
	].filter(Gu).join("\n"), g.length > 0 && (g += "\n"), _ = [
		"#define SHADER_TYPE " + n.shaderType,
		"#define SHADER_NAME " + n.shaderName,
		m
	].filter(Gu).join("\n"), _.length > 0 && (_ += "\n")) : (g = [
		Qu(n),
		"#define SHADER_TYPE " + n.shaderType,
		"#define SHADER_NAME " + n.shaderName,
		m,
		n.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "",
		n.batching ? "#define USE_BATCHING" : "",
		n.batchingColor ? "#define USE_BATCHING_COLOR" : "",
		n.instancing ? "#define USE_INSTANCING" : "",
		n.instancingColor ? "#define USE_INSTANCING_COLOR" : "",
		n.instancingMorph ? "#define USE_INSTANCING_MORPH" : "",
		n.useFog && n.fog ? "#define USE_FOG" : "",
		n.useFog && n.fogExp2 ? "#define FOG_EXP2" : "",
		n.map ? "#define USE_MAP" : "",
		n.envMap ? "#define USE_ENVMAP" : "",
		n.envMap ? "#define " + u : "",
		n.lightMap ? "#define USE_LIGHTMAP" : "",
		n.aoMap ? "#define USE_AOMAP" : "",
		n.bumpMap ? "#define USE_BUMPMAP" : "",
		n.normalMap ? "#define USE_NORMALMAP" : "",
		n.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
		n.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
		n.displacementMap ? "#define USE_DISPLACEMENTMAP" : "",
		n.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
		n.anisotropy ? "#define USE_ANISOTROPY" : "",
		n.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
		n.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
		n.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
		n.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
		n.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
		n.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
		n.specularMap ? "#define USE_SPECULARMAP" : "",
		n.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
		n.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
		n.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
		n.metalnessMap ? "#define USE_METALNESSMAP" : "",
		n.alphaMap ? "#define USE_ALPHAMAP" : "",
		n.alphaHash ? "#define USE_ALPHAHASH" : "",
		n.transmission ? "#define USE_TRANSMISSION" : "",
		n.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
		n.thicknessMap ? "#define USE_THICKNESSMAP" : "",
		n.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
		n.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
		n.mapUv ? "#define MAP_UV " + n.mapUv : "",
		n.alphaMapUv ? "#define ALPHAMAP_UV " + n.alphaMapUv : "",
		n.lightMapUv ? "#define LIGHTMAP_UV " + n.lightMapUv : "",
		n.aoMapUv ? "#define AOMAP_UV " + n.aoMapUv : "",
		n.emissiveMapUv ? "#define EMISSIVEMAP_UV " + n.emissiveMapUv : "",
		n.bumpMapUv ? "#define BUMPMAP_UV " + n.bumpMapUv : "",
		n.normalMapUv ? "#define NORMALMAP_UV " + n.normalMapUv : "",
		n.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + n.displacementMapUv : "",
		n.metalnessMapUv ? "#define METALNESSMAP_UV " + n.metalnessMapUv : "",
		n.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + n.roughnessMapUv : "",
		n.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + n.anisotropyMapUv : "",
		n.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + n.clearcoatMapUv : "",
		n.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + n.clearcoatNormalMapUv : "",
		n.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + n.clearcoatRoughnessMapUv : "",
		n.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + n.iridescenceMapUv : "",
		n.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + n.iridescenceThicknessMapUv : "",
		n.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + n.sheenColorMapUv : "",
		n.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + n.sheenRoughnessMapUv : "",
		n.specularMapUv ? "#define SPECULARMAP_UV " + n.specularMapUv : "",
		n.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + n.specularColorMapUv : "",
		n.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + n.specularIntensityMapUv : "",
		n.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + n.transmissionMapUv : "",
		n.thicknessMapUv ? "#define THICKNESSMAP_UV " + n.thicknessMapUv : "",
		n.vertexTangents && n.flatShading === !1 ? "#define USE_TANGENT" : "",
		n.vertexColors ? "#define USE_COLOR" : "",
		n.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
		n.vertexUv1s ? "#define USE_UV1" : "",
		n.vertexUv2s ? "#define USE_UV2" : "",
		n.vertexUv3s ? "#define USE_UV3" : "",
		n.pointsUvs ? "#define USE_POINTS_UV" : "",
		n.flatShading ? "#define FLAT_SHADED" : "",
		n.skinning ? "#define USE_SKINNING" : "",
		n.morphTargets ? "#define USE_MORPHTARGETS" : "",
		n.morphNormals && n.flatShading === !1 ? "#define USE_MORPHNORMALS" : "",
		n.morphColors ? "#define USE_MORPHCOLORS" : "",
		n.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + n.morphTextureStride : "",
		n.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + n.morphTargetsCount : "",
		n.doubleSided ? "#define DOUBLE_SIDED" : "",
		n.flipSided ? "#define FLIP_SIDED" : "",
		n.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
		n.shadowMapEnabled ? "#define " + c : "",
		n.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "",
		n.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
		n.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "",
		n.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "",
		"uniform mat4 modelMatrix;",
		"uniform mat4 modelViewMatrix;",
		"uniform mat4 projectionMatrix;",
		"uniform mat4 viewMatrix;",
		"uniform mat3 normalMatrix;",
		"uniform vec3 cameraPosition;",
		"uniform bool isOrthographic;",
		"#ifdef USE_INSTANCING",
		"	attribute mat4 instanceMatrix;",
		"#endif",
		"#ifdef USE_INSTANCING_COLOR",
		"	attribute vec3 instanceColor;",
		"#endif",
		"#ifdef USE_INSTANCING_MORPH",
		"	uniform sampler2D morphTexture;",
		"#endif",
		"attribute vec3 position;",
		"attribute vec3 normal;",
		"attribute vec2 uv;",
		"#ifdef USE_UV1",
		"	attribute vec2 uv1;",
		"#endif",
		"#ifdef USE_UV2",
		"	attribute vec2 uv2;",
		"#endif",
		"#ifdef USE_UV3",
		"	attribute vec2 uv3;",
		"#endif",
		"#ifdef USE_TANGENT",
		"	attribute vec4 tangent;",
		"#endif",
		"#if defined( USE_COLOR_ALPHA )",
		"	attribute vec4 color;",
		"#elif defined( USE_COLOR )",
		"	attribute vec3 color;",
		"#endif",
		"#ifdef USE_SKINNING",
		"	attribute vec4 skinIndex;",
		"	attribute vec4 skinWeight;",
		"#endif",
		"\n"
	].filter(Gu).join("\n"), _ = [
		Qu(n),
		"#define SHADER_TYPE " + n.shaderType,
		"#define SHADER_NAME " + n.shaderName,
		m,
		n.useFog && n.fog ? "#define USE_FOG" : "",
		n.useFog && n.fogExp2 ? "#define FOG_EXP2" : "",
		n.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "",
		n.map ? "#define USE_MAP" : "",
		n.matcap ? "#define USE_MATCAP" : "",
		n.envMap ? "#define USE_ENVMAP" : "",
		n.envMap ? "#define " + l : "",
		n.envMap ? "#define " + u : "",
		n.envMap ? "#define " + d : "",
		f ? "#define CUBEUV_TEXEL_WIDTH " + f.texelWidth : "",
		f ? "#define CUBEUV_TEXEL_HEIGHT " + f.texelHeight : "",
		f ? "#define CUBEUV_MAX_MIP " + f.maxMip + ".0" : "",
		n.lightMap ? "#define USE_LIGHTMAP" : "",
		n.aoMap ? "#define USE_AOMAP" : "",
		n.bumpMap ? "#define USE_BUMPMAP" : "",
		n.normalMap ? "#define USE_NORMALMAP" : "",
		n.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
		n.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
		n.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
		n.anisotropy ? "#define USE_ANISOTROPY" : "",
		n.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
		n.clearcoat ? "#define USE_CLEARCOAT" : "",
		n.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
		n.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
		n.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
		n.dispersion ? "#define USE_DISPERSION" : "",
		n.iridescence ? "#define USE_IRIDESCENCE" : "",
		n.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
		n.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
		n.specularMap ? "#define USE_SPECULARMAP" : "",
		n.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
		n.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
		n.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
		n.metalnessMap ? "#define USE_METALNESSMAP" : "",
		n.alphaMap ? "#define USE_ALPHAMAP" : "",
		n.alphaTest ? "#define USE_ALPHATEST" : "",
		n.alphaHash ? "#define USE_ALPHAHASH" : "",
		n.sheen ? "#define USE_SHEEN" : "",
		n.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
		n.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
		n.transmission ? "#define USE_TRANSMISSION" : "",
		n.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
		n.thicknessMap ? "#define USE_THICKNESSMAP" : "",
		n.vertexTangents && n.flatShading === !1 ? "#define USE_TANGENT" : "",
		n.vertexColors || n.instancingColor || n.batchingColor ? "#define USE_COLOR" : "",
		n.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
		n.vertexUv1s ? "#define USE_UV1" : "",
		n.vertexUv2s ? "#define USE_UV2" : "",
		n.vertexUv3s ? "#define USE_UV3" : "",
		n.pointsUvs ? "#define USE_POINTS_UV" : "",
		n.gradientMap ? "#define USE_GRADIENTMAP" : "",
		n.flatShading ? "#define FLAT_SHADED" : "",
		n.doubleSided ? "#define DOUBLE_SIDED" : "",
		n.flipSided ? "#define FLIP_SIDED" : "",
		n.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
		n.shadowMapEnabled ? "#define " + c : "",
		n.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "",
		n.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
		n.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "",
		n.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "",
		n.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "",
		n.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "",
		"uniform mat4 viewMatrix;",
		"uniform vec3 cameraPosition;",
		"uniform bool isOrthographic;",
		n.toneMapping === 0 ? "" : "#define TONE_MAPPING",
		n.toneMapping === 0 ? "" : X.tonemapping_pars_fragment,
		n.toneMapping === 0 ? "" : Bu("toneMapping", n.toneMapping),
		n.dithering ? "#define DITHERING" : "",
		n.opaque ? "#define OPAQUE" : "",
		X.colorspace_pars_fragment,
		zu("linearToOutputTexel", n.outputColorSpace),
		Vu(),
		n.useDepthPacking ? "#define DEPTH_PACKING " + n.depthPacking : "",
		"\n"
	].filter(Gu).join("\n")), o = Ju(o), o = Ku(o, n), o = qu(o, n), s = Ju(s), s = Ku(s, n), s = qu(s, n), o = Xu(o), s = Xu(s), n.isRawShaderMaterial !== !0 && (v = "#version 300 es\n", g = [
		p,
		"#define attribute in",
		"#define varying out",
		"#define texture2D texture"
	].join("\n") + "\n" + g, _ = [
		"#define varying in",
		n.glslVersion === "300 es" ? "" : "layout(location = 0) out highp vec4 pc_fragColor;",
		n.glslVersion === "300 es" ? "" : "#define gl_FragColor pc_fragColor",
		"#define gl_FragDepthEXT gl_FragDepth",
		"#define texture2D texture",
		"#define textureCube texture",
		"#define texture2DProj textureProj",
		"#define texture2DLodEXT textureLod",
		"#define texture2DProjLodEXT textureProjLod",
		"#define textureCubeLodEXT textureLod",
		"#define texture2DGradEXT textureGrad",
		"#define texture2DProjGradEXT textureProjGrad",
		"#define textureCubeGradEXT textureGrad"
	].join("\n") + "\n" + _);
	let y = v + g + o, b = v + _ + s, x = Fu(i, i.VERTEX_SHADER, y), S = Fu(i, i.FRAGMENT_SHADER, b);
	i.attachShader(h, x), i.attachShader(h, S), n.index0AttributeName === void 0 ? n.morphTargets === !0 && i.bindAttribLocation(h, 0, "position") : i.bindAttribLocation(h, 0, n.index0AttributeName), i.linkProgram(h);
	function C(t) {
		if (e.debug.checkShaderErrors) {
			let n = i.getProgramInfoLog(h) || "", r = i.getShaderInfoLog(x) || "", a = i.getShaderInfoLog(S) || "", o = n.trim(), s = r.trim(), c = a.trim(), l = !0, u = !0;
			if (i.getProgramParameter(h, i.LINK_STATUS) === !1) if (l = !1, typeof e.debug.onShaderError == "function") e.debug.onShaderError(i, h, x, S);
			else {
				let e = Ru(i, x, "vertex"), n = Ru(i, S, "fragment");
				I("THREE.WebGLProgram: Shader Error " + i.getError() + " - VALIDATE_STATUS " + i.getProgramParameter(h, i.VALIDATE_STATUS) + "\n\nMaterial Name: " + t.name + "\nMaterial Type: " + t.type + "\n\nProgram Info Log: " + o + "\n" + e + "\n" + n);
			}
			else o === "" ? (s === "" || c === "") && (u = !1) : F("WebGLProgram: Program Info Log:", o);
			u && (t.diagnostics = {
				runnable: l,
				programLog: o,
				vertexShader: {
					log: s,
					prefix: g
				},
				fragmentShader: {
					log: c,
					prefix: _
				}
			});
		}
		i.deleteShader(x), i.deleteShader(S), w = new ef(i, h), T = Wu(i, h);
	}
	let w;
	this.getUniforms = function() {
		return w === void 0 && C(this), w;
	};
	let T;
	this.getAttributes = function() {
		return T === void 0 && C(this), T;
	};
	let E = n.rendererExtensionParallelShaderCompile === !1;
	return this.isReady = function() {
		return E === !1 && (E = i.getProgramParameter(h, tf)), E;
	}, this.destroy = function() {
		r.releaseStatesOfProgram(this), i.deleteProgram(h), this.program = void 0;
	}, this.type = n.shaderType, this.name = n.shaderName, this.id = nf++, this.cacheKey = t, this.usedTimes = 1, this.program = h, this.vertexShader = x, this.fragmentShader = S, this;
}
function ad(e, t, n, r, i, a, o) {
	let s = new Ri(), c = new uf(), l = /* @__PURE__ */ new Set(), u = [], d = i.logarithmicDepthBuffer, f = i.vertexTextures, p = i.precision, m = {
		MeshDepthMaterial: "depth",
		MeshDistanceMaterial: "distanceRGBA",
		MeshNormalMaterial: "normal",
		MeshBasicMaterial: "basic",
		MeshLambertMaterial: "lambert",
		MeshPhongMaterial: "phong",
		MeshToonMaterial: "toon",
		MeshStandardMaterial: "physical",
		MeshPhysicalMaterial: "physical",
		MeshMatcapMaterial: "matcap",
		LineBasicMaterial: "basic",
		LineDashedMaterial: "dashed",
		PointsMaterial: "points",
		ShadowMaterial: "shadow",
		SpriteMaterial: "sprite"
	};
	function h(e) {
		return l.add(e), e === 0 ? "uv" : `uv${e}`;
	}
	function g(a, s, u, g, _) {
		let v = g.fog, y = _.geometry, b = a.isMeshStandardMaterial ? g.environment : null, x = (a.isMeshStandardMaterial ? n : t).get(a.envMap || b), S = x && x.mapping === 306 ? x.image.height : null, C = m[a.type];
		a.precision !== null && (p = i.getMaxPrecision(a.precision), p !== a.precision && F("WebGLProgram.getParameters:", a.precision, "not supported, using", p, "instead."));
		let w = y.morphAttributes.position || y.morphAttributes.normal || y.morphAttributes.color, T = w === void 0 ? 0 : w.length, E = 0;
		y.morphAttributes.position !== void 0 && (E = 1), y.morphAttributes.normal !== void 0 && (E = 2), y.morphAttributes.color !== void 0 && (E = 3);
		let D, O, k, A;
		if (C) {
			let e = wd[C];
			D = e.vertexShader, O = e.fragmentShader;
		} else D = a.vertexShader, O = a.fragmentShader, c.update(a), k = c.getVertexShaderID(a), A = c.getFragmentShaderID(a);
		let ee = e.getRenderTarget(), te = e.state.buffers.depth.getReversed(), j = _.isInstancedMesh === !0, M = _.isBatchedMesh === !0, N = !!a.map, ne = !!a.matcap, re = !!x, ie = !!a.aoMap, ae = !!a.lightMap, oe = !!a.bumpMap, se = !!a.normalMap, ce = !!a.displacementMap, le = !!a.emissiveMap, P = !!a.metalnessMap, ue = !!a.roughnessMap, de = a.anisotropy > 0, fe = a.clearcoat > 0, pe = a.dispersion > 0, me = a.iridescence > 0, he = a.sheen > 0, I = a.transmission > 0, ge = de && !!a.anisotropyMap, _e = fe && !!a.clearcoatMap, ve = fe && !!a.clearcoatNormalMap, L = fe && !!a.clearcoatRoughnessMap, ye = me && !!a.iridescenceMap, be = me && !!a.iridescenceThicknessMap, xe = he && !!a.sheenColorMap, R = he && !!a.sheenRoughnessMap, Se = !!a.specularMap, z = !!a.specularColorMap, B = !!a.specularIntensityMap, Ce = I && !!a.transmissionMap, we = I && !!a.thicknessMap, Te = !!a.gradientMap, Ee = !!a.alphaMap, De = a.alphaTest > 0, Oe = !!a.alphaHash, ke = !!a.extensions, Ae = 0;
		a.toneMapped && (ee === null || ee.isXRRenderTarget === !0) && (Ae = e.toneMapping);
		let je = {
			shaderID: C,
			shaderType: a.type,
			shaderName: a.name,
			vertexShader: D,
			fragmentShader: O,
			defines: a.defines,
			customVertexShaderID: k,
			customFragmentShaderID: A,
			isRawShaderMaterial: a.isRawShaderMaterial === !0,
			glslVersion: a.glslVersion,
			precision: p,
			batching: M,
			batchingColor: M && _._colorsTexture !== null,
			instancing: j,
			instancingColor: j && _.instanceColor !== null,
			instancingMorph: j && _.morphTexture !== null,
			supportsVertexTextures: f,
			outputColorSpace: ee === null ? e.outputColorSpace : ee.isXRRenderTarget === !0 ? ee.texture.colorSpace : wr,
			alphaToCoverage: !!a.alphaToCoverage,
			map: N,
			matcap: ne,
			envMap: re,
			envMapMode: re && x.mapping,
			envMapCubeUVHeight: S,
			aoMap: ie,
			lightMap: ae,
			bumpMap: oe,
			normalMap: se,
			displacementMap: f && ce,
			emissiveMap: le,
			normalMapObjectSpace: se && a.normalMapType === 1,
			normalMapTangentSpace: se && a.normalMapType === 0,
			metalnessMap: P,
			roughnessMap: ue,
			anisotropy: de,
			anisotropyMap: ge,
			clearcoat: fe,
			clearcoatMap: _e,
			clearcoatNormalMap: ve,
			clearcoatRoughnessMap: L,
			dispersion: pe,
			iridescence: me,
			iridescenceMap: ye,
			iridescenceThicknessMap: be,
			sheen: he,
			sheenColorMap: xe,
			sheenRoughnessMap: R,
			specularMap: Se,
			specularColorMap: z,
			specularIntensityMap: B,
			transmission: I,
			transmissionMap: Ce,
			thicknessMap: we,
			gradientMap: Te,
			opaque: a.transparent === !1 && a.blending === 1 && a.alphaToCoverage === !1,
			alphaMap: Ee,
			alphaTest: De,
			alphaHash: Oe,
			combine: a.combine,
			mapUv: N && h(a.map.channel),
			aoMapUv: ie && h(a.aoMap.channel),
			lightMapUv: ae && h(a.lightMap.channel),
			bumpMapUv: oe && h(a.bumpMap.channel),
			normalMapUv: se && h(a.normalMap.channel),
			displacementMapUv: ce && h(a.displacementMap.channel),
			emissiveMapUv: le && h(a.emissiveMap.channel),
			metalnessMapUv: P && h(a.metalnessMap.channel),
			roughnessMapUv: ue && h(a.roughnessMap.channel),
			anisotropyMapUv: ge && h(a.anisotropyMap.channel),
			clearcoatMapUv: _e && h(a.clearcoatMap.channel),
			clearcoatNormalMapUv: ve && h(a.clearcoatNormalMap.channel),
			clearcoatRoughnessMapUv: L && h(a.clearcoatRoughnessMap.channel),
			iridescenceMapUv: ye && h(a.iridescenceMap.channel),
			iridescenceThicknessMapUv: be && h(a.iridescenceThicknessMap.channel),
			sheenColorMapUv: xe && h(a.sheenColorMap.channel),
			sheenRoughnessMapUv: R && h(a.sheenRoughnessMap.channel),
			specularMapUv: Se && h(a.specularMap.channel),
			specularColorMapUv: z && h(a.specularColorMap.channel),
			specularIntensityMapUv: B && h(a.specularIntensityMap.channel),
			transmissionMapUv: Ce && h(a.transmissionMap.channel),
			thicknessMapUv: we && h(a.thicknessMap.channel),
			alphaMapUv: Ee && h(a.alphaMap.channel),
			vertexTangents: !!y.attributes.tangent && (se || de),
			vertexColors: a.vertexColors,
			vertexAlphas: a.vertexColors === !0 && !!y.attributes.color && y.attributes.color.itemSize === 4,
			pointsUvs: _.isPoints === !0 && !!y.attributes.uv && (N || Ee),
			fog: !!v,
			useFog: a.fog === !0,
			fogExp2: !!v && v.isFogExp2,
			flatShading: a.flatShading === !0 && a.wireframe === !1,
			sizeAttenuation: a.sizeAttenuation === !0,
			logarithmicDepthBuffer: d,
			reversedDepthBuffer: te,
			skinning: _.isSkinnedMesh === !0,
			morphTargets: y.morphAttributes.position !== void 0,
			morphNormals: y.morphAttributes.normal !== void 0,
			morphColors: y.morphAttributes.color !== void 0,
			morphTargetsCount: T,
			morphTextureStride: E,
			numDirLights: s.directional.length,
			numPointLights: s.point.length,
			numSpotLights: s.spot.length,
			numSpotLightMaps: s.spotLightMap.length,
			numRectAreaLights: s.rectArea.length,
			numHemiLights: s.hemi.length,
			numDirLightShadows: s.directionalShadowMap.length,
			numPointLightShadows: s.pointShadowMap.length,
			numSpotLightShadows: s.spotShadowMap.length,
			numSpotLightShadowsWithMaps: s.numSpotLightShadowsWithMaps,
			numLightProbes: s.numLightProbes,
			numClippingPlanes: o.numPlanes,
			numClipIntersection: o.numIntersection,
			dithering: a.dithering,
			shadowMapEnabled: e.shadowMap.enabled && u.length > 0,
			shadowMapType: e.shadowMap.type,
			toneMapping: Ae,
			decodeVideoTexture: N && a.map.isVideoTexture === !0 && G.getTransfer(a.map.colorSpace) === "srgb",
			decodeVideoTextureEmissive: le && a.emissiveMap.isVideoTexture === !0 && G.getTransfer(a.emissiveMap.colorSpace) === "srgb",
			premultipliedAlpha: a.premultipliedAlpha,
			doubleSided: a.side === 2,
			flipSided: a.side === 1,
			useDepthPacking: a.depthPacking >= 0,
			depthPacking: a.depthPacking || 0,
			index0AttributeName: a.index0AttributeName,
			extensionClipCullDistance: ke && a.extensions.clipCullDistance === !0 && r.has("WEBGL_clip_cull_distance"),
			extensionMultiDraw: (ke && a.extensions.multiDraw === !0 || M) && r.has("WEBGL_multi_draw"),
			rendererExtensionParallelShaderCompile: r.has("KHR_parallel_shader_compile"),
			customProgramCacheKey: a.customProgramCacheKey()
		};
		return je.vertexUv1s = l.has(1), je.vertexUv2s = l.has(2), je.vertexUv3s = l.has(3), l.clear(), je;
	}
	function _(t) {
		let n = [];
		if (t.shaderID ? n.push(t.shaderID) : (n.push(t.customVertexShaderID), n.push(t.customFragmentShaderID)), t.defines !== void 0) for (let e in t.defines) n.push(e), n.push(t.defines[e]);
		return t.isRawShaderMaterial === !1 && (v(n, t), y(n, t), n.push(e.outputColorSpace)), n.push(t.customProgramCacheKey), n.join();
	}
	function v(e, t) {
		e.push(t.precision), e.push(t.outputColorSpace), e.push(t.envMapMode), e.push(t.envMapCubeUVHeight), e.push(t.mapUv), e.push(t.alphaMapUv), e.push(t.lightMapUv), e.push(t.aoMapUv), e.push(t.bumpMapUv), e.push(t.normalMapUv), e.push(t.displacementMapUv), e.push(t.emissiveMapUv), e.push(t.metalnessMapUv), e.push(t.roughnessMapUv), e.push(t.anisotropyMapUv), e.push(t.clearcoatMapUv), e.push(t.clearcoatNormalMapUv), e.push(t.clearcoatRoughnessMapUv), e.push(t.iridescenceMapUv), e.push(t.iridescenceThicknessMapUv), e.push(t.sheenColorMapUv), e.push(t.sheenRoughnessMapUv), e.push(t.specularMapUv), e.push(t.specularColorMapUv), e.push(t.specularIntensityMapUv), e.push(t.transmissionMapUv), e.push(t.thicknessMapUv), e.push(t.combine), e.push(t.fogExp2), e.push(t.sizeAttenuation), e.push(t.morphTargetsCount), e.push(t.morphAttributeCount), e.push(t.numDirLights), e.push(t.numPointLights), e.push(t.numSpotLights), e.push(t.numSpotLightMaps), e.push(t.numHemiLights), e.push(t.numRectAreaLights), e.push(t.numDirLightShadows), e.push(t.numPointLightShadows), e.push(t.numSpotLightShadows), e.push(t.numSpotLightShadowsWithMaps), e.push(t.numLightProbes), e.push(t.shadowMapType), e.push(t.toneMapping), e.push(t.numClippingPlanes), e.push(t.numClipIntersection), e.push(t.depthPacking);
	}
	function y(e, t) {
		s.disableAll(), t.supportsVertexTextures && s.enable(0), t.instancing && s.enable(1), t.instancingColor && s.enable(2), t.instancingMorph && s.enable(3), t.matcap && s.enable(4), t.envMap && s.enable(5), t.normalMapObjectSpace && s.enable(6), t.normalMapTangentSpace && s.enable(7), t.clearcoat && s.enable(8), t.iridescence && s.enable(9), t.alphaTest && s.enable(10), t.vertexColors && s.enable(11), t.vertexAlphas && s.enable(12), t.vertexUv1s && s.enable(13), t.vertexUv2s && s.enable(14), t.vertexUv3s && s.enable(15), t.vertexTangents && s.enable(16), t.anisotropy && s.enable(17), t.alphaHash && s.enable(18), t.batching && s.enable(19), t.dispersion && s.enable(20), t.batchingColor && s.enable(21), t.gradientMap && s.enable(22), e.push(s.mask), s.disableAll(), t.fog && s.enable(0), t.useFog && s.enable(1), t.flatShading && s.enable(2), t.logarithmicDepthBuffer && s.enable(3), t.reversedDepthBuffer && s.enable(4), t.skinning && s.enable(5), t.morphTargets && s.enable(6), t.morphNormals && s.enable(7), t.morphColors && s.enable(8), t.premultipliedAlpha && s.enable(9), t.shadowMapEnabled && s.enable(10), t.doubleSided && s.enable(11), t.flipSided && s.enable(12), t.useDepthPacking && s.enable(13), t.dithering && s.enable(14), t.transmission && s.enable(15), t.sheen && s.enable(16), t.opaque && s.enable(17), t.pointsUvs && s.enable(18), t.decodeVideoTexture && s.enable(19), t.decodeVideoTextureEmissive && s.enable(20), t.alphaToCoverage && s.enable(21), e.push(s.mask);
	}
	function b(e) {
		let t = m[e.type], n;
		if (t) {
			let e = wd[t];
			n = Ja.clone(e.uniforms);
		} else n = e.uniforms;
		return n;
	}
	function x(t, n) {
		let r;
		for (let e = 0, t = u.length; e < t; e++) {
			let t = u[e];
			if (t.cacheKey === n) {
				r = t, ++r.usedTimes;
				break;
			}
		}
		return r === void 0 && (r = new id(e, n, t, a), u.push(r)), r;
	}
	function S(e) {
		if (--e.usedTimes === 0) {
			let t = u.indexOf(e);
			u[t] = u[u.length - 1], u.pop(), e.destroy();
		}
	}
	function C(e) {
		c.remove(e);
	}
	function w() {
		c.dispose();
	}
	return {
		getParameters: g,
		getProgramCacheKey: _,
		getUniforms: b,
		acquireProgram: x,
		releaseProgram: S,
		releaseShaderCache: C,
		programs: u,
		dispose: w
	};
}
function od() {
	let e = /* @__PURE__ */ new WeakMap();
	function t(t) {
		return e.has(t);
	}
	function n(t) {
		let n = e.get(t);
		return n === void 0 && (n = {}, e.set(t, n)), n;
	}
	function r(t) {
		e.delete(t);
	}
	function i(t, n, r) {
		e.get(t)[n] = r;
	}
	function a() {
		e = /* @__PURE__ */ new WeakMap();
	}
	return {
		has: t,
		get: n,
		remove: r,
		update: i,
		dispose: a
	};
}
function sd(e, t) {
	return e.groupOrder === t.groupOrder ? e.renderOrder === t.renderOrder ? e.material.id === t.material.id ? e.z === t.z ? e.id - t.id : e.z - t.z : e.material.id - t.material.id : e.renderOrder - t.renderOrder : e.groupOrder - t.groupOrder;
}
function cd(e, t) {
	return e.groupOrder === t.groupOrder ? e.renderOrder === t.renderOrder ? e.z === t.z ? e.id - t.id : t.z - e.z : e.renderOrder - t.renderOrder : e.groupOrder - t.groupOrder;
}
function ld() {
	let e = [], t = 0, n = [], r = [], i = [];
	function a() {
		t = 0, n.length = 0, r.length = 0, i.length = 0;
	}
	function o(n, r, i, a, o, s) {
		let c = e[t];
		return c === void 0 ? (c = {
			id: n.id,
			object: n,
			geometry: r,
			material: i,
			groupOrder: a,
			renderOrder: n.renderOrder,
			z: o,
			group: s
		}, e[t] = c) : (c.id = n.id, c.object = n, c.geometry = r, c.material = i, c.groupOrder = a, c.renderOrder = n.renderOrder, c.z = o, c.group = s), t++, c;
	}
	function s(e, t, a, s, c, l) {
		let u = o(e, t, a, s, c, l);
		a.transmission > 0 ? r.push(u) : a.transparent === !0 ? i.push(u) : n.push(u);
	}
	function c(e, t, a, s, c, l) {
		let u = o(e, t, a, s, c, l);
		a.transmission > 0 ? r.unshift(u) : a.transparent === !0 ? i.unshift(u) : n.unshift(u);
	}
	function l(e, t) {
		n.length > 1 && n.sort(e || sd), r.length > 1 && r.sort(t || cd), i.length > 1 && i.sort(t || cd);
	}
	function u() {
		for (let n = t, r = e.length; n < r; n++) {
			let t = e[n];
			if (t.id === null) break;
			t.id = null, t.object = null, t.geometry = null, t.material = null, t.group = null;
		}
	}
	return {
		opaque: n,
		transmissive: r,
		transparent: i,
		init: a,
		push: s,
		unshift: c,
		finish: u,
		sort: l
	};
}
function ud() {
	let e = /* @__PURE__ */ new WeakMap();
	function t(t, n) {
		let r = e.get(t), i;
		return r === void 0 ? (i = new ld(), e.set(t, [i])) : n >= r.length ? (i = new ld(), r.push(i)) : i = r[n], i;
	}
	function n() {
		e = /* @__PURE__ */ new WeakMap();
	}
	return {
		get: t,
		dispose: n
	};
}
function dd() {
	let e = {};
	return { get: function(t) {
		if (e[t.id] !== void 0) return e[t.id];
		let n;
		switch (t.type) {
			case "DirectionalLight":
				n = {
					direction: new U(),
					color: new q()
				};
				break;
			case "SpotLight":
				n = {
					position: new U(),
					direction: new U(),
					color: new q(),
					distance: 0,
					coneCos: 0,
					penumbraCos: 0,
					decay: 0
				};
				break;
			case "PointLight":
				n = {
					position: new U(),
					color: new q(),
					distance: 0,
					decay: 0
				};
				break;
			case "HemisphereLight":
				n = {
					direction: new U(),
					skyColor: new q(),
					groundColor: new q()
				};
				break;
			case "RectAreaLight": n = {
				color: new q(),
				position: new U(),
				halfWidth: new U(),
				halfHeight: new U()
			};
		}
		return e[t.id] = n, n;
	} };
}
function fd() {
	let e = {};
	return { get: function(t) {
		if (e[t.id] !== void 0) return e[t.id];
		let n;
		switch (t.type) {
			case "DirectionalLight":
				n = {
					shadowIntensity: 1,
					shadowBias: 0,
					shadowNormalBias: 0,
					shadowRadius: 1,
					shadowMapSize: new H()
				};
				break;
			case "SpotLight":
				n = {
					shadowIntensity: 1,
					shadowBias: 0,
					shadowNormalBias: 0,
					shadowRadius: 1,
					shadowMapSize: new H()
				};
				break;
			case "PointLight": n = {
				shadowIntensity: 1,
				shadowBias: 0,
				shadowNormalBias: 0,
				shadowRadius: 1,
				shadowMapSize: new H(),
				shadowCameraNear: 1,
				shadowCameraFar: 1e3
			};
		}
		return e[t.id] = n, n;
	} };
}
function pd(e, t) {
	return (t.castShadow ? 2 : 0) - (e.castShadow ? 2 : 0) + +!!t.map - !!e.map;
}
function md(e) {
	let t = new dd(), n = fd(), r = {
		version: 0,
		hash: {
			directionalLength: -1,
			pointLength: -1,
			spotLength: -1,
			rectAreaLength: -1,
			hemiLength: -1,
			numDirectionalShadows: -1,
			numPointShadows: -1,
			numSpotShadows: -1,
			numSpotMaps: -1,
			numLightProbes: -1
		},
		ambient: [
			0,
			0,
			0
		],
		probe: [],
		directional: [],
		directionalShadow: [],
		directionalShadowMap: [],
		directionalShadowMatrix: [],
		spot: [],
		spotLightMap: [],
		spotShadow: [],
		spotShadowMap: [],
		spotLightMatrix: [],
		rectArea: [],
		rectAreaLTC1: null,
		rectAreaLTC2: null,
		point: [],
		pointShadow: [],
		pointShadowMap: [],
		pointShadowMatrix: [],
		hemi: [],
		numSpotLightShadowsWithMaps: 0,
		numLightProbes: 0
	};
	for (let e = 0; e < 9; e++) r.probe.push(new U());
	let i = new U(), a = new K(), o = new K();
	function s(i) {
		let a = 0, o = 0, s = 0;
		for (let e = 0; e < 9; e++) r.probe[e].set(0, 0, 0);
		let c = 0, l = 0, u = 0, d = 0, f = 0, p = 0, m = 0, h = 0, g = 0, _ = 0, v = 0;
		i.sort(pd);
		for (let e = 0, y = i.length; e < y; e++) {
			let y = i[e], b = y.color, x = y.intensity, S = y.distance, C = y.shadow && y.shadow.map ? y.shadow.map.texture : null;
			if (y.isAmbientLight) a += b.r * x, o += b.g * x, s += b.b * x;
			else if (y.isLightProbe) {
				for (let e = 0; e < 9; e++) r.probe[e].addScaledVector(y.sh.coefficients[e], x);
				v++;
			} else if (y.isDirectionalLight) {
				let e = t.get(y);
				if (e.color.copy(y.color).multiplyScalar(y.intensity), y.castShadow) {
					let e = y.shadow, t = n.get(y);
					t.shadowIntensity = e.intensity, t.shadowBias = e.bias, t.shadowNormalBias = e.normalBias, t.shadowRadius = e.radius, t.shadowMapSize = e.mapSize, r.directionalShadow[c] = t, r.directionalShadowMap[c] = C, r.directionalShadowMatrix[c] = y.shadow.matrix, p++;
				}
				r.directional[c] = e, c++;
			} else if (y.isSpotLight) {
				let e = t.get(y);
				e.position.setFromMatrixPosition(y.matrixWorld), e.color.copy(b).multiplyScalar(x), e.distance = S, e.coneCos = Math.cos(y.angle), e.penumbraCos = Math.cos(y.angle * (1 - y.penumbra)), e.decay = y.decay, r.spot[u] = e;
				let i = y.shadow;
				if (y.map && (r.spotLightMap[g] = y.map, g++, i.updateMatrices(y), y.castShadow && _++), r.spotLightMatrix[u] = i.matrix, y.castShadow) {
					let e = n.get(y);
					e.shadowIntensity = i.intensity, e.shadowBias = i.bias, e.shadowNormalBias = i.normalBias, e.shadowRadius = i.radius, e.shadowMapSize = i.mapSize, r.spotShadow[u] = e, r.spotShadowMap[u] = C, h++;
				}
				u++;
			} else if (y.isRectAreaLight) {
				let e = t.get(y);
				e.color.copy(b).multiplyScalar(x), e.halfWidth.set(y.width * .5, 0, 0), e.halfHeight.set(0, y.height * .5, 0), r.rectArea[d] = e, d++;
			} else if (y.isPointLight) {
				let e = t.get(y);
				if (e.color.copy(y.color).multiplyScalar(y.intensity), e.distance = y.distance, e.decay = y.decay, y.castShadow) {
					let e = y.shadow, t = n.get(y);
					t.shadowIntensity = e.intensity, t.shadowBias = e.bias, t.shadowNormalBias = e.normalBias, t.shadowRadius = e.radius, t.shadowMapSize = e.mapSize, t.shadowCameraNear = e.camera.near, t.shadowCameraFar = e.camera.far, r.pointShadow[l] = t, r.pointShadowMap[l] = C, r.pointShadowMatrix[l] = y.shadow.matrix, m++;
				}
				r.point[l] = e, l++;
			} else if (y.isHemisphereLight) {
				let e = t.get(y);
				e.skyColor.copy(y.color).multiplyScalar(x), e.groundColor.copy(y.groundColor).multiplyScalar(x), r.hemi[f] = e, f++;
			}
		}
		d > 0 && (e.has("OES_texture_float_linear") === !0 ? (r.rectAreaLTC1 = Z.LTC_FLOAT_1, r.rectAreaLTC2 = Z.LTC_FLOAT_2) : (r.rectAreaLTC1 = Z.LTC_HALF_1, r.rectAreaLTC2 = Z.LTC_HALF_2)), r.ambient[0] = a, r.ambient[1] = o, r.ambient[2] = s;
		let y = r.hash;
		(y.directionalLength !== c || y.pointLength !== l || y.spotLength !== u || y.rectAreaLength !== d || y.hemiLength !== f || y.numDirectionalShadows !== p || y.numPointShadows !== m || y.numSpotShadows !== h || y.numSpotMaps !== g || y.numLightProbes !== v) && (r.directional.length = c, r.spot.length = u, r.rectArea.length = d, r.point.length = l, r.hemi.length = f, r.directionalShadow.length = p, r.directionalShadowMap.length = p, r.pointShadow.length = m, r.pointShadowMap.length = m, r.spotShadow.length = h, r.spotShadowMap.length = h, r.directionalShadowMatrix.length = p, r.pointShadowMatrix.length = m, r.spotLightMatrix.length = h + g - _, r.spotLightMap.length = g, r.numSpotLightShadowsWithMaps = _, r.numLightProbes = v, y.directionalLength = c, y.pointLength = l, y.spotLength = u, y.rectAreaLength = d, y.hemiLength = f, y.numDirectionalShadows = p, y.numPointShadows = m, y.numSpotShadows = h, y.numSpotMaps = g, y.numLightProbes = v, r.version = ff++);
	}
	function c(e, t) {
		let n = 0, s = 0, c = 0, l = 0, u = 0, d = t.matrixWorldInverse;
		for (let t = 0, f = e.length; t < f; t++) {
			let f = e[t];
			if (f.isDirectionalLight) {
				let e = r.directional[n];
				e.direction.setFromMatrixPosition(f.matrixWorld), i.setFromMatrixPosition(f.target.matrixWorld), e.direction.sub(i), e.direction.transformDirection(d), n++;
			} else if (f.isSpotLight) {
				let e = r.spot[c];
				e.position.setFromMatrixPosition(f.matrixWorld), e.position.applyMatrix4(d), e.direction.setFromMatrixPosition(f.matrixWorld), i.setFromMatrixPosition(f.target.matrixWorld), e.direction.sub(i), e.direction.transformDirection(d), c++;
			} else if (f.isRectAreaLight) {
				let e = r.rectArea[l];
				e.position.setFromMatrixPosition(f.matrixWorld), e.position.applyMatrix4(d), o.identity(), a.copy(f.matrixWorld), a.premultiply(d), o.extractRotation(a), e.halfWidth.set(f.width * .5, 0, 0), e.halfHeight.set(0, f.height * .5, 0), e.halfWidth.applyMatrix4(o), e.halfHeight.applyMatrix4(o), l++;
			} else if (f.isPointLight) {
				let e = r.point[s];
				e.position.setFromMatrixPosition(f.matrixWorld), e.position.applyMatrix4(d), s++;
			} else if (f.isHemisphereLight) {
				let e = r.hemi[u];
				e.direction.setFromMatrixPosition(f.matrixWorld), e.direction.transformDirection(d), u++;
			}
		}
	}
	return {
		setup: s,
		setupView: c,
		state: r
	};
}
function hd(e) {
	let t = new md(e), n = [], r = [];
	function i(e) {
		l.camera = e, n.length = 0, r.length = 0;
	}
	function a(e) {
		n.push(e);
	}
	function o(e) {
		r.push(e);
	}
	function s() {
		t.setup(n);
	}
	function c(e) {
		t.setupView(n, e);
	}
	let l = {
		lightsArray: n,
		shadowsArray: r,
		camera: null,
		lights: t,
		transmissionRenderTarget: {}
	};
	return {
		init: i,
		state: l,
		setupLights: s,
		setupLightsView: c,
		pushLight: a,
		pushShadow: o
	};
}
function gd(e) {
	let t = /* @__PURE__ */ new WeakMap();
	function n(n, r = 0) {
		let i = t.get(n), a;
		return i === void 0 ? (a = new hd(e), t.set(n, [a])) : r >= i.length ? (a = new hd(e), i.push(a)) : a = i[r], a;
	}
	function r() {
		t = /* @__PURE__ */ new WeakMap();
	}
	return {
		get: n,
		dispose: r
	};
}
function _d(e, t, n) {
	let r = new ls(), i = new H(), a = new H(), o = new Zr(), s = new fc({ depthPacking: Sr }), c = new pc(), l = {}, u = n.maxTextureSize, d = {
		0: 1,
		1: 0,
		2: 2
	}, f = new Za({
		defines: { VSM_SAMPLES: 8 },
		uniforms: {
			shadow_pass: { value: null },
			resolution: { value: new H() },
			radius: { value: 4 }
		},
		vertexShader: pf,
		fragmentShader: mf
	}), p = f.clone();
	p.defines.HORIZONTAL_PASS = 1;
	let m = new Fa();
	m.setAttribute("position", new Ta(new Float32Array([
		-1,
		-1,
		.5,
		3,
		-1,
		.5,
		-1,
		3,
		.5
	]), 3));
	let h = new Y(m, f), g = this;
	this.enabled = !1, this.autoUpdate = !0, this.needsUpdate = !1, this.type = 1;
	let _ = this.type;
	this.render = function(t, n, s) {
		if (g.enabled === !1 || g.autoUpdate === !1 && g.needsUpdate === !1 || t.length === 0) return;
		let c = e.getRenderTarget(), l = e.getActiveCubeFace(), d = e.getActiveMipmapLevel(), f = e.state;
		f.setBlending(0), f.buffers.depth.getReversed() === !0 ? f.buffers.color.setClear(0, 0, 0, 0) : f.buffers.color.setClear(1, 1, 1, 1), f.buffers.depth.setTest(!0), f.setScissorTest(!1);
		let p = _ !== 3 && this.type === 3, m = _ === 3 && this.type !== 3;
		for (let c = 0, l = t.length; c < l; c++) {
			let l = t[c], d = l.shadow;
			if (d === void 0) {
				F("WebGLShadowMap:", l, "has no shadow.");
				continue;
			}
			if (d.autoUpdate === !1 && d.needsUpdate === !1) continue;
			i.copy(d.mapSize);
			let h = d.getFrameExtents();
			if (i.multiply(h), a.copy(d.mapSize), (i.x > u || i.y > u) && (i.x > u && (a.x = Math.floor(u / h.x), i.x = a.x * h.x, d.mapSize.x = a.x), i.y > u && (a.y = Math.floor(u / h.y), i.y = a.y * h.y, d.mapSize.y = a.y)), d.map === null || p === !0 || m === !0) {
				let e = this.type === 3 ? {} : {
					minFilter: nn,
					magFilter: nn
				};
				d.map !== null && d.map.dispose(), d.map = new $r(i.x, i.y, e), d.map.texture.name = l.name + ".shadowMap", d.camera.updateProjectionMatrix();
			}
			e.setRenderTarget(d.map), e.clear();
			let g = d.getViewportCount();
			for (let e = 0; e < g; e++) {
				let t = d.getViewport(e);
				o.set(a.x * t.x, a.y * t.y, a.x * t.z, a.y * t.w), f.viewport(o), d.updateMatrices(l, e), r = d.getFrustum(), b(n, s, d.camera, l, this.type);
			}
			d.isPointLightShadow !== !0 && this.type === 3 && v(d, s), d.needsUpdate = !1;
		}
		_ = this.type, g.needsUpdate = !1, e.setRenderTarget(c, l, d);
	};
	function v(n, r) {
		let a = t.update(h);
		f.defines.VSM_SAMPLES !== n.blurSamples && (f.defines.VSM_SAMPLES = n.blurSamples, p.defines.VSM_SAMPLES = n.blurSamples, f.needsUpdate = !0, p.needsUpdate = !0), n.mapPass === null && (n.mapPass = new $r(i.x, i.y)), f.uniforms.shadow_pass.value = n.map.texture, f.uniforms.resolution.value = n.mapSize, f.uniforms.radius.value = n.radius, e.setRenderTarget(n.mapPass), e.clear(), e.renderBufferDirect(r, null, a, f, h, null), p.uniforms.shadow_pass.value = n.mapPass.texture, p.uniforms.resolution.value = n.mapSize, p.uniforms.radius.value = n.radius, e.setRenderTarget(n.map), e.clear(), e.renderBufferDirect(r, null, a, p, h, null);
	}
	function y(t, n, r, i) {
		let a = null, o = r.isPointLight === !0 ? t.customDistanceMaterial : t.customDepthMaterial;
		if (o !== void 0) a = o;
		else if (a = r.isPointLight === !0 ? c : s, e.localClippingEnabled && n.clipShadows === !0 && Array.isArray(n.clippingPlanes) && n.clippingPlanes.length !== 0 || n.displacementMap && n.displacementScale !== 0 || n.alphaMap && n.alphaTest > 0 || n.map && n.alphaTest > 0 || n.alphaToCoverage === !0) {
			let e = a.uuid, t = n.uuid, r = l[e];
			r === void 0 && (r = {}, l[e] = r);
			let i = r[t];
			i === void 0 && (i = a.clone(), r[t] = i, n.addEventListener("dispose", x)), a = i;
		}
		if (a.visible = n.visible, a.wireframe = n.wireframe, i === 3 ? a.side = n.shadowSide === null ? n.side : n.shadowSide : a.side = n.shadowSide === null ? d[n.side] : n.shadowSide, a.alphaMap = n.alphaMap, a.alphaTest = n.alphaToCoverage === !0 ? .5 : n.alphaTest, a.map = n.map, a.clipShadows = n.clipShadows, a.clippingPlanes = n.clippingPlanes, a.clipIntersection = n.clipIntersection, a.displacementMap = n.displacementMap, a.displacementScale = n.displacementScale, a.displacementBias = n.displacementBias, a.wireframeLinewidth = n.wireframeLinewidth, a.linewidth = n.linewidth, r.isPointLight === !0 && a.isMeshDistanceMaterial === !0) {
			let t = e.properties.get(a);
			t.light = r;
		}
		return a;
	}
	function b(n, i, a, o, s) {
		if (n.visible === !1) return;
		if (n.layers.test(i.layers) && (n.isMesh || n.isLine || n.isPoints) && (n.castShadow || n.receiveShadow && s === 3) && (!n.frustumCulled || r.intersectsObject(n))) {
			n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse, n.matrixWorld);
			let r = t.update(n), c = n.material;
			if (Array.isArray(c)) {
				let t = r.groups;
				for (let l = 0, u = t.length; l < u; l++) {
					let u = t[l], d = c[u.materialIndex];
					if (d && d.visible) {
						let t = y(n, d, o, s);
						n.onBeforeShadow(e, n, i, a, r, t, u), e.renderBufferDirect(a, null, r, t, n, u), n.onAfterShadow(e, n, i, a, r, t, u);
					}
				}
			} else if (c.visible) {
				let t = y(n, c, o, s);
				n.onBeforeShadow(e, n, i, a, r, t, null), e.renderBufferDirect(a, null, r, t, n, null), n.onAfterShadow(e, n, i, a, r, t, null);
			}
		}
		let c = n.children;
		for (let e = 0, t = c.length; e < t; e++) b(c[e], i, a, o, s);
	}
	function x(e) {
		e.target.removeEventListener("dispose", x);
		for (let t in l) {
			let n = l[t], r = e.target.uuid;
			r in n && (n[r].dispose(), delete n[r]);
		}
	}
}
function vd(e, t) {
	function n() {
		let t = !1, n = new Zr(), r = null, i = new Zr(0, 0, 0, 0);
		return {
			setMask: function(n) {
				r !== n && !t && (e.colorMask(n, n, n, n), r = n);
			},
			setLocked: function(e) {
				t = e;
			},
			setClear: function(t, r, a, o, s) {
				s === !0 && (t *= o, r *= o, a *= o), n.set(t, r, a, o), i.equals(n) === !1 && (e.clearColor(t, r, a, o), i.copy(n));
			},
			reset: function() {
				t = !1, r = null, i.set(-1, 0, 0, 0);
			}
		};
	}
	function r() {
		let n = !1, r = !1, i = null, a = null, o = null;
		return {
			setReversed: function(e) {
				if (r !== e) {
					let n = t.get("EXT_clip_control");
					e ? n.clipControlEXT(n.LOWER_LEFT_EXT, n.ZERO_TO_ONE_EXT) : n.clipControlEXT(n.LOWER_LEFT_EXT, n.NEGATIVE_ONE_TO_ONE_EXT), r = e;
					let i = o;
					o = null, this.setClear(i);
				}
			},
			getReversed: function() {
				return r;
			},
			setTest: function(t) {
				t ? le(e.DEPTH_TEST) : P(e.DEPTH_TEST);
			},
			setMask: function(t) {
				i !== t && !n && (e.depthMask(t), i = t);
			},
			setFunc: function(t) {
				if (r && (t = hf[t]), a !== t) {
					switch (t) {
						case 0:
							e.depthFunc(e.NEVER);
							break;
						case 1:
							e.depthFunc(e.ALWAYS);
							break;
						case 2:
							e.depthFunc(e.LESS);
							break;
						case 3:
							e.depthFunc(e.LEQUAL);
							break;
						case 4:
							e.depthFunc(e.EQUAL);
							break;
						case 5:
							e.depthFunc(e.GEQUAL);
							break;
						case 6:
							e.depthFunc(e.GREATER);
							break;
						case 7:
							e.depthFunc(e.NOTEQUAL);
							break;
						default: e.depthFunc(e.LEQUAL);
					}
					a = t;
				}
			},
			setLocked: function(e) {
				n = e;
			},
			setClear: function(t) {
				o !== t && (r && (t = 1 - t), e.clearDepth(t), o = t);
			},
			reset: function() {
				n = !1, i = null, a = null, o = null, r = !1;
			}
		};
	}
	function i() {
		let t = !1, n = null, r = null, i = null, a = null, o = null, s = null, c = null, l = null;
		return {
			setTest: function(n) {
				t || (n ? le(e.STENCIL_TEST) : P(e.STENCIL_TEST));
			},
			setMask: function(r) {
				n !== r && !t && (e.stencilMask(r), n = r);
			},
			setFunc: function(t, n, o) {
				(r !== t || i !== n || a !== o) && (e.stencilFunc(t, n, o), r = t, i = n, a = o);
			},
			setOp: function(t, n, r) {
				(o !== t || s !== n || c !== r) && (e.stencilOp(t, n, r), o = t, s = n, c = r);
			},
			setLocked: function(e) {
				t = e;
			},
			setClear: function(t) {
				l !== t && (e.clearStencil(t), l = t);
			},
			reset: function() {
				t = !1, n = null, r = null, i = null, a = null, o = null, s = null, c = null, l = null;
			}
		};
	}
	let a = new n(), o = new r(), s = new i(), c = /* @__PURE__ */ new WeakMap(), l = /* @__PURE__ */ new WeakMap(), u = {}, d = {}, f = /* @__PURE__ */ new WeakMap(), p = [], m = null, h = !1, g = null, _ = null, v = null, y = null, b = null, x = null, S = null, C = new q(0, 0, 0), w = 0, T = !1, E = null, D = null, O = null, k = null, A = null, ee = e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS), te = !1, j = 0, M = e.getParameter(e.VERSION);
	M.indexOf("WebGL") === -1 ? M.indexOf("OpenGL ES") !== -1 && (j = parseFloat(/^OpenGL ES (\d)/.exec(M)[1]), te = j >= 2) : (j = parseFloat(/^WebGL (\d)/.exec(M)[1]), te = j >= 1);
	let N = null, ne = {}, re = e.getParameter(e.SCISSOR_BOX), ie = e.getParameter(e.VIEWPORT), ae = new Zr().fromArray(re), oe = new Zr().fromArray(ie);
	function se(t, n, r, i) {
		let a = /* @__PURE__ */ new Uint8Array(4), o = e.createTexture();
		e.bindTexture(t, o), e.texParameteri(t, e.TEXTURE_MIN_FILTER, e.NEAREST), e.texParameteri(t, e.TEXTURE_MAG_FILTER, e.NEAREST);
		for (let o = 0; o < r; o++) t === e.TEXTURE_3D || t === e.TEXTURE_2D_ARRAY ? e.texImage3D(n, 0, e.RGBA, 1, 1, i, 0, e.RGBA, e.UNSIGNED_BYTE, a) : e.texImage2D(n + o, 0, e.RGBA, 1, 1, 0, e.RGBA, e.UNSIGNED_BYTE, a);
		return o;
	}
	let ce = {};
	ce[e.TEXTURE_2D] = se(e.TEXTURE_2D, e.TEXTURE_2D, 1), ce[e.TEXTURE_CUBE_MAP] = se(e.TEXTURE_CUBE_MAP, e.TEXTURE_CUBE_MAP_POSITIVE_X, 6), ce[e.TEXTURE_2D_ARRAY] = se(e.TEXTURE_2D_ARRAY, e.TEXTURE_2D_ARRAY, 1, 1), ce[e.TEXTURE_3D] = se(e.TEXTURE_3D, e.TEXTURE_3D, 1, 1), a.setClear(0, 0, 0, 1), o.setClear(1), s.setClear(0), le(e.DEPTH_TEST), o.setFunc(3), ge(!1), _e(1), le(e.CULL_FACE), he(0);
	function le(t) {
		u[t] !== !0 && (e.enable(t), u[t] = !0);
	}
	function P(t) {
		u[t] !== !1 && (e.disable(t), u[t] = !1);
	}
	function ue(t, n) {
		return d[t] !== n && (e.bindFramebuffer(t, n), d[t] = n, t === e.DRAW_FRAMEBUFFER && (d[e.FRAMEBUFFER] = n), t === e.FRAMEBUFFER && (d[e.DRAW_FRAMEBUFFER] = n), !0);
	}
	function de(t, n) {
		let r = p, i = !1;
		if (t) {
			r = f.get(n), r === void 0 && (r = [], f.set(n, r));
			let a = t.textures;
			if (r.length !== a.length || r[0] !== e.COLOR_ATTACHMENT0) {
				for (let t = 0, n = a.length; t < n; t++) r[t] = e.COLOR_ATTACHMENT0 + t;
				r.length = a.length, i = !0;
			}
		} else r[0] !== e.BACK && (r[0] = e.BACK, i = !0);
		i && e.drawBuffers(r);
	}
	function fe(t) {
		return m !== t && (e.useProgram(t), m = t, !0);
	}
	let pe = {
		100: e.FUNC_ADD,
		101: e.FUNC_SUBTRACT,
		102: e.FUNC_REVERSE_SUBTRACT
	};
	pe[103] = e.MIN, pe[104] = e.MAX;
	let me = {
		200: e.ZERO,
		201: e.ONE,
		202: e.SRC_COLOR,
		204: e.SRC_ALPHA,
		210: e.SRC_ALPHA_SATURATE,
		208: e.DST_COLOR,
		206: e.DST_ALPHA,
		203: e.ONE_MINUS_SRC_COLOR,
		205: e.ONE_MINUS_SRC_ALPHA,
		209: e.ONE_MINUS_DST_COLOR,
		207: e.ONE_MINUS_DST_ALPHA,
		211: e.CONSTANT_COLOR,
		212: e.ONE_MINUS_CONSTANT_COLOR,
		213: e.CONSTANT_ALPHA,
		214: e.ONE_MINUS_CONSTANT_ALPHA
	};
	function he(t, n, r, i, a, o, s, c, l, u) {
		if (t === 0) {
			h === !0 && (P(e.BLEND), h = !1);
			return;
		}
		if (h === !1 && (le(e.BLEND), h = !0), t !== 5) {
			if (t !== g || u !== T) {
				if ((_ !== 100 || b !== 100) && (e.blendEquation(e.FUNC_ADD), _ = 100, b = 100), u) switch (t) {
					case 1:
						e.blendFuncSeparate(e.ONE, e.ONE_MINUS_SRC_ALPHA, e.ONE, e.ONE_MINUS_SRC_ALPHA);
						break;
					case 2:
						e.blendFunc(e.ONE, e.ONE);
						break;
					case 3:
						e.blendFuncSeparate(e.ZERO, e.ONE_MINUS_SRC_COLOR, e.ZERO, e.ONE);
						break;
					case 4:
						e.blendFuncSeparate(e.DST_COLOR, e.ONE_MINUS_SRC_ALPHA, e.ZERO, e.ONE);
						break;
					default: I("WebGLState: Invalid blending: ", t);
				}
				else switch (t) {
					case 1:
						e.blendFuncSeparate(e.SRC_ALPHA, e.ONE_MINUS_SRC_ALPHA, e.ONE, e.ONE_MINUS_SRC_ALPHA);
						break;
					case 2:
						e.blendFuncSeparate(e.SRC_ALPHA, e.ONE, e.ONE, e.ONE);
						break;
					case 3:
						I("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");
						break;
					case 4:
						I("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");
						break;
					default: I("WebGLState: Invalid blending: ", t);
				}
				v = null, y = null, x = null, S = null, C.set(0, 0, 0), w = 0, g = t, T = u;
			}
			return;
		}
		a = a || n, o = o || r, s = s || i, (n !== _ || a !== b) && (e.blendEquationSeparate(pe[n], pe[a]), _ = n, b = a), (r !== v || i !== y || o !== x || s !== S) && (e.blendFuncSeparate(me[r], me[i], me[o], me[s]), v = r, y = i, x = o, S = s), (c.equals(C) === !1 || l !== w) && (e.blendColor(c.r, c.g, c.b, l), C.copy(c), w = l), g = t, T = !1;
	}
	function F(t, n) {
		t.side === 2 ? P(e.CULL_FACE) : le(e.CULL_FACE);
		let r = t.side === 1;
		n && (r = !r), ge(r), t.blending === 1 && t.transparent === !1 ? he(0) : he(t.blending, t.blendEquation, t.blendSrc, t.blendDst, t.blendEquationAlpha, t.blendSrcAlpha, t.blendDstAlpha, t.blendColor, t.blendAlpha, t.premultipliedAlpha), o.setFunc(t.depthFunc), o.setTest(t.depthTest), o.setMask(t.depthWrite), a.setMask(t.colorWrite);
		let i = t.stencilWrite;
		s.setTest(i), i && (s.setMask(t.stencilWriteMask), s.setFunc(t.stencilFunc, t.stencilRef, t.stencilFuncMask), s.setOp(t.stencilFail, t.stencilZFail, t.stencilZPass)), L(t.polygonOffset, t.polygonOffsetFactor, t.polygonOffsetUnits), t.alphaToCoverage === !0 ? le(e.SAMPLE_ALPHA_TO_COVERAGE) : P(e.SAMPLE_ALPHA_TO_COVERAGE);
	}
	function ge(t) {
		E !== t && (t ? e.frontFace(e.CW) : e.frontFace(e.CCW), E = t);
	}
	function _e(t) {
		t === 0 ? P(e.CULL_FACE) : (le(e.CULL_FACE), t !== D && (t === 1 ? e.cullFace(e.BACK) : t === 2 ? e.cullFace(e.FRONT) : e.cullFace(e.FRONT_AND_BACK))), D = t;
	}
	function ve(t) {
		t !== O && (te && e.lineWidth(t), O = t);
	}
	function L(t, n, r) {
		t ? (le(e.POLYGON_OFFSET_FILL), (k !== n || A !== r) && (e.polygonOffset(n, r), k = n, A = r)) : P(e.POLYGON_OFFSET_FILL);
	}
	function ye(t) {
		t ? le(e.SCISSOR_TEST) : P(e.SCISSOR_TEST);
	}
	function be(t) {
		t === void 0 && (t = e.TEXTURE0 + ee - 1), N !== t && (e.activeTexture(t), N = t);
	}
	function xe(t, n, r) {
		r === void 0 && (r = N === null ? e.TEXTURE0 + ee - 1 : N);
		let i = ne[r];
		i === void 0 && (i = {
			type: void 0,
			texture: void 0
		}, ne[r] = i), (i.type !== t || i.texture !== n) && (N !== r && (e.activeTexture(r), N = r), e.bindTexture(t, n || ce[t]), i.type = t, i.texture = n);
	}
	function R() {
		let t = ne[N];
		t !== void 0 && t.type !== void 0 && (e.bindTexture(t.type, null), t.type = void 0, t.texture = void 0);
	}
	function Se() {
		try {
			e.compressedTexImage2D(...arguments);
		} catch (e) {
			e("WebGLState:", e);
		}
	}
	function z() {
		try {
			e.compressedTexImage3D(...arguments);
		} catch (e) {
			e("WebGLState:", e);
		}
	}
	function B() {
		try {
			e.texSubImage2D(...arguments);
		} catch (e) {
			e("WebGLState:", e);
		}
	}
	function Ce() {
		try {
			e.texSubImage3D(...arguments);
		} catch (e) {
			e("WebGLState:", e);
		}
	}
	function we() {
		try {
			e.compressedTexSubImage2D(...arguments);
		} catch (e) {
			e("WebGLState:", e);
		}
	}
	function Te() {
		try {
			e.compressedTexSubImage3D(...arguments);
		} catch (e) {
			e("WebGLState:", e);
		}
	}
	function Ee() {
		try {
			e.texStorage2D(...arguments);
		} catch (e) {
			e("WebGLState:", e);
		}
	}
	function De() {
		try {
			e.texStorage3D(...arguments);
		} catch (e) {
			e("WebGLState:", e);
		}
	}
	function Oe() {
		try {
			e.texImage2D(...arguments);
		} catch (e) {
			e("WebGLState:", e);
		}
	}
	function ke() {
		try {
			e.texImage3D(...arguments);
		} catch (e) {
			e("WebGLState:", e);
		}
	}
	function Ae(t) {
		ae.equals(t) === !1 && (e.scissor(t.x, t.y, t.z, t.w), ae.copy(t));
	}
	function je(t) {
		oe.equals(t) === !1 && (e.viewport(t.x, t.y, t.z, t.w), oe.copy(t));
	}
	function Me(t, n) {
		let r = l.get(n);
		r === void 0 && (r = /* @__PURE__ */ new WeakMap(), l.set(n, r));
		let i = r.get(t);
		i === void 0 && (i = e.getUniformBlockIndex(n, t.name), r.set(t, i));
	}
	function Ne(t, n) {
		let r = l.get(n).get(t);
		c.get(n) !== r && (e.uniformBlockBinding(n, r, t.__bindingPointIndex), c.set(n, r));
	}
	function Pe() {
		e.disable(e.BLEND), e.disable(e.CULL_FACE), e.disable(e.DEPTH_TEST), e.disable(e.POLYGON_OFFSET_FILL), e.disable(e.SCISSOR_TEST), e.disable(e.STENCIL_TEST), e.disable(e.SAMPLE_ALPHA_TO_COVERAGE), e.blendEquation(e.FUNC_ADD), e.blendFunc(e.ONE, e.ZERO), e.blendFuncSeparate(e.ONE, e.ZERO, e.ONE, e.ZERO), e.blendColor(0, 0, 0, 0), e.colorMask(!0, !0, !0, !0), e.clearColor(0, 0, 0, 0), e.depthMask(!0), e.depthFunc(e.LESS), o.setReversed(!1), e.clearDepth(1), e.stencilMask(4294967295), e.stencilFunc(e.ALWAYS, 0, 4294967295), e.stencilOp(e.KEEP, e.KEEP, e.KEEP), e.clearStencil(0), e.cullFace(e.BACK), e.frontFace(e.CCW), e.polygonOffset(0, 0), e.activeTexture(e.TEXTURE0), e.bindFramebuffer(e.FRAMEBUFFER, null), e.bindFramebuffer(e.DRAW_FRAMEBUFFER, null), e.bindFramebuffer(e.READ_FRAMEBUFFER, null), e.useProgram(null), e.lineWidth(1), e.scissor(0, 0, e.canvas.width, e.canvas.height), e.viewport(0, 0, e.canvas.width, e.canvas.height), u = {}, N = null, ne = {}, d = {}, f = /* @__PURE__ */ new WeakMap(), p = [], m = null, h = !1, g = null, _ = null, v = null, y = null, b = null, x = null, S = null, C = new q(0, 0, 0), w = 0, T = !1, E = null, D = null, O = null, k = null, A = null, ae.set(0, 0, e.canvas.width, e.canvas.height), oe.set(0, 0, e.canvas.width, e.canvas.height), a.reset(), o.reset(), s.reset();
	}
	return {
		buffers: {
			color: a,
			depth: o,
			stencil: s
		},
		enable: le,
		disable: P,
		bindFramebuffer: ue,
		drawBuffers: de,
		useProgram: fe,
		setBlending: he,
		setMaterial: F,
		setFlipSided: ge,
		setCullFace: _e,
		setLineWidth: ve,
		setPolygonOffset: L,
		setScissorTest: ye,
		activeTexture: be,
		bindTexture: xe,
		unbindTexture: R,
		compressedTexImage2D: Se,
		compressedTexImage3D: z,
		texImage2D: Oe,
		texImage3D: ke,
		updateUBOMapping: Me,
		uniformBlockBinding: Ne,
		texStorage2D: Ee,
		texStorage3D: De,
		texSubImage2D: B,
		texSubImage3D: Ce,
		compressedTexSubImage2D: we,
		compressedTexSubImage3D: Te,
		scissor: Ae,
		viewport: je,
		reset: Pe
	};
}
function yd(e, t, n, r, i, a, o) {
	let s = t.has("WEBGL_multisampled_render_to_texture") ? t.get("WEBGL_multisampled_render_to_texture") : null, c = typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent), l = new H(), u = /* @__PURE__ */ new WeakMap(), d, f = /* @__PURE__ */ new WeakMap(), p = !1;
	try {
		p = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
	} catch {}
	function m(e, t) {
		return p ? new OffscreenCanvas(e, t) : pe("canvas");
	}
	function h(e, t, n) {
		let r = 1, i = Se(e);
		if ((i.width > n || i.height > n) && (r = n / Math.max(i.width, i.height)), r < 1) if (typeof HTMLImageElement < "u" && e instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && e instanceof ImageBitmap || typeof VideoFrame < "u" && e instanceof VideoFrame) {
			let n = Math.floor(r * i.width), a = Math.floor(r * i.height);
			d === void 0 && (d = m(n, a));
			let o = t ? m(n, a) : d;
			return o.width = n, o.height = a, o.getContext("2d").drawImage(e, 0, 0, n, a), F("WebGLRenderer: Texture has been resized from (" + i.width + "x" + i.height + ") to (" + n + "x" + a + ")."), o;
		} else return "data" in e && F("WebGLRenderer: Image in DataTexture is too big (" + i.width + "x" + i.height + ")."), e;
		return e;
	}
	function g(e) {
		return e.generateMipmaps;
	}
	function _(t) {
		e.generateMipmap(t);
	}
	function v(t) {
		return t.isWebGLCubeRenderTarget ? e.TEXTURE_CUBE_MAP : t.isWebGL3DRenderTarget ? e.TEXTURE_3D : t.isWebGLArrayRenderTarget || t.isCompressedArrayTexture ? e.TEXTURE_2D_ARRAY : e.TEXTURE_2D;
	}
	function y(n, r, i, a, o = !1) {
		if (n !== null) {
			if (e[n] !== void 0) return e[n];
			F("WebGLRenderer: Attempt to use non-existing WebGL internal format '" + n + "'");
		}
		let s = r;
		if (r === e.RED && (i === e.FLOAT && (s = e.R32F), i === e.HALF_FLOAT && (s = e.R16F), i === e.UNSIGNED_BYTE && (s = e.R8)), r === e.RED_INTEGER && (i === e.UNSIGNED_BYTE && (s = e.R8UI), i === e.UNSIGNED_SHORT && (s = e.R16UI), i === e.UNSIGNED_INT && (s = e.R32UI), i === e.BYTE && (s = e.R8I), i === e.SHORT && (s = e.R16I), i === e.INT && (s = e.R32I)), r === e.RG && (i === e.FLOAT && (s = e.RG32F), i === e.HALF_FLOAT && (s = e.RG16F), i === e.UNSIGNED_BYTE && (s = e.RG8)), r === e.RG_INTEGER && (i === e.UNSIGNED_BYTE && (s = e.RG8UI), i === e.UNSIGNED_SHORT && (s = e.RG16UI), i === e.UNSIGNED_INT && (s = e.RG32UI), i === e.BYTE && (s = e.RG8I), i === e.SHORT && (s = e.RG16I), i === e.INT && (s = e.RG32I)), r === e.RGB_INTEGER && (i === e.UNSIGNED_BYTE && (s = e.RGB8UI), i === e.UNSIGNED_SHORT && (s = e.RGB16UI), i === e.UNSIGNED_INT && (s = e.RGB32UI), i === e.BYTE && (s = e.RGB8I), i === e.SHORT && (s = e.RGB16I), i === e.INT && (s = e.RGB32I)), r === e.RGBA_INTEGER && (i === e.UNSIGNED_BYTE && (s = e.RGBA8UI), i === e.UNSIGNED_SHORT && (s = e.RGBA16UI), i === e.UNSIGNED_INT && (s = e.RGBA32UI), i === e.BYTE && (s = e.RGBA8I), i === e.SHORT && (s = e.RGBA16I), i === e.INT && (s = e.RGBA32I)), r === e.RGB && (i === e.UNSIGNED_INT_5_9_9_9_REV && (s = e.RGB9_E5), i === e.UNSIGNED_INT_10F_11F_11F_REV && (s = e.R11F_G11F_B10F)), r === e.RGBA) {
			let t = o ? Tr : G.getTransfer(a);
			i === e.FLOAT && (s = e.RGBA32F), i === e.HALF_FLOAT && (s = e.RGBA16F), i === e.UNSIGNED_BYTE && (s = t === "srgb" ? e.SRGB8_ALPHA8 : e.RGBA8), i === e.UNSIGNED_SHORT_4_4_4_4 && (s = e.RGBA4), i === e.UNSIGNED_SHORT_5_5_5_1 && (s = e.RGB5_A1);
		}
		return (s === e.R16F || s === e.R32F || s === e.RG16F || s === e.RG32F || s === e.RGBA16F || s === e.RGBA32F) && t.get("EXT_color_buffer_float"), s;
	}
	function b(t, n) {
		let r;
		return t ? n === null || n === 1014 || n === 1020 ? r = e.DEPTH24_STENCIL8 : n === 1015 ? r = e.DEPTH32F_STENCIL8 : n === 1012 && (r = e.DEPTH24_STENCIL8, F("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : n === null || n === 1014 || n === 1020 ? r = e.DEPTH_COMPONENT24 : n === 1015 ? r = e.DEPTH_COMPONENT32F : n === 1012 && (r = e.DEPTH_COMPONENT16), r;
	}
	function x(e, t) {
		return g(e) === !0 || e.isFramebufferTexture && e.minFilter !== 1003 && e.minFilter !== 1006 ? Math.log2(Math.max(t.width, t.height)) + 1 : e.mipmaps !== void 0 && e.mipmaps.length > 0 ? e.mipmaps.length : e.isCompressedTexture && Array.isArray(e.image) ? t.mipmaps.length : 1;
	}
	function S(e) {
		let t = e.target;
		t.removeEventListener("dispose", S), w(t), t.isVideoTexture && u.delete(t);
	}
	function C(e) {
		let t = e.target;
		t.removeEventListener("dispose", C), E(t);
	}
	function w(e) {
		let t = r.get(e);
		if (t.__webglInit === void 0) return;
		let n = e.source, i = f.get(n);
		if (i) {
			let r = i[t.__cacheKey];
			r.usedTimes--, r.usedTimes === 0 && T(e), Object.keys(i).length === 0 && f.delete(n);
		}
		r.remove(e);
	}
	function T(t) {
		let n = r.get(t);
		e.deleteTexture(n.__webglTexture);
		let i = t.source, a = f.get(i);
		delete a[n.__cacheKey], o.memory.textures--;
	}
	function E(t) {
		let n = r.get(t);
		if (t.depthTexture && (t.depthTexture.dispose(), r.remove(t.depthTexture)), t.isWebGLCubeRenderTarget) for (let t = 0; t < 6; t++) {
			if (Array.isArray(n.__webglFramebuffer[t])) for (let r = 0; r < n.__webglFramebuffer[t].length; r++) e.deleteFramebuffer(n.__webglFramebuffer[t][r]);
			else e.deleteFramebuffer(n.__webglFramebuffer[t]);
			n.__webglDepthbuffer && e.deleteRenderbuffer(n.__webglDepthbuffer[t]);
		}
		else {
			if (Array.isArray(n.__webglFramebuffer)) for (let t = 0; t < n.__webglFramebuffer.length; t++) e.deleteFramebuffer(n.__webglFramebuffer[t]);
			else e.deleteFramebuffer(n.__webglFramebuffer);
			if (n.__webglDepthbuffer && e.deleteRenderbuffer(n.__webglDepthbuffer), n.__webglMultisampledFramebuffer && e.deleteFramebuffer(n.__webglMultisampledFramebuffer), n.__webglColorRenderbuffer) for (let t = 0; t < n.__webglColorRenderbuffer.length; t++) n.__webglColorRenderbuffer[t] && e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);
			n.__webglDepthRenderbuffer && e.deleteRenderbuffer(n.__webglDepthRenderbuffer);
		}
		let i = t.textures;
		for (let t = 0, n = i.length; t < n; t++) {
			let n = r.get(i[t]);
			n.__webglTexture && (e.deleteTexture(n.__webglTexture), o.memory.textures--), r.remove(i[t]);
		}
		r.remove(t);
	}
	let D = 0;
	function O() {
		D = 0;
	}
	function k() {
		let e = D;
		return e >= i.maxTextures && F("WebGLTextures: Trying to use " + e + " texture units while this GPU supports only " + i.maxTextures), D += 1, e;
	}
	function A(e) {
		let t = [];
		return t.push(e.wrapS), t.push(e.wrapT), t.push(e.wrapR || 0), t.push(e.magFilter), t.push(e.minFilter), t.push(e.anisotropy), t.push(e.internalFormat), t.push(e.format), t.push(e.type), t.push(e.generateMipmaps), t.push(e.premultiplyAlpha), t.push(e.flipY), t.push(e.unpackAlignment), t.push(e.colorSpace), t.join();
	}
	function ee(t, i) {
		let a = r.get(t);
		if (t.isVideoTexture && xe(t), t.isRenderTargetTexture === !1 && t.isExternalTexture !== !0 && t.version > 0 && a.__version !== t.version) {
			let e = t.image;
			if (e === null) F("WebGLRenderer: Texture marked for update but no image data found.");
			else if (e.complete === !1) F("WebGLRenderer: Texture marked for update but image is incomplete");
			else {
				ce(a, t, i);
				return;
			}
		} else t.isExternalTexture && (a.__webglTexture = t.sourceTexture ? t.sourceTexture : null);
		n.bindTexture(e.TEXTURE_2D, a.__webglTexture, e.TEXTURE0 + i);
	}
	function te(t, i) {
		let a = r.get(t);
		if (t.isRenderTargetTexture === !1 && t.version > 0 && a.__version !== t.version) {
			ce(a, t, i);
			return;
		}
		t.isExternalTexture && (a.__webglTexture = t.sourceTexture ? t.sourceTexture : null), n.bindTexture(e.TEXTURE_2D_ARRAY, a.__webglTexture, e.TEXTURE0 + i);
	}
	function j(t, i) {
		let a = r.get(t);
		if (t.isRenderTargetTexture === !1 && t.version > 0 && a.__version !== t.version) {
			ce(a, t, i);
			return;
		}
		n.bindTexture(e.TEXTURE_3D, a.__webglTexture, e.TEXTURE0 + i);
	}
	function M(t, i) {
		let a = r.get(t);
		if (t.version > 0 && a.__version !== t.version) {
			le(a, t, i);
			return;
		}
		n.bindTexture(e.TEXTURE_CUBE_MAP, a.__webglTexture, e.TEXTURE0 + i);
	}
	let N = {
		[$t]: e.REPEAT,
		[en]: e.CLAMP_TO_EDGE,
		[tn]: e.MIRRORED_REPEAT
	}, ne = {
		[nn]: e.NEAREST,
		[rn]: e.NEAREST_MIPMAP_NEAREST,
		[an]: e.NEAREST_MIPMAP_LINEAR,
		[on]: e.LINEAR,
		[sn]: e.LINEAR_MIPMAP_NEAREST,
		[cn]: e.LINEAR_MIPMAP_LINEAR
	}, re = {
		512: e.NEVER,
		519: e.ALWAYS,
		513: e.LESS,
		515: e.LEQUAL,
		514: e.EQUAL,
		518: e.GEQUAL,
		516: e.GREATER,
		517: e.NOTEQUAL
	};
	function ie(n, a) {
		if (a.type === 1015 && t.has("OES_texture_float_linear") === !1 && (a.magFilter === 1006 || a.magFilter === 1007 || a.magFilter === 1005 || a.magFilter === 1008 || a.minFilter === 1006 || a.minFilter === 1007 || a.minFilter === 1005 || a.minFilter === 1008) && F("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."), e.texParameteri(n, e.TEXTURE_WRAP_S, N[a.wrapS]), e.texParameteri(n, e.TEXTURE_WRAP_T, N[a.wrapT]), (n === e.TEXTURE_3D || n === e.TEXTURE_2D_ARRAY) && e.texParameteri(n, e.TEXTURE_WRAP_R, N[a.wrapR]), e.texParameteri(n, e.TEXTURE_MAG_FILTER, ne[a.magFilter]), e.texParameteri(n, e.TEXTURE_MIN_FILTER, ne[a.minFilter]), a.compareFunction && (e.texParameteri(n, e.TEXTURE_COMPARE_MODE, e.COMPARE_REF_TO_TEXTURE), e.texParameteri(n, e.TEXTURE_COMPARE_FUNC, re[a.compareFunction])), t.has("EXT_texture_filter_anisotropic") === !0) {
			if (a.magFilter === 1003 || a.minFilter !== 1005 && a.minFilter !== 1008 || a.type === 1015 && t.has("OES_texture_float_linear") === !1) return;
			if (a.anisotropy > 1 || r.get(a).__currentAnisotropy) {
				let o = t.get("EXT_texture_filter_anisotropic");
				e.texParameterf(n, o.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(a.anisotropy, i.getMaxAnisotropy())), r.get(a).__currentAnisotropy = a.anisotropy;
			}
		}
	}
	function ae(t, n) {
		let r = !1;
		t.__webglInit === void 0 && (t.__webglInit = !0, n.addEventListener("dispose", S));
		let i = n.source, a = f.get(i);
		a === void 0 && (a = {}, f.set(i, a));
		let s = A(n);
		if (s !== t.__cacheKey) {
			a[s] === void 0 && (a[s] = {
				texture: e.createTexture(),
				usedTimes: 0
			}, o.memory.textures++, r = !0), a[s].usedTimes++;
			let i = a[t.__cacheKey];
			i !== void 0 && (a[t.__cacheKey].usedTimes--, i.usedTimes === 0 && T(n)), t.__cacheKey = s, t.__webglTexture = a[s].texture;
		}
		return r;
	}
	function oe(e, t, n) {
		return Math.floor(Math.floor(e / n) / t);
	}
	function se(t, r, i, a) {
		let o = t.updateRanges;
		if (o.length === 0) n.texSubImage2D(e.TEXTURE_2D, 0, 0, 0, r.width, r.height, i, a, r.data);
		else {
			o.sort((e, t) => e.start - t.start);
			let s = 0;
			for (let e = 1; e < o.length; e++) {
				let t = o[s], n = o[e], i = t.start + t.count, a = oe(n.start, r.width, 4), c = oe(t.start, r.width, 4);
				n.start <= i + 1 && a === c && oe(n.start + n.count - 1, r.width, 4) === a ? t.count = Math.max(t.count, n.start + n.count - t.start) : (++s, o[s] = n);
			}
			o.length = s + 1;
			let c = e.getParameter(e.UNPACK_ROW_LENGTH), l = e.getParameter(e.UNPACK_SKIP_PIXELS), u = e.getParameter(e.UNPACK_SKIP_ROWS);
			e.pixelStorei(e.UNPACK_ROW_LENGTH, r.width);
			for (let t = 0, s = o.length; t < s; t++) {
				let s = o[t], c = Math.floor(s.start / 4), l = Math.ceil(s.count / 4), u = c % r.width, d = Math.floor(c / r.width), f = l;
				e.pixelStorei(e.UNPACK_SKIP_PIXELS, u), e.pixelStorei(e.UNPACK_SKIP_ROWS, d), n.texSubImage2D(e.TEXTURE_2D, 0, u, d, f, 1, i, a, r.data);
			}
			t.clearUpdateRanges(), e.pixelStorei(e.UNPACK_ROW_LENGTH, c), e.pixelStorei(e.UNPACK_SKIP_PIXELS, l), e.pixelStorei(e.UNPACK_SKIP_ROWS, u);
		}
	}
	function ce(t, o, s) {
		let c = e.TEXTURE_2D;
		(o.isDataArrayTexture || o.isCompressedArrayTexture) && (c = e.TEXTURE_2D_ARRAY), o.isData3DTexture && (c = e.TEXTURE_3D);
		let l = ae(t, o), u = o.source;
		n.bindTexture(c, t.__webglTexture, e.TEXTURE0 + s);
		let d = r.get(u);
		if (u.version !== d.__version || l === !0) {
			n.activeTexture(e.TEXTURE0 + s);
			let t = G.getPrimaries(G.workingColorSpace), r = o.colorSpace === "" ? null : G.getPrimaries(o.colorSpace), f = o.colorSpace === "" || t === r ? e.NONE : e.BROWSER_DEFAULT_WEBGL;
			e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, o.flipY), e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, o.premultiplyAlpha), e.pixelStorei(e.UNPACK_ALIGNMENT, o.unpackAlignment), e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL, f);
			let p = h(o.image, !1, i.maxTextureSize);
			p = R(o, p);
			let m = a.convert(o.format, o.colorSpace), v = a.convert(o.type), S = y(o.internalFormat, m, v, o.colorSpace, o.isVideoTexture);
			ie(c, o);
			let C, w = o.mipmaps, T = o.isVideoTexture !== !0, E = d.__version === void 0 || l === !0, D = u.dataReady, O = x(o, p);
			if (o.isDepthTexture) S = b(o.format === En, o.type), E && (T ? n.texStorage2D(e.TEXTURE_2D, 1, S, p.width, p.height) : n.texImage2D(e.TEXTURE_2D, 0, S, p.width, p.height, 0, m, v, null));
			else if (o.isDataTexture) if (w.length > 0) {
				T && E && n.texStorage2D(e.TEXTURE_2D, O, S, w[0].width, w[0].height);
				for (let t = 0, r = w.length; t < r; t++) C = w[t], T ? D && n.texSubImage2D(e.TEXTURE_2D, t, 0, 0, C.width, C.height, m, v, C.data) : n.texImage2D(e.TEXTURE_2D, t, S, C.width, C.height, 0, m, v, C.data);
				o.generateMipmaps = !1;
			} else T ? (E && n.texStorage2D(e.TEXTURE_2D, O, S, p.width, p.height), D && se(o, p, m, v)) : n.texImage2D(e.TEXTURE_2D, 0, S, p.width, p.height, 0, m, v, p.data);
			else if (o.isCompressedTexture) if (o.isCompressedArrayTexture) {
				T && E && n.texStorage3D(e.TEXTURE_2D_ARRAY, O, S, w[0].width, w[0].height, p.depth);
				for (let t = 0, r = w.length; t < r; t++) if (C = w[t], o.format !== 1023) if (m !== null) if (T) {
					if (D) if (o.layerUpdates.size > 0) {
						let r = Xt(C.width, C.height, o.format, o.type);
						for (let i of o.layerUpdates) {
							let a = C.data.subarray(i * r / C.data.BYTES_PER_ELEMENT, (i + 1) * r / C.data.BYTES_PER_ELEMENT);
							n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY, t, 0, 0, i, C.width, C.height, 1, m, a);
						}
						o.clearLayerUpdates();
					} else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY, t, 0, 0, 0, C.width, C.height, p.depth, m, C.data);
				} else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY, t, S, C.width, C.height, p.depth, 0, C.data, 0, 0);
				else F("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
				else T ? D && n.texSubImage3D(e.TEXTURE_2D_ARRAY, t, 0, 0, 0, C.width, C.height, p.depth, m, v, C.data) : n.texImage3D(e.TEXTURE_2D_ARRAY, t, S, C.width, C.height, p.depth, 0, m, v, C.data);
			} else {
				T && E && n.texStorage2D(e.TEXTURE_2D, O, S, w[0].width, w[0].height);
				for (let t = 0, r = w.length; t < r; t++) C = w[t], o.format === 1023 ? T ? D && n.texSubImage2D(e.TEXTURE_2D, t, 0, 0, C.width, C.height, m, v, C.data) : n.texImage2D(e.TEXTURE_2D, t, S, C.width, C.height, 0, m, v, C.data) : m === null ? F("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : T ? D && n.compressedTexSubImage2D(e.TEXTURE_2D, t, 0, 0, C.width, C.height, m, C.data) : n.compressedTexImage2D(e.TEXTURE_2D, t, S, C.width, C.height, 0, C.data);
			}
			else if (o.isDataArrayTexture) if (T) {
				if (E && n.texStorage3D(e.TEXTURE_2D_ARRAY, O, S, p.width, p.height, p.depth), D) if (o.layerUpdates.size > 0) {
					let t = Xt(p.width, p.height, o.format, o.type);
					for (let r of o.layerUpdates) {
						let i = p.data.subarray(r * t / p.data.BYTES_PER_ELEMENT, (r + 1) * t / p.data.BYTES_PER_ELEMENT);
						n.texSubImage3D(e.TEXTURE_2D_ARRAY, 0, 0, 0, r, p.width, p.height, 1, m, v, i);
					}
					o.clearLayerUpdates();
				} else n.texSubImage3D(e.TEXTURE_2D_ARRAY, 0, 0, 0, 0, p.width, p.height, p.depth, m, v, p.data);
			} else n.texImage3D(e.TEXTURE_2D_ARRAY, 0, S, p.width, p.height, p.depth, 0, m, v, p.data);
			else if (o.isData3DTexture) T ? (E && n.texStorage3D(e.TEXTURE_3D, O, S, p.width, p.height, p.depth), D && n.texSubImage3D(e.TEXTURE_3D, 0, 0, 0, 0, p.width, p.height, p.depth, m, v, p.data)) : n.texImage3D(e.TEXTURE_3D, 0, S, p.width, p.height, p.depth, 0, m, v, p.data);
			else if (o.isFramebufferTexture) {
				if (E) if (T) n.texStorage2D(e.TEXTURE_2D, O, S, p.width, p.height);
				else {
					let t = p.width, r = p.height;
					for (let i = 0; i < O; i++) n.texImage2D(e.TEXTURE_2D, i, S, t, r, 0, m, v, null), t >>= 1, r >>= 1;
				}
			} else if (w.length > 0) {
				if (T && E) {
					let t = Se(w[0]);
					n.texStorage2D(e.TEXTURE_2D, O, S, t.width, t.height);
				}
				for (let t = 0, r = w.length; t < r; t++) C = w[t], T ? D && n.texSubImage2D(e.TEXTURE_2D, t, 0, 0, m, v, C) : n.texImage2D(e.TEXTURE_2D, t, S, m, v, C);
				o.generateMipmaps = !1;
			} else if (T) {
				if (E) {
					let t = Se(p);
					n.texStorage2D(e.TEXTURE_2D, O, S, t.width, t.height);
				}
				D && n.texSubImage2D(e.TEXTURE_2D, 0, 0, 0, m, v, p);
			} else n.texImage2D(e.TEXTURE_2D, 0, S, m, v, p);
			g(o) && _(c), d.__version = u.version, o.onUpdate && o.onUpdate(o);
		}
		t.__version = o.version;
	}
	function le(t, o, s) {
		if (o.image.length !== 6) return;
		let c = ae(t, o), l = o.source;
		n.bindTexture(e.TEXTURE_CUBE_MAP, t.__webglTexture, e.TEXTURE0 + s);
		let u = r.get(l);
		if (l.version !== u.__version || c === !0) {
			n.activeTexture(e.TEXTURE0 + s);
			let t = G.getPrimaries(G.workingColorSpace), r = o.colorSpace === "" ? null : G.getPrimaries(o.colorSpace), d = o.colorSpace === "" || t === r ? e.NONE : e.BROWSER_DEFAULT_WEBGL;
			e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, o.flipY), e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, o.premultiplyAlpha), e.pixelStorei(e.UNPACK_ALIGNMENT, o.unpackAlignment), e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL, d);
			let f = o.isCompressedTexture || o.image[0].isCompressedTexture, p = o.image[0] && o.image[0].isDataTexture, m = [];
			for (let e = 0; e < 6; e++) !f && !p ? m[e] = h(o.image[e], !0, i.maxCubemapSize) : m[e] = p ? o.image[e].image : o.image[e], m[e] = R(o, m[e]);
			let v = m[0], b = a.convert(o.format, o.colorSpace), S = a.convert(o.type), C = y(o.internalFormat, b, S, o.colorSpace), w = o.isVideoTexture !== !0, T = u.__version === void 0 || c === !0, E = l.dataReady, D = x(o, v);
			ie(e.TEXTURE_CUBE_MAP, o);
			let O;
			if (f) {
				w && T && n.texStorage2D(e.TEXTURE_CUBE_MAP, D, C, v.width, v.height);
				for (let t = 0; t < 6; t++) {
					O = m[t].mipmaps;
					for (let r = 0; r < O.length; r++) {
						let i = O[r];
						o.format === 1023 ? w ? E && n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, r, 0, 0, i.width, i.height, b, S, i.data) : n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, r, C, i.width, i.height, 0, b, S, i.data) : b === null ? F("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : w ? E && n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, r, 0, 0, i.width, i.height, b, i.data) : n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, r, C, i.width, i.height, 0, i.data);
					}
				}
			} else {
				if (O = o.mipmaps, w && T) {
					O.length > 0 && D++;
					let t = Se(m[0]);
					n.texStorage2D(e.TEXTURE_CUBE_MAP, D, C, t.width, t.height);
				}
				for (let t = 0; t < 6; t++) if (p) {
					w ? E && n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, 0, 0, 0, m[t].width, m[t].height, b, S, m[t].data) : n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, 0, C, m[t].width, m[t].height, 0, b, S, m[t].data);
					for (let r = 0; r < O.length; r++) {
						let i = O[r].image[t].image;
						w ? E && n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, r + 1, 0, 0, i.width, i.height, b, S, i.data) : n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, r + 1, C, i.width, i.height, 0, b, S, i.data);
					}
				} else {
					w ? E && n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, 0, 0, 0, b, S, m[t]) : n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, 0, C, b, S, m[t]);
					for (let r = 0; r < O.length; r++) {
						let i = O[r];
						w ? E && n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, r + 1, 0, 0, b, S, i.image[t]) : n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X + t, r + 1, C, b, S, i.image[t]);
					}
				}
			}
			g(o) && _(e.TEXTURE_CUBE_MAP), u.__version = l.version, o.onUpdate && o.onUpdate(o);
		}
		t.__version = o.version;
	}
	function P(t, i, o, c, l, u) {
		let d = a.convert(o.format, o.colorSpace), f = a.convert(o.type), p = y(o.internalFormat, d, f, o.colorSpace), m = r.get(i), h = r.get(o);
		if (h.__renderTarget = i, !m.__hasExternalTextures) {
			let t = Math.max(1, i.width >> u), r = Math.max(1, i.height >> u);
			l === e.TEXTURE_3D || l === e.TEXTURE_2D_ARRAY ? n.texImage3D(l, u, p, t, r, i.depth, 0, d, f, null) : n.texImage2D(l, u, p, t, r, 0, d, f, null);
		}
		n.bindFramebuffer(e.FRAMEBUFFER, t), be(i) ? s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER, c, l, h.__webglTexture, 0, ye(i)) : (l === e.TEXTURE_2D || l >= e.TEXTURE_CUBE_MAP_POSITIVE_X && l <= e.TEXTURE_CUBE_MAP_NEGATIVE_Z) && e.framebufferTexture2D(e.FRAMEBUFFER, c, l, h.__webglTexture, u), n.bindFramebuffer(e.FRAMEBUFFER, null);
	}
	function ue(t, n, r) {
		if (e.bindRenderbuffer(e.RENDERBUFFER, t), n.depthBuffer) {
			let i = n.depthTexture, a = i && i.isDepthTexture ? i.type : null, o = b(n.stencilBuffer, a), c = n.stencilBuffer ? e.DEPTH_STENCIL_ATTACHMENT : e.DEPTH_ATTACHMENT, l = ye(n);
			be(n) ? s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER, l, o, n.width, n.height) : r ? e.renderbufferStorageMultisample(e.RENDERBUFFER, l, o, n.width, n.height) : e.renderbufferStorage(e.RENDERBUFFER, o, n.width, n.height), e.framebufferRenderbuffer(e.FRAMEBUFFER, c, e.RENDERBUFFER, t);
		} else {
			let t = n.textures;
			for (let i = 0; i < t.length; i++) {
				let o = t[i], c = a.convert(o.format, o.colorSpace), l = a.convert(o.type), u = y(o.internalFormat, c, l, o.colorSpace), d = ye(n);
				r && be(n) === !1 ? e.renderbufferStorageMultisample(e.RENDERBUFFER, d, u, n.width, n.height) : be(n) ? s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER, d, u, n.width, n.height) : e.renderbufferStorage(e.RENDERBUFFER, u, n.width, n.height);
			}
		}
		e.bindRenderbuffer(e.RENDERBUFFER, null);
	}
	function de(t, i) {
		if (i && i.isWebGLCubeRenderTarget) throw Error("Depth Texture with cube render targets is not supported");
		if (n.bindFramebuffer(e.FRAMEBUFFER, t), !(i.depthTexture && i.depthTexture.isDepthTexture)) throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
		let a = r.get(i.depthTexture);
		a.__renderTarget = i, (!a.__webglTexture || i.depthTexture.image.width !== i.width || i.depthTexture.image.height !== i.height) && (i.depthTexture.image.width = i.width, i.depthTexture.image.height = i.height, i.depthTexture.needsUpdate = !0), ee(i.depthTexture, 0);
		let o = a.__webglTexture, c = ye(i);
		if (i.depthTexture.format === 1026) be(i) ? s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER, e.DEPTH_ATTACHMENT, e.TEXTURE_2D, o, 0, c) : e.framebufferTexture2D(e.FRAMEBUFFER, e.DEPTH_ATTACHMENT, e.TEXTURE_2D, o, 0);
		else if (i.depthTexture.format === 1027) be(i) ? s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER, e.DEPTH_STENCIL_ATTACHMENT, e.TEXTURE_2D, o, 0, c) : e.framebufferTexture2D(e.FRAMEBUFFER, e.DEPTH_STENCIL_ATTACHMENT, e.TEXTURE_2D, o, 0);
		else throw Error("Unknown depthTexture format");
	}
	function fe(t) {
		let i = r.get(t), a = t.isWebGLCubeRenderTarget === !0;
		if (i.__boundDepthTexture !== t.depthTexture) {
			let e = t.depthTexture;
			if (i.__depthDisposeCallback && i.__depthDisposeCallback(), e) {
				let t = () => {
					delete i.__boundDepthTexture, delete i.__depthDisposeCallback, e.removeEventListener("dispose", t);
				};
				e.addEventListener("dispose", t), i.__depthDisposeCallback = t;
			}
			i.__boundDepthTexture = e;
		}
		if (t.depthTexture && !i.__autoAllocateDepthBuffer) {
			if (a) throw Error("target.depthTexture not supported in Cube render targets");
			let e = t.texture.mipmaps;
			e && e.length > 0 ? de(i.__webglFramebuffer[0], t) : de(i.__webglFramebuffer, t);
		} else if (a) {
			i.__webglDepthbuffer = [];
			for (let r = 0; r < 6; r++) if (n.bindFramebuffer(e.FRAMEBUFFER, i.__webglFramebuffer[r]), i.__webglDepthbuffer[r] === void 0) i.__webglDepthbuffer[r] = e.createRenderbuffer(), ue(i.__webglDepthbuffer[r], t, !1);
			else {
				let n = t.stencilBuffer ? e.DEPTH_STENCIL_ATTACHMENT : e.DEPTH_ATTACHMENT, a = i.__webglDepthbuffer[r];
				e.bindRenderbuffer(e.RENDERBUFFER, a), e.framebufferRenderbuffer(e.FRAMEBUFFER, n, e.RENDERBUFFER, a);
			}
		} else {
			let r = t.texture.mipmaps;
			if (r && r.length > 0 ? n.bindFramebuffer(e.FRAMEBUFFER, i.__webglFramebuffer[0]) : n.bindFramebuffer(e.FRAMEBUFFER, i.__webglFramebuffer), i.__webglDepthbuffer === void 0) i.__webglDepthbuffer = e.createRenderbuffer(), ue(i.__webglDepthbuffer, t, !1);
			else {
				let n = t.stencilBuffer ? e.DEPTH_STENCIL_ATTACHMENT : e.DEPTH_ATTACHMENT, r = i.__webglDepthbuffer;
				e.bindRenderbuffer(e.RENDERBUFFER, r), e.framebufferRenderbuffer(e.FRAMEBUFFER, n, e.RENDERBUFFER, r);
			}
		}
		n.bindFramebuffer(e.FRAMEBUFFER, null);
	}
	function me(t, n, i) {
		let a = r.get(t);
		n !== void 0 && P(a.__webglFramebuffer, t, t.texture, e.COLOR_ATTACHMENT0, e.TEXTURE_2D, 0), i !== void 0 && fe(t);
	}
	function he(t) {
		let i = t.texture, s = r.get(t), c = r.get(i);
		t.addEventListener("dispose", C);
		let l = t.textures, u = t.isWebGLCubeRenderTarget === !0, d = l.length > 1;
		if (d || (c.__webglTexture === void 0 && (c.__webglTexture = e.createTexture()), c.__version = i.version, o.memory.textures++), u) {
			s.__webglFramebuffer = [];
			for (let t = 0; t < 6; t++) if (i.mipmaps && i.mipmaps.length > 0) {
				s.__webglFramebuffer[t] = [];
				for (let n = 0; n < i.mipmaps.length; n++) s.__webglFramebuffer[t][n] = e.createFramebuffer();
			} else s.__webglFramebuffer[t] = e.createFramebuffer();
		} else {
			if (i.mipmaps && i.mipmaps.length > 0) {
				s.__webglFramebuffer = [];
				for (let t = 0; t < i.mipmaps.length; t++) s.__webglFramebuffer[t] = e.createFramebuffer();
			} else s.__webglFramebuffer = e.createFramebuffer();
			if (d) for (let t = 0, n = l.length; t < n; t++) {
				let n = r.get(l[t]);
				n.__webglTexture === void 0 && (n.__webglTexture = e.createTexture(), o.memory.textures++);
			}
			if (t.samples > 0 && be(t) === !1) {
				s.__webglMultisampledFramebuffer = e.createFramebuffer(), s.__webglColorRenderbuffer = [], n.bindFramebuffer(e.FRAMEBUFFER, s.__webglMultisampledFramebuffer);
				for (let n = 0; n < l.length; n++) {
					let r = l[n];
					s.__webglColorRenderbuffer[n] = e.createRenderbuffer(), e.bindRenderbuffer(e.RENDERBUFFER, s.__webglColorRenderbuffer[n]);
					let i = a.convert(r.format, r.colorSpace), o = a.convert(r.type), c = y(r.internalFormat, i, o, r.colorSpace, t.isXRRenderTarget === !0), u = ye(t);
					e.renderbufferStorageMultisample(e.RENDERBUFFER, u, c, t.width, t.height), e.framebufferRenderbuffer(e.FRAMEBUFFER, e.COLOR_ATTACHMENT0 + n, e.RENDERBUFFER, s.__webglColorRenderbuffer[n]);
				}
				e.bindRenderbuffer(e.RENDERBUFFER, null), t.depthBuffer && (s.__webglDepthRenderbuffer = e.createRenderbuffer(), ue(s.__webglDepthRenderbuffer, t, !0)), n.bindFramebuffer(e.FRAMEBUFFER, null);
			}
		}
		if (u) {
			n.bindTexture(e.TEXTURE_CUBE_MAP, c.__webglTexture), ie(e.TEXTURE_CUBE_MAP, i);
			for (let n = 0; n < 6; n++) if (i.mipmaps && i.mipmaps.length > 0) for (let r = 0; r < i.mipmaps.length; r++) P(s.__webglFramebuffer[n][r], t, i, e.COLOR_ATTACHMENT0, e.TEXTURE_CUBE_MAP_POSITIVE_X + n, r);
			else P(s.__webglFramebuffer[n], t, i, e.COLOR_ATTACHMENT0, e.TEXTURE_CUBE_MAP_POSITIVE_X + n, 0);
			g(i) && _(e.TEXTURE_CUBE_MAP), n.unbindTexture();
		} else if (d) {
			for (let i = 0, a = l.length; i < a; i++) {
				let a = l[i], o = r.get(a), c = e.TEXTURE_2D;
				(t.isWebGL3DRenderTarget || t.isWebGLArrayRenderTarget) && (c = t.isWebGL3DRenderTarget ? e.TEXTURE_3D : e.TEXTURE_2D_ARRAY), n.bindTexture(c, o.__webglTexture), ie(c, a), P(s.__webglFramebuffer, t, a, e.COLOR_ATTACHMENT0 + i, c, 0), g(a) && _(c);
			}
			n.unbindTexture();
		} else {
			let r = e.TEXTURE_2D;
			if ((t.isWebGL3DRenderTarget || t.isWebGLArrayRenderTarget) && (r = t.isWebGL3DRenderTarget ? e.TEXTURE_3D : e.TEXTURE_2D_ARRAY), n.bindTexture(r, c.__webglTexture), ie(r, i), i.mipmaps && i.mipmaps.length > 0) for (let n = 0; n < i.mipmaps.length; n++) P(s.__webglFramebuffer[n], t, i, e.COLOR_ATTACHMENT0, r, n);
			else P(s.__webglFramebuffer, t, i, e.COLOR_ATTACHMENT0, r, 0);
			g(i) && _(r), n.unbindTexture();
		}
		t.depthBuffer && fe(t);
	}
	function ge(e) {
		let t = e.textures;
		for (let i = 0, a = t.length; i < a; i++) {
			let a = t[i];
			if (g(a)) {
				let t = v(e), i = r.get(a).__webglTexture;
				n.bindTexture(t, i), _(t), n.unbindTexture();
			}
		}
	}
	let _e = [], ve = [];
	function L(t) {
		if (t.samples > 0) {
			if (be(t) === !1) {
				let i = t.textures, a = t.width, o = t.height, s = e.COLOR_BUFFER_BIT, l = t.stencilBuffer ? e.DEPTH_STENCIL_ATTACHMENT : e.DEPTH_ATTACHMENT, u = r.get(t), d = i.length > 1;
				if (d) for (let t = 0; t < i.length; t++) n.bindFramebuffer(e.FRAMEBUFFER, u.__webglMultisampledFramebuffer), e.framebufferRenderbuffer(e.FRAMEBUFFER, e.COLOR_ATTACHMENT0 + t, e.RENDERBUFFER, null), n.bindFramebuffer(e.FRAMEBUFFER, u.__webglFramebuffer), e.framebufferTexture2D(e.DRAW_FRAMEBUFFER, e.COLOR_ATTACHMENT0 + t, e.TEXTURE_2D, null, 0);
				n.bindFramebuffer(e.READ_FRAMEBUFFER, u.__webglMultisampledFramebuffer);
				let f = t.texture.mipmaps;
				f && f.length > 0 ? n.bindFramebuffer(e.DRAW_FRAMEBUFFER, u.__webglFramebuffer[0]) : n.bindFramebuffer(e.DRAW_FRAMEBUFFER, u.__webglFramebuffer);
				for (let n = 0; n < i.length; n++) {
					if (t.resolveDepthBuffer && (t.depthBuffer && (s |= e.DEPTH_BUFFER_BIT), t.stencilBuffer && t.resolveStencilBuffer && (s |= e.STENCIL_BUFFER_BIT)), d) {
						e.framebufferRenderbuffer(e.READ_FRAMEBUFFER, e.COLOR_ATTACHMENT0, e.RENDERBUFFER, u.__webglColorRenderbuffer[n]);
						let t = r.get(i[n]).__webglTexture;
						e.framebufferTexture2D(e.DRAW_FRAMEBUFFER, e.COLOR_ATTACHMENT0, e.TEXTURE_2D, t, 0);
					}
					e.blitFramebuffer(0, 0, a, o, 0, 0, a, o, s, e.NEAREST), c === !0 && (_e.length = 0, ve.length = 0, _e.push(e.COLOR_ATTACHMENT0 + n), t.depthBuffer && t.resolveDepthBuffer === !1 && (_e.push(l), ve.push(l), e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER, ve)), e.invalidateFramebuffer(e.READ_FRAMEBUFFER, _e));
				}
				if (n.bindFramebuffer(e.READ_FRAMEBUFFER, null), n.bindFramebuffer(e.DRAW_FRAMEBUFFER, null), d) for (let t = 0; t < i.length; t++) {
					n.bindFramebuffer(e.FRAMEBUFFER, u.__webglMultisampledFramebuffer), e.framebufferRenderbuffer(e.FRAMEBUFFER, e.COLOR_ATTACHMENT0 + t, e.RENDERBUFFER, u.__webglColorRenderbuffer[t]);
					let a = r.get(i[t]).__webglTexture;
					n.bindFramebuffer(e.FRAMEBUFFER, u.__webglFramebuffer), e.framebufferTexture2D(e.DRAW_FRAMEBUFFER, e.COLOR_ATTACHMENT0 + t, e.TEXTURE_2D, a, 0);
				}
				n.bindFramebuffer(e.DRAW_FRAMEBUFFER, u.__webglMultisampledFramebuffer);
			} else if (t.depthBuffer && t.resolveDepthBuffer === !1 && c) {
				let n = t.stencilBuffer ? e.DEPTH_STENCIL_ATTACHMENT : e.DEPTH_ATTACHMENT;
				e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER, [n]);
			}
		}
	}
	function ye(e) {
		return Math.min(i.maxSamples, e.samples);
	}
	function be(e) {
		let n = r.get(e);
		return e.samples > 0 && t.has("WEBGL_multisampled_render_to_texture") === !0 && n.__useRenderToTexture !== !1;
	}
	function xe(e) {
		let t = o.render.frame;
		u.get(e) !== t && (u.set(e, t), e.update());
	}
	function R(e, t) {
		let n = e.colorSpace, r = e.format, i = e.type;
		return e.isCompressedTexture === !0 || e.isVideoTexture === !0 || n !== "srgb-linear" && n !== "" && (G.getTransfer(n) === "srgb" ? (r !== 1023 || i !== 1009) && F("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : I("WebGLTextures: Unsupported texture color space:", n)), t;
	}
	function Se(e) {
		return typeof HTMLImageElement < "u" && e instanceof HTMLImageElement ? (l.width = e.naturalWidth || e.width, l.height = e.naturalHeight || e.height) : typeof VideoFrame < "u" && e instanceof VideoFrame ? (l.width = e.displayWidth, l.height = e.displayHeight) : (l.width = e.width, l.height = e.height), l;
	}
	this.allocateTextureUnit = k, this.resetTextureUnits = O, this.setTexture2D = ee, this.setTexture2DArray = te, this.setTexture3D = j, this.setTextureCube = M, this.rebindTextures = me, this.setupRenderTarget = he, this.updateRenderTargetMipmap = ge, this.updateMultisampleRenderTarget = L, this.setupDepthRenderbuffer = fe, this.setupFrameBufferTexture = P, this.useMultisampledRTT = be;
}
function bd(e, t) {
	function n(n, r = "") {
		let i, a = G.getTransfer(r);
		if (n === 1009) return e.UNSIGNED_BYTE;
		if (n === 1017) return e.UNSIGNED_SHORT_4_4_4_4;
		if (n === 1018) return e.UNSIGNED_SHORT_5_5_5_1;
		if (n === 35902) return e.UNSIGNED_INT_5_9_9_9_REV;
		if (n === 35899) return e.UNSIGNED_INT_10F_11F_11F_REV;
		if (n === 1010) return e.BYTE;
		if (n === 1011) return e.SHORT;
		if (n === 1012) return e.UNSIGNED_SHORT;
		if (n === 1013) return e.INT;
		if (n === 1014) return e.UNSIGNED_INT;
		if (n === 1015) return e.FLOAT;
		if (n === 1016) return e.HALF_FLOAT;
		if (n === 1021) return e.ALPHA;
		if (n === 1022) return e.RGB;
		if (n === 1023) return e.RGBA;
		if (n === 1026) return e.DEPTH_COMPONENT;
		if (n === 1027) return e.DEPTH_STENCIL;
		if (n === 1028) return e.RED;
		if (n === 1029) return e.RED_INTEGER;
		if (n === 1030) return e.RG;
		if (n === 1031) return e.RG_INTEGER;
		if (n === 1033) return e.RGBA_INTEGER;
		if (n === 33776 || n === 33777 || n === 33778 || n === 33779) if (a === "srgb") if (i = t.get("WEBGL_compressed_texture_s3tc_srgb"), i !== null) {
			if (n === 33776) return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;
			if (n === 33777) return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
			if (n === 33778) return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
			if (n === 33779) return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
		} else return null;
		else if (i = t.get("WEBGL_compressed_texture_s3tc"), i !== null) {
			if (n === 33776) return i.COMPRESSED_RGB_S3TC_DXT1_EXT;
			if (n === 33777) return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;
			if (n === 33778) return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;
			if (n === 33779) return i.COMPRESSED_RGBA_S3TC_DXT5_EXT;
		} else return null;
		if (n === 35840 || n === 35841 || n === 35842 || n === 35843) if (i = t.get("WEBGL_compressed_texture_pvrtc"), i !== null) {
			if (n === 35840) return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
			if (n === 35841) return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
			if (n === 35842) return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
			if (n === 35843) return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
		} else return null;
		if (n === 36196 || n === 37492 || n === 37496) if (i = t.get("WEBGL_compressed_texture_etc"), i !== null) {
			if (n === 36196 || n === 37492) return a === "srgb" ? i.COMPRESSED_SRGB8_ETC2 : i.COMPRESSED_RGB8_ETC2;
			if (n === 37496) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : i.COMPRESSED_RGBA8_ETC2_EAC;
		} else return null;
		if (n === 37808 || n === 37809 || n === 37810 || n === 37811 || n === 37812 || n === 37813 || n === 37814 || n === 37815 || n === 37816 || n === 37817 || n === 37818 || n === 37819 || n === 37820 || n === 37821) if (i = t.get("WEBGL_compressed_texture_astc"), i !== null) {
			if (n === 37808) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : i.COMPRESSED_RGBA_ASTC_4x4_KHR;
			if (n === 37809) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : i.COMPRESSED_RGBA_ASTC_5x4_KHR;
			if (n === 37810) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : i.COMPRESSED_RGBA_ASTC_5x5_KHR;
			if (n === 37811) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : i.COMPRESSED_RGBA_ASTC_6x5_KHR;
			if (n === 37812) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : i.COMPRESSED_RGBA_ASTC_6x6_KHR;
			if (n === 37813) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : i.COMPRESSED_RGBA_ASTC_8x5_KHR;
			if (n === 37814) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : i.COMPRESSED_RGBA_ASTC_8x6_KHR;
			if (n === 37815) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : i.COMPRESSED_RGBA_ASTC_8x8_KHR;
			if (n === 37816) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : i.COMPRESSED_RGBA_ASTC_10x5_KHR;
			if (n === 37817) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : i.COMPRESSED_RGBA_ASTC_10x6_KHR;
			if (n === 37818) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : i.COMPRESSED_RGBA_ASTC_10x8_KHR;
			if (n === 37819) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : i.COMPRESSED_RGBA_ASTC_10x10_KHR;
			if (n === 37820) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : i.COMPRESSED_RGBA_ASTC_12x10_KHR;
			if (n === 37821) return a === "srgb" ? i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : i.COMPRESSED_RGBA_ASTC_12x12_KHR;
		} else return null;
		if (n === 36492 || n === 36494 || n === 36495) if (i = t.get("EXT_texture_compression_bptc"), i !== null) {
			if (n === 36492) return a === "srgb" ? i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : i.COMPRESSED_RGBA_BPTC_UNORM_EXT;
			if (n === 36494) return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
			if (n === 36495) return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
		} else return null;
		if (n === 36283 || n === 36284 || n === 36285 || n === 36286) if (i = t.get("EXT_texture_compression_rgtc"), i !== null) {
			if (n === 36283) return i.COMPRESSED_RED_RGTC1_EXT;
			if (n === 36284) return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;
			if (n === 36285) return i.COMPRESSED_RED_GREEN_RGTC2_EXT;
			if (n === 36286) return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
		} else return null;
		return n === 1020 ? e.UNSIGNED_INT_24_8 : e[n] === void 0 ? null : e[n];
	}
	return { convert: n };
}
function xd(e, t) {
	function n(e, t) {
		e.matrixAutoUpdate === !0 && e.updateMatrix(), t.value.copy(e.matrix);
	}
	function r(t, n) {
		n.color.getRGB(t.fogColor.value, Ke(e)), n.isFog ? (t.fogNear.value = n.near, t.fogFar.value = n.far) : n.isFogExp2 && (t.fogDensity.value = n.density);
	}
	function i(e, t, n, r, i) {
		t.isMeshBasicMaterial || t.isMeshLambertMaterial ? a(e, t) : t.isMeshToonMaterial ? (a(e, t), d(e, t)) : t.isMeshPhongMaterial ? (a(e, t), u(e, t)) : t.isMeshStandardMaterial ? (a(e, t), f(e, t), t.isMeshPhysicalMaterial && p(e, t, i)) : t.isMeshMatcapMaterial ? (a(e, t), m(e, t)) : t.isMeshDepthMaterial ? a(e, t) : t.isMeshDistanceMaterial ? (a(e, t), h(e, t)) : t.isMeshNormalMaterial ? a(e, t) : t.isLineBasicMaterial ? (o(e, t), t.isLineDashedMaterial && s(e, t)) : t.isPointsMaterial ? c(e, t, n, r) : t.isSpriteMaterial ? l(e, t) : t.isShadowMaterial ? (e.color.value.copy(t.color), e.opacity.value = t.opacity) : t.isShaderMaterial && (t.uniformsNeedUpdate = !1);
	}
	function a(e, r) {
		e.opacity.value = r.opacity, r.color && e.diffuse.value.copy(r.color), r.emissive && e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity), r.map && (e.map.value = r.map, n(r.map, e.mapTransform)), r.alphaMap && (e.alphaMap.value = r.alphaMap, n(r.alphaMap, e.alphaMapTransform)), r.bumpMap && (e.bumpMap.value = r.bumpMap, n(r.bumpMap, e.bumpMapTransform), e.bumpScale.value = r.bumpScale, r.side === 1 && (e.bumpScale.value *= -1)), r.normalMap && (e.normalMap.value = r.normalMap, n(r.normalMap, e.normalMapTransform), e.normalScale.value.copy(r.normalScale), r.side === 1 && e.normalScale.value.negate()), r.displacementMap && (e.displacementMap.value = r.displacementMap, n(r.displacementMap, e.displacementMapTransform), e.displacementScale.value = r.displacementScale, e.displacementBias.value = r.displacementBias), r.emissiveMap && (e.emissiveMap.value = r.emissiveMap, n(r.emissiveMap, e.emissiveMapTransform)), r.specularMap && (e.specularMap.value = r.specularMap, n(r.specularMap, e.specularMapTransform)), r.alphaTest > 0 && (e.alphaTest.value = r.alphaTest);
		let i = t.get(r), a = i.envMap, o = i.envMapRotation;
		a && (e.envMap.value = a, bf.copy(o), bf.x *= -1, bf.y *= -1, bf.z *= -1, a.isCubeTexture && a.isRenderTargetTexture === !1 && (bf.y *= -1, bf.z *= -1), e.envMapRotation.value.setFromMatrix4(xf.makeRotationFromEuler(bf)), e.flipEnvMap.value = a.isCubeTexture && a.isRenderTargetTexture === !1 ? -1 : 1, e.reflectivity.value = r.reflectivity, e.ior.value = r.ior, e.refractionRatio.value = r.refractionRatio), r.lightMap && (e.lightMap.value = r.lightMap, e.lightMapIntensity.value = r.lightMapIntensity, n(r.lightMap, e.lightMapTransform)), r.aoMap && (e.aoMap.value = r.aoMap, e.aoMapIntensity.value = r.aoMapIntensity, n(r.aoMap, e.aoMapTransform));
	}
	function o(e, t) {
		e.diffuse.value.copy(t.color), e.opacity.value = t.opacity, t.map && (e.map.value = t.map, n(t.map, e.mapTransform));
	}
	function s(e, t) {
		e.dashSize.value = t.dashSize, e.totalSize.value = t.dashSize + t.gapSize, e.scale.value = t.scale;
	}
	function c(e, t, r, i) {
		e.diffuse.value.copy(t.color), e.opacity.value = t.opacity, e.size.value = t.size * r, e.scale.value = i * .5, t.map && (e.map.value = t.map, n(t.map, e.uvTransform)), t.alphaMap && (e.alphaMap.value = t.alphaMap, n(t.alphaMap, e.alphaMapTransform)), t.alphaTest > 0 && (e.alphaTest.value = t.alphaTest);
	}
	function l(e, t) {
		e.diffuse.value.copy(t.color), e.opacity.value = t.opacity, e.rotation.value = t.rotation, t.map && (e.map.value = t.map, n(t.map, e.mapTransform)), t.alphaMap && (e.alphaMap.value = t.alphaMap, n(t.alphaMap, e.alphaMapTransform)), t.alphaTest > 0 && (e.alphaTest.value = t.alphaTest);
	}
	function u(e, t) {
		e.specular.value.copy(t.specular), e.shininess.value = Math.max(t.shininess, 1e-4);
	}
	function d(e, t) {
		t.gradientMap && (e.gradientMap.value = t.gradientMap);
	}
	function f(e, t) {
		e.metalness.value = t.metalness, t.metalnessMap && (e.metalnessMap.value = t.metalnessMap, n(t.metalnessMap, e.metalnessMapTransform)), e.roughness.value = t.roughness, t.roughnessMap && (e.roughnessMap.value = t.roughnessMap, n(t.roughnessMap, e.roughnessMapTransform)), t.envMap && (e.envMapIntensity.value = t.envMapIntensity);
	}
	function p(e, t, r) {
		e.ior.value = t.ior, t.sheen > 0 && (e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen), e.sheenRoughness.value = t.sheenRoughness, t.sheenColorMap && (e.sheenColorMap.value = t.sheenColorMap, n(t.sheenColorMap, e.sheenColorMapTransform)), t.sheenRoughnessMap && (e.sheenRoughnessMap.value = t.sheenRoughnessMap, n(t.sheenRoughnessMap, e.sheenRoughnessMapTransform))), t.clearcoat > 0 && (e.clearcoat.value = t.clearcoat, e.clearcoatRoughness.value = t.clearcoatRoughness, t.clearcoatMap && (e.clearcoatMap.value = t.clearcoatMap, n(t.clearcoatMap, e.clearcoatMapTransform)), t.clearcoatRoughnessMap && (e.clearcoatRoughnessMap.value = t.clearcoatRoughnessMap, n(t.clearcoatRoughnessMap, e.clearcoatRoughnessMapTransform)), t.clearcoatNormalMap && (e.clearcoatNormalMap.value = t.clearcoatNormalMap, n(t.clearcoatNormalMap, e.clearcoatNormalMapTransform), e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale), t.side === 1 && e.clearcoatNormalScale.value.negate())), t.dispersion > 0 && (e.dispersion.value = t.dispersion), t.iridescence > 0 && (e.iridescence.value = t.iridescence, e.iridescenceIOR.value = t.iridescenceIOR, e.iridescenceThicknessMinimum.value = t.iridescenceThicknessRange[0], e.iridescenceThicknessMaximum.value = t.iridescenceThicknessRange[1], t.iridescenceMap && (e.iridescenceMap.value = t.iridescenceMap, n(t.iridescenceMap, e.iridescenceMapTransform)), t.iridescenceThicknessMap && (e.iridescenceThicknessMap.value = t.iridescenceThicknessMap, n(t.iridescenceThicknessMap, e.iridescenceThicknessMapTransform))), t.transmission > 0 && (e.transmission.value = t.transmission, e.transmissionSamplerMap.value = r.texture, e.transmissionSamplerSize.value.set(r.width, r.height), t.transmissionMap && (e.transmissionMap.value = t.transmissionMap, n(t.transmissionMap, e.transmissionMapTransform)), e.thickness.value = t.thickness, t.thicknessMap && (e.thicknessMap.value = t.thicknessMap, n(t.thicknessMap, e.thicknessMapTransform)), e.attenuationDistance.value = t.attenuationDistance, e.attenuationColor.value.copy(t.attenuationColor)), t.anisotropy > 0 && (e.anisotropyVector.value.set(t.anisotropy * Math.cos(t.anisotropyRotation), t.anisotropy * Math.sin(t.anisotropyRotation)), t.anisotropyMap && (e.anisotropyMap.value = t.anisotropyMap, n(t.anisotropyMap, e.anisotropyMapTransform))), e.specularIntensity.value = t.specularIntensity, e.specularColor.value.copy(t.specularColor), t.specularColorMap && (e.specularColorMap.value = t.specularColorMap, n(t.specularColorMap, e.specularColorMapTransform)), t.specularIntensityMap && (e.specularIntensityMap.value = t.specularIntensityMap, n(t.specularIntensityMap, e.specularIntensityMapTransform));
	}
	function m(e, t) {
		t.matcap && (e.matcap.value = t.matcap);
	}
	function h(e, n) {
		let r = t.get(n).light;
		e.referencePosition.value.setFromMatrixPosition(r.matrixWorld), e.nearDistance.value = r.shadow.camera.near, e.farDistance.value = r.shadow.camera.far;
	}
	return {
		refreshFogUniforms: r,
		refreshMaterialUniforms: i
	};
}
function Sd(e, t, n, r) {
	let i = {}, a = {}, o = [], s = e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);
	function c(e, t) {
		let n = t.program;
		r.uniformBlockBinding(e, n);
	}
	function l(e, n) {
		let o = i[e.id];
		o === void 0 && (m(e), o = u(e), i[e.id] = o, e.addEventListener("dispose", g));
		let s = n.program;
		r.updateUBOMapping(e, s);
		let c = t.render.frame;
		a[e.id] !== c && (f(e), a[e.id] = c);
	}
	function u(t) {
		let n = d();
		t.__bindingPointIndex = n;
		let r = e.createBuffer(), i = t.__size, a = t.usage;
		return e.bindBuffer(e.UNIFORM_BUFFER, r), e.bufferData(e.UNIFORM_BUFFER, i, a), e.bindBuffer(e.UNIFORM_BUFFER, null), e.bindBufferBase(e.UNIFORM_BUFFER, n, r), r;
	}
	function d() {
		for (let e = 0; e < s; e++) if (o.indexOf(e) === -1) return o.push(e), e;
		return I("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 0;
	}
	function f(t) {
		let n = i[t.id], r = t.uniforms, a = t.__cache;
		e.bindBuffer(e.UNIFORM_BUFFER, n);
		for (let t = 0, n = r.length; t < n; t++) {
			let n = Array.isArray(r[t]) ? r[t] : [r[t]];
			for (let r = 0, i = n.length; r < i; r++) {
				let i = n[r];
				if (p(i, t, r, a) === !0) {
					let t = i.__offset, n = Array.isArray(i.value) ? i.value : [i.value], r = 0;
					for (let a = 0; a < n.length; a++) {
						let o = n[a], s = h(o);
						typeof o == "number" || typeof o == "boolean" ? (i.__data[0] = o, e.bufferSubData(e.UNIFORM_BUFFER, t + r, i.__data)) : o.isMatrix3 ? (i.__data[0] = o.elements[0], i.__data[1] = o.elements[1], i.__data[2] = o.elements[2], i.__data[3] = 0, i.__data[4] = o.elements[3], i.__data[5] = o.elements[4], i.__data[6] = o.elements[5], i.__data[7] = 0, i.__data[8] = o.elements[6], i.__data[9] = o.elements[7], i.__data[10] = o.elements[8], i.__data[11] = 0) : (o.toArray(i.__data, r), r += s.storage / Float32Array.BYTES_PER_ELEMENT);
					}
					e.bufferSubData(e.UNIFORM_BUFFER, t, i.__data);
				}
			}
		}
		e.bindBuffer(e.UNIFORM_BUFFER, null);
	}
	function p(e, t, n, r) {
		let i = e.value, a = t + "_" + n;
		if (r[a] === void 0) return r[a] = typeof i == "number" || typeof i == "boolean" ? i : i.clone(), !0;
		{
			let e = r[a];
			if (typeof i == "number" || typeof i == "boolean") {
				if (e !== i) return r[a] = i, !0;
			} else if (e.equals(i) === !1) return e.copy(i), !0;
		}
		return !1;
	}
	function m(e) {
		let t = e.uniforms, n = 0;
		for (let e = 0, r = t.length; e < r; e++) {
			let r = Array.isArray(t[e]) ? t[e] : [t[e]];
			for (let e = 0, t = r.length; e < t; e++) {
				let t = r[e], i = Array.isArray(t.value) ? t.value : [t.value];
				for (let e = 0, r = i.length; e < r; e++) {
					let r = i[e], a = h(r), o = n % 16, s = o % a.boundary, c = o + s;
					n += s, c !== 0 && 16 - c < a.storage && (n += 16 - c), t.__data = new Float32Array(a.storage / Float32Array.BYTES_PER_ELEMENT), t.__offset = n, n += a.storage;
				}
			}
		}
		let r = n % 16;
		return r > 0 && (n += 16 - r), e.__size = n, e.__cache = {}, this;
	}
	function h(e) {
		let t = {
			boundary: 0,
			storage: 0
		};
		return typeof e == "number" || typeof e == "boolean" ? (t.boundary = 4, t.storage = 4) : e.isVector2 ? (t.boundary = 8, t.storage = 8) : e.isVector3 || e.isColor ? (t.boundary = 16, t.storage = 12) : e.isVector4 ? (t.boundary = 16, t.storage = 16) : e.isMatrix3 ? (t.boundary = 48, t.storage = 48) : e.isMatrix4 ? (t.boundary = 64, t.storage = 64) : e.isTexture ? F("WebGLRenderer: Texture samplers can not be part of an uniforms group.") : F("WebGLRenderer: Unsupported uniform value type.", e), t;
	}
	function g(t) {
		let n = t.target;
		n.removeEventListener("dispose", g);
		let r = o.indexOf(n.__bindingPointIndex);
		o.splice(r, 1), e.deleteBuffer(i[n.id]), delete i[n.id], delete a[n.id];
	}
	function _() {
		for (let t in i) e.deleteBuffer(i[t]);
		o = [], i = {}, a = {};
	}
	return {
		bind: c,
		update: l,
		dispose: _
	};
}
function Cd() {
	return Cf === null && (Cf = new Uo(Sf, 32, 32, kn, gn), Cf.minFilter = on, Cf.magFilter = on, Cf.wrapS = en, Cf.wrapT = en, Cf.generateMipmaps = !1, Cf.needsUpdate = !0), Cf;
}
var X, Z, wd, Td, Ed, Dd, Od, kd, Ad, jd, Md, Nd, Pd, Fd, Id, Ld, Rd, zd, Bd, Vd, Hd, Ud, Wd, Gd, Kd, qd, Jd, Yd, Xd, Zd, Qd, $d, ef, tf, nf, rf, af, of, sf, cf, lf, uf, df, ff, pf, mf, hf, gf, _f, vf, yf, bf, xf, Sf, Cf, wf, Tf = t((() => {
	yl(), X = {
		alphahash_fragment: "#ifdef USE_ALPHAHASH\n	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;\n#endif",
		alphahash_pars_fragment: "#ifdef USE_ALPHAHASH\n	const float ALPHA_HASH_SCALE = 0.05;\n	float hash2D( vec2 value ) {\n		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );\n	}\n	float hash3D( vec3 value ) {\n		return hash2D( vec2( hash2D( value.xy ), value.z ) );\n	}\n	float getAlphaHashThreshold( vec3 position ) {\n		float maxDeriv = max(\n			length( dFdx( position.xyz ) ),\n			length( dFdy( position.xyz ) )\n		);\n		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );\n		vec2 pixScales = vec2(\n			exp2( floor( log2( pixScale ) ) ),\n			exp2( ceil( log2( pixScale ) ) )\n		);\n		vec2 alpha = vec2(\n			hash3D( floor( pixScales.x * position.xyz ) ),\n			hash3D( floor( pixScales.y * position.xyz ) )\n		);\n		float lerpFactor = fract( log2( pixScale ) );\n		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;\n		float a = min( lerpFactor, 1.0 - lerpFactor );\n		vec3 cases = vec3(\n			x * x / ( 2.0 * a * ( 1.0 - a ) ),\n			( x - 0.5 * a ) / ( 1.0 - a ),\n			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )\n		);\n		float threshold = ( x < ( 1.0 - a ) )\n			? ( ( x < a ) ? cases.x : cases.y )\n			: cases.z;\n		return clamp( threshold , 1.0e-6, 1.0 );\n	}\n#endif",
		alphamap_fragment: "#ifdef USE_ALPHAMAP\n	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;\n#endif",
		alphamap_pars_fragment: "#ifdef USE_ALPHAMAP\n	uniform sampler2D alphaMap;\n#endif",
		alphatest_fragment: "#ifdef USE_ALPHATEST\n	#ifdef ALPHA_TO_COVERAGE\n	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );\n	if ( diffuseColor.a == 0.0 ) discard;\n	#else\n	if ( diffuseColor.a < alphaTest ) discard;\n	#endif\n#endif",
		alphatest_pars_fragment: "#ifdef USE_ALPHATEST\n	uniform float alphaTest;\n#endif",
		aomap_fragment: "#ifdef USE_AOMAP\n	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;\n	reflectedLight.indirectDiffuse *= ambientOcclusion;\n	#if defined( USE_CLEARCOAT ) \n		clearcoatSpecularIndirect *= ambientOcclusion;\n	#endif\n	#if defined( USE_SHEEN ) \n		sheenSpecularIndirect *= ambientOcclusion;\n	#endif\n	#if defined( USE_ENVMAP ) && defined( STANDARD )\n		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );\n		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );\n	#endif\n#endif",
		aomap_pars_fragment: "#ifdef USE_AOMAP\n	uniform sampler2D aoMap;\n	uniform float aoMapIntensity;\n#endif",
		batching_pars_vertex: "#ifdef USE_BATCHING\n	#if ! defined( GL_ANGLE_multi_draw )\n	#define gl_DrawID _gl_DrawID\n	uniform int _gl_DrawID;\n	#endif\n	uniform highp sampler2D batchingTexture;\n	uniform highp usampler2D batchingIdTexture;\n	mat4 getBatchingMatrix( const in float i ) {\n		int size = textureSize( batchingTexture, 0 ).x;\n		int j = int( i ) * 4;\n		int x = j % size;\n		int y = j / size;\n		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );\n		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );\n		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );\n		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );\n		return mat4( v1, v2, v3, v4 );\n	}\n	float getIndirectIndex( const in int i ) {\n		int size = textureSize( batchingIdTexture, 0 ).x;\n		int x = i % size;\n		int y = i / size;\n		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );\n	}\n#endif\n#ifdef USE_BATCHING_COLOR\n	uniform sampler2D batchingColorTexture;\n	vec3 getBatchingColor( const in float i ) {\n		int size = textureSize( batchingColorTexture, 0 ).x;\n		int j = int( i );\n		int x = j % size;\n		int y = j / size;\n		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;\n	}\n#endif",
		batching_vertex: "#ifdef USE_BATCHING\n	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );\n#endif",
		begin_vertex: "vec3 transformed = vec3( position );\n#ifdef USE_ALPHAHASH\n	vPosition = vec3( position );\n#endif",
		beginnormal_vertex: "vec3 objectNormal = vec3( normal );\n#ifdef USE_TANGENT\n	vec3 objectTangent = vec3( tangent.xyz );\n#endif",
		bsdfs: "float G_BlinnPhong_Implicit( ) {\n	return 0.25;\n}\nfloat D_BlinnPhong( const in float shininess, const in float dotNH ) {\n	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );\n}\nvec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {\n	vec3 halfDir = normalize( lightDir + viewDir );\n	float dotNH = saturate( dot( normal, halfDir ) );\n	float dotVH = saturate( dot( viewDir, halfDir ) );\n	vec3 F = F_Schlick( specularColor, 1.0, dotVH );\n	float G = G_BlinnPhong_Implicit( );\n	float D = D_BlinnPhong( shininess, dotNH );\n	return F * ( G * D );\n} // validated",
		iridescence_fragment: "#ifdef USE_IRIDESCENCE\n	const mat3 XYZ_TO_REC709 = mat3(\n		 3.2404542, -0.9692660,  0.0556434,\n		-1.5371385,  1.8760108, -0.2040259,\n		-0.4985314,  0.0415560,  1.0572252\n	);\n	vec3 Fresnel0ToIor( vec3 fresnel0 ) {\n		vec3 sqrtF0 = sqrt( fresnel0 );\n		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );\n	}\n	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {\n		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );\n	}\n	float IorToFresnel0( float transmittedIor, float incidentIor ) {\n		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));\n	}\n	vec3 evalSensitivity( float OPD, vec3 shift ) {\n		float phase = 2.0 * PI * OPD * 1.0e-9;\n		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );\n		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );\n		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );\n		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );\n		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );\n		xyz /= 1.0685e-7;\n		vec3 rgb = XYZ_TO_REC709 * xyz;\n		return rgb;\n	}\n	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {\n		vec3 I;\n		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );\n		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );\n		float cosTheta2Sq = 1.0 - sinTheta2Sq;\n		if ( cosTheta2Sq < 0.0 ) {\n			return vec3( 1.0 );\n		}\n		float cosTheta2 = sqrt( cosTheta2Sq );\n		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );\n		float R12 = F_Schlick( R0, 1.0, cosTheta1 );\n		float T121 = 1.0 - R12;\n		float phi12 = 0.0;\n		if ( iridescenceIOR < outsideIOR ) phi12 = PI;\n		float phi21 = PI - phi12;\n		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );\n		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );\n		vec3 phi23 = vec3( 0.0 );\n		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;\n		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;\n		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;\n		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;\n		vec3 phi = vec3( phi21 ) + phi23;\n		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );\n		vec3 r123 = sqrt( R123 );\n		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );\n		vec3 C0 = R12 + Rs;\n		I = C0;\n		vec3 Cm = Rs - T121;\n		for ( int m = 1; m <= 2; ++ m ) {\n			Cm *= r123;\n			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );\n			I += Cm * Sm;\n		}\n		return max( I, vec3( 0.0 ) );\n	}\n#endif",
		bumpmap_pars_fragment: "#ifdef USE_BUMPMAP\n	uniform sampler2D bumpMap;\n	uniform float bumpScale;\n	vec2 dHdxy_fwd() {\n		vec2 dSTdx = dFdx( vBumpMapUv );\n		vec2 dSTdy = dFdy( vBumpMapUv );\n		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;\n		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;\n		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;\n		return vec2( dBx, dBy );\n	}\n	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {\n		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );\n		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );\n		vec3 vN = surf_norm;\n		vec3 R1 = cross( vSigmaY, vN );\n		vec3 R2 = cross( vN, vSigmaX );\n		float fDet = dot( vSigmaX, R1 ) * faceDirection;\n		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );\n		return normalize( abs( fDet ) * surf_norm - vGrad );\n	}\n#endif",
		clipping_planes_fragment: "#if NUM_CLIPPING_PLANES > 0\n	vec4 plane;\n	#ifdef ALPHA_TO_COVERAGE\n		float distanceToPlane, distanceGradient;\n		float clipOpacity = 1.0;\n		#pragma unroll_loop_start\n		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {\n			plane = clippingPlanes[ i ];\n			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;\n			distanceGradient = fwidth( distanceToPlane ) / 2.0;\n			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );\n			if ( clipOpacity == 0.0 ) discard;\n		}\n		#pragma unroll_loop_end\n		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES\n			float unionClipOpacity = 1.0;\n			#pragma unroll_loop_start\n			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {\n				plane = clippingPlanes[ i ];\n				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;\n				distanceGradient = fwidth( distanceToPlane ) / 2.0;\n				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );\n			}\n			#pragma unroll_loop_end\n			clipOpacity *= 1.0 - unionClipOpacity;\n		#endif\n		diffuseColor.a *= clipOpacity;\n		if ( diffuseColor.a == 0.0 ) discard;\n	#else\n		#pragma unroll_loop_start\n		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {\n			plane = clippingPlanes[ i ];\n			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;\n		}\n		#pragma unroll_loop_end\n		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES\n			bool clipped = true;\n			#pragma unroll_loop_start\n			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {\n				plane = clippingPlanes[ i ];\n				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;\n			}\n			#pragma unroll_loop_end\n			if ( clipped ) discard;\n		#endif\n	#endif\n#endif",
		clipping_planes_pars_fragment: "#if NUM_CLIPPING_PLANES > 0\n	varying vec3 vClipPosition;\n	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];\n#endif",
		clipping_planes_pars_vertex: "#if NUM_CLIPPING_PLANES > 0\n	varying vec3 vClipPosition;\n#endif",
		clipping_planes_vertex: "#if NUM_CLIPPING_PLANES > 0\n	vClipPosition = - mvPosition.xyz;\n#endif",
		color_fragment: "#if defined( USE_COLOR_ALPHA )\n	diffuseColor *= vColor;\n#elif defined( USE_COLOR )\n	diffuseColor.rgb *= vColor;\n#endif",
		color_pars_fragment: "#if defined( USE_COLOR_ALPHA )\n	varying vec4 vColor;\n#elif defined( USE_COLOR )\n	varying vec3 vColor;\n#endif",
		color_pars_vertex: "#if defined( USE_COLOR_ALPHA )\n	varying vec4 vColor;\n#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )\n	varying vec3 vColor;\n#endif",
		color_vertex: "#if defined( USE_COLOR_ALPHA )\n	vColor = vec4( 1.0 );\n#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )\n	vColor = vec3( 1.0 );\n#endif\n#ifdef USE_COLOR\n	vColor *= color;\n#endif\n#ifdef USE_INSTANCING_COLOR\n	vColor.xyz *= instanceColor.xyz;\n#endif\n#ifdef USE_BATCHING_COLOR\n	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );\n	vColor.xyz *= batchingColor.xyz;\n#endif",
		common: "#define PI 3.141592653589793\n#define PI2 6.283185307179586\n#define PI_HALF 1.5707963267948966\n#define RECIPROCAL_PI 0.3183098861837907\n#define RECIPROCAL_PI2 0.15915494309189535\n#define EPSILON 1e-6\n#ifndef saturate\n#define saturate( a ) clamp( a, 0.0, 1.0 )\n#endif\n#define whiteComplement( a ) ( 1.0 - saturate( a ) )\nfloat pow2( const in float x ) { return x*x; }\nvec3 pow2( const in vec3 x ) { return x*x; }\nfloat pow3( const in float x ) { return x*x*x; }\nfloat pow4( const in float x ) { float x2 = x*x; return x2*x2; }\nfloat max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }\nfloat average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }\nhighp float rand( const in vec2 uv ) {\n	const highp float a = 12.9898, b = 78.233, c = 43758.5453;\n	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );\n	return fract( sin( sn ) * c );\n}\n#ifdef HIGH_PRECISION\n	float precisionSafeLength( vec3 v ) { return length( v ); }\n#else\n	float precisionSafeLength( vec3 v ) {\n		float maxComponent = max3( abs( v ) );\n		return length( v / maxComponent ) * maxComponent;\n	}\n#endif\nstruct IncidentLight {\n	vec3 color;\n	vec3 direction;\n	bool visible;\n};\nstruct ReflectedLight {\n	vec3 directDiffuse;\n	vec3 directSpecular;\n	vec3 indirectDiffuse;\n	vec3 indirectSpecular;\n};\n#ifdef USE_ALPHAHASH\n	varying vec3 vPosition;\n#endif\nvec3 transformDirection( in vec3 dir, in mat4 matrix ) {\n	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );\n}\nvec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {\n	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );\n}\nbool isPerspectiveMatrix( mat4 m ) {\n	return m[ 2 ][ 3 ] == - 1.0;\n}\nvec2 equirectUv( in vec3 dir ) {\n	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;\n	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;\n	return vec2( u, v );\n}\nvec3 BRDF_Lambert( const in vec3 diffuseColor ) {\n	return RECIPROCAL_PI * diffuseColor;\n}\nvec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {\n	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );\n	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );\n}\nfloat F_Schlick( const in float f0, const in float f90, const in float dotVH ) {\n	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );\n	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );\n} // validated",
		cube_uv_reflection_fragment: "#ifdef ENVMAP_TYPE_CUBE_UV\n	#define cubeUV_minMipLevel 4.0\n	#define cubeUV_minTileSize 16.0\n	float getFace( vec3 direction ) {\n		vec3 absDirection = abs( direction );\n		float face = - 1.0;\n		if ( absDirection.x > absDirection.z ) {\n			if ( absDirection.x > absDirection.y )\n				face = direction.x > 0.0 ? 0.0 : 3.0;\n			else\n				face = direction.y > 0.0 ? 1.0 : 4.0;\n		} else {\n			if ( absDirection.z > absDirection.y )\n				face = direction.z > 0.0 ? 2.0 : 5.0;\n			else\n				face = direction.y > 0.0 ? 1.0 : 4.0;\n		}\n		return face;\n	}\n	vec2 getUV( vec3 direction, float face ) {\n		vec2 uv;\n		if ( face == 0.0 ) {\n			uv = vec2( direction.z, direction.y ) / abs( direction.x );\n		} else if ( face == 1.0 ) {\n			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );\n		} else if ( face == 2.0 ) {\n			uv = vec2( - direction.x, direction.y ) / abs( direction.z );\n		} else if ( face == 3.0 ) {\n			uv = vec2( - direction.z, direction.y ) / abs( direction.x );\n		} else if ( face == 4.0 ) {\n			uv = vec2( - direction.x, direction.z ) / abs( direction.y );\n		} else {\n			uv = vec2( direction.x, direction.y ) / abs( direction.z );\n		}\n		return 0.5 * ( uv + 1.0 );\n	}\n	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {\n		float face = getFace( direction );\n		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );\n		mipInt = max( mipInt, cubeUV_minMipLevel );\n		float faceSize = exp2( mipInt );\n		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;\n		if ( face > 2.0 ) {\n			uv.y += faceSize;\n			face -= 3.0;\n		}\n		uv.x += face * faceSize;\n		uv.x += filterInt * 3.0 * cubeUV_minTileSize;\n		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );\n		uv.x *= CUBEUV_TEXEL_WIDTH;\n		uv.y *= CUBEUV_TEXEL_HEIGHT;\n		#ifdef texture2DGradEXT\n			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;\n		#else\n			return texture2D( envMap, uv ).rgb;\n		#endif\n	}\n	#define cubeUV_r0 1.0\n	#define cubeUV_m0 - 2.0\n	#define cubeUV_r1 0.8\n	#define cubeUV_m1 - 1.0\n	#define cubeUV_r4 0.4\n	#define cubeUV_m4 2.0\n	#define cubeUV_r5 0.305\n	#define cubeUV_m5 3.0\n	#define cubeUV_r6 0.21\n	#define cubeUV_m6 4.0\n	float roughnessToMip( float roughness ) {\n		float mip = 0.0;\n		if ( roughness >= cubeUV_r1 ) {\n			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;\n		} else if ( roughness >= cubeUV_r4 ) {\n			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;\n		} else if ( roughness >= cubeUV_r5 ) {\n			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;\n		} else if ( roughness >= cubeUV_r6 ) {\n			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;\n		} else {\n			mip = - 2.0 * log2( 1.16 * roughness );		}\n		return mip;\n	}\n	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {\n		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );\n		float mipF = fract( mip );\n		float mipInt = floor( mip );\n		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );\n		if ( mipF == 0.0 ) {\n			return vec4( color0, 1.0 );\n		} else {\n			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );\n			return vec4( mix( color0, color1, mipF ), 1.0 );\n		}\n	}\n#endif",
		defaultnormal_vertex: "vec3 transformedNormal = objectNormal;\n#ifdef USE_TANGENT\n	vec3 transformedTangent = objectTangent;\n#endif\n#ifdef USE_BATCHING\n	mat3 bm = mat3( batchingMatrix );\n	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );\n	transformedNormal = bm * transformedNormal;\n	#ifdef USE_TANGENT\n		transformedTangent = bm * transformedTangent;\n	#endif\n#endif\n#ifdef USE_INSTANCING\n	mat3 im = mat3( instanceMatrix );\n	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );\n	transformedNormal = im * transformedNormal;\n	#ifdef USE_TANGENT\n		transformedTangent = im * transformedTangent;\n	#endif\n#endif\ntransformedNormal = normalMatrix * transformedNormal;\n#ifdef FLIP_SIDED\n	transformedNormal = - transformedNormal;\n#endif\n#ifdef USE_TANGENT\n	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;\n	#ifdef FLIP_SIDED\n		transformedTangent = - transformedTangent;\n	#endif\n#endif",
		displacementmap_pars_vertex: "#ifdef USE_DISPLACEMENTMAP\n	uniform sampler2D displacementMap;\n	uniform float displacementScale;\n	uniform float displacementBias;\n#endif",
		displacementmap_vertex: "#ifdef USE_DISPLACEMENTMAP\n	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );\n#endif",
		emissivemap_fragment: "#ifdef USE_EMISSIVEMAP\n	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );\n	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE\n		emissiveColor = sRGBTransferEOTF( emissiveColor );\n	#endif\n	totalEmissiveRadiance *= emissiveColor.rgb;\n#endif",
		emissivemap_pars_fragment: "#ifdef USE_EMISSIVEMAP\n	uniform sampler2D emissiveMap;\n#endif",
		colorspace_fragment: "gl_FragColor = linearToOutputTexel( gl_FragColor );",
		colorspace_pars_fragment: "vec4 LinearTransferOETF( in vec4 value ) {\n	return value;\n}\nvec4 sRGBTransferEOTF( in vec4 value ) {\n	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );\n}\nvec4 sRGBTransferOETF( in vec4 value ) {\n	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );\n}",
		envmap_fragment: "#ifdef USE_ENVMAP\n	#ifdef ENV_WORLDPOS\n		vec3 cameraToFrag;\n		if ( isOrthographic ) {\n			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );\n		} else {\n			cameraToFrag = normalize( vWorldPosition - cameraPosition );\n		}\n		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n		#ifdef ENVMAP_MODE_REFLECTION\n			vec3 reflectVec = reflect( cameraToFrag, worldNormal );\n		#else\n			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );\n		#endif\n	#else\n		vec3 reflectVec = vReflect;\n	#endif\n	#ifdef ENVMAP_TYPE_CUBE\n		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );\n	#else\n		vec4 envColor = vec4( 0.0 );\n	#endif\n	#ifdef ENVMAP_BLENDING_MULTIPLY\n		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );\n	#elif defined( ENVMAP_BLENDING_MIX )\n		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );\n	#elif defined( ENVMAP_BLENDING_ADD )\n		outgoingLight += envColor.xyz * specularStrength * reflectivity;\n	#endif\n#endif",
		envmap_common_pars_fragment: "#ifdef USE_ENVMAP\n	uniform float envMapIntensity;\n	uniform float flipEnvMap;\n	uniform mat3 envMapRotation;\n	#ifdef ENVMAP_TYPE_CUBE\n		uniform samplerCube envMap;\n	#else\n		uniform sampler2D envMap;\n	#endif\n#endif",
		envmap_pars_fragment: "#ifdef USE_ENVMAP\n	uniform float reflectivity;\n	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )\n		#define ENV_WORLDPOS\n	#endif\n	#ifdef ENV_WORLDPOS\n		varying vec3 vWorldPosition;\n		uniform float refractionRatio;\n	#else\n		varying vec3 vReflect;\n	#endif\n#endif",
		envmap_pars_vertex: "#ifdef USE_ENVMAP\n	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )\n		#define ENV_WORLDPOS\n	#endif\n	#ifdef ENV_WORLDPOS\n		\n		varying vec3 vWorldPosition;\n	#else\n		varying vec3 vReflect;\n		uniform float refractionRatio;\n	#endif\n#endif",
		envmap_physical_pars_fragment: "#ifdef USE_ENVMAP\n	vec3 getIBLIrradiance( const in vec3 normal ) {\n		#ifdef ENVMAP_TYPE_CUBE_UV\n			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );\n			return PI * envMapColor.rgb * envMapIntensity;\n		#else\n			return vec3( 0.0 );\n		#endif\n	}\n	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {\n		#ifdef ENVMAP_TYPE_CUBE_UV\n			vec3 reflectVec = reflect( - viewDir, normal );\n			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );\n			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );\n			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );\n			return envMapColor.rgb * envMapIntensity;\n		#else\n			return vec3( 0.0 );\n		#endif\n	}\n	#ifdef USE_ANISOTROPY\n		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {\n			#ifdef ENVMAP_TYPE_CUBE_UV\n				vec3 bentNormal = cross( bitangent, viewDir );\n				bentNormal = normalize( cross( bentNormal, bitangent ) );\n				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );\n				return getIBLRadiance( viewDir, bentNormal, roughness );\n			#else\n				return vec3( 0.0 );\n			#endif\n		}\n	#endif\n#endif",
		envmap_vertex: "#ifdef USE_ENVMAP\n	#ifdef ENV_WORLDPOS\n		vWorldPosition = worldPosition.xyz;\n	#else\n		vec3 cameraToVertex;\n		if ( isOrthographic ) {\n			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );\n		} else {\n			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );\n		}\n		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );\n		#ifdef ENVMAP_MODE_REFLECTION\n			vReflect = reflect( cameraToVertex, worldNormal );\n		#else\n			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );\n		#endif\n	#endif\n#endif",
		fog_vertex: "#ifdef USE_FOG\n	vFogDepth = - mvPosition.z;\n#endif",
		fog_pars_vertex: "#ifdef USE_FOG\n	varying float vFogDepth;\n#endif",
		fog_fragment: "#ifdef USE_FOG\n	#ifdef FOG_EXP2\n		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );\n	#else\n		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );\n	#endif\n	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );\n#endif",
		fog_pars_fragment: "#ifdef USE_FOG\n	uniform vec3 fogColor;\n	varying float vFogDepth;\n	#ifdef FOG_EXP2\n		uniform float fogDensity;\n	#else\n		uniform float fogNear;\n		uniform float fogFar;\n	#endif\n#endif",
		gradientmap_pars_fragment: "#ifdef USE_GRADIENTMAP\n	uniform sampler2D gradientMap;\n#endif\nvec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {\n	float dotNL = dot( normal, lightDirection );\n	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );\n	#ifdef USE_GRADIENTMAP\n		return vec3( texture2D( gradientMap, coord ).r );\n	#else\n		vec2 fw = fwidth( coord ) * 0.5;\n		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );\n	#endif\n}",
		lightmap_pars_fragment: "#ifdef USE_LIGHTMAP\n	uniform sampler2D lightMap;\n	uniform float lightMapIntensity;\n#endif",
		lights_lambert_fragment: "LambertMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;\nmaterial.specularStrength = specularStrength;",
		lights_lambert_pars_fragment: "varying vec3 vViewPosition;\nstruct LambertMaterial {\n	vec3 diffuseColor;\n	float specularStrength;\n};\nvoid RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {\n	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n	vec3 irradiance = dotNL * directLight.color;\n	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {\n	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct				RE_Direct_Lambert\n#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert",
		lights_pars_begin: "uniform bool receiveShadow;\nuniform vec3 ambientLightColor;\n#if defined( USE_LIGHT_PROBES )\n	uniform vec3 lightProbe[ 9 ];\n#endif\nvec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {\n	float x = normal.x, y = normal.y, z = normal.z;\n	vec3 result = shCoefficients[ 0 ] * 0.886227;\n	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;\n	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;\n	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;\n	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;\n	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;\n	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );\n	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;\n	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );\n	return result;\n}\nvec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {\n	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );\n	return irradiance;\n}\nvec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {\n	vec3 irradiance = ambientLightColor;\n	return irradiance;\n}\nfloat getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {\n	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );\n	if ( cutoffDistance > 0.0 ) {\n		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );\n	}\n	return distanceFalloff;\n}\nfloat getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {\n	return smoothstep( coneCosine, penumbraCosine, angleCosine );\n}\n#if NUM_DIR_LIGHTS > 0\n	struct DirectionalLight {\n		vec3 direction;\n		vec3 color;\n	};\n	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];\n	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {\n		light.color = directionalLight.color;\n		light.direction = directionalLight.direction;\n		light.visible = true;\n	}\n#endif\n#if NUM_POINT_LIGHTS > 0\n	struct PointLight {\n		vec3 position;\n		vec3 color;\n		float distance;\n		float decay;\n	};\n	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];\n	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {\n		vec3 lVector = pointLight.position - geometryPosition;\n		light.direction = normalize( lVector );\n		float lightDistance = length( lVector );\n		light.color = pointLight.color;\n		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );\n		light.visible = ( light.color != vec3( 0.0 ) );\n	}\n#endif\n#if NUM_SPOT_LIGHTS > 0\n	struct SpotLight {\n		vec3 position;\n		vec3 direction;\n		vec3 color;\n		float distance;\n		float decay;\n		float coneCos;\n		float penumbraCos;\n	};\n	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];\n	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {\n		vec3 lVector = spotLight.position - geometryPosition;\n		light.direction = normalize( lVector );\n		float angleCos = dot( light.direction, spotLight.direction );\n		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );\n		if ( spotAttenuation > 0.0 ) {\n			float lightDistance = length( lVector );\n			light.color = spotLight.color * spotAttenuation;\n			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );\n			light.visible = ( light.color != vec3( 0.0 ) );\n		} else {\n			light.color = vec3( 0.0 );\n			light.visible = false;\n		}\n	}\n#endif\n#if NUM_RECT_AREA_LIGHTS > 0\n	struct RectAreaLight {\n		vec3 color;\n		vec3 position;\n		vec3 halfWidth;\n		vec3 halfHeight;\n	};\n	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;\n	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];\n#endif\n#if NUM_HEMI_LIGHTS > 0\n	struct HemisphereLight {\n		vec3 direction;\n		vec3 skyColor;\n		vec3 groundColor;\n	};\n	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];\n	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {\n		float dotNL = dot( normal, hemiLight.direction );\n		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;\n		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );\n		return irradiance;\n	}\n#endif",
		lights_toon_fragment: "ToonMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;",
		lights_toon_pars_fragment: "varying vec3 vViewPosition;\nstruct ToonMaterial {\n	vec3 diffuseColor;\n};\nvoid RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {\n	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;\n	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {\n	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct				RE_Direct_Toon\n#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon",
		lights_phong_fragment: "BlinnPhongMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;\nmaterial.specularColor = specular;\nmaterial.specularShininess = shininess;\nmaterial.specularStrength = specularStrength;",
		lights_phong_pars_fragment: "varying vec3 vViewPosition;\nstruct BlinnPhongMaterial {\n	vec3 diffuseColor;\n	vec3 specularColor;\n	float specularShininess;\n	float specularStrength;\n};\nvoid RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {\n	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n	vec3 irradiance = dotNL * directLight.color;\n	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;\n}\nvoid RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {\n	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct				RE_Direct_BlinnPhong\n#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong",
		lights_physical_fragment: "PhysicalMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );\nvec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );\nfloat geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );\nmaterial.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;\nmaterial.roughness = min( material.roughness, 1.0 );\n#ifdef IOR\n	material.ior = ior;\n	#ifdef USE_SPECULAR\n		float specularIntensityFactor = specularIntensity;\n		vec3 specularColorFactor = specularColor;\n		#ifdef USE_SPECULAR_COLORMAP\n			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;\n		#endif\n		#ifdef USE_SPECULAR_INTENSITYMAP\n			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;\n		#endif\n		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );\n	#else\n		float specularIntensityFactor = 1.0;\n		vec3 specularColorFactor = vec3( 1.0 );\n		material.specularF90 = 1.0;\n	#endif\n	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );\n#else\n	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );\n	material.specularF90 = 1.0;\n#endif\n#ifdef USE_CLEARCOAT\n	material.clearcoat = clearcoat;\n	material.clearcoatRoughness = clearcoatRoughness;\n	material.clearcoatF0 = vec3( 0.04 );\n	material.clearcoatF90 = 1.0;\n	#ifdef USE_CLEARCOATMAP\n		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;\n	#endif\n	#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;\n	#endif\n	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );\n	material.clearcoatRoughness += geometryRoughness;\n	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );\n#endif\n#ifdef USE_DISPERSION\n	material.dispersion = dispersion;\n#endif\n#ifdef USE_IRIDESCENCE\n	material.iridescence = iridescence;\n	material.iridescenceIOR = iridescenceIOR;\n	#ifdef USE_IRIDESCENCEMAP\n		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;\n	#endif\n	#ifdef USE_IRIDESCENCE_THICKNESSMAP\n		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;\n	#else\n		material.iridescenceThickness = iridescenceThicknessMaximum;\n	#endif\n#endif\n#ifdef USE_SHEEN\n	material.sheenColor = sheenColor;\n	#ifdef USE_SHEEN_COLORMAP\n		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;\n	#endif\n	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );\n	#ifdef USE_SHEEN_ROUGHNESSMAP\n		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;\n	#endif\n#endif\n#ifdef USE_ANISOTROPY\n	#ifdef USE_ANISOTROPYMAP\n		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );\n		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;\n		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;\n	#else\n		vec2 anisotropyV = anisotropyVector;\n	#endif\n	material.anisotropy = length( anisotropyV );\n	if( material.anisotropy == 0.0 ) {\n		anisotropyV = vec2( 1.0, 0.0 );\n	} else {\n		anisotropyV /= material.anisotropy;\n		material.anisotropy = saturate( material.anisotropy );\n	}\n	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );\n	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;\n	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;\n#endif",
		lights_physical_pars_fragment: "uniform sampler2D dfgLUT;\nstruct PhysicalMaterial {\n	vec3 diffuseColor;\n	float roughness;\n	vec3 specularColor;\n	float specularF90;\n	float dispersion;\n	#ifdef USE_CLEARCOAT\n		float clearcoat;\n		float clearcoatRoughness;\n		vec3 clearcoatF0;\n		float clearcoatF90;\n	#endif\n	#ifdef USE_IRIDESCENCE\n		float iridescence;\n		float iridescenceIOR;\n		float iridescenceThickness;\n		vec3 iridescenceFresnel;\n		vec3 iridescenceF0;\n	#endif\n	#ifdef USE_SHEEN\n		vec3 sheenColor;\n		float sheenRoughness;\n	#endif\n	#ifdef IOR\n		float ior;\n	#endif\n	#ifdef USE_TRANSMISSION\n		float transmission;\n		float transmissionAlpha;\n		float thickness;\n		float attenuationDistance;\n		vec3 attenuationColor;\n	#endif\n	#ifdef USE_ANISOTROPY\n		float anisotropy;\n		float alphaT;\n		vec3 anisotropyT;\n		vec3 anisotropyB;\n	#endif\n};\nvec3 clearcoatSpecularDirect = vec3( 0.0 );\nvec3 clearcoatSpecularIndirect = vec3( 0.0 );\nvec3 sheenSpecularDirect = vec3( 0.0 );\nvec3 sheenSpecularIndirect = vec3(0.0 );\nvec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {\n    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );\n    float x2 = x * x;\n    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );\n    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );\n}\nfloat V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {\n	float a2 = pow2( alpha );\n	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );\n	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );\n	return 0.5 / max( gv + gl, EPSILON );\n}\nfloat D_GGX( const in float alpha, const in float dotNH ) {\n	float a2 = pow2( alpha );\n	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;\n	return RECIPROCAL_PI * a2 / pow2( denom );\n}\n#ifdef USE_ANISOTROPY\n	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {\n		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );\n		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );\n		float v = 0.5 / ( gv + gl );\n		return saturate(v);\n	}\n	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {\n		float a2 = alphaT * alphaB;\n		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );\n		highp float v2 = dot( v, v );\n		float w2 = a2 / v2;\n		return RECIPROCAL_PI * a2 * pow2 ( w2 );\n	}\n#endif\n#ifdef USE_CLEARCOAT\n	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {\n		vec3 f0 = material.clearcoatF0;\n		float f90 = material.clearcoatF90;\n		float roughness = material.clearcoatRoughness;\n		float alpha = pow2( roughness );\n		vec3 halfDir = normalize( lightDir + viewDir );\n		float dotNL = saturate( dot( normal, lightDir ) );\n		float dotNV = saturate( dot( normal, viewDir ) );\n		float dotNH = saturate( dot( normal, halfDir ) );\n		float dotVH = saturate( dot( viewDir, halfDir ) );\n		vec3 F = F_Schlick( f0, f90, dotVH );\n		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );\n		float D = D_GGX( alpha, dotNH );\n		return F * ( V * D );\n	}\n#endif\nvec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {\n	vec3 f0 = material.specularColor;\n	float f90 = material.specularF90;\n	float roughness = material.roughness;\n	float alpha = pow2( roughness );\n	vec3 halfDir = normalize( lightDir + viewDir );\n	float dotNL = saturate( dot( normal, lightDir ) );\n	float dotNV = saturate( dot( normal, viewDir ) );\n	float dotNH = saturate( dot( normal, halfDir ) );\n	float dotVH = saturate( dot( viewDir, halfDir ) );\n	vec3 F = F_Schlick( f0, f90, dotVH );\n	#ifdef USE_IRIDESCENCE\n		F = mix( F, material.iridescenceFresnel, material.iridescence );\n	#endif\n	#ifdef USE_ANISOTROPY\n		float dotTL = dot( material.anisotropyT, lightDir );\n		float dotTV = dot( material.anisotropyT, viewDir );\n		float dotTH = dot( material.anisotropyT, halfDir );\n		float dotBL = dot( material.anisotropyB, lightDir );\n		float dotBV = dot( material.anisotropyB, viewDir );\n		float dotBH = dot( material.anisotropyB, halfDir );\n		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );\n		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );\n	#else\n		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );\n		float D = D_GGX( alpha, dotNH );\n	#endif\n	return F * ( V * D );\n}\nvec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {\n	const float LUT_SIZE = 64.0;\n	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;\n	const float LUT_BIAS = 0.5 / LUT_SIZE;\n	float dotNV = saturate( dot( N, V ) );\n	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );\n	uv = uv * LUT_SCALE + LUT_BIAS;\n	return uv;\n}\nfloat LTC_ClippedSphereFormFactor( const in vec3 f ) {\n	float l = length( f );\n	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );\n}\nvec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {\n	float x = dot( v1, v2 );\n	float y = abs( x );\n	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;\n	float b = 3.4175940 + ( 4.1616724 + y ) * y;\n	float v = a / b;\n	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;\n	return cross( v1, v2 ) * theta_sintheta;\n}\nvec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {\n	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];\n	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];\n	vec3 lightNormal = cross( v1, v2 );\n	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );\n	vec3 T1, T2;\n	T1 = normalize( V - N * dot( V, N ) );\n	T2 = - cross( N, T1 );\n	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );\n	vec3 coords[ 4 ];\n	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );\n	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );\n	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );\n	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );\n	coords[ 0 ] = normalize( coords[ 0 ] );\n	coords[ 1 ] = normalize( coords[ 1 ] );\n	coords[ 2 ] = normalize( coords[ 2 ] );\n	coords[ 3 ] = normalize( coords[ 3 ] );\n	vec3 vectorFormFactor = vec3( 0.0 );\n	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );\n	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );\n	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );\n	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );\n	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );\n	return vec3( result );\n}\n#if defined( USE_SHEEN )\nfloat D_Charlie( float roughness, float dotNH ) {\n	float alpha = pow2( roughness );\n	float invAlpha = 1.0 / alpha;\n	float cos2h = dotNH * dotNH;\n	float sin2h = max( 1.0 - cos2h, 0.0078125 );\n	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );\n}\nfloat V_Neubelt( float dotNV, float dotNL ) {\n	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );\n}\nvec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {\n	vec3 halfDir = normalize( lightDir + viewDir );\n	float dotNL = saturate( dot( normal, lightDir ) );\n	float dotNV = saturate( dot( normal, viewDir ) );\n	float dotNH = saturate( dot( normal, halfDir ) );\n	float D = D_Charlie( sheenRoughness, dotNH );\n	float V = V_Neubelt( dotNV, dotNL );\n	return sheenColor * ( D * V );\n}\n#endif\nfloat IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {\n	float dotNV = saturate( dot( normal, viewDir ) );\n	float r2 = roughness * roughness;\n	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;\n	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;\n	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );\n	return saturate( DG * RECIPROCAL_PI );\n}\nvec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {\n	float dotNV = saturate( dot( normal, viewDir ) );\n	vec2 uv = vec2( roughness, dotNV );\n	return texture2D( dfgLUT, uv ).rg;\n}\nvec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {\n	vec2 fab = DFGApprox( normal, viewDir, roughness );\n	return specularColor * fab.x + specularF90 * fab.y;\n}\n#ifdef USE_IRIDESCENCE\nvoid computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {\n#else\nvoid computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {\n#endif\n	vec2 fab = DFGApprox( normal, viewDir, roughness );\n	#ifdef USE_IRIDESCENCE\n		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );\n	#else\n		vec3 Fr = specularColor;\n	#endif\n	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;\n	float Ess = fab.x + fab.y;\n	float Ems = 1.0 - Ess;\n	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );\n	singleScatter += FssEss;\n	multiScatter += Fms * Ems;\n}\nvec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {\n	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );\n	float dotNL = saturate( dot( normal, lightDir ) );\n	float dotNV = saturate( dot( normal, viewDir ) );\n	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );\n	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );\n	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;\n	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;\n	float Ess_V = dfgV.x + dfgV.y;\n	float Ess_L = dfgL.x + dfgL.y;\n	float Ems_V = 1.0 - Ess_V;\n	float Ems_L = 1.0 - Ess_L;\n	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;\n	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );\n	float compensationFactor = Ems_V * Ems_L;\n	vec3 multiScatter = Fms * compensationFactor;\n	return singleScatter + multiScatter;\n}\n#if NUM_RECT_AREA_LIGHTS > 0\n	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n		vec3 normal = geometryNormal;\n		vec3 viewDir = geometryViewDir;\n		vec3 position = geometryPosition;\n		vec3 lightPos = rectAreaLight.position;\n		vec3 halfWidth = rectAreaLight.halfWidth;\n		vec3 halfHeight = rectAreaLight.halfHeight;\n		vec3 lightColor = rectAreaLight.color;\n		float roughness = material.roughness;\n		vec3 rectCoords[ 4 ];\n		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;\n		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;\n		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;\n		vec2 uv = LTC_Uv( normal, viewDir, roughness );\n		vec4 t1 = texture2D( ltc_1, uv );\n		vec4 t2 = texture2D( ltc_2, uv );\n		mat3 mInv = mat3(\n			vec3( t1.x, 0, t1.y ),\n			vec3(    0, 1,    0 ),\n			vec3( t1.z, 0, t1.w )\n		);\n		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );\n		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );\n		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );\n	}\n#endif\nvoid RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n	vec3 irradiance = dotNL * directLight.color;\n	#ifdef USE_CLEARCOAT\n		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );\n		vec3 ccIrradiance = dotNLcc * directLight.color;\n		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );\n	#endif\n	#ifdef USE_SHEEN\n		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );\n	#endif\n	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );\n	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {\n	#ifdef USE_CLEARCOAT\n		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );\n	#endif\n	#ifdef USE_SHEEN\n		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );\n	#endif\n	vec3 singleScattering = vec3( 0.0 );\n	vec3 multiScattering = vec3( 0.0 );\n	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;\n	#ifdef USE_IRIDESCENCE\n		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );\n	#else\n		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );\n	#endif\n	vec3 totalScattering = singleScattering + multiScattering;\n	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );\n	reflectedLight.indirectSpecular += radiance * singleScattering;\n	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;\n	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;\n}\n#define RE_Direct				RE_Direct_Physical\n#define RE_Direct_RectArea		RE_Direct_RectArea_Physical\n#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical\n#define RE_IndirectSpecular		RE_IndirectSpecular_Physical\nfloat computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {\n	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );\n}",
		lights_fragment_begin: "\nvec3 geometryPosition = - vViewPosition;\nvec3 geometryNormal = normal;\nvec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );\nvec3 geometryClearcoatNormal = vec3( 0.0 );\n#ifdef USE_CLEARCOAT\n	geometryClearcoatNormal = clearcoatNormal;\n#endif\n#ifdef USE_IRIDESCENCE\n	float dotNVi = saturate( dot( normal, geometryViewDir ) );\n	if ( material.iridescenceThickness == 0.0 ) {\n		material.iridescence = 0.0;\n	} else {\n		material.iridescence = saturate( material.iridescence );\n	}\n	if ( material.iridescence > 0.0 ) {\n		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );\n		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );\n	}\n#endif\nIncidentLight directLight;\n#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )\n	PointLight pointLight;\n	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0\n	PointLightShadow pointLightShadow;\n	#endif\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {\n		pointLight = pointLights[ i ];\n		getPointLightInfo( pointLight, geometryPosition, directLight );\n		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )\n		pointLightShadow = pointLightShadows[ i ];\n		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;\n		#endif\n		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n	}\n	#pragma unroll_loop_end\n#endif\n#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )\n	SpotLight spotLight;\n	vec4 spotColor;\n	vec3 spotLightCoord;\n	bool inSpotLightMap;\n	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0\n	SpotLightShadow spotLightShadow;\n	#endif\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {\n		spotLight = spotLights[ i ];\n		getSpotLightInfo( spotLight, geometryPosition, directLight );\n		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )\n		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX\n		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS\n		#else\n		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )\n		#endif\n		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )\n			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;\n			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );\n			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );\n			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;\n		#endif\n		#undef SPOT_LIGHT_MAP_INDEX\n		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n		spotLightShadow = spotLightShadows[ i ];\n		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;\n		#endif\n		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n	}\n	#pragma unroll_loop_end\n#endif\n#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )\n	DirectionalLight directionalLight;\n	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0\n	DirectionalLightShadow directionalLightShadow;\n	#endif\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {\n		directionalLight = directionalLights[ i ];\n		getDirectionalLightInfo( directionalLight, directLight );\n		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )\n		directionalLightShadow = directionalLightShadows[ i ];\n		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;\n		#endif\n		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n	}\n	#pragma unroll_loop_end\n#endif\n#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )\n	RectAreaLight rectAreaLight;\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {\n		rectAreaLight = rectAreaLights[ i ];\n		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n	}\n	#pragma unroll_loop_end\n#endif\n#if defined( RE_IndirectDiffuse )\n	vec3 iblIrradiance = vec3( 0.0 );\n	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );\n	#if defined( USE_LIGHT_PROBES )\n		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );\n	#endif\n	#if ( NUM_HEMI_LIGHTS > 0 )\n		#pragma unroll_loop_start\n		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {\n			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );\n		}\n		#pragma unroll_loop_end\n	#endif\n#endif\n#if defined( RE_IndirectSpecular )\n	vec3 radiance = vec3( 0.0 );\n	vec3 clearcoatRadiance = vec3( 0.0 );\n#endif",
		lights_fragment_maps: "#if defined( RE_IndirectDiffuse )\n	#ifdef USE_LIGHTMAP\n		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );\n		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;\n		irradiance += lightMapIrradiance;\n	#endif\n	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )\n		iblIrradiance += getIBLIrradiance( geometryNormal );\n	#endif\n#endif\n#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )\n	#ifdef USE_ANISOTROPY\n		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );\n	#else\n		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );\n	#endif\n	#ifdef USE_CLEARCOAT\n		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );\n	#endif\n#endif",
		lights_fragment_end: "#if defined( RE_IndirectDiffuse )\n	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n#endif\n#if defined( RE_IndirectSpecular )\n	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n#endif",
		logdepthbuf_fragment: "#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )\n	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;\n#endif",
		logdepthbuf_pars_fragment: "#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )\n	uniform float logDepthBufFC;\n	varying float vFragDepth;\n	varying float vIsPerspective;\n#endif",
		logdepthbuf_pars_vertex: "#ifdef USE_LOGARITHMIC_DEPTH_BUFFER\n	varying float vFragDepth;\n	varying float vIsPerspective;\n#endif",
		logdepthbuf_vertex: "#ifdef USE_LOGARITHMIC_DEPTH_BUFFER\n	vFragDepth = 1.0 + gl_Position.w;\n	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );\n#endif",
		map_fragment: "#ifdef USE_MAP\n	vec4 sampledDiffuseColor = texture2D( map, vMapUv );\n	#ifdef DECODE_VIDEO_TEXTURE\n		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );\n	#endif\n	diffuseColor *= sampledDiffuseColor;\n#endif",
		map_pars_fragment: "#ifdef USE_MAP\n	uniform sampler2D map;\n#endif",
		map_particle_fragment: "#if defined( USE_MAP ) || defined( USE_ALPHAMAP )\n	#if defined( USE_POINTS_UV )\n		vec2 uv = vUv;\n	#else\n		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;\n	#endif\n#endif\n#ifdef USE_MAP\n	diffuseColor *= texture2D( map, uv );\n#endif\n#ifdef USE_ALPHAMAP\n	diffuseColor.a *= texture2D( alphaMap, uv ).g;\n#endif",
		map_particle_pars_fragment: "#if defined( USE_POINTS_UV )\n	varying vec2 vUv;\n#else\n	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )\n		uniform mat3 uvTransform;\n	#endif\n#endif\n#ifdef USE_MAP\n	uniform sampler2D map;\n#endif\n#ifdef USE_ALPHAMAP\n	uniform sampler2D alphaMap;\n#endif",
		metalnessmap_fragment: "float metalnessFactor = metalness;\n#ifdef USE_METALNESSMAP\n	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );\n	metalnessFactor *= texelMetalness.b;\n#endif",
		metalnessmap_pars_fragment: "#ifdef USE_METALNESSMAP\n	uniform sampler2D metalnessMap;\n#endif",
		morphinstance_vertex: "#ifdef USE_INSTANCING_MORPH\n	float morphTargetInfluences[ MORPHTARGETS_COUNT ];\n	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;\n	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;\n	}\n#endif",
		morphcolor_vertex: "#if defined( USE_MORPHCOLORS )\n	vColor *= morphTargetBaseInfluence;\n	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n		#if defined( USE_COLOR_ALPHA )\n			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];\n		#elif defined( USE_COLOR )\n			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];\n		#endif\n	}\n#endif",
		morphnormal_vertex: "#ifdef USE_MORPHNORMALS\n	objectNormal *= morphTargetBaseInfluence;\n	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];\n	}\n#endif",
		morphtarget_pars_vertex: "#ifdef USE_MORPHTARGETS\n	#ifndef USE_INSTANCING_MORPH\n		uniform float morphTargetBaseInfluence;\n		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];\n	#endif\n	uniform sampler2DArray morphTargetsTexture;\n	uniform ivec2 morphTargetsTextureSize;\n	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {\n		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;\n		int y = texelIndex / morphTargetsTextureSize.x;\n		int x = texelIndex - y * morphTargetsTextureSize.x;\n		ivec3 morphUV = ivec3( x, y, morphTargetIndex );\n		return texelFetch( morphTargetsTexture, morphUV, 0 );\n	}\n#endif",
		morphtarget_vertex: "#ifdef USE_MORPHTARGETS\n	transformed *= morphTargetBaseInfluence;\n	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];\n	}\n#endif",
		normal_fragment_begin: "float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;\n#ifdef FLAT_SHADED\n	vec3 fdx = dFdx( vViewPosition );\n	vec3 fdy = dFdy( vViewPosition );\n	vec3 normal = normalize( cross( fdx, fdy ) );\n#else\n	vec3 normal = normalize( vNormal );\n	#ifdef DOUBLE_SIDED\n		normal *= faceDirection;\n	#endif\n#endif\n#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )\n	#ifdef USE_TANGENT\n		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );\n	#else\n		mat3 tbn = getTangentFrame( - vViewPosition, normal,\n		#if defined( USE_NORMALMAP )\n			vNormalMapUv\n		#elif defined( USE_CLEARCOAT_NORMALMAP )\n			vClearcoatNormalMapUv\n		#else\n			vUv\n		#endif\n		);\n	#endif\n	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )\n		tbn[0] *= faceDirection;\n		tbn[1] *= faceDirection;\n	#endif\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	#ifdef USE_TANGENT\n		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );\n	#else\n		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );\n	#endif\n	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )\n		tbn2[0] *= faceDirection;\n		tbn2[1] *= faceDirection;\n	#endif\n#endif\nvec3 nonPerturbedNormal = normal;",
		normal_fragment_maps: "#ifdef USE_NORMALMAP_OBJECTSPACE\n	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;\n	#ifdef FLIP_SIDED\n		normal = - normal;\n	#endif\n	#ifdef DOUBLE_SIDED\n		normal = normal * faceDirection;\n	#endif\n	normal = normalize( normalMatrix * normal );\n#elif defined( USE_NORMALMAP_TANGENTSPACE )\n	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;\n	mapN.xy *= normalScale;\n	normal = normalize( tbn * mapN );\n#elif defined( USE_BUMPMAP )\n	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );\n#endif",
		normal_pars_fragment: "#ifndef FLAT_SHADED\n	varying vec3 vNormal;\n	#ifdef USE_TANGENT\n		varying vec3 vTangent;\n		varying vec3 vBitangent;\n	#endif\n#endif",
		normal_pars_vertex: "#ifndef FLAT_SHADED\n	varying vec3 vNormal;\n	#ifdef USE_TANGENT\n		varying vec3 vTangent;\n		varying vec3 vBitangent;\n	#endif\n#endif",
		normal_vertex: "#ifndef FLAT_SHADED\n	vNormal = normalize( transformedNormal );\n	#ifdef USE_TANGENT\n		vTangent = normalize( transformedTangent );\n		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );\n	#endif\n#endif",
		normalmap_pars_fragment: "#ifdef USE_NORMALMAP\n	uniform sampler2D normalMap;\n	uniform vec2 normalScale;\n#endif\n#ifdef USE_NORMALMAP_OBJECTSPACE\n	uniform mat3 normalMatrix;\n#endif\n#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )\n	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {\n		vec3 q0 = dFdx( eye_pos.xyz );\n		vec3 q1 = dFdy( eye_pos.xyz );\n		vec2 st0 = dFdx( uv.st );\n		vec2 st1 = dFdy( uv.st );\n		vec3 N = surf_norm;\n		vec3 q1perp = cross( q1, N );\n		vec3 q0perp = cross( N, q0 );\n		vec3 T = q1perp * st0.x + q0perp * st1.x;\n		vec3 B = q1perp * st0.y + q0perp * st1.y;\n		float det = max( dot( T, T ), dot( B, B ) );\n		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );\n		return mat3( T * scale, B * scale, N );\n	}\n#endif",
		clearcoat_normal_fragment_begin: "#ifdef USE_CLEARCOAT\n	vec3 clearcoatNormal = nonPerturbedNormal;\n#endif",
		clearcoat_normal_fragment_maps: "#ifdef USE_CLEARCOAT_NORMALMAP\n	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;\n	clearcoatMapN.xy *= clearcoatNormalScale;\n	clearcoatNormal = normalize( tbn2 * clearcoatMapN );\n#endif",
		clearcoat_pars_fragment: "#ifdef USE_CLEARCOATMAP\n	uniform sampler2D clearcoatMap;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	uniform sampler2D clearcoatNormalMap;\n	uniform vec2 clearcoatNormalScale;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n	uniform sampler2D clearcoatRoughnessMap;\n#endif",
		iridescence_pars_fragment: "#ifdef USE_IRIDESCENCEMAP\n	uniform sampler2D iridescenceMap;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n	uniform sampler2D iridescenceThicknessMap;\n#endif",
		opaque_fragment: "#ifdef OPAQUE\ndiffuseColor.a = 1.0;\n#endif\n#ifdef USE_TRANSMISSION\ndiffuseColor.a *= material.transmissionAlpha;\n#endif\ngl_FragColor = vec4( outgoingLight, diffuseColor.a );",
		packing: "vec3 packNormalToRGB( const in vec3 normal ) {\n	return normalize( normal ) * 0.5 + 0.5;\n}\nvec3 unpackRGBToNormal( const in vec3 rgb ) {\n	return 2.0 * rgb.xyz - 1.0;\n}\nconst float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;\nconst float Inv255 = 1. / 255.;\nconst vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );\nconst vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );\nconst vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );\nconst vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );\nvec4 packDepthToRGBA( const in float v ) {\n	if( v <= 0.0 )\n		return vec4( 0., 0., 0., 0. );\n	if( v >= 1.0 )\n		return vec4( 1., 1., 1., 1. );\n	float vuf;\n	float af = modf( v * PackFactors.a, vuf );\n	float bf = modf( vuf * ShiftRight8, vuf );\n	float gf = modf( vuf * ShiftRight8, vuf );\n	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );\n}\nvec3 packDepthToRGB( const in float v ) {\n	if( v <= 0.0 )\n		return vec3( 0., 0., 0. );\n	if( v >= 1.0 )\n		return vec3( 1., 1., 1. );\n	float vuf;\n	float bf = modf( v * PackFactors.b, vuf );\n	float gf = modf( vuf * ShiftRight8, vuf );\n	return vec3( vuf * Inv255, gf * PackUpscale, bf );\n}\nvec2 packDepthToRG( const in float v ) {\n	if( v <= 0.0 )\n		return vec2( 0., 0. );\n	if( v >= 1.0 )\n		return vec2( 1., 1. );\n	float vuf;\n	float gf = modf( v * 256., vuf );\n	return vec2( vuf * Inv255, gf );\n}\nfloat unpackRGBAToDepth( const in vec4 v ) {\n	return dot( v, UnpackFactors4 );\n}\nfloat unpackRGBToDepth( const in vec3 v ) {\n	return dot( v, UnpackFactors3 );\n}\nfloat unpackRGToDepth( const in vec2 v ) {\n	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;\n}\nvec4 pack2HalfToRGBA( const in vec2 v ) {\n	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );\n	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );\n}\nvec2 unpackRGBATo2Half( const in vec4 v ) {\n	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );\n}\nfloat viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {\n	return ( viewZ + near ) / ( near - far );\n}\nfloat orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {\n	return depth * ( near - far ) - near;\n}\nfloat viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {\n	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );\n}\nfloat perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {\n	return ( near * far ) / ( ( far - near ) * depth - far );\n}",
		premultiplied_alpha_fragment: "#ifdef PREMULTIPLIED_ALPHA\n	gl_FragColor.rgb *= gl_FragColor.a;\n#endif",
		project_vertex: "vec4 mvPosition = vec4( transformed, 1.0 );\n#ifdef USE_BATCHING\n	mvPosition = batchingMatrix * mvPosition;\n#endif\n#ifdef USE_INSTANCING\n	mvPosition = instanceMatrix * mvPosition;\n#endif\nmvPosition = modelViewMatrix * mvPosition;\ngl_Position = projectionMatrix * mvPosition;",
		dithering_fragment: "#ifdef DITHERING\n	gl_FragColor.rgb = dithering( gl_FragColor.rgb );\n#endif",
		dithering_pars_fragment: "#ifdef DITHERING\n	vec3 dithering( vec3 color ) {\n		float grid_position = rand( gl_FragCoord.xy );\n		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );\n		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );\n		return color + dither_shift_RGB;\n	}\n#endif",
		roughnessmap_fragment: "float roughnessFactor = roughness;\n#ifdef USE_ROUGHNESSMAP\n	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );\n	roughnessFactor *= texelRoughness.g;\n#endif",
		roughnessmap_pars_fragment: "#ifdef USE_ROUGHNESSMAP\n	uniform sampler2D roughnessMap;\n#endif",
		shadowmap_pars_fragment: "#if NUM_SPOT_LIGHT_COORDS > 0\n	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];\n#endif\n#if NUM_SPOT_LIGHT_MAPS > 0\n	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];\n#endif\n#ifdef USE_SHADOWMAP\n	#if NUM_DIR_LIGHT_SHADOWS > 0\n		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];\n		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];\n		struct DirectionalLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n		};\n		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];\n	#endif\n	#if NUM_SPOT_LIGHT_SHADOWS > 0\n		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];\n		struct SpotLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n		};\n		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];\n	#endif\n	#if NUM_POINT_LIGHT_SHADOWS > 0\n		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];\n		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];\n		struct PointLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n			float shadowCameraNear;\n			float shadowCameraFar;\n		};\n		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];\n	#endif\n	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {\n		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );\n		#ifdef USE_REVERSED_DEPTH_BUFFER\n			return step( depth, compare );\n		#else\n			return step( compare, depth );\n		#endif\n	}\n	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {\n		return unpackRGBATo2Half( texture2D( shadow, uv ) );\n	}\n	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {\n		float occlusion = 1.0;\n		vec2 distribution = texture2DDistribution( shadow, uv );\n		#ifdef USE_REVERSED_DEPTH_BUFFER\n			float hard_shadow = step( distribution.x, compare );\n		#else\n			float hard_shadow = step( compare, distribution.x );\n		#endif\n		if ( hard_shadow != 1.0 ) {\n			float distance = compare - distribution.x;\n			float variance = max( 0.00000, distribution.y * distribution.y );\n			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );\n		}\n		return occlusion;\n	}\n	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {\n		float shadow = 1.0;\n		shadowCoord.xyz /= shadowCoord.w;\n		shadowCoord.z += shadowBias;\n		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;\n		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;\n		if ( frustumTest ) {\n		#if defined( SHADOWMAP_TYPE_PCF )\n			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;\n			float dx0 = - texelSize.x * shadowRadius;\n			float dy0 = - texelSize.y * shadowRadius;\n			float dx1 = + texelSize.x * shadowRadius;\n			float dy1 = + texelSize.y * shadowRadius;\n			float dx2 = dx0 / 2.0;\n			float dy2 = dy0 / 2.0;\n			float dx3 = dx1 / 2.0;\n			float dy3 = dy1 / 2.0;\n			shadow = (\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )\n			) * ( 1.0 / 17.0 );\n		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )\n			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;\n			float dx = texelSize.x;\n			float dy = texelSize.y;\n			vec2 uv = shadowCoord.xy;\n			vec2 f = fract( uv * shadowMapSize + 0.5 );\n			uv -= f * texelSize;\n			shadow = (\n				texture2DCompare( shadowMap, uv, shadowCoord.z ) +\n				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +\n				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),\n					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),\n					 f.x ) +\n				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),\n					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),\n					 f.x ) +\n				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),\n					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),\n					 f.y ) +\n				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),\n					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),\n					 f.y ) +\n				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),\n						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),\n						  f.x ),\n					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),\n						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),\n						  f.x ),\n					 f.y )\n			) * ( 1.0 / 9.0 );\n		#elif defined( SHADOWMAP_TYPE_VSM )\n			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );\n		#else\n			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );\n		#endif\n		}\n		return mix( 1.0, shadow, shadowIntensity );\n	}\n	vec2 cubeToUV( vec3 v, float texelSizeY ) {\n		vec3 absV = abs( v );\n		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );\n		absV *= scaleToCube;\n		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );\n		vec2 planar = v.xy;\n		float almostATexel = 1.5 * texelSizeY;\n		float almostOne = 1.0 - almostATexel;\n		if ( absV.z >= almostOne ) {\n			if ( v.z > 0.0 )\n				planar.x = 4.0 - v.x;\n		} else if ( absV.x >= almostOne ) {\n			float signX = sign( v.x );\n			planar.x = v.z * signX + 2.0 * signX;\n		} else if ( absV.y >= almostOne ) {\n			float signY = sign( v.y );\n			planar.x = v.x + 2.0 * signY + 2.0;\n			planar.y = v.z * signY - 2.0;\n		}\n		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );\n	}\n	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {\n		float shadow = 1.0;\n		vec3 lightToPosition = shadowCoord.xyz;\n		\n		float lightToPositionLength = length( lightToPosition );\n		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {\n			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;\n			vec3 bd3D = normalize( lightToPosition );\n			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );\n			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )\n				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;\n				shadow = (\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +\n					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )\n				) * ( 1.0 / 9.0 );\n			#else\n				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );\n			#endif\n		}\n		return mix( 1.0, shadow, shadowIntensity );\n	}\n#endif",
		shadowmap_pars_vertex: "#if NUM_SPOT_LIGHT_COORDS > 0\n	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];\n	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];\n#endif\n#ifdef USE_SHADOWMAP\n	#if NUM_DIR_LIGHT_SHADOWS > 0\n		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];\n		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];\n		struct DirectionalLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n		};\n		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];\n	#endif\n	#if NUM_SPOT_LIGHT_SHADOWS > 0\n		struct SpotLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n		};\n		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];\n	#endif\n	#if NUM_POINT_LIGHT_SHADOWS > 0\n		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];\n		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];\n		struct PointLightShadow {\n			float shadowIntensity;\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n			float shadowCameraNear;\n			float shadowCameraFar;\n		};\n		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];\n	#endif\n#endif",
		shadowmap_vertex: "#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )\n	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );\n	vec4 shadowWorldPosition;\n#endif\n#if defined( USE_SHADOWMAP )\n	#if NUM_DIR_LIGHT_SHADOWS > 0\n		#pragma unroll_loop_start\n		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {\n			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );\n			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;\n		}\n		#pragma unroll_loop_end\n	#endif\n	#if NUM_POINT_LIGHT_SHADOWS > 0\n		#pragma unroll_loop_start\n		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {\n			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );\n			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;\n		}\n		#pragma unroll_loop_end\n	#endif\n#endif\n#if NUM_SPOT_LIGHT_COORDS > 0\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {\n		shadowWorldPosition = worldPosition;\n		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;\n		#endif\n		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;\n	}\n	#pragma unroll_loop_end\n#endif",
		shadowmask_pars_fragment: "float getShadowMask() {\n	float shadow = 1.0;\n	#ifdef USE_SHADOWMAP\n	#if NUM_DIR_LIGHT_SHADOWS > 0\n	DirectionalLightShadow directionalLight;\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {\n		directionalLight = directionalLightShadows[ i ];\n		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;\n	}\n	#pragma unroll_loop_end\n	#endif\n	#if NUM_SPOT_LIGHT_SHADOWS > 0\n	SpotLightShadow spotLight;\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {\n		spotLight = spotLightShadows[ i ];\n		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;\n	}\n	#pragma unroll_loop_end\n	#endif\n	#if NUM_POINT_LIGHT_SHADOWS > 0\n	PointLightShadow pointLight;\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {\n		pointLight = pointLightShadows[ i ];\n		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;\n	}\n	#pragma unroll_loop_end\n	#endif\n	#endif\n	return shadow;\n}",
		skinbase_vertex: "#ifdef USE_SKINNING\n	mat4 boneMatX = getBoneMatrix( skinIndex.x );\n	mat4 boneMatY = getBoneMatrix( skinIndex.y );\n	mat4 boneMatZ = getBoneMatrix( skinIndex.z );\n	mat4 boneMatW = getBoneMatrix( skinIndex.w );\n#endif",
		skinning_pars_vertex: "#ifdef USE_SKINNING\n	uniform mat4 bindMatrix;\n	uniform mat4 bindMatrixInverse;\n	uniform highp sampler2D boneTexture;\n	mat4 getBoneMatrix( const in float i ) {\n		int size = textureSize( boneTexture, 0 ).x;\n		int j = int( i ) * 4;\n		int x = j % size;\n		int y = j / size;\n		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );\n		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );\n		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );\n		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );\n		return mat4( v1, v2, v3, v4 );\n	}\n#endif",
		skinning_vertex: "#ifdef USE_SKINNING\n	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );\n	vec4 skinned = vec4( 0.0 );\n	skinned += boneMatX * skinVertex * skinWeight.x;\n	skinned += boneMatY * skinVertex * skinWeight.y;\n	skinned += boneMatZ * skinVertex * skinWeight.z;\n	skinned += boneMatW * skinVertex * skinWeight.w;\n	transformed = ( bindMatrixInverse * skinned ).xyz;\n#endif",
		skinnormal_vertex: "#ifdef USE_SKINNING\n	mat4 skinMatrix = mat4( 0.0 );\n	skinMatrix += skinWeight.x * boneMatX;\n	skinMatrix += skinWeight.y * boneMatY;\n	skinMatrix += skinWeight.z * boneMatZ;\n	skinMatrix += skinWeight.w * boneMatW;\n	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;\n	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;\n	#ifdef USE_TANGENT\n		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;\n	#endif\n#endif",
		specularmap_fragment: "float specularStrength;\n#ifdef USE_SPECULARMAP\n	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );\n	specularStrength = texelSpecular.r;\n#else\n	specularStrength = 1.0;\n#endif",
		specularmap_pars_fragment: "#ifdef USE_SPECULARMAP\n	uniform sampler2D specularMap;\n#endif",
		tonemapping_fragment: "#if defined( TONE_MAPPING )\n	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );\n#endif",
		tonemapping_pars_fragment: "#ifndef saturate\n#define saturate( a ) clamp( a, 0.0, 1.0 )\n#endif\nuniform float toneMappingExposure;\nvec3 LinearToneMapping( vec3 color ) {\n	return saturate( toneMappingExposure * color );\n}\nvec3 ReinhardToneMapping( vec3 color ) {\n	color *= toneMappingExposure;\n	return saturate( color / ( vec3( 1.0 ) + color ) );\n}\nvec3 CineonToneMapping( vec3 color ) {\n	color *= toneMappingExposure;\n	color = max( vec3( 0.0 ), color - 0.004 );\n	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );\n}\nvec3 RRTAndODTFit( vec3 v ) {\n	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;\n	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;\n	return a / b;\n}\nvec3 ACESFilmicToneMapping( vec3 color ) {\n	const mat3 ACESInputMat = mat3(\n		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),\n		vec3( 0.04823, 0.01566, 0.83777 )\n	);\n	const mat3 ACESOutputMat = mat3(\n		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),\n		vec3( -0.07367, -0.00605,  1.07602 )\n	);\n	color *= toneMappingExposure / 0.6;\n	color = ACESInputMat * color;\n	color = RRTAndODTFit( color );\n	color = ACESOutputMat * color;\n	return saturate( color );\n}\nconst mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(\n	vec3( 1.6605, - 0.1246, - 0.0182 ),\n	vec3( - 0.5876, 1.1329, - 0.1006 ),\n	vec3( - 0.0728, - 0.0083, 1.1187 )\n);\nconst mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(\n	vec3( 0.6274, 0.0691, 0.0164 ),\n	vec3( 0.3293, 0.9195, 0.0880 ),\n	vec3( 0.0433, 0.0113, 0.8956 )\n);\nvec3 agxDefaultContrastApprox( vec3 x ) {\n	vec3 x2 = x * x;\n	vec3 x4 = x2 * x2;\n	return + 15.5 * x4 * x2\n		- 40.14 * x4 * x\n		+ 31.96 * x4\n		- 6.868 * x2 * x\n		+ 0.4298 * x2\n		+ 0.1191 * x\n		- 0.00232;\n}\nvec3 AgXToneMapping( vec3 color ) {\n	const mat3 AgXInsetMatrix = mat3(\n		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),\n		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),\n		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )\n	);\n	const mat3 AgXOutsetMatrix = mat3(\n		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),\n		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),\n		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )\n	);\n	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;\n	color *= toneMappingExposure;\n	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;\n	color = AgXInsetMatrix * color;\n	color = max( color, 1e-10 );	color = log2( color );\n	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );\n	color = clamp( color, 0.0, 1.0 );\n	color = agxDefaultContrastApprox( color );\n	color = AgXOutsetMatrix * color;\n	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );\n	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;\n	color = clamp( color, 0.0, 1.0 );\n	return color;\n}\nvec3 NeutralToneMapping( vec3 color ) {\n	const float StartCompression = 0.8 - 0.04;\n	const float Desaturation = 0.15;\n	color *= toneMappingExposure;\n	float x = min( color.r, min( color.g, color.b ) );\n	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;\n	color -= offset;\n	float peak = max( color.r, max( color.g, color.b ) );\n	if ( peak < StartCompression ) return color;\n	float d = 1. - StartCompression;\n	float newPeak = 1. - d * d / ( peak + d - StartCompression );\n	color *= newPeak / peak;\n	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );\n	return mix( color, vec3( newPeak ), g );\n}\nvec3 CustomToneMapping( vec3 color ) { return color; }",
		transmission_fragment: "#ifdef USE_TRANSMISSION\n	material.transmission = transmission;\n	material.transmissionAlpha = 1.0;\n	material.thickness = thickness;\n	material.attenuationDistance = attenuationDistance;\n	material.attenuationColor = attenuationColor;\n	#ifdef USE_TRANSMISSIONMAP\n		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;\n	#endif\n	#ifdef USE_THICKNESSMAP\n		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;\n	#endif\n	vec3 pos = vWorldPosition;\n	vec3 v = normalize( cameraPosition - pos );\n	vec3 n = inverseTransformDirection( normal, viewMatrix );\n	vec4 transmitted = getIBLVolumeRefraction(\n		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,\n		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,\n		material.attenuationColor, material.attenuationDistance );\n	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );\n	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );\n#endif",
		transmission_pars_fragment: "#ifdef USE_TRANSMISSION\n	uniform float transmission;\n	uniform float thickness;\n	uniform float attenuationDistance;\n	uniform vec3 attenuationColor;\n	#ifdef USE_TRANSMISSIONMAP\n		uniform sampler2D transmissionMap;\n	#endif\n	#ifdef USE_THICKNESSMAP\n		uniform sampler2D thicknessMap;\n	#endif\n	uniform vec2 transmissionSamplerSize;\n	uniform sampler2D transmissionSamplerMap;\n	uniform mat4 modelMatrix;\n	uniform mat4 projectionMatrix;\n	varying vec3 vWorldPosition;\n	float w0( float a ) {\n		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );\n	}\n	float w1( float a ) {\n		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );\n	}\n	float w2( float a ){\n		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );\n	}\n	float w3( float a ) {\n		return ( 1.0 / 6.0 ) * ( a * a * a );\n	}\n	float g0( float a ) {\n		return w0( a ) + w1( a );\n	}\n	float g1( float a ) {\n		return w2( a ) + w3( a );\n	}\n	float h0( float a ) {\n		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );\n	}\n	float h1( float a ) {\n		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );\n	}\n	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {\n		uv = uv * texelSize.zw + 0.5;\n		vec2 iuv = floor( uv );\n		vec2 fuv = fract( uv );\n		float g0x = g0( fuv.x );\n		float g1x = g1( fuv.x );\n		float h0x = h0( fuv.x );\n		float h1x = h1( fuv.x );\n		float h0y = h0( fuv.y );\n		float h1y = h1( fuv.y );\n		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;\n		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;\n		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;\n		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;\n		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +\n			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );\n	}\n	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {\n		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );\n		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );\n		vec2 fLodSizeInv = 1.0 / fLodSize;\n		vec2 cLodSizeInv = 1.0 / cLodSize;\n		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );\n		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );\n		return mix( fSample, cSample, fract( lod ) );\n	}\n	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {\n		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );\n		vec3 modelScale;\n		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );\n		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );\n		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );\n		return normalize( refractionVector ) * thickness * modelScale;\n	}\n	float applyIorToRoughness( const in float roughness, const in float ior ) {\n		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );\n	}\n	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {\n		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );\n		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );\n	}\n	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {\n		if ( isinf( attenuationDistance ) ) {\n			return vec3( 1.0 );\n		} else {\n			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;\n			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;\n		}\n	}\n	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,\n		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,\n		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,\n		const in vec3 attenuationColor, const in float attenuationDistance ) {\n		vec4 transmittedLight;\n		vec3 transmittance;\n		#ifdef USE_DISPERSION\n			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;\n			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );\n			for ( int i = 0; i < 3; i ++ ) {\n				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );\n				vec3 refractedRayExit = position + transmissionRay;\n				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );\n				vec2 refractionCoords = ndcPos.xy / ndcPos.w;\n				refractionCoords += 1.0;\n				refractionCoords /= 2.0;\n				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );\n				transmittedLight[ i ] = transmissionSample[ i ];\n				transmittedLight.a += transmissionSample.a;\n				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];\n			}\n			transmittedLight.a /= 3.0;\n		#else\n			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );\n			vec3 refractedRayExit = position + transmissionRay;\n			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );\n			vec2 refractionCoords = ndcPos.xy / ndcPos.w;\n			refractionCoords += 1.0;\n			refractionCoords /= 2.0;\n			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );\n			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );\n		#endif\n		vec3 attenuatedColor = transmittance * transmittedLight.rgb;\n		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );\n		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;\n		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );\n	}\n#endif",
		uv_pars_fragment: "#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n	varying vec2 vUv;\n#endif\n#ifdef USE_MAP\n	varying vec2 vMapUv;\n#endif\n#ifdef USE_ALPHAMAP\n	varying vec2 vAlphaMapUv;\n#endif\n#ifdef USE_LIGHTMAP\n	varying vec2 vLightMapUv;\n#endif\n#ifdef USE_AOMAP\n	varying vec2 vAoMapUv;\n#endif\n#ifdef USE_BUMPMAP\n	varying vec2 vBumpMapUv;\n#endif\n#ifdef USE_NORMALMAP\n	varying vec2 vNormalMapUv;\n#endif\n#ifdef USE_EMISSIVEMAP\n	varying vec2 vEmissiveMapUv;\n#endif\n#ifdef USE_METALNESSMAP\n	varying vec2 vMetalnessMapUv;\n#endif\n#ifdef USE_ROUGHNESSMAP\n	varying vec2 vRoughnessMapUv;\n#endif\n#ifdef USE_ANISOTROPYMAP\n	varying vec2 vAnisotropyMapUv;\n#endif\n#ifdef USE_CLEARCOATMAP\n	varying vec2 vClearcoatMapUv;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	varying vec2 vClearcoatNormalMapUv;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n	varying vec2 vClearcoatRoughnessMapUv;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n	varying vec2 vIridescenceMapUv;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n	varying vec2 vIridescenceThicknessMapUv;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n	varying vec2 vSheenColorMapUv;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n	varying vec2 vSheenRoughnessMapUv;\n#endif\n#ifdef USE_SPECULARMAP\n	varying vec2 vSpecularMapUv;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n	varying vec2 vSpecularColorMapUv;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n	varying vec2 vSpecularIntensityMapUv;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n	uniform mat3 transmissionMapTransform;\n	varying vec2 vTransmissionMapUv;\n#endif\n#ifdef USE_THICKNESSMAP\n	uniform mat3 thicknessMapTransform;\n	varying vec2 vThicknessMapUv;\n#endif",
		uv_pars_vertex: "#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n	varying vec2 vUv;\n#endif\n#ifdef USE_MAP\n	uniform mat3 mapTransform;\n	varying vec2 vMapUv;\n#endif\n#ifdef USE_ALPHAMAP\n	uniform mat3 alphaMapTransform;\n	varying vec2 vAlphaMapUv;\n#endif\n#ifdef USE_LIGHTMAP\n	uniform mat3 lightMapTransform;\n	varying vec2 vLightMapUv;\n#endif\n#ifdef USE_AOMAP\n	uniform mat3 aoMapTransform;\n	varying vec2 vAoMapUv;\n#endif\n#ifdef USE_BUMPMAP\n	uniform mat3 bumpMapTransform;\n	varying vec2 vBumpMapUv;\n#endif\n#ifdef USE_NORMALMAP\n	uniform mat3 normalMapTransform;\n	varying vec2 vNormalMapUv;\n#endif\n#ifdef USE_DISPLACEMENTMAP\n	uniform mat3 displacementMapTransform;\n	varying vec2 vDisplacementMapUv;\n#endif\n#ifdef USE_EMISSIVEMAP\n	uniform mat3 emissiveMapTransform;\n	varying vec2 vEmissiveMapUv;\n#endif\n#ifdef USE_METALNESSMAP\n	uniform mat3 metalnessMapTransform;\n	varying vec2 vMetalnessMapUv;\n#endif\n#ifdef USE_ROUGHNESSMAP\n	uniform mat3 roughnessMapTransform;\n	varying vec2 vRoughnessMapUv;\n#endif\n#ifdef USE_ANISOTROPYMAP\n	uniform mat3 anisotropyMapTransform;\n	varying vec2 vAnisotropyMapUv;\n#endif\n#ifdef USE_CLEARCOATMAP\n	uniform mat3 clearcoatMapTransform;\n	varying vec2 vClearcoatMapUv;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	uniform mat3 clearcoatNormalMapTransform;\n	varying vec2 vClearcoatNormalMapUv;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n	uniform mat3 clearcoatRoughnessMapTransform;\n	varying vec2 vClearcoatRoughnessMapUv;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n	uniform mat3 sheenColorMapTransform;\n	varying vec2 vSheenColorMapUv;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n	uniform mat3 sheenRoughnessMapTransform;\n	varying vec2 vSheenRoughnessMapUv;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n	uniform mat3 iridescenceMapTransform;\n	varying vec2 vIridescenceMapUv;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n	uniform mat3 iridescenceThicknessMapTransform;\n	varying vec2 vIridescenceThicknessMapUv;\n#endif\n#ifdef USE_SPECULARMAP\n	uniform mat3 specularMapTransform;\n	varying vec2 vSpecularMapUv;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n	uniform mat3 specularColorMapTransform;\n	varying vec2 vSpecularColorMapUv;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n	uniform mat3 specularIntensityMapTransform;\n	varying vec2 vSpecularIntensityMapUv;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n	uniform mat3 transmissionMapTransform;\n	varying vec2 vTransmissionMapUv;\n#endif\n#ifdef USE_THICKNESSMAP\n	uniform mat3 thicknessMapTransform;\n	varying vec2 vThicknessMapUv;\n#endif",
		uv_vertex: "#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n	vUv = vec3( uv, 1 ).xy;\n#endif\n#ifdef USE_MAP\n	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ALPHAMAP\n	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_LIGHTMAP\n	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_AOMAP\n	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_BUMPMAP\n	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_NORMALMAP\n	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_DISPLACEMENTMAP\n	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_EMISSIVEMAP\n	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_METALNESSMAP\n	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ROUGHNESSMAP\n	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ANISOTROPYMAP\n	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOATMAP\n	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULARMAP\n	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_THICKNESSMAP\n	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;\n#endif",
		worldpos_vertex: "#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0\n	vec4 worldPosition = vec4( transformed, 1.0 );\n	#ifdef USE_BATCHING\n		worldPosition = batchingMatrix * worldPosition;\n	#endif\n	#ifdef USE_INSTANCING\n		worldPosition = instanceMatrix * worldPosition;\n	#endif\n	worldPosition = modelMatrix * worldPosition;\n#endif",
		background_vert: "varying vec2 vUv;\nuniform mat3 uvTransform;\nvoid main() {\n	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n	gl_Position = vec4( position.xy, 1.0, 1.0 );\n}",
		background_frag: "uniform sampler2D t2D;\nuniform float backgroundIntensity;\nvarying vec2 vUv;\nvoid main() {\n	vec4 texColor = texture2D( t2D, vUv );\n	#ifdef DECODE_VIDEO_TEXTURE\n		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );\n	#endif\n	texColor.rgb *= backgroundIntensity;\n	gl_FragColor = texColor;\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n}",
		backgroundCube_vert: "varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vWorldDirection = transformDirection( position, modelMatrix );\n	#include <begin_vertex>\n	#include <project_vertex>\n	gl_Position.z = gl_Position.w;\n}",
		backgroundCube_frag: "#ifdef ENVMAP_TYPE_CUBE\n	uniform samplerCube envMap;\n#elif defined( ENVMAP_TYPE_CUBE_UV )\n	uniform sampler2D envMap;\n#endif\nuniform float flipEnvMap;\nuniform float backgroundBlurriness;\nuniform float backgroundIntensity;\nuniform mat3 backgroundRotation;\nvarying vec3 vWorldDirection;\n#include <cube_uv_reflection_fragment>\nvoid main() {\n	#ifdef ENVMAP_TYPE_CUBE\n		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );\n	#elif defined( ENVMAP_TYPE_CUBE_UV )\n		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );\n	#else\n		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );\n	#endif\n	texColor.rgb *= backgroundIntensity;\n	gl_FragColor = texColor;\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n}",
		cube_vert: "varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vWorldDirection = transformDirection( position, modelMatrix );\n	#include <begin_vertex>\n	#include <project_vertex>\n	gl_Position.z = gl_Position.w;\n}",
		cube_frag: "uniform samplerCube tCube;\nuniform float tFlip;\nuniform float opacity;\nvarying vec3 vWorldDirection;\nvoid main() {\n	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );\n	gl_FragColor = texColor;\n	gl_FragColor.a *= opacity;\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n}",
		depth_vert: "#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvarying vec2 vHighPrecisionZW;\nvoid main() {\n	#include <uv_vertex>\n	#include <batching_vertex>\n	#include <skinbase_vertex>\n	#include <morphinstance_vertex>\n	#ifdef USE_DISPLACEMENTMAP\n		#include <beginnormal_vertex>\n		#include <morphnormal_vertex>\n		#include <skinnormal_vertex>\n	#endif\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vHighPrecisionZW = gl_Position.zw;\n}",
		depth_frag: "#if DEPTH_PACKING == 3200\n	uniform float opacity;\n#endif\n#include <common>\n#include <packing>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvarying vec2 vHighPrecisionZW;\nvoid main() {\n	vec4 diffuseColor = vec4( 1.0 );\n	#include <clipping_planes_fragment>\n	#if DEPTH_PACKING == 3200\n		diffuseColor.a = opacity;\n	#endif\n	#include <map_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <logdepthbuf_fragment>\n	#ifdef USE_REVERSED_DEPTH_BUFFER\n		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];\n	#else\n		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;\n	#endif\n	#if DEPTH_PACKING == 3200\n		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );\n	#elif DEPTH_PACKING == 3201\n		gl_FragColor = packDepthToRGBA( fragCoordZ );\n	#elif DEPTH_PACKING == 3202\n		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );\n	#elif DEPTH_PACKING == 3203\n		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );\n	#endif\n}",
		distanceRGBA_vert: "#define DISTANCE\nvarying vec3 vWorldPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <batching_vertex>\n	#include <skinbase_vertex>\n	#include <morphinstance_vertex>\n	#ifdef USE_DISPLACEMENTMAP\n		#include <beginnormal_vertex>\n		#include <morphnormal_vertex>\n		#include <skinnormal_vertex>\n	#endif\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <worldpos_vertex>\n	#include <clipping_planes_vertex>\n	vWorldPosition = worldPosition.xyz;\n}",
		distanceRGBA_frag: "#define DISTANCE\nuniform vec3 referencePosition;\nuniform float nearDistance;\nuniform float farDistance;\nvarying vec3 vWorldPosition;\n#include <common>\n#include <packing>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main () {\n	vec4 diffuseColor = vec4( 1.0 );\n	#include <clipping_planes_fragment>\n	#include <map_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	float dist = length( vWorldPosition - referencePosition );\n	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );\n	dist = saturate( dist );\n	gl_FragColor = packDepthToRGBA( dist );\n}",
		equirect_vert: "varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vWorldDirection = transformDirection( position, modelMatrix );\n	#include <begin_vertex>\n	#include <project_vertex>\n}",
		equirect_frag: "uniform sampler2D tEquirect;\nvarying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vec3 direction = normalize( vWorldDirection );\n	vec2 sampleUV = equirectUv( direction );\n	gl_FragColor = texture2D( tEquirect, sampleUV );\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n}",
		linedashed_vert: "uniform float scale;\nattribute float lineDistance;\nvarying float vLineDistance;\n#include <common>\n#include <uv_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	vLineDistance = scale * lineDistance;\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <fog_vertex>\n}",
		linedashed_frag: "uniform vec3 diffuse;\nuniform float opacity;\nuniform float dashSize;\nuniform float totalSize;\nvarying float vLineDistance;\n#include <common>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	if ( mod( vLineDistance, totalSize ) > dashSize ) {\n		discard;\n	}\n	vec3 outgoingLight = vec3( 0.0 );\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	outgoingLight = diffuseColor.rgb;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n}",
		meshbasic_vert: "#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )\n		#include <beginnormal_vertex>\n		#include <morphnormal_vertex>\n		#include <skinbase_vertex>\n		#include <skinnormal_vertex>\n		#include <defaultnormal_vertex>\n	#endif\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <worldpos_vertex>\n	#include <envmap_vertex>\n	#include <fog_vertex>\n}",
		meshbasic_frag: "uniform vec3 diffuse;\nuniform float opacity;\n#ifndef FLAT_SHADED\n	varying vec3 vNormal;\n#endif\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <specularmap_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	#ifdef USE_LIGHTMAP\n		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );\n		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;\n	#else\n		reflectedLight.indirectDiffuse += vec3( 1.0 );\n	#endif\n	#include <aomap_fragment>\n	reflectedLight.indirectDiffuse *= diffuseColor.rgb;\n	vec3 outgoingLight = reflectedLight.indirectDiffuse;\n	#include <envmap_fragment>\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}",
		meshlambert_vert: "#define LAMBERT\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <envmap_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}",
		meshlambert_frag: "#define LAMBERT\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_lambert_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <specularmap_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_lambert_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;\n	#include <envmap_fragment>\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}",
		meshmatcap_vert: "#define MATCAP\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <color_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <fog_vertex>\n	vViewPosition = - mvPosition.xyz;\n}",
		meshmatcap_frag: "#define MATCAP\nuniform vec3 diffuse;\nuniform float opacity;\nuniform sampler2D matcap;\nvarying vec3 vViewPosition;\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <normal_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	vec3 viewDir = normalize( vViewPosition );\n	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );\n	vec3 y = cross( viewDir, x );\n	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;\n	#ifdef USE_MATCAP\n		vec4 matcapColor = texture2D( matcap, uv );\n	#else\n		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );\n	#endif\n	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}",
		meshnormal_vert: "#define NORMAL\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n	varying vec3 vViewPosition;\n#endif\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphinstance_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n	vViewPosition = - mvPosition.xyz;\n#endif\n}",
		meshnormal_frag: "#define NORMAL\nuniform float opacity;\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n	varying vec3 vViewPosition;\n#endif\n#include <packing>\n#include <uv_pars_fragment>\n#include <normal_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );\n	#include <clipping_planes_fragment>\n	#include <logdepthbuf_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );\n	#ifdef OPAQUE\n		gl_FragColor.a = 1.0;\n	#endif\n}",
		meshphong_vert: "#define PHONG\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphinstance_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <envmap_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}",
		meshphong_frag: "#define PHONG\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform vec3 specular;\nuniform float shininess;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_phong_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <specularmap_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_phong_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;\n	#include <envmap_fragment>\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}",
		meshphysical_vert: "#define STANDARD\nvarying vec3 vViewPosition;\n#ifdef USE_TRANSMISSION\n	varying vec3 vWorldPosition;\n#endif\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n#ifdef USE_TRANSMISSION\n	vWorldPosition = worldPosition.xyz;\n#endif\n}",
		meshphysical_frag: "#define STANDARD\n#ifdef PHYSICAL\n	#define IOR\n	#define USE_SPECULAR\n#endif\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float roughness;\nuniform float metalness;\nuniform float opacity;\n#ifdef IOR\n	uniform float ior;\n#endif\n#ifdef USE_SPECULAR\n	uniform float specularIntensity;\n	uniform vec3 specularColor;\n	#ifdef USE_SPECULAR_COLORMAP\n		uniform sampler2D specularColorMap;\n	#endif\n	#ifdef USE_SPECULAR_INTENSITYMAP\n		uniform sampler2D specularIntensityMap;\n	#endif\n#endif\n#ifdef USE_CLEARCOAT\n	uniform float clearcoat;\n	uniform float clearcoatRoughness;\n#endif\n#ifdef USE_DISPERSION\n	uniform float dispersion;\n#endif\n#ifdef USE_IRIDESCENCE\n	uniform float iridescence;\n	uniform float iridescenceIOR;\n	uniform float iridescenceThicknessMinimum;\n	uniform float iridescenceThicknessMaximum;\n#endif\n#ifdef USE_SHEEN\n	uniform vec3 sheenColor;\n	uniform float sheenRoughness;\n	#ifdef USE_SHEEN_COLORMAP\n		uniform sampler2D sheenColorMap;\n	#endif\n	#ifdef USE_SHEEN_ROUGHNESSMAP\n		uniform sampler2D sheenRoughnessMap;\n	#endif\n#endif\n#ifdef USE_ANISOTROPY\n	uniform vec2 anisotropyVector;\n	#ifdef USE_ANISOTROPYMAP\n		uniform sampler2D anisotropyMap;\n	#endif\n#endif\nvarying vec3 vViewPosition;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <iridescence_fragment>\n#include <cube_uv_reflection_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_physical_pars_fragment>\n#include <fog_pars_fragment>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_physical_pars_fragment>\n#include <transmission_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <clearcoat_pars_fragment>\n#include <iridescence_pars_fragment>\n#include <roughnessmap_pars_fragment>\n#include <metalnessmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <roughnessmap_fragment>\n	#include <metalnessmap_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <clearcoat_normal_fragment_begin>\n	#include <clearcoat_normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_physical_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;\n	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;\n	#include <transmission_fragment>\n	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;\n	#ifdef USE_SHEEN\n		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );\n		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;\n	#endif\n	#ifdef USE_CLEARCOAT\n		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );\n		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );\n		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;\n	#endif\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}",
		meshtoon_vert: "#define TOON\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <normal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}",
		meshtoon_frag: "#define TOON\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <gradientmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_toon_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_toon_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}",
		points_vert: "uniform float size;\nuniform float scale;\n#include <common>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\n#ifdef USE_POINTS_UV\n	varying vec2 vUv;\n	uniform mat3 uvTransform;\n#endif\nvoid main() {\n	#ifdef USE_POINTS_UV\n		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n	#endif\n	#include <color_vertex>\n	#include <morphinstance_vertex>\n	#include <morphcolor_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <project_vertex>\n	gl_PointSize = size;\n	#ifdef USE_SIZEATTENUATION\n		bool isPerspective = isPerspectiveMatrix( projectionMatrix );\n		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );\n	#endif\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <worldpos_vertex>\n	#include <fog_vertex>\n}",
		points_frag: "uniform vec3 diffuse;\nuniform float opacity;\n#include <common>\n#include <color_pars_fragment>\n#include <map_particle_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	vec3 outgoingLight = vec3( 0.0 );\n	#include <logdepthbuf_fragment>\n	#include <map_particle_fragment>\n	#include <color_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	outgoingLight = diffuseColor.rgb;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n}",
		shadow_vert: "#include <common>\n#include <batching_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <shadowmap_pars_vertex>\nvoid main() {\n	#include <batching_vertex>\n	#include <beginnormal_vertex>\n	#include <morphinstance_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <worldpos_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}",
		shadow_frag: "uniform vec3 color;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <logdepthbuf_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>\nvoid main() {\n	#include <logdepthbuf_fragment>\n	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n}",
		sprite_vert: "uniform float rotation;\nuniform vec2 center;\n#include <common>\n#include <uv_pars_vertex>\n#include <fog_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	vec4 mvPosition = modelViewMatrix[ 3 ];\n	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );\n	#ifndef USE_SIZEATTENUATION\n		bool isPerspective = isPerspectiveMatrix( projectionMatrix );\n		if ( isPerspective ) scale *= - mvPosition.z;\n	#endif\n	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;\n	vec2 rotatedPosition;\n	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;\n	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;\n	mvPosition.xy += rotatedPosition;\n	gl_Position = projectionMatrix * mvPosition;\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <fog_vertex>\n}",
		sprite_frag: "uniform vec3 diffuse;\nuniform float opacity;\n#include <common>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <clipping_planes_fragment>\n	vec3 outgoingLight = vec3( 0.0 );\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <alphahash_fragment>\n	outgoingLight = diffuseColor.rgb;\n	#include <opaque_fragment>\n	#include <tonemapping_fragment>\n	#include <colorspace_fragment>\n	#include <fog_fragment>\n}"
	}, Z = {
		common: {
			diffuse: { value: /*@__PURE__*/ new q(16777215) },
			opacity: { value: 1 },
			map: { value: null },
			mapTransform: { value: /*@__PURE__*/ new W() },
			alphaMap: { value: null },
			alphaMapTransform: { value: /*@__PURE__*/ new W() },
			alphaTest: { value: 0 }
		},
		specularmap: {
			specularMap: { value: null },
			specularMapTransform: { value: /*@__PURE__*/ new W() }
		},
		envmap: {
			envMap: { value: null },
			envMapRotation: { value: /*@__PURE__*/ new W() },
			flipEnvMap: { value: -1 },
			reflectivity: { value: 1 },
			ior: { value: 1.5 },
			refractionRatio: { value: .98 },
			dfgLUT: { value: null }
		},
		aomap: {
			aoMap: { value: null },
			aoMapIntensity: { value: 1 },
			aoMapTransform: { value: /*@__PURE__*/ new W() }
		},
		lightmap: {
			lightMap: { value: null },
			lightMapIntensity: { value: 1 },
			lightMapTransform: { value: /*@__PURE__*/ new W() }
		},
		bumpmap: {
			bumpMap: { value: null },
			bumpMapTransform: { value: /*@__PURE__*/ new W() },
			bumpScale: { value: 1 }
		},
		normalmap: {
			normalMap: { value: null },
			normalMapTransform: { value: /*@__PURE__*/ new W() },
			normalScale: { value: /*@__PURE__*/ new H(1, 1) }
		},
		displacementmap: {
			displacementMap: { value: null },
			displacementMapTransform: { value: /*@__PURE__*/ new W() },
			displacementScale: { value: 1 },
			displacementBias: { value: 0 }
		},
		emissivemap: {
			emissiveMap: { value: null },
			emissiveMapTransform: { value: /*@__PURE__*/ new W() }
		},
		metalnessmap: {
			metalnessMap: { value: null },
			metalnessMapTransform: { value: /*@__PURE__*/ new W() }
		},
		roughnessmap: {
			roughnessMap: { value: null },
			roughnessMapTransform: { value: /*@__PURE__*/ new W() }
		},
		gradientmap: { gradientMap: { value: null } },
		fog: {
			fogDensity: { value: 25e-5 },
			fogNear: { value: 1 },
			fogFar: { value: 2e3 },
			fogColor: { value: /*@__PURE__*/ new q(16777215) }
		},
		lights: {
			ambientLightColor: { value: [] },
			lightProbe: { value: [] },
			directionalLights: {
				value: [],
				properties: {
					direction: {},
					color: {}
				}
			},
			directionalLightShadows: {
				value: [],
				properties: {
					shadowIntensity: 1,
					shadowBias: {},
					shadowNormalBias: {},
					shadowRadius: {},
					shadowMapSize: {}
				}
			},
			directionalShadowMap: { value: [] },
			directionalShadowMatrix: { value: [] },
			spotLights: {
				value: [],
				properties: {
					color: {},
					position: {},
					direction: {},
					distance: {},
					coneCos: {},
					penumbraCos: {},
					decay: {}
				}
			},
			spotLightShadows: {
				value: [],
				properties: {
					shadowIntensity: 1,
					shadowBias: {},
					shadowNormalBias: {},
					shadowRadius: {},
					shadowMapSize: {}
				}
			},
			spotLightMap: { value: [] },
			spotShadowMap: { value: [] },
			spotLightMatrix: { value: [] },
			pointLights: {
				value: [],
				properties: {
					color: {},
					position: {},
					decay: {},
					distance: {}
				}
			},
			pointLightShadows: {
				value: [],
				properties: {
					shadowIntensity: 1,
					shadowBias: {},
					shadowNormalBias: {},
					shadowRadius: {},
					shadowMapSize: {},
					shadowCameraNear: {},
					shadowCameraFar: {}
				}
			},
			pointShadowMap: { value: [] },
			pointShadowMatrix: { value: [] },
			hemisphereLights: {
				value: [],
				properties: {
					direction: {},
					skyColor: {},
					groundColor: {}
				}
			},
			rectAreaLights: {
				value: [],
				properties: {
					color: {},
					position: {},
					width: {},
					height: {}
				}
			},
			ltc_1: { value: null },
			ltc_2: { value: null }
		},
		points: {
			diffuse: { value: /*@__PURE__*/ new q(16777215) },
			opacity: { value: 1 },
			size: { value: 1 },
			scale: { value: 1 },
			map: { value: null },
			alphaMap: { value: null },
			alphaMapTransform: { value: /*@__PURE__*/ new W() },
			alphaTest: { value: 0 },
			uvTransform: { value: /*@__PURE__*/ new W() }
		},
		sprite: {
			diffuse: { value: /*@__PURE__*/ new q(16777215) },
			opacity: { value: 1 },
			center: { value: /*@__PURE__*/ new H(.5, .5) },
			rotation: { value: 0 },
			map: { value: null },
			mapTransform: { value: /*@__PURE__*/ new W() },
			alphaMap: { value: null },
			alphaMapTransform: { value: /*@__PURE__*/ new W() },
			alphaTest: { value: 0 }
		}
	}, wd = {
		basic: {
			uniforms: /*@__PURE__*/ We([
				Z.common,
				Z.specularmap,
				Z.envmap,
				Z.aomap,
				Z.lightmap,
				Z.fog
			]),
			vertexShader: X.meshbasic_vert,
			fragmentShader: X.meshbasic_frag
		},
		lambert: {
			uniforms: /*@__PURE__*/ We([
				Z.common,
				Z.specularmap,
				Z.envmap,
				Z.aomap,
				Z.lightmap,
				Z.emissivemap,
				Z.bumpmap,
				Z.normalmap,
				Z.displacementmap,
				Z.fog,
				Z.lights,
				{ emissive: { value: /*@__PURE__*/ new q(0) } }
			]),
			vertexShader: X.meshlambert_vert,
			fragmentShader: X.meshlambert_frag
		},
		phong: {
			uniforms: /*@__PURE__*/ We([
				Z.common,
				Z.specularmap,
				Z.envmap,
				Z.aomap,
				Z.lightmap,
				Z.emissivemap,
				Z.bumpmap,
				Z.normalmap,
				Z.displacementmap,
				Z.fog,
				Z.lights,
				{
					emissive: { value: /*@__PURE__*/ new q(0) },
					specular: { value: /*@__PURE__*/ new q(1118481) },
					shininess: { value: 30 }
				}
			]),
			vertexShader: X.meshphong_vert,
			fragmentShader: X.meshphong_frag
		},
		standard: {
			uniforms: /*@__PURE__*/ We([
				Z.common,
				Z.envmap,
				Z.aomap,
				Z.lightmap,
				Z.emissivemap,
				Z.bumpmap,
				Z.normalmap,
				Z.displacementmap,
				Z.roughnessmap,
				Z.metalnessmap,
				Z.fog,
				Z.lights,
				{
					emissive: { value: /*@__PURE__*/ new q(0) },
					roughness: { value: 1 },
					metalness: { value: 0 },
					envMapIntensity: { value: 1 }
				}
			]),
			vertexShader: X.meshphysical_vert,
			fragmentShader: X.meshphysical_frag
		},
		toon: {
			uniforms: /*@__PURE__*/ We([
				Z.common,
				Z.aomap,
				Z.lightmap,
				Z.emissivemap,
				Z.bumpmap,
				Z.normalmap,
				Z.displacementmap,
				Z.gradientmap,
				Z.fog,
				Z.lights,
				{ emissive: { value: /*@__PURE__*/ new q(0) } }
			]),
			vertexShader: X.meshtoon_vert,
			fragmentShader: X.meshtoon_frag
		},
		matcap: {
			uniforms: /*@__PURE__*/ We([
				Z.common,
				Z.bumpmap,
				Z.normalmap,
				Z.displacementmap,
				Z.fog,
				{ matcap: { value: null } }
			]),
			vertexShader: X.meshmatcap_vert,
			fragmentShader: X.meshmatcap_frag
		},
		points: {
			uniforms: /*@__PURE__*/ We([Z.points, Z.fog]),
			vertexShader: X.points_vert,
			fragmentShader: X.points_frag
		},
		dashed: {
			uniforms: /*@__PURE__*/ We([
				Z.common,
				Z.fog,
				{
					scale: { value: 1 },
					dashSize: { value: 1 },
					totalSize: { value: 2 }
				}
			]),
			vertexShader: X.linedashed_vert,
			fragmentShader: X.linedashed_frag
		},
		depth: {
			uniforms: /*@__PURE__*/ We([Z.common, Z.displacementmap]),
			vertexShader: X.depth_vert,
			fragmentShader: X.depth_frag
		},
		normal: {
			uniforms: /*@__PURE__*/ We([
				Z.common,
				Z.bumpmap,
				Z.normalmap,
				Z.displacementmap,
				{ opacity: { value: 1 } }
			]),
			vertexShader: X.meshnormal_vert,
			fragmentShader: X.meshnormal_frag
		},
		sprite: {
			uniforms: /*@__PURE__*/ We([Z.sprite, Z.fog]),
			vertexShader: X.sprite_vert,
			fragmentShader: X.sprite_frag
		},
		background: {
			uniforms: {
				uvTransform: { value: /*@__PURE__*/ new W() },
				t2D: { value: null },
				backgroundIntensity: { value: 1 }
			},
			vertexShader: X.background_vert,
			fragmentShader: X.background_frag
		},
		backgroundCube: {
			uniforms: {
				envMap: { value: null },
				flipEnvMap: { value: -1 },
				backgroundBlurriness: { value: 0 },
				backgroundIntensity: { value: 1 },
				backgroundRotation: { value: /*@__PURE__*/ new W() }
			},
			vertexShader: X.backgroundCube_vert,
			fragmentShader: X.backgroundCube_frag
		},
		cube: {
			uniforms: {
				tCube: { value: null },
				tFlip: { value: -1 },
				opacity: { value: 1 }
			},
			vertexShader: X.cube_vert,
			fragmentShader: X.cube_frag
		},
		equirect: {
			uniforms: { tEquirect: { value: null } },
			vertexShader: X.equirect_vert,
			fragmentShader: X.equirect_frag
		},
		distanceRGBA: {
			uniforms: /*@__PURE__*/ We([
				Z.common,
				Z.displacementmap,
				{
					referencePosition: { value: /*@__PURE__*/ new U() },
					nearDistance: { value: 1 },
					farDistance: { value: 1e3 }
				}
			]),
			vertexShader: X.distanceRGBA_vert,
			fragmentShader: X.distanceRGBA_frag
		},
		shadow: {
			uniforms: /*@__PURE__*/ We([
				Z.lights,
				Z.fog,
				{
					color: { value: /*@__PURE__*/ new q(0) },
					opacity: { value: 1 }
				}
			]),
			vertexShader: X.shadow_vert,
			fragmentShader: X.shadow_frag
		}
	}, wd.physical = {
		uniforms: /*@__PURE__*/ We([wd.standard.uniforms, {
			clearcoat: { value: 0 },
			clearcoatMap: { value: null },
			clearcoatMapTransform: { value: /*@__PURE__*/ new W() },
			clearcoatNormalMap: { value: null },
			clearcoatNormalMapTransform: { value: /*@__PURE__*/ new W() },
			clearcoatNormalScale: { value: /*@__PURE__*/ new H(1, 1) },
			clearcoatRoughness: { value: 0 },
			clearcoatRoughnessMap: { value: null },
			clearcoatRoughnessMapTransform: { value: /*@__PURE__*/ new W() },
			dispersion: { value: 0 },
			iridescence: { value: 0 },
			iridescenceMap: { value: null },
			iridescenceMapTransform: { value: /*@__PURE__*/ new W() },
			iridescenceIOR: { value: 1.3 },
			iridescenceThicknessMinimum: { value: 100 },
			iridescenceThicknessMaximum: { value: 400 },
			iridescenceThicknessMap: { value: null },
			iridescenceThicknessMapTransform: { value: /*@__PURE__*/ new W() },
			sheen: { value: 0 },
			sheenColor: { value: /*@__PURE__*/ new q(0) },
			sheenColorMap: { value: null },
			sheenColorMapTransform: { value: /*@__PURE__*/ new W() },
			sheenRoughness: { value: 1 },
			sheenRoughnessMap: { value: null },
			sheenRoughnessMapTransform: { value: /*@__PURE__*/ new W() },
			transmission: { value: 0 },
			transmissionMap: { value: null },
			transmissionMapTransform: { value: /*@__PURE__*/ new W() },
			transmissionSamplerSize: { value: /*@__PURE__*/ new H() },
			transmissionSamplerMap: { value: null },
			thickness: { value: 0 },
			thicknessMap: { value: null },
			thicknessMapTransform: { value: /*@__PURE__*/ new W() },
			attenuationDistance: { value: 0 },
			attenuationColor: { value: /*@__PURE__*/ new q(0) },
			specularColor: { value: /*@__PURE__*/ new q(1, 1, 1) },
			specularColorMap: { value: null },
			specularColorMapTransform: { value: /*@__PURE__*/ new W() },
			specularIntensity: { value: 1 },
			specularIntensityMap: { value: null },
			specularIntensityMapTransform: { value: /*@__PURE__*/ new W() },
			anisotropyVector: { value: /*@__PURE__*/ new H() },
			anisotropyMap: { value: null },
			anisotropyMapTransform: { value: /*@__PURE__*/ new W() }
		}]),
		vertexShader: X.meshphysical_vert,
		fragmentShader: X.meshphysical_frag
	}, Td = {
		r: 0,
		b: 0,
		g: 0
	}, Ed = /*@__PURE__*/ new Li(), Dd = /*@__PURE__*/ new K(), Od = 4, kd = [
		.125,
		.215,
		.35,
		.446,
		.526,
		.582
	], Ad = 20, jd = 256, Md = /*@__PURE__*/ new Xc(), Nd = /*@__PURE__*/ new q(), Pd = null, Fd = 0, Id = 0, Ld = !1, Rd = /*@__PURE__*/ new U(), zd = class {
		constructor(e) {
			this._renderer = e, this._pingPongRenderTarget = null, this._lodMax = 0, this._cubeSize = 0, this._sizeLods = [], this._sigmas = [], this._lodMeshes = [], this._backgroundBox = null, this._cubemapMaterial = null, this._equirectMaterial = null, this._blurMaterial = null, this._ggxMaterial = null;
		}
		fromScene(e, t = 0, n = .1, r = 100, i = {}) {
			let { size: a = 256, position: o = Rd } = i;
			Pd = this._renderer.getRenderTarget(), Fd = this._renderer.getActiveCubeFace(), Id = this._renderer.getActiveMipmapLevel(), Ld = this._renderer.xr.enabled, this._renderer.xr.enabled = !1, this._setSize(a);
			let s = this._allocateTargets();
			return s.depthBuffer = !0, this._sceneToCubeUV(e, n, r, s, o), t > 0 && this._blur(s, 0, 0, t), this._applyPMREM(s), this._cleanup(s), s;
		}
		fromEquirectangular(e, t = null) {
			return this._fromTexture(e, t);
		}
		fromCubemap(e, t = null) {
			return this._fromTexture(e, t);
		}
		compileCubemapShader() {
			this._cubemapMaterial === null && (this._cubemapMaterial = Pl(), this._compileMaterial(this._cubemapMaterial));
		}
		compileEquirectangularShader() {
			this._equirectMaterial === null && (this._equirectMaterial = Nl(), this._compileMaterial(this._equirectMaterial));
		}
		dispose() {
			this._dispose(), this._cubemapMaterial !== null && this._cubemapMaterial.dispose(), this._equirectMaterial !== null && this._equirectMaterial.dispose(), this._backgroundBox !== null && (this._backgroundBox.geometry.dispose(), this._backgroundBox.material.dispose());
		}
		_setSize(e) {
			this._lodMax = Math.floor(Math.log2(e)), this._cubeSize = 2 ** this._lodMax;
		}
		_dispose() {
			this._blurMaterial !== null && this._blurMaterial.dispose(), this._ggxMaterial !== null && this._ggxMaterial.dispose(), this._pingPongRenderTarget !== null && this._pingPongRenderTarget.dispose();
			for (let e = 0; e < this._lodMeshes.length; e++) this._lodMeshes[e].geometry.dispose();
		}
		_cleanup(e) {
			this._renderer.setRenderTarget(Pd, Fd, Id), this._renderer.xr.enabled = Ld, e.scissorTest = !1, Al(e, 0, 0, e.width, e.height);
		}
		_fromTexture(e, t) {
			e.mapping === 301 || e.mapping === 302 ? this._setSize(e.image.length === 0 ? 16 : e.image[0].width || e.image[0].image.width) : this._setSize(e.image.width / 4), Pd = this._renderer.getRenderTarget(), Fd = this._renderer.getActiveCubeFace(), Id = this._renderer.getActiveMipmapLevel(), Ld = this._renderer.xr.enabled, this._renderer.xr.enabled = !1;
			let n = t || this._allocateTargets();
			return this._textureToCubeUV(e, n), this._applyPMREM(n), this._cleanup(n), n;
		}
		_allocateTargets() {
			let e = 3 * Math.max(this._cubeSize, 112), t = 4 * this._cubeSize, n = {
				magFilter: on,
				minFilter: on,
				generateMipmaps: !1,
				type: gn,
				format: wn,
				colorSpace: wr,
				depthBuffer: !1
			}, r = kl(e, t, n);
			if (this._pingPongRenderTarget === null || this._pingPongRenderTarget.width !== e || this._pingPongRenderTarget.height !== t) {
				this._pingPongRenderTarget !== null && this._dispose(), this._pingPongRenderTarget = kl(e, t, n);
				let { _lodMax: r } = this;
				({lodMeshes: this._lodMeshes, sizeLods: this._sizeLods, sigmas: this._sigmas} = Ol(r)), this._blurMaterial = Ml(r, e, t), this._ggxMaterial = jl(r, e, t);
			}
			return r;
		}
		_compileMaterial(e) {
			let t = new Y(new Fa(), e);
			this._renderer.compile(t, Md);
		}
		_sceneToCubeUV(e, t, n, r, i) {
			let a = new no(90, 1, t, n), o = [
				1,
				-1,
				1,
				1,
				1,
				1
			], s = [
				1,
				1,
				1,
				-1,
				-1,
				-1
			], c = this._renderer, l = c.autoClear, u = c.toneMapping;
			c.getClearColor(Nd), c.toneMapping = 0, c.autoClear = !1, c.state.buffers.depth.getReversed() && (c.setRenderTarget(r), c.clearDepth(), c.setRenderTarget(null)), this._backgroundBox === null && (this._backgroundBox = new Y(new qa(), new xa({
				name: "PMREM.Background",
				side: 1,
				depthWrite: !1,
				depthTest: !1
			})));
			let d = this._backgroundBox, f = d.material, p = !1, m = e.background;
			m ? m.isColor && (f.color.copy(m), e.background = null, p = !0) : (f.color.copy(Nd), p = !0);
			for (let t = 0; t < 6; t++) {
				let n = t % 3;
				n === 0 ? (a.up.set(0, o[t], 0), a.position.set(i.x, i.y, i.z), a.lookAt(i.x + s[t], i.y, i.z)) : n === 1 ? (a.up.set(0, 0, o[t]), a.position.set(i.x, i.y, i.z), a.lookAt(i.x, i.y + s[t], i.z)) : (a.up.set(0, o[t], 0), a.position.set(i.x, i.y, i.z), a.lookAt(i.x, i.y, i.z + s[t]));
				let l = this._cubeSize;
				Al(r, n * l, t > 2 ? l : 0, l, l), c.setRenderTarget(r), p && c.render(d, a), c.render(e, a);
			}
			c.toneMapping = u, c.autoClear = l, e.background = m;
		}
		_textureToCubeUV(e, t) {
			let n = this._renderer, r = e.mapping === 301 || e.mapping === 302;
			r ? (this._cubemapMaterial === null && (this._cubemapMaterial = Pl()), this._cubemapMaterial.uniforms.flipEnvMap.value = e.isRenderTargetTexture === !1 ? -1 : 1) : this._equirectMaterial === null && (this._equirectMaterial = Nl());
			let i = r ? this._cubemapMaterial : this._equirectMaterial, a = this._lodMeshes[0];
			a.material = i;
			let o = i.uniforms;
			o.envMap.value = e;
			let s = this._cubeSize;
			Al(t, 0, 0, 3 * s, 2 * s), n.setRenderTarget(t), n.render(a, Md);
		}
		_applyPMREM(e) {
			let t = this._renderer, n = t.autoClear;
			t.autoClear = !1;
			let r = this._lodMeshes.length;
			for (let t = 1; t < r; t++) this._applyGGXFilter(e, t - 1, t);
			t.autoClear = n;
		}
		_applyGGXFilter(e, t, n) {
			let r = this._renderer, i = this._pingPongRenderTarget, a = this._ggxMaterial, o = this._lodMeshes[n];
			o.material = a;
			let s = a.uniforms, c = n / (this._lodMeshes.length - 1), l = t / (this._lodMeshes.length - 1), u = Math.sqrt(c * c - l * l) * (.05 + c * .95), { _lodMax: d } = this, f = this._sizeLods[n], p = 3 * f * (n > d - Od ? n - d + Od : 0), m = 4 * (this._cubeSize - f);
			s.envMap.value = e.texture, s.roughness.value = u, s.mipInt.value = d - t, Al(i, p, m, 3 * f, 2 * f), r.setRenderTarget(i), r.render(o, Md), s.envMap.value = i.texture, s.roughness.value = 0, s.mipInt.value = d - n, Al(e, p, m, 3 * f, 2 * f), r.setRenderTarget(e), r.render(o, Md);
		}
		_blur(e, t, n, r, i) {
			let a = this._pingPongRenderTarget;
			this._halfBlur(e, a, t, n, r, "latitudinal", i), this._halfBlur(a, e, n, n, r, "longitudinal", i);
		}
		_halfBlur(e, t, n, r, i, a, o) {
			let s = this._renderer, c = this._blurMaterial;
			a !== "latitudinal" && a !== "longitudinal" && I("blur direction must be either latitudinal or longitudinal!");
			let l = this._lodMeshes[r];
			l.material = c;
			let u = c.uniforms, d = this._sizeLods[n] - 1, f = isFinite(i) ? Math.PI / (2 * d) : 2 * Math.PI / 39, p = i / f, m = isFinite(i) ? 1 + Math.floor(3 * p) : Ad;
			m > Ad && F(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ad}`);
			let h = [], g = 0;
			for (let e = 0; e < Ad; ++e) {
				let t = e / p, n = Math.exp(-t * t / 2);
				h.push(n), e === 0 ? g += n : e < m && (g += 2 * n);
			}
			for (let e = 0; e < h.length; e++) h[e] = h[e] / g;
			u.envMap.value = e.texture, u.samples.value = m, u.weights.value = h, u.latitudinal.value = a === "latitudinal", o && (u.poleAxis.value = o);
			let { _lodMax: _ } = this;
			u.dTheta.value = f, u.mipInt.value = _ - n;
			let v = this._sizeLods[r];
			Al(t, 3 * v * (r > _ - Od ? r - _ + Od : 0), 4 * (this._cubeSize - v), 3 * v, 2 * v), s.setRenderTarget(t), s.render(l, Md);
		}
	}, Bd = /*@__PURE__*/ new Xr(), Vd = /*@__PURE__*/ new As(1, 1), Hd = /*@__PURE__*/ new ei(), Ud = /*@__PURE__*/ new ti(), Wd = /*@__PURE__*/ new oo(), Gd = [], Kd = [], qd = /* @__PURE__ */ new Float32Array(16), Jd = /* @__PURE__ */ new Float32Array(9), Yd = /* @__PURE__ */ new Float32Array(4), Xd = class {
		constructor(e, t, n) {
			this.id = e, this.addr = n, this.cache = [], this.type = t.type, this.setValue = fu(t.type);
		}
	}, Zd = class {
		constructor(e, t, n) {
			this.id = e, this.addr = n, this.cache = [], this.type = t.type, this.size = t.size, this.setValue = Mu(t.type);
		}
	}, Qd = class {
		constructor(e) {
			this.id = e, this.seq = [], this.map = {};
		}
		setValue(e, t, n) {
			let r = this.seq;
			for (let i = 0, a = r.length; i !== a; ++i) {
				let a = r[i];
				a.setValue(e, t[a.id], n);
			}
		}
	}, $d = /(\w+)(\])?(\[|\.)?/g, ef = class {
		constructor(e, t) {
			this.seq = [], this.map = {};
			let n = e.getProgramParameter(t, e.ACTIVE_UNIFORMS);
			for (let r = 0; r < n; ++r) {
				let n = e.getActiveUniform(t, r);
				Pu(n, e.getUniformLocation(t, n.name), this);
			}
		}
		setValue(e, t, n, r) {
			let i = this.map[t];
			i !== void 0 && i.setValue(e, n, r);
		}
		setOptional(e, t, n) {
			let r = t[n];
			r !== void 0 && this.setValue(e, n, r);
		}
		static upload(e, t, n, r) {
			for (let i = 0, a = t.length; i !== a; ++i) {
				let a = t[i], o = n[a.id];
				o.needsUpdate !== !1 && a.setValue(e, o.value, r);
			}
		}
		static seqWithValue(e, t) {
			let n = [];
			for (let r = 0, i = e.length; r !== i; ++r) {
				let i = e[r];
				i.id in t && n.push(i);
			}
			return n;
		}
	}, tf = 37297, nf = 0, rf = /*@__PURE__*/ new W(), af = /*@__PURE__*/ new U(), of = /^[ \t]*#include +<([\w\d./]+)>/gm, sf = /* @__PURE__ */ new Map(), cf = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g, lf = 0, uf = class {
		constructor() {
			this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
		}
		update(e) {
			let t = e.vertexShader, n = e.fragmentShader, r = this._getShaderStage(t), i = this._getShaderStage(n), a = this._getShaderCacheForMaterial(e);
			return a.has(r) === !1 && (a.add(r), r.usedTimes++), a.has(i) === !1 && (a.add(i), i.usedTimes++), this;
		}
		remove(e) {
			let t = this.materialCache.get(e);
			for (let e of t) e.usedTimes--, e.usedTimes === 0 && this.shaderCache.delete(e.code);
			return this.materialCache.delete(e), this;
		}
		getVertexShaderID(e) {
			return this._getShaderStage(e.vertexShader).id;
		}
		getFragmentShaderID(e) {
			return this._getShaderStage(e.fragmentShader).id;
		}
		dispose() {
			this.shaderCache.clear(), this.materialCache.clear();
		}
		_getShaderCacheForMaterial(e) {
			let t = this.materialCache, n = t.get(e);
			return n === void 0 && (n = /* @__PURE__ */ new Set(), t.set(e, n)), n;
		}
		_getShaderStage(e) {
			let t = this.shaderCache, n = t.get(e);
			return n === void 0 && (n = new df(e), t.set(e, n)), n;
		}
	}, df = class {
		constructor(e) {
			this.id = lf++, this.code = e, this.usedTimes = 0;
		}
	}, ff = 0, pf = "void main() {\n	gl_Position = vec4( position, 1.0 );\n}", mf = "uniform sampler2D shadow_pass;\nuniform vec2 resolution;\nuniform float radius;\n#include <packing>\nvoid main() {\n	const float samples = float( VSM_SAMPLES );\n	float mean = 0.0;\n	float squared_mean = 0.0;\n	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );\n	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;\n	for ( float i = 0.0; i < samples; i ++ ) {\n		float uvOffset = uvStart + i * uvStride;\n		#ifdef HORIZONTAL_PASS\n			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );\n			mean += distribution.x;\n			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;\n		#else\n			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );\n			mean += depth;\n			squared_mean += depth * depth;\n		#endif\n	}\n	mean = mean / samples;\n	squared_mean = squared_mean / samples;\n	float std_dev = sqrt( squared_mean - mean * mean );\n	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );\n}", hf = {
		0: 1,
		2: 6,
		4: 7,
		3: 5,
		1: 0,
		6: 2,
		7: 4,
		5: 3
	}, gf = "\nvoid main() {\n\n	gl_Position = vec4( position, 1.0 );\n\n}", _f = "\nuniform sampler2DArray depthColor;\nuniform float depthWidth;\nuniform float depthHeight;\n\nvoid main() {\n\n	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );\n\n	if ( coord.x >= 1.0 ) {\n\n		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;\n\n	} else {\n\n		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;\n\n	}\n\n}", vf = class {
		constructor() {
			this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
		}
		init(e, t) {
			if (this.texture === null) {
				let n = new js(e.texture);
				(e.depthNear !== t.depthNear || e.depthFar !== t.depthFar) && (this.depthNear = e.depthNear, this.depthFar = e.depthFar), this.texture = n;
			}
		}
		getMesh(e) {
			if (this.texture !== null && this.mesh === null) {
				let t = e.cameras[0].viewport, n = new Za({
					vertexShader: gf,
					fragmentShader: _f,
					uniforms: {
						depthColor: { value: this.texture },
						depthWidth: { value: t.z },
						depthHeight: { value: t.w }
					}
				});
				this.mesh = new Y(new oc(20, 20), n);
			}
			return this.mesh;
		}
		reset() {
			this.texture = null, this.mesh = null;
		}
		getDepthTexture() {
			return this.texture;
		}
	}, yf = class extends Mr {
		constructor(e, t) {
			super();
			let n = this, r = null, i = 1, a = null, o = "local-floor", s = 1, c = null, l = null, u = null, d = null, f = null, p = null, m = typeof XRWebGLBinding < "u", h = new vf(), g = {}, _ = t.getContextAttributes(), v = null, y = null, b = [], x = [], S = new H(), C = null, w = new no();
			w.viewport = new Zr();
			let T = new no();
			T.viewport = new Zr();
			let E = [w, T], D = new nl(), O = null, k = null;
			this.cameraAutoUpdate = !0, this.enabled = !1, this.isPresenting = !1, this.getController = function(e) {
				let t = b[e];
				return t === void 0 && (t = new uo(), b[e] = t), t.getTargetRaySpace();
			}, this.getControllerGrip = function(e) {
				let t = b[e];
				return t === void 0 && (t = new uo(), b[e] = t), t.getGripSpace();
			}, this.getHand = function(e) {
				let t = b[e];
				return t === void 0 && (t = new uo(), b[e] = t), t.getHandSpace();
			};
			function A(e) {
				let t = x.indexOf(e.inputSource);
				if (t === -1) return;
				let n = b[t];
				n !== void 0 && (n.update(e.inputSource, e.frame, c || a), n.dispatchEvent({
					type: e.type,
					data: e.inputSource
				}));
			}
			function ee() {
				r.removeEventListener("select", A), r.removeEventListener("selectstart", A), r.removeEventListener("selectend", A), r.removeEventListener("squeeze", A), r.removeEventListener("squeezestart", A), r.removeEventListener("squeezeend", A), r.removeEventListener("end", ee), r.removeEventListener("inputsourceschange", te);
				for (let e = 0; e < b.length; e++) {
					let t = x[e];
					t !== null && (x[e] = null, b[e].disconnect(t));
				}
				O = null, k = null, h.reset();
				for (let e in g) delete g[e];
				e.setRenderTarget(v), f = null, d = null, u = null, r = null, y = null, oe.stop(), n.isPresenting = !1, e.setPixelRatio(C), e.setSize(S.width, S.height, !1), n.dispatchEvent({ type: "sessionend" });
			}
			this.setFramebufferScaleFactor = function(e) {
				i = e, n.isPresenting === !0 && F("WebXRManager: Cannot change framebuffer scale while presenting.");
			}, this.setReferenceSpaceType = function(e) {
				o = e, n.isPresenting === !0 && F("WebXRManager: Cannot change reference space type while presenting.");
			}, this.getReferenceSpace = function() {
				return c || a;
			}, this.setReferenceSpace = function(e) {
				c = e;
			}, this.getBaseLayer = function() {
				return d === null ? f : d;
			}, this.getBinding = function() {
				return u === null && m && (u = new XRWebGLBinding(r, t)), u;
			}, this.getFrame = function() {
				return p;
			}, this.getSession = function() {
				return r;
			}, this.setSession = async function(l) {
				if (r = l, r !== null) {
					if (v = e.getRenderTarget(), r.addEventListener("select", A), r.addEventListener("selectstart", A), r.addEventListener("selectend", A), r.addEventListener("squeeze", A), r.addEventListener("squeezestart", A), r.addEventListener("squeezeend", A), r.addEventListener("end", ee), r.addEventListener("inputsourceschange", te), _.xrCompatible !== !0 && await t.makeXRCompatible(), C = e.getPixelRatio(), e.getSize(S), m && "createProjectionLayer" in XRWebGLBinding.prototype) {
						let n = null, a = null, o = null;
						_.depth && (o = _.stencil ? t.DEPTH24_STENCIL8 : t.DEPTH_COMPONENT24, n = _.stencil ? En : Tn, a = _.stencil ? yn : mn);
						let s = {
							colorFormat: t.RGBA8,
							depthFormat: o,
							scaleFactor: i
						};
						u = this.getBinding(), d = u.createProjectionLayer(s), r.updateRenderState({ layers: [d] }), e.setPixelRatio(1), e.setSize(d.textureWidth, d.textureHeight, !1), y = new $r(d.textureWidth, d.textureHeight, {
							format: wn,
							type: ln,
							depthTexture: new As(d.textureWidth, d.textureHeight, a, void 0, void 0, void 0, void 0, void 0, void 0, n),
							stencilBuffer: _.stencil,
							colorSpace: e.outputColorSpace,
							samples: _.antialias ? 4 : 0,
							resolveDepthBuffer: d.ignoreDepthValues === !1,
							resolveStencilBuffer: d.ignoreDepthValues === !1
						});
					} else {
						let n = {
							antialias: _.antialias,
							alpha: !0,
							depth: _.depth,
							stencil: _.stencil,
							framebufferScaleFactor: i
						};
						f = new XRWebGLLayer(r, t, n), r.updateRenderState({ baseLayer: f }), e.setPixelRatio(1), e.setSize(f.framebufferWidth, f.framebufferHeight, !1), y = new $r(f.framebufferWidth, f.framebufferHeight, {
							format: wn,
							type: ln,
							colorSpace: e.outputColorSpace,
							stencilBuffer: _.stencil,
							resolveDepthBuffer: f.ignoreDepthValues === !1,
							resolveStencilBuffer: f.ignoreDepthValues === !1
						});
					}
					y.isXRRenderTarget = !0, this.setFoveation(s), c = null, a = await r.requestReferenceSpace(o), oe.setContext(r), oe.start(), n.isPresenting = !0, n.dispatchEvent({ type: "sessionstart" });
				}
			}, this.getEnvironmentBlendMode = function() {
				if (r !== null) return r.environmentBlendMode;
			}, this.getDepthTexture = function() {
				return h.getDepthTexture();
			};
			function te(e) {
				for (let t = 0; t < e.removed.length; t++) {
					let n = e.removed[t], r = x.indexOf(n);
					r >= 0 && (x[r] = null, b[r].disconnect(n));
				}
				for (let t = 0; t < e.added.length; t++) {
					let n = e.added[t], r = x.indexOf(n);
					if (r === -1) {
						for (let e = 0; e < b.length; e++) if (e >= x.length) {
							x.push(n), r = e;
							break;
						} else if (x[e] === null) {
							x[e] = n, r = e;
							break;
						}
						if (r === -1) break;
					}
					let i = b[r];
					i && i.connect(n);
				}
			}
			let j = new U(), M = new U();
			function N(e, t, n) {
				j.setFromMatrixPosition(t.matrixWorld), M.setFromMatrixPosition(n.matrixWorld);
				let r = j.distanceTo(M), i = t.projectionMatrix.elements, a = n.projectionMatrix.elements, o = i[14] / (i[10] - 1), s = i[14] / (i[10] + 1), c = (i[9] + 1) / i[5], l = (i[9] - 1) / i[5], u = (i[8] - 1) / i[0], d = (a[8] + 1) / a[0], f = o * u, p = o * d, m = r / (-u + d), h = m * -u;
				if (t.matrixWorld.decompose(e.position, e.quaternion, e.scale), e.translateX(h), e.translateZ(m), e.matrixWorld.compose(e.position, e.quaternion, e.scale), e.matrixWorldInverse.copy(e.matrixWorld).invert(), i[10] === -1) e.projectionMatrix.copy(t.projectionMatrix), e.projectionMatrixInverse.copy(t.projectionMatrixInverse);
				else {
					let t = o + m, n = s + m, i = f - h, a = p + (r - h), u = c * s / n * t, d = l * s / n * t;
					e.projectionMatrix.makePerspective(i, a, u, d, t, n), e.projectionMatrixInverse.copy(e.projectionMatrix).invert();
				}
			}
			function ne(e, t) {
				t === null ? e.matrixWorld.copy(e.matrix) : e.matrixWorld.multiplyMatrices(t.matrixWorld, e.matrix), e.matrixWorldInverse.copy(e.matrixWorld).invert();
			}
			this.updateCamera = function(e) {
				if (r === null) return;
				let t = e.near, n = e.far;
				h.texture !== null && (h.depthNear > 0 && (t = h.depthNear), h.depthFar > 0 && (n = h.depthFar)), D.near = T.near = w.near = t, D.far = T.far = w.far = n, (O !== D.near || k !== D.far) && (r.updateRenderState({
					depthNear: D.near,
					depthFar: D.far
				}), O = D.near, k = D.far), D.layers.mask = e.layers.mask | 6, w.layers.mask = D.layers.mask & 3, T.layers.mask = D.layers.mask & 5;
				let i = e.parent, a = D.cameras;
				ne(D, i);
				for (let e = 0; e < a.length; e++) ne(a[e], i);
				a.length === 2 ? N(D, w, T) : D.projectionMatrix.copy(w.projectionMatrix), re(e, D, i);
			};
			function re(e, t, n) {
				n === null ? e.matrix.copy(t.matrixWorld) : (e.matrix.copy(n.matrixWorld), e.matrix.invert(), e.matrix.multiply(t.matrixWorld)), e.matrix.decompose(e.position, e.quaternion, e.scale), e.updateMatrixWorld(!0), e.projectionMatrix.copy(t.projectionMatrix), e.projectionMatrixInverse.copy(t.projectionMatrixInverse), e.isPerspectiveCamera && (e.fov = Ir * 2 * Math.atan(1 / e.projectionMatrix.elements[5]), e.zoom = 1);
			}
			this.getCamera = function() {
				return D;
			}, this.getFoveation = function() {
				if (d !== null || f !== null) return s;
			}, this.setFoveation = function(e) {
				s = e, d !== null && (d.fixedFoveation = e), f !== null && f.fixedFoveation !== void 0 && (f.fixedFoveation = e);
			}, this.hasDepthSensing = function() {
				return h.texture !== null;
			}, this.getDepthSensingMesh = function() {
				return h.getMesh(D);
			}, this.getCameraTexture = function(e) {
				return g[e];
			};
			let ie = null;
			function ae(t, i) {
				if (l = i.getViewerPose(c || a), p = i, l !== null) {
					let t = l.views;
					f !== null && (e.setRenderTargetFramebuffer(y, f.framebuffer), e.setRenderTarget(y));
					let i = !1;
					t.length !== D.cameras.length && (D.cameras.length = 0, i = !0);
					for (let n = 0; n < t.length; n++) {
						let r = t[n], a = null;
						if (f !== null) a = f.getViewport(r);
						else {
							let t = u.getViewSubImage(d, r);
							a = t.viewport, n === 0 && (e.setRenderTargetTextures(y, t.colorTexture, t.depthStencilTexture), e.setRenderTarget(y));
						}
						let o = E[n];
						o === void 0 && (o = new no(), o.layers.enable(n), o.viewport = new Zr(), E[n] = o), o.matrix.fromArray(r.transform.matrix), o.matrix.decompose(o.position, o.quaternion, o.scale), o.projectionMatrix.fromArray(r.projectionMatrix), o.projectionMatrixInverse.copy(o.projectionMatrix).invert(), o.viewport.set(a.x, a.y, a.width, a.height), n === 0 && (D.matrix.copy(o.matrix), D.matrix.decompose(D.position, D.quaternion, D.scale)), i === !0 && D.cameras.push(o);
					}
					let a = r.enabledFeatures;
					if (a && a.includes("depth-sensing") && r.depthUsage == "gpu-optimized" && m) {
						u = n.getBinding();
						let e = u.getDepthInformation(t[0]);
						e && e.isValid && e.texture && h.init(e, r.renderState);
					}
					if (a && a.includes("camera-access") && m) {
						e.state.unbindTexture(), u = n.getBinding();
						for (let e = 0; e < t.length; e++) {
							let n = t[e].camera;
							if (n) {
								let e = g[n];
								e || (e = new js(), g[n] = e);
								let t = u.getCameraImage(n);
								e.sourceTexture = t;
							}
						}
					}
				}
				for (let e = 0; e < b.length; e++) {
					let t = x[e], n = b[e];
					t !== null && n !== void 0 && n.update(t, i, c || a);
				}
				ie && ie(t, i), i.detectedPlanes && n.dispatchEvent({
					type: "planesdetected",
					data: i
				}), p = null;
			}
			let oe = new bl();
			oe.setAnimationLoop(ae), this.setAnimationLoop = function(e) {
				ie = e;
			}, this.dispose = function() {};
		}
	}, bf = /*@__PURE__*/ new Li(), xf = /*@__PURE__*/ new K(), Sf = new Uint16Array([
		11481,
		15204,
		11534,
		15171,
		11808,
		15015,
		12385,
		14843,
		12894,
		14716,
		13396,
		14600,
		13693,
		14483,
		13976,
		14366,
		14237,
		14171,
		14405,
		13961,
		14511,
		13770,
		14605,
		13598,
		14687,
		13444,
		14760,
		13305,
		14822,
		13066,
		14876,
		12857,
		14923,
		12675,
		14963,
		12517,
		14997,
		12379,
		15025,
		12230,
		15049,
		12023,
		15070,
		11843,
		15086,
		11687,
		15100,
		11551,
		15111,
		11433,
		15120,
		11330,
		15127,
		11217,
		15132,
		11060,
		15135,
		10922,
		15138,
		10801,
		15139,
		10695,
		15139,
		10600,
		13012,
		14923,
		13020,
		14917,
		13064,
		14886,
		13176,
		14800,
		13349,
		14666,
		13513,
		14526,
		13724,
		14398,
		13960,
		14230,
		14200,
		14020,
		14383,
		13827,
		14488,
		13651,
		14583,
		13491,
		14667,
		13348,
		14740,
		13132,
		14803,
		12908,
		14856,
		12713,
		14901,
		12542,
		14938,
		12394,
		14968,
		12241,
		14992,
		12017,
		15010,
		11822,
		15024,
		11654,
		15034,
		11507,
		15041,
		11380,
		15044,
		11269,
		15044,
		11081,
		15042,
		10913,
		15037,
		10764,
		15031,
		10635,
		15023,
		10520,
		15014,
		10419,
		15003,
		10330,
		13657,
		14676,
		13658,
		14673,
		13670,
		14660,
		13698,
		14622,
		13750,
		14547,
		13834,
		14442,
		13956,
		14317,
		14112,
		14093,
		14291,
		13889,
		14407,
		13704,
		14499,
		13538,
		14586,
		13389,
		14664,
		13201,
		14733,
		12966,
		14792,
		12758,
		14842,
		12577,
		14882,
		12418,
		14915,
		12272,
		14940,
		12033,
		14959,
		11826,
		14972,
		11646,
		14980,
		11490,
		14983,
		11355,
		14983,
		11212,
		14979,
		11008,
		14971,
		10830,
		14961,
		10675,
		14950,
		10540,
		14936,
		10420,
		14923,
		10315,
		14909,
		10204,
		14894,
		10041,
		14089,
		14460,
		14090,
		14459,
		14096,
		14452,
		14112,
		14431,
		14141,
		14388,
		14186,
		14305,
		14252,
		14130,
		14341,
		13941,
		14399,
		13756,
		14467,
		13585,
		14539,
		13430,
		14610,
		13272,
		14677,
		13026,
		14737,
		12808,
		14790,
		12617,
		14833,
		12449,
		14869,
		12303,
		14896,
		12065,
		14916,
		11845,
		14929,
		11655,
		14937,
		11490,
		14939,
		11347,
		14936,
		11184,
		14930,
		10970,
		14921,
		10783,
		14912,
		10621,
		14900,
		10480,
		14885,
		10356,
		14867,
		10247,
		14848,
		10062,
		14827,
		9894,
		14805,
		9745,
		14400,
		14208,
		14400,
		14206,
		14402,
		14198,
		14406,
		14174,
		14415,
		14122,
		14427,
		14035,
		14444,
		13913,
		14469,
		13767,
		14504,
		13613,
		14548,
		13463,
		14598,
		13324,
		14651,
		13082,
		14704,
		12858,
		14752,
		12658,
		14795,
		12483,
		14831,
		12330,
		14860,
		12106,
		14881,
		11875,
		14895,
		11675,
		14903,
		11501,
		14905,
		11351,
		14903,
		11178,
		14900,
		10953,
		14892,
		10757,
		14880,
		10589,
		14865,
		10442,
		14847,
		10313,
		14827,
		10162,
		14805,
		9965,
		14782,
		9792,
		14757,
		9642,
		14731,
		9507,
		14562,
		13883,
		14562,
		13883,
		14563,
		13877,
		14566,
		13862,
		14570,
		13830,
		14576,
		13773,
		14584,
		13689,
		14595,
		13582,
		14613,
		13461,
		14637,
		13336,
		14668,
		13120,
		14704,
		12897,
		14741,
		12695,
		14776,
		12516,
		14808,
		12358,
		14835,
		12150,
		14856,
		11910,
		14870,
		11701,
		14878,
		11519,
		14882,
		11361,
		14884,
		11187,
		14880,
		10951,
		14871,
		10748,
		14858,
		10572,
		14842,
		10418,
		14823,
		10286,
		14801,
		10099,
		14777,
		9897,
		14751,
		9722,
		14725,
		9567,
		14696,
		9430,
		14666,
		9309,
		14702,
		13604,
		14702,
		13604,
		14702,
		13600,
		14703,
		13591,
		14705,
		13570,
		14707,
		13533,
		14709,
		13477,
		14712,
		13400,
		14718,
		13305,
		14727,
		13106,
		14743,
		12907,
		14762,
		12716,
		14784,
		12539,
		14807,
		12380,
		14827,
		12190,
		14844,
		11943,
		14855,
		11727,
		14863,
		11539,
		14870,
		11376,
		14871,
		11204,
		14868,
		10960,
		14858,
		10748,
		14845,
		10565,
		14829,
		10406,
		14809,
		10269,
		14786,
		10058,
		14761,
		9852,
		14734,
		9671,
		14705,
		9512,
		14674,
		9374,
		14641,
		9253,
		14608,
		9076,
		14821,
		13366,
		14821,
		13365,
		14821,
		13364,
		14821,
		13358,
		14821,
		13344,
		14821,
		13320,
		14819,
		13252,
		14817,
		13145,
		14815,
		13011,
		14814,
		12858,
		14817,
		12698,
		14823,
		12539,
		14832,
		12389,
		14841,
		12214,
		14850,
		11968,
		14856,
		11750,
		14861,
		11558,
		14866,
		11390,
		14867,
		11226,
		14862,
		10972,
		14853,
		10754,
		14840,
		10565,
		14823,
		10401,
		14803,
		10259,
		14780,
		10032,
		14754,
		9820,
		14725,
		9635,
		14694,
		9473,
		14661,
		9333,
		14627,
		9203,
		14593,
		8988,
		14557,
		8798,
		14923,
		13014,
		14922,
		13014,
		14922,
		13012,
		14922,
		13004,
		14920,
		12987,
		14919,
		12957,
		14915,
		12907,
		14909,
		12834,
		14902,
		12738,
		14894,
		12623,
		14888,
		12498,
		14883,
		12370,
		14880,
		12203,
		14878,
		11970,
		14875,
		11759,
		14873,
		11569,
		14874,
		11401,
		14872,
		11243,
		14865,
		10986,
		14855,
		10762,
		14842,
		10568,
		14825,
		10401,
		14804,
		10255,
		14781,
		10017,
		14754,
		9799,
		14725,
		9611,
		14692,
		9445,
		14658,
		9301,
		14623,
		9139,
		14587,
		8920,
		14548,
		8729,
		14509,
		8562,
		15008,
		12672,
		15008,
		12672,
		15008,
		12671,
		15007,
		12667,
		15005,
		12656,
		15001,
		12637,
		14997,
		12605,
		14989,
		12556,
		14978,
		12490,
		14966,
		12407,
		14953,
		12313,
		14940,
		12136,
		14927,
		11934,
		14914,
		11742,
		14903,
		11563,
		14896,
		11401,
		14889,
		11247,
		14879,
		10992,
		14866,
		10767,
		14851,
		10570,
		14833,
		10400,
		14812,
		10252,
		14789,
		10007,
		14761,
		9784,
		14731,
		9592,
		14698,
		9424,
		14663,
		9279,
		14627,
		9088,
		14588,
		8868,
		14548,
		8676,
		14508,
		8508,
		14467,
		8360,
		15080,
		12386,
		15080,
		12386,
		15079,
		12385,
		15078,
		12383,
		15076,
		12378,
		15072,
		12367,
		15066,
		12347,
		15057,
		12315,
		15045,
		12253,
		15030,
		12138,
		15012,
		11998,
		14993,
		11845,
		14972,
		11685,
		14951,
		11530,
		14935,
		11383,
		14920,
		11228,
		14904,
		10981,
		14887,
		10762,
		14870,
		10567,
		14850,
		10397,
		14827,
		10248,
		14803,
		9997,
		14774,
		9771,
		14743,
		9578,
		14710,
		9407,
		14674,
		9259,
		14637,
		9048,
		14596,
		8826,
		14555,
		8632,
		14514,
		8464,
		14471,
		8317,
		14427,
		8182,
		15139,
		12008,
		15139,
		12008,
		15138,
		12008,
		15137,
		12007,
		15135,
		12003,
		15130,
		11990,
		15124,
		11969,
		15115,
		11929,
		15102,
		11872,
		15086,
		11794,
		15064,
		11693,
		15041,
		11581,
		15013,
		11459,
		14987,
		11336,
		14966,
		11170,
		14944,
		10944,
		14921,
		10738,
		14898,
		10552,
		14875,
		10387,
		14850,
		10239,
		14824,
		9983,
		14794,
		9758,
		14762,
		9563,
		14728,
		9392,
		14692,
		9244,
		14653,
		9014,
		14611,
		8791,
		14569,
		8597,
		14526,
		8427,
		14481,
		8281,
		14436,
		8110,
		14391,
		7885,
		15188,
		11617,
		15188,
		11617,
		15187,
		11617,
		15186,
		11618,
		15183,
		11617,
		15179,
		11612,
		15173,
		11601,
		15163,
		11581,
		15150,
		11546,
		15133,
		11495,
		15110,
		11427,
		15083,
		11346,
		15051,
		11246,
		15024,
		11057,
		14996,
		10868,
		14967,
		10687,
		14938,
		10517,
		14911,
		10362,
		14882,
		10206,
		14853,
		9956,
		14821,
		9737,
		14787,
		9543,
		14752,
		9375,
		14715,
		9228,
		14675,
		8980,
		14632,
		8760,
		14589,
		8565,
		14544,
		8395,
		14498,
		8248,
		14451,
		8049,
		14404,
		7824,
		14357,
		7630,
		15228,
		11298,
		15228,
		11298,
		15227,
		11299,
		15226,
		11301,
		15223,
		11303,
		15219,
		11302,
		15213,
		11299,
		15204,
		11290,
		15191,
		11271,
		15174,
		11217,
		15150,
		11129,
		15119,
		11015,
		15087,
		10886,
		15057,
		10744,
		15024,
		10599,
		14990,
		10455,
		14957,
		10318,
		14924,
		10143,
		14891,
		9911,
		14856,
		9701,
		14820,
		9516,
		14782,
		9352,
		14744,
		9200,
		14703,
		8946,
		14659,
		8725,
		14615,
		8533,
		14568,
		8366,
		14521,
		8220,
		14472,
		7992,
		14423,
		7770,
		14374,
		7578,
		14315,
		7408,
		15260,
		10819,
		15260,
		10819,
		15259,
		10822,
		15258,
		10826,
		15256,
		10832,
		15251,
		10836,
		15246,
		10841,
		15237,
		10838,
		15225,
		10821,
		15207,
		10788,
		15183,
		10734,
		15151,
		10660,
		15120,
		10571,
		15087,
		10469,
		15049,
		10359,
		15012,
		10249,
		14974,
		10041,
		14937,
		9837,
		14900,
		9647,
		14860,
		9475,
		14820,
		9320,
		14779,
		9147,
		14736,
		8902,
		14691,
		8688,
		14646,
		8499,
		14598,
		8335,
		14549,
		8189,
		14499,
		7940,
		14448,
		7720,
		14397,
		7529,
		14347,
		7363,
		14256,
		7218,
		15285,
		10410,
		15285,
		10411,
		15285,
		10413,
		15284,
		10418,
		15282,
		10425,
		15278,
		10434,
		15272,
		10442,
		15264,
		10449,
		15252,
		10445,
		15235,
		10433,
		15210,
		10403,
		15179,
		10358,
		15149,
		10301,
		15113,
		10218,
		15073,
		10059,
		15033,
		9894,
		14991,
		9726,
		14951,
		9565,
		14909,
		9413,
		14865,
		9273,
		14822,
		9073,
		14777,
		8845,
		14730,
		8641,
		14682,
		8459,
		14633,
		8300,
		14583,
		8129,
		14531,
		7883,
		14479,
		7670,
		14426,
		7482,
		14373,
		7321,
		14305,
		7176,
		14201,
		6939,
		15305,
		9939,
		15305,
		9940,
		15305,
		9945,
		15304,
		9955,
		15302,
		9967,
		15298,
		9989,
		15293,
		10010,
		15286,
		10033,
		15274,
		10044,
		15258,
		10045,
		15233,
		10022,
		15205,
		9975,
		15174,
		9903,
		15136,
		9808,
		15095,
		9697,
		15053,
		9578,
		15009,
		9451,
		14965,
		9327,
		14918,
		9198,
		14871,
		8973,
		14825,
		8766,
		14775,
		8579,
		14725,
		8408,
		14675,
		8259,
		14622,
		8058,
		14569,
		7821,
		14515,
		7615,
		14460,
		7435,
		14405,
		7276,
		14350,
		7108,
		14256,
		6866,
		14149,
		6653,
		15321,
		9444,
		15321,
		9445,
		15321,
		9448,
		15320,
		9458,
		15317,
		9470,
		15314,
		9490,
		15310,
		9515,
		15302,
		9540,
		15292,
		9562,
		15276,
		9579,
		15251,
		9577,
		15226,
		9559,
		15195,
		9519,
		15156,
		9463,
		15116,
		9389,
		15071,
		9304,
		15025,
		9208,
		14978,
		9023,
		14927,
		8838,
		14878,
		8661,
		14827,
		8496,
		14774,
		8344,
		14722,
		8206,
		14667,
		7973,
		14612,
		7749,
		14556,
		7555,
		14499,
		7382,
		14443,
		7229,
		14385,
		7025,
		14322,
		6791,
		14210,
		6588,
		14100,
		6409,
		15333,
		8920,
		15333,
		8921,
		15332,
		8927,
		15332,
		8943,
		15329,
		8965,
		15326,
		9002,
		15322,
		9048,
		15316,
		9106,
		15307,
		9162,
		15291,
		9204,
		15267,
		9221,
		15244,
		9221,
		15212,
		9196,
		15175,
		9134,
		15133,
		9043,
		15088,
		8930,
		15040,
		8801,
		14990,
		8665,
		14938,
		8526,
		14886,
		8391,
		14830,
		8261,
		14775,
		8087,
		14719,
		7866,
		14661,
		7664,
		14603,
		7482,
		14544,
		7322,
		14485,
		7178,
		14426,
		6936,
		14367,
		6713,
		14281,
		6517,
		14166,
		6348,
		14054,
		6198,
		15341,
		8360,
		15341,
		8361,
		15341,
		8366,
		15341,
		8379,
		15339,
		8399,
		15336,
		8431,
		15332,
		8473,
		15326,
		8527,
		15318,
		8585,
		15302,
		8632,
		15281,
		8670,
		15258,
		8690,
		15227,
		8690,
		15191,
		8664,
		15149,
		8612,
		15104,
		8543,
		15055,
		8456,
		15001,
		8360,
		14948,
		8259,
		14892,
		8122,
		14834,
		7923,
		14776,
		7734,
		14716,
		7558,
		14656,
		7397,
		14595,
		7250,
		14534,
		7070,
		14472,
		6835,
		14410,
		6628,
		14350,
		6443,
		14243,
		6283,
		14125,
		6135,
		14010,
		5889,
		15348,
		7715,
		15348,
		7717,
		15348,
		7725,
		15347,
		7745,
		15345,
		7780,
		15343,
		7836,
		15339,
		7905,
		15334,
		8e3,
		15326,
		8103,
		15310,
		8193,
		15293,
		8239,
		15270,
		8270,
		15240,
		8287,
		15204,
		8283,
		15163,
		8260,
		15118,
		8223,
		15067,
		8143,
		15014,
		8014,
		14958,
		7873,
		14899,
		7723,
		14839,
		7573,
		14778,
		7430,
		14715,
		7293,
		14652,
		7164,
		14588,
		6931,
		14524,
		6720,
		14460,
		6531,
		14396,
		6362,
		14330,
		6210,
		14207,
		6015,
		14086,
		5781,
		13969,
		5576,
		15352,
		7114,
		15352,
		7116,
		15352,
		7128,
		15352,
		7159,
		15350,
		7195,
		15348,
		7237,
		15345,
		7299,
		15340,
		7374,
		15332,
		7457,
		15317,
		7544,
		15301,
		7633,
		15280,
		7703,
		15251,
		7754,
		15216,
		7775,
		15176,
		7767,
		15131,
		7733,
		15079,
		7670,
		15026,
		7588,
		14967,
		7492,
		14906,
		7387,
		14844,
		7278,
		14779,
		7171,
		14714,
		6965,
		14648,
		6770,
		14581,
		6587,
		14515,
		6420,
		14448,
		6269,
		14382,
		6123,
		14299,
		5881,
		14172,
		5665,
		14049,
		5477,
		13929,
		5310,
		15355,
		6329,
		15355,
		6330,
		15355,
		6339,
		15355,
		6362,
		15353,
		6410,
		15351,
		6472,
		15349,
		6572,
		15344,
		6688,
		15337,
		6835,
		15323,
		6985,
		15309,
		7142,
		15287,
		7220,
		15260,
		7277,
		15226,
		7310,
		15188,
		7326,
		15142,
		7318,
		15090,
		7285,
		15036,
		7239,
		14976,
		7177,
		14914,
		7045,
		14849,
		6892,
		14782,
		6736,
		14714,
		6581,
		14645,
		6433,
		14576,
		6293,
		14506,
		6164,
		14438,
		5946,
		14369,
		5733,
		14270,
		5540,
		14140,
		5369,
		14014,
		5216,
		13892,
		5043,
		15357,
		5483,
		15357,
		5484,
		15357,
		5496,
		15357,
		5528,
		15356,
		5597,
		15354,
		5692,
		15351,
		5835,
		15347,
		6011,
		15339,
		6195,
		15328,
		6317,
		15314,
		6446,
		15293,
		6566,
		15268,
		6668,
		15235,
		6746,
		15197,
		6796,
		15152,
		6811,
		15101,
		6790,
		15046,
		6748,
		14985,
		6673,
		14921,
		6583,
		14854,
		6479,
		14785,
		6371,
		14714,
		6259,
		14643,
		6149,
		14571,
		5946,
		14499,
		5750,
		14428,
		5567,
		14358,
		5401,
		14242,
		5250,
		14109,
		5111,
		13980,
		4870,
		13856,
		4657,
		15359,
		4555,
		15359,
		4557,
		15358,
		4573,
		15358,
		4633,
		15357,
		4715,
		15355,
		4841,
		15353,
		5061,
		15349,
		5216,
		15342,
		5391,
		15331,
		5577,
		15318,
		5770,
		15299,
		5967,
		15274,
		6150,
		15243,
		6223,
		15206,
		6280,
		15161,
		6310,
		15111,
		6317,
		15055,
		6300,
		14994,
		6262,
		14928,
		6208,
		14860,
		6141,
		14788,
		5994,
		14715,
		5838,
		14641,
		5684,
		14566,
		5529,
		14492,
		5384,
		14418,
		5247,
		14346,
		5121,
		14216,
		4892,
		14079,
		4682,
		13948,
		4496,
		13822,
		4330,
		15359,
		3498,
		15359,
		3501,
		15359,
		3520,
		15359,
		3598,
		15358,
		3719,
		15356,
		3860,
		15355,
		4137,
		15351,
		4305,
		15344,
		4563,
		15334,
		4809,
		15321,
		5116,
		15303,
		5273,
		15280,
		5418,
		15250,
		5547,
		15214,
		5653,
		15170,
		5722,
		15120,
		5761,
		15064,
		5763,
		15002,
		5733,
		14935,
		5673,
		14865,
		5597,
		14792,
		5504,
		14716,
		5400,
		14640,
		5294,
		14563,
		5185,
		14486,
		5041,
		14410,
		4841,
		14335,
		4655,
		14191,
		4482,
		14051,
		4325,
		13918,
		4183,
		13790,
		4012,
		15360,
		2282,
		15360,
		2285,
		15360,
		2306,
		15360,
		2401,
		15359,
		2547,
		15357,
		2748,
		15355,
		3103,
		15352,
		3349,
		15345,
		3675,
		15336,
		4020,
		15324,
		4272,
		15307,
		4496,
		15285,
		4716,
		15255,
		4908,
		15220,
		5086,
		15178,
		5170,
		15128,
		5214,
		15072,
		5234,
		15010,
		5231,
		14943,
		5206,
		14871,
		5166,
		14796,
		5102,
		14718,
		4971,
		14639,
		4833,
		14559,
		4687,
		14480,
		4541,
		14402,
		4401,
		14315,
		4268,
		14167,
		4142,
		14025,
		3958,
		13888,
		3747,
		13759,
		3556,
		15360,
		923,
		15360,
		925,
		15360,
		946,
		15360,
		1052,
		15359,
		1214,
		15357,
		1494,
		15356,
		1892,
		15352,
		2274,
		15346,
		2663,
		15338,
		3099,
		15326,
		3393,
		15309,
		3679,
		15288,
		3980,
		15260,
		4183,
		15226,
		4325,
		15185,
		4437,
		15136,
		4517,
		15080,
		4570,
		15018,
		4591,
		14950,
		4581,
		14877,
		4545,
		14800,
		4485,
		14720,
		4411,
		14638,
		4325,
		14556,
		4231,
		14475,
		4136,
		14395,
		3988,
		14297,
		3803,
		14145,
		3628,
		13999,
		3465,
		13861,
		3314,
		13729,
		3177,
		15360,
		263,
		15360,
		264,
		15360,
		272,
		15360,
		325,
		15359,
		407,
		15358,
		548,
		15356,
		780,
		15352,
		1144,
		15347,
		1580,
		15339,
		2099,
		15328,
		2425,
		15312,
		2795,
		15292,
		3133,
		15264,
		3329,
		15232,
		3517,
		15191,
		3689,
		15143,
		3819,
		15088,
		3923,
		15025,
		3978,
		14956,
		3999,
		14882,
		3979,
		14804,
		3931,
		14722,
		3855,
		14639,
		3756,
		14554,
		3645,
		14470,
		3529,
		14388,
		3409,
		14279,
		3289,
		14124,
		3173,
		13975,
		3055,
		13834,
		2848,
		13701,
		2658,
		15360,
		49,
		15360,
		49,
		15360,
		52,
		15360,
		75,
		15359,
		111,
		15358,
		201,
		15356,
		283,
		15353,
		519,
		15348,
		726,
		15340,
		1045,
		15329,
		1415,
		15314,
		1795,
		15295,
		2173,
		15269,
		2410,
		15237,
		2649,
		15197,
		2866,
		15150,
		3054,
		15095,
		3140,
		15032,
		3196,
		14963,
		3228,
		14888,
		3236,
		14808,
		3224,
		14725,
		3191,
		14639,
		3146,
		14553,
		3088,
		14466,
		2976,
		14382,
		2836,
		14262,
		2692,
		14103,
		2549,
		13952,
		2409,
		13808,
		2278,
		13674,
		2154,
		15360,
		4,
		15360,
		4,
		15360,
		4,
		15360,
		13,
		15359,
		33,
		15358,
		59,
		15357,
		112,
		15353,
		199,
		15348,
		302,
		15341,
		456,
		15331,
		628,
		15316,
		827,
		15297,
		1082,
		15272,
		1332,
		15241,
		1601,
		15202,
		1851,
		15156,
		2069,
		15101,
		2172,
		15039,
		2256,
		14970,
		2314,
		14894,
		2348,
		14813,
		2358,
		14728,
		2344,
		14640,
		2311,
		14551,
		2263,
		14463,
		2203,
		14376,
		2133,
		14247,
		2059,
		14084,
		1915,
		13930,
		1761,
		13784,
		1609,
		13648,
		1464,
		15360,
		0,
		15360,
		0,
		15360,
		0,
		15360,
		3,
		15359,
		18,
		15358,
		26,
		15357,
		53,
		15354,
		80,
		15348,
		97,
		15341,
		165,
		15332,
		238,
		15318,
		326,
		15299,
		427,
		15275,
		529,
		15245,
		654,
		15207,
		771,
		15161,
		885,
		15108,
		994,
		15046,
		1089,
		14976,
		1170,
		14900,
		1229,
		14817,
		1266,
		14731,
		1284,
		14641,
		1282,
		14550,
		1260,
		14460,
		1223,
		14370,
		1174,
		14232,
		1116,
		14066,
		1050,
		13909,
		981,
		13761,
		910,
		13623,
		839
	]), Cf = null, wf = class {
		constructor(e = {}) {
			let { canvas: t = me(), context: n = null, depth: r = !0, stencil: i = !1, alpha: a = !1, antialias: o = !1, premultipliedAlpha: s = !0, preserveDrawingBuffer: c = !1, powerPreference: l = "default", failIfMajorPerformanceCaveat: u = !1, reversedDepthBuffer: d = !1 } = e;
			this.isWebGLRenderer = !0;
			let f;
			if (n !== null) {
				if (typeof WebGLRenderingContext < "u" && n instanceof WebGLRenderingContext) throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
				f = n.getContextAttributes().alpha;
			} else f = a;
			let p = /* @__PURE__ */ new Set([
				jn,
				An,
				On
			]), m = /* @__PURE__ */ new Set([
				ln,
				mn,
				fn,
				yn,
				_n,
				vn
			]), h = /* @__PURE__ */ new Uint32Array(4), g = /* @__PURE__ */ new Int32Array(4), _ = null, v = null, y = [], b = [];
			this.domElement = t, this.debug = {
				checkShaderErrors: !0,
				onShaderError: null
			}, this.autoClear = !0, this.autoClearColor = !0, this.autoClearDepth = !0, this.autoClearStencil = !0, this.sortObjects = !0, this.clippingPlanes = [], this.localClippingEnabled = !1, this.toneMapping = 0, this.toneMappingExposure = 1, this.transmissionResolutionScale = 1;
			let x = this, S = !1;
			this._outputColorSpace = Cr;
			let C = 0, w = 0, T = null, E = -1, D = null, O = new Zr(), k = new Zr(), A = null, ee = new q(0), te = 0, j = t.width, M = t.height, N = 1, ne = null, re = null, ie = new Zr(0, 0, j, M), ae = new Zr(0, 0, j, M), oe = !1, se = new ls(), ce = !1, le = !1, P = new K(), ue = new U(), de = new Zr(), fe = {
				background: null,
				fog: null,
				environment: null,
				overrideMaterial: null,
				isScene: !0
			}, pe = !1;
			function ve() {
				return T === null ? N : 1;
			}
			let L = n;
			function ye(e, n) {
				return t.getContext(e, n);
			}
			try {
				let e = {
					alpha: !0,
					depth: r,
					stencil: i,
					antialias: o,
					premultipliedAlpha: s,
					preserveDrawingBuffer: c,
					powerPreference: l,
					failIfMajorPerformanceCaveat: u
				};
				if ("setAttribute" in t && t.setAttribute("data-engine", "three.js r181"), t.addEventListener("webglcontextlost", He, !1), t.addEventListener("webglcontextrestored", Ue, !1), t.addEventListener("webglcontextcreationerror", We, !1), L === null) {
					let t = "webgl2";
					if (L = ye(t, e), L === null) throw ye(t) ? Error("Error creating WebGL context with your selected attributes.") : Error("Error creating WebGL context.");
				}
			} catch (e) {
				throw e("WebGLRenderer: " + e.message), e;
			}
			let be, xe, R, Se, z, B, Ce, we, Te, Ee, De, Oe, ke, Ae, je, Me, Ne, Pe, V, Fe, Ie, Le, Re, ze;
			function Be() {
				be = new Ll(L), be.init(), Le = new bd(L, be), xe = new Tl(L, be, e, Le), R = new vd(L, be), xe.reversedDepthBuffer && d && R.buffers.depth.setReversed(!0), Se = new Bl(L), z = new od(), B = new yd(L, be, R, z, xe, Le, Se), Ce = new Dl(x), we = new Il(x), Te = new xl(L), Re = new Cl(L, Te), Ee = new Rl(L, Te, Se, Re), De = new Hl(L, Ee, Te, Se), V = new Vl(L, xe, B), Me = new El(z), Oe = new ad(x, Ce, we, be, xe, Re, Me), ke = new xd(x, z), Ae = new ud(), je = new gd(be), Pe = new Sl(x, Ce, we, R, De, f, s), Ne = new _d(x, De, xe), ze = new Sd(L, Se, xe, R), Fe = new wl(L, be, Se), Ie = new zl(L, be, Se), Se.programs = Oe.programs, x.capabilities = xe, x.extensions = be, x.properties = z, x.renderLists = Ae, x.shadowMap = Ne, x.state = R, x.info = Se;
			}
			Be();
			let Ve = new yf(x, L);
			this.xr = Ve, this.getContext = function() {
				return L;
			}, this.getContextAttributes = function() {
				return L.getContextAttributes();
			}, this.forceContextLoss = function() {
				let e = be.get("WEBGL_lose_context");
				e && e.loseContext();
			}, this.forceContextRestore = function() {
				let e = be.get("WEBGL_lose_context");
				e && e.restoreContext();
			}, this.getPixelRatio = function() {
				return N;
			}, this.setPixelRatio = function(e) {
				e !== void 0 && (N = e, this.setSize(j, M, !1));
			}, this.getSize = function(e) {
				return e.set(j, M);
			}, this.setSize = function(e, n, r = !0) {
				if (Ve.isPresenting) {
					F("WebGLRenderer: Can't change size while VR device is presenting.");
					return;
				}
				j = e, M = n, t.width = Math.floor(e * N), t.height = Math.floor(n * N), r === !0 && (t.style.width = e + "px", t.style.height = n + "px"), this.setViewport(0, 0, e, n);
			}, this.getDrawingBufferSize = function(e) {
				return e.set(j * N, M * N).floor();
			}, this.setDrawingBufferSize = function(e, n, r) {
				j = e, M = n, N = r, t.width = Math.floor(e * r), t.height = Math.floor(n * r), this.setViewport(0, 0, e, n);
			}, this.getCurrentViewport = function(e) {
				return e.copy(O);
			}, this.getViewport = function(e) {
				return e.copy(ie);
			}, this.setViewport = function(e, t, n, r) {
				e.isVector4 ? ie.set(e.x, e.y, e.z, e.w) : ie.set(e, t, n, r), R.viewport(O.copy(ie).multiplyScalar(N).round());
			}, this.getScissor = function(e) {
				return e.copy(ae);
			}, this.setScissor = function(e, t, n, r) {
				e.isVector4 ? ae.set(e.x, e.y, e.z, e.w) : ae.set(e, t, n, r), R.scissor(k.copy(ae).multiplyScalar(N).round());
			}, this.getScissorTest = function() {
				return oe;
			}, this.setScissorTest = function(e) {
				R.setScissorTest(oe = e);
			}, this.setOpaqueSort = function(e) {
				ne = e;
			}, this.setTransparentSort = function(e) {
				re = e;
			}, this.getClearColor = function(e) {
				return e.copy(Pe.getClearColor());
			}, this.setClearColor = function() {
				Pe.setClearColor(...arguments);
			}, this.getClearAlpha = function() {
				return Pe.getClearAlpha();
			}, this.setClearAlpha = function() {
				Pe.setClearAlpha(...arguments);
			}, this.clear = function(e = !0, t = !0, n = !0) {
				let r = 0;
				if (e) {
					let e = !1;
					if (T !== null) {
						let t = T.texture.format;
						e = p.has(t);
					}
					if (e) {
						let e = T.texture.type, t = m.has(e), n = Pe.getClearColor(), r = Pe.getClearAlpha(), i = n.r, a = n.g, o = n.b;
						t ? (h[0] = i, h[1] = a, h[2] = o, h[3] = r, L.clearBufferuiv(L.COLOR, 0, h)) : (g[0] = i, g[1] = a, g[2] = o, g[3] = r, L.clearBufferiv(L.COLOR, 0, g));
					} else r |= L.COLOR_BUFFER_BIT;
				}
				t && (r |= L.DEPTH_BUFFER_BIT), n && (r |= L.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), L.clear(r);
			}, this.clearColor = function() {
				this.clear(!0, !1, !1);
			}, this.clearDepth = function() {
				this.clear(!1, !0, !1);
			}, this.clearStencil = function() {
				this.clear(!1, !1, !0);
			}, this.dispose = function() {
				t.removeEventListener("webglcontextlost", He, !1), t.removeEventListener("webglcontextrestored", Ue, !1), t.removeEventListener("webglcontextcreationerror", We, !1), Pe.dispose(), Ae.dispose(), je.dispose(), z.dispose(), Ce.dispose(), we.dispose(), De.dispose(), Re.dispose(), ze.dispose(), Oe.dispose(), Ve.dispose(), Ve.removeEventListener("sessionstart", Ze), Ve.removeEventListener("sessionend", Qe), $e.stop();
			};
			function He(e) {
				e.preventDefault(), he("WebGLRenderer: Context Lost."), S = !0;
			}
			function Ue() {
				he("WebGLRenderer: Context Restored."), S = !1;
				let e = Se.autoReset, t = Ne.enabled, n = Ne.autoUpdate, r = Ne.needsUpdate, i = Ne.type;
				Be(), Se.autoReset = e, Ne.enabled = t, Ne.autoUpdate = n, Ne.needsUpdate = r, Ne.type = i;
			}
			function We(e) {
				I("WebGLRenderer: A WebGL context could not be created. Reason: ", e.statusMessage);
			}
			function Ge(e) {
				let t = e.target;
				t.removeEventListener("dispose", Ge), Ke(t);
			}
			function Ke(e) {
				qe(e), z.remove(e);
			}
			function qe(e) {
				let t = z.get(e).programs;
				t !== void 0 && (t.forEach(function(e) {
					Oe.releaseProgram(e);
				}), e.isShaderMaterial && Oe.releaseShaderCache(e));
			}
			this.renderBufferDirect = function(e, t, n, r, i, a) {
				t === null && (t = fe);
				let o = i.isMesh && i.matrixWorld.determinant() < 0, s = ct(e, t, n, r, i);
				R.setMaterial(r, o);
				let c = n.index, l = 1;
				if (r.wireframe === !0) {
					if (c = Ee.getWireframeAttribute(n), c === void 0) return;
					l = 2;
				}
				let u = n.drawRange, d = n.attributes.position, f = u.start * l, p = (u.start + u.count) * l;
				a !== null && (f = Math.max(f, a.start * l), p = Math.min(p, (a.start + a.count) * l)), c === null ? d != null && (f = Math.max(f, 0), p = Math.min(p, d.count)) : (f = Math.max(f, 0), p = Math.min(p, c.count));
				let m = p - f;
				if (m < 0 || m === Infinity) return;
				Re.setup(i, r, s, n, c);
				let h, g = Fe;
				if (c !== null && (h = Te.get(c), g = Ie, g.setIndex(h)), i.isMesh) r.wireframe === !0 ? (R.setLineWidth(r.wireframeLinewidth * ve()), g.setMode(L.LINES)) : g.setMode(L.TRIANGLES);
				else if (i.isLine) {
					let e = r.linewidth;
					e === void 0 && (e = 1), R.setLineWidth(e * ve()), i.isLineSegments ? g.setMode(L.LINES) : i.isLineLoop ? g.setMode(L.LINE_LOOP) : g.setMode(L.LINE_STRIP);
				} else i.isPoints ? g.setMode(L.POINTS) : i.isSprite && g.setMode(L.TRIANGLES);
				if (i.isBatchedMesh) if (i._multiDrawInstances !== null) ge("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."), g.renderMultiDrawInstances(i._multiDrawStarts, i._multiDrawCounts, i._multiDrawCount, i._multiDrawInstances);
				else if (be.get("WEBGL_multi_draw")) g.renderMultiDraw(i._multiDrawStarts, i._multiDrawCounts, i._multiDrawCount);
				else {
					let e = i._multiDrawStarts, t = i._multiDrawCounts, n = i._multiDrawCount, a = c ? Te.get(c).bytesPerElement : 1, o = z.get(r).currentProgram.getUniforms();
					for (let r = 0; r < n; r++) o.setValue(L, "_gl_DrawID", r), g.render(e[r] / a, t[r]);
				}
				else if (i.isInstancedMesh) g.renderInstances(f, m, i.count);
				else if (n.isInstancedBufferGeometry) {
					let e = n._maxInstanceCount === void 0 ? Infinity : n._maxInstanceCount, t = Math.min(n.instanceCount, e);
					g.renderInstances(f, m, t);
				} else g.render(f, m);
			};
			function Je(e, t, n) {
				e.transparent === !0 && e.side === 2 && e.forceSinglePass === !1 ? (e.side = 1, e.needsUpdate = !0, at(e, t, n), e.side = 0, e.needsUpdate = !0, at(e, t, n), e.side = 2) : at(e, t, n);
			}
			this.compile = function(e, t, n = null) {
				n === null && (n = e), v = je.get(n), v.init(t), b.push(v), n.traverseVisible(function(e) {
					e.isLight && e.layers.test(t.layers) && (v.pushLight(e), e.castShadow && v.pushShadow(e));
				}), e !== n && e.traverseVisible(function(e) {
					e.isLight && e.layers.test(t.layers) && (v.pushLight(e), e.castShadow && v.pushShadow(e));
				}), v.setupLights();
				let r = /* @__PURE__ */ new Set();
				return e.traverse(function(e) {
					if (!(e.isMesh || e.isPoints || e.isLine || e.isSprite)) return;
					let t = e.material;
					if (t) if (Array.isArray(t)) for (let i = 0; i < t.length; i++) {
						let a = t[i];
						Je(a, n, e), r.add(a);
					}
					else Je(t, n, e), r.add(t);
				}), v = b.pop(), r;
			}, this.compileAsync = function(e, t, n = null) {
				let r = this.compile(e, t, n);
				return new Promise((t) => {
					function n() {
						if (r.forEach(function(e) {
							z.get(e).currentProgram.isReady() && r.delete(e);
						}), r.size === 0) {
							t(e);
							return;
						}
						setTimeout(n, 10);
					}
					be.get("KHR_parallel_shader_compile") === null ? setTimeout(n, 10) : n();
				});
			};
			let Ye = null;
			function Xe(e) {
				Ye && Ye(e);
			}
			function Ze() {
				$e.stop();
			}
			function Qe() {
				$e.start();
			}
			let $e = new bl();
			$e.setAnimationLoop(Xe), typeof self < "u" && $e.setContext(self), this.setAnimationLoop = function(e) {
				Ye = e, Ve.setAnimationLoop(e), e === null ? $e.stop() : $e.start();
			}, Ve.addEventListener("sessionstart", Ze), Ve.addEventListener("sessionend", Qe), this.render = function(e, t) {
				if (t !== void 0 && t.isCamera !== !0) {
					I("WebGLRenderer.render: camera is not an instance of THREE.Camera.");
					return;
				}
				if (S === !0) return;
				if (e.matrixWorldAutoUpdate === !0 && e.updateMatrixWorld(), t.parent === null && t.matrixWorldAutoUpdate === !0 && t.updateMatrixWorld(), Ve.enabled === !0 && Ve.isPresenting === !0 && (Ve.cameraAutoUpdate === !0 && Ve.updateCamera(t), t = Ve.getCamera()), e.isScene === !0 && e.onBeforeRender(x, e, t, T), v = je.get(e, b.length), v.init(t), b.push(v), P.multiplyMatrices(t.projectionMatrix, t.matrixWorldInverse), se.setFromProjectionMatrix(P, kr, t.reversedDepth), le = this.localClippingEnabled, ce = Me.init(this.clippingPlanes, le), _ = Ae.get(e, y.length), _.init(), y.push(_), Ve.enabled === !0 && Ve.isPresenting === !0) {
					let e = x.xr.getDepthSensingMesh();
					e !== null && et(e, t, -Infinity, x.sortObjects);
				}
				et(e, t, 0, x.sortObjects), _.finish(), x.sortObjects === !0 && _.sort(ne, re), pe = Ve.enabled === !1 || Ve.isPresenting === !1 || Ve.hasDepthSensing() === !1, pe && Pe.addToRenderList(_, e), this.info.render.frame++, ce === !0 && Me.beginShadows();
				let n = v.state.shadowsArray;
				Ne.render(n, e, t), ce === !0 && Me.endShadows(), this.info.autoReset === !0 && this.info.reset();
				let r = _.opaque, i = _.transmissive;
				if (v.setupLights(), t.isArrayCamera) {
					let n = t.cameras;
					if (i.length > 0) for (let t = 0, a = n.length; t < a; t++) {
						let a = n[t];
						nt(r, i, e, a);
					}
					pe && Pe.render(e);
					for (let t = 0, r = n.length; t < r; t++) {
						let r = n[t];
						tt(_, e, r, r.viewport);
					}
				} else i.length > 0 && nt(r, i, e, t), pe && Pe.render(e), tt(_, e, t);
				T !== null && w === 0 && (B.updateMultisampleRenderTarget(T), B.updateRenderTargetMipmap(T)), e.isScene === !0 && e.onAfterRender(x, e, t), Re.resetDefaultState(), E = -1, D = null, b.pop(), b.length > 0 ? (v = b[b.length - 1], ce === !0 && Me.setGlobalState(x.clippingPlanes, v.state.camera)) : v = null, y.pop(), _ = y.length > 0 ? y[y.length - 1] : null;
			};
			function et(e, t, n, r) {
				if (e.visible === !1) return;
				if (e.layers.test(t.layers)) {
					if (e.isGroup) n = e.renderOrder;
					else if (e.isLOD) e.autoUpdate === !0 && e.update(t);
					else if (e.isLight) v.pushLight(e), e.castShadow && v.pushShadow(e);
					else if (e.isSprite) {
						if (!e.frustumCulled || se.intersectsSprite(e)) {
							r && de.setFromMatrixPosition(e.matrixWorld).applyMatrix4(P);
							let t = De.update(e), i = e.material;
							i.visible && _.push(e, t, i, n, de.z, null);
						}
					} else if ((e.isMesh || e.isLine || e.isPoints) && (!e.frustumCulled || se.intersectsObject(e))) {
						let t = De.update(e), i = e.material;
						if (r && (e.boundingSphere === void 0 ? (t.boundingSphere === null && t.computeBoundingSphere(), de.copy(t.boundingSphere.center)) : (e.boundingSphere === null && e.computeBoundingSphere(), de.copy(e.boundingSphere.center)), de.applyMatrix4(e.matrixWorld).applyMatrix4(P)), Array.isArray(i)) {
							let r = t.groups;
							for (let a = 0, o = r.length; a < o; a++) {
								let o = r[a], s = i[o.materialIndex];
								s && s.visible && _.push(e, t, s, n, de.z, o);
							}
						} else i.visible && _.push(e, t, i, n, de.z, null);
					}
				}
				let i = e.children;
				for (let e = 0, a = i.length; e < a; e++) et(i[e], t, n, r);
			}
			function tt(e, t, n, r) {
				let { opaque: i, transmissive: a, transparent: o } = e;
				v.setupLightsView(n), ce === !0 && Me.setGlobalState(x.clippingPlanes, n), r && R.viewport(O.copy(r)), i.length > 0 && rt(i, t, n), a.length > 0 && rt(a, t, n), o.length > 0 && rt(o, t, n), R.buffers.depth.setTest(!0), R.buffers.depth.setMask(!0), R.buffers.color.setMask(!0), R.setPolygonOffset(!1);
			}
			function nt(e, t, n, r) {
				if ((n.isScene === !0 ? n.overrideMaterial : null) !== null) return;
				v.state.transmissionRenderTarget[r.id] === void 0 && (v.state.transmissionRenderTarget[r.id] = new $r(1, 1, {
					generateMipmaps: !0,
					type: be.has("EXT_color_buffer_half_float") || be.has("EXT_color_buffer_float") ? gn : ln,
					minFilter: cn,
					samples: 4,
					stencilBuffer: i,
					resolveDepthBuffer: !1,
					resolveStencilBuffer: !1,
					colorSpace: G.workingColorSpace
				}));
				let a = v.state.transmissionRenderTarget[r.id], o = r.viewport || O;
				a.setSize(o.z * x.transmissionResolutionScale, o.w * x.transmissionResolutionScale);
				let s = x.getRenderTarget(), c = x.getActiveCubeFace(), l = x.getActiveMipmapLevel();
				x.setRenderTarget(a), x.getClearColor(ee), te = x.getClearAlpha(), te < 1 && x.setClearColor(16777215, .5), x.clear(), pe && Pe.render(n);
				let u = x.toneMapping;
				x.toneMapping = 0;
				let d = r.viewport;
				if (r.viewport !== void 0 && (r.viewport = void 0), v.setupLightsView(r), ce === !0 && Me.setGlobalState(x.clippingPlanes, r), rt(e, n, r), B.updateMultisampleRenderTarget(a), B.updateRenderTargetMipmap(a), be.has("WEBGL_multisampled_render_to_texture") === !1) {
					let e = !1;
					for (let i = 0, a = t.length; i < a; i++) {
						let { object: a, geometry: o, material: s, group: c } = t[i];
						if (s.side === 2 && a.layers.test(r.layers)) {
							let t = s.side;
							s.side = 1, s.needsUpdate = !0, it(a, n, r, o, s, c), s.side = t, s.needsUpdate = !0, e = !0;
						}
					}
					e === !0 && (B.updateMultisampleRenderTarget(a), B.updateRenderTargetMipmap(a));
				}
				x.setRenderTarget(s, c, l), x.setClearColor(ee, te), d !== void 0 && (r.viewport = d), x.toneMapping = u;
			}
			function rt(e, t, n) {
				let r = t.isScene === !0 ? t.overrideMaterial : null;
				for (let i = 0, a = e.length; i < a; i++) {
					let a = e[i], { object: o, geometry: s, group: c } = a, l = a.material;
					l.allowOverride === !0 && r !== null && (l = r), o.layers.test(n.layers) && it(o, t, n, s, l, c);
				}
			}
			function it(e, t, n, r, i, a) {
				e.onBeforeRender(x, t, n, r, i, a), e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse, e.matrixWorld), e.normalMatrix.getNormalMatrix(e.modelViewMatrix), i.onBeforeRender(x, t, n, r, e, a), i.transparent === !0 && i.side === 2 && i.forceSinglePass === !1 ? (i.side = 1, i.needsUpdate = !0, x.renderBufferDirect(n, t, r, i, e, a), i.side = 0, i.needsUpdate = !0, x.renderBufferDirect(n, t, r, i, e, a), i.side = 2) : x.renderBufferDirect(n, t, r, i, e, a), e.onAfterRender(x, t, n, r, i, a);
			}
			function at(e, t, n) {
				t.isScene !== !0 && (t = fe);
				let r = z.get(e), i = v.state.lights, a = v.state.shadowsArray, o = i.state.version, s = Oe.getParameters(e, i.state, a, t, n), c = Oe.getProgramCacheKey(s), l = r.programs;
				r.environment = e.isMeshStandardMaterial ? t.environment : null, r.fog = t.fog, r.envMap = (e.isMeshStandardMaterial ? we : Ce).get(e.envMap || r.environment), r.envMapRotation = r.environment !== null && e.envMap === null ? t.environmentRotation : e.envMapRotation, l === void 0 && (e.addEventListener("dispose", Ge), l = /* @__PURE__ */ new Map(), r.programs = l);
				let u = l.get(c);
				if (u !== void 0) {
					if (r.currentProgram === u && r.lightsStateVersion === o) return st(e, s), u;
				} else s.uniforms = Oe.getUniforms(e), e.onBeforeCompile(s, x), u = Oe.acquireProgram(s, c), l.set(c, u), r.uniforms = s.uniforms;
				let d = r.uniforms;
				return (!e.isShaderMaterial && !e.isRawShaderMaterial || e.clipping === !0) && (d.clippingPlanes = Me.uniform), st(e, s), r.needsLights = ut(e), r.lightsStateVersion = o, r.needsLights && (d.ambientLightColor.value = i.state.ambient, d.lightProbe.value = i.state.probe, d.directionalLights.value = i.state.directional, d.directionalLightShadows.value = i.state.directionalShadow, d.spotLights.value = i.state.spot, d.spotLightShadows.value = i.state.spotShadow, d.rectAreaLights.value = i.state.rectArea, d.ltc_1.value = i.state.rectAreaLTC1, d.ltc_2.value = i.state.rectAreaLTC2, d.pointLights.value = i.state.point, d.pointLightShadows.value = i.state.pointShadow, d.hemisphereLights.value = i.state.hemi, d.directionalShadowMap.value = i.state.directionalShadowMap, d.directionalShadowMatrix.value = i.state.directionalShadowMatrix, d.spotShadowMap.value = i.state.spotShadowMap, d.spotLightMatrix.value = i.state.spotLightMatrix, d.spotLightMap.value = i.state.spotLightMap, d.pointShadowMap.value = i.state.pointShadowMap, d.pointShadowMatrix.value = i.state.pointShadowMatrix), r.currentProgram = u, r.uniformsList = null, u;
			}
			function ot(e) {
				if (e.uniformsList === null) {
					let t = e.currentProgram.getUniforms();
					e.uniformsList = ef.seqWithValue(t.seq, e.uniforms);
				}
				return e.uniformsList;
			}
			function st(e, t) {
				let n = z.get(e);
				n.outputColorSpace = t.outputColorSpace, n.batching = t.batching, n.batchingColor = t.batchingColor, n.instancing = t.instancing, n.instancingColor = t.instancingColor, n.instancingMorph = t.instancingMorph, n.skinning = t.skinning, n.morphTargets = t.morphTargets, n.morphNormals = t.morphNormals, n.morphColors = t.morphColors, n.morphTargetsCount = t.morphTargetsCount, n.numClippingPlanes = t.numClippingPlanes, n.numIntersection = t.numClipIntersection, n.vertexAlphas = t.vertexAlphas, n.vertexTangents = t.vertexTangents, n.toneMapping = t.toneMapping;
			}
			function ct(e, t, n, r, i) {
				t.isScene !== !0 && (t = fe), B.resetTextureUnits();
				let a = t.fog, o = r.isMeshStandardMaterial ? t.environment : null, s = T === null ? x.outputColorSpace : T.isXRRenderTarget === !0 ? T.texture.colorSpace : wr, c = (r.isMeshStandardMaterial ? we : Ce).get(r.envMap || o), l = r.vertexColors === !0 && !!n.attributes.color && n.attributes.color.itemSize === 4, u = !!n.attributes.tangent && (!!r.normalMap || r.anisotropy > 0), d = !!n.morphAttributes.position, f = !!n.morphAttributes.normal, p = !!n.morphAttributes.color, m = 0;
				r.toneMapped && (T === null || T.isXRRenderTarget === !0) && (m = x.toneMapping);
				let h = n.morphAttributes.position || n.morphAttributes.normal || n.morphAttributes.color, g = h === void 0 ? 0 : h.length, _ = z.get(r), y = v.state.lights;
				if (ce === !0 && (le === !0 || e !== D)) {
					let t = e === D && r.id === E;
					Me.setState(r, e, t);
				}
				let b = !1;
				r.version === _.__version ? _.needsLights && _.lightsStateVersion !== y.state.version ? b = !0 : _.outputColorSpace === s ? i.isBatchedMesh && _.batching === !1 || !i.isBatchedMesh && _.batching === !0 || i.isBatchedMesh && _.batchingColor === !0 && i.colorTexture === null || i.isBatchedMesh && _.batchingColor === !1 && i.colorTexture !== null || i.isInstancedMesh && _.instancing === !1 || !i.isInstancedMesh && _.instancing === !0 || i.isSkinnedMesh && _.skinning === !1 || !i.isSkinnedMesh && _.skinning === !0 || i.isInstancedMesh && _.instancingColor === !0 && i.instanceColor === null || i.isInstancedMesh && _.instancingColor === !1 && i.instanceColor !== null || i.isInstancedMesh && _.instancingMorph === !0 && i.morphTexture === null || i.isInstancedMesh && _.instancingMorph === !1 && i.morphTexture !== null ? b = !0 : _.envMap === c ? r.fog === !0 && _.fog !== a || _.numClippingPlanes !== void 0 && (_.numClippingPlanes !== Me.numPlanes || _.numIntersection !== Me.numIntersection) ? b = !0 : _.vertexAlphas === l && _.vertexTangents === u && _.morphTargets === d && _.morphNormals === f && _.morphColors === p && _.toneMapping === m ? _.morphTargetsCount !== g && (b = !0) : b = !0 : b = !0 : b = !0 : (b = !0, _.__version = r.version);
				let S = _.currentProgram;
				b === !0 && (S = at(r, t, i));
				let C = !1, w = !1, O = !1, k = S.getUniforms(), A = _.uniforms;
				if (R.useProgram(S.program) && (C = !0, w = !0, O = !0), r.id !== E && (E = r.id, w = !0), C || D !== e) {
					R.buffers.depth.getReversed() && e.reversedDepth !== !0 && (e._reversedDepth = !0, e.updateProjectionMatrix()), k.setValue(L, "projectionMatrix", e.projectionMatrix), k.setValue(L, "viewMatrix", e.matrixWorldInverse);
					let t = k.map.cameraPosition;
					t !== void 0 && t.setValue(L, ue.setFromMatrixPosition(e.matrixWorld)), xe.logarithmicDepthBuffer && k.setValue(L, "logDepthBufFC", 2 / (Math.log(e.far + 1) / Math.LN2)), (r.isMeshPhongMaterial || r.isMeshToonMaterial || r.isMeshLambertMaterial || r.isMeshBasicMaterial || r.isMeshStandardMaterial || r.isShaderMaterial) && k.setValue(L, "isOrthographic", e.isOrthographicCamera === !0), D !== e && (D = e, w = !0, O = !0);
				}
				if (i.isSkinnedMesh) {
					k.setOptional(L, i, "bindMatrix"), k.setOptional(L, i, "bindMatrixInverse");
					let e = i.skeleton;
					e && (e.boneTexture === null && e.computeBoneTexture(), k.setValue(L, "boneTexture", e.boneTexture, B));
				}
				i.isBatchedMesh && (k.setOptional(L, i, "batchingTexture"), k.setValue(L, "batchingTexture", i._matricesTexture, B), k.setOptional(L, i, "batchingIdTexture"), k.setValue(L, "batchingIdTexture", i._indirectTexture, B), k.setOptional(L, i, "batchingColorTexture"), i._colorsTexture !== null && k.setValue(L, "batchingColorTexture", i._colorsTexture, B));
				let ee = n.morphAttributes;
				if ((ee.position !== void 0 || ee.normal !== void 0 || ee.color !== void 0) && V.update(i, n, S), (w || _.receiveShadow !== i.receiveShadow) && (_.receiveShadow = i.receiveShadow, k.setValue(L, "receiveShadow", i.receiveShadow)), r.isMeshGouraudMaterial && r.envMap !== null && (A.envMap.value = c, A.flipEnvMap.value = c.isCubeTexture && c.isRenderTargetTexture === !1 ? -1 : 1), r.isMeshStandardMaterial && r.envMap === null && t.environment !== null && (A.envMapIntensity.value = t.environmentIntensity), A.dfgLUT !== void 0 && (A.dfgLUT.value = Cd()), w && (k.setValue(L, "toneMappingExposure", x.toneMappingExposure), _.needsLights && lt(A, O), a && r.fog === !0 && ke.refreshFogUniforms(A, a), ke.refreshMaterialUniforms(A, r, N, M, v.state.transmissionRenderTarget[e.id]), ef.upload(L, ot(_), A, B)), r.isShaderMaterial && r.uniformsNeedUpdate === !0 && (ef.upload(L, ot(_), A, B), r.uniformsNeedUpdate = !1), r.isSpriteMaterial && k.setValue(L, "center", i.center), k.setValue(L, "modelViewMatrix", i.modelViewMatrix), k.setValue(L, "normalMatrix", i.normalMatrix), k.setValue(L, "modelMatrix", i.matrixWorld), r.isShaderMaterial || r.isRawShaderMaterial) {
					let e = r.uniformsGroups;
					for (let t = 0, n = e.length; t < n; t++) {
						let n = e[t];
						ze.update(n, S), ze.bind(n, S);
					}
				}
				return S;
			}
			function lt(e, t) {
				e.ambientLightColor.needsUpdate = t, e.lightProbe.needsUpdate = t, e.directionalLights.needsUpdate = t, e.directionalLightShadows.needsUpdate = t, e.pointLights.needsUpdate = t, e.pointLightShadows.needsUpdate = t, e.spotLights.needsUpdate = t, e.spotLightShadows.needsUpdate = t, e.rectAreaLights.needsUpdate = t, e.hemisphereLights.needsUpdate = t;
			}
			function ut(e) {
				return e.isMeshLambertMaterial || e.isMeshToonMaterial || e.isMeshPhongMaterial || e.isMeshStandardMaterial || e.isShadowMaterial || e.isShaderMaterial && e.lights === !0;
			}
			this.getActiveCubeFace = function() {
				return C;
			}, this.getActiveMipmapLevel = function() {
				return w;
			}, this.getRenderTarget = function() {
				return T;
			}, this.setRenderTargetTextures = function(e, t, n) {
				let r = z.get(e);
				r.__autoAllocateDepthBuffer = e.resolveDepthBuffer === !1, r.__autoAllocateDepthBuffer === !1 && (r.__useRenderToTexture = !1), z.get(e.texture).__webglTexture = t, z.get(e.depthTexture).__webglTexture = r.__autoAllocateDepthBuffer ? void 0 : n, r.__hasExternalTextures = !0;
			}, this.setRenderTargetFramebuffer = function(e, t) {
				let n = z.get(e);
				n.__webglFramebuffer = t, n.__useDefaultFramebuffer = t === void 0;
			};
			let dt = L.createFramebuffer();
			this.setRenderTarget = function(e, t = 0, n = 0) {
				T = e, C = t, w = n;
				let r = !0, i = null, a = !1, o = !1;
				if (e) {
					let s = z.get(e);
					if (s.__useDefaultFramebuffer !== void 0) R.bindFramebuffer(L.FRAMEBUFFER, null), r = !1;
					else if (s.__webglFramebuffer === void 0) B.setupRenderTarget(e);
					else if (s.__hasExternalTextures) B.rebindTextures(e, z.get(e.texture).__webglTexture, z.get(e.depthTexture).__webglTexture);
					else if (e.depthBuffer) {
						let t = e.depthTexture;
						if (s.__boundDepthTexture !== t) {
							if (t !== null && z.has(t) && (e.width !== t.image.width || e.height !== t.image.height)) throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");
							B.setupDepthRenderbuffer(e);
						}
					}
					let c = e.texture;
					(c.isData3DTexture || c.isDataArrayTexture || c.isCompressedArrayTexture) && (o = !0);
					let l = z.get(e).__webglFramebuffer;
					e.isWebGLCubeRenderTarget ? (i = Array.isArray(l[t]) ? l[t][n] : l[t], a = !0) : i = e.samples > 0 && B.useMultisampledRTT(e) === !1 ? z.get(e).__webglMultisampledFramebuffer : Array.isArray(l) ? l[n] : l, O.copy(e.viewport), k.copy(e.scissor), A = e.scissorTest;
				} else O.copy(ie).multiplyScalar(N).floor(), k.copy(ae).multiplyScalar(N).floor(), A = oe;
				if (n !== 0 && (i = dt), R.bindFramebuffer(L.FRAMEBUFFER, i) && r && R.drawBuffers(e, i), R.viewport(O), R.scissor(k), R.setScissorTest(A), a) {
					let r = z.get(e.texture);
					L.framebufferTexture2D(L.FRAMEBUFFER, L.COLOR_ATTACHMENT0, L.TEXTURE_CUBE_MAP_POSITIVE_X + t, r.__webglTexture, n);
				} else if (o) {
					let r = t;
					for (let t = 0; t < e.textures.length; t++) {
						let i = z.get(e.textures[t]);
						L.framebufferTextureLayer(L.FRAMEBUFFER, L.COLOR_ATTACHMENT0 + t, i.__webglTexture, n, r);
					}
				} else if (e !== null && n !== 0) {
					let t = z.get(e.texture);
					L.framebufferTexture2D(L.FRAMEBUFFER, L.COLOR_ATTACHMENT0, L.TEXTURE_2D, t.__webglTexture, n);
				}
				E = -1;
			}, this.readRenderTargetPixels = function(e, t, n, r, i, a, o, s = 0) {
				if (!(e && e.isWebGLRenderTarget)) {
					I("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
					return;
				}
				let c = z.get(e).__webglFramebuffer;
				if (e.isWebGLCubeRenderTarget && o !== void 0 && (c = c[o]), c) {
					R.bindFramebuffer(L.FRAMEBUFFER, c);
					try {
						let o = e.textures[s], c = o.format, l = o.type;
						if (!xe.textureFormatReadable(c)) {
							I("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
							return;
						}
						if (!xe.textureTypeReadable(l)) {
							I("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
							return;
						}
						t >= 0 && t <= e.width - r && n >= 0 && n <= e.height - i && (e.textures.length > 1 && L.readBuffer(L.COLOR_ATTACHMENT0 + s), L.readPixels(t, n, r, i, Le.convert(c), Le.convert(l), a));
					} finally {
						let e = T === null ? null : z.get(T).__webglFramebuffer;
						R.bindFramebuffer(L.FRAMEBUFFER, e);
					}
				}
			}, this.readRenderTargetPixelsAsync = async function(e, t, n, r, i, a, o, s = 0) {
				if (!(e && e.isWebGLRenderTarget)) throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
				let c = z.get(e).__webglFramebuffer;
				if (e.isWebGLCubeRenderTarget && o !== void 0 && (c = c[o]), c) if (t >= 0 && t <= e.width - r && n >= 0 && n <= e.height - i) {
					R.bindFramebuffer(L.FRAMEBUFFER, c);
					let o = e.textures[s], l = o.format, u = o.type;
					if (!xe.textureFormatReadable(l)) throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
					if (!xe.textureTypeReadable(u)) throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
					let d = L.createBuffer();
					L.bindBuffer(L.PIXEL_PACK_BUFFER, d), L.bufferData(L.PIXEL_PACK_BUFFER, a.byteLength, L.STREAM_READ), e.textures.length > 1 && L.readBuffer(L.COLOR_ATTACHMENT0 + s), L.readPixels(t, n, r, i, Le.convert(l), Le.convert(u), 0);
					let f = T === null ? null : z.get(T).__webglFramebuffer;
					R.bindFramebuffer(L.FRAMEBUFFER, f);
					let p = L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE, 0);
					return L.flush(), await _e(L, p, 4), L.bindBuffer(L.PIXEL_PACK_BUFFER, d), L.getBufferSubData(L.PIXEL_PACK_BUFFER, 0, a), L.deleteBuffer(d), L.deleteSync(p), a;
				} else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
			}, this.copyFramebufferToTexture = function(e, t = null, n = 0) {
				let r = 2 ** -n, i = Math.floor(e.image.width * r), a = Math.floor(e.image.height * r), o = t === null ? 0 : t.x, s = t === null ? 0 : t.y;
				B.setTexture2D(e, 0), L.copyTexSubImage2D(L.TEXTURE_2D, n, 0, 0, o, s, i, a), R.unbindTexture();
			};
			let ft = L.createFramebuffer(), pt = L.createFramebuffer();
			this.copyTextureToTexture = function(e, t, n = null, r = null, i = 0, a = null) {
				a === null && (i === 0 ? a = 0 : (ge("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."), a = i, i = 0));
				let o, s, c, l, u, d, f, p, m, h = e.isCompressedTexture ? e.mipmaps[a] : e.image;
				if (n !== null) o = n.max.x - n.min.x, s = n.max.y - n.min.y, c = n.isBox3 ? n.max.z - n.min.z : 1, l = n.min.x, u = n.min.y, d = n.isBox3 ? n.min.z : 0;
				else {
					let t = 2 ** -i;
					o = Math.floor(h.width * t), s = Math.floor(h.height * t), c = e.isDataArrayTexture ? h.depth : e.isData3DTexture ? Math.floor(h.depth * t) : 1, l = 0, u = 0, d = 0;
				}
				r === null ? (f = 0, p = 0, m = 0) : (f = r.x, p = r.y, m = r.z);
				let g = Le.convert(t.format), _ = Le.convert(t.type), v;
				t.isData3DTexture ? (B.setTexture3D(t, 0), v = L.TEXTURE_3D) : t.isDataArrayTexture || t.isCompressedArrayTexture ? (B.setTexture2DArray(t, 0), v = L.TEXTURE_2D_ARRAY) : (B.setTexture2D(t, 0), v = L.TEXTURE_2D), L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL, t.flipY), L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL, t.premultiplyAlpha), L.pixelStorei(L.UNPACK_ALIGNMENT, t.unpackAlignment);
				let y = L.getParameter(L.UNPACK_ROW_LENGTH), b = L.getParameter(L.UNPACK_IMAGE_HEIGHT), x = L.getParameter(L.UNPACK_SKIP_PIXELS), S = L.getParameter(L.UNPACK_SKIP_ROWS), C = L.getParameter(L.UNPACK_SKIP_IMAGES);
				L.pixelStorei(L.UNPACK_ROW_LENGTH, h.width), L.pixelStorei(L.UNPACK_IMAGE_HEIGHT, h.height), L.pixelStorei(L.UNPACK_SKIP_PIXELS, l), L.pixelStorei(L.UNPACK_SKIP_ROWS, u), L.pixelStorei(L.UNPACK_SKIP_IMAGES, d);
				let w = e.isDataArrayTexture || e.isData3DTexture, T = t.isDataArrayTexture || t.isData3DTexture;
				if (e.isDepthTexture) {
					let n = z.get(e), r = z.get(t), h = z.get(n.__renderTarget), g = z.get(r.__renderTarget);
					R.bindFramebuffer(L.READ_FRAMEBUFFER, h.__webglFramebuffer), R.bindFramebuffer(L.DRAW_FRAMEBUFFER, g.__webglFramebuffer);
					for (let n = 0; n < c; n++) w && (L.framebufferTextureLayer(L.READ_FRAMEBUFFER, L.COLOR_ATTACHMENT0, z.get(e).__webglTexture, i, d + n), L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER, L.COLOR_ATTACHMENT0, z.get(t).__webglTexture, a, m + n)), L.blitFramebuffer(l, u, o, s, f, p, o, s, L.DEPTH_BUFFER_BIT, L.NEAREST);
					R.bindFramebuffer(L.READ_FRAMEBUFFER, null), R.bindFramebuffer(L.DRAW_FRAMEBUFFER, null);
				} else if (i !== 0 || e.isRenderTargetTexture || z.has(e)) {
					let n = z.get(e), r = z.get(t);
					R.bindFramebuffer(L.READ_FRAMEBUFFER, ft), R.bindFramebuffer(L.DRAW_FRAMEBUFFER, pt);
					for (let e = 0; e < c; e++) w ? L.framebufferTextureLayer(L.READ_FRAMEBUFFER, L.COLOR_ATTACHMENT0, n.__webglTexture, i, d + e) : L.framebufferTexture2D(L.READ_FRAMEBUFFER, L.COLOR_ATTACHMENT0, L.TEXTURE_2D, n.__webglTexture, i), T ? L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER, L.COLOR_ATTACHMENT0, r.__webglTexture, a, m + e) : L.framebufferTexture2D(L.DRAW_FRAMEBUFFER, L.COLOR_ATTACHMENT0, L.TEXTURE_2D, r.__webglTexture, a), i === 0 ? T ? L.copyTexSubImage3D(v, a, f, p, m + e, l, u, o, s) : L.copyTexSubImage2D(v, a, f, p, l, u, o, s) : L.blitFramebuffer(l, u, o, s, f, p, o, s, L.COLOR_BUFFER_BIT, L.NEAREST);
					R.bindFramebuffer(L.READ_FRAMEBUFFER, null), R.bindFramebuffer(L.DRAW_FRAMEBUFFER, null);
				} else T ? e.isDataTexture || e.isData3DTexture ? L.texSubImage3D(v, a, f, p, m, o, s, c, g, _, h.data) : t.isCompressedArrayTexture ? L.compressedTexSubImage3D(v, a, f, p, m, o, s, c, g, h.data) : L.texSubImage3D(v, a, f, p, m, o, s, c, g, _, h) : e.isDataTexture ? L.texSubImage2D(L.TEXTURE_2D, a, f, p, o, s, g, _, h.data) : e.isCompressedTexture ? L.compressedTexSubImage2D(L.TEXTURE_2D, a, f, p, h.width, h.height, g, h.data) : L.texSubImage2D(L.TEXTURE_2D, a, f, p, o, s, g, _, h);
				L.pixelStorei(L.UNPACK_ROW_LENGTH, y), L.pixelStorei(L.UNPACK_IMAGE_HEIGHT, b), L.pixelStorei(L.UNPACK_SKIP_PIXELS, x), L.pixelStorei(L.UNPACK_SKIP_ROWS, S), L.pixelStorei(L.UNPACK_SKIP_IMAGES, C), a === 0 && t.generateMipmaps && L.generateMipmap(v), R.unbindTexture();
			}, this.initRenderTarget = function(e) {
				z.get(e).__webglFramebuffer === void 0 && B.setupRenderTarget(e);
			}, this.initTexture = function(e) {
				e.isCubeTexture ? B.setTextureCube(e, 0) : e.isData3DTexture ? B.setTexture3D(e, 0) : e.isDataArrayTexture || e.isCompressedArrayTexture ? B.setTexture2DArray(e, 0) : B.setTexture2D(e, 0), R.unbindTexture();
			}, this.resetState = function() {
				C = 0, w = 0, T = null, R.reset(), Re.reset();
			}, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
		}
		get coordinateSystem() {
			return kr;
		}
		get outputColorSpace() {
			return this._outputColorSpace;
		}
		set outputColorSpace(e) {
			this._outputColorSpace = e;
			let t = this.getContext();
			t.drawingBufferColorSpace = G._getDrawingBufferColorSpace(e), t.unpackColorSpace = G._getUnpackColorSpace();
		}
	};
}));
//#endregion
//#region paintball/src/world/mapData.ts
async function Ef(e) {
	let t = await e.arrayBuffer(), n = new Uint8Array(t, 0, Math.min(2, t.byteLength));
	if (n[0] !== 31 || n[1] !== 139) return t;
	let r = globalThis.DecompressionStream;
	if (!r) throw Error("Seu navegador não suporta DecompressionStream. Atualize o navegador.");
	let i = new Blob([t]).stream().pipeThrough(new r("gzip"));
	return await new Response(i).arrayBuffer();
}
async function Df(e, t, n = "map") {
	let [r, i] = await Promise.all([fetch(e + n + ".json"), fetch(e + n + ".dat")]);
	if (!r.ok || !i.ok) throw Error("Não foi possível carregar o mapa do paintball.");
	let a = await r.json();
	t?.(.3);
	let o = await Ef(i);
	t?.(.6);
	let s = (e, t) => {
		let n = a.layout[e];
		if (!n) throw Error("map: missing " + e);
		return new t(o, n[0], n[3]);
	};
	return {
		header: a,
		boxes: s("boxes", Float32Array),
		colliders: s("colliders", Float32Array),
		ppos: s("ppos", Uint16Array),
		pcol: s("pcol", Uint16Array),
		pidx: s("pidx", Uint32Array),
		buffer: o,
		base: e
	};
}
function Of(e, t) {
	let n = e.header.layout[t.p], r = e.header.layout[t.u];
	return {
		pos: new Float32Array(e.buffer, n[0], n[3]),
		uv: new Float32Array(e.buffer, r[0], r[3])
	};
}
var kf = t((() => {}));
//#endregion
//#region paintball/src/world/arena.ts
function Af(e = 256, t = .84, n = 1) {
	let r = document.createElement("canvas");
	r.width = r.height = e;
	let i = r.getContext("2d"), a = i.createImageData(e, e);
	for (let r = 0; r < e * e; r++) {
		let e = t + Math.random() * (n - t), i = Math.round(e * 255);
		a.data[r * 4] = i, a.data[r * 4 + 1] = i, a.data[r * 4 + 2] = i, a.data[r * 4 + 3] = 255;
	}
	i.putImageData(a, 0, 0);
	for (let t = 0; t < 40; t++) i.fillStyle = `rgba(${Math.random() < .5 ? "0,0,0" : "255,255,255"},${.01 + Math.random() * .02})`, i.beginPath(), i.arc(Math.random() * e, Math.random() * e, 6 + Math.random() * 30, 0, Math.PI * 2), i.fill();
	let o = new ks(r);
	return o.wrapS = o.wrapT = $t, o.colorSpace = Cr, o.anisotropy = 4, o;
}
function jf() {
	let e = document.createElement("canvas");
	e.width = e.height = 256;
	let t = e.getContext("2d");
	t.fillStyle = "#5d8a3c", t.fillRect(0, 0, 256, 256);
	for (let e = 0; e < 5e3; e++) t.fillStyle = Math.random() < .5 ? "rgba(40,80,30,0.35)" : "rgba(130,170,80,0.3)", t.fillRect(Math.random() * 256, Math.random() * 256, 1 + Math.random() * 2, 2 + Math.random() * 4);
	let n = new ks(e);
	return n.wrapS = n.wrapT = $t, n.colorSpace = Cr, n.repeat.set(60, 40), n;
}
function Mf() {
	let e = document.createElement("canvas");
	e.width = e.height = 128;
	let t = e.getContext("2d");
	t.clearRect(0, 0, 128, 128), t.strokeStyle = "rgba(20,20,20,0.95)", t.lineWidth = 3;
	for (let e = 0; e <= 128; e += 16) t.beginPath(), t.moveTo(e, 0), t.lineTo(e, 128), t.stroke(), t.beginPath(), t.moveTo(0, e), t.lineTo(128, e), t.stroke();
	let n = new ks(e);
	return n.wrapS = n.wrapT = $t, n.colorSpace = Cr, n;
}
async function Nf(e, t, n, r = !0) {
	let i = e.header, a = new co();
	a.name = "pb-arena", t.add(a);
	let o = [], s = (e) => (o.push(e), e);
	t.background = new q("#9cc7ea"), t.fog = new fo("#a9cbe6", 70, 175);
	let c = new Rc("#eaf3ff", "#a89c88", 1.35);
	a.add(c);
	let l = new Qc("#fff1d8", 1.55);
	if (l.position.set(70, 85, 55), l.target.position.set(45, 0, 20), a.add(l, l.target), n !== "baixa") {
		l.castShadow = !0;
		let e = n === "alta" ? 4096 : 2048;
		l.shadow.mapSize.set(e, e);
		let t = l.shadow.camera;
		t.left = -75, t.right = 75, t.top = 50, t.bottom = -50, t.near = 20, t.far = 230, l.shadow.bias = -6e-4, l.shadow.normalBias = .04, t.updateProjectionMatrix();
	}
	let u = s(new dc({
		vertexColors: !0,
		map: s(Af())
	})), d = i.palette.map((e) => new q(e)), f = /* @__PURE__ */ new Map(), p = (e, t) => {
		let n = Math.floor(e / Pf) + "," + Math.floor(t / Pf), r = f.get(n);
		return r || (r = {
			pos: [],
			nor: [],
			uv: [],
			col: [],
			idx: []
		}, f.set(n, r)), r;
	}, m = e.boxes, h = 1 / 1.6;
	for (let e = 0; e < m.length; e += 7) {
		let t = m[e], n = m[e + 1], r = m[e + 2], i = m[e + 3], a = m[e + 4], o = m[e + 5], s = d[m[e + 6]] ?? d[0], c = p((t + i) / 2, (r + o) / 2), l = (e, t, n, r, i, a, o, l, u, d, f, p, m, g, _, v) => {
			let y = c.pos.length / 3;
			c.pos.push(e, t, n, r, i, a, o, l, u, d, f, p);
			for (let e = 0; e < 4; e++) c.nor.push(m, g, _), c.col.push(s.r * v, s.g * v, s.b * v);
			let b = (e, t, n) => m === 0 ? g === 0 ? [e * h, t * h] : [e * h, n * h] : [n * h, t * h];
			c.uv.push(...b(e, t, n), ...b(r, i, a), ...b(o, l, u), ...b(d, f, p)), c.idx.push(y, y + 1, y + 2, y, y + 2, y + 3);
		};
		l(t, a, o, i, a, o, i, a, r, t, a, r, 0, 1, 0, 1), n > .02 && l(t, n, r, i, n, r, i, n, o, t, n, o, 0, -1, 0, 1), l(i, n, o, i, n, r, i, a, r, i, a, o, 1, 0, 0, 1), l(t, n, r, t, n, o, t, a, o, t, a, r, -1, 0, 0, 1), l(t, n, o, i, n, o, i, a, o, t, a, o, 0, 0, 1, 1), l(i, n, r, t, n, r, t, a, r, i, a, r, 0, 0, -1, 1);
	}
	let g = n !== "baixa";
	for (let e of f.values()) {
		let t = new Fa();
		t.setAttribute("position", new J(e.pos, 3)), t.setAttribute("normal", new J(e.nor, 3)), t.setAttribute("uv", new J(e.uv, 2)), t.setAttribute("color", new J(e.col, 3)), t.setIndex(e.idx.length > 65535 ? new Da(e.idx, 1) : new Ea(e.idx, 1)), t.computeBoundingSphere();
		let n = new Y(s(t), u);
		n.castShadow = g, n.receiveShadow = g, n.matrixAutoUpdate = !1, a.add(n);
	}
	{
		let [t, n, r, o] = i.bounds, [c, l] = i.yq, u = e.ppos, d = u.length / 3, f = new Float32Array(d * 3);
		for (let e = 0; e < d; e++) f[e * 3] = t + u[e * 3] / 65535 * (r - t), f[e * 3 + 1] = c + u[e * 3 + 1] / 65535 * (l - c), f[e * 3 + 2] = n + u[e * 3 + 2] / 65535 * (o - n);
		let p = i.pcolors.map((e) => new q().setRGB(e[0] / 255, e[1] / 255, e[2] / 255, Cr)), m = new Float32Array(d * 3);
		for (let t = 0; t < d; t++) {
			let n = p[e.pcol[t]] ?? p[0];
			m[t * 3] = n.r, m[t * 3 + 1] = n.g, m[t * 3 + 2] = n.b;
		}
		let h = new Ta(f, 3), _ = new Ta(m, 3), v = e.pidx, y = /* @__PURE__ */ new Map();
		for (let e = 0; e < v.length; e += 3) {
			let t = v[e], n = Math.floor(f[t * 3] / Pf) + "," + Math.floor(f[t * 3 + 2] / Pf), r = y.get(n);
			r || y.set(n, r = []), r.push(t, v[e + 1], v[e + 2]);
		}
		let b = s(new dc({
			vertexColors: !0,
			flatShading: !0
		}));
		for (let [e, t] of y) {
			let n = new Fa();
			n.setAttribute("position", h), n.setAttribute("color", _), n.setIndex(new Da(t, 1));
			let [r, i] = e.split(",").map(Number);
			n.boundingSphere = new yi(new U((r + .5) * Pf, 3, (i + .5) * Pf), 24);
			let o = new Y(s(n), b);
			o.castShadow = g, o.receiveShadow = g, o.matrixAutoUpdate = !1, a.add(o);
		}
	}
	{
		let t = new Ic(), n = /* @__PURE__ */ new Map();
		for (let e of i.texMeshes) {
			let t = n.get(e.t) ?? [];
			t.push(e), n.set(e.t, t);
		}
		for (let [r, o] of n) {
			let n = s(t.load(e.base + (i.texDir || "tex/") + i.tex[r]));
			n.colorSpace = Cr, n.anisotropy = 4;
			let c = /* @__PURE__ */ new Map();
			for (let e of o) {
				let t = `${e.basic}|${e.alpha}|${e.ds}|${e.rep.join(",")}|${e.c.join(",")}`, n = c.get(t) ?? [];
				n.push(e), c.set(t, n);
			}
			for (let t of c.values()) {
				let r = t[0], i = [], o = [];
				for (let n of t) {
					let t = Of(e, n);
					i.push(...t.pos), o.push(...t.uv);
				}
				let c = new Fa();
				c.setAttribute("position", new J(i, 3)), c.setAttribute("uv", new J(o, 2)), c.computeVertexNormals();
				let l = n;
				(r.rep[0] !== 1 || r.rep[1] !== 1 || r.rep[4]) && (l = s(n.clone()), l.wrapS = l.wrapT = $t, l.repeat.set(r.rep[0], r.rep[1]), l.offset.set(r.rep[2], r.rep[3]));
				let u = new q(r.c[0], r.c[1], r.c[2]), d = {
					map: l,
					color: u,
					transparent: r.alpha,
					alphaTest: r.alpha ? .3 : 0,
					side: r.ds ? 2 : 0,
					polygonOffset: !0,
					polygonOffsetFactor: -2,
					polygonOffsetUnits: -2
				}, f = s(r.basic ? new xa(d) : new dc(d)), p = new Y(s(c), f);
				p.receiveShadow = g, p.matrixAutoUpdate = !1, a.add(p);
			}
		}
	}
	{
		let e = s(jf()), t = new Y(s(new oc(260, 180)), s(new dc({ map: e })));
		t.rotation.x = -Math.PI / 2, t.position.set(45, -.02, 20), t.receiveShadow = g, t.matrixAutoUpdate = !0, a.add(t);
		let n = new Y(s(new oc(i.bounds[2] - i.bounds[0], i.bounds[3] - i.bounds[1])), s(new dc({
			color: "#b9b2a4",
			map: s(Af(128, .8, 1))
		})));
		n.rotation.x = -Math.PI / 2, n.position.set((i.bounds[0] + i.bounds[2]) / 2, -.01, (i.bounds[1] + i.bounds[3]) / 2), n.receiveShadow = g, a.add(n);
		let [r, o, c, l] = i.bounds, u = s(Mf()), d = s(new dc({
			map: u,
			transparent: !0,
			alphaTest: .4,
			side: 2,
			color: "#333"
		})), f = [
			[
				r,
				o,
				c,
				o
			],
			[
				c,
				o,
				c,
				l
			],
			[
				c,
				l,
				r,
				l
			],
			[
				r,
				l,
				r,
				o
			]
		], p = s(new Ns(.07, .07, 6, 6)), m = s(new dc({ color: "#2b2b2b" })), h = [];
		for (let [e, t, n, r] of f) {
			let i = Math.hypot(n - e, r - t), o = u.clone();
			o.repeat.set(i / 1.2, 6 / 1.2), o.needsUpdate = !0, s(o);
			let c = d.clone();
			c.map = o, s(c);
			let l = new Y(s(new oc(i, 6)), c);
			l.position.set((e + n) / 2, 6 / 2, (t + r) / 2), l.rotation.y = -Math.atan2(r - t, n - e), a.add(l);
			for (let a = 0; a <= i; a += 6) h.push(new K().makeTranslation(e + (n - e) * a / i, 6 / 2, t + (r - t) * a / i));
		}
		let _ = new ts(p, m, h.length);
		h.forEach((e, t) => _.setMatrixAt(t, e)), a.add(_);
	}
	{
		let e = /* @__PURE__ */ new Map(), t = (t) => {
			let n = e.get(t);
			return n || (n = s(new dc({ color: t })), e.set(t, n)), n;
		}, n = s(new Ns(.6, .6, 1.5, 14)), i = s(new qa(1, 1, 1)), o = s(new Ps(.85, 1.35, 3)), c = s(new dc({ color: "#f4f4f4" }));
		for (let e of r ? E : []) {
			let r;
			e.kind === "can" ? (r = new Y(n, t(e.color)), r.position.set(e.x, .75, e.z)) : e.kind === "dorito" ? (r = new Y(o, t(e.color)), r.position.set(e.x, .675, e.z), r.rotation.y = e.x * .7) : (r = new Y(i, t(e.color)), r.scale.set(e.hx * 2, e.h, e.hz * 2), r.position.set(e.x, e.h / 2, e.z)), r.castShadow = g, r.receiveShadow = g, a.add(r);
			let s = new Y(i, c);
			s.scale.set(e.hx * 2 + .02, .12, e.hz * 2 + .02), s.position.set(e.x, e.h * .62, e.z), e.kind !== "dorito" && a.add(s);
		}
	}
	let _ = [], v = [];
	for (let e of x) {
		let t = D[e.team], n = e.floorY, r = new co(), i = s(new dc({
			color: "#7a5a32",
			map: s(Af(64, .7, 1))
		})), o = new Y(s(new qa(.9, .62, .9)), i);
		o.position.y = .31, r.add(o);
		let c = new Y(s(new qa(.94, .08, .94)), s(new dc({ color: t.color })));
		c.position.y = .66, r.add(c);
		let l = new ts(s(new Ns(.06, .06, .26, 8)), s(new dc({
			color: t.paint,
			emissive: t.paint,
			emissiveIntensity: .25
		})), 9);
		for (let e = 0; e < 9; e++) l.setMatrixAt(e, new K().makeTranslation(-.25 + e % 3 * .25, .83, -.25 + Math.floor(e / 3) * .25));
		r.add(l);
		let u = document.createElement("canvas");
		u.width = 256, u.height = 96;
		let d = u.getContext("2d");
		d.fillStyle = "#151515", d.fillRect(0, 0, 256, 96), d.fillStyle = t.paint, d.fillRect(0, 0, 256, 10), d.fillRect(0, 86, 256, 10), d.fillStyle = "#fff", d.font = "bold 34px Arial", d.textAlign = "center", d.fillText("MUNIÇÃO", 128, 48), d.font = "bold 20px Arial", d.fillStyle = t.paint, d.fillText("TINTA • " + t.name.toUpperCase(), 128, 76);
		let f = s(new ks(u));
		f.colorSpace = Cr;
		let p = new Y(s(new oc(.8, .3)), s(new xa({ map: f })));
		p.position.set(0, .32, .456), r.add(p);
		let m = p.clone();
		m.rotation.y = Math.PI, m.position.z = -.456, r.add(m), r.position.set(e.ammo[0], n, e.ammo[1]), r.rotation.y = e.ammo[2], r.traverse((e) => {
			e.isMesh && (e.castShadow = g);
		}), a.add(r);
		let h = new co(), y = new Y(s(new cc(.95, .09, 10, 40)), s(new dc({
			color: "#2b2f33",
			emissive: t.color,
			emissiveIntensity: .6
		})));
		h.add(y);
		let b = s(new Za({
			transparent: !0,
			depthWrite: !1,
			side: 2,
			uniforms: {
				uT: { value: 0 },
				uC: { value: new q(t.paint) }
			},
			vertexShader: "varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);} ",
			fragmentShader: "uniform float uT; uniform vec3 uC; varying vec2 vUv; void main(){ vec2 p=vUv*2.0-1.0; float r=length(p); if(r>1.0) discard; float a=atan(p.y,p.x); float s=sin(a*5.0+r*14.0-uT*4.0)*0.5+0.5; float glow=smoothstep(1.0,0.2,r); vec3 col=mix(uC*0.35,uC*1.6,s*glow)+vec3(0.9)*pow(1.0-r,6.0); gl_FragColor=vec4(col,0.55+0.4*glow); }"
		}));
		v.push(b);
		let x = new Y(s(new Ms(.92, 40)), b);
		h.add(x);
		let S = new Y(s(new oc(1.4, .32)), (() => {
			let e = document.createElement("canvas");
			e.width = 384, e.height = 88;
			let t = e.getContext("2d");
			t.fillStyle = "#0e1a10", t.fillRect(0, 0, 384, 88), t.strokeStyle = "#3dff7a", t.lineWidth = 4, t.strokeRect(3, 3, 378, 82), t.fillStyle = "#3dff7a", t.font = "bold 30px Arial", t.textAlign = "center", t.fillText("SAÍDA • LABORATÓRIO", 192, 40), t.font = "18px Arial", t.fillStyle = "#cfe", t.fillText("Pressione E para sair do paintball", 192, 70);
			let n = s(new ks(e));
			return n.colorSpace = Cr, s(new xa({ map: n }));
		})());
		S.position.set(0, 1.3, .02), h.add(S), h.position.set(e.portal[0], n + 1.15, e.portal[1]), h.rotation.y = e.portal[2], a.add(h), _.push(h);
		let C = new Yc(t.paint, 1.2, 6, 2);
		C.position.set(e.portal[0] + Math.sin(e.portal[2]) * .8, n + 1.3, e.portal[1] + Math.cos(e.portal[2]) * .8), a.add(C);
	}
	return {
		group: a,
		sun: l,
		portals: _,
		update(e) {
			for (let t of v) t.uniforms.uT.value = e;
		},
		dispose() {
			t.remove(a);
			for (let e of o) e.dispose();
			a.traverse((e) => {
				let t = e;
				t.geometry && t.geometry.dispose();
			});
		}
	};
}
var Pf, Ff = t((() => {
	Tf(), kf(), O(), Pf = 24;
})), If, Lf, Rf, zf, Bf = t((() => {
	ne(), If = .45, Lf = 2, Rf = class {
		constructor(e, t) {
			N(this, "b", void 0), N(this, "n", void 0), N(this, "start", void 0), N(this, "items", void 0), N(this, "gx0", void 0), N(this, "gz0", void 0), N(this, "gw", void 0), N(this, "gh", void 0), N(this, "stamp", void 0), N(this, "stampId", 1), this.b = e instanceof Float32Array ? e : new Float32Array(e), this.n = this.b.length / 6, this.gx0 = Math.floor(t[0] / Lf) - 1, this.gz0 = Math.floor(t[1] / Lf) - 1, this.gw = Math.ceil(t[2] / Lf) - this.gx0 + 2, this.gh = Math.ceil(t[3] / Lf) - this.gz0 + 2, this.stamp = new Uint32Array(this.n), this.build();
		}
		cellRange(e) {
			let t = this.b, n = e * 6;
			return [
				Math.max(0, Math.floor(t[n] / Lf) - this.gx0),
				Math.min(this.gw - 1, Math.floor(t[n + 3] / Lf) - this.gx0),
				Math.max(0, Math.floor(t[n + 2] / Lf) - this.gz0),
				Math.min(this.gh - 1, Math.floor(t[n + 5] / Lf) - this.gz0)
			];
		}
		build() {
			let e = new Int32Array(this.gw * this.gh + 1);
			for (let t = 0; t < this.n; t++) {
				let [n, r, i, a] = this.cellRange(t);
				for (let t = i; t <= a; t++) for (let i = n; i <= r; i++) e[t * this.gw + i]++;
			}
			this.start = new Int32Array(this.gw * this.gh + 1);
			let t = 0;
			for (let n = 0; n < this.gw * this.gh; n++) this.start[n] = t, t += e[n];
			this.start[this.gw * this.gh] = t, this.items = new Int32Array(t);
			let n = new Int32Array(this.gw * this.gh);
			for (let e = 0; e < this.n; e++) {
				let [t, r, i, a] = this.cellRange(e);
				for (let o = i; o <= a; o++) for (let i = t; i <= r; i++) {
					let t = o * this.gw + i;
					this.items[this.start[t] + n[t]++] = e;
				}
			}
		}
		query(e, t, n, r, i) {
			let a = ++this.stampId;
			a > 4e9 && (this.stamp.fill(0), this.stampId = 1);
			let o = Math.max(0, Math.floor(e / Lf) - this.gx0), s = Math.min(this.gw - 1, Math.floor(n / Lf) - this.gx0), c = Math.max(0, Math.floor(t / Lf) - this.gz0), l = Math.min(this.gh - 1, Math.floor(r / Lf) - this.gz0);
			for (let e = c; e <= l; e++) for (let t = o; t <= s; t++) {
				let n = e * this.gw + t;
				for (let e = this.start[n], t = this.start[n + 1]; e < t; e++) {
					let t = this.items[e];
					this.stamp[t] !== a && (this.stamp[t] = a, i(t));
				}
			}
		}
		raycast(e, t, n, r, i, a, o, s) {
			let c = this.b, l = o, u = -1, d = -1, f = ++this.stampId;
			f > 4e9 && (this.stamp.fill(0), this.stampId = 1);
			let p = (o) => {
				for (let s = this.start[o], p = this.start[o + 1]; s < p; s++) {
					let o = this.items[s];
					if (this.stamp[o] === f) continue;
					this.stamp[o] = f;
					let p = o * 6, m = 0, h = l, g = -1;
					for (let o = 0; o < 3; o++) {
						let s = o === 0 ? e : o === 1 ? t : n, l = o === 0 ? r : o === 1 ? i : a, u = c[p + o], d = c[p + 3 + o];
						if (Math.abs(l) < 1e-9) {
							if (s < u || s > d) {
								m = Infinity;
								break;
							}
							continue;
						}
						let f = (u - s) / l, _ = (d - s) / l, v = o * 2 + (l > 0 ? 0 : 1);
						if (f > _) {
							let e = f;
							f = _, _ = e;
						}
						if (f > m && (m = f, g = v), _ < h && (h = _), m > h) {
							m = Infinity;
							break;
						}
					}
					m < l && m >= 0 && g >= 0 && (l = m, u = g, d = o);
				}
			}, m = Math.floor(e / Lf), h = Math.floor(n / Lf), g = r > 0 ? 1 : -1, _ = a > 0 ? 1 : -1, v = Math.abs(r) > 1e-9 ? Lf / Math.abs(r) : Infinity, y = Math.abs(a) > 1e-9 ? Lf / Math.abs(a) : Infinity, b = Math.abs(r) > 1e-9 ? (r > 0 ? (m + 1) * Lf - e : e - m * Lf) / Math.abs(r) : Infinity, x = Math.abs(a) > 1e-9 ? (a > 0 ? (h + 1) * Lf - n : n - h * Lf) / Math.abs(a) : Infinity;
			for (let e = 0; e < 400; e++) {
				let e = m - this.gx0, t = h - this.gz0;
				e >= 0 && t >= 0 && e < this.gw && t < this.gh && p(t * this.gw + e);
				let n = Math.min(b, x);
				if (l <= n || n > o) break;
				b < x ? (m += g, b += v) : (h += _, x += y);
			}
			return s && d >= 0 && (s.box = d, s.nx = u === 0 ? -1 : +(u === 1), s.ny = u === 2 ? -1 : +(u === 3), s.nz = u === 4 ? -1 : +(u === 5)), d >= 0 ? l : Infinity;
		}
	}, zf = class {
		constructor(e, t, n, r, i) {
			N(this, "move", void 0), N(this, "ray", void 0), N(this, "floors", void 0), N(this, "slopes", void 0), N(this, "bounds", void 0), this.move = new Rf(e, i), this.ray = new Rf(t, i), this.floors = n, this.slopes = r, this.bounds = i;
		}
		groundAt(e, t, n, r = .25) {
			let i = -50, a = n + If;
			for (let n of this.floors) e >= n[0] && e <= n[2] && t >= n[1] && t <= n[3] && n[4] <= a && n[4] > i && (i = n[4]);
			for (let n of this.slopes) {
				if (e < n[0] || e > n[2] || t < n[1] || t > n[3]) continue;
				let r = n[4] === 1 ? (t - n[1]) / (n[3] - n[1]) : (e - n[0]) / (n[2] - n[0]), o = n[5] + (n[6] - n[5]) * r;
				o <= a + .05 && o > i && (i = o);
			}
			let o = this.move.b;
			return this.move.query(e - r, t - r, e + r, t + r, (n) => {
				let s = n * 6;
				if (o[s] > e + r || o[s + 3] < e - r || o[s + 2] > t + r || o[s + 5] < t - r) return;
				let c = o[s + 4];
				c <= a && c > i && (i = c);
			}), i;
		}
		blocked(e, t, n, r, i) {
			let a = this.move.b, o = !1;
			return this.move.query(e - r, n - r, e + r, n + r, (s) => {
				if (o) return;
				let c = s * 6;
				a[c] >= e + r || a[c + 3] <= e - r || a[c + 2] >= n + r || a[c + 5] <= n - r || a[c + 4] <= t + .45 || a[c + 1] >= t + i || (o = !0);
			}), o;
		}
		step(e, t, n, r, i, a, o) {
			let s = Math.max(1, Math.ceil(Math.hypot(t, n) / .2));
			for (let r = 0; r < s; r++) this.slideAxis(e, t / s, 0, i, a), this.slideAxis(e, 0, n / s, i, a);
			let c = this.groundAt(e.x, e.z, e.y, i * .85);
			e.vy -= o * r;
			let l = e.y + e.vy * r;
			if (e.vy > 0) {
				let t = this.move.b, n = Infinity;
				this.move.query(e.x - i, e.z - i, e.x + i, e.z + i, (r) => {
					let o = r * 6;
					if (t[o] >= e.x + i || t[o + 3] <= e.x - i || t[o + 2] >= e.z + i || t[o + 5] <= e.z - i) return;
					let s = t[o + 1];
					s >= e.y + a - .05 && s < n && (n = s);
				}), l + a > n && (l = n - a, e.vy = 0);
			}
			let u = e.onGround;
			l <= c + .001 || u && e.vy <= 0 && e.y - c < .5 && e.y - c > 0 ? (l = c, e.vy = 0, e.onGround = !0) : e.onGround = !1, e.y = l;
			let d = this.bounds;
			e.x = Math.min(d[2] - i, Math.max(d[0] + i, e.x)), e.z = Math.min(d[3] - i, Math.max(d[1] + i, e.z));
		}
		slideAxis(e, t, n, r, i) {
			if (t === 0 && n === 0) return;
			let a = e.x + t, o = e.z + n, s = this.move.b, c = e.y, l = c + If, u = c + i;
			this.move.query(Math.min(e.x, a) - r, Math.min(e.z, o) - r, Math.max(e.x, a) + r, Math.max(e.z, o) + r, (e) => {
				let i = e * 6;
				s[i + 4] <= l || s[i + 1] >= u || s[i] >= a + r || s[i + 3] <= a - r || s[i + 2] >= o + r || s[i + 5] <= o - r || (t > 0 ? a = Math.min(a, s[i] - r - 1e-4) : t < 0 && (a = Math.max(a, s[i + 3] + r + 1e-4)), n > 0 ? o = Math.min(o, s[i + 2] - r - 1e-4) : n < 0 && (o = Math.max(o, s[i + 5] + r + 1e-4)));
			}), t !== 0 && Math.abs(a - e.x) > 1e-6 && (e.x = a), n !== 0 && Math.abs(o - e.z) > 1e-6 && (e.z = o);
		}
		raycast(e, t, n, r, i, a, o, s) {
			let c = this.ray.raycast(e, t, n, r, i, a, o, s);
			if (i < -1e-6) {
				let e = -t / i;
				e >= 0 && e < c && e <= o && (c = e, s.box = -1, s.nx = 0, s.ny = 1, s.nz = 0);
			}
			return c;
		}
		lineOfSight(e, t, n, r, i, a) {
			let o = r - e, s = i - t, c = a - n, l = Math.hypot(o, s, c);
			return l < 1e-4 || this.ray.raycast(e, t, n, o / l, s / l, c / l, l - .05) === Infinity;
		}
	};
}));
//#endregion
//#region paintball/src/world/physicsBuild.ts
function Vf(e, t = !0) {
	let n = e.header, [r, i, a, o] = n.bounds, s = Array.from(e.colliders), c = [], l = e.boxes;
	for (let e = 0; e < l.length; e += 7) c.push(l[e], l[e + 1], l[e + 2], l[e + 3], l[e + 4], l[e + 5]);
	for (let e = 0; e < s.length; e++) c.push(s[e]);
	for (let e of n.floors) e[4] > .05 && e[2] - e[0] < 100 && s.push(e[0], e[4] - .12, e[1], e[2], e[4], e[3]);
	for (let e of n.slopes) {
		let t = Math.min(e[5], e[6]);
		for (let n = 0; n < 8; n++) {
			let r = n / 8, i = (n + 1) / 8, a = e[5] + (e[6] - e[5]) * (e[6] > e[5] ? i : r);
			e[4] === 1 ? c.push(e[0], t - .02, e[1] + (e[3] - e[1]) * r, e[2], a, e[1] + (e[3] - e[1]) * i) : c.push(e[0] + (e[2] - e[0]) * r, t - .02, e[1], e[0] + (e[2] - e[0]) * i, a, e[3]);
		}
	}
	let u = .3, d = [
		[
			r - u,
			0,
			i - u,
			a + u,
			8,
			i
		],
		[
			r - u,
			0,
			o,
			a + u,
			8,
			o + u
		],
		[
			r - u,
			0,
			i,
			r,
			8,
			o
		],
		[
			a,
			0,
			i,
			a + u,
			8,
			o
		]
	];
	for (let e of d) s.push(...e), c.push(...e);
	for (let e of x) {
		let [t, n] = e.ammo, r = e.floorY, i = [
			t - .45,
			r,
			n - .45,
			t + .45,
			r + .8,
			n + .45
		];
		s.push(...i), c.push(...i);
	}
	for (let e of t ? E : []) {
		let t = [
			e.x - e.hx,
			0,
			e.z - e.hz,
			e.x + e.hx,
			e.h,
			e.z + e.hz
		];
		s.push(...t), c.push(...t);
	}
	return new zf(s, c, n.floors, n.slopes, [
		r,
		i,
		a,
		o
	]);
}
var Hf = t((() => {
	Bf(), O();
})), Uf, Wf, Gf, Kf = t((() => {
	ne(), Uf = .5, Wf = 3, Gf = class {
		constructor(e, t) {
			N(this, "phys", void 0), N(this, "x0", void 0), N(this, "z0", void 0), N(this, "w", void 0), N(this, "h", void 0), N(this, "hgt", void 0), N(this, "all", []), N(this, "comp", void 0), N(this, "compSize", []), N(this, "mainComp", 0), N(this, "edge", void 0), N(this, "g", void 0), N(this, "f", void 0), N(this, "par", void 0), N(this, "gen", void 0), N(this, "closed", void 0), N(this, "genId", 1), N(this, "heap", void 0), N(this, "heapN", 0), this.phys = e, this.x0 = t[0], this.z0 = t[1], this.w = Math.ceil((t[2] - t[0]) / Uf), this.h = Math.ceil((t[3] - t[1]) / Uf);
			let n = this.w * this.h * Wf;
			this.hgt = new Float32Array(n).fill(NaN), this.g = new Float32Array(n), this.f = new Float32Array(n), this.par = new Int32Array(n), this.gen = new Uint32Array(n), this.closed = new Uint32Array(n), this.heap = new Int32Array(n), this.comp = new Int32Array(n).fill(-1), this.edge = new Uint8Array(n), this.build(), this.label();
		}
		cx(e) {
			return this.x0 + (e % this.w + .5) * Uf;
		}
		cz(e) {
			return this.z0 + (Math.floor(e / this.w) + .5) * Uf;
		}
		nodeX(e) {
			return this.cx(Math.floor(e / Wf));
		}
		nodeZ(e) {
			return this.cz(Math.floor(e / Wf));
		}
		nodeY(e) {
			return this.hgt[e];
		}
		build() {
			let e = this.phys;
			for (let t = 0; t < this.h; t++) for (let n = 0; n < this.w; n++) {
				let r = t * this.w + n, i = this.cx(r), a = this.cz(r), o = [];
				for (let t of e.floors) i >= t[0] && i <= t[2] && a >= t[1] && a <= t[3] && o.push(t[4]);
				for (let t of e.slopes) {
					if (i < t[0] || i > t[2] || a < t[1] || a > t[3]) continue;
					let e = t[4] === 1 ? (a - t[1]) / (t[3] - t[1]) : (i - t[0]) / (t[2] - t[0]);
					o.push(t[5] + (t[6] - t[5]) * e);
				}
				o.sort((e, t) => e - t);
				let s = 0, c = -99;
				for (let t of o) {
					if (t - c < .25 || s >= Wf) continue;
					let n = e.groundAt(i, a, t, .2);
					Math.abs(n - t) > .12 || e.blocked(i, n, a, .3, 1.6) || (this.hgt[r * Wf + s] = n, e.blocked(i, n, a, .5, 1.6) && (this.edge[r * Wf + s] = 1), s++, c = t, this.all.push(r * Wf + s - 1));
				}
			}
		}
		label() {
			let e = [], t = 0;
			for (let n of this.all) {
				if (this.comp[n] >= 0) continue;
				let r = 0;
				for (this.comp[n] = t, e.push(n); e.length;) {
					let n = e.pop();
					r++, this.forNeighbors(n, (n) => {
						this.comp[n] < 0 && (this.comp[n] = t, e.push(n));
					});
				}
				this.compSize.push(r), r > this.compSize[this.mainComp] && (this.mainComp = t), t++;
			}
		}
		forNeighbors(e, t) {
			let n = Math.floor(e / Wf), r = n % this.w, i = Math.floor(n / this.w), a = this.hgt[e];
			for (let e = -1; e <= 1; e++) for (let n = -1; n <= 1; n++) {
				if (!n && !e) continue;
				let o = r + n, s = i + e;
				if (o < 0 || s < 0 || o >= this.w || s >= this.h) continue;
				let c = this.layerAt(s * this.w + o, a);
				c < 0 || n && e && (this.layerAt(i * this.w + o, a) < 0 || this.layerAt(s * this.w + r, a) < 0) || t(c, !!(n && e));
			}
		}
		nearestIn(e, t, n, r, i = 40) {
			let a = Math.floor((e - this.x0) / Uf), o = Math.floor((n - this.z0) / Uf);
			for (let e = 0; e <= i; e++) {
				let n = -1, i = Infinity;
				for (let s = -e; s <= e; s++) for (let c = -e; c <= e; c++) {
					if (Math.max(Math.abs(c), Math.abs(s)) !== e) continue;
					let l = a + c, u = o + s;
					if (l < 0 || u < 0 || l >= this.w || u >= this.h) continue;
					let d = u * this.w + l;
					for (let e = 0; e < Wf; e++) {
						let a = d * Wf + e, o = this.hgt[a];
						if (Number.isNaN(o) || this.comp[a] !== r) continue;
						let s = Math.abs(o - t) * 3 + +!!this.edge[a];
						s < i && (i = s, n = a);
					}
				}
				if (n >= 0) return n;
			}
			return -1;
		}
		nearest(e, t, n, r = 6) {
			let i = Math.floor((e - this.x0) / Uf), a = Math.floor((n - this.z0) / Uf), o = -1, s = Infinity;
			for (let e = 0; e <= r && o < 0; e++) for (let n = -e; n <= e; n++) for (let r = -e; r <= e; r++) {
				if (Math.max(Math.abs(r), Math.abs(n)) !== e) continue;
				let c = i + r, l = a + n;
				if (c < 0 || l < 0 || c >= this.w || l >= this.h) continue;
				let u = l * this.w + c;
				for (let e = 0; e < Wf; e++) {
					let i = this.hgt[u * Wf + e];
					if (Number.isNaN(i)) continue;
					let a = Math.abs(i - t) * 3 + Math.hypot(r, n);
					a < s && Math.abs(i - t) < 2.2 && (s = a, o = u * Wf + e);
				}
			}
			return o;
		}
		layerAt(e, t, n = .55) {
			for (let r = 0; r < Wf; r++) {
				let i = this.hgt[e * Wf + r];
				if (!Number.isNaN(i) && Math.abs(i - t) <= n) return e * Wf + r;
			}
			return -1;
		}
		walkable(e, t, n, r, i) {
			let a = Math.hypot(r - e, i - n), o = Math.ceil(a / (Uf * .5)), s = t;
			for (let t = 1; t <= o; t++) {
				let a = t / o, c = e + (r - e) * a, l = n + (i - n) * a, u = Math.floor((c - this.x0) / Uf), d = Math.floor((l - this.z0) / Uf);
				if (u < 0 || d < 0 || u >= this.w || d >= this.h) return !1;
				let f = this.layerAt(d * this.w + u, s, .35);
				if (f < 0 || this.edge[f] && t < o) return !1;
				s = this.hgt[f];
			}
			return !0;
		}
		push(e) {
			let t = this.heap, n = this.f, r = this.heapN++;
			for (t[r] = e; r > 0;) {
				let i = r - 1 >> 1;
				if (n[t[i]] <= n[e]) break;
				t[r] = t[i], r = i;
			}
			t[r] = e;
		}
		pop() {
			let e = this.heap, t = this.f, n = e[0], r = e[--this.heapN], i = 0;
			for (;;) {
				let n = i * 2 + 1, a = n + 1;
				if (n >= this.heapN) break;
				let o = a < this.heapN && t[e[a]] < t[e[n]] ? a : n;
				if (t[e[o]] >= t[r]) break;
				e[i] = e[o], i = o;
			}
			return this.heapN > 0 && (e[i] = r), n;
		}
		path(e, t, n = 12e3) {
			if (e < 0 || t < 0 || this.comp[e] !== this.comp[t]) return null;
			let r = ++this.genId, i = this.nodeX(t), a = this.nodeZ(t);
			this.heapN = 0, this.g[e] = 0, this.f[e] = Math.hypot(this.nodeX(e) - i, this.nodeZ(e) - a), this.par[e] = -1, this.gen[e] = r, this.push(e);
			let o = !1, s = 0;
			for (; this.heapN > 0;) {
				let e = this.pop();
				if (this.closed[e] === r) continue;
				if (this.closed[e] = r, e === t) {
					o = !0;
					break;
				}
				if (++s > n) break;
				let c = Math.floor(e / Wf), l = c % this.w, u = Math.floor(c / this.w), d = this.hgt[e];
				for (let t = -1; t <= 1; t++) for (let n = -1; n <= 1; n++) {
					if (!n && !t) continue;
					let o = l + n, s = u + t;
					if (o < 0 || s < 0 || o >= this.w || s >= this.h) continue;
					let c = this.layerAt(s * this.w + o, d);
					if (c < 0 || this.closed[c] === r || n && t && (this.layerAt(u * this.w + o, d) < 0 || this.layerAt(s * this.w + l, d) < 0)) continue;
					let f = (n && t ? 1.414 : 1) * Uf + Math.abs(this.hgt[c] - d) + (this.edge[c] ? .45 : 0), p = this.g[e] + f;
					this.gen[c] === r && p >= this.g[c] || (this.gen[c] = r, this.g[c] = p, this.par[c] = e, this.f[c] = p + Math.hypot(this.nodeX(c) - i, this.nodeZ(c) - a) * 1.15, this.push(c));
				}
			}
			if (!o) return null;
			let c = [];
			for (let n = t; n >= 0 && (c.push(n), n !== e); n = this.par[n]);
			c.reverse();
			let l = [], u = 0;
			for (; u < c.length - 1;) {
				let e = Math.min(c.length - 1, u + 24), t = c[u];
				for (; e > u + 1 && !this.walkable(this.nodeX(t), this.nodeY(t), this.nodeZ(t), this.nodeX(c[e]), this.nodeZ(c[e]));) e--;
				let n = c[e];
				l.push(this.nodeX(n), this.nodeY(n), this.nodeZ(n)), u = e;
			}
			return l;
		}
		randomNode(e = Math.random) {
			return this.all[Math.floor(e() * this.all.length)] ?? -1;
		}
		nodesIn(e, t, n, r, i, a) {
			let o = [];
			for (let s of this.all) {
				let c = this.nodeX(s), l = this.nodeZ(s), u = this.nodeY(s);
				c >= e && c <= n && l >= t && l <= r && u >= i && u <= a && o.push(s);
			}
			return o;
		}
	};
})), qf, Jf = t((() => {
	c(), h(), ne(), qf = class {
		constructor(e, t, n, r, i = "a") {
			N(this, "id", void 0), N(this, "name", void 0), N(this, "team", void 0), N(this, "isPlayer", void 0), N(this, "skin", void 0), N(this, "hp", 100), N(this, "armor", 100), N(this, "x", 0), N(this, "y", 0), N(this, "z", 0), N(this, "vy", 0), N(this, "vx", 0), N(this, "vz", 0), N(this, "onGround", !0), N(this, "yaw", 0), N(this, "pitch", 0), N(this, "crouch", 0), N(this, "alive", !0), N(this, "respawnT", 0), N(this, "protectT", 0), N(this, "deadT", 0), N(this, "weapons", []), N(this, "cur", 0), N(this, "prevWeapon", 0), N(this, "fireCd", 0), N(this, "reloadT", 0), N(this, "switchT", 0), N(this, "bloom", 0), N(this, "heavy", !1), N(this, "kills", 0), N(this, "deaths", 0), N(this, "headshots", 0), N(this, "score", 0), N(this, "lastAttacker", -1), N(this, "lastHitT", -99), N(this, "stepT", 0), N(this, "model", null), this.id = e, this.name = t, this.team = n, this.isPlayer = r, this.skin = i;
		}
		get weapon() {
			return this.weapons[this.cur];
		}
		get def() {
			return a[this.weapon.id];
		}
		get eyeY() {
			return this.y + 1.62 - this.crouch * .55;
		}
		get height() {
			return 1.78 - this.crouch * .6;
		}
		giveLoadout(e) {
			this.weapons = e.map((e) => ({
				id: e,
				mag: a[e].mag,
				reserve: a[e].reserve
			})), this.cur = 0, this.prevWeapon = 0;
		}
		refill() {
			for (let e of this.weapons) e.mag = a[e.id].mag, e.reserve = a[e.id].reserve;
		}
		canFire() {
			return this.alive && this.fireCd <= 0 && this.reloadT <= 0 && this.switchT <= 0 && (this.weapon.id === "knife" || this.weapon.mag > 0);
		}
		startReload() {
			let e = this.weapon, t = a[e.id];
			return e.id === "knife" || this.reloadT > 0 || e.mag >= t.mag || e.reserve <= 0 ? !1 : (this.reloadT = t.reload, !0);
		}
		finishReload() {
			let e = this.weapon, t = a[e.id].mag - e.mag, n = Math.min(t, e.reserve);
			e.mag += n, e.reserve -= n;
		}
		switchTo(e) {
			return e === this.cur || e < 0 || e >= this.weapons.length ? !1 : (this.prevWeapon = this.cur, this.cur = e, this.reloadT = 0, this.switchT = .45, this.bloom = 0, !0);
		}
		tick(e) {
			this.fireCd = Math.max(0, this.fireCd - e), this.switchT = Math.max(0, this.switchT - e), this.protectT = Math.max(0, this.protectT - e), this.reloadT > 0 && (this.reloadT -= e, this.reloadT <= 0 && (this.reloadT = 0, this.finishReload())), this.bloom = Math.max(0, this.bloom - e * (this.def.bloomMax > 0 ? 6 : 1));
		}
		hitTest(e, t, n, r, i, a, o) {
			let s = this.crouch * .55, c = this.x, l = this.y + 1.46 - s, u = this.z, d = -1;
			{
				let s = r - e, f = i - t, p = a - n, m = e - c, h = t - l, g = n - u, _ = s * s + f * f + p * p, v = 2 * (m * s + h * f + g * p), y = m * m + h * h + g * g - .0576, b = v * v - 4 * _ * y;
				if (b >= 0 && _ > 0) {
					let e = (-v - Math.sqrt(b)) / (2 * _);
					e >= 0 && e <= 1 && (d = e, o.zone = "head");
				}
			}
			let f = (o, s, c, l, u, d) => {
				let f = 0, p = 1, m = [
					e,
					t,
					n
				], h = [
					r - e,
					i - t,
					a - n
				], g = [
					o,
					s,
					c
				], _ = [
					l,
					u,
					d
				];
				for (let e = 0; e < 3; e++) {
					if (Math.abs(h[e]) < 1e-9) {
						if (m[e] < g[e] || m[e] > _[e]) return -1;
						continue;
					}
					let t = (g[e] - m[e]) / h[e], n = (_[e] - m[e]) / h[e];
					if (t > n) {
						let e = t;
						t = n, n = e;
					}
					if (f = Math.max(f, t), p = Math.min(p, n), f > p) return -1;
				}
				return f;
			}, p = this.y + 1.22 - s, m = this.y + .62 - s * .6, h = f(c - .27, m, u - .27, c + .27, p, u + .27);
			h >= 0 && (d < 0 || h < d) && (d = h, o.zone = "body");
			let g = f(c - .22, this.y, u - .22, c + .22, m, u + .22);
			return g >= 0 && (d < 0 || g < d) && (d = g, o.zone = "legs"), d;
		}
	};
})), Yf, Xf, Zf, Qf = t((() => {
	c(), ne(), Yf = Math.PI / 180, Xf = (e) => {
		for (; e > Math.PI;) e -= Math.PI * 2;
		for (; e < -Math.PI;) e += Math.PI * 2;
		return e;
	}, Zf = class {
		constructor(e, t = Math.random) {
			N(this, "me", void 0), N(this, "target", null), N(this, "reactT", 0), N(this, "senseT", Math.random() * .2), N(this, "path", null), N(this, "pi", 0), N(this, "goal", null), N(this, "needPath", !0), N(this, "strafeDir", 1), N(this, "strafeT", 0), N(this, "burstLeft", 0), N(this, "burstPause", 0), N(this, "errX", 0), N(this, "errY", 0), N(this, "errT", 0), N(this, "aimHead", !1), N(this, "stuckT", 0), N(this, "lastX", 0), N(this, "lastZ", 0), N(this, "stuckN", 0), N(this, "sideT", 0), N(this, "sideX", 0), N(this, "sideZ", 0), N(this, "failN", 0), N(this, "crouchT", 0), N(this, "wantCrouch", !1), N(this, "investigate", null), N(this, "settleT", 0), N(this, "lastSeenT", -99), N(this, "role", void 0), this.me = e;
			let n = t();
			this.role = e.weapons[0]?.id === "sniper" ? "hold" : n < .3 ? "flank" : "rush";
		}
		reset() {
			this.target = null, this.path = null, this.goal = null, this.needPath = !0, this.investigate = null, this.burstLeft = 0, this.stuckN = 0, this.failN = 0, this.sideT = 0;
		}
		pickGoal(e) {
			let t = this.me, n = e.intel[t.team].filter((t) => e.time - t.t < 9);
			if (this.investigate) {
				this.goal = this.investigate, this.investigate = null;
				return;
			}
			if (n.length && Math.random() < (this.role === "hold" ? .25 : .65)) {
				let e = n[Math.floor(Math.random() * n.length)];
				this.goal = [
					e.x + (Math.random() - .5) * 4,
					e.y,
					e.z + (Math.random() - .5) * 4
				];
				return;
			}
			let r = e.enemyBase(t.team), i = e.hotspots, a = Math.random();
			if (this.role === "hold") {
				let e = i.filter((e) => Math.hypot(e[0] - r[0], e[2] - r[2]) > 45);
				this.goal = (e.length ? e : i)[Math.floor(Math.random() * (e.length || i.length))];
			} else if (a < .28) this.goal = [
				r[0] + (Math.random() - .5) * 10,
				r[1],
				r[2] + (Math.random() - .5) * 8
			];
			else {
				let e = i.filter((e) => Math.hypot(e[0] - r[0], e[2] - r[2]) < 60), t = e.length && Math.random() < .7 ? e : i;
				this.goal = t[Math.floor(Math.random() * t.length)];
			}
		}
		update(e, t) {
			let n = this.me;
			if (!n.alive) return;
			let r = t.diff, i = a[n.weapon.id];
			if (this.senseT -= e, this.senseT <= 0) {
				this.senseT = .16 + Math.random() * .08;
				let e = null, i = Infinity, a = n.eyeY;
				for (let o of t.actors) {
					if (o.team === n.team || !o.alive) continue;
					let s = o.x - n.x, c = o.z - n.z, l = Math.hypot(s, c);
					if (l > r.viewRange) continue;
					let u = Math.abs(Xf(Math.atan2(-s, -c) - n.yaw)), d = n.lastAttacker === o.id && t.time - n.lastHitT < 2.5;
					if (u > r.fov * Yf / 2 && l > 6 && !d && this.target !== o || !t.phys.lineOfSight(n.x, a, n.z, o.x, o.y + 1.2 - o.crouch * .5, o.z) && !t.phys.lineOfSight(n.x, a, n.z, o.x, o.eyeY, o.z)) continue;
					let f = l * (o === this.target ? .7 : 1);
					f < i && (i = f, e = o);
				}
				if (e && e !== this.target && (this.reactT = r.reaction * (.7 + Math.random() * .6) * (this.target ? .5 : 1), this.aimHead = Math.random() < r.headChance, this.errT = 0), e) {
					this.lastSeenT = t.time;
					let r = t.intel[n.team];
					r.push({
						x: e.x,
						y: e.y,
						z: e.z,
						t: t.time
					}), r.length > 8 && r.shift();
				} else this.target && t.time - this.lastSeenT < 1.5 && this.target.alive && (this.investigate = [
					this.target.x,
					this.target.y,
					this.target.z
				]);
				if (this.target = e, !e) {
					for (let e of t.noise) if (!(e.team === n.team || t.time - e.t > .6) && Math.hypot(e.x - n.x, e.z - n.z) < 16) {
						this.investigate = [
							e.x,
							n.y,
							e.z
						], this.needPath = !0, this.goal = null;
						break;
					}
					if (n.lastAttacker >= 0 && t.time - n.lastHitT < .6) {
						let e = t.actors[n.lastAttacker];
						e && e.alive && (this.investigate = [
							e.x,
							e.y,
							e.z
						], this.goal = null, this.needPath = !0);
					}
				}
			}
			let o = this.target, s = n.yaw, c = 0, l = 0, u = 0;
			if (o) {
				if (this.errT -= e, this.errT <= 0) {
					this.errT = .35 + Math.random() * .5;
					let e = Math.hypot(n.vx, n.vz) > 1 ? 1.4 : 1, t = r.aimError * Yf * e * (i.id === "sniper" ? .6 : 1);
					this.errX = (Math.random() * 2 - 1) * t, this.errY = (Math.random() * 2 - 1) * t * .6;
				}
				let a = o.x, l = this.aimHead ? o.eyeY - .05 : o.y + 1.15 - o.crouch * .45, u = o.z, d = Math.hypot(a - n.x, u - n.z), f = i.speed > 0 ? d / i.speed : 0, p = a + o.vx * f * r.lead, m = u + o.vz * f * r.lead, h = .5 * t.gravity * f * f * (.4 + r.lead * .6), g = p - n.x, _ = l + h - n.eyeY, v = m - n.z;
				s = Math.atan2(-g, -v) + this.errX, c = Math.atan2(_, Math.hypot(g, v)) + this.errY;
			} else Math.hypot(n.vx, n.vz) > .5 && (s = Math.atan2(-n.vx, -n.vz)), c = 0;
			let d = Xf(s - n.yaw), f = r.turnSpeed * e * (o ? 1 : .6);
			if (n.yaw = Xf(n.yaw + Math.max(-f, Math.min(f, d))), n.pitch += Math.max(-f, Math.min(f, c - n.pitch)), o) {
				this.reactT -= e;
				let a = Math.abs(Xf(s - n.yaw)) + Math.abs(c - n.pitch), l = Math.hypot(o.x - n.x, o.z - n.z);
				n.weapon.id === "knife" ? l < 1.8 && n.canFire() && this.reactT <= 0 && t.fire(n, -Math.sin(n.yaw), 0, -Math.cos(n.yaw), l < 1.2 && Math.random() < .4) : n.weapon.mag <= 0 && n.reloadT <= 0 ? !n.startReload() && n.weapons.length > 1 && n.switchTo(n.weapons.findIndex((e) => e.mag > 0 || e.id === "knife")) : this.reactT <= 0 && a < 4 * Yf && n.canFire() && (i.id === "sniper" ? (this.settleT += e, this.settleT > .35 && (this.settleT = 0, this.fireNow(t))) : this.burstPause > 0 ? this.burstPause -= e : (this.fireNow(t), i.auto ? (this.burstLeft <= 0 && (this.burstLeft = 2 + Math.floor(Math.random() * r.burst)), this.burstLeft--, this.burstLeft <= 0 && (this.burstPause = .2 + Math.random() * .45)) : n.fireCd += Math.random() * .15 * (2 - r.strafe)));
			} else this.settleT = 0, n.weapon.id !== "knife" && n.weapon.mag < a[n.weapon.id].mag * .5 && n.reloadT <= 0 && n.startReload();
			let p = i.moveSpeed;
			if (o) {
				let t = Math.hypot(o.x - n.x, o.z - n.z);
				this.strafeT -= e, this.strafeT <= 0 && (this.strafeT = .5 + Math.random() * .9, this.strafeDir = Math.random() < .5 ? -1 : 1, this.wantCrouch = Math.random() < r.strafe * .25 || i.id === "sniper");
				let a = -Math.sin(n.yaw), s = -Math.cos(n.yaw), c = -s, d = a, f = 0;
				n.weapon.id === "knife" || t > i.range * .85 ? f = 1 : t < 5 && (f = -.6);
				let m = Math.random() < r.strafe ? this.strafeDir : 0;
				l = a * f + c * m * (i.id === "sniper" ? .3 : 1), u = s * f + d * m * (i.id === "sniper" ? .3 : 1), m && !f && (p *= .55), this.path = null, this.needPath = !0;
			} else {
				if (this.wantCrouch = !1, (!this.goal || this.needPath) && (this.goal || this.pickGoal(t), this.goal && t.tryPath())) {
					let e = t.nav, r = e.nearest(n.x, n.y, n.z);
					if (r < 0 && (r = e.nearest(n.x, n.y, n.z, 14)), r < 0 || e.compSize[e.comp[r]] < 400) t.unstick(n), this.goal = null, this.needPath = !0, this.path = null;
					else {
						let i = e.nearest(this.goal[0], this.goal[1], this.goal[2]);
						(i < 0 || e.comp[i] !== e.comp[r]) && (i = e.nearestIn(this.goal[0], this.goal[1], this.goal[2], e.comp[r])), this.path = e.path(r, i), this.pi = 0, this.needPath = !1, !this.path || this.path.length < 3 ? (this.goal = null, this.path = null, this.needPath = !0, ++this.failN >= 4 && (this.failN = 0, t.unstick(n))) : this.failN = 0;
					}
				}
				if (this.path && this.pi * 3 < this.path.length) {
					let e = this.path[this.pi * 3], t = this.path[this.pi * 3 + 2], r = e - n.x, i = t - n.z, a = Math.hypot(r, i);
					a < (this.pi * 3 + 3 < this.path.length ? .7 : .45) ? this.pi++ : (l = r / a, u = i / a), this.pi * 3 >= this.path.length && (this.goal = null, this.needPath = !0, this.path = null);
				} else !this.needPath && !this.path && (this.needPath = !0);
				if (this.sideT > 0 && (this.sideT -= e, l = this.sideX, u = this.sideZ), this.stuckT += e, this.stuckT > 1) {
					if (Math.hypot(n.x - this.lastX, n.z - this.lastZ) < .35 && (l || u || this.goal)) if (this.stuckN++, n.onGround && (n.vy = 5.5), this.stuckN === 2 || this.stuckN === 3) {
						let e = Math.random() * Math.PI * 2;
						this.sideX = Math.cos(e), this.sideZ = Math.sin(e), this.sideT = .55, this.path && (this.pi = Math.min(this.pi + 1, this.path.length / 3));
					} else this.stuckN === 4 ? (this.goal = null, this.needPath = !0, this.path = null) : this.stuckN >= 6 && (t.unstick(n), this.stuckN = 0, this.goal = null, this.needPath = !0, this.path = null);
					else this.stuckN = 0;
					this.stuckT = 0, this.lastX = n.x, this.lastZ = n.z;
				}
			}
			n.crouch += (+!!this.wantCrouch - n.crouch) * Math.min(1, e * 8), n.crouch > .5 && (p *= .45);
			let m = Math.hypot(l, u), h = m > 0 ? l / m * p : 0, g = m > 0 ? u / m * p : 0, _ = Math.min(1, e * (n.onGround ? 10 : 2));
			n.vx += (h - n.vx) * _, n.vz += (g - n.vz) * _;
		}
		fireNow(e) {
			let t = this.me, n = Math.cos(t.pitch);
			e.fire(t, -Math.sin(t.yaw) * n, Math.sin(t.pitch), -Math.cos(t.yaw) * n);
		}
	};
}));
//#endregion
//#region node_modules/three/examples/jsm/utils/BufferGeometryUtils.js
function $f(e, t) {
	if (t === 0) return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."), e;
	if (t === 2 || t === 1) {
		let n = e.getIndex();
		if (n === null) {
			let t = [], r = e.getAttribute("position");
			if (r !== void 0) {
				for (let e = 0; e < r.count; e++) t.push(e);
				e.setIndex(t), n = e.getIndex();
			} else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."), e;
		}
		let r = n.count - 2, i = [];
		if (t === 2) for (let e = 1; e <= r; e++) i.push(n.getX(0)), i.push(n.getX(e)), i.push(n.getX(e + 1));
		else for (let e = 0; e < r; e++) e % 2 == 0 ? (i.push(n.getX(e)), i.push(n.getX(e + 1)), i.push(n.getX(e + 2))) : (i.push(n.getX(e + 2)), i.push(n.getX(e + 1)), i.push(n.getX(e)));
		i.length / 3 !== r && console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");
		let a = e.clone();
		return a.setIndex(i), a.clearGroups(), a;
	}
	return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:", t), e;
}
var ep = t((() => {
	Tf();
}));
//#endregion
//#region node_modules/three/examples/jsm/loaders/GLTFLoader.js
function tp() {
	let e = {};
	return {
		get: function(t) {
			return e[t];
		},
		add: function(t, n) {
			e[t] = n;
		},
		remove: function(t) {
			delete e[t];
		},
		removeAll: function() {
			e = {};
		}
	};
}
function np(e) {
	return e.DefaultMaterial === void 0 && (e.DefaultMaterial = new lc({
		color: 16777215,
		emissive: 0,
		metalness: 1,
		roughness: 1,
		transparent: !1,
		depthTest: !0,
		side: 0
	})), e.DefaultMaterial;
}
function rp(e, t, n) {
	for (let r in n.extensions) e[r] === void 0 && (t.userData.gltfExtensions = t.userData.gltfExtensions || {}, t.userData.gltfExtensions[r] = n.extensions[r]);
}
function ip(e, t) {
	t.extras !== void 0 && (typeof t.extras == "object" ? Object.assign(e.userData, t.extras) : console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, " + t.extras));
}
function ap(e, t, n) {
	let r = !1, i = !1, a = !1;
	for (let e = 0, n = t.length; e < n; e++) {
		let n = t[e];
		if (n.POSITION !== void 0 && (r = !0), n.NORMAL !== void 0 && (i = !0), n.COLOR_0 !== void 0 && (a = !0), r && i && a) break;
	}
	if (!r && !i && !a) return Promise.resolve(e);
	let o = [], s = [], c = [];
	for (let l = 0, u = t.length; l < u; l++) {
		let u = t[l];
		if (r) {
			let t = u.POSITION === void 0 ? e.attributes.position : n.getDependency("accessor", u.POSITION);
			o.push(t);
		}
		if (i) {
			let t = u.NORMAL === void 0 ? e.attributes.normal : n.getDependency("accessor", u.NORMAL);
			s.push(t);
		}
		if (a) {
			let t = u.COLOR_0 === void 0 ? e.attributes.color : n.getDependency("accessor", u.COLOR_0);
			c.push(t);
		}
	}
	return Promise.all([
		Promise.all(o),
		Promise.all(s),
		Promise.all(c)
	]).then(function(t) {
		let n = t[0], o = t[1], s = t[2];
		return r && (e.morphAttributes.position = n), i && (e.morphAttributes.normal = o), a && (e.morphAttributes.color = s), e.morphTargetsRelative = !0, e;
	});
}
function op(e, t) {
	if (e.updateMorphTargets(), t.weights !== void 0) for (let n = 0, r = t.weights.length; n < r; n++) e.morphTargetInfluences[n] = t.weights[n];
	if (t.extras && Array.isArray(t.extras.targetNames)) {
		let n = t.extras.targetNames;
		if (e.morphTargetInfluences.length === n.length) {
			e.morphTargetDictionary = {};
			for (let t = 0, r = n.length; t < r; t++) e.morphTargetDictionary[n[t]] = t;
		} else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.");
	}
}
function sp(e) {
	let t, n = e.extensions && e.extensions[Q.KHR_DRACO_MESH_COMPRESSION];
	if (t = n ? "draco:" + n.bufferView + ":" + n.indices + ":" + cp(n.attributes) : e.indices + ":" + cp(e.attributes) + ":" + e.mode, e.targets !== void 0) for (let n = 0, r = e.targets.length; n < r; n++) t += ":" + cp(e.targets[n]);
	return t;
}
function cp(e) {
	let t = "", n = Object.keys(e).sort();
	for (let r = 0, i = n.length; r < i; r++) t += n[r] + ":" + e[n[r]] + ";";
	return t;
}
function lp(e) {
	switch (e) {
		case Int8Array: return 1 / 127;
		case Uint8Array: return 1 / 255;
		case Int16Array: return 1 / 32767;
		case Uint16Array: return 1 / 65535;
		default: throw Error("THREE.GLTFLoader: Unsupported normalized accessor component type.");
	}
}
function up(e) {
	return e.search(/\.jpe?g($|\?)/i) > 0 || e.search(/^data\:image\/jpeg/) === 0 ? "image/jpeg" : e.search(/\.webp($|\?)/i) > 0 || e.search(/^data\:image\/webp/) === 0 ? "image/webp" : e.search(/\.ktx2($|\?)/i) > 0 || e.search(/^data\:image\/ktx2/) === 0 ? "image/ktx2" : "image/png";
}
function dp(e, t, n) {
	let r = t.attributes, i = new ni();
	if (r.POSITION !== void 0) {
		let e = n.json.accessors[r.POSITION], t = e.min, a = e.max;
		if (t !== void 0 && a !== void 0) {
			if (i.set(new U(t[0], t[1], t[2]), new U(a[0], a[1], a[2])), e.normalized) {
				let t = lp(Up[e.componentType]);
				i.min.multiplyScalar(t), i.max.multiplyScalar(t);
			}
		} else {
			console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");
			return;
		}
	} else return;
	let a = t.targets;
	if (a !== void 0) {
		let e = new U(), t = new U();
		for (let r = 0, i = a.length; r < i; r++) {
			let i = a[r];
			if (i.POSITION !== void 0) {
				let r = n.json.accessors[i.POSITION], a = r.min, o = r.max;
				if (a !== void 0 && o !== void 0) {
					if (t.setX(Math.max(Math.abs(a[0]), Math.abs(o[0]))), t.setY(Math.max(Math.abs(a[1]), Math.abs(o[1]))), t.setZ(Math.max(Math.abs(a[2]), Math.abs(o[2]))), r.normalized) {
						let e = lp(Up[r.componentType]);
						t.multiplyScalar(e);
					}
					e.max(t);
				} else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");
			}
		}
		i.expandByVector(e);
	}
	e.boundingBox = i;
	let o = new yi();
	i.getCenter(o.center), o.radius = i.min.distanceTo(i.max) / 2, e.boundingSphere = o;
}
function fp(e, t, n) {
	let r = t.attributes, i = [];
	function a(t, r) {
		return n.getDependency("accessor", t).then(function(t) {
			e.setAttribute(r, t);
		});
	}
	for (let t in r) {
		let n = qp[t] || t.toLowerCase();
		n in e.attributes || i.push(a(r[t], n));
	}
	if (t.indices !== void 0 && !e.index) {
		let r = n.getDependency("accessor", t.indices).then(function(t) {
			e.setIndex(t);
		});
		i.push(r);
	}
	return G.workingColorSpace !== "srgb-linear" && "COLOR_0" in r && console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${G.workingColorSpace}" not supported.`), ip(e, t), dp(e, t, n), Promise.all(i).then(function() {
		return t.targets === void 0 ? e : ap(e, t.targets, n);
	});
}
var pp, Q, mp, hp, gp, _p, vp, yp, bp, xp, Sp, Cp, wp, Tp, Ep, Dp, Op, kp, Ap, jp, Mp, Np, Pp, Fp, Ip, Lp, Rp, zp, Bp, Vp, Hp, Up, Wp, Gp, Kp, qp, Jp, Yp, Xp, Zp, Qp, $p = t((() => {
	Tf(), ep(), pp = class extends Ac {
		constructor(e) {
			super(e), this.dracoLoader = null, this.ktx2Loader = null, this.meshoptDecoder = null, this.pluginCallbacks = [], this.register(function(e) {
				return new _p(e);
			}), this.register(function(e) {
				return new vp(e);
			}), this.register(function(e) {
				return new Dp(e);
			}), this.register(function(e) {
				return new Op(e);
			}), this.register(function(e) {
				return new kp(e);
			}), this.register(function(e) {
				return new bp(e);
			}), this.register(function(e) {
				return new xp(e);
			}), this.register(function(e) {
				return new Sp(e);
			}), this.register(function(e) {
				return new Cp(e);
			}), this.register(function(e) {
				return new gp(e);
			}), this.register(function(e) {
				return new wp(e);
			}), this.register(function(e) {
				return new yp(e);
			}), this.register(function(e) {
				return new Ep(e);
			}), this.register(function(e) {
				return new Tp(e);
			}), this.register(function(e) {
				return new mp(e);
			}), this.register(function(e) {
				return new Ap(e);
			}), this.register(function(e) {
				return new jp(e);
			});
		}
		load(e, t, n, r) {
			let i = this, a;
			if (this.resourcePath !== "") a = this.resourcePath;
			else if (this.path !== "") {
				let t = $c.extractUrlBase(e);
				a = $c.resolveURL(t, this.path);
			} else a = $c.extractUrlBase(e);
			this.manager.itemStart(e);
			let o = function(t) {
				r ? r(t) : console.error(t), i.manager.itemError(e), i.manager.itemEnd(e);
			}, s = new Nc(this.manager);
			s.setPath(this.path), s.setResponseType("arraybuffer"), s.setRequestHeader(this.requestHeader), s.setWithCredentials(this.withCredentials), s.load(e, function(n) {
				try {
					i.parse(n, a, function(n) {
						t(n), i.manager.itemEnd(e);
					}, o);
				} catch (e) {
					o(e);
				}
			}, n, o);
		}
		setDRACOLoader(e) {
			return this.dracoLoader = e, this;
		}
		setKTX2Loader(e) {
			return this.ktx2Loader = e, this;
		}
		setMeshoptDecoder(e) {
			return this.meshoptDecoder = e, this;
		}
		register(e) {
			return this.pluginCallbacks.indexOf(e) === -1 && this.pluginCallbacks.push(e), this;
		}
		unregister(e) {
			return this.pluginCallbacks.indexOf(e) !== -1 && this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e), 1), this;
		}
		parse(e, t, n, r) {
			let i, a = {}, o = {}, s = new TextDecoder();
			if (typeof e == "string") i = JSON.parse(e);
			else if (e instanceof ArrayBuffer) if (s.decode(new Uint8Array(e, 0, 4)) === Mp) {
				try {
					a[Q.KHR_BINARY_GLTF] = new Fp(e);
				} catch (e) {
					r && r(e);
					return;
				}
				i = JSON.parse(a[Q.KHR_BINARY_GLTF].content);
			} else i = JSON.parse(s.decode(e));
			else i = e;
			if (i.asset === void 0 || i.asset.version[0] < 2) {
				r && r(/* @__PURE__ */ Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));
				return;
			}
			let c = new Qp(i, {
				path: t || this.resourcePath || "",
				crossOrigin: this.crossOrigin,
				requestHeader: this.requestHeader,
				manager: this.manager,
				ktx2Loader: this.ktx2Loader,
				meshoptDecoder: this.meshoptDecoder
			});
			c.fileLoader.setRequestHeader(this.requestHeader);
			for (let e = 0; e < this.pluginCallbacks.length; e++) {
				let t = this.pluginCallbacks[e](c);
				t.name || console.error("THREE.GLTFLoader: Invalid plugin found: missing name"), o[t.name] = t, a[t.name] = !0;
			}
			if (i.extensionsUsed) for (let e = 0; e < i.extensionsUsed.length; ++e) {
				let t = i.extensionsUsed[e], n = i.extensionsRequired || [];
				switch (t) {
					case Q.KHR_MATERIALS_UNLIT:
						a[t] = new hp();
						break;
					case Q.KHR_DRACO_MESH_COMPRESSION:
						a[t] = new Ip(i, this.dracoLoader);
						break;
					case Q.KHR_TEXTURE_TRANSFORM:
						a[t] = new Lp();
						break;
					case Q.KHR_MESH_QUANTIZATION:
						a[t] = new Rp();
						break;
					default: n.indexOf(t) >= 0 && o[t] === void 0 && console.warn("THREE.GLTFLoader: Unknown extension \"" + t + "\".");
				}
			}
			c.setExtensions(a), c.setPlugins(o), c.parse(n, r);
		}
		parseAsync(e, t) {
			let n = this;
			return new Promise(function(r, i) {
				n.parse(e, t, r, i);
			});
		}
	}, Q = {
		KHR_BINARY_GLTF: "KHR_binary_glTF",
		KHR_DRACO_MESH_COMPRESSION: "KHR_draco_mesh_compression",
		KHR_LIGHTS_PUNCTUAL: "KHR_lights_punctual",
		KHR_MATERIALS_CLEARCOAT: "KHR_materials_clearcoat",
		KHR_MATERIALS_DISPERSION: "KHR_materials_dispersion",
		KHR_MATERIALS_IOR: "KHR_materials_ior",
		KHR_MATERIALS_SHEEN: "KHR_materials_sheen",
		KHR_MATERIALS_SPECULAR: "KHR_materials_specular",
		KHR_MATERIALS_TRANSMISSION: "KHR_materials_transmission",
		KHR_MATERIALS_IRIDESCENCE: "KHR_materials_iridescence",
		KHR_MATERIALS_ANISOTROPY: "KHR_materials_anisotropy",
		KHR_MATERIALS_UNLIT: "KHR_materials_unlit",
		KHR_MATERIALS_VOLUME: "KHR_materials_volume",
		KHR_TEXTURE_BASISU: "KHR_texture_basisu",
		KHR_TEXTURE_TRANSFORM: "KHR_texture_transform",
		KHR_MESH_QUANTIZATION: "KHR_mesh_quantization",
		KHR_MATERIALS_EMISSIVE_STRENGTH: "KHR_materials_emissive_strength",
		EXT_MATERIALS_BUMP: "EXT_materials_bump",
		EXT_TEXTURE_WEBP: "EXT_texture_webp",
		EXT_TEXTURE_AVIF: "EXT_texture_avif",
		EXT_MESHOPT_COMPRESSION: "EXT_meshopt_compression",
		EXT_MESH_GPU_INSTANCING: "EXT_mesh_gpu_instancing"
	}, mp = class {
		constructor(e) {
			this.parser = e, this.name = Q.KHR_LIGHTS_PUNCTUAL, this.cache = {
				refs: {},
				uses: {}
			};
		}
		_markDefs() {
			let e = this.parser, t = this.parser.json.nodes || [];
			for (let n = 0, r = t.length; n < r; n++) {
				let r = t[n];
				r.extensions && r.extensions[this.name] && r.extensions[this.name].light !== void 0 && e._addNodeRef(this.cache, r.extensions[this.name].light);
			}
		}
		_loadLight(e) {
			let t = this.parser, n = "light:" + e, r = t.cache.get(n);
			if (r) return r;
			let i = t.json, a = ((i.extensions && i.extensions[this.name] || {}).lights || [])[e], o, s = new q(16777215);
			a.color !== void 0 && s.setRGB(a.color[0], a.color[1], a.color[2], wr);
			let c = a.range === void 0 ? 0 : a.range;
			switch (a.type) {
				case "directional":
					o = new Qc(s), o.target.position.set(0, 0, -1), o.add(o.target);
					break;
				case "point":
					o = new Yc(s), o.distance = c;
					break;
				case "spot":
					o = new Wc(s), o.distance = c, a.spot = a.spot || {}, a.spot.innerConeAngle = a.spot.innerConeAngle === void 0 ? 0 : a.spot.innerConeAngle, a.spot.outerConeAngle = a.spot.outerConeAngle === void 0 ? Math.PI / 4 : a.spot.outerConeAngle, o.angle = a.spot.outerConeAngle, o.penumbra = 1 - a.spot.innerConeAngle / a.spot.outerConeAngle, o.target.position.set(0, 0, -1), o.add(o.target);
					break;
				default: throw Error("THREE.GLTFLoader: Unexpected light type: " + a.type);
			}
			return o.position.set(0, 0, 0), ip(o, a), a.intensity !== void 0 && (o.intensity = a.intensity), o.name = t.createUniqueName(a.name || "light_" + e), r = Promise.resolve(o), t.cache.add(n, r), r;
		}
		getDependency(e, t) {
			if (e === "light") return this._loadLight(t);
		}
		createNodeAttachment(e) {
			let t = this, n = this.parser, r = n.json.nodes[e], i = (r.extensions && r.extensions[this.name] || {}).light;
			return i === void 0 ? null : this._loadLight(i).then(function(e) {
				return n._getNodeRef(t.cache, i, e);
			});
		}
	}, hp = class {
		constructor() {
			this.name = Q.KHR_MATERIALS_UNLIT;
		}
		getMaterialType() {
			return xa;
		}
		extendParams(e, t, n) {
			let r = [];
			e.color = new q(1, 1, 1), e.opacity = 1;
			let i = t.pbrMetallicRoughness;
			if (i) {
				if (Array.isArray(i.baseColorFactor)) {
					let t = i.baseColorFactor;
					e.color.setRGB(t[0], t[1], t[2], wr), e.opacity = t[3];
				}
				i.baseColorTexture !== void 0 && r.push(n.assignTexture(e, "map", i.baseColorTexture, Cr));
			}
			return Promise.all(r);
		}
	}, gp = class {
		constructor(e) {
			this.parser = e, this.name = Q.KHR_MATERIALS_EMISSIVE_STRENGTH;
		}
		extendMaterialParams(e, t) {
			let n = this.parser.json.materials[e];
			if (!n.extensions || !n.extensions[this.name]) return Promise.resolve();
			let r = n.extensions[this.name].emissiveStrength;
			return r !== void 0 && (t.emissiveIntensity = r), Promise.resolve();
		}
	}, _p = class {
		constructor(e) {
			this.parser = e, this.name = Q.KHR_MATERIALS_CLEARCOAT;
		}
		getMaterialType(e) {
			let t = this.parser.json.materials[e];
			return !t.extensions || !t.extensions[this.name] ? null : uc;
		}
		extendMaterialParams(e, t) {
			let n = this.parser, r = n.json.materials[e];
			if (!r.extensions || !r.extensions[this.name]) return Promise.resolve();
			let i = [], a = r.extensions[this.name];
			if (a.clearcoatFactor !== void 0 && (t.clearcoat = a.clearcoatFactor), a.clearcoatTexture !== void 0 && i.push(n.assignTexture(t, "clearcoatMap", a.clearcoatTexture)), a.clearcoatRoughnessFactor !== void 0 && (t.clearcoatRoughness = a.clearcoatRoughnessFactor), a.clearcoatRoughnessTexture !== void 0 && i.push(n.assignTexture(t, "clearcoatRoughnessMap", a.clearcoatRoughnessTexture)), a.clearcoatNormalTexture !== void 0 && (i.push(n.assignTexture(t, "clearcoatNormalMap", a.clearcoatNormalTexture)), a.clearcoatNormalTexture.scale !== void 0)) {
				let e = a.clearcoatNormalTexture.scale;
				t.clearcoatNormalScale = new H(e, e);
			}
			return Promise.all(i);
		}
	}, vp = class {
		constructor(e) {
			this.parser = e, this.name = Q.KHR_MATERIALS_DISPERSION;
		}
		getMaterialType(e) {
			let t = this.parser.json.materials[e];
			return !t.extensions || !t.extensions[this.name] ? null : uc;
		}
		extendMaterialParams(e, t) {
			let n = this.parser.json.materials[e];
			if (!n.extensions || !n.extensions[this.name]) return Promise.resolve();
			let r = n.extensions[this.name];
			return t.dispersion = r.dispersion === void 0 ? 0 : r.dispersion, Promise.resolve();
		}
	}, yp = class {
		constructor(e) {
			this.parser = e, this.name = Q.KHR_MATERIALS_IRIDESCENCE;
		}
		getMaterialType(e) {
			let t = this.parser.json.materials[e];
			return !t.extensions || !t.extensions[this.name] ? null : uc;
		}
		extendMaterialParams(e, t) {
			let n = this.parser, r = n.json.materials[e];
			if (!r.extensions || !r.extensions[this.name]) return Promise.resolve();
			let i = [], a = r.extensions[this.name];
			return a.iridescenceFactor !== void 0 && (t.iridescence = a.iridescenceFactor), a.iridescenceTexture !== void 0 && i.push(n.assignTexture(t, "iridescenceMap", a.iridescenceTexture)), a.iridescenceIor !== void 0 && (t.iridescenceIOR = a.iridescenceIor), t.iridescenceThicknessRange === void 0 && (t.iridescenceThicknessRange = [100, 400]), a.iridescenceThicknessMinimum !== void 0 && (t.iridescenceThicknessRange[0] = a.iridescenceThicknessMinimum), a.iridescenceThicknessMaximum !== void 0 && (t.iridescenceThicknessRange[1] = a.iridescenceThicknessMaximum), a.iridescenceThicknessTexture !== void 0 && i.push(n.assignTexture(t, "iridescenceThicknessMap", a.iridescenceThicknessTexture)), Promise.all(i);
		}
	}, bp = class {
		constructor(e) {
			this.parser = e, this.name = Q.KHR_MATERIALS_SHEEN;
		}
		getMaterialType(e) {
			let t = this.parser.json.materials[e];
			return !t.extensions || !t.extensions[this.name] ? null : uc;
		}
		extendMaterialParams(e, t) {
			let n = this.parser, r = n.json.materials[e];
			if (!r.extensions || !r.extensions[this.name]) return Promise.resolve();
			let i = [];
			t.sheenColor = new q(0, 0, 0), t.sheenRoughness = 0, t.sheen = 1;
			let a = r.extensions[this.name];
			if (a.sheenColorFactor !== void 0) {
				let e = a.sheenColorFactor;
				t.sheenColor.setRGB(e[0], e[1], e[2], wr);
			}
			return a.sheenRoughnessFactor !== void 0 && (t.sheenRoughness = a.sheenRoughnessFactor), a.sheenColorTexture !== void 0 && i.push(n.assignTexture(t, "sheenColorMap", a.sheenColorTexture, Cr)), a.sheenRoughnessTexture !== void 0 && i.push(n.assignTexture(t, "sheenRoughnessMap", a.sheenRoughnessTexture)), Promise.all(i);
		}
	}, xp = class {
		constructor(e) {
			this.parser = e, this.name = Q.KHR_MATERIALS_TRANSMISSION;
		}
		getMaterialType(e) {
			let t = this.parser.json.materials[e];
			return !t.extensions || !t.extensions[this.name] ? null : uc;
		}
		extendMaterialParams(e, t) {
			let n = this.parser, r = n.json.materials[e];
			if (!r.extensions || !r.extensions[this.name]) return Promise.resolve();
			let i = [], a = r.extensions[this.name];
			return a.transmissionFactor !== void 0 && (t.transmission = a.transmissionFactor), a.transmissionTexture !== void 0 && i.push(n.assignTexture(t, "transmissionMap", a.transmissionTexture)), Promise.all(i);
		}
	}, Sp = class {
		constructor(e) {
			this.parser = e, this.name = Q.KHR_MATERIALS_VOLUME;
		}
		getMaterialType(e) {
			let t = this.parser.json.materials[e];
			return !t.extensions || !t.extensions[this.name] ? null : uc;
		}
		extendMaterialParams(e, t) {
			let n = this.parser, r = n.json.materials[e];
			if (!r.extensions || !r.extensions[this.name]) return Promise.resolve();
			let i = [], a = r.extensions[this.name];
			t.thickness = a.thicknessFactor === void 0 ? 0 : a.thicknessFactor, a.thicknessTexture !== void 0 && i.push(n.assignTexture(t, "thicknessMap", a.thicknessTexture)), t.attenuationDistance = a.attenuationDistance || Infinity;
			let o = a.attenuationColor || [
				1,
				1,
				1
			];
			return t.attenuationColor = new q().setRGB(o[0], o[1], o[2], wr), Promise.all(i);
		}
	}, Cp = class {
		constructor(e) {
			this.parser = e, this.name = Q.KHR_MATERIALS_IOR;
		}
		getMaterialType(e) {
			let t = this.parser.json.materials[e];
			return !t.extensions || !t.extensions[this.name] ? null : uc;
		}
		extendMaterialParams(e, t) {
			let n = this.parser.json.materials[e];
			if (!n.extensions || !n.extensions[this.name]) return Promise.resolve();
			let r = n.extensions[this.name];
			return t.ior = r.ior === void 0 ? 1.5 : r.ior, Promise.resolve();
		}
	}, wp = class {
		constructor(e) {
			this.parser = e, this.name = Q.KHR_MATERIALS_SPECULAR;
		}
		getMaterialType(e) {
			let t = this.parser.json.materials[e];
			return !t.extensions || !t.extensions[this.name] ? null : uc;
		}
		extendMaterialParams(e, t) {
			let n = this.parser, r = n.json.materials[e];
			if (!r.extensions || !r.extensions[this.name]) return Promise.resolve();
			let i = [], a = r.extensions[this.name];
			t.specularIntensity = a.specularFactor === void 0 ? 1 : a.specularFactor, a.specularTexture !== void 0 && i.push(n.assignTexture(t, "specularIntensityMap", a.specularTexture));
			let o = a.specularColorFactor || [
				1,
				1,
				1
			];
			return t.specularColor = new q().setRGB(o[0], o[1], o[2], wr), a.specularColorTexture !== void 0 && i.push(n.assignTexture(t, "specularColorMap", a.specularColorTexture, Cr)), Promise.all(i);
		}
	}, Tp = class {
		constructor(e) {
			this.parser = e, this.name = Q.EXT_MATERIALS_BUMP;
		}
		getMaterialType(e) {
			let t = this.parser.json.materials[e];
			return !t.extensions || !t.extensions[this.name] ? null : uc;
		}
		extendMaterialParams(e, t) {
			let n = this.parser, r = n.json.materials[e];
			if (!r.extensions || !r.extensions[this.name]) return Promise.resolve();
			let i = [], a = r.extensions[this.name];
			return t.bumpScale = a.bumpFactor === void 0 ? 1 : a.bumpFactor, a.bumpTexture !== void 0 && i.push(n.assignTexture(t, "bumpMap", a.bumpTexture)), Promise.all(i);
		}
	}, Ep = class {
		constructor(e) {
			this.parser = e, this.name = Q.KHR_MATERIALS_ANISOTROPY;
		}
		getMaterialType(e) {
			let t = this.parser.json.materials[e];
			return !t.extensions || !t.extensions[this.name] ? null : uc;
		}
		extendMaterialParams(e, t) {
			let n = this.parser, r = n.json.materials[e];
			if (!r.extensions || !r.extensions[this.name]) return Promise.resolve();
			let i = [], a = r.extensions[this.name];
			return a.anisotropyStrength !== void 0 && (t.anisotropy = a.anisotropyStrength), a.anisotropyRotation !== void 0 && (t.anisotropyRotation = a.anisotropyRotation), a.anisotropyTexture !== void 0 && i.push(n.assignTexture(t, "anisotropyMap", a.anisotropyTexture)), Promise.all(i);
		}
	}, Dp = class {
		constructor(e) {
			this.parser = e, this.name = Q.KHR_TEXTURE_BASISU;
		}
		loadTexture(e) {
			let t = this.parser, n = t.json, r = n.textures[e];
			if (!r.extensions || !r.extensions[this.name]) return null;
			let i = r.extensions[this.name], a = t.options.ktx2Loader;
			if (!a) {
				if (n.extensionsRequired && n.extensionsRequired.indexOf(this.name) >= 0) throw Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");
				return null;
			}
			return t.loadTextureImage(e, i.source, a);
		}
	}, Op = class {
		constructor(e) {
			this.parser = e, this.name = Q.EXT_TEXTURE_WEBP;
		}
		loadTexture(e) {
			let t = this.name, n = this.parser, r = n.json, i = r.textures[e];
			if (!i.extensions || !i.extensions[t]) return null;
			let a = i.extensions[t], o = r.images[a.source], s = n.textureLoader;
			if (o.uri) {
				let e = n.options.manager.getHandler(o.uri);
				e !== null && (s = e);
			}
			return n.loadTextureImage(e, a.source, s);
		}
	}, kp = class {
		constructor(e) {
			this.parser = e, this.name = Q.EXT_TEXTURE_AVIF;
		}
		loadTexture(e) {
			let t = this.name, n = this.parser, r = n.json, i = r.textures[e];
			if (!i.extensions || !i.extensions[t]) return null;
			let a = i.extensions[t], o = r.images[a.source], s = n.textureLoader;
			if (o.uri) {
				let e = n.options.manager.getHandler(o.uri);
				e !== null && (s = e);
			}
			return n.loadTextureImage(e, a.source, s);
		}
	}, Ap = class {
		constructor(e) {
			this.name = Q.EXT_MESHOPT_COMPRESSION, this.parser = e;
		}
		loadBufferView(e) {
			let t = this.parser.json, n = t.bufferViews[e];
			if (n.extensions && n.extensions[this.name]) {
				let e = n.extensions[this.name], r = this.parser.getDependency("buffer", e.buffer), i = this.parser.options.meshoptDecoder;
				if (!i || !i.supported) {
					if (t.extensionsRequired && t.extensionsRequired.indexOf(this.name) >= 0) throw Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");
					return null;
				}
				return r.then(function(t) {
					let n = e.byteOffset || 0, r = e.byteLength || 0, a = e.count, o = e.byteStride, s = new Uint8Array(t, n, r);
					return i.decodeGltfBufferAsync ? i.decodeGltfBufferAsync(a, o, s, e.mode, e.filter).then(function(e) {
						return e.buffer;
					}) : i.ready.then(function() {
						let t = new ArrayBuffer(a * o);
						return i.decodeGltfBuffer(new Uint8Array(t), a, o, s, e.mode, e.filter), t;
					});
				});
			}
			return null;
		}
	}, jp = class {
		constructor(e) {
			this.name = Q.EXT_MESH_GPU_INSTANCING, this.parser = e;
		}
		createNodeMesh(e) {
			let t = this.parser.json, n = t.nodes[e];
			if (!n.extensions || !n.extensions[this.name] || n.mesh === void 0) return null;
			let r = t.meshes[n.mesh];
			for (let e of r.primitives) if (e.mode !== Hp.TRIANGLES && e.mode !== Hp.TRIANGLE_STRIP && e.mode !== Hp.TRIANGLE_FAN && e.mode !== void 0) return null;
			let i = n.extensions[this.name].attributes, a = [], o = {};
			for (let e in i) a.push(this.parser.getDependency("accessor", i[e]).then((t) => (o[e] = t, o[e])));
			return a.length < 1 ? null : (a.push(this.parser.createNodeMesh(e)), Promise.all(a).then((e) => {
				let t = e.pop(), n = t.isGroup ? t.children : [t], r = e[0].count, i = [];
				for (let e of n) {
					let t = new K(), n = new U(), a = new Rr(), s = new U(1, 1, 1), c = new ts(e.geometry, e.material, r);
					for (let e = 0; e < r; e++) o.TRANSLATION && n.fromBufferAttribute(o.TRANSLATION, e), o.ROTATION && a.fromBufferAttribute(o.ROTATION, e), o.SCALE && s.fromBufferAttribute(o.SCALE, e), c.setMatrixAt(e, t.compose(n, a, s));
					for (let t in o) if (t === "_COLOR_0") {
						let e = o[t];
						c.instanceColor = new qo(e.array, e.itemSize, e.normalized);
					} else t !== "TRANSLATION" && t !== "ROTATION" && t !== "SCALE" && e.geometry.setAttribute(t, o[t]);
					ea.prototype.copy.call(c, e), this.parser.assignFinalMaterial(c), i.push(c);
				}
				return t.isGroup ? (t.clear(), t.add(...i), t) : i[0];
			}));
		}
	}, Mp = "glTF", Np = 12, Pp = {
		JSON: 1313821514,
		BIN: 5130562
	}, Fp = class {
		constructor(e) {
			this.name = Q.KHR_BINARY_GLTF, this.content = null, this.body = null;
			let t = new DataView(e, 0, Np), n = new TextDecoder();
			if (this.header = {
				magic: n.decode(new Uint8Array(e.slice(0, 4))),
				version: t.getUint32(4, !0),
				length: t.getUint32(8, !0)
			}, this.header.magic !== Mp) throw Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");
			if (this.header.version < 2) throw Error("THREE.GLTFLoader: Legacy binary file detected.");
			let r = this.header.length - Np, i = new DataView(e, Np), a = 0;
			for (; a < r;) {
				let t = i.getUint32(a, !0);
				a += 4;
				let r = i.getUint32(a, !0);
				if (a += 4, r === Pp.JSON) {
					let r = new Uint8Array(e, Np + a, t);
					this.content = n.decode(r);
				} else if (r === Pp.BIN) {
					let n = Np + a;
					this.body = e.slice(n, n + t);
				}
				a += t;
			}
			if (this.content === null) throw Error("THREE.GLTFLoader: JSON content not found.");
		}
	}, Ip = class {
		constructor(e, t) {
			if (!t) throw Error("THREE.GLTFLoader: No DRACOLoader instance provided.");
			this.name = Q.KHR_DRACO_MESH_COMPRESSION, this.json = e, this.dracoLoader = t, this.dracoLoader.preload();
		}
		decodePrimitive(e, t) {
			let n = this.json, r = this.dracoLoader, i = e.extensions[this.name].bufferView, a = e.extensions[this.name].attributes, o = {}, s = {}, c = {};
			for (let e in a) {
				let t = qp[e] || e.toLowerCase();
				o[t] = a[e];
			}
			for (let t in e.attributes) {
				let r = qp[t] || t.toLowerCase();
				if (a[t] !== void 0) {
					let i = n.accessors[e.attributes[t]];
					c[r] = Up[i.componentType].name, s[r] = i.normalized === !0;
				}
			}
			return t.getDependency("bufferView", i).then(function(e) {
				return new Promise(function(t, n) {
					r.decodeDracoFile(e, function(e) {
						for (let t in e.attributes) {
							let n = e.attributes[t], r = s[t];
							r !== void 0 && (n.normalized = r);
						}
						t(e);
					}, o, c, wr, n);
				});
			});
		}
	}, Lp = class {
		constructor() {
			this.name = Q.KHR_TEXTURE_TRANSFORM;
		}
		extendTexture(e, t) {
			return (t.texCoord === void 0 || t.texCoord === e.channel) && t.offset === void 0 && t.rotation === void 0 && t.scale === void 0 ? e : (e = e.clone(), t.texCoord !== void 0 && (e.channel = t.texCoord), t.offset !== void 0 && e.offset.fromArray(t.offset), t.rotation !== void 0 && (e.rotation = t.rotation), t.scale !== void 0 && e.repeat.fromArray(t.scale), e.needsUpdate = !0, e);
		}
	}, Rp = class {
		constructor() {
			this.name = Q.KHR_MESH_QUANTIZATION;
		}
	}, zp = class extends mc {
		constructor(e, t, n, r) {
			super(e, t, n, r);
		}
		copySampleValue_(e) {
			let t = this.resultBuffer, n = this.sampleValues, r = this.valueSize, i = e * r * 3 + r;
			for (let e = 0; e !== r; e++) t[e] = n[i + e];
			return t;
		}
		interpolate_(e, t, n, r) {
			let i = this.resultBuffer, a = this.sampleValues, o = this.valueSize, s = o * 2, c = o * 3, l = r - t, u = (n - t) / l, d = u * u, f = d * u, p = e * c, m = p - c, h = -2 * f + 3 * d, g = f - d, _ = 1 - h, v = g - d + u;
			for (let e = 0; e !== o; e++) {
				let t = a[m + e + o], n = a[m + e + s] * l, r = a[p + e + o], c = a[p + e] * l;
				i[e] = _ * t + v * n + h * r + g * c;
			}
			return i;
		}
	}, Bp = new Rr(), Vp = class extends zp {
		interpolate_(e, t, n, r) {
			let i = super.interpolate_(e, t, n, r);
			return Bp.fromArray(i).normalize().toArray(i), i;
		}
	}, Hp = {
		FLOAT: 5126,
		FLOAT_MAT3: 35675,
		FLOAT_MAT4: 35676,
		FLOAT_VEC2: 35664,
		FLOAT_VEC3: 35665,
		FLOAT_VEC4: 35666,
		LINEAR: 9729,
		REPEAT: 10497,
		SAMPLER_2D: 35678,
		POINTS: 0,
		LINES: 1,
		LINE_LOOP: 2,
		LINE_STRIP: 3,
		TRIANGLES: 4,
		TRIANGLE_STRIP: 5,
		TRIANGLE_FAN: 6,
		UNSIGNED_BYTE: 5121,
		UNSIGNED_SHORT: 5123
	}, Up = {
		5120: Int8Array,
		5121: Uint8Array,
		5122: Int16Array,
		5123: Uint16Array,
		5125: Uint32Array,
		5126: Float32Array
	}, Wp = {
		9728: nn,
		9729: on,
		9984: rn,
		9985: sn,
		9986: an,
		9987: cn
	}, Gp = {
		33071: en,
		33648: tn,
		10497: $t
	}, Kp = {
		SCALAR: 1,
		VEC2: 2,
		VEC3: 3,
		VEC4: 4,
		MAT2: 4,
		MAT3: 9,
		MAT4: 16
	}, qp = {
		POSITION: "position",
		NORMAL: "normal",
		TANGENT: "tangent",
		TEXCOORD_0: "uv",
		TEXCOORD_1: "uv1",
		TEXCOORD_2: "uv2",
		TEXCOORD_3: "uv3",
		COLOR_0: "color",
		WEIGHTS_0: "skinWeight",
		JOINTS_0: "skinIndex"
	}, Jp = {
		scale: "scale",
		translation: "position",
		rotation: "quaternion",
		weights: "morphTargetInfluences"
	}, Yp = {
		CUBICSPLINE: void 0,
		LINEAR: mr,
		STEP: pr
	}, Xp = {
		OPAQUE: "OPAQUE",
		MASK: "MASK",
		BLEND: "BLEND"
	}, Zp = new K(), Qp = class {
		constructor(e = {}, t = {}) {
			this.json = e, this.extensions = {}, this.plugins = {}, this.options = t, this.cache = new tp(), this.associations = /* @__PURE__ */ new Map(), this.primitiveCache = {}, this.nodeCache = {}, this.meshCache = {
				refs: {},
				uses: {}
			}, this.cameraCache = {
				refs: {},
				uses: {}
			}, this.lightCache = {
				refs: {},
				uses: {}
			}, this.sourceCache = {}, this.textureCache = {}, this.nodeNamesUsed = {};
			let n = !1, r = -1, i = !1, a = -1;
			if (typeof navigator < "u") {
				let e = navigator.userAgent;
				n = /^((?!chrome|android).)*safari/i.test(e) === !0;
				let t = e.match(/Version\/(\d+)/);
				r = n && t ? parseInt(t[1], 10) : -1, i = e.indexOf("Firefox") > -1, a = i ? e.match(/Firefox\/([0-9]+)\./)[1] : -1;
			}
			this.textureLoader = typeof createImageBitmap > "u" || n && r < 17 || i && a < 98 ? new Ic(this.options.manager) : new tl(this.options.manager), this.textureLoader.setCrossOrigin(this.options.crossOrigin), this.textureLoader.setRequestHeader(this.options.requestHeader), this.fileLoader = new Nc(this.options.manager), this.fileLoader.setResponseType("arraybuffer"), this.options.crossOrigin === "use-credentials" && this.fileLoader.setWithCredentials(!0);
		}
		setExtensions(e) {
			this.extensions = e;
		}
		setPlugins(e) {
			this.plugins = e;
		}
		parse(e, t) {
			let n = this, r = this.json, i = this.extensions;
			this.cache.removeAll(), this.nodeCache = {}, this._invokeAll(function(e) {
				return e._markDefs && e._markDefs();
			}), Promise.all(this._invokeAll(function(e) {
				return e.beforeRoot && e.beforeRoot();
			})).then(function() {
				return Promise.all([
					n.getDependencies("scene"),
					n.getDependencies("animation"),
					n.getDependencies("camera")
				]);
			}).then(function(t) {
				let a = {
					scene: t[0][r.scene || 0],
					scenes: t[0],
					animations: t[1],
					cameras: t[2],
					asset: r.asset,
					parser: n,
					userData: {}
				};
				return rp(i, a, r), ip(a, r), Promise.all(n._invokeAll(function(e) {
					return e.afterRoot && e.afterRoot(a);
				})).then(function() {
					for (let e of a.scenes) e.updateMatrixWorld();
					e(a);
				});
			}).catch(t);
		}
		_markDefs() {
			let e = this.json.nodes || [], t = this.json.skins || [], n = this.json.meshes || [];
			for (let n = 0, r = t.length; n < r; n++) {
				let r = t[n].joints;
				for (let t = 0, n = r.length; t < n; t++) e[r[t]].isBone = !0;
			}
			for (let t = 0, r = e.length; t < r; t++) {
				let r = e[t];
				r.mesh !== void 0 && (this._addNodeRef(this.meshCache, r.mesh), r.skin !== void 0 && (n[r.mesh].isSkinnedMesh = !0)), r.camera !== void 0 && this._addNodeRef(this.cameraCache, r.camera);
			}
		}
		_addNodeRef(e, t) {
			t !== void 0 && (e.refs[t] === void 0 && (e.refs[t] = e.uses[t] = 0), e.refs[t]++);
		}
		_getNodeRef(e, t, n) {
			if (e.refs[t] <= 1) return n;
			let r = n.clone(), i = (e, t) => {
				let n = this.associations.get(e);
				n != null && this.associations.set(t, n);
				for (let [n, r] of e.children.entries()) i(r, t.children[n]);
			};
			return i(n, r), r.name += "_instance_" + e.uses[t]++, r;
		}
		_invokeOne(e) {
			let t = Object.values(this.plugins);
			t.push(this);
			for (let n = 0; n < t.length; n++) {
				let r = e(t[n]);
				if (r) return r;
			}
			return null;
		}
		_invokeAll(e) {
			let t = Object.values(this.plugins);
			t.unshift(this);
			let n = [];
			for (let r = 0; r < t.length; r++) {
				let i = e(t[r]);
				i && n.push(i);
			}
			return n;
		}
		getDependency(e, t) {
			let n = e + ":" + t, r = this.cache.get(n);
			if (!r) {
				switch (e) {
					case "scene":
						r = this.loadScene(t);
						break;
					case "node":
						r = this._invokeOne(function(e) {
							return e.loadNode && e.loadNode(t);
						});
						break;
					case "mesh":
						r = this._invokeOne(function(e) {
							return e.loadMesh && e.loadMesh(t);
						});
						break;
					case "accessor":
						r = this.loadAccessor(t);
						break;
					case "bufferView":
						r = this._invokeOne(function(e) {
							return e.loadBufferView && e.loadBufferView(t);
						});
						break;
					case "buffer":
						r = this.loadBuffer(t);
						break;
					case "material":
						r = this._invokeOne(function(e) {
							return e.loadMaterial && e.loadMaterial(t);
						});
						break;
					case "texture":
						r = this._invokeOne(function(e) {
							return e.loadTexture && e.loadTexture(t);
						});
						break;
					case "skin":
						r = this.loadSkin(t);
						break;
					case "animation":
						r = this._invokeOne(function(e) {
							return e.loadAnimation && e.loadAnimation(t);
						});
						break;
					case "camera":
						r = this.loadCamera(t);
						break;
					default: if (r = this._invokeOne(function(n) {
						return n != this && n.getDependency && n.getDependency(e, t);
					}), !r) throw Error("Unknown type: " + e);
				}
				this.cache.add(n, r);
			}
			return r;
		}
		getDependencies(e) {
			let t = this.cache.get(e);
			if (!t) {
				let n = this, r = this.json[e + (e === "mesh" ? "es" : "s")] || [];
				t = Promise.all(r.map(function(t, r) {
					return n.getDependency(e, r);
				})), this.cache.add(e, t);
			}
			return t;
		}
		loadBuffer(e) {
			let t = this.json.buffers[e], n = this.fileLoader;
			if (t.type && t.type !== "arraybuffer") throw Error("THREE.GLTFLoader: " + t.type + " buffer type is not supported.");
			if (t.uri === void 0 && e === 0) return Promise.resolve(this.extensions[Q.KHR_BINARY_GLTF].body);
			let r = this.options;
			return new Promise(function(e, i) {
				n.load($c.resolveURL(t.uri, r.path), e, void 0, function() {
					i(/* @__PURE__ */ Error("THREE.GLTFLoader: Failed to load buffer \"" + t.uri + "\"."));
				});
			});
		}
		loadBufferView(e) {
			let t = this.json.bufferViews[e];
			return this.getDependency("buffer", t.buffer).then(function(e) {
				let n = t.byteLength || 0, r = t.byteOffset || 0;
				return e.slice(r, r + n);
			});
		}
		loadAccessor(e) {
			let t = this, n = this.json, r = this.json.accessors[e];
			if (r.bufferView === void 0 && r.sparse === void 0) {
				let e = Kp[r.type], t = Up[r.componentType], n = r.normalized === !0, i = new t(r.count * e);
				return Promise.resolve(new Ta(i, e, n));
			}
			let i = [];
			return r.bufferView === void 0 ? i.push(null) : i.push(this.getDependency("bufferView", r.bufferView)), r.sparse !== void 0 && (i.push(this.getDependency("bufferView", r.sparse.indices.bufferView)), i.push(this.getDependency("bufferView", r.sparse.values.bufferView))), Promise.all(i).then(function(e) {
				let i = e[0], a = Kp[r.type], o = Up[r.componentType], s = o.BYTES_PER_ELEMENT, c = s * a, l = r.byteOffset || 0, u = r.bufferView === void 0 ? void 0 : n.bufferViews[r.bufferView].byteStride, d = r.normalized === !0, f, p;
				if (u && u !== c) {
					let e = Math.floor(l / u), n = "InterleavedBuffer:" + r.bufferView + ":" + r.componentType + ":" + e + ":" + r.count, c = t.cache.get(n);
					c || (f = new o(i, e * u, r.count * u / s), c = new mo(f, u / s), t.cache.add(n, c)), p = new go(c, a, l % u / s, d);
				} else f = i === null ? new o(r.count * a) : new o(i, l, r.count * a), p = new Ta(f, a, d);
				if (r.sparse !== void 0) {
					let t = Kp.SCALAR, n = Up[r.sparse.indices.componentType], s = r.sparse.indices.byteOffset || 0, c = r.sparse.values.byteOffset || 0, l = new n(e[1], s, r.sparse.count * t), u = new o(e[2], c, r.sparse.count * a);
					i !== null && (p = new Ta(p.array.slice(), p.itemSize, p.normalized)), p.normalized = !1;
					for (let e = 0, t = l.length; e < t; e++) {
						let t = l[e];
						if (p.setX(t, u[e * a]), a >= 2 && p.setY(t, u[e * a + 1]), a >= 3 && p.setZ(t, u[e * a + 2]), a >= 4 && p.setW(t, u[e * a + 3]), a >= 5) throw Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.");
					}
					p.normalized = d;
				}
				return p;
			});
		}
		loadTexture(e) {
			let t = this.json, n = this.options, r = t.textures[e].source, i = t.images[r], a = this.textureLoader;
			if (i.uri) {
				let e = n.manager.getHandler(i.uri);
				e !== null && (a = e);
			}
			return this.loadTextureImage(e, r, a);
		}
		loadTextureImage(e, t, n) {
			let r = this, i = this.json, a = i.textures[e], o = i.images[t], s = (o.uri || o.bufferView) + ":" + a.sampler;
			if (this.textureCache[s]) return this.textureCache[s];
			let c = this.loadImageSource(t, n).then(function(t) {
				t.flipY = !1, t.name = a.name || o.name || "", t.name === "" && typeof o.uri == "string" && o.uri.startsWith("data:image/") === !1 && (t.name = o.uri);
				let n = (i.samplers || {})[a.sampler] || {};
				return t.magFilter = Wp[n.magFilter] || 1006, t.minFilter = Wp[n.minFilter] || 1008, t.wrapS = Gp[n.wrapS] || 1e3, t.wrapT = Gp[n.wrapT] || 1e3, t.generateMipmaps = !t.isCompressedTexture && t.minFilter !== 1003 && t.minFilter !== 1006, r.associations.set(t, { textures: e }), t;
			}).catch(function() {
				return null;
			});
			return this.textureCache[s] = c, c;
		}
		loadImageSource(e, t) {
			let n = this, r = this.json, i = this.options;
			if (this.sourceCache[e] !== void 0) return this.sourceCache[e].then((e) => e.clone());
			let a = r.images[e], o = self.URL || self.webkitURL, s = a.uri || "", c = !1;
			if (a.bufferView !== void 0) s = n.getDependency("bufferView", a.bufferView).then(function(e) {
				c = !0;
				let t = new Blob([e], { type: a.mimeType });
				return s = o.createObjectURL(t), s;
			});
			else if (a.uri === void 0) throw Error("THREE.GLTFLoader: Image " + e + " is missing URI and bufferView");
			let l = Promise.resolve(s).then(function(e) {
				return new Promise(function(n, r) {
					let a = n;
					t.isImageBitmapLoader === !0 && (a = function(e) {
						let t = new Xr(e);
						t.needsUpdate = !0, n(t);
					}), t.load($c.resolveURL(e, i.path), a, void 0, r);
				});
			}).then(function(e) {
				return c === !0 && o.revokeObjectURL(s), ip(e, a), e.userData.mimeType = a.mimeType || up(a.uri), e;
			}).catch(function(e) {
				throw console.error("THREE.GLTFLoader: Couldn't load texture", s), e;
			});
			return this.sourceCache[e] = l, l;
		}
		assignTexture(e, t, n, r) {
			let i = this;
			return this.getDependency("texture", n.index).then(function(a) {
				if (!a) return null;
				if (n.texCoord !== void 0 && n.texCoord > 0 && (a = a.clone(), a.channel = n.texCoord), i.extensions[Q.KHR_TEXTURE_TRANSFORM]) {
					let e = n.extensions === void 0 ? void 0 : n.extensions[Q.KHR_TEXTURE_TRANSFORM];
					if (e) {
						let t = i.associations.get(a);
						a = i.extensions[Q.KHR_TEXTURE_TRANSFORM].extendTexture(a, e), i.associations.set(a, t);
					}
				}
				return r !== void 0 && (a.colorSpace = r), e[t] = a, a;
			});
		}
		assignFinalMaterial(e) {
			let t = e.geometry, n = e.material, r = t.attributes.tangent === void 0, i = t.attributes.color !== void 0, a = t.attributes.normal === void 0;
			if (e.isPoints) {
				let e = "PointsMaterial:" + n.uuid, t = this.cache.get(e);
				t || (t = new Cs(), ba.prototype.copy.call(t, n), t.color.copy(n.color), t.map = n.map, t.sizeAttenuation = !1, this.cache.add(e, t)), n = t;
			} else if (e.isLine) {
				let e = "LineBasicMaterial:" + n.uuid, t = this.cache.get(e);
				t || (t = new us(), ba.prototype.copy.call(t, n), t.color.copy(n.color), t.map = n.map, this.cache.add(e, t)), n = t;
			}
			if (r || i || a) {
				let e = "ClonedMaterial:" + n.uuid + ":";
				r && (e += "derivative-tangents:"), i && (e += "vertex-colors:"), a && (e += "flat-shading:");
				let t = this.cache.get(e);
				t || (t = n.clone(), i && (t.vertexColors = !0), a && (t.flatShading = !0), r && (t.normalScale && (t.normalScale.y *= -1), t.clearcoatNormalScale && (t.clearcoatNormalScale.y *= -1)), this.cache.add(e, t), this.associations.set(t, this.associations.get(n))), n = t;
			}
			e.material = n;
		}
		getMaterialType() {
			return lc;
		}
		loadMaterial(e) {
			let t = this, n = this.json, r = this.extensions, i = n.materials[e], a, o = {}, s = i.extensions || {}, c = [];
			if (s[Q.KHR_MATERIALS_UNLIT]) {
				let e = r[Q.KHR_MATERIALS_UNLIT];
				a = e.getMaterialType(), c.push(e.extendParams(o, i, t));
			} else {
				let n = i.pbrMetallicRoughness || {};
				if (o.color = new q(1, 1, 1), o.opacity = 1, Array.isArray(n.baseColorFactor)) {
					let e = n.baseColorFactor;
					o.color.setRGB(e[0], e[1], e[2], wr), o.opacity = e[3];
				}
				n.baseColorTexture !== void 0 && c.push(t.assignTexture(o, "map", n.baseColorTexture, Cr)), o.metalness = n.metallicFactor === void 0 ? 1 : n.metallicFactor, o.roughness = n.roughnessFactor === void 0 ? 1 : n.roughnessFactor, n.metallicRoughnessTexture !== void 0 && (c.push(t.assignTexture(o, "metalnessMap", n.metallicRoughnessTexture)), c.push(t.assignTexture(o, "roughnessMap", n.metallicRoughnessTexture))), a = this._invokeOne(function(t) {
					return t.getMaterialType && t.getMaterialType(e);
				}), c.push(Promise.all(this._invokeAll(function(t) {
					return t.extendMaterialParams && t.extendMaterialParams(e, o);
				})));
			}
			i.doubleSided === !0 && (o.side = 2);
			let l = i.alphaMode || Xp.OPAQUE;
			if (l === Xp.BLEND ? (o.transparent = !0, o.depthWrite = !1) : (o.transparent = !1, l === Xp.MASK && (o.alphaTest = i.alphaCutoff === void 0 ? .5 : i.alphaCutoff)), i.normalTexture !== void 0 && a !== xa && (c.push(t.assignTexture(o, "normalMap", i.normalTexture)), o.normalScale = new H(1, 1), i.normalTexture.scale !== void 0)) {
				let e = i.normalTexture.scale;
				o.normalScale.set(e, e);
			}
			if (i.occlusionTexture !== void 0 && a !== xa && (c.push(t.assignTexture(o, "aoMap", i.occlusionTexture)), i.occlusionTexture.strength !== void 0 && (o.aoMapIntensity = i.occlusionTexture.strength)), i.emissiveFactor !== void 0 && a !== xa) {
				let e = i.emissiveFactor;
				o.emissive = new q().setRGB(e[0], e[1], e[2], wr);
			}
			return i.emissiveTexture !== void 0 && a !== xa && c.push(t.assignTexture(o, "emissiveMap", i.emissiveTexture, Cr)), Promise.all(c).then(function() {
				let n = new a(o);
				return i.name && (n.name = i.name), ip(n, i), t.associations.set(n, { materials: e }), i.extensions && rp(r, n, i), n;
			});
		}
		createUniqueName(e) {
			let t = hl.sanitizeNodeName(e || "");
			return t in this.nodeNamesUsed ? t + "_" + ++this.nodeNamesUsed[t] : (this.nodeNamesUsed[t] = 0, t);
		}
		loadGeometries(e) {
			let t = this, n = this.extensions, r = this.primitiveCache;
			function i(e) {
				return n[Q.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e, t).then(function(n) {
					return fp(n, e, t);
				});
			}
			let a = [];
			for (let n = 0, o = e.length; n < o; n++) {
				let o = e[n], s = sp(o), c = r[s];
				if (c) a.push(c.promise);
				else {
					let e;
					e = o.extensions && o.extensions[Q.KHR_DRACO_MESH_COMPRESSION] ? i(o) : fp(new Fa(), o, t), r[s] = {
						primitive: o,
						promise: e
					}, a.push(e);
				}
			}
			return Promise.all(a);
		}
		loadMesh(e) {
			let t = this, n = this.json, r = this.extensions, i = n.meshes[e], a = i.primitives, o = [];
			for (let e = 0, t = a.length; e < t; e++) {
				let t = a[e].material === void 0 ? np(this.cache) : this.getDependency("material", a[e].material);
				o.push(t);
			}
			return o.push(t.loadGeometries(a)), Promise.all(o).then(function(n) {
				let o = n.slice(0, n.length - 1), s = n[n.length - 1], c = [];
				for (let n = 0, l = s.length; n < l; n++) {
					let l = s[n], u = a[n], d, f = o[n];
					if (u.mode === Hp.TRIANGLES || u.mode === Hp.TRIANGLE_STRIP || u.mode === Hp.TRIANGLE_FAN || u.mode === void 0) d = i.isSkinnedMesh === !0 ? new Vo(l, f) : new Y(l, f), d.isSkinnedMesh === !0 && d.normalizeSkinWeights(), u.mode === Hp.TRIANGLE_STRIP ? d.geometry = $f(d.geometry, 1) : u.mode === Hp.TRIANGLE_FAN && (d.geometry = $f(d.geometry, 2));
					else if (u.mode === Hp.LINES) d = new xs(l, f);
					else if (u.mode === Hp.LINE_STRIP) d = new vs(l, f);
					else if (u.mode === Hp.LINE_LOOP) d = new Ss(l, f);
					else if (u.mode === Hp.POINTS) d = new Os(l, f);
					else throw Error("THREE.GLTFLoader: Primitive mode unsupported: " + u.mode);
					Object.keys(d.geometry.morphAttributes).length > 0 && op(d, i), d.name = t.createUniqueName(i.name || "mesh_" + e), ip(d, i), u.extensions && rp(r, d, u), t.assignFinalMaterial(d), c.push(d);
				}
				for (let n = 0, r = c.length; n < r; n++) t.associations.set(c[n], {
					meshes: e,
					primitives: n
				});
				if (c.length === 1) return i.extensions && rp(r, c[0], i), c[0];
				let l = new co();
				i.extensions && rp(r, l, i), t.associations.set(l, { meshes: e });
				for (let e = 0, t = c.length; e < t; e++) l.add(c[e]);
				return l;
			});
		}
		loadCamera(e) {
			let t, n = this.json.cameras[e], r = n[n.type];
			if (!r) {
				console.warn("THREE.GLTFLoader: Missing camera parameters.");
				return;
			}
			return n.type === "perspective" ? t = new no(Lr.radToDeg(r.yfov), r.aspectRatio || 1, r.znear || 1, r.zfar || 2e6) : n.type === "orthographic" && (t = new Xc(-r.xmag, r.xmag, r.ymag, -r.ymag, r.znear, r.zfar)), n.name && (t.name = this.createUniqueName(n.name)), ip(t, n), Promise.resolve(t);
		}
		loadSkin(e) {
			let t = this.json.skins[e], n = [];
			for (let e = 0, r = t.joints.length; e < r; e++) n.push(this._loadNodeShallow(t.joints[e]));
			return t.inverseBindMatrices === void 0 ? n.push(null) : n.push(this.getDependency("accessor", t.inverseBindMatrices)), Promise.all(n).then(function(e) {
				let n = e.pop(), r = e, i = [], a = [];
				for (let e = 0, o = r.length; e < o; e++) {
					let o = r[e];
					if (o) {
						i.push(o);
						let t = new K();
						n !== null && t.fromArray(n.array, e * 16), a.push(t);
					} else console.warn("THREE.GLTFLoader: Joint \"%s\" could not be found.", t.joints[e]);
				}
				return new Ko(i, a);
			});
		}
		loadAnimation(e) {
			let t = this.json, n = this, r = t.animations[e], i = r.name ? r.name : "animation_" + e, a = [], o = [], s = [], c = [], l = [];
			for (let e = 0, t = r.channels.length; e < t; e++) {
				let t = r.channels[e], n = r.samplers[t.sampler], i = t.target, u = i.node, d = r.parameters === void 0 ? n.input : r.parameters[n.input], f = r.parameters === void 0 ? n.output : r.parameters[n.output];
				i.node !== void 0 && (a.push(this.getDependency("node", u)), o.push(this.getDependency("accessor", d)), s.push(this.getDependency("accessor", f)), c.push(n), l.push(i));
			}
			return Promise.all([
				Promise.all(a),
				Promise.all(o),
				Promise.all(s),
				Promise.all(c),
				Promise.all(l)
			]).then(function(e) {
				let t = e[0], a = e[1], o = e[2], s = e[3], c = e[4], l = [];
				for (let e = 0, r = t.length; e < r; e++) {
					let r = t[e], i = a[e], u = o[e], d = s[e], f = c[e];
					if (r === void 0) continue;
					r.updateMatrix && r.updateMatrix();
					let p = n._createAnimationTracks(r, i, u, d, f);
					if (p) for (let e = 0; e < p.length; e++) l.push(p[e]);
				}
				let u = new Ec(i, void 0, l);
				return ip(u, r), u;
			});
		}
		createNodeMesh(e) {
			let t = this.json, n = this, r = t.nodes[e];
			return r.mesh === void 0 ? null : n.getDependency("mesh", r.mesh).then(function(e) {
				let t = n._getNodeRef(n.meshCache, r.mesh, e);
				return r.weights !== void 0 && t.traverse(function(e) {
					if (e.isMesh) for (let t = 0, n = r.weights.length; t < n; t++) e.morphTargetInfluences[t] = r.weights[t];
				}), t;
			});
		}
		loadNode(e) {
			let t = this.json, n = this, r = t.nodes[e], i = n._loadNodeShallow(e), a = [], o = r.children || [];
			for (let e = 0, t = o.length; e < t; e++) a.push(n.getDependency("node", o[e]));
			let s = r.skin === void 0 ? Promise.resolve(null) : n.getDependency("skin", r.skin);
			return Promise.all([
				i,
				Promise.all(a),
				s
			]).then(function(e) {
				let t = e[0], n = e[1], r = e[2];
				r !== null && t.traverse(function(e) {
					e.isSkinnedMesh && e.bind(r, Zp);
				});
				for (let e = 0, r = n.length; e < r; e++) t.add(n[e]);
				return t;
			});
		}
		_loadNodeShallow(e) {
			let t = this.json, n = this.extensions, r = this;
			if (this.nodeCache[e] !== void 0) return this.nodeCache[e];
			let i = t.nodes[e], a = i.name ? r.createUniqueName(i.name) : "", o = [], s = r._invokeOne(function(t) {
				return t.createNodeMesh && t.createNodeMesh(e);
			});
			return s && o.push(s), i.camera !== void 0 && o.push(r.getDependency("camera", i.camera).then(function(e) {
				return r._getNodeRef(r.cameraCache, i.camera, e);
			})), r._invokeAll(function(t) {
				return t.createNodeAttachment && t.createNodeAttachment(e);
			}).forEach(function(e) {
				o.push(e);
			}), this.nodeCache[e] = Promise.all(o).then(function(t) {
				let o;
				if (o = i.isBone === !0 ? new Ho() : t.length > 1 ? new co() : t.length === 1 ? t[0] : new ea(), o !== t[0]) for (let e = 0, n = t.length; e < n; e++) o.add(t[e]);
				if (i.name && (o.userData.name = i.name, o.name = a), ip(o, i), i.extensions && rp(n, o, i), i.matrix !== void 0) {
					let e = new K();
					e.fromArray(i.matrix), o.applyMatrix4(e);
				} else i.translation !== void 0 && o.position.fromArray(i.translation), i.rotation !== void 0 && o.quaternion.fromArray(i.rotation), i.scale !== void 0 && o.scale.fromArray(i.scale);
				if (!r.associations.has(o)) r.associations.set(o, {});
				else if (i.mesh !== void 0 && r.meshCache.refs[i.mesh] > 1) {
					let e = r.associations.get(o);
					r.associations.set(o, { ...e });
				}
				return r.associations.get(o).nodes = e, o;
			}), this.nodeCache[e];
		}
		loadScene(e) {
			let t = this.extensions, n = this.json.scenes[e], r = this, i = new co();
			n.name && (i.name = r.createUniqueName(n.name)), ip(i, n), n.extensions && rp(t, i, n);
			let a = n.nodes || [], o = [];
			for (let e = 0, t = a.length; e < t; e++) o.push(r.getDependency("node", a[e]));
			return Promise.all(o).then(function(e) {
				for (let t = 0, n = e.length; t < n; t++) i.add(e[t]);
				return r.associations = ((e) => {
					let t = /* @__PURE__ */ new Map();
					for (let [e, n] of r.associations) (e instanceof ba || e instanceof Xr) && t.set(e, n);
					return e.traverse((e) => {
						let n = r.associations.get(e);
						n != null && t.set(e, n);
					}), t;
				})(i), i;
			});
		}
		_createAnimationTracks(e, t, n, r, i) {
			let a = [], o = e.name ? e.name : e.uuid, s = [];
			Jp[i.path] === Jp.weights ? e.traverse(function(e) {
				e.morphTargetInfluences && s.push(e.name ? e.name : e.uuid);
			}) : s.push(o);
			let c;
			switch (Jp[i.path]) {
				case Jp.weights:
					c = xc;
					break;
				case Jp.rotation:
					c = Cc;
					break;
				case Jp.translation:
				case Jp.scale:
					c = Tc;
					break;
				default: switch (n.itemSize) {
					case 1:
						c = xc;
						break;
					default: c = Tc;
				}
			}
			let l = r.interpolation === void 0 ? mr : Yp[r.interpolation], u = this._getArrayFromAccessor(n);
			for (let e = 0, n = s.length; e < n; e++) {
				let n = new c(s[e] + "." + Jp[i.path], t.array, u, l);
				r.interpolation === "CUBICSPLINE" && this._createCubicSplineTrackInterpolant(n), a.push(n);
			}
			return a;
		}
		_getArrayFromAccessor(e) {
			let t = e.array;
			if (e.normalized) {
				let e = lp(t.constructor), n = new Float32Array(t.length);
				for (let r = 0, i = t.length; r < i; r++) n[r] = t[r] * e;
				t = n;
			}
			return t;
		}
		_createCubicSplineTrackInterpolant(e) {
			e.createInterpolant = function(e) {
				return new (this instanceof Cc ? Vp : zp)(this.times, this.values, this.getValueSize() / 3, e);
			}, e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline = !0;
		}
	};
}));
//#endregion
//#region node_modules/three/examples/jsm/utils/SkeletonUtils.js
function em(e) {
	let t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = e.clone();
	return tm(e, r, function(e, r) {
		t.set(r, e), n.set(e, r);
	}), r.traverse(function(e) {
		if (!e.isSkinnedMesh) return;
		let r = e, i = t.get(e), a = i.skeleton.bones;
		r.skeleton = i.skeleton.clone(), r.bindMatrix.copy(i.bindMatrix), r.skeleton.bones = a.map(function(e) {
			return n.get(e);
		}), r.bind(r.skeleton, r.bindMatrix);
	}), r;
}
function tm(e, t, n) {
	n(e, t);
	for (let r = 0; r < e.children.length; r++) tm(e.children[r], t.children[r], n);
}
var nm = t((() => {}));
//#endregion
//#region paintball/src/game/models.ts
function rm(e, t, n) {
	e.parent.getWorldQuaternion(gm), _m.copy(t).applyQuaternion(hm.copy(gm).invert()), e.quaternion.premultiply(hm.setFromAxisAngle(_m, n));
}
function im(e, t, n, r) {
	let i = e.st, a = e.acts;
	e.basePose || (e.basePose = [e.torso, ...e.legs.flat()].map((e) => ({
		bone: e,
		rotation: e.quaternion.clone()
	})));
	for (let t of e.basePose) t.bone.quaternion.copy(t.rotation);
	n = Math.max(0, Math.min(.1, n));
	let o = (e) => e.endsWith("_lo"), s = (e) => !e.endsWith("_lo"), c = (e, t, r) => {
		let i = Math.min(1, n * r);
		for (let n in a) if (e(n)) {
			let e = a[n], r = e.getEffectiveWeight(), o = +!!t.includes(n), s = r + (o - r) * i;
			e.setEffectiveWeight(s < .01 && o === 0 ? 0 : s);
		}
	};
	if (!t.alive) {
		if (!i.dead) {
			i.dead = !0;
			for (let e of ["RecieveHit_lo", "RecieveHit_up"]) {
				let t = a[e];
				t.reset(), t.setLoop(ur, 1), t.clampWhenFinished = !0, t.play();
			}
		}
		c(o, ["RecieveHit_lo"], 14), c(s, ["RecieveHit_up"], 14), e.mixer.update(n);
		let r = Math.min(1, t.deadT / .5), l = r * r * (3 - 2 * r);
		e.body.rotation.set(l * 1.45, t.yaw + Math.PI, 0, "YXZ"), e.body.position.y = -l * .1;
		return;
	}
	if (i.dead) {
		i.dead = !1;
		for (let e of ["RecieveHit_lo", "RecieveHit_up"]) a[e].setLoop(dr, Infinity), a[e].clampWhenFinished = !1;
	}
	if (e.body.rotation.set(0, t.yaw + Math.PI, 0, "YXZ"), r) {
		if (i.skip ^= 1, i.skip) return;
		n *= 2;
	}
	let l = t.speed > .4 ? "Walk_lo" : "Idle_lo";
	i.lower = l;
	let u = a.Walk_lo;
	u.timeScale = Math.min(2.6, Math.max(.7, t.speed / 1.5)), c(o, [l], 10);
	let d = t.knife ? ["Idle_up"] : t.pistol ? ["Aim_r", "Relax_l"] : ["Aim_r", "Guard_l"];
	t.knife && t.fireCd > .15 && (d = ["Punch_up"]), t.hp < i.lastHp - .5 && (i.hitK = 1, a.RecieveHit_up.reset().play()), i.lastHp = t.hp, i.hitK = Math.max(0, i.hitK - n * 2.2), i.hitK > .4 && (d = ["RecieveHit_up"]);
	let f = a.Aim_r;
	f.timeScale = 0, f.time = .22;
	let p = a.Guard_l;
	p.timeScale = 0, p.time = 0, d[0] === "Punch_up" && i.upper !== "Punch_up" && a.Punch_up.reset().play(), i.upper = d[0], c(s, d, 12), e.mixer.update(n);
	for (let t of e.basePose) t.rotation.copy(t.bone.quaternion);
	t.fireCd > i.lastFire + .01 && !t.knife && (i.fireK = 1), i.lastFire = t.fireCd, i.fireK = Math.max(0, i.fireK - n * 9), e.root.updateMatrixWorld(!0), vm.set(Math.cos(t.yaw), 0, -Math.sin(t.yaw));
	let m = t.crouch;
	if (m > .01) {
		e.body.position.y = -m * .3;
		for (let [t, n] of e.legs) rm(t, vm, m * 1.25), t.updateMatrixWorld(!0), rm(n, vm, -m * 2.1);
	} else e.body.position.y = 0;
	rm(e.torso, vm, -Math.max(-1.2, Math.min(1.2, t.pitch)) * .65 + i.fireK * .12 - (t.reload ? .25 : 0) + m * .25), e.torso.updateMatrixWorld(!0);
}
function am(e, t, n, r) {
	e.fist.getWorldPosition(vm), e.gun.parent.worldToLocal(vm), e.gun.position.copy(vm), e.gun.rotation.set(r ? n - .9 : n, t, 0, "YXZ");
}
// Gerado por game/tools/bake_guns.py a partir do pacote Animated FPS Guns (Quaternius, CC0). Não editar à mão.
var PB_GUN_DATA = {"pistol":{"n":764,"t":1491,"lo":[-0.016257,-0.108026,-0.120633],"q":[4.96145291e-07,2.06829186e-06,3.19394386e-06],"b":"ri95lIV3ri8VhgVLUtB5lIV3UtAVhgVLri9rKbdXri8qHdQpUtBrKbdXUtAqHdQpgzd5lBB8gzcVhkRGfch5lBB8fcgVhkRGgzcpjCN9gzcBgFdHfcgpjCN9fcgBgFdHUz1+mv9/Uz2OFu1fUz0Dir0/Uz2H+conUz0Z0dlwUz0Mw1s2Uz1xB3weUz3gJPxjUz3iEtUbUz3yQzVi3xmvMJN23xkXOV52/iCBPT1r/iAHL35sUz3T8xNnUz1J3vIvUz2uSmgYUz0rS4dgUz3WIKEdUz3+MEkVNDzNSgfzNDwBMRLurjvfTMi3rjuvMmG38TumMZ/h8TvWSwbilWig+ftelWi0Fv5YlWjI0Jk5lWgGobpDlWhm/mctlWjSrtlzlWiyImRclWiM3CpnlWiX5zs0lWgNCpwllWihE2MjlWi2POdalWiTRn9ZQkxnO3di5S7GOchr5S68MvVrQkxIL4RjlWgqRhsdpGdERs/9lWhQH+QklWjyOX4apGf0OXj9NGcASLq8NGcPPWO8bGcxPDvvbGciR5Lvfz83mQpzfz/RjylNT2j4pWVIT2iR+Y5dT2gBFVZXT2gI07M9T2gS/sA0T2hasD9xT2hSINtUT2gh3kdlT2iN6KI4T2gRCfMxT2gbEo8xT2jeOFVOT2gsQrtKT2hkPZcqT2jjHiUuT2hCNpkoT2jUQ+c4L1fnmBJzL1eAjzJN/3+npW5I/39B+Zdd/3+wFF9X/3+30rs9/3/C/ck0/38JsEdx/38BIORU/3/R3VBl/3886Ks4/3/ACPsx/3/KEZgx/3+NOF1O/3/bQcNK/3+DQ+84/3+SHi0u/3/xNaIo/38UPZ8qUz1ck017Uz0OhbxFpDwAMVf9+DwkJP/waD0jJKz0/T1AEnzxbT5sEyX0mz4SB2f2Cz/5CW/4NT+NAeb7pT/OBSz83z9dAKkDT0ChBIEDLEH6/54SnEF7BXYSUz0JAhoircJ+mv9/rcKOFu1frcIDir0/rcKH+conAACOFu1fAAB+mv9/AACH+conAAADir0/rcIZ0dlwrcIMw1s2AAAMw1s2AAAZ0dlwrcJxB3wercLgJPxjAADgJPxjAADiEtUbrcLiEtUbrcLyQzViAADyQzViIeavMJN2AACvMJN2IeYXOV52AAAXOV52At+BPT1rAt8HL35sAAAHL35sAACBPT1rrcLT8xNnrcJJ3vIvAABJ3vIvAADT8xNnAAAwSz4YrcKuSmgYrcIrS4dgAAArS4dgrcLWIKEdAADmIKAdAADHMFEVrcL+MEkVAADNSgfzzMPNSgfzAADMMB/uzMMBMRLuAADfTMi3UsTfTMi3AAB7Mm63UsSvMmG3D8SmMZ/hD8TWSwbiAADWSwbiAAByMazha5eg+ftea5e0Fv5Ya5fI0Jk5a5cGobpDa5dm/mcta5fSrtlza5eyImRca5eM3Cpna5eX5zs0a5cNCpwla5ehE2Mja5e2POdaa5eTRn9ZvrNnO3diG9HGOchrG9G8MvVrvrNIL4Rja5cqRhsdXJhERs/9a5dQH+Qka5fyOX4aXJj0OXj9zJgASLq8zJgPPWO8lJgxPDvvlJgiR5LvgcA3mQpzgcDRjylNsZf4pWVIsZeR+Y5dsZcBFVZXsZcI07M9sZcS/sA0sZdasD9xsZdSINtUsZch3kdlsZeN6KI4sZcRCfMxsZcbEo8xsZfeOFVOsZcsQrtKsZdkPZcqsZfjHiUusZdCNpkosZfUQ+c40ajnmBJz0aiAjzJNAYCnpW5IAYBB+ZddAYCwFF9XAYC30rs9AYDC/ck0AYAJsEdxAYABIORUAYDR3VBlAYA86Ks4AYDACPsxAYDKEZgxAYCNOF1OAYDbQcNKAYCDQ+84AYCSHi0uAYDxNaIoAYAUPZ8qAABck017rcJck017rcIOhbxFAAAOhbxFXMMAMVf9AADKMP79CMMkJP/wAADwIwLxmMIjJKz0AADuI9T0A8JAEnzxAAAPEofxlMFsEyX0AABFE0v0ZcESB2f2AADuBoD29cD5CW/4AADxCZz4y8CNAeb7AACMAQj8W8DOBSz8AAD3BVL8IcBdAKkDAABkAMsDsb+hBIEDAADTBKID1L76/54SAAACAMASZL57BXYSAAC7BZcSrcIJAhoiAAD7ASMiAABWknZ3ri9WknZ3ri8VhpNJAAAVhpNJUtBWknZ3UtAVhpNJAAA/EeJari8/EeJari//BP8sAAD/BP8sUtA/EeJaUtD/BP8sXdR8ZfxHXdR8ZQGAkt7CXvxHkt7CXgGAbPgtW/xHbPgtWwGA0hVrXPxH0hVrXAGAAinoYfxHASnoYQGAAikRafxHASkRaQGA0hWNbvxH0hWNbgGAbPjLb/xHbPjLbwGAkt43bPxHkt43bAGAjOZdYAGAxd58ZQGAO/qjXQGAnRCVXgGAOh/CYgGAOh82aAGAnRBjbAGAO/pWbQGAjOacagGAjOZdYCM8xd58ZSM8O/qjXSM8nRCVXiM8Oh/CYiM8Oh82aCM8nRBjbCM8O/pWbSM8jOacaiM86x5uBGQf6x56Mokg7t5uBGQf7t56Mokg6x5uBLYM6x5vMtsN7t5uBLYM7t5vMtsN6x6tDp4f7t6tDp4f7t6tDuMP6x6tDuMP6x6pKFEg7t6pKFEg7t6pKJYQ6x6pKJYQ7t5THvgf7t5THgYT6x5THgYT6x5THvgf7t6AFssf7t6AFpoS6x6AFpoS6x6AFssfU00QdmJEU03Udpi3AADUdpi3AAAQdktEAACWeu9GRGmFcQwpU03vdv+vAADvdv+vrbIQdmJErbLUdpi35T+Wev9GRGmBcRks7Wo9cQwprbLvdv+vBnGecM65U00Rd3+mAAARd3+mvJaFcQwpU00QdoVX5T+WeqxULBOWeh1Kxx2WeiZKG8CWev9GRGmXTRksRGmaTQwpRGl2cZAzBnG8UQwpBnHkagwpBnEucAwprbIRd3+m+o6ecM65BnGxcIqyU01GdziX6gdGdziXAABGdziXE5U9cQwpvJaBcRksAAAQdoVXAACWeqxURGljcadLxx2WeoFRLBOWeoFRLBOIfR1Kxx2IfSZKrbIQdoVXG8CWeqxUOeKWeiZK1OyWeh1KuWsXcRksBnErcBksBnGSaxksBnG5URksRGmRTZAzRGl+cU4uRGlocRU+EGLWSe8SBnEZUpa5FvhGdziXrbJGdziX+o6xcIqy+o4ucAwpBnEsUlKyBnHIcHWpU016dwOI+gd6dwOI6gc6fXSTAAA6fXSTvJaaTQwp+o7kagwp+o68UQwpvJaXTRksvJZ2cZAzRGljcWVGBnEXcLZSxx3/f4FR1OyWeoFRLBP/f4FRvJZjcadLOeKWeoFROeKIfSZK1OyIfR1KTGz7cE4uBnEpcE4uBnEPbE4uBnG3UU4uRGmTTVwxRGl5cVwxRGlvcdM4RGljcSJBEGLWSc7uFvg6fXSTBvh6dwOIrbJ6dwOI+o7IcHWp+o4sUlKy+o4ZUpa5EGKaSl63BnEmWD2pBnHtcNmaU00CdBCDqwMCdBCD+gd2fLCMAAB2fLCM8J3WSe8SvJaRTZAz+o65URks+o6Saxks+o4rcBksR5QXcRksvJZ+cU4uvJZocRU+2k4YZNRgAADNaUReAwDNaUReWBnNaURerBjEZOBgnxh+ZARhRGljcZpIRGljcVdDBnEXcKdLUnKwY8Ja1Oz/f4FRvJZjcWVG+o4XcLZSOeL/f4FRRGmVTU4uRGmPTa01BnGzUZAzGG3VcFwxRGlrceA7RGlycZ42j2oscSJBRGmPTSJBRGmPTRU+ZjuRRe0SZjuRRczuBvh2fLCMVfwCdBCDrbICdBCD+o7tcNma+o4mWD2p8J2aSl63U021SsSvBnFLWKGa+gd9eS+LBnERcU+MAAB6dwOIAAACdBCDU03JU8mHU000WdaCOSj/aPiC8J3WSc7uvJaTTVwx+o63UU4u+o4PbE4u+o4pcE4utJP7cE4uvJZ5cVwxvJZvcdM4vJZjcSJBJrEYZNRgjeh+ZARhgOjEZOBgr+bNaURe2k5wVYhg9xZeXNpglgBeXNpgAABeXNpgRGmPTadLRGmPTZpIBnEXcGVGRGmPTWVGRGmPTVdDBnE9Y6dLBnGfUadL0m3qT6dLvJZjcZpIvJZjcVdD+o4XcKdLro2wY8JaRGmPTZ42EGLWSUtgBnG1UVwxBnE7bZAzBnEkcJAzrG25cJAzBnEmcFwxBnG9bFwxRGmPTeA7RGmPTdM4129QcOA7eG6ScJ42BnEXcCJBBnFEbyJBBnGoUSJBpGvJTiJBAmt2ThU+BnGqURU+BnGSbxU+BnEZcBU+anA0cBU+7jowRgq3ZjuRRaBcAACRRe0SAACRRczuBvh9eS+LNt8WbP+CrbI0WdaCrbLJU8mH+o4RcU+M+o5LWKGarbK1SsSv7jotSAi3U01fU0WmBnFvWBiMAADMeYKLAABIbwaDAADJU8mHAAA0WdaCZxVhbgSDvJaPTa01msSRRczumsSRRe0SvJaVTU4u+o6zUZAz6JLVcFwxvJZycZ42vJZrceA7vJaPTRU+vJaPTSJBcZUscSJBJrFwVYhgNepeXNpgAABwVYhgMG2WT5pIBnGhUZpIBnG7ZppIBnEXcJpIBnFBaWVGBnGjUWVGu2xaT2VGGWwGT1dDBnGmUVdDBnG+bFdDBnEXcFdDBnGSURpb+o4XcGVGvJaPTZpIvJaPTadLvJaPTVdDvJaPTWVGLpLqT6dL+o6fUadL+o49Y6dLBnEhcJ42BnHpbZ42BnGwUZ42dmmpTZ4262nlTdM4BnGuUdM4BnFmbtM4BnEecNM4C292cNM4BnEbcOA7BnEUb+A7BnGsUeA7jWo5TuA7AAAwRgW3AADWSUtgAACRRaBckfiZbweDM9V8ZfGC+o5vWBiMrbJfU0WmEsUtSAi3EsUwRgq37jpISG6v7jryUO+lU02UU/6W7jpbUXOHAABbUXOHZxWYXN2COSj5YemC8J3WSUtgvJaPTZ42msSRRaBcVJK5cJAz+o4kcJAz+o47bZAz+o61UVwx+o69bFwx+o4mcFwxiJGScJ42vJaPTdM4vJaPTeA7KZBQcOA7lo80cBU++o4ZcBU++o6SbxU++o6qURU+/pR2ThU+XJTJTiJB+o6oUSJB+o5EbyJB+o4XcCJBRZNaT2VG+o6jUWVG+o5BaWVG+o4XcJpI+o67ZppI+o6hUZpI0JKWT5pI+o4XcFdD+o6+bFdD+o6mUVdD55MGT1dD+o6SURpbzzd5RcC37jpLRkCvNt/jXuKCEsVbUXOHrbKUU/6WEsXyUO+lEsVISG6v7jonUaeW7jq7TMGl7jolTU+HAAAlTU+HAACwW9uCipapTZ42+o6wUZ42+o7pbZ42+o4hcJ429ZB2cNM4+o4ecNM4+o5mbtM4+o6uUdM4FZblTdM4c5U5TuA7+o6sUeA7+o4Ub+A7+o4bcOA7Mch5RcC3AAB5Rby37jrlQBC3zzeiQMa37joAQceuEsUlTU+HEsUnUaeWkfhgW9uCEsW7TMGlEsVLRkCv7jrwTHqW7jqAQUel7jrqQfCGAADqQfCGEsXlQBC3MciiQMa3+S60PP+24SzNPLa3+S7PPGauEsXqQfCGEsXwTHqWEsWAQUelEsUAQceu7jq2QQCW+S5PPeek+S65PduGAAC5PduGB9G0PP+2H9PNPLa3AACiQLW3+xd0NAW32xdCNbu3B9G5PduGEsW2QQCWB9FPPeekB9HPPGau+S6FPZ+V+xePNC6u+xcPNa+k+xeLNruHAACLNruHBeh0NAW3JuhCNbu3AAB0NAW3AABCNbu3AADNPLa3BeiLNruHB9GFPZ+VBegPNa+kBeiPNC6u+xdENWeVAACPNC6uAAAPNa+kAABENWeVBehENWeVEGKaSl637jotSAi3IjuaShy3AACaSl63AAAtSAi37jowRgq3EsUtSAi3AAAwRgW3EsUwRgq33sSaShy38J2aSl636hneav9glgDeav9glgDUbcto6hnUbctoyxhVZH9oQufeav9gQufUbctolgChbLJs6hmhbLJs6hn9Zy9tYehVZH9oQuehbLJslgD9Zy9tlgBVZH9oQuf9Zy9tGQEaARwBGQEcARsBGwEcAR4BGwEeAR0BHQEeASABHQEgAR8BHwEgASIBHwEiASEBIQEiASQBIQEkASMBIwEkASYBIwEmASUBJQEmASgBJQEoAScBJAEiAS8BJAEvATABKQEqARoBKQEaARkBJwEoASoBJwEqASkBGQEbAR0BGQEdAR8BGQEfASEBGQEhASMBGQEjASUBGQElAScBGQEnASkBMAEvATgBMAE4ATkBIgEgAS4BIgEuAS8BHAEaASwBHAEsASsBIAEeAS0BIAEtAS4BHgEcASsBHgErAS0BGgEqATMBGgEzASwBKgEoATIBKgEyATMBKAEmATEBKAExATIBJgEkATABJgEwATEBNAE1ATwBNAE8ATsBNAE7AToBNAE6ATkBNAE5ATgBNAE4ATcBNAE3ATYBLQErATQBLQE0ATYBLAEzATwBLAE8ATUBMQEwATkBMQE5AToBLgEtATYBLgE2ATcBMgExAToBMgE6ATsBLwEuATcBLwE3ATgBKwEsATUBKwE1ATQBMwEyATsBMwE7ATwBAQAFAAQAAQAEAAAAAgAGAAcAAgAHAAMAAQAJAAsAAQALAAMAAAACAAoAAAAKAAgABAAGAAcABAAHAAUACAAKAA4ACAAOAAwACQANAA8ACQAPAAsAAAAEAAYAAAAGAAIACQAIAAwACQAMAA0ACgALAA8ACgAPAA4AAQAAAAgAAQAIAAkADAAOAA8ADAAPAA0AAgADAAsAAgALAAoABQABAAMABQADAAcAhAAVABIAhAASAIEAGwAaADkAGwA5ADgAfgARABcAfgAXAIgAEAB/AO0AEADtAGoAFACFAH8AFAB/ABAAHgCYAIUAHgCFABQALQAsAEkALQBJAEYAlwAfABUAlwAVAIQAkwAdABoAkwAaAI4AFAAQAC8AFAAvADEAGACJAJ4AGACeACIAIwBsACUAIwAlAD8AIwA/AD4AjgAaABsAjgAbAJAAHQAXADAAHQAwADoAHACUAJAAHACQABsAGQCMAJQAGQCUABwAKQAkADwAKQA8AEMAiAAXAB0AiAAdAJMAgAATAB8AgAAfAJcAHwATAC4AHwAuADIAEQB+AJgAEQCYAB4AIACZAJwAIACcACEAIAAhADYAIAA2ADsAjAAZACEAjAAhAJwAIgCeAJ8AIgCfACMAmQAgACQAmQAkAKEAEgAVACwAEgAsAC0AGQAcADcAGQA3ADUAIwCfAPIAIwDyAGwAJwCnAKUAJwClACYAqwApACYAqwAmAKUAKACsAKcAKACnACcAJQCjAKwAJQCsACgAoQAkACkAoQApAKsAKAAnAEEAKABBAEIAOwA2AFIAOwBSAFYAOwBWAFMAEgAtAEYAEgBGAEUAKwAqAEcAKwBHAEgAMwA0AFAAMwBQAE8AOgA3ADgAOgA4ADkAMAA1ADcAMAA3ADoAMgAuAEoAMgBKAE4ALAAyAE4ALABOAEkAQwBCAEEAQwBBAEAAOwA+AD8AOwA/ADwAPAA/AEIAPABCAEMAFQAfADIAFQAyACwAIQAZADUAIQA1ADYAJAAgADsAJAA7ADwAJQAoAEIAJQBCAD8AGAAiAD0AGAA9ADQAEQAeACoAEQAqACsAGgAdADoAGgA6ADkAHAAbADgAHAA4ADcAJgApAEMAJgBDAEAAFwARACsAFwArADAAJwAmAEAAJwBAAEEAIgAjAD4AIgA+AD0AFgAYADQAFgA0ADMAHgAUADEAHgAxACoALgAzAE8ALgBPAEoANAA9AFQANABUAFAANgA1AFEANgBRAFIAPQA+AFUAPQBVAFQAMAArAEgAMABIAEwANQAwAEwANQBMAFEAPgA7AFMAPgBTAFUALwAQAEQALwBEAEsAMQAvAEsAMQBLAE0AKgAxAE0AKgBNAEcAEAASAEUAEABFAEQA7wDwABAB7wAQARIBgQASAGsAgQBrAPAAEgAQAGoAEgBqAGsAbADyAPYAbAD2AG4AbgD2APoAbgD6AHAAJQBsAG4AJQBuAG0AowAlAG0AowBtAPQA+ABvAHEA+ABxAPwAbQBuAHAAbQBwAG8A9ABtAG8A9ABvAPgA/ABxAHMA/ABzAAABcAD6AP4AcAD+AHIAbwBwAHIAbwByAHEAdAACAQYBdAAGAXYAcgD+AAIBcgACAXQAcQByAHQAcQB0AHMAdQB2AHgAdQB4AHcAcwB0AHYAcwB2AHUAAAFzAHUAAAF1AAQBBAF1AHcABAF3AAgBdgAGAQoBdgAKAXgAeAAKAYkAeACJABgACAF3AHkACAF5AAwBEwCAAAwBEwAMAXkAEwB5ABYAEwAWADMAEwAzAC4AdwB4ABgAdwAYABYAdwAWAHkAhACBAHwAhAB8AIMAjwC7ALwAjwC8AI0AfgCIAIcAfgCHAHsAegDuAO0AegDtAH8AggB6AH8AggB/AIUAlQCCAIUAlQCFAJgAsADJAMwAsADMAK8AlwCEAIMAlwCDAJYAkwCOAI0AkwCNAJIAggC0ALIAggCyAHoAigCdAJ4AigCeAIkAoADBAMIAoADCAKQAoACkAPEAjgCQAI8AjgCPAI0AkgC9ALMAkgCzAIcAkQCPAJAAkQCQAJQAiwCRAJQAiwCUAIwAqgDGAL8AqgC/AKIAiACTAJIAiACSAIcAgACXAJYAgACWAH0AlgC1ALEAlgCxAH0AewCVAJgAewCYAH4AmgCbAJwAmgCcAJkAmgC+ALkAmgC5AJsAjACcAJsAjACbAIsAnQCgAJ8AnQCfAJ4AmQChAKIAmQCiAJoAfACwAK8AfACvAIMAiwC4ALoAiwC6AJEAoADxAPIAoADyAJ8AqACmAKUAqAClAKcAqwClAKYAqwCmAKoAqQCoAKcAqQCnAKwApACpAKwApACsAKMAoQCrAKoAoQCqAKIAqQDFAMQAqQDEAKgAvgDWANkAvgDZANUAvgDVALkAfADIAMkAfADJALAArgDLAMoArgDKAK0AtgDSANMAtgDTALcAvQC8ALsAvQC7ALoAswC9ALoAswC6ALgAtQDRAM0AtQDNALEArwDMANEArwDRALUAxgDDAMQAxgDEAMUAvgC/AMIAvgDCAMEAvwDGAMUAvwDFAMIAgwCvALUAgwC1AJYAmwC5ALgAmwC4AIsAogC/AL4AogC+AJoApADCAMUApADFAKkAigC3AMAAigDAAJ0AewCuAK0AewCtAJUAjQC8AL0AjQC9AJIAkQC6ALsAkQC7AI8ApgDDAMYApgDGAKoAhwCzAK4AhwCuAHsAqADEAMMAqADDAKYAnQDAAMEAnQDBAKAAhgC2ALcAhgC3AIoAlQCtALQAlQC0AIIAsQDNANIAsQDSALYAtwDTANcAtwDXAMAAuQDVANQAuQDUALgAwADXANgAwADYAMEAswDPAMsAswDLAK4AuADUAM8AuADPALMAwQDYANYAwQDWAL4AsgDOAMcAsgDHAHoAtADQAM4AtADOALIArQDKANAArQDQALQAegDHAMgAegDIAHwAagDtAA0BagANAQ4BgQDwAO8AgQDvAHwAfADvAO4AfADuAHoA8QD1APYA8QD2APIA9QD5APoA9QD6APYApADzAPUApAD1APEAowD0APMAowDzAKQA+AD8APsA+AD7APcA8wD3APkA8wD5APUA9AD4APcA9AD3APMA/AAAAf8A/AD/APsA+QD9AP4A+QD+APoA9wD7AP0A9wD9APkAAQEFAQYBAQEGAQIB/QABAQIB/QACAf4A+wD/AAEB+wABAf0AAwEHAQkBAwEJAQUB/wADAQUB/wAFAQEBAAEEAQMBAAEDAf8ABAEIAQcBBAEHAQMBBQEJAQoBBQEKAQYBCQGKAIkACQGJAAoBCAEMAQsBCAELAQcBfQALAQwBfQAMAYAAfQCxALYAfQC2AIYAfQCGAAsBBwELAYYABwGGAIoABwGKAAkBDwEOARQBDwEUARUBEQESARgBEQEYARcB7QDuABEB7QARAQ0BawBqAA4BawAOAQ8B7gDvABIB7gASAREB8ABrAA8B8AAPARABFAETARYBFAEWARUBFwEYARYBFwEWARMBEgEQARYBEgEWARgBDQERARcBDQEXARMBEAEPARUBEAEVARYBDgENARMBDgETARQBRABFAFgARABYAFcAVQBTAGkAVQBpAGgATQBLAF4ATQBeAGAAUQBMAF8AUQBfAGQAUwBWAGYAUwBmAGkAVABVAGgAVABoAGcATABIAFsATABbAF8AVwBYAFkAVwBZAF4AXABgAF4AXABeAFkAYQBaAGAAYQBgAFwAWwBdAGIAWwBiAF8AXwBiAGMAXwBjAGQAXQBbAFoAXQBaAGEAZABjAGcAZABnAGgAZABoAGkAZABpAGYAZABmAGUATwBQAGMATwBjAGIASQBOAGEASQBhAFwASwBEAFcASwBXAF4ARQBGAFkARQBZAFgARwBNAGAARwBgAFoASABHAFoASABaAFsATgBKAF0ATgBdAGEARgBJAFwARgBcAFkASgBPAGIASgBiAF0AVgBSAGUAVgBlAGYAUABUAGcAUABnAGMAUgBRAGQAUgBkAGUAxwDaANsAxwDbAMgA2ADrAOwA2ADsANYA0ADjAOEA0ADhAM4A1ADnAOIA1ADiAM8A1gDsAOkA1gDpANkA1wDqAOsA1wDrANgAzwDiAN4AzwDeAMsA2gDhANwA2gDcANsA3wDcAOEA3wDhAOMA5ADfAOMA5ADjAN0A3gDiAOUA3gDlAOAA4gDnAOYA4gDmAOUA4ADkAN0A4ADdAN4A5wDoAOkA5wDpAOwA5wDsAOsA5wDrAOoA5wDqAOYA0gDlAOYA0gDmANMAzADfAOQAzADkANEAzgDhANoAzgDaAMcAyADbANwAyADcAMkAygDdAOMAygDjANAAywDeAN0AywDdAMoA0QDkAOAA0QDgAM0AyQDcAN8AyQDfAMwAzQDgAOUAzQDlANIA2QDpAOgA2QDoANUA0wDmAOoA0wDqANcA1QDoAOcA1QDnANQARQFGAT8BRQE/AT0BRgFHAUMBRgFDAT8BRwFIAUEBRwFBAUMBSAFFAT0BSAE9AUEBPQE/AUMBPQFDAUEBQgFEAUABQgFAAT4BUwFUAUUBUwFFAUgBUgFTAUgBUgFIAUcBUQFSAUcBUQFHAUYBVAFRAUYBVAFGAUUBPgFAAUoBPgFKAUkBQAFEAUsBQAFLAUoBRAFCAUwBRAFMAUsBQgE+AUkBQgFJAUwBSQFKAU0BSQFNAVABSgFLAU4BSgFOAU0BSwFMAU8BSwFPAU4BTAFJAVABTAFQAU8BUAFNAVEBUAFRAVQBTQFOAVIBTQFSAVEBTgFPAVMBTgFTAVIBTwFQAVQBTwFUAVMBVQFWAVcBVQFXAVgBWAFZAV8BWAFfAVUBVgFVAdgBVgHYAa0BVgGtAYsBVgGLAR0CVgEdAhMCVgETAtYBVgHWAawBVgGsAVsCVgFbAhQCVgEUAtcBVgHXAW4BVgFuAQ4CVgEOAtUBVgHVAasBVgGrAYoBVgGKAaYBVgGmAYUBVgGFAWABVgFgAVoBVgFaAWEBVwFWAVsBVwFbAVwBXQFYAVcBXQFXAV4BWAFdAWsBWAFrAVkBVwFcAWIBVwFiAV4BVgFjAXQBVgF0AVsBXAFbAWQBXAFkAWUBZwFVAV8BZwFfAWgBXwFZAWkBXwFpAWoBWgFgAWwBWgFsAW0BbQFvAXABbQFwAXEBbQFxAWEBbQFhAVoBVgFhAXEBVgFxAWMBXAFlAXIBXAFyAWIBXgFiAZABXgGQAXMBWwF0AZMBWwGTAWQBZQFkAXUBZQF1AXYBZQF2AXcBegFnAWgBegFoAXsBaAFfAWoBaAFqAX0BWQF7AX4BWQF+AWkBagFpAX8BagF/AYABgQGCAWsBgQFrAV0BawGDAYQBawGEAVkBYAGFAYYBYAGGAYcBYAGHAYgBYAGIAWwBbwGNAXABjQFjAXEBjQFxAXABZQF3AY4BZQGOAY8BZQGPAXIBYgFyAbIBYgGyAZABXgFzAZEBXgGRAXgBYwGNAZIBYwGSAXQBZAGTAbcBZAG3AXUBdgF1AZQBdgGUAZUBdwF2AZYBdwGWAZcBmAFmAXgBmAF4AZEBmAGRAZkBmAGZAZoBZgGYAZsBZgGbAXkBegF7AYIBegGCAYEBegHFAcYBegHGAccBegHHAcgBegHIAckBegHJAcQBegHEAWcBewFoAX0BewF9AX4BfQFqAYABfQGAAZ8BWQGEAaABWQGgAXsBaQF+AaEBaQGhAX8BfwGhAZ8BfwGfAYABggGjAYMBggGDAWsBgwGkAaUBgwGlAYQBhQGmAacBhQGnAYYBhgGnAagBhgGoAYcBqQGIAYcBqQGHAagBdwGXAa8BdwGvAY4BjgGwAbEBjgGxAY8BcwGQAbMBcwGzAbQBtAGZAZEBtAGRAXMBdAGSAbYBdAG2AZMBlQGUAbgBlQG4AbkBlwGWAboBlwG6AbsBmgGZAbQBeQGbAb4BeQG+Ab8BeQG/AcABeQHAAcEBewGgAaMBewGjAYIBfgF9AZ8BfgGfAaEBhAGlAc4BhAHOAaAB0AGBAV0B0AFdATsC0AE7AoUC0AGFAo0C0AGNAgYC0AEGAs8B0AHPAUsC0AFLAokC0AGJAgUC0AEFAqIB0AGiAQcCowHRAaQBowGkAYMBpQGkAdEBpQHRAc4B0gGpAagB0gGoAacB0gGnAaYB0gGmAYoBigGrAaoBigGqAdIBiwGtAdkBiwHZAdoBrgGMAdsBrgHbAdwBtQGNAW8BtQFvAW0BtQFtAWwBtQFsAYgBtQGIAakBtQGpAdIBtQHSAaoBtQGqAQsCtQELAtQBtQHUAYkBtQGJAdMBtQHTAYwBtQGMAa4BlwG7Ad0BlwHdAa8BjgGvAd0BjgHdASICjgEiArABsAHeAd8BsAHfAbEBjwGxASYCjwEmAuAB4AGyAXIB4AFyAY8BkAGyAeEBkAHhAbMBtAGzASgCtAEoAuIB4wGSAY0B4wGNAbUBkgHjASoCkgEqArYBkwG2AeQBkwHkAbcBlQHlAboBlQG6AZYBlQGWAXYB5gGUAXUB5gF1AbcB5wGVAbkB5wG5AegBlAHpAeoBlAHqAbgBMAItAugBMALoAbkBMAK5AbgBMAK4AeoBMALqAS8CMAIvAp0CMAKdAm4CMAJuAm8CMAJvAusBugHlASwCugEsArsBMQK9ATUCMQI1AnYCMQJ2Au0BMQLtATQCMQI0Au4BMQLuAb4BMQK+AZsBMQKbAZgBMQKYAZoBMQKaAbQBMQK0AeIBMQLiAewBMQLsAbwB7gHvAb8B7gG/Ab4BwAG/Ae8BwAHvAfABwQHAAfABwQHwAfEB9QH2AfcB9QH3AfgB9QH4AcUB9QHFAXoB9QF6AYEBoAHOAdEBoAHRAaMBxAHJAfoBxAH6AfsBxAH7AfwBxAH8AT4CxAE+AvkBxAHNAZ4BxAGeAWcBygF8Af0BygH9Af4B/wGdAcsB/wHLAUkC/wFJAhUC/wEVAtgB/wHYAVUB/wFVAWcB/wFnAZ4B/wGeAcwB/wHMAXwB/wF8AcoB/wHKAUICywGdAQACywEAAgECzAGeAc0BzAHNAUoCzAFKAgICfAHMAQICfAECAgMCfAEDAgQCfAEEAv0B0AEIAvUB0AH1AYEBbgHXAQkCbgEJAtMBbgHTAYkBiQHUAQwCiQEMAg0CiQENAg4CiQEOAm4BqwHVAQ8CqwEPAhACqwEQAgsCqwELAqoBrAHWARECrAERAhICrQHYARUCrQEVAhYCrQEWAhcCrQEXAhgCrQEYAtkB2gEZAhoC2gEaAhsC2gEbAhwC2gEcAh0C2gEdAosB3AEeArUB3AG1Aa4BjAEKAh8CjAEfAtsB2wEgAiEC2wEhAtwB5wHoAd4B5wHeAbABsQHfASQCsQEkAiUCsgHgAScCsgEnAuEBtwHkASsCtwErAuYB5QGVAecB5QHnASwC6QEuAi8C6QEvAuoB7AEyAjMC7AEzArwBNALCAfEBNALxAfABNALwAe8BNALvAe4BwgE0Au0BwgHtAfIBwwE5AjoCwwE6AvQB/AE9AvYB/AH2AfUB/AH1ATwC/AE8Aj4C/gE/AkAC/gFAAkEC/gFBAkIC/gFCAsoBnQH/AUMCnQFDAkQCnQFEAkUCnQFFAgACAQJGAkcCAQJHAkgCAQJIAkkCAQJJAssBSgIDAgICAwJKAgQCBQJMAk0CBQJNAqIBBgJOAk8CBgJPAs8BogFNAlACogFQAlECogFRAlICogFSAgcC1wEUAlMC1wFTAlQC1wFUAlUC1wFVAlYC1wFWAgkC1AELAhAC1AEQAgwCDwINAgwCDwIMAhAC1QEOAg0C1QENAg8CEgJXAlgCEgJYAlkCEgJZAloCEgJaAlsCEgJbAqwB1gETAlwC1gFcAl0C1gFdAl4C1gFeAl8C1gFfAhECSAIWAhUCSAIVAkkCRwIXAhYCRwIWAkgCFwJHAkYCFwJGAhgCXgIaAhkCXgIZAl8CGgJeAl0CGgJdAhsCXAIcAhsCXAIbAl0CEwIdAhwCEwIcAlwC3AEhAmAC3AFgAh4CCgJhAmICCgJiAh8CHwJiAiACHwIgAtsBMwIyAiECMwIhAiACtQEeAikCLAIiAt0BLALdAbsBIgIsAucBIgLnAbAB3gHoAS0C3gEtAmMC3gFjAiMC3gEjAmQC3gFkApQC3gGUArIC3gGyAp0C3gGdAi8C3gEvAiQC3gEkAt8BsQElAmUCsQFlAiYCJQIkAi8CJQIvAi4C4AEmAmUC4AFlAicC4QEnApYC4QGWAmYCZgIoArMBZgKzAeEB4gEoApgC4gGYAmcC4gFoAjIC4gEyAuwBaQLjAbUBaQK1ASkCKgLjAWkCKgJpAmoCawLkAbYBawK2ASoC5AFrAukB5AHpASsCKwLpAZQBKwKUAeYBLgLpAWwCLgJsAm0CnAG9ATECnAExAnECnAFxAjcCvAEzAnICvAFyAnACvQGcAXMCvQFzAnQCvQF0AnUCvQF1AjUC8gHtAXYC8gF2AncC8gF3AngC8gF4AjYC8wF6AnsC8wF7AjgCfQLDAfQBfQL0ATsCfQI7Al0BfQJdAV4BfQJeAXgBfQJ4AWYBfQJmAXkBfQJ5AcEBfQLBAfEBfQLxAcIBfQLCAfIBfQLyATYCfQI2AnMCfQJzApwBfQKcATcCfQI3AnkCfQJ5AqICfQKiAvMBfQLzATgCfQI4AnwCOQLDAX0COQJ9An4COQJ+An8COQJ/AoACOQKAAoEC9AE6AoIC9AGCAoMC9AGDAoQC9AGEAoUC9AGFAjsC9QEIApEC9QGRAnAC9QFwAjwC+QE+AmEC+QFhAgoCSgLNAcQBSgLEAfkBSgL5AQoCRAJAAj8CRAI/AkUCQAJEAkMCQAJDAkECQQJDAv8BQQL/AUIC2gHZARgC2gEYAkYC2gFGAgEC2gEBAgAC2gEAAkUC2gFFAj8C2gE/Av4B2gH+Af0B2gH9AQQC2gEEAkoC2gFKAgoC2gEKAowB2gGMAdMB2gHTAQkC2gEJAlYC2gFWAlcC2gFXAhIC2gESAhEC2gERAl8C2gFfAhkCzwFPAoYCzwGGAocCzwGHAogCzwGIAksCTAIFAokCTAKJAooCTAKKAosCTAKLAowCTgIGAo0CTgKNAo4CTgKOAo8CTgKPApACggI6AjkCggI5AoECggKBAqcCggKnAnsCggJ7AnoCggJ6AqYCggKmAp4CggKeAnECggJxAjECggIxArwBggK8AXACggJwApECggKRAlACggJQAk0CggJNAkwCggJMAowCggKMAoYCggKGAk8CggJPAk4CggJOApACUQJQApECkQJSAlECkQIIAtABkQLQAQcCkQIHAlICFAJbAloCFAJaAlMCUwJaAlkCUwJZAlQCWAJVAlQCWAJUAlkCVQJYAlcCVQJXAlYCMgJoAmACMgJgAiECHgJgAqwCHgKsApICcAJyAmICcAJiAmECcgIzAiACcgIgAmICaQIpAh4CaQIeApMCLgJtApUCLgKVAiUCJwJlAiUCJwIlApYCZgKXApgCZgKYAigC4gFnAmgCawIqAmoCawJqApkCagJpApMCagKTApoC6QFrApkC6QGZAmwCbQJsApsCbQKbApwCNwJxAp4CNwKeAp8CNwKfAqACNwKgAqECNwKhAnkCNgJ4AnQCNgJ0AnMCeAJ3AnUCeAJ1AnQCNQJ1AncCNQJ3AnYCegLzAaICegKiAqMCegKjAqQCegKkAqUCegKlAqYCOAJ7AqcCOAKnAqgCOAKoAqkCOAKpAqoCOAKqAnwCfAKqAn4CfAJ+An0CqgKpAn8CqgJ/An4CgAJ/AqkCgAKpAqgCqAKnAoECqAKBAoACgwKCApACgwKQAo8CjwKOAoQCjwKEAoMCjgKNAoUCjgKFAoQCPAJwAmECPAJhAj4ChwKGAowChwKMAosCiwKKAogCiwKIAocCigKJAksCigJLAogCaAKrAqwCaAKsAmACrQIeApICrQKSAq4CkwIeAq0CkwKtAq8CbQKcArACbQKwApUCJQKVArECJQKxApYClgKxApcClgKXAmYClwKzArQClwK0ApgCmAK0AmgCmAJoAmcCmQJqApoCmQKaArUCmgKTAq8CmgKvArYCbAKZArUCbAK1ApsCnAKbArcCnAK3ArgCnwKeAqYCnwKmAqUCpQKkAqACpQKgAp8CoQKgAqQCoQKkAqMCeQKhAqMCeQKjAqICuQK6AqsCuQKrAmgCkgKsAsgCkgLIAq4CuwKtAq4CuwKuArwCrwKtArsCrwK7Ar0CnAK4Ar4CnAK+ArAClQKwAr8ClQK/ArECsQK/ArMCsQKzApcCswLAAsECswLBArQCtALBArkCtAK5AmgCtQKaArYCtQK2AsICtgKvAr0CtgK9AsMCmwK1AsICmwLCArcCuAK3AsQCuALEAsUCqwK6AsgCqwLIAqwCxgLHAroCxgK6ArkCyQK7ArwCyQK8AsoCrgLIAtgCrgLYArwCuALFAssCuALLAr4CsAK+AswCsALMAr8CvwLMAsACvwLAArMCwALNAs4CwALOAsECwQLOAsYCwQLGArkCwgK2AsMCwgLDAs8CwwK9AtACwwLQAtECtwLCAs8CtwLPAsQCxQLEAtICxQLSAtMC1ALVAscC1ALHAsYCugLHAtgCugLYAsgC1gLJAsoC1gLKAtcCvQK7AskCvQLJAtACvALYAtcCvALXAsoCxQLTAtkCxQLZAssCvgLLAtoCvgLaAswCzALaAs0CzALNAsACzQLbAtwCzQLcAs4CzwLDAtECzwLRAt0C0ALeAt8C0ALfAtECzwLdAtICzwLSAsQC3QLgAtMC3QLTAtICzgLcAtQCzgLUAsYC1gLXAtUC1gLVAtQCxwLVAtcCxwLXAtgCyQLWAt4CyQLeAtAC4QLZAtMC4QLTAuAC2QLhAtoC2QLaAssC2gLhAtsC2gLbAs0C3ALbAt8C3ALfAt4C0QLfAuAC0QLgAt0C1ALcAt4C1ALeAtYC2wLhAuAC2wLgAt8C7QLuAu8C7QLvAvAC7QLwAvUC7QL1AvYC7QL2AvEC7QLxAvoB7QL6AckB7QLJAcgBxgHuAu0CxgHtAscB8gLzAu8C8gLvAu4C8ALvAvQC8AL0AvUC8gLuAsYB8gLGAcUB8gLFAfgBxwHtAsgBPQL3AvsCPQL7AvgCPQL4AvMCPQLzAvICPQLyAvcBPQL3AfYB8wL4AvQC8wL0Au8C9QL0AvkC9QL5AvYC+gLxAvYC+gL2AvkC+gHxAvoC+gH6AvsB9wHyAvgB+AL7AvkC+AL5AvQC+gL5AvsC+gL7AvcC+wH6AvcC+wH3Aj0C+wE9AvwB4gLjAuQC5ALjAucC5ALnAukC5ALpAuYC5ALmAuUC6gLoAusC6gLrAuUC6gLlAuYC6gLmAukC7ALrAugCBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEB"},"rifle":{"n":439,"t":878,"lo":[-0.032259,-0.126904,-0.220163],"q":[9.84510331e-07,2.74582659e-06,8.45607929e-06],"b":"8NhwxO7z8NhD7u7z8NhwxFnm8NhD7mLhASZwxO7zASZD7u7zASZwxFnmASZD7mLh8Njlzu7z8NjlzqvmASblzqvmASblzu7z8NiU3u7z8Nju4FXlASbu4FXlASaU3u7z8Njq15XmASbq15XmASa91u7z8Ni91u7zWVDLP4J8AADLP4J8AAB2NP9/WVB2NP9//m9yNE58AAC8PxtJzVK8PxtJp6/LP4J8p692NP9/AACr6v1+WVCr6v1+/m+v6k17AABbHfBIM628PxtJApByNE58p6+r6v1+AAC95P1+zzi95P1+dFi55E17+m/tHMpI+G99NOJIApCv6k17Mce95P1+AADhqf9/zzjhqf9//m+v6s0gdFi55EwiAADkGxu+BpDtHMpICJB9NOJIjKe55E17Mcfhqf9/dFjlqU58AACMnoJ8zziMnoJ8AAC55EwiAACv6s0gdFgXuxbjdFgbwvnjdFhrzEbldFhrzHPwdFjz22HvdFi55H7qdFi55BgEdFgk3LkCdFjLyqQDdFituK8LdFi6qxsXdFgKtNgedFg1uh0idFgC2xEkdFjlqY5GdFjbpjA/dFiCjjYmdFhni9gedFiUkK8LdFjAmlEEdFgBtkf2dFgXu+judFgXu1frdFhmpF3kdFhmpJPOdFgXu//KdFgXu97VdFiTs73c/m+L8Vod6W8fHQe+ApCv6s0gjKe55EwijKflqU58MceMnoJ8AACMno5GzziMno5GAACL8VodAAAC2xEkAACTs73cAAAXuxbjAAAbwvnjAABrzEblAABrzHPwAADz22Hv/m+v6gwFAAC55BgEAAAk3LkCAADLyqQDAACtuK8LAAC6qxsXAAAKtNgeAAA1uh0izzgfm1w/zzhxggomzzgCgNsezzgxhasLzzg8jOIEzziyqbX1zzi/r+juzzi/r1frzzh4pBLodFh0ixnmdFirj8zSzziXpn3JdFiXyv/KdFjw1aHDdFjw1Vy/dFjw1f63dFjw1W+xdFi55G+xdFif5O3YdFgi1T7UdFgzxpjTAAAXu97V/m/C7q8LcWz7QUe/AADAQFq//m997egFF5AfHQe+ApCL8VodjKcXuxbjjKeTs73cjKcXu97VjKcXu//KjKdmpJPOjKdmpF3kjKcXu1frjKcXu+jujKcBtkf2jKfAmlEEjKeUkK8LjKdni9gejKeCjjYmjKfbpjA/jKflqY5GjKcC2xEkjKc1uh0ijKcKtNgejKe6qxsXjKetuK8LjKfLyqQDjKck3LkCjKe55BgEjKe55H7qjKfz22HvjKdrzHPwjKdrzEbljKcbwvnjMceMno5GAAAfm1w/AADC7q8LAACY5E3qdFi55KHf6l0b5lEEAAAb5lEEAABxggomAAACgNseAAAxhasLAAA8jOIEAACyqbX1AAC/r+juAAC/r1frzzjNja3OzzgBgJLmzzgXu1DHAAAzxpjTTzgxwPHGUDhEyf/Dzzhwyly/6j4/v/636j4/v2+xZFi+1Qqv/m+v6syxAACf5O3YAAAi1T7Uj5P7QUe/6W8gHSSzcGz8QfOzgWiFQqfkApB97egFApDC7q8LjKczxpjTjKci1T7UjKef5O3YjKe55G+xjKfw1W+xjKfw1f63jKfw1Vy/jKfw1aHDjKeXyv/KMceXpn3JjKerj8zSjKd0ixnmMcd4pBLoMce/r+juMce/r1frMceyqbX1Mcc8jOIEMccxhasLMccCgNseMccfm1w/McdxggomApCv6gwFAAB97egFAAC55KHfAACv6gwFFqIb5lEEAAB4pBLozziiitbpzzgAhIjUAACXpn3JAAAXu1DHAADNja3OCyfAs/63CyfAs2+xZFjG3/mtWVCi6hiuf5eFQqfkkJP8QfOzF5AgHSSzRFgiHZiuy1T+QWivS2ECZV22AAB7QsjkKlv/f+7UApCv6syxnKe+1QqvFsE/v2+xFsE/v/63Mcdwyly/sMdEyf/DsccxwPHGMccXu1DHMcfNja3OMccBgJLmjKe55KHfAACiitbpAAAAhIjUAAABgJLmAADjv/HGAAD1yP/DAAAPyly/Rh8Yv627iyvJvCCtAABGtKWxzzi55MCtFEXB0kir1qT/f+7UtZ4CZV22Nav+QWivvKciHZiuAADJG5WuAAClQGSvwkydZnOyS2G/YVG+ImmjQ5f1AACVQ6D1RF+/bSvDNlx/ecTcp6+i6hiunKfG3/mt9djAs2+x9djAs/63MccAhIjUMceiitbpAAC2vq27AABrvCitAABes/63FEVm32iqAAC55MCtAACi6hiuAACs+0OurgCS+0OuuRWy/kuucR4+Bl6uuRXJDXGurgDqEHmuAADQEHmu3pajQ5f1yqN/ecTcvKC/bSvDtZ6/YVG+PrOdZnOyAAB2ZWSylmBVbLK2DEyRbciy/220QGzkI2rYS2X1OF5nf6DEPV7wa0LjAACBeM3cMce55MCt7LrB0kirddTJvCCtuuAYv627AABj0lCrAABm32iqouvJDXGu6uI+Bl6uouuy/kuu3ZXYS2X1AZK0QGzkw6Hwa0LjyKFnf6DEap9VbLK29LORbciyAACubLmyAACpbCnDlmDUaaa+EnBAQcj1wnqfRiLkAACmS1n1AABTfpXEAAAAf+3UAAD2alTjb2azS1/k7Lpm32iq7o9AQcj1PoWfRiLkkZmzS1/kap/Uaaa+AACpYFa+AAD+aKu+2m2tO2fkIX/fPB7kNH37RZT1AAAaSgDlzIL7RZT1JpKtO2fk34DfPB7k+G+RO8P1en/PO5D1CJCRO8P1hoDPO5D1X27xKVnkfXDVKbT1pn8jKw/k/38TKoH1g4/VKbT1oZHxKVnkWoAjKw/kAYATKoH1nW7vJJTkrXhyJUzky3jUJED1Y5HvJJTkU4dyJUzkNYfUJED102/aJHL1LZDaJHL18G5aHYfkJXBCHWX1B3nLHUDkHHktHTP1249CHWX1EJFaHYfk+YbLHUDk5IYtHTP1rgCS+9etuRWy/tetouuy/tetrgCS+4OruRWy/oOrcR4+Btet6uI+Btetouuy/oOrcR4+BoOrrgD6+Oaq1hrd/OaquRXJDdetouvJDdet6uI+BoOrhebd/OaquRXJDYOrrCU+BuaqrgD6+OWk1hrd/OWkrgDqENetouvJDYOrr9s+Buaqhebd/OWkrgDqEIOr1hqfD+aqrCU+BuWkrgBB99OkPR6k+9OkheafD+aqr9s+BuWkHuOk+9OkrgCBE+aq1hqfD+WkfCo+BtOkrgBB9wGAPR6k+wGAheafD+Wk4NY+BtOkHuOk+wGArgCBE+WkPR7XENOkfCo+BgGArgC0+wGAdhXK/gGAHuPXENOk4NY+BgGA5evK/gGArgA7FdOkPR7XEAGAEh4+BgGArgC0+3KqdhXK/nKqHuPXEAGASeM+BgGA5evK/nKqrgA7FQGAdhWxDQGAEh4+BnKqSeM+BnKq5euxDXKqrgDIEHKqdhWxDXKq5euxDQGArgDIEAGACAAJAAIACAACAAAACQAKAAYACQAGAAIACgALAAQACgAEAAYACwAIAAAACwAAAAQAAAACAAYAAAAGAAQABQAHAAMABQADAAEAEgATAAgAEgAIAAsAEQASAAsAEQALAAoAEAARAAoAEAAKAAkAEwAQAAkAEwAJAAgAAQADAA0AAQANAAwAAwAHAA4AAwAOAA0ABwAFAA8ABwAPAA4ABQABAAwABQAMAA8ADAANABAADAAQABMADQAOABEADQARABAADgAPABIADgASABEADwAMABMADwATABIAFAAVABYAFAAWABcAGAAUABcAGQAVABQAGQAUABoAGwAcABYAGwAWABUAFwAWAB0AFwAdAB4AFwAeAB8AFwAfABgAFAAYACgAFAAoABoAGQAaACgAGQAoACcAGQAnACAAGQAhABsAGQAbABUAIgAcABsAHAAjAB0AHAAdABYAJAAlAB4AJAAeAB0AHwAeACUAHwAlACYAGAAfAC0AGAAtAFUAGABVAIMAGACDAIYAGACGAGUAGABlAL0AGAC9AMEAGADBAFYAGABWACcAGAAnACgAGQAgADAAGQAwADEAGQAxACEAGwAhADEAGwAxACIAHAAiACkAHAApACMAJAAdACMAJAAjACoAJQAkACsAJQArACwALQAfACYALQAmAC4AKQAyACoAKQAqACMAKgAzACsAKgArACQAJQAsADQAJQA0ACYANQA2ACwANQAsACsALQAuADcALQA3ADgAOQA6ADsAOQA7ADwAOQA8AD0AOQA9AD4AOQA+AD8AOQA/AEAAOQBAAEEAOQBBAEIAOQBCAEMAOQBDAEQAOQBEAEUAOQBFAEYAOQBGAC4AOQAuACYAOQAmADQAOQA0AEcAOQBHAEgAOQBIAEkAOQBJAEoAOQBKAEsAOQBLAEwAOQBMAE0AOQBNAE4AOQBOAE8AOQBPAFAAOQBQAFEAOQBRAFIAOQBSAFMAOQBTAFQAVgAvACAAVgAgACcAIAAvAIcAIACHADAAMQAwAIcAMQCHAOwAMQDsAPIAMQDyANsAMQDbAMQAMQDEAMUAMQDFAIgAMQCIAFcAMQBXACkAMQApACIAVwBYADIAVwAyACkAKgAyAFkAKgBZADMANQArADMANQAzAFoALAA2ADQANQBbAFwANQBcADYAVQAtADgAVQA4AF0ALgBGAF4ALgBeADcAVwA4ADcAVwA3AFgAOQBUAF8AOQBfAGAAOgA5AGAAOgBgAGEAOwA6AGEAOwBhAGIAOwBiAGMAOwBjADwAPQA8AGMAPQBjAGQAPQBkAKgAPQCoAD4AQAA/AGYAQABmAGcAQQBAAGcAQQBnAGgAQgBBAGgAQgBoAGkAQwBCAGkAQwBpAGoARABDAGoARABqAGsARQBEAGsARQBrAGwARgBFAGwARgBsAF4ANgBcAEcANgBHADQARwBcAG0ARwBtAEgAbQBuAEkAbQBJAEgASgBJAG4ASgBuAG8AbwBwAEsAbwBLAEoASwBwAHEASwBxAEwAcQByAE0AcQBNAEwATQByAHMATQBzAE4AcwB0AE8AcwBPAE4AUABPAHQAUAB0AHUAUQBQAHYAUQB2AHcAUQB4ALUAUQC1AFIAUwBSAHkAUwB5AHoAUwB6AHsAUwB7AHwAUwB8AH0AUwB9AH4AUwB+AH8AUwB/AIAAUwCAAIEAVABTAIIAVACCAF8ALwBWAIQALwCEAIUAiQCKAIsAiQCLAIwAiQCMAI0AiQCNAI4AiQCOAI8AiQCPAJAAiQCQAJEAiQCRAJIAiQCSAJMAiQCTAJQAiQCUAJUAiQCVAJYAiQCWAJcAiQCXAFkAiQBZADIAiQAyAFgAiQBYAJgAiQCYAJkAiQCZAJoAiQCaAJsAiQCbAJwAiQCcAJ0AiQCdAJ4AiQCeAJ8AiQCfAKAAiQCgAKEAiQChAKIAiQCiAKMAiQCjAKQAMwBZAFoANQBaAKUANQClAFsAXABbAKYAXACmAG0AgwBVAF0AgwBdAKcAiABdADgAiAA4AFcAWAA3AF4AWABeAJgAiQBgAF8AiQBfAIoApABhAGAApABgAIkAowBiAGEAowBhAKQAowCiAGMAowBjAGIAoQBkAGMAoQBjAKIAPwCqAKsAPwCrAGYAngBnAGYAngBmAJ8AnQBoAGcAnQBnAJ4AnABpAGgAnABoAJ0AmwBqAGkAmwBpAJwAmgBrAGoAmgBqAJsAmQBsAGsAmQBrAJoAmABeAGwAmABsAJkAbQCmAKwAbQCsAG4AbwCtAK4AbwCuAHAAcQCvALAAcQCwAHIAcwCxALIAcwCyAHQAdwCzAHgAdwB4AFEAUwCBALYAUwC2AIIAfQB8ALoAfQC6ALsAgAB/AL4AgAC+AL8AgQCAAL8AgQC/ALYAigBfAIIAigCCAIsALwCFAMAALwDAAIcAVgDBAMIAVgDCAIQAiwDGAMcAiwDHAMgAiwDIAMkAiwDJAMoAiwDKAMsAiwDLAMwAiwDMAM0AiwDNAM4AiwDOAIwAjQDQANEAjQDRAI4A0wCQAI8A0wCPANQA1gCSAJEA1gCRANUA2ACUAJMA2ACTANcA2QCWAJUA2QCVANoAWgBZAJcAWgCXAKUAoQCgAKgAoQCoAGQApQDZAKYApQCmAFsAhgCDAKcAhgCnANwAxQCnAF0AxQBdAIgAqADdAKkAqACpAD4AqgBlAN4AqgDeAKsAnwBmAKsAnwCrAN8A2QDaAKwA2QCsAKYAbgCsAK0AbgCtAG8A2ADXAK4A2ACuAK0AcACuAK8AcACvAHEA1gDVALAA1gCwAK8AcgCwALEAcgCxAHMA0wDUALIA0wCyALEAdACyAOAAdADgAHUA4QB2AFAA4QBQAHUAswB3AOIA4gB3AHYA4gB2ALQA4QC0AHYAeADjAOQAeADkALUA4wB4ALMA4wCzAOUAiwCCALYAiwC2AMYAtwB5AFIAtwBSALUAuAB6AHkAuAB5ALcAuQB7AHoAuQB6ALgAugB8AHsAugB7ALkAugC5AAMBfQC7ALwAuwC6AOYAuwDmAOcA6AB+AH0A6AB9ALwAvQBlAKoAvQCqAD8AvQA/AD4AvQA+AKkAvQCpAH8AvQB/AH4AvQB+AAYBvQAGAekAfwCpAN0AfwDdAL4AxwC/AL4AxwC+AMgAxgC2AL8AxgC/AMcAwACFAPAAwADwAOoAhwDAAOsAhwDrAOwAwQDtAO4AwQDuAMIAwgDvAA8BwgAPAYQA8ACFAIQA8ACEAMMAwwCEAA8BwwAPARIBwwASATEBwwAxAfEAwwDxABMBwwATATIBwwAyAUwBZQCGANwAZQDcAN4AygDJABUBygAVAfMAygD0APUAygD1AMsAzADLAPUAzAD1ADcBzAA3AfYAzQDMAPYAzQD2APcAzgDNAPcAzgD3APgAjADOAPgAjAD4APkA+QDPAI0A+QCNAIwAzwD6ANAAzwDQAI0A0QDQABgB0QAYAfsAjgDRABkBjgAZAdIA1ACPAI4A1ACOANIA0wDVAJEA0wCRAJAA1gDXAJMA1gCTAJIA2gCVAJQA2gCUANgA2QClAJcA2QCXAJYA3wDbAPIA3wDyAMkA3wDJAMgA3wDIAPwA3wD8AKAA3wCgAJ8AxADcAKcAxACnAMUAqACgAPwAqAD8AN0A3wCrAN4A3wDeANsA2gDYAK0A2gCtAKwA1wDWAK8A1wCvAK4A1QDTALEA1QCxALAA1ADSAOAA1ADgALIAdQDgAP0AdQD9AOEA4gD+AOUA4gDlALMA/wD+AOIA/wDiALQA4QD9AP8A4QD/ALQAzwD5AOQAzwDkAOMA5AAAAbcA5AC3ALUA4wDlAPoA4wD6AM8AtwAAAQEBtwABAbgAuQC4AAEBuQABAQIBuwAEAQcBuwAHAbwABAG7AOcAAwHmALoA5wDmABwB5wAcAQUBfgDoAB0BfgAdAQYBvAAHAR0BvAAdAegA6QDtAMEA6QDBAL0AyAC+AN0AyADdAPwAKAEIAUABKAFAASkBKAEpASoBKAEqAcAAKAHAAOoAKAHqAFABKAFQAT8B6wDAACoB6wAqAQkB7ADrAAoB7AAKAQsB7QAMAQ0B7QANAe4A7gAOAe8A7gDvAMIA8ADDABAB8AAQAREB2wDeANwA2wDcAMQA8gAUATQB8gA0AckAygDzAPQA9AAWARcB9AAXAfUA+gAYAdAAGQHRAPsA0gAZAf0A0gD9AOAAGAH6AOUAGAHlAP4A/wD7ABgB/wAYAf4AGQH7AP8AGQH/AP0A5AD5APgA5AD4AAAB+AD3AAEB+AABAQABAgEaAQMBAgEDAbkABAHnAAUBBAEFARsB5gADARoB5gAaARwBBgEeAR8BBgEfAekAHwEgASEBHwEhASIBHwEiASMBHwEjASQBHwEkASUBHwElASYBHwEmAQwBHwEMAe0AHwHtAOkA8AARAScB8AAnAeoA7AALARQB7AAUAfIACQErAQoBCQEKAesACwEKAQ0BCwENAQwBDgHuAA0BDgENASwB7wAtAUUB7wBFAQ8BDgEuAS0BDgEtAe8AwwAvAUYBwwBGARABEAEwAUgBEAFIAREBEwHxAEoBEwFKATMByQA0AU0ByQBNARUB8wAVAU0B8wBNATUB9ADzADUB9AA1ATYBNgEWAfQAFgEFARwBFgEcARcBNwH1ABcB9gACAQEB9gABAfcAAgH2ADcBAgE3ARoBBAEbATgBBAE4AQcBBQEWATYBBQE2ARsBHgEGAR0BHgEdATkBHQEHATgBHQE4ATkBNAEUAR8BNAEfAR4BHwEUAQsBHwELAQwBHwEMASYBHwEmAToBHwE6ATsBHwE7ATwBHwE8ASABJwERAUgBJwFIAT0B6gAnAU4B6gBOAT4BKAEzAUoBKAFKAQgBCQEqAVEBCQFRAUEBKwEJAUEBKwFBAUIBKwEsAQ0BKwENAQoBLAFDAS4BLAEuAQ4BEgEPAVIBEgFSAUQBLwHDAEwBLwFMAUcBEAFGAVYBEAFWATABMQESAUQBMQFEAUkB8QAxAUkB8QBJAUoBMgETATMBMgEzAUsBFwEcARoBFwEaATcBNgE1ATgBNgE4ARsBHgE5AU0BHgFNATQBJwE9AVgBJwFYAU4BPgFPAVABPgFQAeoAMwEoAT8BMwE/AUsBKQFEAVIBKQFSASoBCAFKAUkBCAFJAUABQAFJAUQBQAFEASkBQgFDASwBQgEsASsBDwFFAVMBDwFTAVIBRQEtAS4BRQEuAUMBRQFDAVMBLwFUAVsBLwFbAUYBRwFVAVQBRwFUAS8BMAFMAVcBMAFXAUgBSwFXAUwBSwFMATIBTQE5ATgBTQE4ATUBPQFIAVcBPQFXAVABPgFOAV0BPgFdAVkBTwE+AVkBTwFZAVoBUAFXAUsBUAFLAT8BKgFSAVMBKgFTAVEBUQFTAUMBUQFDAUIBUQFCAUEBRwFMATABRwEwAVYBVQFHAVYBVQFWAVwBRgFbAVwBRgFcAVYBPQFQAU8BPQFPAVgBTgFYAV4BTgFeAV0BWgFeAVgBWgFYAU8BWwFUAV8BWwFfAWABVAFVAWEBVAFhAV8BVQFcAWIBVQFiAWEBXQFjAWQBXQFkAVkBWQFkAWUBWQFlAVoBWgFlAWYBWgFmAV4BXAFbAWABXAFgAWIBXwFnAW0BXwFtAWABYQFoAWcBYQFnAV8BYgFpAWgBYgFoAWEBXgFmAWMBXgFjAV0BZAFjAW4BZAFuAWoBZQFkAWoBZQFqAWsBZgFlAWsBZgFrAWwBYAFtAWkBYAFpAWIBYwFmAWwBYwFsAW4BbQFnAW8BbQFvAXABaAFxAW8BaAFvAWcBaQFyAXEBaQFxAWgBbQFwAXIBbQFyAWkBbgFzAXQBbgF0AWoBawFqAXQBawF0AXUBbAFrAXUBbAF1AXYBbgFsAXYBbgF2AXMBcAFvAXEBcAFxAXIBcwF2AXUBcwF1AXQBIQF3AXgBIQF4ASIBPAF5AXcBPAF3ASEBPAEhASABeAF3AXoBeAF6AXsBIgF4AXwBIgF8ASMBOwF9AXkBOwF5ATwBdwF5AX4BdwF+AXoBfAF4AXsBfAF7AX8BewF6AYABewGAAYEBIwF8AYIBIwGCASQBOgGDAX0BOgF9ATsBeQF9AYQBeQGEAX4BegF+AYUBegGFAYABggF8AX8BggF/AYYBfwF7AYEBfwGBAYcBgQGAAYgBgQGIAYkBJAGCAYoBJAGKASUBJQGKAYMBJQGDAToBJQE6ASYBfQGDAYsBfQGLAYQBfgGEAYwBfgGMAYUBgAGFAY0BgAGNAYgBigGCAYYBigGGAY4BhgF/AYcBhgGHAY8BhwGBAYkBhwGJAZABiQGIAZEBiQGRAZIBgwGKAY4BgwGOAYsBhAGLAZMBhAGTAYwBhQGMAZQBhQGUAY0BiAGNAZUBiAGVAZEBjgGGAY8BjgGPAZYBjwGHAZABjwGQAZcBkAGJAZIBkAGSAZgBkgGRAZkBkgGZAZoBiwGOAZYBiwGWAZMBjAGTAZsBjAGbAZQBjQGUAZwBjQGcAZUBkQGVAZ0BkQGdAZkBlgGPAZcBlgGXAZ4BlwGQAZgBlwGYAZ8BmAGSAZoBmAGaAaABmgGZAaEBmgGhAaIBkwGWAZ4BkwGeAZsBlAGbAaMBlAGjAZwBlQGcAaQBlQGkAZ0BmQGdAaUBmQGlAaEBngGXAZ8BngGfAaYBnwGYAaABnwGgAacBoAGaAaIBoAGiAagBogGhAakBogGpAaoBmwGeAaYBmwGmAaMBnAGjAasBnAGrAaQBnQGkAawBnQGsAaUBoQGlAa0BoQGtAakBpgGfAacBpgGnAa4BpwGgAagBpwGoAa8BqAGiAaoBqAGqAbABqgGpAa0BqgGtAbEBqgGxAbIBqgGyAbMBqgGzAbQBqgG0AbABowGmAa4BowGuAasBpAGrAbUBpAG1AawBpQGsAbEBpQGxAa0BrgGnAa8BrgGvAbYBrwGoAbABrwGwAbQBrAG1AbIBrAGyAbEBtQG2AbMBtQGzAbIBtgGvAbQBtgG0AbMBqwGuAbYBqwG2AbUBBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFAQEBAQEBAQEBAQEBAQEBAQEBAQEBAAAAAAEBAQEBAQEBAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAQEBAQEBAQEBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAAEBAQABAQEBAQEBAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQAAAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAAAAAAAAAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAAABAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQAAAAAAAAAAAQEAAAAAAQAAAQEBAQEAAAABAQABAAABAQEBAQEBAQAAAAEBAQEAAQAAAQEBAQEAAAABAQEBAAAAAAEBAQEBAAAAAQEBAQAAAAABAQEBAAAAAAEBAQEAAQAAAQEBAQAAAAABAQEBAAEAAAEBAQEBAQEBAQABAQEBAQEBAQEBAQE="},"sniper":{"n":863,"t":1710,"lo":[-0.018447,-0.105152,-0.680444],"q":[7.50201422e-07,2.63716239e-06,1.49346522e-05],"b":"QvBUSARGQvBUSII32x6jTARG2x6jTII3pzvpVwRGpzvpV4I3pzvZZQRGpzvZZYI32x4gcQRG2x4gcYI3QvBvdQRGQvBvdYI3qcEgcQRGqcEgcYI33KTZZQRG3KTZZYI33KTpVwRG3KTpV4I3qcGjTARGqcGjTII3pRAzUscxQvA1T8cxqiQJWscxqiS5Y8cxpRCQa8cxQvCObscx3s+Qa8cx2ru5Y8cx2rsJWscx3s8zUscxpRAzUpwXQvA1T5wXqiQJWpwXqiS5Y5wXpRCQa5wXQvCObpwX3s+Qa5wX2ru5Y5wX2rsJWpwX3s8zUpwXrjQXREYLQvDEPUYL+F6mVEYL+F4daUYLrjSseUYLQvD/f0YL1auseUYLi4EdaUYLi4GmVEYL1asXREYLrjQXROQDQvDEPeQD+F6mVOQD+F4daeQDrjSseeQDQvD/f+QD1auseeQDi4EdaeQDi4GmVOQD1asXROQDQvA1T7MppRAzUrMp2ru5Y7Mp2rsJWrMppRCQa7MpQvCObrMpqiQJWrMp3s8zUrMp3s+Qa7MpqiS5Y7MpQvA1T64h2ru5Y64hpRCQa64hpRAzUq4h2rsJWq4hQvCObq4hqiQJWq4h3s8zUq4h3s+Qa64hqiS5Y64hxBx0TcAhxBx0TaIpPag5WMAhPag5WKIpQvBsdMAhQvBsdKIpRzg5WMAhRzg5WKIpv8N0TcAhv8N0TaIpv8NPcMAhv8NPcKIpRziKZcAhRziKZaIpxBxPcKIpPaiKZaIpQvBXSaIpQvBXScAhPaiKZcAhxBxPcMAhpRAzUhMw2rsJWhMwQvCObhMwqiQJWhMw3s8zUhMw3s+QaxMwqiS5YxMwQvA1TxMw2ru5YxMwpRCQaxMwQvA1T4ks2ru5Y4kspRCQa4kspRAzUoks2rsJWoksQvCOboksqiQJWoks3s8zUoks3s+Qa4ksqiS5Y4ksQvA1TwYf2ru5YwYfpRCQawYfpRAzUgYf2rsJWgYfQvCObgYfqiQJWgYf3s8zUgYf3s+QawYfqiS5YwYfQvA1T1Eb2ru5Y1EbpRCQa1EbpRAzUlEb2rsJWlEbQvCOblEbqiQJWlEb3s8zUlEb3s+Qa1EbqiS5Y1EbphgRT0QbphgRTxMf6K7XWEQb6K7XWBMfQvBuckQbQvBuchMfnDHXWEQbnDHXWBMf3scRT0Qb3scRTxMf3seybkQb3seybhMfnDHsZEQbnDHsZBMfphiybhMf6K7sZBMfQvBVSxMfQvBVS0Qb6K7sZEQbphiybkQbphiHM0QbphiHMxMf3seHM0Qb3seHMxMfQvDLLxMfQvDLL0QbJBhET4ksJBhETxQwua/qWIksua/qWBQwQvAvcoksQvAvchQwyzDqWIksyzDqWBQwX8hET4ksX8hETxQwX8h/boksX8h/bhQwyzDYZIksyzDYZBQwQvCUSxQwua/YZBQwJBh/bhQwQvCUS4ksua/YZIksJBh/boksJBi8MYksJBi8MRQwX8i8MYksX8i8MRQwQvAMLhQwQvAMLoksJij/SOQDQvDUQ+QDsUqFVuQDsUo9Z+QDJijEdOQDQvDueeQDXbjEdOQD0pU9Z+QD0pWFVuQDXbj/SOQDJij/SOEEQvDUQ+EEsUqFVuEEsUo9Z+EEJijEdOEEQvDueeEEXbjEdOEE0pU9Z+EE0pWFVuEEXbj/SOEEQvBhTQRGbBS4UARGxip5WQRGxipKZARGbBQLbQRGQvBicARGF8wLbQRGvbVKZARGvbV5WQRGF8y4UARGQvBhTRhFbBS4UBhFxip5WRhFxipKZBhFbBQLbRhFQvBicBhFF8wLbRhFvbVKZBhFvbV5WRhFF8y4UBhFQvBUSIJB2x6jTIJBpzvpV4JBpzvZZYJB2x4gcYJBQvBvdYJBqcEgcYJB3KTZZYJB3KTpV4JBqcGjTIJBA12REH5jA12o6H5jA13159teA12REN5eri0IHt9eri0IHn5jA11vEEBoA12T6EBoA123zX5jA10FzeBeA13f5RlaA12JDB1ari3mHUBori2XGjJa9/EIHn5j9/EIHt9eA125Dw51A1005g51A12izUBoA121yiBaA11bvn5jA11bvudeA11A4nNVA139Bb1V9/HmHUBori0wHQ519/GXGjJaQLYIHt9eQLYIHn5j7WOWEix17WPf5ix1A11Oy9J0A13YvUBoA109x6xVA12ftipari3ksH5jri3ksO5eri3sE75VA10P4a5QA10UA/VQQLbmHUBo9/EwHQ51zC3EICx1QLaXGjJa9/HsE75V64aREH5j64aREN5e7WOLyu107WMgEn597WNV5X59A10ju4x0A10RnUBoA12QxYJRA12L1xRRA13Yo6pW9/HksH5j9/HksO5eri2KEBFRA12z4uVOQLYwHQ5164ZvEEBo9/HEICx1QLbsE75V9/GKEBFR64b159te64ao6H5j7WOFuaR07WMIyRh9zC1OIH59zC39Ef9/zC3c5P9/A10amPBzA11MlUJSFk07x2JQri2hp9Nari2+kcBWri0Knt9l9/EKnt9lQLbksH5jQLbksO5e9/Ghp9Nari3GEORHA11QA8dHA10J63pK64a5Dw51IrbEICx164aT6EBo9/FOIH59QLaKEBFR64aJDB1a64b9Bb1V9/HGEORH64bf5Rla64YFzeBe64a3zX5j7WOhlAB07WPDt6F8zC2qyJ5/9/H9Ef9/9/Hc5P9/ri2xirhzri2Rjz5oA12KuKpQFk3t1QZQFk2WvK1P9/G+kcBWQLYKnt9l9/GRjz5o64Zbvn5j64ZbvudeQLahp9NaA12+BQlDFk0L3zJO64Y05g51IrZOIH5964aizUBoQLbGEORH64ZA4nNVri1KEy1D9/FKEy1D64a1yiBa7WNnkZh7zC0ftyV/Irb9Ef9/Irbc5P9/9/GqyJ5/9/Gxirhzri3ph6ZSA10erQRO9/E7x2JQ9/Ht1QZQ9/GWvK1PQLa+kcBW9/Hph6ZSQLaRjz5o64YRnUBo64aftipaA10m6HRHA10H5rVFA13G6cpCFk3c5YBK64ZOy9J0AYDf5ix1AYCWEix1AYAgEn5964bYvUBoQLZKEy1D64ZQA8dH64YUA/VQ64YP4a5Q64Y9x6xVri1RF1c/9/FRF1c/zC2ChsRzzC1MkBl+zC1Xgzl79/EftyV/AYBV5X59IraqyJ5/9/GChsRzQLaxirhzA11lk0pKri0KhsxKFk1As3ZN9/EL3zJO15bt1QZQ15Y7x2JQ9/FAs3ZN15aWvK1P64bYo6pWQLbph6ZS9/EKhsxKA13ZCSA/Fk1/4/hHA13D3IFEA12o8LQ+9/Hc5YBK64Yju4x0AYCLyu10QLZRF1c/64a+BQlD64YJ63pK64az4uVO64aL1xRR64aQxYJRhylUGgA99/FUGgA99/FMkBl+9/FXgzl7IrYftyV/IraChsRz64YamPBzri1/gxJGA10CrhdJFk37s1dJ15YL3zJO9/H7s1dJ15ZAs3ZN64ZMlUJSQLYKhsxK9/F/gxJGCVn5GqA6Fk3D4YJGA11OzQRDA1280zI/A1109P45A10HDWc69/F/4/hH15bc5YBKAYCFuaR0AYAIyRh9ZrpUGgA964bZCSA/64bG6cpC64YH5rVF64Ym6HRHVi4jHKA6IrZMkBl+IrZXgzl7AYDDt6F8AYChlAB0A12lkIVFFk17vnVG9/F7vnVG15b7s1dJ64aKuKpQ64Zlk0pKQLZ/gxJG9/EBgOpBri0BgOpB9/HD4YJGA10HzFNEFk0x2oFFA11BjXxBA12n9L00A12bDtY015Z/4/hHmLUjHKA65Ir5GqA664ao8LQ+64bD3IFE9/FvG6s6AYBnkZh7A13buqVFFk2EzFpF9/GEzFpF15Z7vnVG64YerQROQLYBgOpB9/FFiyI/ri1FiyI/CVmZHOQ09/Ex2oFF15bD4YJGri3/5sc5ri1KwTY9ri0x57A0A13l9PwvA11lDxUw64YHDWc664Z09P4564a80zI/64ZOzQRDVi7DHeQ0YyV7NqA615aEzFpF64YCrhdJ64alkIVF64ZBjXxBQLZFiyI/9/FKwTY9C1leHSMw15Yx2oFFri2q2ZY8ri1b2qUx9/H/5sc59/Ex57A0A10E2iYvA11SEP0TA11i9mETi757NqA6mLXDHeQ05IqZHOQ064abDtY064an9L0064YHzFNE9/F7NqA664bbuqVFQLZKwTY99/E4t2g7ri04t2g7C1lKHrEU9/Gq2ZY8ri0jyGs89/Fb2qUxQLb/5sc5QLYx57A0A11m260TA11y9jALA11MEAgO44peHSMw64ZlDxUw64bl9PwvVS6RHiMwYyXRObEU9/HRObEUQLY4t2g79/ETtoM3ri0TtoM3ri1GvB07VS59H7EU9/EjyGs8QLaq2ZY8A105zdMuQLZb2qUx9/GRzEQxri2RzEQxA128ziMVA13U9VzoA10REE7oi77RObEUmbWRHiMw44pKHrEU64ZSEP0T64Zi9mET64YE2iYv2hlsKLEU9hgJKbEUQhgeKbEUQLYTtoM3QLYjyGs8QLZGvB079/EGtnczri0Gtnczri1ju4s39/FGvB07hylXHlESQLaRzEQx9/E/wScxri0/wScxri326CIKri1gyXASri1Dxjkuri2IHUfori3FHfAPri1d6GLo9/Ha9Zzm8MyrKbEUjscJKbEUuMBXJLEUmbV9H7EU64ZMEAgO64Zy9jAL64Zm260T9/GgLawU3CZ8H7AUQLYGtnczQLZju4s39/F0vlowri10vlowri0Mu8Yz9/Fju4s3myZmHnAS64Y5zdMuQLY/wScx9/EMu8Yzri3s4GoOri2tx7cW9/FTEJLmXgCCE/zmsg0UFUrnpxAcF3PneyXFHfAPyBmIHUfocRnEHe0ObCXFHd0P9/H26CIK9/Fd6GLoQvDTLa0UqLl9H7AU57lXHlcS5bl2HpESsLkmHkES64YREE7o64bU9Vzo64a8ziMVQLZ0vlowQLYMu8Yz9/FDxjkulyZXHlESQLZDxjku9/Hs4GoO9/Gtx7cW9/FgyXAS5Bl0HUXo9/HQEcPmQLb26CIKQLZd6GLoBrpKHhkSQLbFHfAPQLaIHUfoQLZgyXASQLbs4GoOQLatx7cWdeemEt/mQvCcEb3mPc46GJjn0dIUFVjnCLvFHfAPu8aIHUfoF7vFHd0PE8fEHe0On8Z0HUXoRRCIHUfo9/GIHUfo9/GuHfIAeQ6uHfIADhCuHfIAYRB0HUXo+Qb+Fm/n9/GFFB3nP9CIHUfod9CuHfIAjNmuHfIAQvBRFBbnjNn+Fm/nI9B0HUXoQvCcEdiQsg0UFdiQ0dIUFdiQQvCXCdiQoiFpD9iQ5Bl0HdiQn8Z0HdiQ4b5pD9iQFjZ0HdiQQvCXCWmJoiFpD2mJsg3UJdiQsg3UJe0O0dLUJe0O0dLUJdiQbqp0HdiQ4b5pD2mJoiGAK9iQFjZ0HWmJQvCHEWmJ5g0GFWmJQvBNKdiQQvBNKe0OLRY+KN0PV8o+KN0P4b6AK9iQbqp0HWmJndIGFWmJQvBSMdiQoiGAK2mJLhp0HWmJQvCHEQGA5g0GFQGAQvC2LN0P4b6AK2mJVsZ0HWmJndIGFQGAQvBSMWmJ5g3jJWmJLhp0HQGAQvBRFAGA+Qb+FgGAndLjJWmJVsZ0HQGAi9n+FgGAQvBhKWmJ5g3jJQGAYRB0HQGAndLjJQGAI9B0HQGAQvBhKQGA+QbrIwGAi9nrIwGAQvCYJgGA+QbrI/IAjNnrI/IAQvCYJvIAKtU820I5KtUp7kg5KtV43dw3KtUp7tY3Svs820I5Svsp7kg5Svt43dw3Svsp7tY3wNmk0aU3wNlAzXQ4tPak0aU3tPZAzXQ46uGfxrU16uEPxCw2EPifxrU1EPgPxCw2A869tforar7UtjQqA87ErAgqA86G37AsA86s6hYrar6c4OoqA84yv5McA84MtC4ear4cvlkeA8708TwfA8776Eodar7k5xAfzg69tforzg7ErAgqZx7UtjQqzg6s6hYrzg6G37AsZx6c4OoqZx4cvlkezg4MtC4ezg4yv5Mczg708TwfZx7k5xAfzg776EodxAN5JT44xAN5Jdc2qQpWLD44qQpWLNc2MF5cHxk3WV5gH/c3KGIpIxc3UGItI/U3LGXIG9s2cmXVGzM4Bm8FJdk2S28SJTE4cHMZHNo2r3MgHDE4MHqJItg2cHqQIi84ZHwEHRg3nXwFHfI3xn9oIBY3/39pIPA3NwfoKNc2NwfoKD44LGBDIfA2VGBHIR44GWpnIJs2XmpzIHc40HZRH5k2D3dYH3U4FX62HvY2Tn63HhI4AymCIjo4ly/2KDk4fS/zKNg26Sh/Itk2Myy5Jb82TSy8JVM4ciyIIfUxKymxLPUxKyllLWgmcSy2IWgmexYuLPUxexbiLGcmwRkzIWcmwhkFIfQxiw/ZKmsxiw9oK/AmJxLAIfAmJxKcIWsxZvLwK3or/fBALOAxkuVtKnorzuOyKuAxQuDHJnorWN7xJuAxkuUgI3orzuMxI+AxZvKdIXor/fCjIeAxOv8gI3orLf4xI+AxigTHJnorowPxJuAxOv9tKnorLf6yKuAxZvKrKu0quuiIKe0quOTHJu0quugGJO0qZvLiIu0qEvwGJO0qFADHJu0qEvyIKe0qZvKrKjgpuuiIKTgpuOTHJjgpuugGJDgpZvLiIjgpEvwGJDgpFADHJjgpEvyIKTgpZvLTKTgp0urvKDgpr+fHJjgp0uqfJDgpZvK6Izgp+vmfJDgpHf3HJjgp+vnvKDgpZvIjKdYniexyKNYnG+rHJtYniewcJdYnZvJrJNYnQ/gcJdYnsfrHJtYnQ/hyKNYnZvLHJosmHwMCAwMDHwMDAxwDEwMSA/8CEwP/Av4CBAMFAwkDBAMJAwgDHQMFAwQDHQMEAx4DIQMVAwUDIQMFAx0DIAMUAwIDIAMCAx8DFwMHAwsDFwMLAxkDAwMCAwYDAwMGAwcDFQMDAwcDFQMHAxcDFAMEAwgDFAMIAxYDDAMNAxEDDAMRAxADFgMIAwwDFgMMAxgDCAMJAw0DCAMNAwwDBwMGAwoDBwMKAwsDGwMaAxADGwMQAxEDCwMKAw4DCwMOAw8DGQMLAw8DGQMPAxsDGAMMAxADGAMQAxoDCgMYAxoDCgMaAw4DDQMZAxsDDQMbAxEDDwMOAxoDDwMaAxsDBgMWAxgDBgMYAwoDAgMUAxYDAgMWAwYDBQMVAxcDBQMXAwkDCQMXAxkDCQMZAw0DHgMEAxQDHgMUAyADHAMDAxUDHAMVAyEDAAMBAxIDAAMSAxMD/gIcAyED/gIhAxMDAQMeAyADAQMgAxIDEgMgAx8DEgMfA/8CEwMhAx0DEwMdAwADAAMdAx4DAAMeAwED/wIfAxwD/wIcA/4CLgMwAzEDLgMxAy8DMAMyAzMDMAMzAzEDMgM0AzUDMgM1AzMDNAM2AzcDNAM3AzUDNgM4AzkDNgM5AzcDOAM6AzsDOAM7AzkDMQMzAzUDMQM1AzcDMQM3AzkDMQM5AzsDMQM7Az0DMQM9Ay8DPAMuAy8DPAMvAz0DOgM8Az0DOgM9AzsDMgNAA0EDMgNBAzQDQwNLA0wDQwNMA0QDOANDA0QDOANEAzoDNANBA0IDNANCAzYDOgNEA0UDOgNFAzwDMAM/A0ADMANAAzIDNgNCA0MDNgNDAzgDPANFAz4DPAM+Ay4DLgM+Az8DLgM/AzADRgNOA08DRgNPA0cDQQNJA0oDQQNKA0IDPwNHA0gDPwNIA0ADRANMA00DRANNA0UDQgNKA0sDQgNLA0MDQANIA0kDQANJA0EDPgNGA0cDPgNHAz8DRQNNA0YDRQNGAz4DTQNVA04DTQNOA0YDSwNTA1QDSwNUA0wDSQNRA1IDSQNSA0oDRwNPA1ADRwNQA0gDTANUA1UDTANVA00DSgNSA1MDSgNTA0sDSANQA1EDSANRA0kDVANcA10DVANdA1UDUgNaA1sDUgNbA1MDUANYA1kDUANZA1EDTgNWA1cDTgNXA08DVQNdA1YDVQNWA04DUwNbA1wDUwNcA1QDUQNZA1oDUQNaA1IDTwNXA1gDTwNYA1ADVwNeA1gDXANeA10DWgNeA1sDWANeA1kDVgNeA1cDXQNeA1YDWwNeA1wDWQNeA1oD1wLZAtgC1wLYAtYC2QLdAtwC2QLcAtgC3QLbAtoC3QLaAtwC2wLXAtYC2wLWAtoC2ALcAuAC2ALgAt4C2wLdAtkC2wLZAtcC4QLfAuMC4QLjAuUC2gLWAt8C2gLfAuEC3ALaAuEC3ALhAuAC1gLYAt4C1gLeAt8C4wLiAuQC4wLkAuUC3gLgAuQC3gLkAuIC4ALhAuUC4ALlAuQC3wLeAuIC3wLiAuMChwKdAp4ChwKeAmQChwJkAmMChwJjAn0CiQKfAp0CiQKdAocCiQKHAoYCngKdAqACngKgAqECZAKeAqICZAKiAnwCZAJ8AmUCjgKjAp8CjgKfAokCjgKJAogCnQKfAqQCnQKkAqACogKeAqECogKhAqUCoQKgAqYCoQKmAqcCfAKiAqgCfAKoAqkCfAKpAmgCfAJoAmcCqgKrAqMCqgKjAo4CqgKOAosCqgKLAo0CnwKjAqwCnwKsAqQCoAKkAq0CoAKtAqYCqAKiAqUCqAKlAq4CpQKhAqcCpQKnAq8CpwKmArACpwKwArECqQKoArICqQKyArMCaAKpArQCaAK0AmkCjAK1AqoCjAKqAo0CswKyAqsCswKrAqoCowKrArYCowK2AqwCpAKsArcCpAK3Aq0CpgKtArgCpgK4ArACsgKoAq4CsgKuArkCrgKlAq8CrgKvAroCrwKnArECrwKxArsCsQKwArwCsQK8Ar0CtAKpArMCtAKzAr4CaQK0AjkCaQI5AjgCaQI4AlUCaQJVAlwCaQJcAncCaQJ3AmYCTgK1AowCTgKMAooCTgKKAoACTgKAAnACTgJwAm4CTgJuAm8CTgJvAm0CTgJtAk8CvgKzAqoCvgKqArUCqwKyArkCqwK5ArYCrAK2Ar8CrAK/ArcCrQK3AsACrQLAArgCsAK4AsECsALBArwCuQKuAroCuQK6AsICugKvArsCugK7AsMCuwKxAr0CuwK9AsQCvQK8AsUCvQLFAsYCOQK0Ar4COQK+AmwCOQJsAlQCOQJUAjoCbAK+ArUCbAK1Ak4CbAJOAk0CtgK5AsICtgLCAr8CtwK/AscCtwLHAsACuALAAsgCuALIAsECvALBAskCvALJAsUCwgK6AsMCwgLDAsoCwwK7AsQCwwLEAssCxAK9AsYCxALGAswCxgLFApoCxgKaApYCxgKWApUCvwLCAsoCvwLKAscCwALHAs0CwALNAsgCwQLIAs4CwQLOAskCmgLFAskCmgLJApsCygLDAssCygLLAs8CywLEAswCywLMAtAClALMAsYClALGApUCxwLKAs8CxwLPAs0CyALNAtECyALRAs4CmwLJAs4CmwLOApwCzwLLAtACzwLQAtIC0ALMApQC0AKUAo8C0AKPApMC0AKTAtMCzQLPAtICzQLSAtECzgLRAtQCzgLUApgCzgKYApcCzgKXApwC0gLQAtMC0gLTAtUCkgLUAtUCkgLVAtMCkgLTApMC0QLSAtUC0QLVAtQCmALUApkCmQLUApICmQKSApEC6AABAAMA6AADAOkA6QADAAUA6QAFAOoA6gAFAAcA6gAHAOsA6wAHAAkA6wAJAOwA7AAJAAsA7AALAO0A7QALAA0A7QANAO4A7gANAA8A7gAPAO8A7wAPABEA7wARAPAAEQAPABsAEQAbABwA8QATAAEA8QABAOgA8AARABMA8AATAPEAhQCCAB8AhQAfAB4ADwANABoADwAaABsADQALABkADQAZABoACwAJABgACwAYABkACQAHABcACQAXABgAAwABABUAAwAVABQABwAFABYABwAWABcABQADABQABQAUABYAAQATAB0AAQAdABUAEwARABwAEwAcAB0AJgAlAC8AJgAvADAAhgCDACUAhgAlACYAhwCEACIAhwAiACMAiACFAB4AiAAeACAAiQCGACYAiQAmACcAigCHACMAigAjACQAiwCIACAAiwAgACEAggCJACcAggAnAB8AgwCKACQAgwAkACUAhACLACEAhAAhACIAIwAiACwAIwAsAC0AIAAeACgAIAAoACoAJwAmADAAJwAwADEAJAAjAC0AJAAtAC4AIQAgACoAIQAqACsAHwAnADEAHwAxACkAJQAkAC4AJQAuAC8AIgAhACsAIgArACwAHgAfACkAHgApACgAcAB3AEUAcABFAEAAbwB2AEQAbwBEAD4AbgB1AEMAbgBDADwAdwB0AEIAdwBCAEUAdgBzAEEAdgBBAEQAdQByAD8AdQA/AEMAdABxAD0AdAA9AEIAcwBwAEAAcwBAAEEAcgBvAD4AcgA+AD8AcQBuADwAcQA8AD0AFAAVAGsAFABrAGQAHAAbAGwAHABsAGUAGQAYAG0AGQBtAGYAFgAUAGQAFgBkAGcAHQAcAGUAHQBlAGgAGgAZAGYAGgBmAGkAFwAWAGcAFwBnAGoAFQAdAGgAFQBoAGsAGwAaAGkAGwBpAGwAGAAXAGoAGABqAG0ASABPAIEASACBAHoARwBOAIAARwCAAHkARgBNAH8ARgB/AHgATwBMAH4ATwB+AIEATgBLAH0ATgB9AIAATQBKAHwATQB8AH8ATABJAHsATAB7AH4ASwBIAHoASwB6AH0ASgBHAHkASgB5AHwASQBGAHgASQB4AHsA8gDzAPQA8gD0APUA8gD1APYA8gD2APcA+AD5APMA+ADzAPIA9ADzAPoA9AD6APsA9QD0APwA9QD8AP0A9wD+APgA9wD4APIAAAH3APYAAAH2AAEB+AACAQMB+AADAfkA8wD5AAQB8wAEAfoA/AD0APsA/AD7AAUB+gAGAQcB+gAHAfsA/QD/APYA/QD2APUA/QD8AAgB/QAIAQkBCgH+APcACgH3AAAB/gALAQIB/gACAfgAAQH2AP8AAQH/AAwBAAEBAQ0BAAENAQ4BEQEEAfkAEQH5AAMBBAESAQYBBAEGAfoACAH8AAUBCAEFARMB+wAHARQB+wAUAQUBFQEWAQcBFQEHAQYB/QAJARcB/QAXAf8ACQEIARgBCQEYARkBCgEAAQ4BCgEOARoBCwH+AAoBCwEKARsBAQEMAR0BAQEdAQ0BDAH/ABcBDAEXAR4BHwEOAQ0BHwENASABBAERASQBBAEkARIBEgElAQYBCAETASYBCAEmAScBCAEnARgBBQEUASgBBQEoARMBBwEWATwBBwE8ARQBBgElAT4BBgE+ARUBFQEpASoBFQEqARYBFwEJARkBFwEZASsBGAEsAUUBGAFFAXsBGAF7AUQBGAFEARkBLQEbAQoBLQEKARoBDgEfAS4BDgEuARoBDAEeATABDAEwAR0BDQEdAUsBDQFLASABHgEXASsBHgErATEBHwEgATIBHwEyATMBJAE5ASUBJAElARIBEwEoAToBEwE6ASYBJgE7AVkBJgFZAScBJwEsARgBKAEUATwBKAE8AT0BKQEVAT4BKQE+AT8BQAFBASoBQAEqASkBFgEqAUIBFgFCATwBQwErARkBQwEZAUQBGgEuAUYBGgFGAS0BLgEfATMBLgEzAUgBHgExAUoBHgFKATABSwEdATABSwEwAUwBMQErAUMBMQFDAU0BIAFLAU4BIAFOATIBMgFPAVABMgFQATMBVgFXASUBVgElATkBKAE9AXEBKAFxAToBJgE6AZMBJgGTAbMBJgGzAXIBJgFyAVgBOwEmAVgBOwFYAVoBJwFZAWIBJwFiASwBPAFCAVsBPAFbAT0BPgElAVcBKQE/AVwBKQFcAUABVwFdAT8BVwE/AT4BQAFeAV8BQAFfAUEBQQFgAUIBQQFCASoBRAFhAWgBRAFoAUMBLAFiAX4BLAF+AUUBLgFIAWMBLgFjAUYBMwFQAWUBMwFlAUgBMQFNAWYBMQFmAUoBMAFKAYYBMAGGAUwBSwFMAWcBSwFnAU4BTQFDAWgBTQFoAWkBTgFqAU8BTgFPATIBUAFPAV8BUAFfAV4BcAFdAVcBcAFXAVYBWQE7AXMBWQFzAXQBOwFaAXUBOwF1AXMBYAF2AVsBYAFbAUIBPQFbAXcBPQF3AXEBeAFcAT8BeAE/AV0BXAF5AV4BXAFeAUABXwF6AWABXwFgAUEBRAF7AXwBRAF8AX0BRAF9AWEBfwFjAUgBfwFIAWUBZQFQAV4BZQFeAYMBTQFpAYQBTQGEAWYBZgGFAYYBZgGGAUoBTAGGAYcBTAGHAWcBZwGIAWoBZwFqAU4BaQFoAYkBaQGJAYoBTwFqAXoBTwF6AV8BcAGSAXgBcAF4AV0BkwE6AXEBkwFxAZQBcgGVAVoBcgFaAVgBYgFZAXQBYgF0AZYBlwF0AXMBlwFzAZgBWgGVAZkBWgGZAXUBmAFzAXUBmAF1AZoBmwF2AWABmwFgAXoBdgGcAXcBdgF3AVsBcQF3AZ0BcQGdAZQBXAF4AXkBgwFeAXkBiQFoAWEBiQFhAZ4BewGfAbwBewG8AXwBfAGgAdkBfAHZAb0BfAG9AX0BYQF9AaEBYQGhAZ4BRQF+AZ8BRQGfAXsBfgFiAZYBfgGWAaIBZQGDAaMBZQGjAX8BaQGKAaUBaQGlAYQBhQFmAYQBhQGEAaYBhgGFAckBhgHJAacBhgGnAagBhgGoAYcBZwGHAakBZwGpAaoBZwGqAYgBagGIAZsBagGbAXoBigGJAasBigGrAawBkgGxAXkBkgF5AXgBlAGyAc8BlAHPAZMBlQFyAbMBlQGzAbQBtQGWAXQBtQF0AZcBlwGYAaoBlwGqAakBlQG0AbYBlQG2AZkBmgF1AZkBmgGZAbcBmAGaAdMBmAHTAaoBmwG4AZwBmwGcAXYBnAG5AZ0BnAGdAXcBlAGdAboBlAG6AbIBowGDAXkBowF5AbEBngG7AasBngGrAYkBfAG8AdoBfAHaAaABoQF9Ab0BoQG9Ab4BngGhAb8BngG/AcABnwF+AaIBnwGiAcEBwgGiAZYBwgGWAbUBigGsAcUBigHFAaUBpQHGAaYBpQGmAYQBhQGmAccBhQHHAcgBhQHIAckBqQGHAagBiAGqAbgBiAG4AZsBqwHKAeMBqwHjAawBkwHPAb0BkwG9AdkBkwHZAeUBkwHlAbMBtQGXAakBtQGpAagBtAHQAdEBtAHRAbYBtwGZAbYBtwG2AdIBmgG3AekBmgHpAdMB1AG5AZwB1AGcAbgBuQHVAboBuQG6AZ0BsgG6AdYBsgHWAdcBngHAAbsBvAGfAcEBvAHBAdgBvwGhAb4BvQHPAdsBvQHbAb4BwAG/AdwBwAHcAd0B3gHBAaIB3gGiAcIBwgG1AagBwgGoAacBxQHgAcYBxQHGAaUBpgHGAeEBpgHhAccBygGrAbsBsgHXAdsBsgHbAc8B0AHmAecB0AHnAdEB0gG2AdEB0gHRAegB1QHqAdYB1QHWAboB1wHWAesB1wHrAewB7QG7AcAB7QHAAd0B2gG8AdgB2gHYAe4B7wHYAcEB7wHBAd4B3AG/AfAB3AHwAfIB3QHcAfMB3QHzAfQB3gHCAacB3gGnAckB4wHfAcUB4wHFAawB3wHgAcUBxgHgAfUBxgH1AfYBxgH2AeEB4QH3AfgB4QH4AccBDwLiAcgBDwLIAccBDwLHAfgByAHiAQICyAECAu8B7wHeAckB7wHJAcgBuwHtAfkBuwH5AcoB1wHsAdsB5QHQAbQB5QG0AbMB0AHlAdkB0AHZAeYB5gHaAe4B5gHuAecB6AHRAecB6AHnAfsB0gHoAREC0gERAvwB/AHpAbcB/AG3AdIB1AG4AaoB1AGqAdMB1AHTAekB1AHpAfwB/QHVAbkB/QG5AdQB1QH9Af4B1QH+AeoB6gH/AesB6gHrAdYBAALxAewBAALsAesB9AEBAu0B9AHtAd0BAgLuAdgBAgLYAe8B5gHZAaAB5gGgAdoBAwLwAb8BAwK/Ab4BAwK+AdsBAwLbAewBAwLsAfEB8gEEAgcC8gEHAtwB8AEFAgYC8AEGAvIB8wHcAQcCCAL0AfMBCALzAQkC4AHfAQsC4AELAgwCDAINAvUBDAL1AeAB9QENAg4C9QEOAvYB9gH3AeEB+AH3Af4B+AH+Af0B7QEBAiEC7QEhAvkB+wHnAe4B+wHuAQIC6AH7AQ8C6AEPAhEC1AH8AREC1AERAg8C1AEPAvgB1AH4Af0B6gH+Af8BAALrAf8BAAL/ARICEwIUAvEBEwLxAQACFQIBAvQBFQL0AQgCAwIWAgUCAwIFAvAB8QEXAgMC8gEGAhgC8gEYAgQCGQIaAgYCGQIGAgUCCQLzAQcCCQIHAhsCCAIJAhwCCAIcAh0CDAILAjMCDAIzAh4CHwINAgwCHwIMAh4CDQIfAiACDQIgAg4CDgIaAhkCDgIZAvYB9gEZAioC9gEqAvcBKgISAv8BKgL/Af4BKgL+AfcB4gEPAvsB4gH7AQICEwIAAhICEwISAiQCJQImAhQCJQIUAhMCFAInAhcCFAIXAvEBFQIIAh0CKAIhAgECKAIBAhUCFwIpAhYCFwIWAgMCKgIZAgUCKgIFAhYCBwIEAi4CBwIuAisCGgIsAhgCGgIYAgYCBAIYAi0CBAItAi4CHAIJAhsCGwIHAisCGwIrAi8CHQIcAjACHQIwAjECNAI1Ah8CNAIfAh4CNQI2AiACNQIgAh8CIAI3Ag4CGgIOAjcCGgI3AiwCJQITAiQCJQIkAjsCJAISAjwCJAI8Aj0CPgI/AiYCPgImAiUCJgJAAicCJgInAhQCJwJBAikCJwIpAhcCFQIdAkoCFQJKAkICKAIVAkICPAIqAhYCPAIWAikCLAJDAi0CLAItAhgCLgItAkQCLgJEAkUCHQIxAkkCHQJJAkoCMAIcAkYCMAJGAksCUAI0Ah4CUAIeAjMCNAJRAjUCNQJRAlICNQJSAjYCNgJTAjcCNgI3AiACEgIqAjwCPgIlAjsCPgI7AlYCOwIkAj0COwI9AlcCPQI8AikCPQIpAkECWAJZAj8CWAI/Aj4CPwJaAkACPwJAAiYCQAJbAkECQAJBAicCVQIoAkICVQJCAlwCLgJIAisCQwJeAkQCQwJEAi0CSAIuAkUCSAJFAlkCRQJEAl8CRQJfAloCYAJGAhwCYAIcAhsCYQJHAi8CYAIbAi8CYAIvAkcCYQIvAisCYQIrAkgCSQIxAmICSQJiAmMCSQJjAmQCSQJkAmUCZgJKAkkCZgJJAmcCZgJnAmgCZgJoAmkCMAJLAkwCRgJqAmsCRgJrAksCYgIxAjACYgIwAkwCbgI0AlACbgJQAm8CcAJRAjQCcAI0Am4CUQJxAnICUQJyAlICUgJTAjYCUwJzAl0CUwJdAjcCNwJdAkMCNwJDAiwCWAI+AlYCWAJWAnQCVgI7AlcCVgJXAnUCVwI9AkECVwJBAlsCdgJIAlkCdgJZAlgCWQJFAloCWQJaAj8CWgJfAlsCWgJbAkACdwJCAkoCdwJKAmYCXAJCAncCQwJdAngCeAJ0Al4CeAJeAkMCXgJ1Al8CXgJfAkQCYAJ5AmoCYAJqAkYCYQJ6AnsCYQJ7AkcCeQJgAkcCeQJHAnsCYQJIAnYCYQJ2AnoCZwJJAmUCZwJlAnwCYwJiAn0CSwJrAkwCfgJ/AmsCfgJrAmoCYgJMAnICYgJyAnECbwJQAm0CgAKBAlECgAJRAnACUQKBAoICUQKCAnECcgJ/An4CcgJ+AlICUgJ+AoQCUgKEAlMCcwJTAoQCcwKEAoMCXQJzAoUCXQKFAngCdgJYAnQCdgJ0AngCdAJWAnUCdAJ1Al4CdQJXAlsCdQJbAl8ChAJ+AmoChAJqAnkChQKDAnsChQJ7AnoCeQJ7AoMCeQKDAoQChQJ6AnYChQJ2AngCfQJiAoYCfQKGAocCfwJMAmsCggKIAokCggKJAoYCggKGAmICggJiAnECigKBAoACiwKCAoECiwKBAooCiwKKAowCiwKMAo0CcgJMAn8ChQJzAoMCiAKCAosCiAKLAo4CjwKQApECjwKRApICjwKSApMCkAKPApQCkAKUApUCkAKVApYCkQKQApcCkQKXApgCkQKYApkCkAKWApoCkAKaApsCkAKbApwCkAKcApcCygH6ARACygEQAuMB3wHjARAC3wEQAgoCKAIiAiQDKAIkAyUD3wEKAjIC3wEyAlAC3wFQAjMC3wEzAgsC+gEiAiMC+gEjAhACCgIQAiMCCgIjAjICIwIiAigCIwIoAjgCIwI4AjkCIwI5AjoCIwJNAk4CIwJOAk8CIwJPAlACIwJQAjICIwI6AlQCOAIoAlUCIwJUAmwCIwJsAk0CbQJQAk8CIgL6ASMDIgIjAyQDygH5ASECygEhAigCygEoAiUDygElAyIDygEiAyMDygEjA/oBDgAQANwADgDcANsALQAsADYALQA2ADcANAAyAMAANADAAMIAKgAoADIAKgAyADQAMQAwADoAMQA6ADsALgAtADcALgA3ADgAKwAqADQAKwA0ADUAKQAxADsAKQA7ADMALwAuADgALwA4ADkALAArADUALAA1ADYAKAApADMAKAAzADIAMAAvADkAMAA5ADoAQABFAF0AQABdAF4ATQBGAGEATQBhAFgAQQBAAF4AQQBeAFUARgBJAFAARgBQAGEATgBHAGIATgBiAFoAQgA9AFEAQgBRAFcARwBKAFIARwBSAGIATwBIAGMATwBjAFwAQwA/AFMAQwBTAFkASABLAFQASABUAGMAXgBdAFwAXgBcAGMAXwBbAFoAXwBaAGIAYABZAFgAYABYAGEAXQBXAFYAXQBWAFwAWwBVAFQAWwBUAFoAWQBTAFIAWQBSAFgAVwBRAFAAVwBQAFYAVQBeAGMAVQBjAFQAUwBfAGIAUwBiAFIAUQBgAGEAUQBhAFAAPwA+AF8APwBfAFMATABPAFwATABcAFYAPgBEAFsAPgBbAF8APQA8AGAAPQBgAFEASwBOAFoASwBaAFQAPABDAFkAPABZAGAASgBNAFgASgBYAFIARQBCAFcARQBXAF0ASQBMAFYASQBWAFAARABBAFUARABVAFsAZgBtALYAZgC2AKsAcgB1AK4AcgCuAKgAbQBqALMAbQCzALYAZQBsALUAZQC1AKkAcQB0AKwAcQCsAKYAbABpALEAbACxALUAZABrALQAZAC0AKcAcABzAKoAcACqALkAawBoAK8AawCvALQAdwBwALkAdwC5ALIAfgB7AI0AfgCNAJMAgwCGAI4AgwCOAJ4AiwCEAJ8AiwCfAJgAfwB8AI8AfwCPAJUAhACHAJAAhACQAJ8AgAB9AJEAgACRAJcAhQCIAJIAhQCSAIwAgQB+AJMAgQCTAJkAhgCJAJQAhgCUAI4AeAB/AJUAeACVAJwAmgCZAJgAmgCYAJ8AmwCXAJYAmwCWAJ4AjACNAKEAjAChAKAAmQCTAJIAmQCSAJgAlwCRAJAAlwCQAJYAlQCPAI4AlQCOAJQAkwCNAIwAkwCMAJIAkQCaAJ8AkQCfAJAAjwCbAJ4AjwCeAI4AlACdAKUAlAClAKIAigCDAJ4AigCeAJYAggCFAIwAggCMAJ0AfQB6AJoAfQCaAJEAiQCCAJ0AiQCdAJQAegCBAJkAegCZAJoAfAB5AJsAfACbAI8AiACLAJgAiACYAJIAeQCAAJcAeQCXAJsAewB4AJwAewCcAI0AhwCKAJYAhwCWAJAApACjAKIApACiAKUAoQCkAKUAoQClAKAAnACVAKMAnACjAKQAnQCMAKAAnQCgAKUAjQCcAKQAjQCkAKEAlQCUAKIAlQCiAKMApgCnALsApgC7ALoAqQC1ALgAqQC4AKgAqwC2ALkAqwC5AKoArQCnAKYArQCmAKwArwCpAKgArwCoAK4AsQCrAKoAsQCqALAAswCtAKwAswCsALIArwCuALwArwC8AL0AtQCxALAAtQCwALgAtgCzALIAtgCyALkAcwB2ALAAcwCwAKoAZwBkAKcAZwCnAK0AdAB3ALIAdACyAKwAaABlAKkAaACpAK8AdQBuALcAdQC3AK4AaQBmAKsAaQCrALEAbgBxAKYAbgCmALcAdgBvALgAdgC4ALAAagBnAK0AagCtALMAbwByAKgAbwCoALgAuwC+AL8AuwC/ALoAvgC9ALwAvgC8AL8AtwCmALoAtwC6AL8ApwC0AL4ApwC+ALsArgC3AL8ArgC/ALwAtACvAL0AtAC9AL4AyADHANEAyADRANIAOwA6AMgAOwDIAMkAOAA3AMUAOADFAMYANQA0AMIANQDCAMMAMwA7AMkAMwDJAMEAOQA4AMYAOQDGAMcANgA1AMMANgDDAMQAMgAzAMEAMgDBAMAAOgA5AMcAOgDHAMgANwA2AMQANwDEAMUAygDLANMAygDTANIAygDSANEAygDRANAAygDQAM8AygDPAM4AygDOAM0AygDNAMwAxQDEAM4AxQDOAM8AwgDAAMoAwgDKAMwAyQDIANIAyQDSANMAxgDFAM8AxgDPANAAwwDCAMwAwwDMAM0AwQDJANMAwQDTAMsAxwDGANAAxwDQANEAxADDAM0AxADNAM4AwADBAMsAwADLAMoA3QDUAN4A3QDeAOcADAAOANsADADbANoACgAMANoACgDaANkACAAKANkACADZANgABgAIANgABgDYANcAAAACANUAAADVANQABAAGANcABADXANYAAgAEANYAAgDWANUAEgAAANQAEgDUAN0AEAASAN0AEADdANwA3gDfAOAA3gDgAOEA3gDhAOIA3gDiAOMA3gDjAOQA3gDkAOUA3gDlAOYA3gDmAOcA2gDbAOUA2gDlAOQA1wDYAOIA1wDiAOEA1ADVAN8A1ADfAN4A2wDcAOYA2wDmAOUA2ADZAOMA2ADjAOIA1QDWAOAA1QDgAN8A3ADdAOcA3ADnAOYA2QDaAOQA2QDkAOMA1gDXAOEA1gDhAOAAEADwAPEAEADxABIAEgDxAOgAEgDoAAAADgDvAPAADgDwABAADADuAO8ADADvAA4ACgDtAO4ACgDuAAwACADsAO0ACADtAAoABgDrAOwABgDsAAgABADqAOsABADrAAYAAgDpAOoAAgDqAAQAAADoAOkAAADpAAIAAwECAQ8BAwEPARABCwEcAQ8BCwEPAQIBEQEDARABEQEQASEBDwEiASMBDwEjARABCwEbAS8BCwEvARwBJAERASEBJAEhATQBNQEhARABNQEQASMBHAE2ASIBHAEiAQ8BNwE4ASMBNwEjASIBLQFHAS8BLQEvARsBNgEcAS8BNgEvAUkBOQEkATQBOQE0AVEBIQE1AVIBIQFSATQBNQEjATgBNQE4AVMBIgE2ATcBNwFUAVUBNwFVATgBLQFGAYEBLQGBAUcBZAFJAS8BZAEvAUcBNgFJAVQBNgFUATcBOQFRAYsBOQGLAVYBNAFSAWsBNAFrAVEBUwFsAVIBUwFSATUBbQFuAVUBbQFVAVQBbwFTATgBbwE4AVUBYwGAAYEBYwGBAUYBRwGBAYIBRwGCAWQBZAFtAVQBZAFUAUkBbAGMAWsBbAFrAVIBjQGLAVEBjQFRAWsBUwFvAY4BUwGOAWwBbQGCAY8BbQGPAW4BbwFVAW4BbwFuAZABcAFWAYsBcAGLAZEBfwGkAYABfwGAAWMBgQGAAY8BgQGPAYIBggFtAWQBjgGtAYwBjgGMAWwBjAGNAWsBrgGRAYsBrgGLAY0BkAGvAY4BkAGOAW8BbgGPAcQBbgHEAZABcAGRAbABcAGwAZIBowHDAaQBowGkAX8BxAGPAYABxAGAAaQBjgGvAcsBjgHLAa0BrgGNAYwBrgGMAa0BrgHMAbABrgGwAZEBkAHEAc0BkAHNAa8BsAHOAbEBsAGxAZIBsQHOAcMBsQHDAaMBpAHDAc0BpAHNAcQBrwHNAeQBrwHkAcsBrgGtAcsBrgHLAcwBzAHkAc4BzAHOAbABwwHOAeQBwwHkAc0BywHkAcwBIwMiAykDIwMpAyYDKQMoAywDKQMsAy0DJAMjAyYDJAMmAycDIgMlAygDIgMoAykDJQMkAycDJQMnAygDLQMsAysDLQMrAyoDKAMnAysDKAMrAywDJgMpAy0DJgMtAyoDJwMmAyoDJwMqAysD6ALtAvkC6AL5AvMC/AL3AvQC/AL0AvgC9QL7Au8C9QLvAuoC9gLpAuYC9gLmAvIC8AL9AvoC8AL6AuwC5gLnAugC6QLqAusC7ALtAu4C7wLwAvEC8gLzAvQC9QL2AvcC+AL5AvoC+wL8Av0C5gLpAusC5gLrAucC6gLvAvEC6gLxAusC8ALsAu4C8ALuAvEC7QLoAucC7QLnAu4C7wL7Av0C7wL9AvAC/AL4AvoC/AL6Av0C+QLtAuwC+QLsAvoC+wL1AvcC+wL3AvwC9gLyAvQC9gL0AvcC8wL5AvgC8wL4AvQC9QLqAukC9QLpAvYC6ALzAvIC6ALyAuYC6wLxAu4C6wLuAucCAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMD"}};
// ===== Rodada 9 — armas de paintball remodeladas =====
// Base: pistola, P90 e sniper do pacote "Animated FPS Guns" (Quaternius, CC0), convertidas por game/tools/bake_guns.py
// e transformadas em marcadores de paintball: loader (hopper) com bolinhas, pescoço de alimentação, cilindro de ar (HPA),
// cano com portas de alívio, ponteira laranja, trilho, base de CO2 e faixas de cor. Faca refeita com lâmina chanfrada.
// Classes do three.js deste módulo: Fa=BufferGeometry, J=Float32BufferAttribute, Y=Mesh, co=Group, lc=MeshStandardMaterial,
// qa=Box, Ns=Cylinder, sc=Sphere, cc=Torus, ec=Shape, rc=Extrude. Geometrias e materiais ficam em cache (bots reutilizam).
var PBG = (function () {
	var geoCache = {}, matCache = {};
	var PAL = ["#24272c", "#3b4048", "#141518", "#2f343b", "#5b636c", "#a9b1b8", "#56603a", "#f2c230"];
	var mat = function (key, opts) {
		if (!matCache[key]) matCache[key] = new lc(opts);
		return matCache[key];
	};
	var hexRGB = function (h) { var n = parseInt(h.slice(1), 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };
	var lin = function (c) { return c.map(function (v) { return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); };
	var baked = function (id) {
		if (geoCache["b:" + id]) return geoCache["b:" + id];
		var d = PB_GUN_DATA[id], bin = atob(d.b), u8 = new Uint8Array(bin.length);
		for (var i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
		var buf = u8.buffer, Q = new Int16Array(buf, 0, d.n * 3), T = new Uint16Array(buf.slice(d.n * 6, d.n * 6 + d.t * 6)), M = new Uint8Array(buf, d.n * 6 + d.t * 6, d.t);
		var pos = new Float32Array(d.t * 9), nor = new Float32Array(d.t * 9), col = new Float32Array(d.t * 9), cols = PAL.map(function (h) { return lin(hexRGB(h)); });
		var P = function (k, a) { return (Q[k * 3 + a] + 32767) * d.q[a] + d.lo[a]; };
		for (var t = 0; t < d.t; t++) {
			var a = T[t * 3], b = T[t * 3 + 1], c = T[t * 3 + 2], v = [a, b, c].map(function (k) { return [P(k, 0), P(k, 1), P(k, 2)]; });
			var ux = v[1][0] - v[0][0], uy = v[1][1] - v[0][1], uz = v[1][2] - v[0][2], wx = v[2][0] - v[0][0], wy = v[2][1] - v[0][1], wz = v[2][2] - v[0][2];
			var nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx, l = Math.hypot(nx, ny, nz) || 1, cc0 = cols[M[t]] || cols[0];
			for (var j = 0; j < 3; j++) { var o = t * 9 + j * 3; pos[o] = v[j][0]; pos[o + 1] = v[j][1]; pos[o + 2] = v[j][2]; nor[o] = nx / l; nor[o + 1] = ny / l; nor[o + 2] = nz / l; col[o] = cc0[0]; col[o + 1] = cc0[1]; col[o + 2] = cc0[2]; }
		}
		var g = new Fa(); g.setAttribute("position", new J(pos, 3)); g.setAttribute("normal", new J(nor, 3)); g.setAttribute("color", new J(col, 3)); g.computeBoundingSphere();
		return (geoCache["b:" + id] = g);
	};
	// lathe around +Y: profile [[radius, y], ...]
	var lathe = function (key, prof, seg) {
		if (geoCache[key]) return geoCache[key];
		var pos = [], idx = [], n = prof.length;
		for (var s = 0; s <= seg; s++) { var a = s / seg * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a); for (var i = 0; i < n; i++) pos.push(prof[i][0] * sa, prof[i][1], prof[i][0] * ca); }
		for (s = 0; s < seg; s++) for (i = 0; i < n - 1; i++) { var p0 = s * n + i, p1 = p0 + n; idx.push(p0, p1, p0 + 1, p1, p1 + 1, p0 + 1); }
		var g = new Fa(); g.setAttribute("position", new J(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); g.computeBoundingSphere();
		return (geoCache[key] = g);
	};
	var cyl = function (key, rt, rb, h, seg) { return geoCache[key] || (geoCache[key] = new Ns(rt, rb, h, seg)); };
	var box = function (key, w, h, d) { return geoCache[key] || (geoCache[key] = new qa(w, h, d)); };
	var sph = function (key, r, a, b) { return geoCache[key] || (geoCache[key] = new sc(r, a, b)); };
	var tor = function (key, r, t, a, b) { return geoCache[key] || (geoCache[key] = new cc(r, t, a, b)); };
	var add = function (g, geo, m, x, y, z, rx, ry, rz) { var o = new Y(geo, m); o.position.set(x, y, z); if (rx || ry || rz) o.rotation.set(rx || 0, ry || 0, rz || 0); g.add(o); return o; };
	var M = function () {
		return {
			base: mat("base", { vertexColors: !0, roughness: .62, metalness: .12 }),
			poly: mat("poly", { color: "#24272c", roughness: .7, metalness: .05 }),
			metal: mat("metal", { color: "#7b848d", roughness: .32, metalness: .65 }),
			dark: mat("dark", { color: "#0d0e10", roughness: .5, metalness: .2 }),
			accent: mat("accent", { color: "#e8452c", roughness: .45, metalness: .1 }),
			paint: mat("paint", { color: "#f2c230", roughness: .25, metalness: 0, emissive: "#3a2a00", emissiveIntensity: .25 }),
			shell: mat("shell", { color: "#1c2a36", roughness: .12, metalness: .15, transparent: !0, opacity: .42, depthWrite: !1 }),
			tank: mat("tank", { color: "#c9ced3", roughness: .25, metalness: .8 }),
			rubber: mat("rubber", { color: "#131416", roughness: .95, metalness: 0 })
		};
	};
	// ported paintball barrel along -Z, starting at z0 going forward len, radius r
	var barrel = function (g, m, y, z0, len, r, det) {
		var seg = det ? 18 : 8;
		var tube = add(g, cyl("bar:" + r + ":" + len + ":" + seg, r, r * 1.04, len, seg), m.metal, 0, y, z0 - len / 2, Math.PI / 2);
		if (det) for (var i = 0; i < 4; i++) add(g, tor("port:" + r + ":" + seg, r * 1.02, r * .16, 6, seg), m.dark, 0, y, z0 - len * (.55 + i * .1));
		add(g, cyl("tip:" + r + ":" + seg, r * 1.28, r * 1.28, .02, seg), m.accent, 0, y, z0 - len - .006, Math.PI / 2);
		add(g, cyl("bore:" + r, r * .78, r * .78, .003, seg), m.dark, 0, y, z0 - len - .017, Math.PI / 2);
		return tube;
	};
	// classic paintball loader: smoked shell with yellow balls, lid, feed neck
	var hopper = function (g, m, x, y, z, s, det) {
		var H = new co(); H.position.set(x, y, z); H.scale.setScalar(s); g.add(H);
		var seg = det ? 22 : 10;
		var prof = [[0.0, 0.0], [0.022, 0.0], [0.03, 0.012], [0.046, 0.035], [0.055, 0.065], [0.056, 0.095], [0.05, 0.118], [0.032, 0.132], [0.0, 0.136]];
		var shell = add(H, lathe("hop:" + seg, prof, seg), m.shell, 0, 0.02, 0); shell.scale.set(0.9, 1, 1.55); shell.renderOrder = 2;
		if (det) { var ballG = sph("ball", .0105, 10, 8); for (var i = 0; i < 9; i++) { var a = i * 2.4, rr = i < 5 ? .026 : .014; add(H, ballG, m.paint, Math.cos(a) * rr * .8, .04 + (i % 3) * .016, Math.sin(a) * rr * 1.5); } }
		var lid = add(H, lathe("lid:" + seg, [[0, 0], [0.04, 0], [0.045, 0.006], [0.038, 0.014], [0, 0.017]], seg), m.poly, 0, 0.142, 0); lid.scale.set(0.95, 1, 1.5);
		add(H, cyl("neck", .019, .016, .04, det ? 14 : 8), m.poly, 0, 0.0, 0);
		add(H, tor("collar", .019, .005, 6, det ? 14 : 8), m.accent, 0, -0.012, 0, Math.PI / 2);
		add(H, box("hopclip", .03, .012, .05), m.dark, 0, .136, .055);
		return H;
	};
	// HPA tank along Z with regulator (reg at +Z when dir=1)
	var tank = function (g, m, x, y, z0, len, r, det) {
		var seg = det ? 20 : 10, h = len - 2 * r;
		var prof = [[0, -h / 2 - r], [r * .5, -h / 2 - r * .87], [r * .87, -h / 2 - r * .5], [r, -h / 2], [r, h / 2], [r * .87, h / 2 + r * .5], [r * .5, h / 2 + r * .87], [r * .35, h / 2 + r * .95], [r * .35, h / 2 + r * 1.35], [0, h / 2 + r * 1.35]];
		var t = add(g, lathe("tank:" + len + ":" + r + ":" + seg, prof, seg), m.tank, x, y, z0 + len / 2, -Math.PI / 2);
		add(g, cyl("reg:" + r, r * .5, r * .5, r * .9, seg), m.dark, x, y, z0 - r * .75, Math.PI / 2);
		add(g, cyl("gauge:" + r, r * .28, r * .28, r * .25, 10), m.metal, x + r * .5, y + r * .2, z0 - r * .75, 0, 0, Math.PI / 2);
		if (det) { add(g, cyl("band:" + r, r * 1.01, r * 1.01, len * .18, seg), m.accent, x, y, z0 + len * .55, Math.PI / 2); }
		return t;
	};
	var stripe = function (g, m, x, y, z, len, h) { add(g, box("str:" + len + ":" + h, .002, h, len), m.accent, x, y, z); add(g, box("str:" + len + ":" + h, .002, h, len), m.accent, -x, y, z); };
	var knife = function (g, m, det) {
		var sh = new ec(); sh.moveTo(0, 0); sh.lineTo(.17, .006); sh.quadraticCurveTo(.215, .002, .235, -.012); sh.quadraticCurveTo(.2, -.026, .16, -.028); sh.lineTo(0, -.026); sh.lineTo(0, 0);
		var bg = geoCache.blade || (geoCache.blade = new rc(sh, { depth: .002, bevelEnabled: !0, bevelThickness: .0016, bevelSize: .0018, bevelSegments: det ? 2 : 1, curveSegments: det ? 8 : 3 }));
		var bl = add(g, bg, mat("blade", { color: "#dfe5ea", roughness: .3, metalness: .4 }), .001, .012, 0, 0, Math.PI / 2, 0);
		add(g, box("kguard", .05, .012, .014), m.metal, 0, 0, .004);
		add(g, cyl("khandle", .0135, .015, .115, det ? 14 : 8), m.rubber, 0, 0, .07, Math.PI / 2);
		if (det) for (var i = 0; i < 4; i++) add(g, tor("kring", .0148, .002, 5, 14), m.dark, 0, 0, .03 + i * .025);
		add(g, sph("kpommel", .016, det ? 12 : 6, det ? 8 : 4), m.accent, 0, 0, .13).scale.set(1, 1, .6);
		return g;
	};
	return {
		make: function (id, det) {
			var g = new co(), m = M();
			if (id === "knife") return knife(g, m, det);
			add(g, baked(id), m.base, 0, 0, 0);
			if (id === "pistol") {
				barrel(g, m, .0135, -.118, .028, .0078, det);
				stripe(g, m, .0158, .006, -.02, .13, .004);
				add(g, box("pmag", .028, .007, .045), m.accent, 0, -.105, .068, -.22);
				add(g, cyl("pco2", .006, .006, .01, det ? 12 : 6), m.metal, 0, -.112, .07);
				add(g, box("prail", .018, .005, .03), m.dark, 0, -.0205, -.062);
				for (var pr = 0; pr < 4; pr++) add(g, box("prib", .02, .002, .003), m.dark, 0, -.0235, -.074 + pr * .008);
				return g;
			}
			if (id === "rifle") {
				barrel(g, m, -.0305, -.218, .2, .012, det);
				hopper(g, m, 0, -.005, .07, .64, det);
				tank(g, m, 0, -.132, .11, .21, .028, det);
				stripe(g, m, .0326, -.044, .094, .27, .0055);
				return g;
			}
			// sniper
			barrel(g, m, .002, -.675, .07, .0105, det);
			tank(g, m, 0, -.074, -.29, .19, .025, det);
			stripe(g, m, .025, -.025, -.06, .28, .005);
			return g;
		},
		data: function () { return PB_GUN_DATA; }
	};
})();

function om(e, t = 1) {
	return PBG.make(e, t);
}
var sm, cm, lm, um, dm, fm, pm, mm, hm, gm, _m, vm, ym = t((() => {
	Tf(), $p(), nm(), ne(), sm = [
		"a",
		"b",
		"c",
		"d",
		"e",
		"f",
		"h",
		"i",
		"k",
		"m"
	], cm = [
		"casual_male",
		"casual_female",
		"casual2_male",
		"casual3_female"
	], lm = [
		"#f2cfb0",
		"#e3b08a",
		"#c98d63",
		"#9a6343",
		"#f6dcc8",
		"#b57a52",
		"#6f4630"
	], um = [
		"#1a120b",
		"#3a2312",
		"#6b4423",
		"#c9a056",
		"#0e0e0e",
		"#7b3a1d",
		"#2b1b10"
	], dm = [
		"#28344a",
		"#3a3a3d",
		"#4d4232",
		"#1f2b40",
		"#55606b"
	], fm = /* @__PURE__ */ new Set([
		"Torso",
		"ShoulderL",
		"UpperArmL",
		"LowerArmL",
		"FistL",
		"FistL_end",
		"ShoulderR",
		"UpperArmR",
		"LowerArmR",
		"FistR",
		"FistR_end",
		"Neck",
		"Head",
		"Head_end"
	]), pm = (e) => {
		let t = 7;
		for (let n = 0; n < e.length; n++) t = t * 31 + e.charCodeAt(n) >>> 0;
		return t;
	}, mm = class {
		constructor() {
			N(this, "bases", []), N(this, "clips", {}), N(this, "shared", []), N(this, "eye", new U(0, .5, .45)), N(this, "headS", 1), N(this, "headW", .6);
		}
		async load(e) {
			let t = new pp(), n = await Promise.all(cm.map((n) => t.loadAsync(e + "chars2/" + n + ".glb")));
			this.bases = n.map((e) => e.scene);
			for (let e of n[0].animations) {
				let t = e.tracks.filter((e) => !fm.has(e.name.split(".")[0]) && !e.name.endsWith(".scale")), n = e.tracks.filter((e) => fm.has(e.name.split(".")[0]) && !e.name.endsWith(".scale"));
				this.clips[e.name + "_lo"] = new Ec(e.name + "_lo", e.duration, t), this.clips[e.name + "_up"] = new Ec(e.name + "_up", e.duration, n);
			}
			let r = (e, t, r) => {
				let i = n[0].animations.find((t) => t.name === e);
				this.clips[t] = new Ec(t, i.duration, i.tracks.filter((e) => r(e.name.split(".")[0]) && !e.name.endsWith(".scale")));
			}, i = (e) => /L(_end)?$/.test(e) && fm.has(e);
			r("Shoot_OneHanded", "Aim_r", (e) => fm.has(e) && !i(e)), r("Punch", "Guard_l", i), r("Idle", "Relax_l", i);
			let a = this.bases[0];
			a.updateMatrixWorld(!0);
			let o = a.getObjectByProperty("isSkinnedMesh", !0), s = a.getObjectByName("Head"), c = o.geometry.getAttribute("position"), l = s.getWorldPosition(new U()).y, u = new U(), d = l;
			for (let e = 0; e < c.count; e++) o.getVertexPosition(e, u).applyMatrix4(o.matrixWorld), u.y > d && (d = u.y);
			let f = l + (d - l) * .42, p = -9;
			for (let e = 0; e < c.count; e++) o.getVertexPosition(e, u).applyMatrix4(o.matrixWorld), Math.abs(u.y - f) < .05 && Math.abs(u.x) < .12 && u.z > p && (p = u.z);
			this.eye.copy(s.worldToLocal(new U(0, f, p))), this.headS = s.getWorldScale(new U()).x, this.headW = d - l;
		}
		character(e, t, n, r = "") {
			let i = pm(e + r), a = em(this.bases[i % this.bases.length]), o = new dc({ vertexColors: !0 }), s = new q(lm[(i >> 3) % lm.length]), c = new q(um[(i >> 6) % um.length]), l = new q(t).offsetHSL(0, 0, ((i >> 9) % 5 - 2) * .025), u = new q(dm[(i >> 12) % dm.length]), d = new q("#1c1c1e"), f = [
				s,
				l,
				u,
				d,
				new q("#161616"),
				c,
				d
			], p = null, m = null, h = null;
			a.traverse((e) => {
				let t = e;
				if (t.isSkinnedMesh) {
					let e = t.geometry.clone(), n = e.getAttribute("color"), r = new Float32Array(n.count * 3);
					for (let e = 0; e < n.count; e++) {
						let t = f[Math.min(6, Math.round(n.getX(e) * 10))];
						r[e * 3] = t.r, r[e * 3 + 1] = t.g, r[e * 3 + 2] = t.b;
					}
					e.setAttribute("color", new Ta(r, 3)), t.geometry = e, t.material = o, t.castShadow = !1, t.receiveShadow = !1, t.frustumCulled = !1;
				}
				e.isBone && (e.name === "Head" ? p = e : e.name === "Torso" ? m = e : e.name === "FistR" && (h = e));
			});
			let g = new dc({ color: t }), _ = new dc({
				color: "#121418",
				emissive: t,
				emissiveIntensity: .25
			}), v = new co(), y = new Y(new qa(.36, .13, .06), g);
			v.add(y);
			let b = new Y(new qa(.3, .085, .02), _);
			b.position.z = .032, v.add(b);
			let x = new Y(new cc(.2, .018, 4, 14), g);
			x.rotation.x = Math.PI / 2, x.scale.set(1, 1.05, 1), x.position.z = -.17, v.add(x), v.visible = !1, v.scale.setScalar(this.headW / .6 / this.headS), v.position.copy(this.eye), v.position.z += .005, p.add(v);
			let S = new co(), C = new co();
			C.add(a);
			let w = new co();
			w.add(C), w.add(S);
			let T = new vl(a), E = {};
			for (let e of Object.keys(this.clips)) {
				let t = T.clipAction(this.clips[e]);
				t.enabled = !0, t.setEffectiveWeight(0), t.play(), E[e] = t;
			}
			let D = (e) => a.getObjectByName(e), O = [[D("UpperLegL"), D("LowerLegL")], [D("UpperLegR"), D("LowerLegR")]];
			return {
				root: w,
				body: C,
				gun: S,
				mats: [
					o,
					g,
					_
				],
				mixer: T,
				acts: E,
				torso: m,
				head: p,
				fist: h,
				legs: O,
				st: {
					lower: "",
					upper: "",
					dead: !1,
					fireK: 0,
					hitK: 0,
					lastFire: 0,
					lastHp: 100,
					skip: 0
				}
			};
		}
		dispose() {
			for (let e of this.shared) e.dispose();
		}
	}, hm = new Rr(), gm = new Rr(), _m = new U(), vm = new U();
}));
//#endregion
//#region paintball/src/game/fx.ts
function bm(e = 128, t = Math.random()) {
	let n = document.createElement("canvas");
	n.width = n.height = e;
	let r = n.getContext("2d"), i = t * 1e5, a = () => (i = i * 16807 % 2147483647) / 2147483647;
	r.fillStyle = "#fff";
	let o = e / 2, s = e / 2;
	r.beginPath();
	for (let t = 0; t <= 18; t++) {
		let n = t / 18 * Math.PI * 2, i = e * (.2 + a() * .12), c = o + Math.cos(n) * i, l = s + Math.sin(n) * i;
		t ? r.lineTo(c, l) : r.moveTo(c, l);
	}
	r.fill();
	for (let t = 0; t < 9; t++) {
		let t = a() * Math.PI * 2, n = e * (.26 + a() * .18), i = e * (.02 + a() * .05);
		r.beginPath(), r.arc(o + Math.cos(t) * n, s + Math.sin(t) * n, i, 0, Math.PI * 2), r.fill(), r.lineWidth = i * .9, r.strokeStyle = "#fff", r.beginPath(), r.moveTo(o, s), r.lineTo(o + Math.cos(t) * n * .9, s + Math.sin(t) * n * .9), r.stroke();
	}
	return n;
}
function xm() {
	let e = document.createElement("canvas");
	e.width = e.height = 256;
	let t = e.getContext("2d");
	for (let e = 0; e < 4; e++) t.drawImage(bm(128, .13 + e * .21), e % 2 * 128, Math.floor(e / 2) * 128);
	let n = new ks(e);
	return n.colorSpace = Cr, n;
}
var Sm, Cm, wm, Tm, Em, Dm, Om, km, Am = t((() => {
	Tf(), h(), ne(), Sm = new K(), Cm = new Rr(), wm = new U(), Tm = new U(), Em = new U(0, 0, 1), Dm = class {
		constructor(e, t = 220) {
			N(this, "mesh", void 0), N(this, "born", void 0), N(this, "alpha", void 0), N(this, "uvo", void 0), N(this, "next", 0), N(this, "count", void 0), this.count = t;
			let n = new oc(1, 1);
			this.alpha = new qo(new Float32Array(t), 1), this.uvo = new qo(new Float32Array(t * 2), 2), n.setAttribute("aAlpha", this.alpha), n.setAttribute("aUvo", this.uvo);
			let r = new dc({
				map: xm(),
				transparent: !0,
				depthWrite: !1,
				polygonOffset: !0,
				polygonOffsetFactor: -4,
				polygonOffsetUnits: -4
			});
			r.onBeforeCompile = (e) => {
				e.vertexShader = e.vertexShader.replace("#include <common>", "#include <common>\nattribute float aAlpha; attribute vec2 aUvo; varying float vAlpha;").replace("#include <uv_vertex>", "#include <uv_vertex>\n#ifdef USE_MAP\nvMapUv = uv*0.5 + aUvo;\n#endif\nvAlpha = aAlpha;"), e.fragmentShader = e.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vAlpha;").replace("#include <map_fragment>", "#include <map_fragment>\ndiffuseColor.a *= vAlpha;");
			}, this.mesh = new ts(n, r, t), this.mesh.instanceColor = new qo(new Float32Array(t * 3), 3), this.mesh.frustumCulled = !1, this.mesh.renderOrder = 3, this.born = new Float32Array(t).fill(-999), Sm.makeScale(0, 0, 0);
			for (let e = 0; e < t; e++) this.mesh.setMatrixAt(e, Sm);
			e.add(this.mesh);
		}
		add(e, t, n, r, i, a, o, s, c) {
			let l = this.next;
			this.next = (this.next + 1) % this.count, wm.set(r, i, a), Cm.setFromUnitVectors(Em, wm);
			let u = new Rr().setFromAxisAngle(Em, Math.random() * Math.PI * 2);
			Cm.multiply(u), Tm.set(s, s, 1), Sm.compose(new U(e + r * .012, t + i * .012, n + a * .012), Cm, Tm), this.mesh.setMatrixAt(l, Sm), this.mesh.setColorAt(l, o);
			let d = Math.floor(Math.random() * 4);
			this.uvo.setXY(l, d % 2 * .5, d < 2 ? .5 : 0), this.uvo.needsUpdate = !0, this.born[l] = c, this.alpha.setX(l, 1), this.mesh.instanceMatrix.needsUpdate = !0, this.mesh.instanceColor && (this.mesh.instanceColor.needsUpdate = !0);
		}
		update(e) {
			let t = !1;
			for (let n = 0; n < this.count; n++) {
				let r = e - this.born[n];
				if (r < 0 || r > 5.1) {
					this.alpha.getX(n) !== 0 && (this.alpha.setX(n, 0), t = !0);
					continue;
				}
				let i = r > 4.2 ? Math.max(0, (5 - r) / .8) : 1;
				Math.abs(this.alpha.getX(n) - i) > .01 && (this.alpha.setX(n, i), t = !0);
			}
			t && (this.alpha.needsUpdate = !0);
		}
		dispose() {
			this.mesh.geometry.dispose(), this.mesh.material.dispose(), this.mesh.removeFromParent();
		}
	}, Om = class {
		constructor(e, t = 500) {
			N(this, "n", void 0), N(this, "points", void 0), N(this, "pos", void 0), N(this, "vel", void 0), N(this, "life", void 0), N(this, "col", void 0), N(this, "next", 0), this.n = t, this.pos = new Float32Array(t * 3).fill(-999), this.vel = new Float32Array(t * 3), this.life = new Float32Array(t), this.col = new Float32Array(t * 3);
			let n = new Fa();
			n.setAttribute("position", new Ta(this.pos, 3)), n.setAttribute("color", new Ta(this.col, 3));
			let r = new Cs({
				size: .07,
				vertexColors: !0,
				sizeAttenuation: !0
			});
			this.points = new Os(n, r), this.points.frustumCulled = !1, e.add(this.points);
		}
		burst(e, t, n, r, i, a, o, s = 10, c = 3) {
			for (let l = 0; l < s; l++) {
				let s = this.next;
				this.next = (this.next + 1) % this.n, this.pos[s * 3] = e, this.pos[s * 3 + 1] = t, this.pos[s * 3 + 2] = n;
				let l = c * (.4 + Math.random());
				this.vel[s * 3] = (r + (Math.random() - .5) * 1.6) * l, this.vel[s * 3 + 1] = (i + Math.random() * .8) * l, this.vel[s * 3 + 2] = (a + (Math.random() - .5) * 1.6) * l, this.life[s] = .35 + Math.random() * .3, this.col[s * 3] = o.r, this.col[s * 3 + 1] = o.g, this.col[s * 3 + 2] = o.b;
			}
		}
		update(e) {
			let t = !1;
			for (let n = 0; n < this.n; n++) if (!(this.life[n] <= 0)) {
				if (t = !0, this.life[n] -= e, this.life[n] <= 0) {
					this.pos[n * 3 + 1] = -999;
					continue;
				}
				this.vel[n * 3 + 1] -= 12 * e, this.pos[n * 3] += this.vel[n * 3] * e, this.pos[n * 3 + 1] += this.vel[n * 3 + 1] * e, this.pos[n * 3 + 2] += this.vel[n * 3 + 2] * e;
			}
			t && (this.points.geometry.attributes.position.needsUpdate = !0, this.points.geometry.attributes.color.needsUpdate = !0);
		}
		dispose() {
			this.points.geometry.dispose(), this.points.material.dispose(), this.points.removeFromParent();
		}
	}, km = class {
		constructor(e, t) {
			N(this, "max", void 0), N(this, "mesh", void 0), this.max = t;
			let n = new ac(.042, 1), r = new xa({ color: "#ffffff" });
			this.mesh = new ts(n, r, t), this.mesh.instanceColor = new qo(new Float32Array(t * 3), 3), this.mesh.frustumCulled = !1, this.mesh.count = 0, e.add(this.mesh);
		}
		draw(e, t) {
			let n = 0;
			for (let r of e) if (r.active && (Sm.makeTranslation(r.x, r.y, r.z), this.mesh.setMatrixAt(n, Sm), this.mesh.setColorAt(n, t[r.team]), ++n >= this.max)) break;
			this.mesh.count = n, this.mesh.instanceMatrix.needsUpdate = !0, this.mesh.instanceColor && (this.mesh.instanceColor.needsUpdate = !0);
		}
		dispose() {
			this.mesh.geometry.dispose(), this.mesh.material.dispose(), this.mesh.removeFromParent();
		}
	};
})), jm, Mm = t((() => {
	Tf(), ym(), ne(), jm = class {
		constructor(e) {
			N(this, "scene", new po()), N(this, "camera", new no(62, 1, .01, 10)), N(this, "rig", new co()), N(this, "holder", new co()), N(this, "guns", /* @__PURE__ */ new Map()), N(this, "cur", "pistol"), N(this, "armR", void 0), N(this, "armL", void 0), N(this, "kick", 0), N(this, "bobT", 0), N(this, "swing", 0), N(this, "swingHeavy", !1), N(this, "sway", new H()), this.scene.add(new Rc("#ffffff", "#555", 1.6));
			let t = new Qc("#fff", 1.3);
			t.position.set(1, 2, 1), this.scene.add(t), this.scene.add(this.camera), this.camera.add(this.rig), this.rig.add(this.holder);
			for (let e of [
				"knife",
				"pistol",
				"rifle",
				"sniper"
			]) {
				let t = om(e, 1);
				t.visible = !1, this.holder.add(t), this.guns.set(e, t);
			}
			let n = new lc({ color: e, roughness: .85 }), r = new lc({ color: "#1d1f24", roughness: .9 }), r2 = new lc({ color: "#2b2e33", roughness: .7 }), i = () => {
				let e = new co(), t = new Y(new Ns(.036, .044, .32, 14), n);
				t.rotation.x = Math.PI / 2, t.position.z = .17, e.add(t);
				let c0 = new Y(new Ns(.04, .04, .035, 14), r2);
				c0.rotation.x = Math.PI / 2, c0.position.z = .03, e.add(c0);
				let i = new Y(new sc(.04, 14, 10), r);
				i.scale.set(.85, 1, 1.15), i.position.z = -.015, e.add(i);
				let k = new Y(new qa(.05, .018, .05), r2);
				return k.position.set(0, .03, -.02), e.add(k), this.rig.add(e), e;
			};
			this.armR = i(), this.armL = i(), this.set("pistol");
		}
		set(e) {
			this.cur = e;
			for (let [t, n] of this.guns) n.visible = t === e;
		}
		fire() {
			this.kick = 1;
		}
		slash(e) {
			this.swing = 1, this.swingHeavy = e;
		}
		update(e, t) {
			let n = this.cur;
			this.bobT += e * (t.onGround ? t.speed * 1.9 : 0);
			let r = Math.min(1, t.speed / 5) * (t.aiming ? .25 : 1);
			this.kick = Math.max(0, this.kick - e * 9), this.swing = Math.max(0, this.swing - e * (this.swingHeavy ? 2.2 : 3.6)), this.sway.x += (-t.lookDX * 9e-4 - this.sway.x) * Math.min(1, e * 10), this.sway.y += (t.lookDY * 9e-4 - this.sway.y) * Math.min(1, e * 10);
			let i = n === "knife" ? [
				.12,
				-.1,
				-.31
			] : n === "pistol" ? [
				.11,
				-.125,
				-.33
			] : n === "rifle" ? [
				.19,
				-.2,
				-.52
			] : [
				.19,
				-.19,
				-.56
			], a = i[0], o = i[1], s = i[2];
			t.aiming && n === "rifle" && (a = 0, o = -.115, s = -.42), a += Math.sin(this.bobT) * .012 * r + this.sway.x, o += Math.abs(Math.cos(this.bobT)) * .012 * r + this.sway.y - t.crouch * .01, s += this.kick * .05;
			let c = this.kick * .12, l = 0, u = 0;
			if (t.reload > 0 && t.reloadTotal > 0) {
				let e = 1 - t.reload / t.reloadTotal, n = Math.sin(Math.min(1, e) * Math.PI);
				o -= n * .09, c -= n * .5, u += n * .6;
			}
			if (t.switchT > 0 && (o -= t.switchT * .5, c -= t.switchT * 1.4), n === "knife" && this.swing > 0) {
				let e = Math.sin(this.swing * Math.PI);
				this.swingHeavy ? (s -= e * .16, c -= e * .4) : (a -= e * .16, l += e * 1.1, u -= e * .5);
			}
			this.holder.position.set(a, o, s), this.holder.rotation.set(c, l + (n === "knife" ? .25 : t.aiming ? 0 : .05), u);
			let d = n === "knife" ? new U(0, -.01, .07) : n === "pistol" ? new U(0, -.06, .05) : new U(0, -.08, .04), f = n === "knife" ? null : n === "pistol" ? new U(-.025, -.07, .02) : n === "rifle" ? new U(0, -.078, -.07) : new U(0, -.07, -.2);
			this.holder.updateMatrix();
			let p = d.clone().applyMatrix4(this.holder.matrix);
			if (this.armR.position.copy(p), this.armR.lookAt(p.x + .15, p.y - .25, p.z + .5), f) {
				let e = f.applyMatrix4(this.holder.matrix);
				this.armL.visible = !0, this.armL.position.copy(e), this.armL.lookAt(e.x - .25, e.y - .25, e.z + .5);
			} else this.armL.visible = !1;
		}
		dispose() {
			this.scene.traverse((e) => {
				let t = e;
				t.isMesh && (t.geometry.dispose(), (Array.isArray(t.material) ? t.material : [t.material]).forEach((e) => e.dispose()));
			});
		}
	};
})), $, Nm, Pm = t((() => {
	Am(), b(), c(), O(), ne(), $ = (e, t = "", n = "") => {
		let r = document.createElement(e);
		return t && (r.className = t), n && (r.innerHTML = n), r;
	}, Nm = class {
		constructor(e) {
			N(this, "el", void 0), N(this, "hpBox", void 0), N(this, "acBox", void 0), N(this, "hpNum", void 0), N(this, "acNum", void 0), N(this, "hpBar", void 0), N(this, "acBar", void 0), N(this, "slots", void 0), N(this, "wIcon", void 0), N(this, "wName", void 0), N(this, "ammo", void 0), N(this, "reload", void 0), N(this, "sa", void 0), N(this, "sb", void 0), N(this, "st", void 0), N(this, "feedEl", void 0), N(this, "hit", void 0), N(this, "killMsgEl", void 0), N(this, "promptEl", void 0), N(this, "dirs", void 0), N(this, "splats", void 0), N(this, "vign", void 0), N(this, "dmgLog", void 0), N(this, "cross", void 0), N(this, "crossParts", void 0), N(this, "scopeEl", void 0), N(this, "deadEl", void 0), N(this, "boardEl", void 0), N(this, "protectEl", void 0), N(this, "lastW", ""), N(this, "lastAmmo", ""), N(this, "lastVit", ""), N(this, "lastScore", ""), N(this, "splatCache", /* @__PURE__ */ new Map());
			let t = this.el = $("div", "pb-hud");
			this.splats = t.appendChild($("div", "pb-splats")), this.vign = t.appendChild($("div", "pb-vign")), this.scopeEl = t.appendChild($("div", "pb-scope pb-hidden", "<i></i>")), this.cross = t.appendChild($("div", "pb-cross")), this.crossParts = [
				"u",
				"d",
				"l",
				"r",
				"dot"
			].map((e) => this.cross.appendChild($("i", e))), this.hit = t.appendChild($("div", "pb-hit")), this.dirs = t.appendChild($("div", "pb-dirs"));
			let n = t.appendChild($("div", "pb-vit"));
			this.hpBox = n.appendChild($("div", "pb-vbox", `<div class="lab">HP</div><div class="num">${v}<span>100</span></div><div class="bar"><b style="width:100%"></b></div>`)), this.acBox = n.appendChild($("div", "pb-vbox ac", `<div class="lab">COLETE</div><div class="num">${y}<span>100</span></div><div class="bar"><b style="width:100%"></b></div>`)), this.hpNum = this.hpBox.querySelector("span"), this.acNum = this.acBox.querySelector("span"), this.hpBar = this.hpBox.querySelector("b"), this.acBar = this.acBox.querySelector("b"), this.dmgLog = t.appendChild($("div", "pb-dmg"));
			let r = t.appendChild($("div", "pb-wep"));
			this.slots = r.appendChild($("div", "pb-slots")), this.reload = r.appendChild($("div", "pb-reload"));
			let i = r.appendChild($("div", "pb-wbox"));
			this.wIcon = i.appendChild($("div"));
			let a = i.appendChild($("div"));
			this.wName = a.appendChild($("div", "wn")), this.ammo = a.appendChild($("div", "pb-ammo"));
			let o = t.appendChild($("div", "pb-score"));
			this.sa = o.appendChild($("div", "s a")), this.st = o.appendChild($("div", "t")), this.sb = o.appendChild($("div", "s b")), this.feedEl = t.appendChild($("div", "pb-feed")), this.killMsgEl = t.appendChild($("div", "pb-killmsg")), this.promptEl = t.appendChild($("div", "pb-prompt pb-hidden")), this.protectEl = t.appendChild($("div", "pb-protect pb-hidden", "PROTEÇÃO DE RENASCIMENTO")), this.deadEl = t.appendChild($("div", "pb-dead pb-hidden")), this.boardEl = t.appendChild($("div", "pb-board pb-hidden")), e.appendChild(t);
		}
		vitals(e, t) {
			let n = `${Math.ceil(e)}|${Math.ceil(t)}`;
			n !== this.lastVit && (this.lastVit = n, this.hpNum.textContent = String(Math.ceil(e)), this.acNum.textContent = String(Math.ceil(t)), this.hpBar.style.width = `${e}%`, this.acBar.style.width = `${t}%`, this.hpBox.classList.toggle("low", e <= 30), this.vign.style.opacity = e <= 30 ? String(.35 + (30 - e) / 60) : "0");
		}
		weapon(e, t, n, r, i) {
			let o = e.map((e) => e.id).join(",") + "|" + t;
			o !== this.lastW && (this.lastW = o, this.slots.innerHTML = e.map((e) => `<div class="${e.id === t ? "on" : ""}">${e.slot} ${a[e.id].short}</div>`).join(""), this.wIcon.innerHTML = g(t, "#e9edf2"), this.wName.textContent = a[t].name);
			let s = t === "knife" ? "knife" : `${n}|${r}|${i}`;
			s !== this.lastAmmo && (this.lastAmmo = s, t === "knife" ? (this.ammo.innerHTML = "∞", this.ammo.classList.remove("low")) : (this.ammo.innerHTML = `${n}<small> / ${r}</small>`, this.ammo.classList.toggle("low", n <= Math.ceil(a[t].mag * .25))), this.reload.textContent = i ? "RECARREGANDO…" : t !== "knife" && n === 0 && r === 0 ? "SEM TINTA — VOLTE À BASE" : "");
		}
		score(e, t, n, r) {
			let i = Math.max(0, Math.floor(n / 60)), a = Math.max(0, Math.floor(n % 60)), o = `${e}|${t}|${i}:${a}`;
			o !== this.lastScore && (this.lastScore = o, this.sa.innerHTML = `${e}<small>${D[0].name}</small>`, this.sb.innerHTML = `${t}<small>${D[1].name.toUpperCase()}</small>`, this.st.innerHTML = `${i}:${String(a).padStart(2, "0")}<small>META ${r}</small>`);
		}
		feed(e, t, n, r, i, a, o) {
			let s = $("div", o ? "me" : "", `<span class="${t ? "kb" : "ka"}">${e}</span>${g(i, "#e9edf2")}${a ? "<span class=\"pb-hs\">HS</span>" : ""}<span class="${r ? "kb" : "ka"}">${n}</span>`);
			for (this.feedEl.appendChild(s); this.feedEl.children.length > 6;) this.feedEl.firstChild?.remove();
			setTimeout(() => s.remove(), 6200);
		}
		hitmarker(e) {
			this.hit.className = "pb-hit", this.hit.offsetWidth, this.hit.className = "pb-hit show" + (e ? " head" : "");
		}
		killMsg(e, t, n = "") {
			this.killMsgEl.innerHTML = `<div class="big ${t ? "hs" : ""}">${e}</div>${n ? `<div class="sm">${n}</div>` : ""}`;
		}
		prompt(e) {
			if (!e) {
				this.promptEl.classList.add("pb-hidden");
				return;
			}
			this.promptEl.innerHTML !== e && (this.promptEl.innerHTML = e), this.promptEl.classList.remove("pb-hidden");
		}
		damageDir(e) {
			let t = $("div");
			t.style.transform = `rotate(${e}rad)`, this.dirs.appendChild(t), setTimeout(() => t.remove(), 1100);
		}
		damageText(e) {
			let t = $("div", "", e);
			for (this.dmgLog.appendChild(t); this.dmgLog.children.length > 4;) this.dmgLog.firstChild?.remove();
			setTimeout(() => t.remove(), 3e3);
		}
		splat(e, t = !1) {
			let n = this.splatCache.get(e);
			if (!n) {
				n = [];
				for (let t = 0; t < 4; t++) {
					let r = bm(256, .31 + t * .17), i = document.createElement("canvas");
					i.width = i.height = 256;
					let a = i.getContext("2d");
					a.drawImage(r, 0, 0), a.globalCompositeOperation = "source-in";
					let o = a.createRadialGradient(128, 118, 10, 128, 128, 130);
					o.addColorStop(0, "#ffffff"), o.addColorStop(.18, e), o.addColorStop(1, e), a.fillStyle = o, a.fillRect(0, 0, 256, 256), n.push(i);
				}
				this.splatCache.set(e, n);
			}
			let r = n[Math.floor(Math.random() * n.length)], i = document.createElement("canvas");
			i.width = i.height = 256, i.getContext("2d").drawImage(r, 0, 0);
			let a = (t ? .55 : .32 + Math.random() * .18) * Math.min(innerWidth, innerHeight);
			for (i.style.width = i.style.height = a + "px", i.style.left = Math.random() * (innerWidth - a * .6) - a * .2 + "px", i.style.top = Math.random() * (innerHeight - a * .6) - a * .2 + "px", i.style.rotate = Math.random() * 360 + "deg", this.splats.appendChild(i); this.splats.children.length > 7;) this.splats.firstChild?.remove();
			setTimeout(() => i.remove(), 2700);
		}
		clearSplats() {
			this.splats.innerHTML = "";
		}
		crosshair(e, t) {
			if (this.cross.style.display = t ? "" : "none", !t) return;
			let n = Math.round(e), [r, i, a, o] = this.crossParts;
			r.style.top = `${-n - 9}px`, i.style.top = `${n}px`, a.style.left = `${-n - 9}px`, o.style.left = `${n}px`;
		}
		scope(e) {
			this.scopeEl.classList.toggle("pb-hidden", !e);
		}
		protect(e) {
			this.protectEl.classList.toggle("pb-hidden", !e);
		}
		dead(e, t = "", n = "pistol", r = 0, i = !1) {
			if (!e) {
				this.deadEl.classList.add("pb-hidden");
				return;
			}
			this.deadEl.classList.remove("pb-hidden"), this.deadEl.innerHTML = `<div class="k">ELIMINADO POR ${t.toUpperCase()} · ${a[n].short}${i ? " · HEADSHOT" : ""}</div><div class="c">${Math.ceil(r)}</div><div class="h">RENASCENDO NA BASE</div>`;
		}
		board(e, t = [], n = "") {
			if (this.boardEl.classList.toggle("pb-hidden", !e), !e) return;
			let r = (e) => {
				let n = t.filter((t) => t.team === e).sort((e, t) => t.score - e.score);
				return `<table class="${e ? "tb" : "ta"}"><tr><th>${D[e].name.toUpperCase()}</th><th>ABATES</th><th>MORTES</th><th>HS</th><th>PONTOS</th></tr>${n.map((e) => `<tr class="${e.me ? "me" : ""} ${e.alive ? "" : "dead"}"><td>${e.name}</td><td>${e.kills}</td><td>${e.deaths}</td><td>${e.hs}</td><td>${e.score}</td></tr>`).join("")}</table>`;
			};
			this.boardEl.innerHTML = `<div class="bh"><span>PAINTBALL DO LOYOLA</span><span>${n}</span></div><div class="cols">${r(0)}${r(1)}</div>`;
		}
	};
})), Fm = /* @__PURE__ */ n({ Match: () => Hm }), Im, Lm, Rm, zm, Bm, Vm, Hm, Um = t((() => {
	Tf(), kf(), Ff(), Hf(), Kf(), O(), Jf(), Qf(), ym(), Am(), Mm(), de(), Pm(), c(), h(), ne(), Im = Math.PI / 180, Lm = 18, Rm = 6, zm = 75, Bm = [[
		"Enzo",
		"Valentina",
		"Davi",
		"Helena",
		"Arthur",
		"Laura",
		"Miguel"
	], [
		"Coxinha",
		"Pastel",
		"Pão de Queijo",
		"Brigadeiro",
		"Esfiha",
		"Guaraná",
		"Quindim"
	]], Vm = {}, Hm = class {
		constructor(e, t) {
			N(this, "el", void 0), N(this, "o", void 0), N(this, "renderer", void 0), N(this, "scene", new po()), N(this, "camera", new no(zm, 1, .05, 230)), N(this, "vm", void 0), N(this, "hud", void 0), N(this, "arena", void 0), N(this, "phys", void 0), N(this, "nav", void 0), N(this, "models", new mm()), N(this, "decals", void 0), N(this, "particles", void 0), N(this, "ballR", void 0), N(this, "balls", []), N(this, "actors", []), N(this, "player", void 0), N(this, "brains", []), N(this, "spawns", [[], []]), N(this, "teamScore", [0, 0]), N(this, "timeLeft", 600), N(this, "time", 0), N(this, "state", "loading"), N(this, "diff", void 0), N(this, "sfx", new ue()), N(this, "keys", /* @__PURE__ */ new Set()), N(this, "mdx", 0), N(this, "mdy", 0), N(this, "lookDX", 0), N(this, "lookDY", 0), N(this, "fireHeld", !1), N(this, "firePressed", !1), N(this, "aimHeld", !1), N(this, "scoped", !1), N(this, "raf", 0), N(this, "last", 0), N(this, "paintColors", D.map((e) => new q(e.paint))), N(this, "botWorld", void 0), N(this, "pathBudget", 0), N(this, "intel", [[], []]), N(this, "noise", []), N(this, "hotspots", []), N(this, "killedBy", null), N(this, "streak", 0), N(this, "lastKillT", -99), N(this, "eyeSmooth", 0), N(this, "frameMs", 16), N(this, "pr", 1), N(this, "prT", 0), N(this, "menuEl", null), N(this, "clickEl", void 0), N(this, "boardHeld", !1), N(this, "reloadTotal", 0), N(this, "tags", []), N(this, "startedAt", performance.now()), N(this, "disposed", !1), N(this, "tmpHit", {
				box: -1,
				nx: 0,
				ny: 0,
				nz: 0
			}), N(this, "aimName", ""), N(this, "boardT", 0), N(this, "boardShown", !1), N(this, "duelTarget", null), N(this, "duelPending", null), N(this, "duelNetT", 0), N(this, "onKeyDown", (e) => {
				if (this.state === "loading") return;
				let t = e.code;
				if (([
					"Tab",
					"Space",
					"ControlLeft",
					"ControlRight",
					"AltLeft",
					"KeyW",
					"KeyS",
					"KeyA",
					"KeyD",
					"F1",
					"F3"
				].includes(t) || t.startsWith("Digit")) && e.preventDefault(), e.stopPropagation(), this.state !== "play" || e.repeat) return;
				this.keys.add(t);
				let n = this.player;
				t === "Tab" && (this.boardHeld = !0), n.alive && (t === "KeyR" ? n.startReload() && (this.reloadTotal = n.reloadT, this.sfx.reload(), this.scoped = !1) : t === "Digit1" || t === "Digit2" || t === "Digit3" ? this.selectSlot(Number(t.slice(5))) : t === "KeyQ" ? this.switchWeapon(n.prevWeapon) : t === "KeyE" ? this.interact() : t === "Space" && n.onGround && this.state === "play" && (n.vy = 6.2, n.onGround = !1, this.sfx.jump()));
			}), N(this, "onKeyUp", (e) => {
				this.keys.delete(e.code), e.code === "Tab" && (this.boardHeld = !1), e.stopPropagation();
			}), N(this, "onMouseMove", (e) => {
				document.pointerLockElement === this.renderer.domElement && (this.mdx += e.movementX, this.mdy += e.movementY);
			}), N(this, "onMouseDown", (e) => {
				if (this.state === "play") {
					if (document.pointerLockElement !== this.renderer.domElement) {
						this.lock();
						return;
					}
					if (e.button === 0 && (this.fireHeld = !0, this.firePressed = !0), e.button === 2) {
						this.aimHeld = !0;
						let e = this.player.weapon.id;
						e === "sniper" && this.player.reloadT <= 0 && (this.scoped = !this.scoped), e === "knife" && this.fire(this.player, ...this.aimDir(), !0);
					}
				}
			}), N(this, "onMouseUp", (e) => {
				e.button === 0 && (this.fireHeld = !1), e.button === 2 && (this.aimHeld = !1);
			}), N(this, "onWheel", (e) => {
				if (this.state !== "play" || !this.player.alive) return;
				let t = this.player.weapons.length;
				this.switchWeapon((this.player.cur + (e.deltaY > 0 ? 1 : t - 1)) % t);
			}), N(this, "onLockChange", () => {
				document.pointerLockElement !== this.renderer.domElement && this.state === "play" && this.openMenu(), this.clickEl.classList.add("pb-hidden");
			}), N(this, "onBlur", () => {
				this.keys.clear(), this.fireHeld = !1, this.aimHeld = !1;
			}), N(this, "noCtx", (e) => e.preventDefault()), N(this, "resize", () => {
				let e = this.el.clientWidth || innerWidth, t = this.el.clientHeight || innerHeight;
				this.renderer.setSize(e, t, !1), this.camera.aspect = e / t, this.camera.updateProjectionMatrix(), this.vm.camera.aspect = e / t, this.vm.camera.updateProjectionMatrix();
			}), N(this, "loop", (e) => {
				if (this.disposed) return;
				this.raf = requestAnimationFrame(this.loop);
				let t = (e - this.last) / 1e3;
				this.last = e;
				let n = Math.max(0, Math.min(.05, t));
				this.frameMs = this.frameMs * .95 + t * 1e3 * .05, this.state === "play" && this.update(n), this.render(n), this.adaptResolution(n);
			}), this.o = t, this.diff = m[t.difficulty], this.el = document.createElement("div"), this.el.className = "pb-game", e.appendChild(this.el), this.clickEl = document.createElement("div"), this.clickEl.className = "pb-click pb-hidden", this.clickEl.textContent = "CLIQUE PARA JOGAR";
		}
		async init() {
			let e = this.o;
			e.onProgress(.05, "Abrindo o portal…");
			let t = e.map === "v2" ? "map2" : "map";
			Vm[t] || (Vm[t] = await Df(e.base, (t) => e.onProgress(.05 + t * .4, "Construindo a réplica do Colégio Loyola…"), t));
			let n = Vm[t];
			e.onProgress(.5, "Chamando os jogadores…"), await this.models.load(e.base), e.onProgress(.62, "Montando o mapa…");
			let r = this.renderer = new wf({
				antialias: e.quality !== "baixa",
				powerPreference: "high-performance",
				stencil: !1
			});
			this.pr = Math.min(window.devicePixelRatio || 1, e.quality === "alta" ? 2 : e.quality === "media" ? 1.25 : .85), r.setPixelRatio(this.pr), r.outputColorSpace = Cr, r.toneMapping = 4, r.toneMappingExposure = 1.05, r.shadowMap.enabled = e.quality !== "baixa", r.shadowMap.type = 1, r.shadowMap.autoUpdate = !1, r.autoClear = !1, this.el.appendChild(r.domElement), this.el.appendChild(this.clickEl), this.camera.rotation.order = "YXZ", this.scene.add(this.camera), this.arena = await Nf(n, this.scene, e.quality, e.map !== "v2"), e.onProgress(.78, "Calculando rotas dos bots…"), await new Promise((e) => setTimeout(e, 0)), this.phys = Vf(n, e.map !== "v2"), this.nav = new Gf(this.phys, n.header.bounds);
			for (let e of x) {
				let [t, n, r, i] = e.area, a = this.nav.nodesIn(t, n, r, i, e.floorY - .3, e.floorY + .6).filter((t) => Math.hypot(this.nav.nodeX(t) - e.ammo[0], this.nav.nodeZ(t) - e.ammo[1]) > 1.3 && Math.hypot(this.nav.nodeX(t) - e.portal[0], this.nav.nodeZ(t) - e.portal[1]) > 1.4), o = [];
				for (let e of a.sort(() => Math.random() - .5)) {
					let t = [
						this.nav.nodeX(e),
						this.nav.nodeY(e),
						this.nav.nodeZ(e)
					];
					if (o.every((e) => Math.hypot(e[0] - t[0], e[2] - t[2]) > 1.6) && o.push(t), o.length >= 16) break;
				}
				this.spawns[e.team] = o.length ? o : [[
					(t + r) / 2,
					e.floorY,
					(n + i) / 2
				]];
			}
			for (let e of [
				[
					9,
					0,
					13
				],
				[
					17,
					0,
					14
				],
				[
					26,
					0,
					12
				],
				[
					35,
					0,
					13
				],
				[
					44,
					0,
					14
				],
				[
					53,
					0,
					12
				],
				[
					13,
					0,
					26
				],
				[
					13,
					0,
					34
				],
				[
					13,
					0,
					40
				],
				[
					39,
					0,
					18
				],
				[
					39,
					0,
					26
				],
				[
					39,
					0,
					34
				],
				[
					39,
					0,
					40
				],
				[
					46,
					0,
					23
				],
				[
					53,
					0,
					22
				],
				[
					60,
					.5,
					20
				],
				[
					68,
					1,
					17
				],
				[
					76,
					1,
					22
				],
				[
					84,
					1,
					24
				],
				[
					72,
					1,
					26
				],
				[
					-4,
					0,
					3
				],
				[
					-4,
					0,
					15
				],
				[
					-4,
					0,
					30
				],
				[
					-4,
					0,
					44
				],
				[
					15,
					0,
					-4
				],
				[
					40,
					0,
					-4
				],
				[
					70,
					0,
					-4
				],
				[
					93,
					0,
					6
				],
				[
					93,
					0,
					22
				],
				[
					93,
					0,
					40
				],
				[
					25,
					0,
					45
				],
				[
					55,
					0,
					45
				],
				[
					85,
					0,
					45
				],
				[
					45,
					3.5,
					7
				],
				[
					58,
					3.5,
					3
				],
				[
					52,
					3.5,
					34
				],
				[
					32,
					0,
					5
				],
				[
					5,
					0,
					5
				],
				[
					80,
					1,
					5
				]
			]) {
				let t = this.nav.nearestIn(e[0], e[1], e[2], this.nav.mainComp, 10);
				t >= 0 && Math.hypot(this.nav.nodeX(t) - e[0], this.nav.nodeZ(t) - e[2]) < 6 && this.hotspots.push([
					this.nav.nodeX(t),
					this.nav.nodeY(t),
					this.nav.nodeZ(t)
				]);
			}
			if (this.hotspots.length < 6) for (let e = 0; e < 24; e++) {
				let e = this.nav.randomNode();
				e >= 0 && this.nav.comp[e] === this.nav.mainComp && this.hotspots.push([
					this.nav.nodeX(e),
					this.nav.nodeY(e),
					this.nav.nodeZ(e)
				]);
			}
			e.onProgress(.88, "Distribuindo as armas de paintball…"), this.decals = new Dm(this.scene), this.particles = new Om(this.scene), this.ballR = new km(this.scene, 320);
			for (let e = 0; e < 320; e++) this.balls.push({
				active: !1,
				x: 0,
				y: 0,
				z: 0,
				vx: 0,
				vy: 0,
				vz: 0,
				owner: 0,
				team: 0,
				weapon: "pistol",
				age: 0,
				px: 0,
				py: 0,
				pz: 0
			});
			this.vm = new jm(D[e.team].color), this.hud = new Nm(this.el);
			let i = new qf(0, e.playerName || "Você", e.team, !0);
			i.giveLoadout(e.loadout), this.player = i, this.actors.push(i), this.brains.push(null);
			let a = (e) => {
				let t = this.diff.id, n = t === "facil" ? [
					"rifle",
					"pistol",
					"rifle",
					"sniper",
					"pistol",
					"rifle"
				] : t === "medio" ? [
					"rifle",
					"rifle",
					"sniper",
					"rifle",
					"pistol",
					"rifle"
				] : [
					"rifle",
					"sniper",
					"rifle",
					"rifle",
					"sniper",
					"rifle"
				], r = n[e % n.length];
				return r === "pistol" ? ["pistol", "knife"] : [
					r,
					"pistol",
					"knife"
				];
			}, o = 1;
			if (e.duel) {
				let t = +(e.team === 0), n = new qf(o++, e.duel.opponentName, t, !1, "b");
				n.giveLoadout([
					"pistol",
					"rifle",
					"sniper",
					"knife"
				]), n.model = this.models.character(n.skin, D[t].color, n.weapon.id, n.name), this.buildBotGuns(n), this.scene.add(n.model.root), this.actors.push(n), this.brains.push(null), this.tags.push(this.nameTag(n)), this.timeLeft = 3600;
			} else for (let t of [0, 1]) {
				let n = [...Bm[t]].sort(() => Math.random() - .5);
				for (let r = 0; r < 6; r++) {
					let cp = !!e.coop && t === e.team && r === 0, i = new qf(o++, cp && e.coop.allyName ? e.coop.allyName : n[r], t, !1, sm[(r * 3 + t * 5) % sm.length]);
					i.coopRemote = cp;
					i.giveLoadout(a(r)), i.model = this.models.character(i.skin, D[t].color, i.weapon.id, i.name), this.buildBotGuns(i), this.scene.add(i.model.root), this.actors.push(i), this.brains.push(new Zf(i)), t === e.team && this.tags.push(this.nameTag(i)), cp && (i.tagSpr = this.tags[this.tags.length - 1]);
				}
			}
			for (let e of this.actors) this.respawn(e, !0);
			if (e.duel) for (let e of this.actors) e.armor = 0;
			this.botWorld = {
				phys: this.phys,
				nav: this.nav,
				actors: this.actors,
				time: 0,
				diff: this.diff,
				gravity: Rm,
				intel: this.intel,
				hotspots: this.hotspots,
				noise: this.noise,
				enemyBase: (e) => {
					let t = x[+(e === 0)];
					return [
						(t.area[0] + t.area[2]) / 2,
						t.floorY,
						(t.area[1] + t.area[3]) / 2
					];
				},
				tryPath: () => this.pathBudget-- > 0,
				unstick: (e) => {
					let t = this.nav, n = t.nearestIn(e.x, e.y, e.z, t.mainComp, 60);
					if (n < 0) {
						this.respawn(e, !0);
						return;
					}
					e.x = t.nodeX(n), e.y = t.nodeY(n) + .02, e.z = t.nodeZ(n), e.vx = e.vz = e.vy = 0;
				},
				fire: (e, t, n, r, i) => this.fire(e, t, n, r, !!i)
			}, this.sfx.init(), this.sfx.setVolume(e.volume), this.resize(), this.bind(), this.renderer.shadowMap.needsUpdate = !0, e.onProgress(1, "Pronto!"), this.state = "play", this.last = performance.now(), this.duelPending && this.applyDuel(this.duelPending), this.raf = requestAnimationFrame(this.loop), this.el.dataset.sceneReady = "1", window.__PB_M = this;
		}
		buildBotGuns(e) {
			let t = e.model;
			for (let n of e.weapons) {
				let e = om(n.id, 0);
				e.name = n.id, e.visible = !1, t.gun.add(e);
			}
			this.showBotGun(e);
		}
		showBotGun(e) {
			if (e.model) for (let t of e.model.gun.children) t.visible = t.name === e.weapon.id;
		}
		nameTag(e) {
			let t = document.createElement("canvas");
			t.width = 256, t.height = 48;
			let n = t.getContext("2d");
			n.font = "bold 30px Arial", n.textAlign = "center", n.lineWidth = 6, n.strokeStyle = "rgba(0,0,0,.8)", n.strokeText(e.name, 128, 34), n.fillStyle = D[e.team].paint, n.fillText(e.name, 128, 34);
			let r = new ks(t);
			r.colorSpace = Cr;
			let i = new jo(new _o({
				map: r,
				depthTest: !1,
				transparent: !0
			}));
			return i.scale.set(1.3, .25, 1), i.position.y = 2.15, i.renderOrder = 10, e.model.root.add(i), i;
		}
		respawn(e, t = !1) {
			let n = this.spawns[e.team], r = n[0], i = -1;
			for (let a = 0; a < 6; a++) {
				let a = n[Math.floor(Math.random() * n.length)], o = 99;
				for (let n of this.actors) n !== e && n.alive && (n.team !== e.team || t) && (o = Math.min(o, Math.hypot(n.x - a[0], n.z - a[2])));
				o > i && (i = o, r = a);
			}
			e.x = r[0] + (Math.random() - .5) * .2, e.y = r[1], e.z = r[2], e.vx = e.vz = e.vy = 0, e.onGround = !0, e.crouch = 0, e.hp = 100, e.armor = 100, e.alive = !0, e.protectT = t ? .5 : 2, e.refill(), e.cur = 0, e.reloadT = 0, e.fireCd = 0, e.switchT = .3, e.bloom = 0, e.yaw = x[e.team].face + (Math.random() - .5) * .4, e.pitch = 0, e.model && (e.model.root.visible = !0, e.model.gun.visible = !0, e.model.st.lastHp = 100, this.showBotGun(e));
			let a = this.brains[e.id];
			a && a.reset(), e.isPlayer && (this.killedBy = null, this.hud?.dead(!1), this.hud?.clearSplats(), this.scoped = !1, t || this.sfx.respawn(), this.vm?.set(e.weapon.id));
		}
		bind() {
			window.addEventListener("keydown", this.onKeyDown, !0), window.addEventListener("keyup", this.onKeyUp, !0), document.addEventListener("mousemove", this.onMouseMove), this.renderer.domElement.addEventListener("mousedown", this.onMouseDown), window.addEventListener("mouseup", this.onMouseUp), this.renderer.domElement.addEventListener("wheel", this.onWheel, { passive: !0 }), document.addEventListener("pointerlockchange", this.onLockChange), window.addEventListener("blur", this.onBlur), window.addEventListener("resize", this.resize), this.el.addEventListener("contextmenu", this.noCtx);
		}
		unbind() {
			window.removeEventListener("keydown", this.onKeyDown, !0), window.removeEventListener("keyup", this.onKeyUp, !0), document.removeEventListener("mousemove", this.onMouseMove), this.renderer?.domElement.removeEventListener("mousedown", this.onMouseDown), window.removeEventListener("mouseup", this.onMouseUp), this.renderer?.domElement.removeEventListener("wheel", this.onWheel), document.removeEventListener("pointerlockchange", this.onLockChange), window.removeEventListener("blur", this.onBlur), window.removeEventListener("resize", this.resize), this.el.removeEventListener("contextmenu", this.noCtx);
		}
		lock() {
			this.sfx.resume();
			let e = this.renderer.domElement;
			try {
				let t = e.requestPointerLock({ unadjustedMovement: !0 });
				t && typeof t.catch == "function" && t.catch(() => {
					try {
						e.requestPointerLock();
					} catch {}
				});
			} catch {
				try {
					e.requestPointerLock();
				} catch {}
			}
			let t = navigator.keyboard;
			document.fullscreenElement && t?.lock && t.lock([
				"KeyW",
				"KeyA",
				"KeyS",
				"KeyD",
				"ControlLeft",
				"Escape",
				"Tab",
				"KeyQ",
				"KeyE",
				"KeyR"
			]).catch(() => {});
		}
		selectSlot(e) {
			let t = this.player, n = t.weapons.map((t, n) => a[t.id].slot === e ? n : -1).filter((e) => e >= 0);
			if (!n.length) return;
			let r = n.indexOf(t.cur), i = r >= 0 ? n[(r + 1) % n.length] : n[0];
			this.switchWeapon(i);
		}
		switchWeapon(e) {
			let t = this.player;
			t.switchTo(e) && (this.vm.set(t.weapon.id), this.scoped = !1, this.sfx.click(), this.reloadTotal = 0);
		}
		nearOwn(e) {
			let t = this.player, n = x[t.team], r = e === "ammo" ? n.ammo : n.portal;
			return Math.hypot(t.x - r[0], t.z - r[1]) < (e === "ammo" ? 1.6 : 1.9) && Math.abs(t.y - n.floorY) < 1.2;
		}
		interact() {
			if (this.nearOwn("portal")) {
				this.sfx.portal(), this.exit();
				return;
			}
			this.nearOwn("ammo") && this.resupply();
		}
		resupply() {
			let e = this.player;
			e.weapons.every((e) => e.mag === a[e.id].mag && e.reserve === a[e.id].reserve) || (e.refill(), this.sfx.ammo(), this.hud.damageText("Tinta reabastecida!"));
		}
		aimDir() {
			let e = this.player, t = Math.cos(e.pitch);
			return [
				-Math.sin(e.yaw) * t,
				Math.sin(e.pitch),
				-Math.cos(e.yaw) * t
			];
		}
		fire(e, t, n, r, i = !1) {
			if (!e.canFire()) {
				e.isPlayer && e.alive && e.weapon.id !== "knife" && e.weapon.mag === 0 && e.reloadT <= 0 && this.firePressed && (e.startReload() ? (this.reloadTotal = e.reloadT, this.sfx.reload()) : this.sfx.empty());
				return;
			}
			let s = e.weapon, c = a[s.id];
			if (e.protectT = 0, s.id === "knife") {
				e.heavy = i, e.fireCd = i ? o.interval : c.interval, e.isPlayer && this.vm.slash(i), this.sfx.knife(e.isPlayer ? void 0 : e.x, e.y, e.z);
				let n = null, a = 99;
				for (let i of this.actors) {
					if (i.team === e.team || !i.alive) continue;
					let o = i.x - e.x, s = i.z - e.z, l = Math.hypot(o, s);
					l > c.range || Math.abs(i.y - e.y) > 1.4 || (o * t + s * r) / (l || 1) < .55 || this.phys.lineOfSight(e.x, e.eyeY - .3, e.z, i.x, i.y + 1.1, i.z) && l < a && (a = l, n = i);
				}
				if (n) {
					let a = -Math.sin(n.yaw), o = -Math.cos(n.yaw), s = a * t + o * r > .5, c = u("knife", "body", i) * (s ? 2 : 1);
					this.damage(n, e, "knife", "body", c, n.x, n.y + 1.1, n.z);
				}
				return;
			}
			s.mag--, e.fireCd = c.interval;
			let l = Math.hypot(e.vx, e.vz), d = s.id === "sniper" ? e.isPlayer ? this.scoped : l < 1 : !1, f = (d ? c.scopedSpread ?? c.spread : c.spread) + e.bloom;
			f += (d ? c.moveSpread * .4 : c.moveSpread) * Math.min(1, l / c.moveSpeed), e.onGround || (f += 4), e.crouch > .5 && (f *= .65), e.isPlayer && s.id === "rifle" && this.aimHeld && (f *= .7), e.bloom = Math.min(c.bloomMax, e.bloom + c.bloomPerShot);
			let p = f * Im * Math.sqrt(Math.random()), m = Math.random() * Math.PI * 2, h = Math.abs(n) < .99 ? 0 : 1, g = +(Math.abs(n) < .99), _ = n * 0 - r * g, v = r * h - t * 0, y = t * g - n * h, b = Math.hypot(_, v, y) || 1;
			_ /= b, v /= b, y /= b;
			let x = v * r - y * n, S = y * t - _ * r, C = _ * n - v * t, w = Math.tan(p), T = Math.cos(m) * w, E = Math.sin(m) * w, D = t + _ * T + x * E, O = n + v * T + S * E, k = r + y * T + C * E, A = Math.hypot(D, O, k);
			D /= A, O /= A, k /= A;
			let ee = e.x, te = e.eyeY, j = e.z, M = this.balls.find((e) => !e.active);
			M && (M.active = !0, M.owner = e.id, M.team = e.team, M.weapon = s.id, M.age = 0, M.x = ee, M.y = te, M.z = j, M.vx = D * c.speed, M.vy = O * c.speed, M.vz = k * c.speed, this.stepBall(M, .45 / c.speed)), this.noise.push({
				x: e.x,
				z: e.z,
				t: this.time,
				team: e.team
			}), this.noise.length > 30 && this.noise.shift(), e.isPlayer ? (this.sfx.shot(s.id), this.vm.fire(), e.pitch = Math.min(1.45, e.pitch + c.recoil * Im * (.6 + Math.random() * .5)), e.yaw += (Math.random() - .5) * c.recoil * Im * .5, s.id === "sniper" && (this.scoped = !1), s.mag === 0 && s.reserve > 0 && (e.startReload(), this.reloadTotal = e.reloadT, this.sfx.reload())) : (this.sfx.shot(s.id, e.x, e.eyeY, e.z), s.mag === 0 && e.startReload());
		}
		stepBall(e, t) {
			let n = e.x + e.vx * t, r = e.y + e.vy * t - .5 * Rm * t * t, i = e.z + e.vz * t;
			e.vy -= Rm * t;
			let a = n - e.x, o = r - e.y, s = i - e.z, c = Math.hypot(a, o, s);
			if (c < 1e-6) return;
			let l = a / c, d = o / c, f = s / c, p = this.tmpHit, m = this.phys.raycast(e.x, e.y, e.z, l, d, f, c, p), h = null, g = Infinity, _ = "body", v = { zone: "body" };
			for (let t of this.actors) {
				if (!t.alive || t.team === e.team || t.id === e.owner || Math.abs(t.x - e.x) > c + 1.5 || Math.abs(t.z - e.z) > c + 1.5) continue;
				let a = t.hitTest(e.x, e.y, e.z, n, r, i, v);
				a >= 0 && a * c < g && (g = a * c, h = t, _ = v.zone);
			}
			if (h && g < m) {
				let t = e.x + l * g, n = e.y + d * g, r = e.z + f * g;
				e.active = !1;
				let i = this.actors[e.owner];
				this.damage(h, i, e.weapon, _, u(e.weapon, _), t, n, r, l, f), this.particles.burst(t, n, r, -l, .3, -f, this.paintColors[e.team], 12, 2.5);
				return;
			}
			if (m < Infinity) {
				let t = e.x + l * m, n = e.y + d * m, r = e.z + f * m;
				e.active = !1;
				let i = e.weapon === "sniper" ? 1.4 : 1;
				this.decals.add(t, n, r, p.nx, p.ny, p.nz, this.paintColors[e.team], (.26 + Math.random() * .16) * i, this.time), this.particles.burst(t, n, r, p.nx, p.ny, p.nz, this.paintColors[e.team], 8, 2.2), Math.hypot(t - this.player.x, r - this.player.z) < 30 && this.sfx.splat(t, n, r);
				return;
			}
			e.x = n, e.y = r, e.z = i;
		}
		damage(e, t, n, r, i, o, s, c, u = 0, d = 0) {
			if (!e.alive) return;
			if (e.coopRemote && this.coopLive()) return;
			if (this.o.duel) {
				if (t.isPlayer && !e.isPlayer) {
					if (e.protectT > 0) return;
					this.o.duel.onHit(n, r, n === "knife" && t.heavy), this.hud.hitmarker(r === "head"), this.sfx.hitMarker(r === "head");
				}
				return;
			}
			let f = D[t.team].paint;
			if (e.protectT > 0) {
				e.isPlayer && this.hud.splat(f);
				return;
			}
			e.isPlayer && (i *= this.diff.dmgTakenMul);
			let p = a[n], m = l(e, i, r, p.armorAbsorb), h = e.hp - m.hp;
			if (e.hp = m.hp, e.armor = m.armor, e.lastAttacker = t.id, e.lastHitT = this.time, e.isPlayer) {
				this.hud.splat(f, r === "head"), this.sfx.hitPlayer();
				let n = Math.atan2(t.x - e.x, t.z - e.z) - Math.atan2(-Math.sin(e.yaw), -Math.cos(e.yaw));
				this.hud.damageDir(-n), this.hud.damageText(`-${Math.round(h)} HP${r === "head" ? " (cabeça)" : ""} · ${t.name}`);
			}
			t.isPlayer && (this.hud.hitmarker(r === "head"), this.sfx.hitMarker(r === "head")), e.hp <= 0 && this.kill(e, t, n, r === "head");
		}
		kill(e, t, n, r) {
			if (e.alive = !1, e.deaths++, e.respawnT = 5, e.deadT = 0, e.hp = 0, t.kills++, t.score += r ? 150 : 100, r && t.headshots++, this.teamScore[t.team]++, this.hud.feed(t.name, t.team, e.name, e.team, n, r, t.isPlayer || e.isPlayer), this.decals.add(e.x, e.y + .01, e.z, 0, 1, 0, this.paintColors[t.team], .8, this.time), t.isPlayer) {
				this.o.onKill?.(n);
				let t = this.time;
				this.streak = t - this.lastKillT < 4 ? this.streak + 1 : 1, this.lastKillT = t, this.hud.killMsg(r ? "HEADSHOT" : [
					"",
					"ELIMINAÇÃO",
					"DOUBLE KILL",
					"TRIPLE KILL",
					"MULTI KILL",
					"ULTRA KILL"
				][Math.min(5, this.streak)], r, `+${r ? 150 : 100} pontos · ${e.name}`), this.sfx.kill(r);
			}
			e.isPlayer && (this.killedBy = {
				name: t.name,
				weapon: n,
				head: r,
				x: t.x,
				z: t.z
			}, this.scoped = !1, this.streak = 0), this.teamScore[t.team] >= 40 && this.endMatch();
		}
		adaptResolution(e) {
			if (this.prT += e, this.prT < 2) return;
			this.prT = 0;
			let t = Math.min(window.devicePixelRatio || 1, this.o.quality === "alta" ? 2 : this.o.quality === "media" ? 1.25 : .85), n = this.pr;
			this.frameMs > 24 ? n = Math.max(.55, n - .15) : this.frameMs < 14 && (n = Math.min(t, n + .1)), Math.abs(n - this.pr) > .01 && (this.pr = n, this.renderer.setPixelRatio(n), this.resize());
		}
		update(e) {
			if (this.time += e, this.botWorld.time = this.time, this.timeLeft -= e, this.timeLeft <= 0) {
				this.timeLeft = 0, this.endMatch();
				return;
			}
			this.pathBudget = 3;
			let t = this.player;
			for (let t of this.actors) t.tick(e);
			this.updatePlayer(e);
			for (let n = 1; n < this.actors.length; n++) {
				let r = this.actors[n];
				if (this.o.duel) {
					let t = this.duelTarget;
					if (t) {
						let n = Math.min(1, e * 14);
						r.x += (t.x - r.x) * n, r.y += (t.y - r.y) * n, r.z += (t.z - r.z) * n, r.yaw = t.yaw, r.pitch = t.pitch, r.crouch = t.crouch, r.fireCd = t.fireCd || 0, r.reloadT = t.reload ? .1 : 0, r.vx = (t.x - r.x) / Math.max(e, .01), r.vz = (t.z - r.z) / Math.max(e, .01);
						let i = r.weapons.findIndex((e) => e.id === t.weapon);
						i >= 0 && i !== r.cur && (r.cur = i, this.showBotGun(r));
					}
					continue;
				}
				if (r.coopRemote && this.coopLive()) {
					let t = this.coopTarget;
					{
						let n = Math.min(1, e * 12);
						r.x += (t.x - r.x) * n, r.y += (t.y - r.y) * n, r.z += (t.z - r.z) * n, r.yaw = t.yaw, r.pitch = t.pitch, r.crouch = t.crouch, r.fireCd = t.fireCd || 0, r.reloadT = t.reload ? .1 : 0, r.vx = (t.x - r.x) / Math.max(e, .01), r.vz = (t.z - r.z) / Math.max(e, .01), r.alive = t.alive !== !1, r.hp = r.alive ? 100 : 0, r.alive || (r.respawnT = 3);
						let i = r.weapons.findIndex((e) => e.id === t.weapon);
						i >= 0 && i !== r.cur && (r.cur = i, this.showBotGun(r));
					}
					continue;
				}
				if (!r.alive) {
					r.deadT += e, r.respawnT -= e, r.respawnT <= 0 && this.respawn(r);
					continue;
				}
				this.brains[n].update(e, this.botWorld), r.y, this.phys.step(r, r.vx * e, r.vz * e, e, .3, r.height, Lm);
				let i = Math.hypot(r.vx, r.vz);
				r.onGround && i > 2.6 && (r.stepT -= e, r.stepT <= 0 && (r.stepT = .38, Math.hypot(r.x - t.x, r.z - t.z) < 24 && this.sfx.step(r.x, r.y, r.z, 1.4), this.noise.push({
					x: r.x,
					z: r.z,
					t: this.time,
					team: r.team
				}), this.noise.length > 30 && this.noise.shift()));
			}
			for (let t of this.balls) if (t.active) {
				if (t.age += e, t.age > 2.6 || t.y < -2) {
					t.active = !1;
					continue;
				}
				this.stepBall(t, e);
			}
			if (!t.alive) {
				t.deadT += e, t.respawnT -= e;
				let n = this.killedBy;
				this.hud.dead(!0, n?.name ?? "", n?.weapon ?? "pistol", Math.max(0, t.respawnT), n?.head ?? !1), t.respawnT <= 0 && !this.o.duel && this.respawn(t);
			}
			this.o.coop && (this.coopNetT = (this.coopNetT || 0) - e, this.coopNetT <= 0 && (this.coopNetT = .1, this.o.coop.onState({ x: t.x, y: t.y, z: t.z, yaw: t.yaw, pitch: t.pitch, crouch: t.crouch, weapon: t.weapon.id, alive: t.alive, fireCd: t.fireCd, reload: t.reloadT > 0, kills: t.kills || 0, map: this.o.map, team: t.team }))), this.o.duel && (this.duelNetT -= e, this.duelNetT <= 0 && (this.duelNetT = .08, this.o.duel.onState({
				id: this.o.duel.id,
				x: t.x,
				y: t.y,
				z: t.z,
				yaw: t.yaw,
				pitch: t.pitch,
				crouch: t.crouch,
				weapon: t.weapon.id,
				alive: t.alive,
				fireCd: t.fireCd,
				reload: t.reloadT > 0
			})));
		}
		coopLive() {
			return !!this.coopTarget && performance.now() - (this.coopAt || 0) < 3e3;
		}
		updateCoopRemote(e) {
			if (!this.o.coop) return;
			let t = this.actors.find((e) => e.coopRemote);
			if (!t) return;
			if (!this.coopLive() || e.map && e.map !== this.o.map) {
				if (e.map && e.map !== this.o.map) return;
				t.kills = e.kills || 0;
			}
			this.coopTarget = e, this.coopAt = performance.now();
			if (e.nick && t.name !== e.nick && t.model) {
				t.name = e.nick;
				try { t.tagSpr && t.tagSpr.removeFromParent(); let n = this.nameTag(t), r = this.tags.indexOf(t.tagSpr); r >= 0 ? this.tags[r] = n : this.tags.push(n), t.tagSpr = n; } catch (e) {}
			}
			let n = Math.max(0, (e.kills || 0) - (t.kills || 0));
			n > 0 && this.teamScore && (this.teamScore[t.team] += n), t.kills = e.kills || 0, t.score = t.kills * 100;
		}
		updateDuelRemote(e) {
			if (!this.o.duel || e.id !== this.o.duel.id) return;
			this.duelTarget = e;
			let t = this.actors[1];
			t && !this.duelPending && (t.alive = e.alive);
		}
		applyDuel(e) {
			if (!this.o.duel || e.id !== this.o.duel.id || (this.duelPending = e, !this.player || this.actors.length < 2)) return;
			let t = e.host_id === this.o.duel.selfId, n = t ? e.host_hp : e.guest_hp, r = t ? e.guest_hp : e.host_hp, i = t ? e.host_respawn : e.guest_respawn, a = t ? e.guest_respawn : e.host_respawn, o = t ? e.host_kills : e.guest_kills, s = t ? e.guest_kills : e.host_kills, c = (e, t, n, r) => {
				let i = e.alive;
				if (e.hp = t, e.armor = 0, e.kills = r, e.score = r * 100, t <= 0 && i) {
					e.alive = !1, e.deadT = 0, e.deaths++, e.respawnT = n ? Math.max(0, (Date.parse(n) - Date.now()) / 1e3) : 5;
					let t = e.isPlayer ? this.actors[1] : this.player;
					e.isPlayer && (this.killedBy = {
						name: t.name,
						weapon: "pistol",
						head: !1,
						x: t.x,
						z: t.z
					}, this.streak = 0), this.hud.feed(t.name, t.team, e.name, e.team, "pistol", !1, !0);
				}
				t > 0 && !e.alive && this.respawn(e);
			};
			c(this.player, n, i, o), c(this.actors[1], r, a, s), this.teamScore = [e.host_kills, e.guest_kills], e.status === "finished" && this.endMatch(), e.status === "cancelled" && this.exit();
		}
		updatePlayer(e) {
			let t = this.player;
			if (!t.alive) {
				this.mdx = this.mdy = 0;
				return;
			}
			let n = t.def, r = this.scoped || t.weapon.id === "rifle" && this.aimHeld ? n.zoom : 1, i = .0022 * this.o.sens * (r < 1 ? Math.max(.35, r * 1.2) : 1);
			this.lookDX = this.mdx, this.lookDY = this.mdy, t.yaw -= this.mdx * i, t.pitch = Math.max(-1.5, Math.min(1.5, t.pitch - this.mdy * i)), this.mdx = this.mdy = 0;
			let a = this.keys, o = a.has("ControlLeft") || a.has("ControlRight") || a.has("KeyC"), s = +!!o;
			!o && t.crouch > .05 && this.phys.blocked(t.x, t.y + .05, t.z, .28, 1.78) && (s = t.crouch), t.crouch += (s - t.crouch) * Math.min(1, e * 10);
			let c = a.has("ShiftLeft") || a.has("ShiftRight"), l = (a.has("KeyW") || a.has("ArrowUp") ? 1 : 0) - (a.has("KeyS") || a.has("ArrowDown") ? 1 : 0), u = (a.has("KeyD") || a.has("ArrowRight") ? 1 : 0) - (a.has("KeyA") || a.has("ArrowLeft") ? 1 : 0), d = -Math.sin(t.yaw), f = -Math.cos(t.yaw), p = Math.cos(t.yaw), m = -Math.sin(t.yaw), h = d * l + p * u, g = f * l + m * u, _ = Math.hypot(h, g), v = n.moveSpeed * (c ? .5 : 1) * (t.crouch > .5 ? .45 : 1) * (this.scoped ? .55 : 1);
			t.reloadT > 0 && (v *= .9), _ > 0 ? (h = h / _ * v, g = g / _ * v) : (h = 0, g = 0);
			let y = t.onGround ? 12 : 2.2;
			t.vx += (h - t.vx) * Math.min(1, e * y), t.vz += (g - t.vz) * Math.min(1, e * y);
			let b = t.y;
			this.phys.step(t, t.vx * e, t.vz * e, e, .3, t.height, Lm), t.onGround && t.y > b + .05 && (this.eyeSmooth -= t.y - b), this.eyeSmooth *= Math.exp(-e * 14);
			let S = Math.hypot(t.vx, t.vz);
			t.onGround && S > 2.4 && !c && t.crouch < .5 && (t.stepT -= e, t.stepT <= 0 && (t.stepT = .36, this.sfx.step(t.x, t.y, t.z, .8), this.noise.push({
				x: t.x,
				z: t.z,
				t: this.time,
				team: t.team
			}), this.noise.length > 30 && this.noise.shift()));
			let C = n.auto;
			this.fireHeld && (C || this.firePressed) && (t.weapon.id === "knife" ? (this.firePressed || t.canFire()) && this.fire(t, ...this.aimDir(), !1) : this.fire(t, ...this.aimDir())), this.firePressed = !1, t.reloadT > 0 && this.scoped && (this.scoped = !1), this.nearOwn("ammo") && Math.hypot(t.x - x[t.team].ammo[0], t.z - x[t.team].ammo[1]) < 1.15 && this.resupply();
			let w = this.sfx.listener;
			w.x = t.x, w.y = t.eyeY, w.z = t.z, w.yaw = t.yaw;
		}
		animateBots(e) {
			let t = this.player;
			for (let n = 1; n < this.actors.length; n++) {
				let r = this.actors[n], i = r.model;
				if (!i) continue;
				i.root.position.set(r.x, r.y, r.z);
				let a = Math.hypot(r.x - t.x, r.z - t.z);
				if (!r.alive) {
					i.root.visible = r.deadT < 2.6, i.gun.visible = !1, i.root.visible && im(i, this.animIn(r), e, !1);
					continue;
				}
				i.root.visible = r.protectT > 0 ? Math.floor(this.time * 10) % 2 == 0 : !0, i.root.userData.w !== r.weapon.id && (i.root.userData.w = r.weapon.id, this.showBotGun(r)), im(i, this.animIn(r), e, a > 28), am(i, r.yaw, r.pitch, r.weapon.id === "knife");
			}
		}
		animIn(e) {
			return {
				pistol: e.weapon.id === "pistol",
				speed: Math.hypot(e.vx, e.vz),
				crouch: e.crouch,
				pitch: e.pitch,
				yaw: e.yaw,
				alive: e.alive,
				deadT: e.deadT,
				knife: e.weapon.id === "knife",
				fireCd: e.fireCd,
				hp: e.hp,
				reload: e.reloadT > 0,
				onGround: e.onGround
			};
		}
		render(e) {
			let t = this.player;
			this.animateBots(e), this.decals.update(this.time), this.particles.update(this.state === "play" ? e : 0), this.ballR.draw(this.balls, this.paintColors), this.arena.update(this.time);
			let n = this.camera;
			if (t.alive) n.position.set(t.x, t.eyeY + this.eyeSmooth, t.z), n.rotation.set(t.pitch, t.yaw, 0);
			else {
				let r = Math.min(1, t.deadT / .6);
				if (n.position.set(t.x, t.y + 1.6 - r * 1.2, t.z), this.killedBy) {
					let n = Math.atan2(-(this.killedBy.x - t.x), -(this.killedBy.z - t.z)) - t.yaw;
					for (; n > Math.PI;) n -= Math.PI * 2;
					for (; n < -Math.PI;) n += Math.PI * 2;
					t.yaw += n * Math.min(1, e * 3);
				}
				n.rotation.set(-.15, t.yaw, r * .35);
			}
			let r = t.def, i = this.scoped && t.alive || t.alive && t.weapon.id === "rifle" && this.aimHeld ? r.zoom : 1, o = zm * i;
			Math.abs(n.fov - o) > .05 && (n.fov += (o - n.fov) * Math.min(1, e * 18), Math.abs(n.fov - o) < .1 && (n.fov = o), n.updateProjectionMatrix()), this.hud.vitals(t.hp, t.armor), this.hud.weapon(t.weapons.map((e) => ({
				id: e.id,
				slot: a[e.id].slot
			})), t.weapon.id, t.weapon.mag, t.weapon.reserve, t.reloadT > 0), this.hud.score(this.teamScore[0], this.teamScore[1], this.timeLeft, this.o.duel ? 15 : 40);
			let s = Math.hypot(t.vx, t.vz), c = (r.spread + t.bloom + r.moveSpread * Math.min(1, s / r.moveSpeed) + (t.onGround ? 0 : 4)) * (t.crouch > .5 ? .65 : 1), l = Math.max(3, Math.tan(c * Im) / Math.tan(n.fov * Im / 2) * (this.renderer.domElement.clientHeight / 2));
			if (this.hud.crosshair(t.weapon.id === "knife" ? 4 : l, t.alive && !this.scoped && t.weapon.id !== "sniper"), this.hud.scope(this.scoped && t.alive), this.hud.protect(t.alive && t.protectT > 0 && this.time > 1), t.alive) {
				let e = null;
				this.nearOwn("portal") ? e = "<kbd>E</kbd> Sair do Paintball do Loyola (voltar ao laboratório)" : this.nearOwn("ammo") ? e = "<kbd>E</kbd> Reabastecer tinta" : this.aimName && (e = `<span style="color:#ff8a7a">${this.aimName}</span>`), this.hud.prompt(e);
			} else this.hud.prompt(null);
			this.boardT -= e;
			let u = this.boardHeld || this.state === "ended";
			(u !== this.boardShown || u && this.boardT <= 0) && (this.boardShown = u, this.boardT = .3, this.hud.board(u, this.boardRows(), this.state === "ended" ? "FIM DE PARTIDA" : this.o.duel ? "X1 ONLINE · PRIMEIRO A 15 ABATES" : `${this.diff.label.toUpperCase()} · MATA-MATA EM EQUIPE`)), Math.floor(this.time * 10) !== Math.floor((this.time - e) * 10) && (this.aimName = this.findAimName()), this.vm.update(e, {
				speed: s,
				onGround: t.onGround,
				reload: t.reloadT,
				reloadTotal: this.reloadTotal || t.def.reload,
				switchT: t.switchT,
				aiming: this.aimHeld && t.weapon.id === "rifle",
				crouch: t.crouch,
				lookDX: this.lookDX,
				lookDY: this.lookDY
			}), this.lookDX = this.lookDY = 0;
			let d = this.renderer;
			d.clear(), d.render(this.scene, n), t.alive && !this.scoped && (d.clearDepth(), d.render(this.vm.scene, this.vm.camera));
		}
		findAimName() {
			let e = this.player;
			if (!e.alive) return "";
			let [t, n, r] = this.aimDir(), i = "", a = 999;
			for (let o of this.actors) {
				if (o.team === e.team || !o.alive) continue;
				let s = o.x - e.x, c = o.y + 1.2 - e.eyeY, l = o.z - e.z, u = Math.hypot(s, c, l);
				u > 60 || (s * t + c * n + l * r) / u < Math.cos(Math.atan(.5 / u)) || this.phys.lineOfSight(e.x, e.eyeY, e.z, o.x, o.y + 1.2, o.z) && u < a && (a = u, i = o.name);
			}
			return i;
		}
		boardRows() {
			return this.actors.map((e) => ({
				name: e.isPlayer ? `${e.name} (você)` : e.name,
				team: e.team,
				kills: e.kills,
				deaths: e.deaths,
				score: e.score,
				me: e.isPlayer,
				alive: e.alive,
				hs: e.headshots
			}));
		}
		openMenu() {
			if (this.menuEl || this.state !== "play") return;
			this.state = "menu", this.keys.clear(), this.fireHeld = !1, this.aimHeld = !1;
			let e = this.menuEl = document.createElement("div");
			e.className = "pb-menu", e.innerHTML = `<div class="pb-panel"><h3>Pausa · Paintball do Loyola</h3><div class="pb-pad pb-stack">
      <button class="pb-btn go" data-a="resume">Continuar</button>
      <label>Sensibilidade <input type="range" min="0.2" max="3" step="0.05" value="${this.o.sens}" data-s="sens"><span>${this.o.sens.toFixed(2)}</span></label>
      <label>Volume <input type="range" min="0" max="1" step="0.05" value="${this.o.volume}" data-s="vol"><span>${Math.round(this.o.volume * 100)}%</span></label>
      <div class="pb-row3"><button class="pb-btn dark" data-a="fs">Tela cheia</button><button class="pb-btn dark" data-a="lobby">Lobby</button><button class="pb-btn shop" data-a="exit">Laboratório</button></div>
      <div class="pb-note">Dica: em tela cheia o atalho Ctrl+W do navegador fica bloqueado. Fora dela, use <b>C</b> para agachar.</div>
    </div></div>`, e.addEventListener("click", (e) => {
				let t = e.target.closest("button");
				if (!t) return;
				let n = t.dataset.a;
				n === "resume" && this.closeMenu(), n === "fs" && (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.().catch(() => {})), n === "lobby" && this.o.onLobby(), n === "exit" && this.exit();
			}), e.addEventListener("input", (e) => {
				let t = e.target;
				t.dataset.s === "sens" && (this.o.sens = Number(t.value), t.nextElementSibling.textContent = this.o.sens.toFixed(2)), t.dataset.s === "vol" && (this.o.volume = Number(t.value), this.sfx.setVolume(this.o.volume), t.nextElementSibling.textContent = Math.round(this.o.volume * 100) + "%"), this.o.onSettings({
					sens: this.o.sens,
					volume: this.o.volume
				});
			}), this.el.appendChild(e);
		}
		closeMenu() {
			this.menuEl?.remove(), this.menuEl = null, this.state === "menu" && (this.state = "play"), this.last = performance.now(), this.lock();
		}
		endMatch() {
			if (this.state === "ended") return;
			this.state = "ended", document.pointerLockElement && document.exitPointerLock();
			let e = this.player, [t, n] = this.teamScore, r = t === n, i = !r && (e.team === 0 && t > n || e.team === 1 && n > t), a = (performance.now() - this.startedAt) / 6e4;
			this.o.onEnd({
				won: i,
				draw: r,
				kills: e.kills,
				deaths: e.deaths,
				headshots: e.headshots,
				score: [t, n],
				minutes: a
			});
		}
		showEnd(e, t) {
			let n = document.createElement("div");
			n.className = "pb-end", n.innerHTML = e, n.addEventListener("click", (e) => {
				let n = e.target.closest("button");
				n?.dataset.a && t(n.dataset.a);
			}), this.el.appendChild(n);
		}
		sim(e) {
			for (let t = 0; t < e; t += 1 / 30) this.update(1 / 30);
		}
		exit() {
			this.o.onExit();
		}
		dispose() {
			if (!this.disposed) {
				this.disposed = !0, cancelAnimationFrame(this.raf), this.unbind(), document.pointerLockElement && document.exitPointerLock();
				try {
					navigator.keyboard?.unlock?.();
				} catch {}
				this.arena?.dispose(), this.decals?.dispose(), this.particles?.dispose(), this.ballR?.dispose(), this.vm?.dispose();
				for (let e of this.actors) e.model && e.model.root.traverse((e) => {
					let t = e;
					if (t.isMesh || e.isSprite) {
						t.geometry?.dispose();
						let e = t.material;
						(Array.isArray(e) ? e : [e]).forEach((e) => {
							e.map?.dispose?.(), e.dispose();
						});
					}
				});
				this.models.dispose(), this.sfx.dispose(), this.renderer?.dispose(), this.renderer?.forceContextLoss(), this.el.remove();
			}
		}
	};
}));
h(), c(), de();
var Wm = !1;
function Gm() {
	let e = new URL(import.meta.url);
	return e.origin + e.pathname.replace(/[^/]*$/, "");
}
function Km(e, t) {
	if (Wm) return;
	if (Wm = !0, e.pause(), !document.getElementById("pb-style")) {
		let e = document.createElement("style");
		e.id = "pb-style", e.textContent = r, document.head.appendChild(e);
	}
	let n = document.createElement("div");
	n.id = "pb-root", document.body.appendChild(n);
	let i = e.name() || "Aluno", o = le(i), s = new ue();
	s.init(), s.setVolume(o.volume), s.portal();
	let c = null, l = null, u = window;
	u.__PB_DUEL_REMOTE = (e) => l?.updateDuelRemote(e), u.__PB_COOP_REMOTE = (e) => l?.updateCoopRemote(e), u.__PB_DUEL_UPDATE = (e) => l?.applyDuel(e);
	let m = () => {
		o.missions = p(o.stats), P(i, o);
	}, h = (e) => {
		l && (e.preventDefault(), e.returnValue = "");
	};
	window.addEventListener("beforeunload", h);
	let g = (e) => {
		!l && e.code === "Escape" && (e.stopPropagation(), y());
	};
	window.addEventListener("keydown", g, !0);
	let _ = () => {
		l?.dispose(), l = null, n.innerHTML = "", document.fullscreenElement && document.exitFullscreen().catch(() => {}), c = new oe(n, {
			save: o,
			name: i,
			xp: () => e.xp(),
			click: () => s.click(),
			persist: m,
			buy: (t) => {
				let n = d(o.owned, t, e.xp()), r = a[t];
				return n.ok ? r.price > 0 && !e.spendXp(r.price) ? (s.bad(), {
					ok: !1,
					msg: "Não foi possível descontar o XP."
				}) : (o.owned.push(t), o.spent += r.price, t === "sniper" && !o.owned.includes("rifle") && (o.primary = "sniper"), t === "rifle" && (o.primary = "rifle"), m(), s.good(), {
					ok: !0,
					msg: r.price ? `Você comprou a ${r.name} por ${r.price.toLocaleString("pt-BR")} XP!` : `Você pegou a ${r.name}! Ela fica no slot 2.`
				}) : (s.bad(), {
					ok: !1,
					msg: n.reason === "owned" ? `Você já tem a ${r.name}. Só é possível adquirir uma.` : `XP insuficiente: a ${r.name} custa ${r.price.toLocaleString("pt-BR")} XP e você tem ${Math.floor(e.xp()).toLocaleString("pt-BR")} XP.`
				});
			},
			enter: () => void v(),
			leave: () => y()
		});
	}, v = async () => {
		c?.dispose(), c = null, n.innerHTML = "<div class=\"pb-loading\"><div class=\"ring\"></div><div class=\"lt\">Teletransportando…</div><div class=\"lb\"><b></b></div><div class=\"pb-note\" data-l></div></div>";
		let r = n.querySelector(".lb b"), a = n.querySelector("[data-l]");
		if (o.fullscreen && !document.fullscreenElement) try {
			await document.documentElement.requestFullscreen();
		} catch {}
		try {
			let { Match: s } = await Promise.resolve().then(() => (Um(), Fm)), c = new s(n, {
				base: Gm(),
				team: t?.team ?? (!t && window.__PB_COOP_OPTS && window.__PB_COOP_OPTS.team != null ? window.__PB_COOP_OPTS.team : o.team),
				difficulty: o.difficulty,
				map: t?.map ?? (!t && window.__PB_COOP_OPTS && window.__PB_COOP_OPTS.map) ?? o.map ?? "v1",
				coop: !t && window.__PB_COOP_OPTS ? window.__PB_COOP_OPTS : void 0,
				loadout: t ? [
					"pistol",
					"rifle",
					"sniper",
					"knife"
				] : ae(o),
				playerName: i,
				sens: o.sens,
				volume: o.volume,
				quality: o.quality,
				duel: t ? {
					id: t.id,
					selfId: t.selfId,
					opponentName: t.opponentName,
					onState: t.onState,
					onHit: t.onHit
				} : void 0,
				onProgress: (e, t) => {
					r.style.width = `${Math.round(e * 100)}%`, a.textContent = t;
				},
				onExit: () => y(),
				onLobby: () => _(),
				onSettings: (e) => {
					o.sens = e.sens, o.volume = e.volume, m();
				},
				onKill: (e) => {
					o.stats.wk = o.stats.wk || {}, o.stats.wk[e] = (o.stats.wk[e] || 0) + 1, m();
				},
				onEnd: (n) => {
					let r = t ? n.won ? 100 : 0 : f(n.kills, n.won, n.minutes);
					o.stats.kills += n.kills, o.stats.deaths += n.deaths, o.stats.headshots += n.headshots, o.stats.matches++, n.won && o.stats.wins++, t || (o.stats.xp += r), m(), !t && r > 0 && e.addXp(r);
					let i = n.draw ? "EMPATE" : n.won ? "VITÓRIA!" : "DERROTA";
					t ? (c.showEnd(`<div class="pb-panel"><h3>X1 encerrado · ${n.score[0]} × ${n.score[1]}</h3><div class="pb-pad"><div class="res ${n.won ? "win" : "lose"}">${i}</div><p>${n.won ? "Você alcançou 15 abates e ganhou 100 XP." : "Seu adversário alcançou 15 abates primeiro."}</p><p>Voltando ao lugar onde você estava no colégio…</p><button class="pb-btn go" data-a="exit">Voltar agora</button></div></div>`, () => y()), setTimeout(() => {
						l === c && y();
					}, 5e3)) : c.showEnd(`<div class="pb-panel"><h3>Fim de partida · ${n.score[0]} × ${n.score[1]}</h3><div class="pb-pad">
            <div class="res ${n.won ? "win" : n.draw ? "" : "lose"}">${i}</div>
            <div class="pb-statgrid"><div><b>${n.kills}</b><span>Abates</span></div><div><b>${n.deaths}</b><span>Mortes</span></div><div><b>${n.headshots}</b><span>Headshots</span></div><div><b style="color:#ffd166">+${r}</b><span>XP ganho</span></div></div>
            <div class="pb-row3"><button class="pb-btn go" data-a="again">Jogar de novo</button><button class="pb-btn dark" data-a="lobby">Lobby do portal</button><button class="pb-btn shop" data-a="exit">Laboratório</button></div></div></div>`, (e) => {
						e === "again" ? v() : e === "lobby" ? _() : y();
					});
				}
			});
			l = c, await c.init(), n.querySelector(".pb-loading")?.remove(), c.lock(), window.__pb = location.search.includes("pbdebug") ? c : void 0;
		} catch (e) {
			console.error("[Paintball do Loyola]", e), l?.dispose(), l = null, _(), alert("Não foi possível abrir o Paintball do Loyola: " + (e instanceof Error ? e.message : String(e)));
		}
	}, y = () => {
		let r = !!t && !!l && l.state !== "ended";
		l?.dispose(), l = null, c?.dispose(), c = null, window.removeEventListener("beforeunload", h), window.removeEventListener("keydown", g, !0), document.fullscreenElement && document.exitFullscreen().catch(() => {}), s.dispose(), n.remove(), delete u.__PB_DUEL_REMOTE, delete u.__PB_DUEL_UPDATE, delete u.__PB_COOP_REMOTE, window.__PB_COOP_LEAVE && window.__PB_COOP_LEAVE(), Wm = !1, e.resume(), r && t?.onLeave(), t && e.duelEnd?.();
	};
	t ? v() : _();
}
function qm(e) {
	return le(e).spent || 0;
}
//#endregion
// v9: prévia isolada das armas (usada só para conferência visual: /pb/paintball.js -> preview(canvas, ids))
function PBP(canvas, ids) {
	Mm();
	var r = new wf({ canvas: canvas, antialias: !0, preserveDrawingBuffer: !0 }), sc0 = new po(), cam = new no(30, canvas.width / canvas.height, .01, 20);
	r.setSize(canvas.width, canvas.height, !1); sc0.background = new q("#8b96a3");
	sc0.add(new Rc("#ffffff", "#555", 1.6)); var d = new Qc("#fff", 1.3); d.position.set(1, 2, 1); sc0.add(d);
	(ids || ["pistol", "rifle", "sniper", "knife"]).forEach(function (id, i) { var g = om(id, 1); g.position.set(0, .45 - i * .3, 0); g.rotation.y = -Math.PI / 2 + .35; g.rotation.x = .12; sc0.add(g); });
	cam.position.set(0, 0, 2.4); cam.lookAt(0, 0, 0); r.render(sc0, cam); return r;
}
export { Km as open, qm as spent, PBP as preview };
