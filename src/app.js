const $=q=>document.querySelector(q)
let id=initial,view='lab',mode=1,part=-1,fault=0,level=0,depth=0,caseNo=0,answers=[-1,-1]
let time=.67,rate=1,paused=matchMedia('(prefers-reduced-motion: reduce)').matches
let compareBase=false,expanded=false,filter=-1,query='',pair=[id,data[id].match],bias=9,spread=2
const attr=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
const el=(name,i=0)=>'data-do="'+name+'" data-val="'+i+'"'
function btn(label,action,i=0,active=false,ic='',extra=''){
 const state=active?' class="on"':''
 return '<button '+el(action,i)+state+' '+extra+'>'+(ic?icon(ic):'')+tr(label)+'</button>'
}
function action(name,label,i=0,ic=name){
 const txt=attr(tr(label))
 return '<button '+el(name,i)+' aria-label="'+txt+'" title="'+txt+'">'+icon(ic)+'</button>'
}
function anchor(to,txt,ic='',active=false){
 return '<a href="#'+to+'"'+(active?' class="on" aria-current="page"':'')+'>'+(ic?icon(ic):'')+'<span>'+tr(txt)+'</span></a>'
}
function sourceLinks(keys){
 return '<div class="sources">'+keys.map(k=>{
  const [title,chapter,link]=sources[k]
  return '<a href="'+attr(link)+'" target="_blank" rel="noopener noreferrer"><div>'+title+'<small>'+chapter+'</small></div>'+icon('external',16)+'</a>'
 }).join('')+'</div>'
}
function head(){
 const lab=data[id]
 document.documentElement.lang=en?'en':'zh-CN'
 $('#logo strong').textContent=en?'Device Atlas':'医疗器械图谱'
 $('#sections').innerHTML=anchor(id,'实验室|Lab','lab',view==='lab')+anchor('catalog','设备总览|Library','catalog',view==='catalog')+anchor('compare/'+pair.join('/'),'原理对比|Compare','compare',view==='compare')+anchor('quality','准确性|Accuracy','quality',view==='quality')
 $('#lang').innerHTML=icon('globe',17)+(en?'中文':'English')
 document.title=tr(view==='lab'?lab.title:view==='catalog'?'设备总览|Device library':view==='compare'?'原理对比|Compare':'准确性|Accuracy')+' · Device Atlas'
 $('footer').innerHTML=icon('info',16)+'<span>'+tr('非比例教学模型，采用合成信号与几何体模。仅供原理学习，不用于诊疗、设备操作或性能判定。|Illustrative models, synthetic signals and geometric phantoms. For learning only. No clinical, operating or performance decisions.')+'</span>'
}
function controls(){
 $('#mode').innerHTML=['整机|Body','剖面|Cutaway','拆解|Explode'].map((v,i)=>btn(v,'mode',i,i===mode,'','aria-pressed="'+(i===mode)+'"')).join('')
 $('#tools').innerHTML=action('toggle',paused?'播放|Play':'暂停|Pause',0,paused?'play':'pause')+
  '<button '+el('rate')+' title="'+tr('演示速度|Playback speed')+'">'+rate+'×</button><i></i><span class="enable3d">'+
  action('reset','视角复位|Reset view')+action('minus','缩小|Zoom out')+action('plus','放大|Zoom in')+'<i></i></span>'+
  action('stage',expanded?'退出大图|Exit focus':'放大结构|Enlarge model',0,expanded?'shrink':'expand')
 $('#hint').innerHTML=icon('rotate',16)+tr('拖动旋转 · 点选组件|Drag to rotate · Select a part')
 $('#fallback').textContent=tr('静态结构预览 · WebGL 2 不可用|Static preview · WebGL 2 unavailable')
 $('#scene').setAttribute('aria-label',tr(data[id].title)+tr('，方向键旋转，Home 键复位|. Arrow keys rotate. Home resets the view.'))
 $('#stage').classList.toggle('large',expanded)
 document.body.classList.toggle('inStage',expanded)
 dirty=true
}
function updatePhase(){
 const s=$('#phase'),k=floor(time*2)%3,val=tr(phase(id,time,fault))
 if(s.textContent!==val)s.textContent=val
 s.style.color=id==='pulse'?['#cd304b','#7440be','#597188'][k]:'#2c629e'
}
function faultButtons(){
 return '<div class="faults">'+data[id].faults.map((a,k)=>btn(a,'fault',k,fault===k,'','aria-pressed="'+(k===fault)+'"')).join('')+'</div>'
}
function referenceButton(){
 const label=compareBase?(data[id].group===1?'并排对照|Side by side':'虚线为基准|Dashed baseline'):'对照|Compare'
 const hint=tr(!fault?'载入第一组干扰并对照基准|Compare the first disturbance with baseline':compareBase?'关闭对照|Hide comparison':'与基准对照|Compare with baseline')
 return '<button class="ref '+(compareBase?'on':'')+'" '+el('baseline')+' aria-pressed="'+compareBase+'" title="'+hint+'">'+icon('baseline',17)+tr(label)+'</button>'
}
const cycles={pulse:1.5,ecg:1,patch:1,monitor:5,ultrasound:4,xray:5,ct:7,mri:5,pump:TAU}
function period(){return cycles[id]||span[id]}
function seek(fraction){
 if(!paused){
  paused=true;controls()
  const z=$('#zoomControls [data-do=toggle]')
  if(z){z.innerHTML=icon('play');z.title=tr('播放|Play');z.setAttribute('aria-label',z.title)}
 }
 time=period()*clamp(fraction,0,.9999)
 dirty=true
}
function timeline(){
 const name=tr(id==='pulse'?'光源时序|LED timing':data[id].group===1?'扫描位置|Scan position':'演示进度|Playback')
 return '<div class="scrub"><label><span>'+name+'</span><input type="range" min="0" max="999" step="1" value="'+floor(frac(time/period())*1000)+'" aria-label="'+name+'"></label>'+action('forward','暂停并前进一步|Pause and advance',0,'next')+'</div>'
}
document.addEventListener('input',e=>{
 if(e.target.matches('.scrub input'))seek(+e.target.value/1000)
})
function observation(){
 const d=data[id],im=d.group===1,op=im?'成像观察|Image lab':'同步观察|Live traces'
 $('#signalHead').innerHTML='<h2>'+icon('trace',21)+tr(op)+'</h2><div>'+referenceButton()+action('chart','放大观察|Enlarge chart',0,'expand')+'</div>'
 $('#timeline').innerHTML=timeline()
 $('#conditions').innerHTML=faultButtons()
 $('#effect').textContent=tr(d.effects[fault])
 $('#observations').classList.toggle('image',im)
 $('#plot').setAttribute('aria-label',d.waves.map(tr).join(' · ')+'. '+tr(d.effects[fault]))
 if($('#zoom').open){
  $('#zoomHead').innerHTML='<h2>'+tr(d.title)+'</h2>'+action('dismiss','关闭|Close',0,'close')
  $('#zoomTimeline').innerHTML=timeline()
  $('#zoomControls').innerHTML=action('toggle',paused?'播放|Play':'暂停|Pause',0,paused?'play':'pause')+referenceButton()+faultButtons()
  $('#zoomNote').textContent=tr(d.effects[fault])+' '+tr(im?'均为几何体模。|Geometric phantom only.':'横向是演示时间。各行使用独立的相对刻度。|Time runs horizontally. Each row uses its own relative scale.')
 }
 updatePhase();dirty=true
}
function showChain(){
 const d=data[id],ic=symbols[id].split(' ')
 $('#chain').innerHTML=d.parts.map((s,i)=>btn(s,'part',i,i===part,ic[i],'aria-expanded="'+(i===part)+'"')).join('<i>'+icon('arrow',16)+'</i>')
 const c=$('#component')
 c.hidden=part<0
 $('#pin').hidden=part<0
 if(part>=0){
  $('#pin').innerHTML='<span>'+tr(d.parts[part])+'</span>'
  c.innerHTML='<div><strong>'+n2(part)+'　'+tr(d.parts[part])+'</strong><p>'+tr(d.notes[part])+'</p></div><div>'+action('part','上一环节|Previous part',(part+4)%5,'left')+
  action('part','下一环节|Next part',(part+1)%5,'right')+action('part','关闭解说|Close note',-1,'close')+'</div>'
 }
 highlight();dirty=true
}
function reveal(selector){$(selector).scrollIntoView({block:'nearest',behavior:'instant'})}
function selectPart(i){
 if(expanded){expanded=false;controls()}
 part=i===part?-1:i;showChain()
 if(part>=0)reveal('#component')
}
function concept(title,txt,ic){
 return '<div class="concept"><h3>'+icon(ic)+tr(title)+'</h3><p>'+tr(txt)+'</p></div>'
}
function renderStudy(){
 const d=data[id]
 $('#levels').innerHTML=['基础概念|Basics','干扰实验|Experiments','工作原理|Principles','工程复核|Review'].map((s,i)=>'<button '+el('level',i)+' class="'+(i===level?'on':'')+'" aria-pressed="'+(i===level)+'"><small>L'+(i+1)+'</small>'+tr(s)+'</button>').join('')
 const reader=$('#reader')
 if(level===0)reader.innerHTML='<div class="trio">'+concept(d.group===3?'能观察到什么|Observation':'直接测量|Measured',d.input,'sensor')+
 concept(d.group===3?'实际输出|Delivery':'得到什么|Derived',d.output,'panel')+concept('准确性怎么看|Accuracy',d.quality,'quality')+'</div>'
 if(level===0)reader.insertAdjacentHTML('beforeend',glossary(d))
 if(level===1)reader.innerHTML='<div class="subtitle">'+tr('先看基准，再分别改变一个条件。切换后会重算整个观察窗。|Start with baseline and change one condition at a time. Each change recomputes the full window.')+'</div><div class="trio">'+d.cases.map(([a,b],i)=>'<div class="concept"><h3>'+n2(i)+'　'+tr(a)+'</h3><p>'+tr(b)+'</p>'+btn('载入对照|Try comparison','try',i+1,fault===i+1,'play')+'</div>').join('')+'</div>'
 if(level===2){
  reader.innerHTML='<div class="segment">'+['通俗理解|Intuition','物理机制|Physics','技术依据|Sources'].map((s,i)=>btn(s,'depth',i,i===depth)).join('')+'</div><p class="explain">'+tr([d.intro,d.physics,d.scope][depth])+'</p>'+(depth===2?sourceLinks(d.refs):'')
 }
 if(level===3){
  const [f,q,a,b,answer,why]=d.quiz[caseNo],picked=answers[caseNo]
  reader.innerHTML='<div class="quiz"><section><div class="segment">'+[0,1].map(i=>btn(i?'误区辨析|Misconception':'故障案例|Fault case','case',i,i===caseNo)).join('')+'</div><h3>'+tr(q)+'</h3><div class="choices">'+[a,b].map((s,i)=>btn(s,'answer',i,picked===i)).join('')+'</div>'+
  (picked>=0?'<p class="feedback '+(picked===answer?'right':'wrong')+'" role="status"><b>'+tr(picked===answer?'正确。|Correct. ':'再想一想。|Try again. ')+'</b>'+tr(why)+'</p>':'')+
  btn('回到模型验证|Test in the model','try',f,false,'play')+'</section>'+concept('复核思路|Engineering check',d.check,'quality')+'</div>'
 }
}
function quickMenu(){
 const menu=$('#jump')
 menu.innerHTML='<div class="menuHead"><h2 id="jumpTitle">'+tr('切换设备|Switch devices')+'</h2>'+action('closeMenu','关闭|Close',0,'close')+'</div><div class="groups">'+families.map((title,n)=>'<div><h3>'+tr(title)+'</h3>'+order.filter(k=>data[k].group===n).map(k=>anchor(k,n2(data[k].index)+'　'+tr(data[k].title),'',id===k)).join('')+'</div>').join('')+'</div>'+anchor('catalog','查看全部模型和介绍|Browse models and summaries','catalog')
 menu.showModal()
}
$('#jump').addEventListener('click',e=>{
 const b=e.currentTarget.getBoundingClientRect()
 if(e.target.closest('a')||e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)$('#jump').close()
})
function showLab(){
 const d=data[id],n=d.index
 $('#ident').innerHTML='<h1>'+tr(d.title)+' <small>'+d.code+'</small></h1><p>'+tr(d.tag)+'</p>'
 $('#step').innerHTML='<button class="all" data-do="jump" aria-label="'+tr('快速切换设备|Switch devices')+'">'+icon('list',17)+tr('设备目录|Devices')+'</button><a href="#'+order[(n+order.length-1)%order.length]+'" aria-label="'+tr('上一设备|Previous device')+'">'+icon('left')+'</a><span>'+n2(n)+' / '+order.length+'</span><a href="#'+order[(n+1)%order.length]+'" aria-label="'+tr('下一设备|Next device')+'">'+icon('right')+'</a>'
 $('#more').innerHTML=anchor('compare/'+id+'/'+d.match,tr('对比 |Compare with ')+tr(data[d.match].title),'compare')+anchor('quality','准确性与重复性|Accuracy and repeatability','quality')
 controls();observation();showChain();renderStudy();fit()
}
function changeFault(i){
 fault=i
 if(!fault)compareBase=false
 observation()
 if(level===1)renderStudy()
}
function renderView(newDevice=false){
 $('#boot').hidden=true;$('main').hidden=false
 $('#lab').hidden=view!=='lab';$('#extra').hidden=view==='lab'
 head()
 if(view==='lab'){
  showLab()
  if(newDevice){create();resetView()}
  fit();dirty=true
 }else if(view==='catalog')library()
 else if(view==='compare')comparison()
 else accuracyLab()
}
function navigate(){
 const [key,a,b]=(location.hash.slice(1)||landing).split('/')
 if($('#zoom').open)$('#zoom').close()
 if($('#jump').open)$('#jump').close()
 if(expanded){expanded=false;controls()}
 const before=id
 if(['catalog','compare','quality'].includes(key))view=key
 else{view='lab';id=order.includes(key)?key:initial}
 if(view==='compare'&&order.includes(a)&&order.includes(b)&&a!==b)pair=[a,b]
 if(before!==id||!started){
  fault=level=depth=caseNo=0;part=-1;answers=[-1,-1];compareBase=false
  time=.67;mode=1;pair=[id,data[id].match]
  if(view==='compare'&&order.includes(a)&&order.includes(b)&&a!==b)pair=[a,b]
 }
 const load=view==='lab'&&(!started||id!==built)
 renderView(load)
 if(view==='lab')built=id
 started=true;window.scrollTo(0,0)
}
let started=false,built=''
// On some touch browsers a preceding canvas fling suppresses the next
// synthesized click. Accept a single short, stationary tap on stage controls.
let controlTap=null
const stageNode=$('#stage')
stageNode.addEventListener('touchstart',e=>{
 const button=e.target.closest('button'),p=e.touches[0]
 controlTap=button&&e.touches.length===1?[button,p.clientX,p.clientY]:null
},{passive:true})
stageNode.addEventListener('touchmove',e=>{
 if(controlTap&&Math.hypot(e.touches[0].clientX-controlTap[1],e.touches[0].clientY-controlTap[2])>8)controlTap=null
},{passive:true})
stageNode.addEventListener('touchcancel',()=>controlTap=null)
stageNode.addEventListener('touchend',e=>{
 const tap=controlTap;controlTap=null
 if(!tap||!e.cancelable||e.touches.length||tap[0]!==e.target.closest('button'))return
 const point=e.changedTouches[0]
 if(Math.hypot(point.clientX-tap[1],point.clientY-tap[2])>8)return
 e.preventDefault();tap[0].click()
},{passive:false})
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-do]')
 if(!b)return
 const op=b.dataset.do,i=Number(b.dataset.val)
 switch(op){
 case 'language':en=!en;renderView();break
 case 'mode':mode=i;controls();create();break
 case 'part':selectPart(i);break
 case 'forward':{
  const steps=id==='pulse'?3:id==='ct'&&fault===1?24:data[id].group===1?96:id==='counter'?60:48
  seek(((floor(frac(time/period())*steps)+1.1)/steps)%1)
  break}
 case 'toggle':paused=!paused;controls();observation();break
 case 'rate':rate=rate===1?.5:rate===.5?.25:1;controls();break
 case 'reset':resetView();break
 case 'minus':case 'plus':zoom=clamp(zoom*(op==='plus'?1.18:1/1.18),.55,2.55);fit();break
 case 'stage':expanded=!expanded;controls();fit();if(!expanded)reveal('#stage');break
 case 'jump':quickMenu();break
 case 'closeMenu':$('#jump').close();break
 case 'chart':$('#zoom').showModal();observation();break
 case 'dismiss':$('#zoom').close();break
 case 'fault':changeFault(i);break
 case 'baseline':compareBase=!compareBase;if(!fault)changeFault(1);else observation();break
 case 'level':level=i;renderStudy();reveal('#study');break
 case 'depth':depth=i;renderStudy();reveal('#study');break
 case 'case':caseNo=i;renderStudy();reveal('#study');break
 case 'answer':answers[caseNo]=i;renderStudy();reveal('.feedback');break
 case 'try':compareBase=true;changeFault(i);$('#stage').scrollIntoView({block:'start'});break
 case 'filter':filter=i;query='';library();break
 case 'preset':[bias,spread]=[[0,2],[12,2],[0,14],[12,14]][i];accuracyLab();break
 }
 // Restore keyboard focus when controls are replaced by a language or state change.
 if(e.detail===0&&op!=='try'&&!b.isConnected)$(`button[data-do="${op}"][data-val="${b.dataset.val}"]`)?.focus({preventScroll:true})
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&expanded){expanded=false;controls();fit();return}
 if(e.key==='Escape'&&part>=0&&!$('#zoom').open&&!$('#jump').open&&!expanded){part=-1;showChain()}
})
$('#zoom').addEventListener('click',e=>{if(e.target===$('#zoom')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()}})
new ResizeObserver(()=>dirty=true).observe($('#plot'))
new ResizeObserver(()=>dirty=true).observe($('#bigPlot'))
let last=0
function frame(now){
 requestAnimationFrame(frame)
 if(view!=='lab'||document.hidden||(!dirty&&(paused||now-last<33)))return
 if(!paused)time+=min(.1,(now-last)/1000)*rate
 last=now
 renderModel();paintPlot($('#plot'));updatePhase()
 const q=floor(frac(time/period())*1000)
 $('#timeline input').value=q
 if($('#zoom').open)$('#zoomTimeline input').value=q
 if($('#zoom').open)paintPlot($('#bigPlot'),true)
 dirty=false
}
async function run(){
 await setup3D()
 window.addEventListener('hashchange',navigate)
 navigate();requestAnimationFrame(frame)
 if(location.protocol==='https:'||location.hostname==='127.0.0.1'||location.hostname==='localhost'){
  const manifest=document.createElement('link');manifest.rel='manifest';manifest.href='__BASE__manifest.webmanifest';document.head.append(manifest)
  if('serviceWorker' in navigator)navigator.serviceWorker.register('__BASE__sw.js').catch(()=>{})
 }
}
run().catch(e=>{$('#boot').hidden=false;$('#boot').textContent=e.message;console.error(e)})
