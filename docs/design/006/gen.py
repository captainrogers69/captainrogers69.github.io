# Writes root.html (ready to replace /index.html) and index.html (same page, paths adjusted to open from this folder).
import pathlib
from math import cos,sin,radians # worked out here, not in CSS: Chrome before 111 has no cos() or sin()
H=pathlib.Path(__file__).parent; ROOT=H.parents[2]
ring=[('weave-phone-up-next','weave'),('ae1-1','allevents'),('go2home-1','go2homes'),('ae1-4','allevents'),('intelligere2-1','intelligere'),('weave-phone-dark','weave'),('ae2-2','allevents'),('toskie-nearby','toskie'),('go2home-3','go2homes'),
('weave-phone-list','weave'),('ae2-3','allevents'),('go2home-4','go2homes'),('ae1-2','allevents'),('intelligere2-4','intelligere'),('toskie-assistant','toskie'),('ae1-3','allevents'),('go2home-2','go2homes'),('intelligere2-2','intelligere')]
from struct import unpack
def dim(n):
    b=(ROOT/'assets/img/screens'/f'{n}.webp').read_bytes(); i=b.find(b'\x9d\x01\x2a'); w,h=unpack('<HH',b[i+3:i+7]); return w&0x3fff,h&0x3fff
def img(n,alt,cls='',lazy=True):
    w,h=dim(n); return f'<img src="assets/img/screens/{n}.webp" width="{w}" height="{h}" alt="{alt}"'+(f' class="{cls}"' if cls else '')+(' loading="lazy"' if lazy else '')+'>'
seen=set(); R=''
for i,(n,a) in enumerate(ring):
    ang=i*20; side=' side' if ang%180 in(0,20,160) else ' low' if ang in(40,140,220,320) else ' mid'
    extra='' if a not in seen else ' tabindex="-1" aria-hidden="true"'; seen.add(a)
    name={'weave':'Weave','allevents':'AllEvents','go2homes':'Go2Homes','intelligere':'Intelligere','toskie':'Toskie'}[a]
    R+=f'<a class="fr{side}" style="--c:{cos(radians(ang)):.4f};--s:{sin(radians(ang)):.4f};--s2:{sin(radians(2*ang)):.4f}" href="#{a}" data-app="{a}" aria-label="{name}"{extra}>{img(n,"",lazy=bool(side))}</a>\n'
t=(H/'page.src.html').read_text().replace('<!--RING-->',R)
import re
t=re.sub(r'\{\{img ([\w-]+)\|([^|}]*)\|?([^}]*)\}\}',lambda m:img(m[1],m[2],m[3]),t)
(H/'root.html').write_text(t)
(H/'index.html').write_text(re.sub(r'(["\'(])(assets|public)/',r'\1../../../\2/',t))
