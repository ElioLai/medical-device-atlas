// Exercises the same DOM events as the UI for all device states.
// Physical pointer, touch and keyboard gestures are checked separately by test.py.
async ({quick})=>{
 const one=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
 const wait=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))
 const errors=[],coverage=[],pins=[]
 const sel=(k,i)=>'[data-do="'+k+'"]'+(i==null?'':'[data-val="'+i+'"]')
 let state='',title=one('h1').innerText
 function check(condition,note){
  if(!condition)errors.push(title+' '+state+' '+note)
 }
 function tap(k,i,area=''){
  const b=one(area+' '+sel(k,i))
  if(!b||b.disabled)throw Error(title+' '+state+' missing or disabled: '+k+' '+i)
  b.click()
 }
 function layout(){
  coverage.push(state)
  check(document.documentElement.scrollWidth<=innerWidth+1,'viewport overflow '+document.documentElement.scrollWidth+' vs '+innerWidth)
  for(let m of all('button,a,h1,h2,h3,p,#component strong,#phase,.scrub label,summary')){
   if(!m.offsetWidth)continue
   if(m.clientWidth>0)check(m.scrollWidth<=m.clientWidth+2,'text overflow '+m.outerHTML.slice(0,86)+' '+m.scrollWidth+' vs '+m.clientWidth)
  }
  const r=one('#mode').getBoundingClientRect(),p=one('#phase').getBoundingClientRect()
  check(r.right<p.left-1,'mode/phase collision '+r.right+' '+p.left)
  const c=one('#scene canvas')
  if(c)check(c.width>1&&c.height>1,'renderer not sized')
 }
 await wait()
 state='base';layout()
 const cv=one('#plot'),initial=cv.toDataURL()
 check(all('#chain button').length===5,'expected 5 components')
 check(all('#levels button').length===4,'expected four learning levels')
 check(all('#reader .concept').length===3,'expected basic concepts')
 check(all('#conditions .faults button').length===4,'condition count')
 one('#reader .glossary summary').click()
 check(all('#reader dd').length===2,'glossary missing')
 state='terms';layout()
 one('#reader .glossary summary').click()
 for(let i=1;i<4;i++){
  state='fault '+i
  tap('fault',i,'#conditions')
  await wait()
  check(cv.toDataURL()!==initial,'chart has not changed')
  check(one('#effect').textContent.length>7,'missing explanation')
  layout()
  if(!quick){
   tap('baseline',null,'#signalHead');await wait()
   check(one('#signalHead .ref').classList.contains('on'),'no baseline overlay')
   tap('baseline',null,'#signalHead')
  }
 }
 tap('fault',0,'#conditions');await wait()
 check(cv.toDataURL()===initial,'baseline not restored')
 for(let n=0;n<5;n++){
  state='part '+n
  tap('part',n,'#chain');await wait()
  check(!one('#component').hidden&&one('#component p').textContent.length>8,'missing note')
  check(one('#chain .on')?.textContent===one('#pin span')?.textContent,'wrong part name')
  const tag=one('#pin span').getBoundingClientRect(),stage=one('#stage').getBoundingClientRect(),tool=one('#tools').getBoundingClientRect(),mode=one('#mode').getBoundingClientRect(),phase=one('#phase').getBoundingClientRect()
  const intersect=(a,b)=>a.right>b.left&&a.left<b.right&&a.bottom>b.top&&a.top<b.bottom
  if(one('#pin').hidden||tag.left<stage.left||tag.right>stage.right||intersect(tag,tool)||intersect(tag,mode)||intersect(tag,phase))pins.push({title,n,label:one('#pin span').innerText})
  layout()
 }
 tap('part',-1,'#component')
 if(!quick){
  for(let i of [0,2,1]){
   state='mode '+i;tap('mode',i);await wait();layout()
   check(one('#mode .on').dataset.val===String(i),'mode not activated')
  }
 }
 tap('level',1)
 state='L2';layout()
 check(all('#reader [data-do=try]').length===3,'L2 trials')
 tap('try',2);await wait()
 check(one('#conditions .on').dataset.val==='2'&&one('#signalHead .ref.on'),'trial not applied')
 tap('level',2)
 for(let i=0;i<3;i++){
  state='L3 '+i;tap('depth',i);layout()
  check(one('#reader .explain').textContent.length>10,'L3 missing explanation')
 }
 check(all('.sources a').length>=1&&all('.sources a').every(a=>a.href.startsWith('https://')&&a.rel.includes('noreferrer')),'source links')
 tap('level',3)
 for(let i=0;i<2;i++){
  state='L4 '+i;tap('case',i);layout()
  const feedback=[]
  for(let j=0;j<2;j++){
   tap('answer',j)
   feedback.push(one('.feedback').className)
   check(one('.feedback').innerText.length>8,'empty feedback')
   layout()
  }
  check(feedback[0]!==feedback[1],'feedback identical')
 }
 tap('level',0)
 return {title,coverage:coverage.length,errors,pins}
}
