// Collision-safe underground arrival, permanent sewer hatch and inspected inventory items.
(function () {
  var previousTick = window.__JL_TICK, previousPost = window.__JL_POSTANIM;
  var pointsKind = 'fichasPontos', mapKind = 'mapaEsgoto';
  var item = function(g, kind) { return g.inventory.find(function(i) { return i && i.kind === kind; }); };
  var give = function(g, kind) {
    if (item(g, kind)) return true;
    var slot = g.inventory.findIndex(function(i) { return !i; });
    if (slot < 0) return false;
    g.inventory[slot] = { uid: Date.now(), kind: kind }; g.notifyProgress(); g.pushHUD(true); return true;
  };
  window.__JL_GIVE_MAP = function(g) {
    if (give(g, mapKind)) g.flash('McLovin também entregou um mapa antigo do esgoto. Está na sua mochila.', 5);
    else g.flash('Mochila cheia: libere espaço para receber o mapa antigo do McLovin.', 5);
  };
  window.__JL_ITEM_NAME = function(i) { return i.kind === mapKind ? 'Mapa antigo do esgoto' : i.kind === pointsKind ? 'Fichas de pontos' : null; };
  window.__JL_ITEM_DESC = function(i) { return i.kind === mapKind ? 'Uma planta antiga, sem nomes das salas. Apenas a entrada está marcada.' : i.kind === pointsKind ? 'Seu saldo de pontos. Troque cada 5 pontos por 1 XP.' : null; };
  window.__JL_ITEM_USE = function(g, i) {
    if (i.kind === mapKind) {
      g.preparePanel();
      var overlay = document.createElement('div'); overlay.className = 'jl-map-overlay'; overlay.setAttribute('role', 'dialog'); overlay.setAttribute('aria-label', 'Mapa antigo do esgoto');
      var close = document.createElement('button'); close.textContent = '×'; close.setAttribute('aria-label', 'Fechar mapa');
      var img = document.createElement('img'); img.src = '/assets/mapa_antigo_esgoto.jpg'; img.alt = 'Mapa antigo do esgoto; apenas a entrada está identificada.';
      overlay.append(close, img); document.body.appendChild(overlay);
      close.onclick = function() { overlay.remove(); g.cursorMode = false; g.lock(); };
      return true;
    }
    if (i.kind === pointsKind) {
      var balance = Math.max(0, Math.floor(g.score || 0));
      g.openDialog({id:'revision:points',speaker:'Fichas de pontos',look:null,text:'Saldo: '+balance+' pontos. Trocar '+(Math.floor(balance/5)*5)+' pontos por '+Math.floor(balance/5)+' XP?',options:['Transformar em XP','Cancelar']}); return true;
    }
    return false;
  };
  var prevDlg = window.__JL_DLG;
  window.__JL_DLG = function(g,d,i) {
    if (d.id !== 'revision:points') return prevDlg ? prevDlg(g,d,i) : false;
    g.closeDialog();
    if (i === 0) {
      var xp = Math.floor(Math.max(0, g.score || 0)/5);
      if (!xp) {g.flash('Você precisa de pelo menos 5 pontos.',3);return true;}
      g.score -= xp*5; g.gainXp('fisica',xp); g.notifyProgress(); g.pushHUD(true); g.flash('Você trocou '+(xp*5)+' pontos por '+xp+' XP.',4);
    }
    return true;
  };
  var prevHatch = window.__JL_HATCH;
  window.__JL_HATCH = function(g,i) {
    if (i === 1) { var h = g.world.hatches[1]; if (h) h.open = true; g.flash('O alçapão do esgoto está sempre aberto.',3); return true; }
    return prevHatch ? prevHatch(g,i) : false;
  };
  var style = document.createElement('style'); style.textContent = '.jl-map-overlay{position:fixed;inset:0;z-index:100;background:rgba(0,0,0,.88);display:flex;align-items:center;justify-content:center;padding:48px 20px}.jl-map-overlay img{max-width:95%;max-height:90%;object-fit:contain}.jl-map-overlay button{position:absolute;right:24px;top:12px;font:40px Georgia;color:white;background:transparent;border:0;cursor:pointer}';document.head.appendChild(style);
  var ready = false, serial = 0;
  window.__JL_TICK = function(g,dt) {
    if (!ready) {
      ready = true;
      // First-person overlays must not be culled using world-space bounding spheres.
      [g.phoneView && g.phoneView.group,g.viewHand].forEach(function(root) { if(root) root.traverse(function(o){o.frustumCulled=false;}); });
      give(g,pointsKind);
    }
    var h = g.world.hatches[1]; if (h) h.open = true;
    if (previousTick) previousTick(g,dt);
    var R = window.__JL_QUESTS && window.__JL_QUESTS.R, m = R && R.mcl;
    if (!m) return;
    var roaming = g.mode === 'recess' || (g.mode === 'returnFromRecess' && g.recessReturnT > 0);
    if (roaming) {
      if (!m.__recess) {m.__recess = true;m.destKey=undefined;m.tx=undefined;m.path=undefined;m.pendingRoute=undefined;m.routeQueued=false;g.setSit(m,false);m.wait=0;}
      if (m.tx !== undefined) g.updateRoutedNPC(m,dt);
      else if (!m.pendingRoute && !(R.dlg && g.dialog)) {
        m.wait -= dt;
        if(m.wait <= 0) { var target=g.randomWalkableSeat([13,12,37,16],0,30); if(target)g.routeNPCTo(m,target,'mcl-recess-'+(++serial),false,undefined,3);m.wait=2; }
      }
    } else if (m.__recess) {
      m.__recess = false;m.destKey=undefined;g.routeNPCTo(m,m.home,'mcl-home-'+(++serial),true,undefined,2);
    }
    if (!item(g,mapKind) && item(g,'chaveAlmox')) give(g,mapKind);
  };
  window.__JL_POSTANIM = function(g,dt) {
    if(previousPost)previousPost(g,dt);
    if(g.phoneView)g.phoneView.group.traverse(function(o){o.frustumCulled=false;});
  };
})();