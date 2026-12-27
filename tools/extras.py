"""Check the final library, comparison, accuracy and viewer dialogs at different widths."""
import sys,os,json,hashlib
from pathlib import Path as P
sys.path.insert(0,str(P(__file__).resolve().parents[1]))
sys.dont_write_bytecode=True
from build import REVIEW,CHECKS
from playwright.sync_api import sync_playwright
os.environ['TEMP']=os.environ['TMP']=str(CHECKS)
errors=[];states=[]
def check(p,key,take=False):
 p.wait_for_timeout(94)
 size=p.viewport_size
 w=size['width'];h=size['height']
 issues=p.evaluate("""()=>{
 let problems=[]
 if(document.documentElement.scrollWidth>innerWidth+1)problems.push('page overflow')
 for(const x of document.querySelectorAll('dialog[open],select,h1,h2,h3,p,summary,button,a,dt,dd,.top,.intro,.cards,.pair,.scrub')){
  if(x.offsetWidth&&x.clientWidth&&x.scrollWidth>x.clientWidth+2)problems.push(x.tagName+':'+x.innerText.slice(0,45)+' '+x.scrollWidth+'>'+x.clientWidth)
 }
 const anchors=[...document.querySelectorAll('#sections a,#lang,#logo')].map(e=>e.getBoundingClientRect()).sort((a,b)=>a.x-b.x)
 if(anchors.some((a,i)=>i&&a.x<anchors[i-1].right-1))problems.push('main navigation overlap')
 const imgs=[...document.querySelectorAll('img')].filter(e=>e.offsetWidth)
 if(imgs.some(x=>!x.naturalWidth))problems.push('image load')
 return problems
}""")
 states.append([key,w,h,len(issues)])
 if issues:errors.append([key,w,issues[:4]]);print(errors[-1],flush=True)
 if take or issues:p.screenshot(path=str(CHECKS/f'{w}-{key}.png'),full_page=not p.locator('dialog[open]').count())
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome',args=['--enable-unsafe-swiftshader'])
 for w,h in [(320,568),(390,844),(844,390),(650,900),(871,690),(1024,768),(1366,768),(1920,1080)]:
  p=b.new_page(viewport={'width':w,'height':h},is_mobile=w<=844,has_touch=w<=844,offline=True,reduced_motion='reduce')
  p.set_default_timeout(9000)
  p.on('pageerror',lambda e:errors.append(e.stack))
  p.on('request',lambda r:errors.append(r.url) if r.url.startswith('http') else None)
  p.goto((REVIEW/'设备总览.html').as_uri());p.wait_for_selector('.cards a')
  for lang in ('zh','en'):
   if lang=='en':
    p.click('#lang')
    p.click('#sections [href="#catalog"]')
   check(p,'library-'+lang,w in (1366,390) and lang=='zh')
   p.click('#sections [href^="#compare/"]')
   p.wait_for_selector('.compareTitle select')
   p.evaluate("location.hash='compare/ct/mri'")
   check(p,'pair-'+lang,w in (1366,390) and lang=='zh')
   p.click('#sections [href="#quality"]')
   p.wait_for_selector('input#bias')
   p.click('[data-do=preset][data-val="2"]');p.click('#extra summary')
   check(p,'accuracy-'+lang,w in (1366,390) and lang=='zh')
   p.evaluate("location.hash='mri'")
   p.wait_for_selector('#lab h1')
   p.click('#step button')
   check(p,'jump-'+lang,w in (1366,320) and lang=='zh')
   p.click('#jump .groups [href="#ct"]')
   p.wait_for_function("document.querySelector('#ident small').textContent==='CT'")
   p.click('#conditions [data-val="3"]');p.click('#signalHead .ref:not(.on)') if not p.locator('#signalHead .ref.on').count() else None
   p.click('[data-do=chart]')
   check(p,'chart-'+lang,w in (1366,390,320) and lang=='zh')
   p.click('[data-do=dismiss]')
   p.click('#levels [data-val="0"]')
   p.click('.glossary summary')
   check(p,'concepts-'+lang)
   p.click('#levels [data-val="3"]');p.click('[data-do=answer][data-val="1"]')
   check(p,'review-'+lang,w in (1366,390) and lang=='zh')
  p.close()
 b.close()
out={'sha256':hashlib.sha256((REVIEW/'index.html').read_bytes()).hexdigest(),'states':states,'errors':errors}
(CHECKS/'extras.json').write_text(json.dumps(out,ensure_ascii=False,indent=2),encoding='utf8')
print(len(states),'states inspected',len(errors),'errors')
assert not errors
