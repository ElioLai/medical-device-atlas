"""Render original WebGL posters and review sheets using the local preview build."""
from pathlib import Path as P
import base64,os,sys
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw
ROOT=P(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT))
sys.dont_write_bytecode=True
from build import IDS, SRC, CHECKS
PREVIEW=CHECKS/'preview/index.html'
os.environ["TEMP"]=os.environ["TMP"]=str(CHECKS)
errors=[]
def setup(w,h,b,mobile=False):
 p=b.new_page(viewport=dict(width=w,height=h),is_mobile=mobile,has_touch=mobile,reduced_motion='reduce',offline=True)
 p.on('pageerror',lambda e:(print('ERROR',e.stack,flush=True),errors.append(str(e))))
 p.on('console',lambda m:print(m.type,m.text[:180],flush=True) if m.type in ('warning','error') else None)
 p.set_default_timeout(8000)
 p.goto(PREVIEW.as_uri())
 p.wait_for_function('window.testAtlas?.ready')
 return p
def montage(files,path,columns=4,size=(345,230)):
 from math import ceil
 res=Image.new('RGB',(size[0]*columns,(size[1]+24)*ceil(len(files)/columns)),(242,248,254))
 dr=ImageDraw.Draw(res)
 for i,f in enumerate(files):
  a=Image.open(f).convert('RGBA');a.thumbnail(size)
  x=i%columns*size[0];y=i//columns*(size[1]+24)
  res.paste(a,(x+(size[0]-a.width)//2,y),a)
  dr.text((x+8,y+size[1]-8),f.stem,fill='#193d70')
 res.save(path)
def render(b):
 p=setup(1366,768,b)
 p.screenshot(path=str(CHECKS/'initial.png'),full_page=True)
 p.add_style_tag(content='#stage{width:510px!important;min-height:355px!important;height:355px!important} #floor{display:none}')
 files=[]
 for k in IDS:
  p.evaluate("k=>location.hash=k",k)
  p.wait_for_function("k=>testAtlas.id===k",arg=k)
  p.wait_for_timeout(60)
  uri=p.evaluate('testAtlas.snapshot()')
  f=SRC/'thumbs'/(k+'.webp')
  f.write_bytes(base64.b64decode(uri.split(',')[1]))
  files.append(f)
  print(k,f.stat().st_size,p.evaluate('testAtlas.parts'),flush=True)
 p.close()
 montage(files,CHECKS/'models.png',4,(347,238))
def review(b):
 for w,h in [(1366,768),(390,844)]:
  p=setup(w,h,b,w<600)
  files=[]
  for k in IDS:
   p.evaluate("k=>location.hash=k",k)
   p.wait_for_function("k=>testAtlas.id===k",arg=k)
   p.wait_for_timeout(85)
   f=CHECKS/f'{w}-{k}.png'
   p.screenshot(path=str(f),full_page=True)
   files.append(f)
  montage(files,CHECKS/f'{w}-all.png',4,(362,310 if w>600 else 490))
  for k in ['catalog','quality','compare/ecg/monitor']:
   p.evaluate("k=>location.hash=k",k)
   p.wait_for_timeout(255)
   p.screenshot(path=str(CHECKS/(str(w)+'-'+k.split('/')[0]+'.png')),full_page=True)
  p.close()
if __name__=='__main__':
 with sync_playwright() as pw:
  b=pw.chromium.launch(channel='chrome',args=['--enable-unsafe-swiftshader'])
  (review if '--review' in sys.argv else render)(b)
  b.close()
 assert not errors,errors
