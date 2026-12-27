"""Real pointer and keyboard tasks, touch emulation and no-WebGL fallback."""
import os, json, sys, hashlib
from pathlib import Path as P
ROOT=P(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT))
sys.dont_write_bytecode=True
from build import CHECKS, REVIEW
from playwright.sync_api import sync_playwright
os.environ['TEMP']=os.environ['TMP']=str(CHECKS)
url=((CHECKS/'preview' if '--preview' in sys.argv else REVIEW)/'index.html').as_uri()
def snap(p,name):
 p.wait_for_timeout(150)
 p.screenshot(path=str(CHECKS/(name+'.png')),full_page=True)

def run(b,w,disable=False):
 errors=[];touch=w<800
 p=b.new_page(viewport=dict(width=w,height=844 if touch else 805),is_mobile=touch,has_touch=touch,offline=True)
 p.on('pageerror',lambda e:errors.append(e.stack))
 p.on('request',lambda r:errors.append(r.url) if r.url.startswith('http') else None)
 p.on('console',lambda m:errors.append(m.text[:170]) if m.type=='error' else None)
 p.set_default_timeout(8000)
 if disable:p.add_init_script("const get=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(k,...a){return k==='webgl2'?null:get.call(this,k,...a)}")
 p.goto(url)
 p.wait_for_selector('#lab h1')
 def hit(s):
  b=p.locator(s).first
  if touch:b.tap()
  else:b.click()
 def btn(k,val=None,prefix=''):
  hit(prefix+' button[data-do="'+k+'"]'+('' if val is None else '[data-val="'+str(val)+'"]'))
 def trace():
  return p.eval_on_selector('#plot','e=>e.toDataURL()')
 def box(s):
  p.locator(s).scroll_into_view_if_needed()
  r=p.locator(s).bounding_box()
  return (r['x']+r['width']/2,r['y']+r['height']/2)
 def scene():
  p.locator('#scene').scroll_into_view_if_needed()
  r=p.locator('#scene').bounding_box()
  # Compare the model alone, excluding tool hover and browser focus outlines.
  return p.screenshot(clip=dict(x=r['x']+10,y=r['y']+62,width=r['width']-20,height=r['height']-134))
 def settle():p.wait_for_timeout(180)
 def ok():
  assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
  assert not errors,errors
 p.evaluate("""window.taps=[];for(let event of ['pointerdown','pointerup','touchstart','touchend','pointercancel','click'])document.addEventListener(event,e=>window.taps.push([event,e.timeStamp, e.target.closest('button')?.dataset.do||e.target.tagName,e.clientX,e.clientY]),true)""")
 start=trace();settle();assert start!=trace(),'no initial movement'
 btn('toggle',prefix='#tools');settle();a=trace();settle();assert a==trace(),'pause'
 if not disable:
  s='#scene canvas';p.locator(s).wait_for()
  base=scene();x,y=box(s)
  if touch:
   c=p.context.new_cdp_session(p)
   def drag(ty,points):
    c.send('Input.dispatchTouchEvent',dict(type=ty,touchPoints=[dict(x=a,y=b,id=j) for j,(a,b) in enumerate(points)]))
   drag('touchStart',[(x,y)])
   for i in range(1,6):drag('touchMove',[(x+13*i,y+4*i)])
   drag('touchEnd',[])
  else:
   p.mouse.move(x,y);p.mouse.down();p.mouse.move(x+120,y+52,steps=8);p.mouse.up()
  settle();assert scene()!=base,'drag'
  btn('reset');settle();after=scene()
  if after!=base:
   from PIL import Image,ImageChops,ImageStat
   from io import BytesIO
   delta=ImageChops.difference(Image.open(BytesIO(base)),Image.open(BytesIO(after)))
   means=ImageStat.Stat(delta).mean
   print('reset pixel mean absolute delta',means,flush=True)
   if max(means)>=.01:
    (CHECKS/'before.png').write_bytes(base);(CHECKS/'after.png').write_bytes(after)
    snap(p,'reset-page')
    print(p.evaluate('taps'),flush=True)
    print(p.evaluate("({top:scrollY, ph:document.querySelector('#phase').textContent, tools:document.querySelector('#tools').innerText})"))
   assert max(means)<.01,('reset',means,delta.getbbox())
  if touch:
   x,y=box(s)
   drag('touchStart',[(x-28,y),(x+28,y)])
   drag('touchMove',[(x-49,y),(x+49,y)])
   drag('touchEnd',[]);settle();assert scene()!=base,'pinch'
   btn('reset');settle()
  else:
   p.locator('#scene').press('ArrowLeft');settle();assert scene()!=base,'keyboard rotation'
   p.locator('#scene').press('Home');settle()
  btn('plus');settle();assert scene()!=base,'zoom'
  btn('minus');settle()
  x,y=box(s)
  if touch:p.touchscreen.tap(x,y)
  else:p.mouse.click(x,y)
  p.wait_for_selector('#component p')
  btn('part',-1,'#component')
  btn('stage');settle();assert p.locator('#stage').bounding_box()['width']>=w-3
  p.keyboard.press('Escape');settle();assert 'large' not in p.get_attribute('#stage','class')
  btn('mode',2);btn('mode',1)
 else:
  assert p.is_visible('#fallback') and p.eval_on_selector('#scene img','i=>i.naturalWidth>30')
  btn('part',2,'#chain');assert p.is_visible('#component')
  btn('part',-1,'#component')
 btn('jump')
 p.wait_for_selector('#jump[open]')
 assert p.locator('#jump .groups a').count()==16
 hit('#jump a[href="#pulse"]');settle()
 assert not p.is_visible('#jump')
 btn('baseline',prefix='#signalHead')
 assert p.locator('#conditions button.on').get_attribute('data-val')=='1'
 btn('fault',0,'#conditions')
 hit('details.glossary summary');settle()
 assert p.locator('.glossary dt').count()==2
 phases=[]
 for _ in range(3):
  btn('forward',prefix='#timeline');settle();phases.append(p.inner_text('#phase'))
 assert len(set(phases))==3,phases
 p.locator('#timeline input').press('Home');settle();assert '红光' in p.inner_text('#phase')
 p.locator('#timeline input').press('End');settle();assert '关灯' in p.inner_text('#phase')
 btn('fault',2,'#conditions');btn('baseline',prefix='#signalHead')
 btn('chart');p.wait_for_selector('#zoom[open]')
 btn('fault',3,'#zoomControls');settle();assert '遮挡' in p.inner_text('#zoomControls button.on[data-do=fault]')
 btn('toggle',prefix='#zoomControls');btn('forward',prefix='#zoomTimeline')
 p.keyboard.press('Escape');settle()
 assert not p.is_visible('#zoom')
 btn('level',3);btn('answer',0);assert p.is_visible('.feedback.wrong')
 btn('answer',1);assert p.is_visible('.feedback.right')
 btn('try',3,'#reader');assert p.is_visible('#conditions .on')
 ok()
 hit('#sections a[href="#catalog"]')
 p.wait_for_selector('.cards a')
 assert p.locator('.cards a').count()==16
 for j,n in enumerate([7,4,3,2]):
  btn('filter',j)
  assert p.locator('.cards a').count()==n
 btn('filter',-1)
 for term,n in [('IVD',3),('B超',1),('额温枪',1),('核磁共振',1),('心电',3),('输液泵',1),('X光机',1),('哈哈',0)]:
  p.fill('#search input',term)
  m=p.locator('.cards a').count()
  assert m==n,(term,m,n)
 p.fill('#search input','CT')
 hit('.cards a[data-id=ct]')
 p.wait_for_function("document.title.includes('断层')")
 btn('fault',3,'#conditions');btn('baseline',prefix='#signalHead')
 p.locator('#timeline input').fill('401')
 btn('part',2,'#chain')
 snap(p,str(w)+('-fallback' if disable else '-ct-comparison'))
 ok()
 hit('#sections a[href^="#compare/"]')
 p.wait_for_selector('.compareTitle select')
 p.locator('.compareTitle select').first.select_option('infrared');p.wait_for_function("location.hash.startsWith('#compare/infrared/') && document.querySelector('.compareTitle select').value==='infrared'")
 p.locator('.compareTitle select').last.select_option('probe');p.wait_for_function("location.hash==='#compare/infrared/probe' && document.querySelectorAll('.compareTitle select')[1].value==='probe'")
 settle();assert '表面' in p.inner_text('#comparison')
 p.go_back();p.wait_for_function("location.hash.startsWith('#compare/infrared/') && document.querySelector('.compareTitle select').value==='infrared'")
 hit('#sections a[href="#quality"]')
 p.wait_for_selector('#bias')
 btn('preset',1)
 assert '+12.0' in p.inner_text('#stats')
 p.locator('#bias').fill('0');p.locator('#spread').fill('0')
 assert p.locator('#stats b').all_text_contents()==['0.0','0.0']
 btn('preset',2);hit('#extra summary');assert p.locator('#extra details .sources a').count()==4
 hit('#lang');assert p.get_attribute('html','lang')=='en'
 ok()
 hit('#sections a[href="#catalog"]');p.wait_for_selector('.cards a')
 hit('.cards a[data-id=mri]');p.wait_for_function("document.title.includes('resonance')")
 btn('level',2);btn('depth',2)
 assert p.locator('.sources a').count()>=2
 snap(p,str(w)+('-fallback-en' if disable else '-en-mri'))
 ok();p.close()
 print(w,'touch',touch,'fallback',disable,'passed',flush=True)
 return dict(width=w,touch=touch,webgl=not disable,phases=phases,errors=errors)
if __name__=='__main__':
 with sync_playwright() as pw:
  b=pw.chromium.launch(channel='chrome',args=['--enable-unsafe-swiftshader'])
  jobs=[(1366,False),(390,False),(320,True)]
  if '--mobile' in sys.argv:jobs=jobs[1:]
  report=[run(b,w,v) for w,v in jobs]
  b.close()
  (CHECKS/'interactions.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf8')
