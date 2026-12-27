"""Offline browser regression. The release build has no test hooks."""
import argparse,os,sys,json,hashlib
from pathlib import Path as P
sys.dont_write_bytecode=True
from build import CHECKS,REVIEW,ROOT,IDS,NAMES
from playwright.sync_api import sync_playwright
os.environ['TEMP']=os.environ['TMP']=str(CHECKS)
parser=argparse.ArgumentParser()
parser.add_argument('--preview',action='store_true')
parser.add_argument('--widths',default='1366,390,320,844')
parser.add_argument('--quick',action='store_true')
parser.add_argument('--direct',action='store_true')
args=parser.parse_args()
folder=CHECKS/'preview' if args.preview else REVIEW
url=(folder/'index.html').as_uri()
source=(ROOT/'tools/qa.js').read_text(encoding='utf8')
heights={1366:768,390:844,320:568,844:390,1024:768,768:1024,1280:720,1536:864,360:800,425:920,650:920,875:630,1920:1080}
def snap(p,name):
 p.wait_for_timeout(160)
 p.screenshot(path=str(CHECKS/(name+'.png')),full_page=True)
def new(b,w,errors,url=url,motion=False):
 p=b.new_page(viewport={'width':w,'height':heights.get(w,820)},locale='zh-CN',is_mobile=w<950,has_touch=w<950,offline=True,reduced_motion='no-preference' if motion else 'reduce')
 p.set_default_timeout(11000)
 p.on('pageerror',lambda e:errors.append(e.stack))
 p.on('console',lambda m:errors.append(m.text[:250]) if m.type=='error' else None)
 p.on('request',lambda r:errors.append('network '+r.url) if r.url.startswith('http') else None)
 p.goto(url)
 p.wait_for_selector('#scene canvas')
 p.wait_for_selector('h1')
 return p
def go(p,k):
 p.evaluate('k=>location.hash=k',k)
 p.wait_for_function("k=>location.hash==='#'+k&&document.title.includes(document.querySelector('#ident h1')?.firstChild?.textContent?.trim()||'----')",arg=k)
 p.wait_for_timeout(45)
def test_matrix(b,width,en):
 errors=[];rows=[]
 name=str(width)+('-en' if en else '-zh')
 p=new(b,width,errors)
 if en:p.click('#lang')
 for k in IDS:
  go(p,k)
  if not en:assert NAMES[k] in p.title(),[k,p.title()]
  if en:assert p.locator('html').get_attribute('lang')=='en'
  data=p.evaluate(source,{'quick':args.quick})
  if data['errors']:print(name,k,data['errors'][:1],flush=True)
  rows.append({'id':k,**data})
  if data['errors'] or data['pins']:snap(p,name+'-'+k+'-issues')
 p.close()
 result={'width':width,'language':'en' if en else 'zh','browser':b.version,'sha256':hashlib.sha256((folder/'index.html').read_bytes()).hexdigest(),'browserErrors':errors,'checks':rows}
 (CHECKS/(name+'.json')).write_text(json.dumps(result,ensure_ascii=False,indent=2),encoding='utf8')
 print(name,sum(d['coverage'] for d in rows),'states',sum(len(d['errors']) for d in rows),'layout/flow errors',sum(len(d['pins']) for d in rows),'pins',len(errors),'JS/network errors',flush=True)
 return errors+[e for d in rows for e in d['errors']+d['pins']]
def direct(b):
 errors=[];paths=json.loads((CHECKS/'pages.json').read_text(encoding='utf8'))
 for key,rel in paths.items():
  p=new(b,1366,errors,(REVIEW/rel).as_uri())
  assert NAMES[key] in p.title(),key
  p.locator('#conditions button').nth(1).click()
  assert p.locator('#conditions button.on').get_attribute('data-val')=='1'
  p.click('#sections a[href="#catalog"]')
  p.wait_for_selector('.cards a')
  p.locator('.cards a').last.click()
  p.wait_for_function("document.title.includes('呼吸机')")
  p.close()
 print('direct pages',len(paths),errors,flush=True)
 return errors
if __name__=='__main__':
 with sync_playwright() as pw:
  b=pw.chromium.launch(channel='chrome',args=['--enable-unsafe-swiftshader'])
  findings=[]
  if args.direct:
   findings+=direct(b)
  else:
   for width in [int(x) for x in args.widths.split(',') if x]:
    for en in [False,True]:findings+=test_matrix(b,width,en)
  b.close()
  if findings:print('Findings:',len(findings),findings[:4]);sys.exit(1)
