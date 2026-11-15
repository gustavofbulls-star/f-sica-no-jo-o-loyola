()=>{
const g=window.__jlGame,w=g.world; const items=window.__pbItems; const boxGeo=window.__pbBoxGeo; const matColor=window.__pbMatColor;
const BX0=-7,BX1=97,BZ0=-7,BZ1=48;
const V=g.scene.children[0].position.constructor; // Vector3
const M4=w.zoneSurface.matrixWorld.constructor;
function b64(arr){ const u=new Uint8Array(arr.buffer,arr.byteOffset,arr.byteLength); let s=''; const CH=0x8000; for(let i=0;i<u.length;i+=CH) s+=String.fromCharCode.apply(null,u.subarray(i,i+CH)); return btoa(s); }
const toS=(c)=>[c[0],c[1],c[2]].map(v=>Math.round(Math.pow(Math.max(0,Math.min(1,v)),1/2.2)*255));
// palette from bucket keys
const palette=[]; const palIdx=new Map();
function pal(hexOrRgb){ const k=JSON.stringify(hexOrRgb); if(palIdx.has(k)) return palIdx.get(k); palIdx.set(k,palette.length); palette.push(hexOrRgb); return palette.length-1; }
const boxes=[]; let skippedMull=0;
for(const [k,list] of w.buckets){ if(k.startsWith('s|')||k.startsWith('u|')||k==='glass') continue;
  const hex=k.startsWith('e:')?k.slice(2):k;
  for(const m of list){ const a=m.elements; const cx=a[12],cy=a[13],cz=a[14],sx=a[0],sy=a[5],sz=a[10];
    const x0=cx-sx/2,x1=cx+sx/2,y0=cy-sy/2,y1=cy+sy/2,z0=cz-sz/2,z1=cz+sz/2;
    if(x1<BX0||x0>BX1||z1<BZ0||z0>BZ1||y1<-0.3) continue;
    if(hex==='#8a8f96' && Math.abs(sy-1.24)<0.02 && Math.min(sx,sz)<0.15){ skippedMull++; continue; }
    boxes.push(x0,y0,z0,x1,y1,z1,pal(hex)); } }
// colliders
const dh=w.doorHoles; let staticDoors=0; const cols=[];
for(const c of w.colliders){ if(c.k==='glass'||c.doorId!==undefined||c.hatch!==undefined) continue;
  if(c.y0<-0.3||c.y1<0.02) continue; if(c.x1<BX0||c.x0>BX1||c.z1<BZ0||c.z0>BZ1) continue;
  if(c.k===undefined){ const ht=c.y1-c.y0; let isDoor=false;
    if(ht>1.9&&ht<2.4){ for(const h of dh){ if(Math.abs(c.y0-h.base)>0.05) continue;
      if(h.horiz){ if(Math.abs((c.z0+c.z1)/2-h.line)<0.2 && c.x0>=Math.min(h.a0,h.b0)-0.6 && c.x1<=Math.max(h.a0,h.b0)+0.6) isDoor=true; }
      else { if(Math.abs((c.x0+c.x1)/2-h.line)<0.2 && c.z0>=Math.min(h.a0,h.b0)-0.6 && c.z1<=Math.max(h.a0,h.b0)+0.6) isDoor=true; } } }
    if(isDoor){ staticDoors++; continue; } }
  cols.push(c.x0,c.y0,c.z0,c.x1,c.y1,c.z1); }
// props -> world triangles with colors
const pos=[]; const col=[];
const tmpV=new V(); 
function pushGeo(geo, mat4, rgb){ if(!geo) return; const p=geo.attributes.position; const idx=geo.index; const s=toS(rgb);
  const n=idx?idx.count:p.count; for(let i=0;i<n;i++){ const j=idx?idx.getX(i):i; tmpV.fromBufferAttribute(p,j).applyMatrix4(mat4); pos.push(+tmpV.x.toFixed(3),+tmpV.y.toFixed(3),+tmpV.z.toFixed(3)); col.push(s[0],s[1],s[2]); } }
// primitive generators (local unit shapes) built from a BoxGeometry clone etc using constructors found in scene
const BoxG=boxGeo.constructor;
let CylG=null, IcoG=null; for(const it of items){ if(it.o.geometry.type==='CylinderGeometry') CylG=it.o.geometry.constructor; if(it.o.geometry.type==='IcosahedronGeometry') IcoG=it.o.geometry.constructor; }
function simplify(geo){ const t=geo.type, vc=geo.attributes.position.count;
  if(t==='CylinderGeometry'&&CylG){ const P=geo.parameters; const r=Math.max(P.radiusTop,P.radiusBottom); if(P.radiusTop===1&&P.radiusBottom===1&&P.height===1) return new CylG(1,1,1,3,1,true); return new CylG(P.radiusTop,P.radiusBottom,P.height,r<0.04?3:(r<0.2?5:8),1,r<0.04?true:P.openEnded); }
  if(t==='SphereGeometry'||t==='IcosahedronGeometry'){ geo.computeBoundingBox(); const bb=geo.boundingBox; const sx=bb.max.x-bb.min.x; if(sx<0.07) return null; }
  if(t==='TorusGeometry'){ geo.computeBoundingBox(); const bb=geo.boundingBox; if(bb.max.x-bb.min.x<0.08) return null; }
  if(vc<=48 && t!=='SphereGeometry') return geo;
  geo.computeBoundingBox(); const bb=geo.boundingBox; const sx=bb.max.x-bb.min.x, sy=bb.max.y-bb.min.y, sz=bb.max.z-bb.min.z;
  let out;
  if(t==='CylinderGeometry'&&CylG){ const P=geo.parameters; out=new CylG(P.radiusTop,P.radiusBottom,P.height,6,1,P.openEnded); }
  else if((t==='SphereGeometry'||t==='IcosahedronGeometry')&&IcoG){ out=new IcoG(0.5,0); out.scale(sx,sy,sz); out.translate((bb.min.x+bb.max.x)/2,(bb.min.y+bb.max.y)/2,(bb.min.z+bb.max.z)/2); }
  else if(t==='TorusGeometry' && vc<=60) return geo;
  else { out=new BoxG(Math.max(sx,0.005),Math.max(sy,0.005),Math.max(sz,0.005)); out.translate((bb.min.x+bb.max.x)/2,(bb.min.y+bb.max.y)/2,(bb.min.z+bb.max.z)/2); }
  return out; }
const texMeshes=[]; const texList=[]; const texIdx=new Map(); let skippedBig=0, skippedBigV=0;
const im=new M4(), wm=new M4();
const simpCache=new Map(); const pst={}; const addSt=(k,n)=>{pst[k]=(pst[k]||0)+n};
for(const it of items){ const o=it.o, m=it.m;
  if(o.isInstancedMesh){ let sg=simpCache.get(o.geometry); if(!sg){ sg=simplify(o.geometry); simpCache.set(o.geometry,sg) }
    const base=matColor(m); const ic=o.instanceColor;
    for(let i=0;i<o.count;i++){ o.getMatrixAt(i,im); wm.multiplyMatrices(o.matrixWorld,im); const e=wm.elements; if(e[13]<-0.4) continue; if(e[12]<BX0||e[12]>BX1||e[14]<BZ0||e[14]>BZ1) continue;
      let rgb=base; if(ic){ rgb=[base[0]*ic.getX(i),base[1]*ic.getY(i),base[2]*ic.getZ(i)]; }
      pushGeo(sg,wm,rgb); sg&&addSt('I:'+o.geometry.type+'>'+sg.type, sg.index?sg.index.count:sg.attributes.position.count); }
    continue; }
  const vc=o.geometry.attributes.position.count;
  const isPlaneTex = m.map && vc<=64 && m.map.image && (o.geometry.type==='PlaneGeometry'||o.geometry.type==='CircleGeometry'||o.geometry.type==='BoxGeometry'||o.geometry.type==='ShapeGeometry');
  if(isPlaneTex){ let ti=texIdx.get(m.map); if(ti===undefined){ ti=texList.length; texIdx.set(m.map,ti);
      const img=m.map.image; const W=img.width||img.videoWidth, H=img.height; const sc=Math.min(1,512/Math.max(W,H)); const c=document.createElement('canvas'); c.width=Math.max(4,Math.round(W*sc)); c.height=Math.max(4,Math.round(H*sc)); const cx=c.getContext('2d'); try{cx.drawImage(img,0,0,c.width,c.height);}catch(e){}
      const alpha = m.transparent || m.alphaTest>0; texList.push(alpha? c.toDataURL('image/png') : c.toDataURL('image/jpeg',0.82)); }
    const geo=o.geometry; const p=geo.attributes.position, uv=geo.attributes.uv; const idx=geo.index; const P=[],U=[]; const n=idx?idx.count:p.count;
    for(let i=0;i<n;i++){ const j=idx?idx.getX(i):i; tmpV.fromBufferAttribute(p,j).applyMatrix4(o.matrixWorld); P.push(+tmpV.x.toFixed(3),+tmpV.y.toFixed(3),+tmpV.z.toFixed(3)); U.push(uv?+uv.getX(j).toFixed(4):0, uv?+uv.getY(j).toFixed(4):0); }
    const c=m.color?m.color:{r:1,g:1,b:1};
    texMeshes.push({rep:[m.map.repeat.x,m.map.repeat.y,m.map.offset.x,m.map.offset.y,m.map.wrapS===1000?1:0,m.map.rotation||0],t:ti,pos:b64(new Float32Array(P)),uv:b64(new Float32Array(U)),basic:!!m.isMeshBasicMaterial,alpha:!!(m.transparent||m.alphaTest>0),c:[c.r,c.g,c.b],ds:m.side===2});
    continue; }
  if(vc>2500 && o.geometry.type==='BufferGeometry'){ skippedBig++; skippedBigV+=vc; continue; }
  const sg=simplify(o.geometry); pushGeo(sg,o.matrixWorld,matColor(m)); sg&&addSt('M:'+o.geometry.type+'>'+sg.type, sg.index?sg.index.count:sg.attributes.position.count);
}
const rooms={}; for(const [k,v] of Object.entries(w.rooms)) rooms[k]={x0:v.x0,x1:v.x1,z0:v.z0,z1:v.z1,base:v.base};
const out={v:1,bounds:[BX0,BZ0,BX1,BZ1],palette,boxes:b64(new Float32Array(boxes)),nBoxes:boxes.length/7,colliders:b64(new Float32Array(cols)),nCols:cols.length/6,
  floors:w.floors.filter(f=>f.h>=0).map(f=>[f.x0,f.z0,f.x1,f.z1,f.h]), slopes:w.slopes.filter(s=>Math.min(s.h0,s.h1)>=0).map(s=>[s.x0,s.z0,s.x1,s.z1,s.axis==='x'?0:1,s.h0,s.h1]),
  props:{pos:b64(new Float32Array(pos)),col:b64(new Uint8Array(col)),n:pos.length/3}, texMeshes, textures:texList, rooms,
  interact:w.interact.filter(i=>i.y>-0.3).map(i=>({n:i.name,x:i.x,z:i.z,y:i.y||0})), pst, info:{skippedMull,staticDoors,skippedBig,skippedBigV}};
return out;
}
