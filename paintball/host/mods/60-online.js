// Same-origin bridge: authentication and persistence belong to the parent app, never this bundle.
(function(){
  var O=null, lastSave=0,lastMove=0,lastPresence=0,remotes={},pending=null;
  var post=function(type,data){if(window.parent!==window)window.parent.postMessage({type:type,data:data},location.origin);};
  var snapshot=function(g){
    var storage={};var name=g.avatarProfile.name.trim().toLowerCase();
    ['jl_quests:','jl_muamba:','jl_paintball:','jl_acc_items:'].forEach(function(p){storage[p+name]=localStorage.getItem(p+name);});
    return {snapshot:{progress:g.progressSnapshot(),inventory:g.inventory,equipment:g.equipment,position:{x:g.player.x,y:g.player.y,z:g.player.z,yaw:g.player.yaw,pitch:g.player.pitch,seated:g.player.seated},storage:storage},xp:Math.max(0,g.xp||0),points:Math.max(0,g.score||0)};
  };
  var label=function(text){
    var t=window.__JLT,c=document.createElement('canvas');c.width=512;c.height=96;var x=c.getContext('2d');x.font='bold 30px Georgia';x.textAlign='center';x.lineWidth=6;x.strokeStyle='#171511';x.strokeText(text,256,48);x.fillStyle='#ffe761';x.fillText(text,256,48);var tx=new t.CanvasTex(c);tx.colorSpace=t.SRGB;var s=new t.Sprite(new t.SpriteMat({map:tx,transparent:true,depthWrite:false}));s.scale.set(2.8,.55,1);return s;
  };
  var addRemote=function(g,data){
    if(!O||data.user_id===O.profile.id)return null;
    var r=remotes[data.user_id];if(r)return r;
    var p=data.state||data;var seat={x:p.x||0,y:p.y||0,z:p.z||0,yaw:p.yaw||0};
    var n=g.makeNPC('student','#f4f4ef','#345578',seat,false,1,'camiseta');n.__online=true;n.displayName=data.nickname||'Aluno';
    var tag=label(n.displayName);g.scene.add(tag);r=remotes[data.user_id]={npc:n,tag:tag,target:p,updated:performance.now(),bubble:null,bubbleT:0};return r;
  };
  var attach=function(g,data){
    O=data;var s=data.save&&data.save.snapshot;var p=s&&s.progress;
    g.avatarProfile.name=data.profile.nickname;
    if(s&&s.storage)Object.keys(s.storage).forEach(function(k){if(s.storage[k]!==null)localStorage.setItem(k,s.storage[k]);});
    if(p){g.completedMissions=new Set(p.completed_missions||[]);g.completedExperiments=new Set(p.completed_experiments||[]);g.discoveries=new Set(p.discoveries||[]);}
    if(s&&s.inventory)g.inventory=s.inventory;if(s&&s.equipment)g.equipment=s.equipment;
    g.xp=data.save?data.save.xp:0;g.score=data.save?data.save.points:0;
    if(data.admin){g.avatarProfile.shirt='#151515';g.avatarProfile.pants='#111111';g.avatarProfile.style='gustavo';}
    if(s&&s.position){Object.assign(g.player,s.position);g.moveVelX=g.moveVelZ=0;}
    else {
      var room=g.world.rooms[g.roomName],free=room&&room.seats.find(function(seat){return !g.npcs.some(function(n){return Math.hypot(n.x-seat.x,n.z-seat.z)<.35;});});
      if(!free&&room){free=room.seats[0];var npc=g.npcs.find(function(n){return n.kind==='student'&&Math.hypot(n.x-free.x,n.z-free.z)<.35;});if(npc){npc.mesh.visible=false;g.npcs.splice(g.npcs.indexOf(npc),1);}}
      if(free){g.mySeat=free;g.seatPlayer();}
    }
    if(data.clock){g.phase=data.clock.phase;g.round=data.clock.round;g.mode=data.clock.mode;g.classT=data.clock.classT;}
    g.notifyProgress();g.pushHUD(true);g.flash('Você entrou no Loyola Online.',3);lastSave=0;
  };
  window.addEventListener('message',function(e){
    if(e.origin!==location.origin||e.source!==window.parent)return;
    var g=window.__jlGame,m=e.data||{},d=m.data;
    if(m.type==='jl-online-enter'){if(g&&g.state==='play')attach(g,d);else pending=d;}
    if(m.type==='jl-online-leave'){if(O&&g)post('jl-online-save',snapshot(g));O=null;Object.keys(remotes).forEach(function(k){g.scene.remove(remotes[k].npc.mesh,remotes[k].tag);g.npcs=g.npcs.filter(function(n){return n!==remotes[k].npc;});});remotes={};}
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
    if(prev)prev(g,dt);if(pending&&g.state==='play'){var d=pending;pending=null;attach(g,d);}if(!O)return;
    var now=performance.now(),p=g.player;
    if(now-lastSave>5000){lastSave=now;post('jl-online-save',snapshot(g));}
    if(now-lastPresence>5000){lastPresence=now;post('jl-online-presence',{room:g.roomName,state:{x:p.x,y:p.y,z:p.z,yaw:p.yaw,nickname:O.profile.nickname}});}
    if(now-lastMove>120){lastMove=now;post('jl-online-movement',{x:p.x,y:p.y,z:p.z,yaw:p.yaw,seated:p.seated,nickname:O.profile.nickname});}
    Object.keys(remotes).forEach(function(k){var r=remotes[k],n=r.npc,t=r.target,a=Math.min(1,dt*12);n.x+=(t.x-n.x)*a;n.y+=(t.y-n.y)*a;n.z+=(t.z-n.z)*a;n.yaw=t.yaw||0;n.sit=!!t.seated;n.tx=undefined;n.path=undefined;n.pendingRoute=undefined;n.moving=Math.hypot(t.x-n.x,t.z-n.z)>.02;r.tag.position.set(n.x,n.y+2.1,n.z);if(r.bubble){r.bubbleT-=dt;r.bubble.position.set(n.x,n.y+2.6,n.z);if(r.bubbleT<=0){g.scene.remove(r.bubble);r.bubble=null;}}});
  };
  window.__JL_POSTANIM=function(g,dt){if(prevPost)prevPost(g,dt);Object.keys(remotes).forEach(function(k){var r=remotes[k];r.npc.mesh.visible=Math.abs(g.player.y-r.npc.y)<3;r.tag.visible=r.npc.mesh.visible;if(r.bubble)r.bubble.visible=r.tag.visible;});};
  window.addEventListener('pagehide',function(){var g=window.__jlGame;if(O&&g)post('jl-online-save',snapshot(g));});
})();