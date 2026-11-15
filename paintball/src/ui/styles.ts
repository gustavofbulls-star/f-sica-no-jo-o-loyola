// All Paintball do Loyola styles, scoped under #pb-root so nothing leaks into the school game.
export const CSS = `
#pb-root{position:fixed;inset:0;z-index:2147483000;font-family:"PT Sans Narrow","Outfit",Arial,sans-serif;color:#e9edf2;user-select:none;-webkit-user-select:none;
 --pb-bg:#0b0e12;--pb-panel:rgba(16,20,26,.92);--pb-line:rgba(255,255,255,.1);--pb-acc:#f5a623;--pb-acc2:#ffd166;--pb-a:#2f86ff;--pb-b:#ff7a1a;--pb-green:#3dff7a;--pb-red:#ff3b3b}
#pb-root *{box-sizing:border-box}
#pb-root button{font-family:inherit;cursor:pointer}
#pb-root .pb-hidden{display:none!important}
/* ---------- lobby ---------- */
.pb-lobby{position:absolute;inset:0;overflow:auto;background:radial-gradient(1200px 700px at 50% 35%,rgba(61,255,122,.18),transparent 60%),linear-gradient(180deg,#0d1218 0%,#07090c 100%)}
.pb-swirl{position:absolute;left:50%;top:38%;width:900px;height:900px;margin:-450px 0 0 -450px;border-radius:50%;opacity:.28;pointer-events:none;
 background:conic-gradient(from 0deg,transparent,rgba(61,255,122,.6),transparent 30%,rgba(54,210,255,.5),transparent 60%,rgba(61,255,122,.6),transparent);filter:blur(30px);animation:pbspin 14s linear infinite}
@keyframes pbspin{to{transform:rotate(360deg)}}
.pb-wrap{position:relative;max-width:1240px;margin:0 auto;padding:22px 26px 30px}
.pb-top{display:flex;align-items:center;gap:18px;border-bottom:2px solid var(--pb-acc);padding-bottom:12px}
.pb-logo{font-family:"Outfit",Arial,sans-serif;font-weight:800;font-size:38px;letter-spacing:.04em;line-height:1;text-transform:uppercase;
 background:linear-gradient(180deg,#fff 0%,#ffd166 55%,#f5a623 100%);-webkit-background-clip:text;background-clip:text;color:transparent;text-shadow:0 2px 0 rgba(0,0,0,.3)}
.pb-logo small{display:block;font-size:13px;letter-spacing:.3em;color:var(--pb-green);-webkit-text-fill-color:var(--pb-green);margin-top:4px}
.pb-xp{margin-left:auto;display:flex;gap:10px;align-items:center}
.pb-chip{background:#151a21;border:1px solid var(--pb-line);padding:8px 14px;clip-path:polygon(10px 0,100% 0,calc(100% - 10px) 100%,0 100%);font-size:16px;letter-spacing:.05em}
.pb-chip b{color:var(--pb-acc2);font-size:20px}
.pb-grid{display:grid;grid-template-columns:1.25fr 1fr 0.9fr;gap:16px;margin-top:16px}
@media (max-width:1000px){.pb-grid{grid-template-columns:1fr}}
.pb-panel{background:var(--pb-panel);border:1px solid var(--pb-line);position:relative;clip-path:polygon(0 0,calc(100% - 16px) 0,100% 16px,100% 100%,16px 100%,0 calc(100% - 16px))}
.pb-panel h3{margin:0;padding:10px 14px;font-size:15px;letter-spacing:.18em;text-transform:uppercase;color:var(--pb-acc);border-bottom:1px solid var(--pb-line);background:linear-gradient(90deg,rgba(245,166,35,.14),transparent)}
.pb-pad{padding:12px 14px}
.pb-teams{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.pb-team{border:2px solid transparent;background:#10151b;padding:10px;cursor:pointer;transition:.15s;text-align:left;color:inherit}
.pb-team:hover{transform:translateY(-2px)}
.pb-team.sel.a{border-color:var(--pb-a);box-shadow:0 0 22px rgba(47,134,255,.35) inset}
.pb-team.sel.b{border-color:var(--pb-b);box-shadow:0 0 22px rgba(255,122,26,.35) inset}
.pb-team .tn{font-family:"Outfit";font-weight:800;font-size:24px;letter-spacing:.04em}
.pb-team.a .tn{color:#7fb6ff}.pb-team.b .tn{color:#ffb070}
.pb-team .ts{font-size:13px;opacity:.75;margin-bottom:6px}
.pb-slot{display:flex;align-items:center;gap:8px;font-size:15px;padding:3px 6px;margin:2px 0;background:rgba(255,255,255,.04)}
.pb-slot i{width:8px;height:8px;border-radius:50%;background:#7a8594}
.pb-team.a .pb-slot i{background:var(--pb-a)}.pb-team.b .pb-slot i{background:var(--pb-b)}
.pb-slot.me{background:rgba(245,166,35,.18);color:var(--pb-acc2);font-weight:700}
.pb-info p{margin:0 0 8px;font-size:15px;line-height:1.35;color:#c9d1db}
.pb-kv{display:grid;grid-template-columns:auto 1fr;gap:4px 12px;font-size:15px;margin:6px 0 10px}
.pb-kv span{color:#8e99a8;text-transform:uppercase;letter-spacing:.08em;font-size:13px}
.pb-keys{display:grid;grid-template-columns:auto 1fr;gap:4px 10px;font-size:14px;color:#c9d1db}
.pb-keys kbd{font-family:inherit;background:#1d242d;border:1px solid #34404e;border-bottom-width:3px;padding:1px 7px;border-radius:3px;color:#fff;font-size:13px;white-space:nowrap}
.pb-seg{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.pb-seg button{background:#141a21;border:1px solid #2a333e;color:#cfd6df;padding:10px 4px;font-size:16px;letter-spacing:.06em;text-transform:uppercase}
.pb-seg button.sel{background:linear-gradient(180deg,#f5a623,#c97d0a);color:#140d00;border-color:#ffd166;font-weight:700}
.pb-arsenal{display:grid;gap:6px}
.pb-wrow{display:flex;align-items:center;gap:10px;background:#11161c;border:1px solid #232b35;padding:6px 8px}
.pb-wrow svg{width:96px;height:34px;flex:none}
.pb-wrow .wn{font-size:16px;font-weight:700;letter-spacing:.04em}
.pb-wrow .ws{font-size:12px;color:#8e99a8;text-transform:uppercase;letter-spacing:.1em}
.pb-wrow.locked{opacity:.38}
.pb-wrow.eq{border-color:var(--pb-acc)}
.pb-btn{display:block;width:100%;border:0;padding:13px 10px;font-size:19px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;clip-path:polygon(12px 0,100% 0,calc(100% - 12px) 100%,0 100%);transition:.12s}
.pb-btn:hover{filter:brightness(1.12);transform:translateY(-1px)}
.pb-btn.go{background:linear-gradient(180deg,#5dff94,#1fb954);color:#04170a;font-size:24px;padding:16px}
.pb-btn.shop{background:linear-gradient(180deg,#ffd166,#f5a623);color:#1b1000}
.pb-btn.dark{background:#1b222b;color:#dfe5ec;border:1px solid #2f3a47}
.pb-stack{display:grid;gap:10px}
.pb-note{font-size:13px;color:#8e99a8;line-height:1.3}
.pb-warn{color:#ffcf6b}
.pb-modal{position:absolute;inset:0;background:rgba(3,5,8,.82);display:flex;align-items:center;justify-content:center;padding:20px;z-index:5}
.pb-modal .pb-panel{width:min(1040px,100%);max-height:92vh;overflow:auto}
.pb-shop{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
@media (max-width:860px){.pb-shop{grid-template-columns:1fr}}
.pb-card{background:#10151b;border:1px solid #26303b;padding:12px;display:flex;flex-direction:column;gap:8px}
.pb-card svg{width:100%;height:86px;background:radial-gradient(circle at 50% 60%,rgba(245,166,35,.16),transparent 65%)}
.pb-card .cn{font-family:"Outfit";font-weight:800;font-size:20px}
.pb-card .cd{font-size:14px;color:#aeb8c4;min-height:38px}
.pb-bar{display:grid;grid-template-columns:86px 1fr;align-items:center;gap:8px;font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:#8e99a8}
.pb-bar div{height:7px;background:#1d242d}.pb-bar div b{display:block;height:100%;background:linear-gradient(90deg,#f5a623,#ffd166)}
.pb-price{font-size:22px;font-weight:700;color:var(--pb-acc2)}
.pb-price.free{color:var(--pb-green)}
.pb-msg{min-height:22px;margin-top:10px;font-size:16px;text-align:center}
.pb-close{position:absolute;right:14px;top:8px;background:none;border:0;color:#fff;font-size:26px;z-index:2}
/* ---------- loading ---------- */
.pb-loading{position:absolute;inset:0;background:#05070a;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px}
.pb-loading .ring{width:150px;height:150px;border-radius:50%;background:conic-gradient(#3dff7a,#36d2ff,#3dff7a);animation:pbspin 1.2s linear infinite;-webkit-mask:radial-gradient(circle,transparent 58%,#000 60%);mask:radial-gradient(circle,transparent 58%,#000 60%)}
.pb-loading .lt{font-family:"Outfit";font-weight:800;font-size:28px;letter-spacing:.1em;text-transform:uppercase}
.pb-loading .lb{width:340px;height:6px;background:#1a2028}.pb-loading .lb b{display:block;height:100%;width:0;background:linear-gradient(90deg,#3dff7a,#36d2ff);transition:width .2s}
/* ---------- game ---------- */
.pb-game{position:absolute;inset:0;background:#000;cursor:none}
.pb-game canvas{display:block;width:100%;height:100%}
.pb-hud{position:absolute;inset:0;pointer-events:none;text-shadow:0 1px 2px rgba(0,0,0,.9)}
.pb-cross{position:absolute;left:50%;top:50%;width:0;height:0}
.pb-cross i{position:absolute;background:#5dff7a;box-shadow:0 0 0 1px rgba(0,0,0,.6)}
.pb-cross .u,.pb-cross .d{width:2px;height:9px;left:-1px}.pb-cross .l,.pb-cross .r{height:2px;width:9px;top:-1px}
.pb-cross .dot{width:2px;height:2px;left:-1px;top:-1px}
.pb-hit{position:absolute;left:50%;top:50%;width:30px;height:30px;margin:-15px 0 0 -15px;opacity:0}
.pb-hit:before,.pb-hit:after{content:"";position:absolute;left:14px;top:-2px;width:2px;height:34px;background:#fff;transform:rotate(45deg);box-shadow:0 0 2px #000}
.pb-hit:after{transform:rotate(-45deg)}
.pb-hit.head:before,.pb-hit.head:after{background:#ff4040}
.pb-hit.show{animation:pbhit .28s ease-out}
@keyframes pbhit{0%{opacity:1;transform:scale(1.25)}100%{opacity:0;transform:scale(.9)}}
.pb-vit{position:absolute;left:22px;bottom:20px;display:flex;gap:10px}
.pb-vbox{background:linear-gradient(180deg,rgba(14,18,24,.85),rgba(8,10,14,.85));border-left:4px solid var(--pb-green);padding:6px 14px 8px 12px;min-width:150px;clip-path:polygon(0 0,100% 0,calc(100% - 12px) 100%,0 100%)}
.pb-vbox.ac{border-left-color:#5fb4ff}
.pb-vbox .lab{font-size:13px;letter-spacing:.2em;color:#9aa6b4}
.pb-vbox .num{font-family:"Outfit";font-weight:800;font-size:44px;line-height:1;display:flex;align-items:center;gap:8px}
.pb-vbox .num svg{width:26px;height:26px}
.pb-vbox .bar{height:5px;background:rgba(255,255,255,.12);margin-top:4px}.pb-vbox .bar b{display:block;height:100%;background:var(--pb-green);transition:width .15s}
.pb-vbox.ac .bar b{background:#5fb4ff}
.pb-vbox.low{border-left-color:var(--pb-red)}.pb-vbox.low .num{color:#ff6464}.pb-vbox.low .bar b{background:var(--pb-red)}
.pb-dmg{position:absolute;left:22px;bottom:118px;font-size:14px;color:#ffb3a1;letter-spacing:.05em;display:grid;gap:2px}
.pb-dmg div{background:rgba(0,0,0,.45);padding:2px 8px;animation:pbfade 3s forwards}
@keyframes pbfade{0%,70%{opacity:1}100%{opacity:0}}
.pb-wep{position:absolute;right:22px;bottom:20px;text-align:right}
.pb-slots{display:flex;gap:6px;justify-content:flex-end;margin-bottom:6px}
.pb-slots div{background:rgba(10,13,18,.75);border:1px solid rgba(255,255,255,.12);padding:3px 9px;font-size:13px;letter-spacing:.08em;color:#9aa6b4}
.pb-slots div.on{border-color:var(--pb-acc);color:#fff;background:rgba(245,166,35,.22)}
.pb-wbox{background:linear-gradient(180deg,rgba(14,18,24,.85),rgba(8,10,14,.85));border-right:4px solid var(--pb-acc);padding:6px 14px 8px;display:flex;align-items:center;gap:16px;clip-path:polygon(12px 0,100% 0,100% 100%,0 100%)}
.pb-wbox svg{width:150px;height:52px}
.pb-wbox .wn{font-size:15px;letter-spacing:.14em;color:#c9d1db;text-transform:uppercase}
.pb-ammo{font-family:"Outfit";font-weight:800;font-size:46px;line-height:1}
.pb-ammo small{font-size:24px;color:#9aa6b4;font-weight:600}
.pb-ammo.low{color:#ff6464}
.pb-reload{font-size:14px;color:var(--pb-acc2);letter-spacing:.2em;height:16px}
.pb-score{position:absolute;left:50%;top:10px;transform:translateX(-50%);display:flex;align-items:stretch;gap:0;font-family:"Outfit";font-weight:800}
.pb-score .s{min-width:92px;padding:4px 14px;font-size:30px;text-align:center;display:flex;flex-direction:column;justify-content:center}
.pb-score .s small{font-size:12px;letter-spacing:.2em;font-family:"PT Sans Narrow";font-weight:700}
.pb-score .a{background:linear-gradient(180deg,rgba(47,134,255,.85),rgba(20,60,130,.85));clip-path:polygon(0 0,100% 0,100% 100%,14px 100%)}
.pb-score .b{background:linear-gradient(180deg,rgba(255,122,26,.85),rgba(140,55,5,.85));clip-path:polygon(0 0,100% 0,calc(100% - 14px) 100%,0 100%)}
.pb-score .t{background:rgba(8,10,14,.9);padding:4px 16px;font-size:26px;display:flex;flex-direction:column;align-items:center;justify-content:center}
.pb-score .t small{font-size:11px;letter-spacing:.2em;color:#9aa6b4;font-family:"PT Sans Narrow"}
.pb-feed{position:absolute;right:16px;top:12px;display:grid;gap:4px;justify-items:end}
.pb-feed div{background:rgba(8,10,14,.72);padding:4px 10px;font-size:16px;display:flex;align-items:center;gap:8px;animation:pbfeed 6s forwards}
.pb-feed div.me{border:1px solid var(--pb-acc);background:rgba(60,40,5,.75)}
.pb-feed .ka{color:#7fb6ff}.pb-feed .kb{color:#ffb070}
.pb-feed svg{width:46px;height:16px}
@keyframes pbfeed{0%{opacity:0;transform:translateX(20px)}6%{opacity:1;transform:none}85%{opacity:1}100%{opacity:0}}
.pb-hs{color:#ff4b4b;font-weight:700;font-size:13px;letter-spacing:.08em}
.pb-killmsg{position:absolute;left:50%;top:62%;transform:translateX(-50%);text-align:center;font-family:"Outfit";font-weight:800;letter-spacing:.08em}
.pb-killmsg .big{font-size:34px;color:#fff;animation:pbpop .9s ease-out forwards}
.pb-killmsg .big.hs{color:#ff4b4b}
.pb-killmsg .sm{font-size:16px;color:var(--pb-acc2)}
@keyframes pbpop{0%{opacity:0;transform:scale(1.8)}15%{opacity:1;transform:scale(1)}80%{opacity:1}100%{opacity:0}}
.pb-prompt{position:absolute;left:50%;top:58%;transform:translateX(-50%);background:rgba(8,10,14,.75);border:1px solid rgba(255,255,255,.18);padding:6px 14px;font-size:18px;letter-spacing:.06em}
.pb-prompt kbd{font-family:inherit;background:var(--pb-acc);color:#000;padding:0 7px;margin-right:6px;font-weight:700}
.pb-dirs{position:absolute;left:50%;top:50%;width:0;height:0}
.pb-dirs div{position:absolute;left:-60px;top:-60px;width:120px;height:120px;border-radius:50%;border:5px solid transparent;border-top-color:rgba(255,40,40,.85);filter:drop-shadow(0 0 4px rgba(255,0,0,.7));animation:pbdir 1.1s forwards}
@keyframes pbdir{0%{opacity:1}100%{opacity:0}}
.pb-splats{position:absolute;inset:0;overflow:hidden}
.pb-splats canvas{position:absolute;opacity:.92;animation:pbsplat 2.6s ease-in forwards;filter:drop-shadow(0 2px 6px rgba(0,0,0,.35))}
@keyframes pbsplat{0%{opacity:.95;transform:scale(.7)}8%{transform:scale(1.04)}60%{opacity:.85}100%{opacity:0;transform:translateY(40px) scale(1.02)}}
.pb-vign{position:absolute;inset:0;background:radial-gradient(circle,transparent 55%,rgba(180,0,0,.55));opacity:0;transition:opacity .3s}
.pb-protect{position:absolute;left:50%;top:22%;transform:translateX(-50%);font-size:16px;letter-spacing:.2em;color:#9fe8ff}
.pb-scope{position:absolute;inset:0;background:radial-gradient(circle at 50% 50%,transparent 0,transparent 33vmin,#000 33.4vmin)}
.pb-scope:before{content:"";position:absolute;left:0;right:0;top:50%;height:1px;background:#000}
.pb-scope:after{content:"";position:absolute;top:0;bottom:0;left:50%;width:1px;background:#000}
.pb-scope i{position:absolute;left:50%;top:50%;width:6px;height:6px;margin:-3px;border-radius:50%;background:#ff3030}
.pb-dead{position:absolute;inset:0;background:radial-gradient(circle,rgba(40,0,0,.25),rgba(20,0,0,.7));display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;font-family:"Outfit"}
.pb-dead .k{font-size:22px;letter-spacing:.1em;color:#ffb3a1}
.pb-dead .c{font-size:76px;font-weight:800;line-height:1}
.pb-dead .h{font-size:15px;letter-spacing:.2em;color:#c9d1db;font-family:"PT Sans Narrow"}
.pb-board{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(880px,94vw);background:rgba(8,10,14,.92);border:1px solid rgba(255,255,255,.12);pointer-events:none}
.pb-board .bh{display:flex;justify-content:space-between;padding:10px 16px;font-family:"Outfit";font-weight:800;font-size:20px;border-bottom:2px solid var(--pb-acc)}
.pb-board .cols{display:grid;grid-template-columns:1fr 1fr}
.pb-board table{width:100%;border-collapse:collapse;font-size:16px}
.pb-board th{font-size:12px;letter-spacing:.14em;color:#9aa6b4;text-align:right;padding:6px 10px}
.pb-board th:first-child,.pb-board td:first-child{text-align:left}
.pb-board td{padding:5px 10px;text-align:right;border-top:1px solid rgba(255,255,255,.06)}
.pb-board .ta th{color:#7fb6ff}.pb-board .tb th{color:#ffb070}
.pb-board tr.me td{background:rgba(245,166,35,.16);color:var(--pb-acc2)}
.pb-board tr.dead td{opacity:.45}
.pb-menu{position:absolute;inset:0;background:rgba(3,5,8,.72);display:flex;align-items:center;justify-content:center;pointer-events:auto;cursor:default}
.pb-menu .pb-panel{width:min(460px,92vw)}
.pb-menu label{display:grid;grid-template-columns:120px 1fr 48px;align-items:center;gap:10px;font-size:15px;margin:8px 0}
.pb-menu input[type=range]{width:100%;accent-color:#f5a623}
.pb-click{position:absolute;left:50%;top:40%;transform:translateX(-50%);background:rgba(8,10,14,.85);padding:12px 20px;font-size:20px;letter-spacing:.1em;border:1px solid var(--pb-acc)}
.pb-end{position:absolute;inset:0;background:rgba(3,5,8,.86);display:flex;align-items:center;justify-content:center;pointer-events:auto;cursor:default}
.pb-end .pb-panel{width:min(760px,94vw)}
.pb-end .res{font-family:"Outfit";font-weight:800;font-size:54px;text-align:center;letter-spacing:.06em}
.pb-end .res.win{color:var(--pb-green)}.pb-end .res.lose{color:#ff6464}
.pb-statgrid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:12px 0}
.pb-statgrid div{background:#11161c;padding:10px;text-align:center}
.pb-statgrid b{display:block;font-family:"Outfit";font-size:30px}
.pb-statgrid span{font-size:12px;letter-spacing:.14em;color:#8e99a8;text-transform:uppercase}
.pb-row3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px}
.pb-fps{position:absolute;left:8px;top:6px;font-size:12px;color:#9aa6b4}
`;
