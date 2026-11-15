import json,base64,io,numpy as np,os
from PIL import Image
d=json.load(open('/tmp/extract/map_raw.json'))
OUT='/dev-server/public/pb'
def dec(s,dt): return np.frombuffer(base64.b64decode(s),dtype=dt)
boxes=dec(d['boxes'],np.float32).reshape(-1,7)
cols=dec(d['colliders'],np.float32).reshape(-1,6)
ppos=dec(d['props']['pos'],np.float32).reshape(-1,3)
pcol=dec(d['props']['col'],np.uint8).reshape(-1,3)
BX0,BZ0,BX1,BZ1=d['bounds']; Y0,Y1=-1.0,15.0
q=np.empty((len(ppos),3),np.uint16)
q[:,0]=np.clip(np.round((ppos[:,0]-BX0)/(BX1-BX0)*65535),0,65535)
q[:,1]=np.clip(np.round((ppos[:,1]-Y0)/(Y1-Y0)*65535),0,65535)
q[:,2]=np.clip(np.round((ppos[:,2]-BZ0)/(BZ1-BZ0)*65535),0,65535)
# color palette for props
cu,cinv=np.unique(pcol,axis=0,return_inverse=True)
print('prop colors',len(cu))
assert len(cu)<65535
key=np.concatenate([q.astype(np.uint64), cinv.reshape(-1,1).astype(np.uint64)],axis=1)
packed=(key[:,0]<<40)|(key[:,1]<<24)|(key[:,2]<<8)  # pos 16 bits each
# include color via separate unique on structured
kv=np.rec.fromarrays([key[:,0],key[:,1],key[:,2],key[:,3]],names='a,b,c,d')
u,idx=np.unique(kv,return_inverse=True)
print('verts',len(ppos),'unique',len(u))
upos=np.stack([u['a'],u['b'],u['c']],1).astype(np.uint16)
ucol=u['d'].astype(np.uint16)
# drop degenerate triangles
tri=idx.reshape(-1,3).astype(np.uint32)
good=(tri[:,0]!=tri[:,1])&(tri[:,1]!=tri[:,2])&(tri[:,0]!=tri[:,2])
tri=tri[good]; print('tris',len(tri))
parts=[]; off=0; layout={}
def add(name,arr):
    global off
    b=arr.tobytes(); pad=(-len(b))%4; parts.append(b+b'\0'*pad); layout[name]=[off,len(b),str(arr.dtype),int(arr.size)]; off+=len(b)+pad
add('boxes',boxes.astype(np.float32)); add('colliders',cols.astype(np.float32))
add('ppos',upos); add('pcol',ucol); add('pidx',tri)
texm=[]
for i,m in enumerate(d['texMeshes']):
    p=dec(m['pos'],np.float32); uv=dec(m['uv'],np.float32)
    add(f't{i}p',p.copy()); add(f't{i}u',uv.copy())
    texm.append({'t':m['t'],'p':f't{i}p','u':f't{i}u','basic':m['basic'],'alpha':m['alpha'],'c':m['c'],'ds':m['ds'],'rep':m['rep']})
import gzip
open(OUT+'/map.dat','wb').write(gzip.compress(b''.join(parts),9))
texfiles=[]
for i,t in enumerate(d['textures']):
    hdr,b=t.split(','); b=base64.b64decode(b); ext='png' if 'png' in hdr else 'jpg'
    if ext=='png':
        im=Image.open(io.BytesIO(b)); 
        if im.mode in ('RGBA','LA') and im.getextrema()[-1][0]==255: ext='jpg'; buf=io.BytesIO(); im.convert('RGB').save(buf,'JPEG',quality=82); b=buf.getvalue()
    fn=f'{i}.{ext}'; open(f'{OUT}/tex/{fn}','wb').write(b); texfiles.append(fn)
hdr={'v':1,'bounds':d['bounds'],'yq':[Y0,Y1],'palette':d['palette'],'pcolors':cu.tolist(),'layout':layout,'floors':d['floors'],'slopes':d['slopes'],'rooms':d['rooms'],'interact':d['interact'],'tex':texfiles,'texMeshes':texm}
json.dump(hdr,open(OUT+'/map.json','w'),separators=(',',':'))
print(os.path.getsize(OUT+'/map.dat'), os.path.getsize(OUT+'/map.json'))
