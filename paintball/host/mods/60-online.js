// Same-origin bridge: authentication and persistence belong to the parent app, never this bundle.
(function(){
  var O=null,lastSave=0,lastMove=0,lastPresence=0,remotes={},pending=null,pendingDuel=null;
  var post=function(type,data){if(window.parent!==window)window.parent.postMessage({type:type,data:data},location.origin);};
  var snapshot=function(g){
    var storage={};var name=g.avatarProfile.name.trim().toLowerCase();
    ['jl_quests:','jl_muamba:','jl_paintball:','jl_acc_items:'].forEach(function(p){storage[p+name]=localStorage.getItem(p+name);});
    return {snapshot:{progress:g.progressSnapshot(),inventory:g.inventory,equipment:g.equipment,position:{x:g.player.x,y:g.player.y,z:g.player.z,yaw:g.player.yaw,pitch:g.player.pitch,seated:g.player.seated},storage:storage},xp:Math.max(0,g.xp||0),points:Math.max(0,g.score||0)};
  };
  var label=function(text){
    var t=window.__JLT,c=document.createElement('canvas');c.width=512;c.height=96;var x=c.getContext('2d');x.font='bold 30px Georgia';x.textAlign='center';x.lineWidth=6;x.strokeStyle='#171511';x.strokeText(text,256,48);x.fillStyle='#ffe761';x.fillText(text,256,48);var tx=new t.CanvasTex(c);tx.colorSpace=t.SRGB;var s=new t.Sprite(new t.SpriteMat({map:tx,transparent:true,depthWrite:false}));s.scale.set(2.8,.55,1);return s;
  };
  var removeRemote=function(g,k){var r=remotes[k];if(!r)return;g.scene.remove(r.npc.mesh,r.tag);if(r.bubble)g.scene.remove(r.bubble);g.npcs=g.npcs.filter(function(n){return n!==r.npc;});delete remotes[k];};
  var addRemote=function(g,data){
    if(!O||data.user_id===O.profile.id)return null;
    var r=remotes[data.user_id];if(r)return r;
    var p=data.state||data||{},seat={x:p.x||0,y:p.y||0,z:p.z||0,yaw:p.yaw||0};
    var n=g.makeNPC('student','#f4f4ef','#345578',seat,false,1,'camiseta');n.__online=true;n.displayName=data.nickname||'Aluno';
    var tag=label(n.displayName);g.scene.add(tag);r=remotes[data.user_id]={npc:n,tag:tag,target:p,updated:performance.now(),bubble:null,bubbleT:0};return r;
  };
  var attach=function(g,data){
    O=data;O.joinedAt=performance.now();window.__JL_QUESTION_OVERRIDES=data.questions||[];var s=data.save&&data.save.snapshot;var p=s&&s.progress;
    g.avatarProfile.name=data.profile.nickname;
    if(s&&s.storage)Object.keys(s.storage).forEach(function(k){if(s.storage[k]!==null)localStorage.setItem(k,s.storage[k]);});
    if(p){g.completedMissions=new Set(p.completed_missions||[]);g.completedExperiments=new Set(p.completed_experiments||[]);g.discoveries=new Set(p.discoveries||[]);}
    if(s&&s.inventory)g.inventory=s.inventory;if(s&&s.equipment)g.equipment=s.equipment;
    g.xp=data.save?data.save.xp:0;g.score=data.save?data.save.points:0;
    if(data.admin){
      Object.assign(g.avatarProfile,{gender:'Masculino',shirt:'#151515',pants:'#111111',outfit:'Uniforme preto',style:'gustavo'});
      var adminKinds=['notebook','phone','bottle','fichasPontos','chaveAlmox','mapaEsgoto','camisetaTWD','camisetaIT','camisetaLendaria','calcaLendaria','toucaGustavo','camisetaAthletico','camisetaCoxa','camisetaParana','camisetaFreeFire','camisetaHelloKitty','camisetaHoraAventura','jordanRosa','jordanVermelho'];
      adminKinds.forEach(function(kind){if(!g.inventory.some(function(i){return i&&i.kind===kind;})){var idx=g.inventory.findIndex(function(i){return !i;});if(idx>=0)g.inventory[idx]={uid:Date.now()+idx,kind:kind,water:kind==='bottle'?3:undefined};}});
      try{g.availableMissions().forEach(function(m){g.completedMissions.add(m.id);});}catch(e){}
      try{localStorage.setItem('jl_paintball:'+data.profile.nickname.trim().toLowerCase(),JSON.stringify({owned:['pistol','rifle','sniper'],primary:'rifle',team:0,difficulty:'medio',map:'v1',sens:1,quality:'baixa',volume:.8,fullscreen:true,spent:0,missions:['pb-play','pb-pistol20','pb-rifle20','pb-sniper20'],stats:{kills:60,deaths:0,wins:1,matches:1,headshots:0,xp:0,wk:{pistol:20,rifle:20,sniper:20}}}));}catch(e){}
      try{g.buildPlayerAvatar()}catch(e){}
    }
    if(s&&s.position){Object.assign(g.player,s.position);g.moveVelX=g.moveVelZ=0;}
    else {
      var room=g.world.rooms[g.roomName],free=room&&room.seats.find(function(seat){return !g.npcs.some(function(n){return Math.hypot(n.x-seat.x,n.z-seat.z)<.35;})&&!Object.keys(remotes).some(function(k){var q=remotes[k].npc;return Math.hypot(q.x-seat.x,q.z-seat.z)<.35;});});
      if(!free&&room){free=room.seats[0];var npc=g.npcs.find(function(n){return n.kind==='student'&&!n.__online&&Math.hypot(n.x-free.x,n.z-free.z)<.35;});if(npc){npc.mesh.visible=false;g.npcs.splice(g.npcs.indexOf(npc),1);}}
      if(free){g.mySeat=free;g.seatPlayer();}else{g.player.x=room.teacher?room.teacher.x:g.player.x;g.player.z=room.teacher?room.teacher.z+2:g.player.z;}
    }
    applyClock(g);g.notifyProgress();g.pushHUD(true);g.flash('Você entrou no Loyola Online.',3);lastSave=0;
  };
  var applyClock=function(g){
    if(!O||!O.clock)return;
    var elapsed=Math.max(0,Math.floor((O.serverTime+performance.now()-O.joinedAt-Date.UTC(2026,10,15))/1000)),within=elapsed%1800;
    g.phase=Math.floor(elapsed/1800)%10;g.round=within>=1170?1:0;g.mode=within>=900&&within<1170?'recess':'class';g.classT=within>=1170?within-1170:within;
  };
  var startDuel=function(g,d){
    if(!O||O.duelActive)return;O.duelActive=d.duel.id;O.duelReturn={x:g.player.x,y:g.player.y,z:g.player.z,yaw:g.player.yaw,pitch:g.player.pitch,seated:g.player.seated};
    window.__PB_ENTER(g,{id:d.duel.id,selfId:d.selfId,opponentName:d.opponentName,map:d.duel.map,team:d.duel.host_id===d.selfId?0:1,
      onState:function(state){post('jl-duel-state',state);},
      onHit:function(weapon,zone,heavy){post('jl-duel-hit',{id:d.duel.id,weapon:weapon,zone:zone,heavy:heavy});},
      onLeave:function(){post('jl-duel-leave',{id:d.duel.id});}
    });
  };
  window.__JL_DUEL_END=function(g){
    if(!O)return;O.duelActive=null;
    if(O.duelReturn){Object.assign(g.player,O.duelReturn);g.moveVelX=g.moveVelZ=0;}
    O.duelReturn=null;g.notifyProgress();g.pushHUD(true);g.flash('O X1 terminou. Você voltou ao lugar onde estava.',4);post('jl-online-save',snapshot(g));
  };
  window.addEventListener('message',function(e){
    if(e.origin!==location.origin||e.source!==window.parent)return;
    var g=window.__jlGame,m=e.data||{},d=m.data;
    if(m.type==='jl-online-enter'){if(g&&g.state==='play')attach(g,d);else pending=d;}
    if(m.type==='jl-online-leave'){if(O&&g)post('jl-online-save',snapshot(g));O=null;Object.keys(remotes).forEach(function(k){removeRemote(g,k);});}
    if(m.type==='jl-duel-start'){if(g&&g.state==='play')startDuel(g,d);else pendingDuel=d;}
    if(m.type==='jl-duel-remote'&&window.__PB_DUEL_REMOTE)window.__PB_DUEL_REMOTE(d);
    if(m.type==='jl-duel-update'&&window.__PB_DUEL_UPDATE)window.__PB_DUEL_UPDATE(d);
    if(m.type==='jl-online-refresh'&&O&&g){if(d.save){g.xp=d.save.xp;g.score=d.save.points;}g.notifyProgress();g.pushHUD(true);}
    if(!O||!g)return;
    if(m.type==='jl-online-player'){var r=addRemote(g,d);if(r){r.target=d;r.updated=performance.now();}}
    if(m.type==='jl-online-roster')d.forEach(function(p){var r=addRemote(g,p);if(r){r.target=p.state;r.updated=performance.now();}});
    if(m.type==='jl-online-chat'){
      g.pushChat(d.text,d.nickname);
      var r=d.user_id===O.profile.id?null:remotes[d.user_id];
      if(r){if(r.bubble)g.scene.remove(r.bubble);r.bubble=label(d.text);g.scene.add(r.bubble);r.bubbleT=6;}
    }
  });
  var prev=window.__JL_TICK,prevPost=window.__JL_POSTANIM;
  window.__JL_TICK=function(g,dt){
    if(prev)prev(g,dt);if(pending&&g.state==='play'){var d=pending;pending=null;attach(g,d);}if(pendingDuel&&g.state==='play'){var q=pendingDuel;pendingDuel=null;startDuel(g,q);}if(!O)return;
    applyClock(g);
    var now=performance.now(),p=g.player;
    if(now-lastSave>5000){lastSave=now;post('jl-online-save',snapshot(g));}
    if(now-lastPresence>5000){lastPresence=now;post('jl-online-presence',{room:g.roomName,state:{x:p.x,y:p.y,z:p.z,yaw:p.yaw,nickname:O.profile.nickname}});}
    if(now-lastMove>120){lastMove=now;post('jl-online-movement',{x:p.x,y:p.y,z:p.z,yaw:p.yaw,seated:p.seated,nickname:O.profile.nickname});}
    Object.keys(remotes).forEach(function(k){var r=remotes[k];if(now-r.updated>25000){removeRemote(g,k);return;}var n=r.npc,t=r.target,a=Math.min(1,dt*12),dx=t.x-n.x,dz=t.z-n.z;n.x+=dx*a;n.y+=(t.y-n.y)*a;n.z+=dz*a;n.yaw=t.yaw||0;n.sit=!!t.seated;n.tx=undefined;n.path=undefined;n.pendingRoute=undefined;n.moving=Math.hypot(dx,dz)>.02;r.tag.position.set(n.x,n.y+2.1,n.z);if(r.bubble){r.bubbleT-=dt;r.bubble.position.set(n.x,n.y+2.6,n.z);if(r.bubbleT<=0){g.scene.remove(r.bubble);r.bubble=null;}}});
  };
  window.__JL_POSTANIM=function(g,dt){if(prevPost)prevPost(g,dt);Object.keys(remotes).forEach(function(k){var r=remotes[k];r.npc.mesh.visible=Math.abs(g.player.y-r.npc.y)<3;r.tag.visible=r.npc.mesh.visible;if(r.bubble)r.bubble.visible=r.tag.visible;});};
  window.addEventListener('pagehide',function(){var g=window.__jlGame;if(O&&g)post('jl-online-save',snapshot(g));});
})();
