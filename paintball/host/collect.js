()=>{
const g=window.__jlGame,w=g.world; cancelAnimationFrame(g.raf);
const BX0=-7,BX1=97,BZ0=-7,BZ1=48;
const S=w.zoneSurface; S.updateMatrixWorld(true);
const doorSet=new Set(); for(const d of w.doors){ d.mesh&&d.mesh.traverse(o=>doorSet.add(o)); }
// shared box geometry from buckets
const geoCount=new Map(); S.traverse(o=>{ if(o.isInstancedMesh){ geoCount.set(o.geometry,(geoCount.get(o.geometry)||0)+1)} });
let boxGeo=null,best=0; for(const [geo,c] of geoCount){ if(geo.type==='BoxGeometry'&&geo.parameters.width===1&&c>best){best=c;boxGeo=geo} }
const cv=document.createElement('canvas'); cv.width=cv.height=8; const cx=cv.getContext('2d',{willReadFrequently:true});
const avgCache=new Map();
function avgMap(t){ if(!t||!t.image) return [1,1,1]; if(avgCache.has(t)) return avgCache.get(t); let r=[1,1,1];
  try{ cx.clearRect(0,0,8,8); cx.drawImage(t.image,0,0,8,8); const d=cx.getImageData(0,0,8,8).data; let a=[0,0,0],n=0; for(let i=0;i<d.length;i+=4){ if(d[i+3]<20) continue; a[0]+=d[i];a[1]+=d[i+1];a[2]+=d[i+2];n++} if(n) r=[a[0]/n/255,a[1]/n/255,a[2]/n/255]; // srgb->linear approx
    r=r.map(v=>Math.pow(v,2.2)); }catch(e){}
  avgCache.set(t,r); return r; }
function matColor(m){ const c=m.color?m.color:{r:1,g:1,b:1}; const a=avgMap(m.map); return [c.r*a[0],c.g*a[1],c.b*a[2]]; }
const stats={}; const items=[];
S.traverse(o=>{
  if(!o.isMesh) return; if(doorSet.has(o)) return; if(o.isSkinnedMesh) return;
  let vis=true,p=o; while(p){ if(!p.visible) vis=false; p=p.parent } if(!vis) return;
  if(o.isInstancedMesh && o.geometry===boxGeo) return;
  const m=Array.isArray(o.material)?o.material[0]:o.material; if(!m) return;
  if(m.transparent && m.opacity<0.9) return; if(m.isShaderMaterial||m.isPointsMaterial) return;
  o.geometry.computeBoundingBox(); 
  const B=o.geometry.boundingBox.clone(); 
  let bb;
  if(o.isInstancedMesh){ o.computeBoundingBox&&o.computeBoundingBox(); bb=(o.boundingBox||B).clone().applyMatrix4(o.matrixWorld);} else bb=B.applyMatrix4(o.matrixWorld);
  if(bb.max.x<BX0||bb.min.x>BX1||bb.max.z<BZ0||bb.min.z>BZ1) return;
  if(bb.max.x-bb.min.x>150) return;
  if(bb.min.y < -0.5) return;
  const v=o.geometry.attributes.position.count*(o.isInstancedMesh?o.count:1);
  const key=(o.isInstancedMesh?'I:':'M:')+o.geometry.type+(m.map?':tex':'')+':'+m.type;
  stats[key]=stats[key]||[0,0]; stats[key][0]++; stats[key][1]+=v;
  items.push({o,m,v,bb});
});
window.__pbItems=items; window.__pbBoxGeo=boxGeo; window.__pbMatColor=matColor;
const big=items.filter(i=>!i.o.isInstancedMesh).sort((a,b)=>b.v-a.v).slice(0,25).map(i=>[i.v,i.o.geometry.type,i.m.color&&i.m.color.getHexString(),!!i.m.map,[i.bb.min.x,i.bb.min.y,i.bb.min.z,i.bb.max.x,i.bb.max.y,i.bb.max.z].map(x=>+x.toFixed(1))]);
return {stats,total:items.reduce((s,i)=>s+i.v,0),n:items.length,big,boxGeo:!!boxGeo,best};
}
