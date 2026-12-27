"""Create user and source bundles from an explicit allowlist. Verify in this project."""
from pathlib import Path as P
import sys,os,subprocess,json,zipfile,hashlib,re,tempfile
sys.dont_write_bytecode=True
sys.path.insert(0,str(P(__file__).resolve().parents[1]))
from build import REVIEW,CHECKS,ROOT
from playwright.sync_api import sync_playwright
os.environ['TEMP']=os.environ['TMP']=str(CHECKS)

def sha(p):
 return hashlib.sha256(p.read_bytes()).hexdigest()

def safe_files(path,ext):
 return [p for p in sorted(path.rglob('*')) if p.is_file() and p.suffix in ext]

def verify_no_private(p):
 if p.suffix.lower() in {'.html','.js','.cjs','.py','.md','.json','.webmanifest','.txt'}:
  content=p.read_text(encoding='utf8')
  for pattern in [r'(?i)[a-z]:[\\/]Users[\\/]',r'(?i)https://(?:drive|docs)\.google\.com/',r'(?i)file:///[a-z]:[\\/]']:
   assert not re.search(pattern,content),('private link',p.name)
  if p.suffix=='.html' and REVIEW in p.parents:
   assert 'window.testAtlas' not in content and 'MIT License' in content
   assert '/*code*/' not in content
def pack(name,items):
 out=ROOT/name
 with zipfile.ZipFile(out,'w',compression=zipfile.ZIP_DEFLATED,compresslevel=7) as z:
  for p,arc in items:
   verify_no_private(p)
   if name.startswith('离线') and p.name=='使用说明.md':
    z.writestr(arc,p.read_text(encoding='utf8').replace('](审阅/',']('))
   else:z.write(p,arc)
 with zipfile.ZipFile(out) as z:
  assert z.testzip() is None
  assert len(z.namelist())==len(set(z.namelist()))
 print(out.name,out.stat().st_size,sha(out)[:12],flush=True)
 return out

def verify():
 base=sha(REVIEW/'index.html');total=0
 for w in [320,390,844,768,1024,1366]:
  for lang in ['zh','en']:
   v=json.loads((CHECKS/f'{w}-{lang}.json').read_text(encoding='utf8'))
   assert v['sha256']==base and not v['browserErrors'] and len(v['checks'])==16
   for row in v['checks']:
    assert not row['errors'] and not row['pins']
    total+=row['coverage']
 extra=json.loads((CHECKS/'extras.json').read_text(encoding='utf8'))
 assert extra['sha256']==base and not extra['errors']
 pwa=json.loads((CHECKS/'pwa.json').read_text(encoding='utf8'))
 assert not pwa['errors'] and len(pwa['offlineReopens'])==4
 interactions=json.loads((CHECKS/'interactions.json').read_text(encoding='utf8'))
 assert len(interactions)==3 and all(not r['errors'] for r in interactions)
 print('covered states:',total,len(extra['states']))
 return total

def main():
 total=verify()
 sourceFiles=[ROOT/'LICENSE']
 for path,extensions in [('src',{'.css','.js','.html','.webp','.json','.svg','.webmanifest'}),('tools',{'.js','.py','.cjs'}),('vendor',{'.js','.txt'})]:
  sourceFiles+=safe_files(ROOT/path,extensions)
 sourceFiles+=[ROOT/s for s in ['README.md','使用说明.md','build.py','pwa_test.py','test.py','signals.cjs','checks/资料与教学边界.md','checks/release.md']]
 for k in ['extras.json','interactions.json','pwa.json','numeric.json','direct.log','pages.json','models.png','imaging.png','1366-library-zh.png','390-review-zh.png','1366-pulse.png','1366-accuracy-zh.png','390-ct-comparison.png']:
  sourceFiles.append(CHECKS/k)
 sourceFiles+=sorted(CHECKS.glob('*-zh.json'))+sorted(CHECKS.glob('*-en.json'))
 source=pack('源码与核验-DeviceAtlas.zip',[(p,p.relative_to(ROOT)) for p in sourceFiles])
 pages=safe_files(REVIEW,{'.html','.svg','.webmanifest','.js'})
 assert len([p for p in pages if p.suffix=='.html'])==18
 extra=['LICENSE','使用说明.md','checks/资料与教学边界.md','vendor/THREE-LICENSE.txt']
 product=pack('离线试学-医疗器械图谱.zip',[(p,p.relative_to(REVIEW)) for p in pages]+[(ROOT/p,p) for p in extra])
 run=tempfile.TemporaryDirectory(prefix='bundle-check-',dir=CHECKS)
 test=P(run.name).resolve();assert test.parent==CHECKS.resolve()
 with zipfile.ZipFile(source) as z:z.extractall(test/'source')
 subprocess.run([sys.executable,'-B','build.py'],cwd=test/'source',check=True)
 for f in pages:
  assert sha(f)==sha(test/'source/审阅'/f.relative_to(REVIEW)),f.name
 with zipfile.ZipFile(product) as z:
  for n in ['index.html','设备总览.html','设备/02 十二导联心电图机.html']:
   z.extract(n,test/'offline')
 failures=[]
 with sync_playwright() as pw:
  b=pw.chromium.launch(channel='chrome',args=['--enable-unsafe-swiftshader'])
  for n in ['index.html','设备总览.html','设备/02 十二导联心电图机.html']:
   p=b.new_page(offline=True,reduced_motion='reduce')
   p.on('request',lambda r:failures.append(r.url) if r.url.startswith('http') else None)
   p.on('pageerror',lambda e:failures.append(e.stack))
   p.goto((test/'offline'/n).as_uri())
   if n=='设备总览.html':
    p.wait_for_selector('.cards a')
    p.locator('a[data-id=counter]').click()
   p.wait_for_selector('#scene canvas',timeout=9000)
   p.locator('#conditions button').last.click()
   assert p.locator('#conditions .on').get_attribute('data-val')=='3'
   p.close()
  b.close()
 assert not failures,failures
 result={'states':total,'filesRebuilt':len(pages),'browserErrors':failures,'archives':{p.name:{'sha256':sha(p),'bytes':p.stat().st_size} for p in (source,product)},'files':{p.relative_to(REVIEW).as_posix():sha(p) for p in pages}}
 (CHECKS/'package.json').write_text(json.dumps(result,ensure_ascii=False,indent=2),encoding='utf8')
 run.cleanup()
 print('offline archive opens and source rebuilds identically',flush=True)
if __name__=='__main__':main()
