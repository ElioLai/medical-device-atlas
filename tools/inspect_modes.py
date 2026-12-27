"""Compact sheets for visual QA of model modes and controlled comparisons."""
from render import *
with sync_playwright() as pw:
 b=pw.chromium.launch(channel="chrome",args=['--enable-unsafe-swiftshader'])
 p=setup(1160,810,b)
 files=[];maps=[]
 for k in IDS:
  p.evaluate("k=>location.hash=k",k)
  p.wait_for_function("k=>testAtlas.id===k",arg=k)
  for mode in (0,1,2):
   p.locator(f'button[data-do=mode][data-val="{mode}"]').click()
   p.wait_for_timeout(65)
   path=CHECKS/f'{k}-mode-{mode}.png'
   p.locator('#stage').screenshot(path=str(path))
   files.append(path)
  if k in ['ultrasound','xray','ct','mri']:
   for j in [0,1,2,3]:
    p.locator(f'#conditions button[data-val="{j}"]').click()
    p.wait_for_timeout(90)
    path=CHECKS/f'{k}-plot-{j}.png'
    p.locator('#plot').screenshot(path=str(path));maps.append(path)
 for i in range(2):montage(files[i*24:i*24+24],CHECKS/f'modes{i}.png',3,(360,205))
 montage(maps,CHECKS/'imaging.png',4,(310,265))
 b.close()
 assert not errors,errors
