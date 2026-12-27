"""Use an isolated loopback origin, then close the server and reopen offline."""
import os,sys,json,threading,http.server,functools
from pathlib import Path
from playwright.sync_api import sync_playwright
from urllib.parse import quote,urlparse
sys.dont_write_bytecode=True
from build import CHECKS, REVIEW
os.environ['TEMP']=os.environ['TMP']=str(CHECKS)
class Local(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*args): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Local,directory=str(REVIEW)))
threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome',args=['--enable-unsafe-swiftshader'])
 c=b.new_context(reduced_motion='reduce')
 url='http://127.0.0.1:'+str(srv.server_port)+'/'
 errors=[];seen=[]
 c.on('request',lambda r:errors.append(r.url[:120]) if r.url.startswith('http') and not r.url.startswith(url) else None)
 c.on('page',lambda p:p.on('pageerror',lambda e:errors.append(e.stack)))
 p=c.new_page()
 p.goto(url)
 p.wait_for_function('navigator.serviceWorker.controller!==null',timeout=12000)
 p.wait_for_selector('#scene canvas')
 p.close()
 paths=json.loads((CHECKS/'pages.json').read_text(encoding='utf8'))
 named=quote(paths['ct'])
 p=c.new_page();p.goto(url+named)
 p.wait_for_selector('#scene canvas')
 assert '断层' in p.title()
 p.close()
 srv.shutdown();srv.server_close();c.set_offline(True)
 for endpoint in ['', 'index.html#monitor',quote('设备总览.html'),named]:
  p=c.new_page();p.set_default_timeout(9000)
  print('reopen',endpoint,flush=True)
  res=p.goto(url+endpoint)
  assert res.from_service_worker
  if 'html' in endpoint and endpoint==quote('设备总览.html'):
   p.wait_for_selector('.cards a')
   assert p.locator('.cards a').count()==16
   p.locator('[data-id=mri]').click()
  else:
   p.wait_for_selector('#scene canvas')
   if endpoint==named: assert '断层' in p.title()
   p.click('#sections a[href="#catalog"]')
   p.locator('[data-id=mri]').click()
  p.wait_for_function("document.title.includes('磁共振')")
  p.locator('#conditions button').nth(3).click()
  assert '金圈' in p.locator('#effect').inner_text()
  seen.append(endpoint)
  p.close()
 result={'version':b.version,'offlineReopens':seen,'errors':errors}
 (CHECKS/'pwa.json').write_text(json.dumps(result,ensure_ascii=False,indent=2),encoding='utf8')
 b.close()
 print('offline reopening',len(seen),errors);assert not errors
