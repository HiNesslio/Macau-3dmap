"""Build the README's vector artwork from the repository's actual models.

Dependencies: numpy, Pillow. Run from the repository root.
Buildings are projected independently and are not at a shared scale.
"""
import math
import json
from pathlib import Path
import struct
from collections import defaultdict
import numpy as np
from PIL import Image, ImageDraw

WIDTH, HEIGHT, GROUND = 1200, 430, 351
INK='#173c32'

def rot(q):
    x,y,z,w=q
    return np.array([[1-2*y*y-2*z*z,2*x*y-2*z*w,2*x*z+2*y*w],
                     [2*x*y+2*z*w,1-2*x*x-2*z*z,2*y*z-2*x*w],
                     [2*x*z-2*y*w,2*y*z+2*x*w,1-2*x*x-2*y*y]])

def mesh(path):
    b=Path(path).read_bytes()
    n=struct.unpack_from('<I',b,12)[0]
    j=json.loads(b[20:20+n]); data=memoryview(b)[28+n:]
    def acc(i):
        a=j['accessors'][i]; view=j['bufferViews'][a['bufferView']]
        kind=np.dtype({5121:'u1',5123:'<u2',5125:'<u4',5126:'<f4'}[a['componentType']])
        n={'SCALAR':1,'VEC3':3}[a['type']]
        return np.ndarray((a['count'],n),kind,data,view.get('byteOffset',0)+a.get('byteOffset',0),
                          strides=(view.get('byteStride',n*kind.itemsize),kind.itemsize))
    def visit(i,parent):
        node=j['nodes'][i]; tr=np.eye(4)
        tr[:3,:3]=rot(node.get('rotation',[0,0,0,1]))*node.get('scale',[1,1,1])
        tr[:3,3]=node.get('translation',[0,0,0]); matrix=parent@tr
        if 'mesh' in node:
            for p in j['meshes'][node['mesh']]['primitives']:
                v=acc(p['attributes']['POSITION'])@matrix[:3,:3].T+matrix[:3,3]
                ix=acc(p['indices']).reshape(-1,3) if 'indices' in p else np.arange(len(v)).reshape(-1,3)
                rgb=j['materials'][p.get('material',0)].get('pbrMetallicRoughness',{}).get('baseColorFactor',[1,1,1,1])[:3]
                yield v[ix], sum(rgb)/3
        for child in node.get('children',[]):
            yield from visit(child,matrix)
    return [p for n in j['scenes'][j.get('scene',0)]['nodes'] for p in visit(n,np.eye(4))]

def simplify(p, eps=1.1):
    if len(p)<3: return p
    a=np.array(p[0]); d=np.array(p[-1])-a; points=np.array(p)
    q=points-a
    v=np.linalg.norm(q,axis=-1) if not d.any() else np.abs(d[0]*q[:,1]-d[1]*q[:,0])/np.linalg.norm(d)
    i=int(v.argmax())
    if v[i]>eps: return simplify(p[:i+1],eps)[:-1]+simplify(p[i:],eps)
    return [p[0],p[-1]]

def trace(mask):
    edges = defaultdict(list)
    hh,ww=mask.shape
    def take(start_delta,end_delta,neighbor):
        yp,xp=np.where(mask & ~neighbor)
        for x,y in zip(xp.tolist(),yp.tolist()):
            edges[x+start_delta[0],y+start_delta[1]].append((x+end_delta[0],y+end_delta[1]))
    p=np.pad(mask,1)
    take((0,0),(1,0),p[:hh,1:ww+1])
    take((1,0),(1,1),p[1:hh+1,2:ww+2])
    take((1,1),(0,1),p[2:hh+2,1:ww+1])
    take((0,1),(0,0),p[1:hh+1,:ww])
    paths=[]
    while edges:
        start=next(iter(edges)); cur=start; pts=[start]
        while cur in edges:
            end=edges[cur].pop()
            if not edges[cur]: del edges[cur]
            cur=end;pts.append(cur)
            if cur==start: break
        if len(pts)<8 or pts[-1]!=start: continue
        area=sum(x*v-y*u for (x,y),(u,v) in zip(pts,pts[1:]))
        if abs(area)<13: continue
        v=simplify(pts)
        if len(v)>3:
            paths.append('M'+'L'.join(f'{x},{y}' for x,y in v[:-1])+'Z')
    return ''.join(paths)

def panel(path, cx, maxwidth, maxheight, angle, palette):
    parts=mesh(path); pitch=.12
    yc,ys=math.cos(angle),math.sin(angle); pc,ps=math.cos(pitch),math.sin(pitch)
    def project(a):
        x,y,z=np.moveaxis(a,-1,0); v=x*ys+z*yc
        return np.stack((x*yc-z*ys,-y*pc+v*ps,v*pc+y*ps),axis=-1)
    xyz=np.concatenate([t for t,_ in parts])
    p=project(xyz); lo=p.min(axis=(0,1));hi=p.max(axis=(0,1))
    factor=min(maxwidth/(hi-lo)[0],maxheight/(hi-lo)[1])
    projected=p[:,:,:2]*factor+[cx-(hi[0]+lo[0])*factor/2,GROUND-hi[1]*factor]
    cross=np.cross(xyz[:,1]-xyz[:,0],xyz[:,2]-xyz[:,0]); mag=np.maximum(np.linalg.norm(cross,axis=1),1e-9)
    light=np.abs((cross@np.array([.29,.72,.63]))/mag)
    tint=np.concatenate([np.full(len(t),c) for t,c in parts])
    shades=np.clip(np.round(1+2.9*light+2.7*tint),1,len(palette)).astype(int)
    im=Image.new('L',(WIDTH,HEIGHT)); dra=ImageDraw.Draw(im)
    for i in np.argsort(p[:,:,2].mean(axis=1)):
        dra.polygon([tuple(a) for a in projected[i]],fill=int(shades[i]))
    arr=np.asarray(im)
    out=[f'<path fill="{palette[0]}" fill-rule="evenodd" d="{trace(arr>0)}"/>']
    for i,color in enumerate(palette[1:],2):
        d=trace(arr==i)
        if d: out.append(f'<path fill="{color}" fill-rule="evenodd" d="{d}"/>')
    return ''.join(out)

header='''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 430" role="img" aria-labelledby="title description">
<title id="title">Macau in three forms</title>
<desc id="description">Illustrated from Macau-3dmap models: Macau Tower, Grand Lisboa and the Ruins of St Paul's, not to scale.</desc>
<defs><clipPath id="frame"><rect width="1200" height="430" rx="26"/></clipPath></defs>
<g clip-path="url(#frame)">
<rect width="1200" height="430" fill="#f6f2e9"/>
<path fill="#e3ede7" d="M0 173C146 135 263 168 380 221S681 303 844 236s250-75 356-35V430H0Z"/>
<g fill="none" stroke="#b9cfc3" stroke-width="1.6">
<path d="M-40 251C116 193 254 204 375 259S674 336 829 282s298-84 414-43"/>
<path d="M-40 282C116 223 252 229 365 282S689 356 836 304s288-80 410-51"/>
<path d="M-40 313C116 254 252 256 366 308S682 378 842 331s286-83 404-50"/>
</g>
<circle cx="926" cy="118" r="52" fill="#ebc478"/>
<path fill="#f6f2e9" opacity=".55" d="M0 350H1200V430H0Z"/>
<path d="M52 350H1148" stroke="#90a99a" stroke-width="2"/>
<g font-family="ui-sans-serif,system-ui,sans-serif" fill="#173c32">
<text x="51" y="61" font-size="27" font-weight="700" letter-spacing="3">MACAU IN THREE FORMS</text>
</g>
'''
panels=[
 ('dist/imports/macau-tower.glb',205,245,225,-.24,['#1c483d','#295648','#366958','#568272','#83a695','#b9cbbb']),
 ('dist/city/m-grand.glb',592,315,249,.15,['#503b36','#715043','#886047','#9e754f','#bc8d54','#ddb777']),
 ('dist/imports/ruins-st-pauls.glb',969,333,165,-.16,['#4e5345','#656851','#84795e','#a39472','#c1aa86','#e5d3aa'])]
footer='''<g fill="#173c32" font-family="ui-sans-serif,system-ui,sans-serif" font-size="30" font-weight="650" text-anchor="middle">
<text x="205" y="396">Macau Tower</text><text x="592" y="396">Grand Lisboa</text><text x="969" y="396">Ruins of St Paul’s</text>
</g></g></svg>'''
Path('assets/readme/macau-landmarks.svg').write_text(header+'\n'.join(panel(*p) for p in panels)+footer)
