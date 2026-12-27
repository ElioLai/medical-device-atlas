const synonyms={
 pulse:'血氧仪 指夹 脉搏 血氧饱和度 oximetry SpO2',ecg:'心电图 ECG EKG 12导联',patch:'便携心电 记录器',monitor:'多参数监护仪 床旁监护 patient monitor',
 cuff:'血压计 BP 袖带',probe:'温度计 热敏电阻',infrared:'测温枪 额温枪 红外温度计',
 ultrasound:'B超 超声波 超声仪 超声诊断仪',xray:'X光机 X射线机 DR 拍片机 radiography',ct:'CT机 断层扫描',mri:'核磁 核磁共振 MR',
 chemistry:'体外诊断 生化分析仪 分光光度计 比色',glucose:'体外诊断 血糖测试仪',counter:'体外诊断 血球仪 血常规 血液分析仪 细胞计数仪',
 pump:'输液泵 输注泵 蠕动泵',ventilator:'呼吸机 通气机'
}
function cover(d){
 return '<div class="cover"><img alt="" src="'+(thumbs[d.id]||'')+'"></div>'
}
function library(){
 $('#extra').innerHTML='<div class="intro"><div><h1>'+tr('设备总览|Device library')+'</h1><p>'+tr('选一台设备，从结构看到信号，再加入干扰做对照。|Explore a device, follow its signals and introduce interference.')+'</p></div><label id="search">'+icon('search')+'<input type="search" aria-label="'+tr('搜索设备|Search devices')+'" placeholder="'+tr('搜索设备、缩写或部件|Search devices or components')+'" value="'+attr(query)+'"></label></div><div class="categories">'+[-1,0,1,2,3].map(n=>btn((n<0?tr('全部|All'):tr(families[n]))+'  '+order.filter(k=>n<0||data[k].group===n).length,'filter',n,filter===n)).join('')+'</div><div id="collection"></div>'
 $('#search input').oninput=e=>{query=e.target.value;cards()}
 cards()
}
function cards(){
 const term=query.toLowerCase().replace(/[\s-]/g,'')
 let html=''
 for(let i=0;i<4;i++){
  if(filter>=0&&filter!==i)continue
  const ids=order.filter(k=>{
   let d=data[k]
   return d.group===i&&[d.id,synonyms[k],...terms[k].map(t=>t[0]),d.title,d.code,d.tag,...d.parts,families[i],['','', 'IVD',''][i]].join(' ').toLowerCase().replace(/[\s-]/g,'').includes(term)
  })
  if(!ids.length)continue
  html+='<section class="family"><div><h2>'+tr(families[i])+'</h2><p>'+tr(familyNote[i])+'</p></div><div class="cards">'+ids.map(k=>{
   const d=data[k]
   return '<a href="#'+k+'" data-id="'+k+'">'+cover(d)+'<small>'+n2(d.index)+'　'+d.code+'</small><h3>'+tr(d.title)+icon('arrow',18)+'</h3><p>'+tr(d.tag)+'</p></a>'
  }).join('')+'</div></section>'
 }
 $('#collection').innerHTML=html||'<p class="noresults">'+tr('没有匹配的设备。试试“心电”或“CT”。|No matches. Try ECG or CT.')+'</p>'
}
function comparison(){
 const selected=pair.map(k=>data[k])
 const chooser=(d,i)=>'<div class="compareTitle"><select aria-label="'+tr(i?'第二台设备|Second device':'第一台设备|First device')+'" data-pair="'+i+'">'+order.map(k=>'<option value="'+k+'" '+(k===d.id?'selected':'')+'>'+tr(data[k].title)+'</option>').join('')+'</select><a href="#'+d.id+'">'+cover(d)+'<span>'+tr('进入实验室|Open lab')+icon('arrow',16)+'</span></a></div>'
 const rows=[['工作原理|Principle','tag'],['输入|Input','input'],['输出|Output','output'],['干扰或异常|Disturbances','faults'],['准确性|Accuracy','quality'],['工程复核|Verification','check']]
 $('#extra').innerHTML='<div class="intro"><div><h1>'+tr('原理对比|Compare principles')+'</h1><p>'+tr('选择两台设备，看直接观察量、推算结果和误差来源有什么不同。|Choose two devices to compare inputs, outputs and sources of error.')+'</p></div></div>'+
 '<div class="pairings">'+[['ecg','monitor'],['probe','infrared'],['xray','ct'],['ct','mri'],['chemistry','glucose'],['pump','ventilator']].map(([a,b],i)=>anchor('compare/'+a+'/'+b,['心电与监护|ECG / Monitor','两种测温|Thermometers','X 光与 CT|X-ray / CT','CT 与 MRI|CT / MRI','两种 IVD|IVD techniques','两种执行机构|Actuators'][i],'',pair[0]===a&&pair[1]===b)).join('')+'</div>'+
 '<section id="comparison"><div class="pair"><h3>'+tr('选择设备|Devices')+'</h3>'+selected.map(chooser).join('')+'</div>'+
 rows.map(([title,key])=>'<div class="pair"><h3>'+tr(title)+'</h3>'+selected.map(d=>'<p>'+(key==='faults'?d.faults.slice(1).map(tr).join(' · '):tr(d[key]))+'</p>').join('')+'</div>').join('')+'</section>'
 document.querySelectorAll('[data-pair]').forEach(s=>s.onchange=()=>{
  const i=+s.dataset.pair,other=1-i,a=pair.slice()
  if(a[other]===s.value)a[other]=pair[i]
  a[i]=s.value;location.hash='compare/'+a.join('/')
 })
}
function accuracyLab(){
 $('#extra').innerHTML='<div class="intro"><div><h1>'+tr('准确性与重复性|Accuracy and repeatability')+'</h1><p>'+tr('对同一个参考做八次模拟测量。改变固定偏移和随机波动的大小，看看点落在哪里。|Measure the same reference eight times. Change offset and scatter and watch the points move.')+'</p></div></div>'+
 '<div class="presets">'+['均值居中、分散小|Centered · tight','均值偏移、分散小|Offset · tight','均值居中、分散大|Centered · spread','均值偏移、分散大|Offset · spread'].map((s,i)=>btn(s,'preset',i)).join('')+'</div>'+
 '<section class="errorLab"><div class="sampleMap"><h3>'+tr('每次结果与参考的差 · 无单位|Difference from reference · unitless')+'</h3><div id="map"></div><div class="legend"><span>'+tr('参考值|Reference')+'</span><span>'+tr('测量均值|Sample mean')+'</span><span>'+tr('单次结果|Reading')+'</span></div></div><div class="sliders">'+
 '<label>'+tr('固定偏移|Fixed offset')+'<output id="outB"></output><input type="range" id="bias" min="-15" max="15" value="'+bias+'"></label>'+
 '<label>'+tr('波动大小|Scatter')+'<output id="outS"></output><input type="range" id="spread" min="0" max="15" value="'+spread+'"></label><div id="stats" aria-live="polite"></div></div></section>'+
 '<div class="trio definitions">'+concept('准确性|Accuracy','指测得值与真值接近的程度。实际评价常借助带有不确定度的参考。这里没有给设备打准确率分数。|Closeness of a measured value to a true value. Evaluation typically uses a reference with uncertainty. This is not a device accuracy score.','quality')+
 concept('重复性|Repeatability','在相同条件下重复测量，看各次结果彼此接近的程度。点很集中，仍可能整体偏向一侧。|Agreement of repeated measurements under repeatability conditions. A tight cluster may still be off center.','rotate')+
 concept('分辨力|Resolution','能区分多细小的变化，与测得准不准是不同问题。多显示一位小数不能消除系统偏差。|The smallest detectable change is a separate question. An extra display digit does not correct bias.','math')+'</div>'+
 '<details><summary>'+tr('计算方法与技术依据|Calculation and references')+'</summary><p>'+tr('固定八个均值为零的示例扰动，缩放后加上固定偏移。均值偏差为样本均值减参考，样本标准差的分母使用 n − 1。仅示意无量纲差值，不计参考不确定度。|Eight fixed zero-mean deviations are scaled and shifted. Mean deviation is the sample mean minus reference. Sample standard deviation uses n − 1. Differences are unitless and reference uncertainty is omitted.')+'</p>'+sourceLinks(['accuracy','precision','repeat','resolution'])+'</details>'
 $('#bias').oninput=e=>{bias=+e.target.value;updateAccuracy()}
 $('#spread').oninput=e=>{spread=+e.target.value;updateAccuracy()}
 updateAccuracy()
}
function updateAccuracy(){
 const {readings,mean,sd}=repeats(bias,spread)
 const px=v=>314+v*7.9
 const num=v=>(v>.01?'+':'')+(abs(v)<.01?0:v).toFixed(1)
 let svg='<svg viewBox="0 0 600 327" role="img" aria-label="'+tr('八次模拟读数与参考的差|Eight differences from reference')+'">'
 for(let x=-30;x<=30;x+=10)svg+='<path d="M'+px(x)+' 16V292" stroke="#e6eef7"/><text x="'+px(x)+'" y="316" font-size="16" text-anchor="middle" fill="#587087">'+x+'</text>'
 svg+='<path d="M314 10V292" stroke="#159683" stroke-width="3"/><path d="M'+px(mean)+' 10V292" stroke="#ed963a" stroke-width="3" stroke-dasharray="6 5"/>'
 readings.forEach((v,i)=>{
  const y=29+i*35
  svg+='<text x="8" y="'+(y+6)+'" fill="#536d8b" font-size="16">'+n2(i)+'</text><path d="M314 '+y+'H'+px(v)+'" stroke="#83b4fa" stroke-width="3"/><circle cx="'+px(v)+'" cy="'+y+'" r="7.2" fill="#0b69e3" stroke="white" stroke-width="2"/>'
 })
 $('#map').innerHTML=svg+'</svg>'
 $('#outB').value=num(bias);$('#outS').value=spread
 $('#stats').innerHTML='<div><span>'+tr('均值与参考之差|Mean minus reference')+'<b>'+num(mean)+'</b></span><span>'+tr('样本标准差|Sample SD')+'<b>'+sd.toFixed(1)+'</b></span></div><p>'+
 tr(abs(mean)>.01?'均值偏离参考。|The mean is off center. ':'均值与参考重合。|The mean matches the reference. ')+tr(spread?'改变波动大小，观察各次读数之间的距离。|Change scatter to see how repeat readings separate.':'八次结果相同。检查它们是否都在参考线上。|Identical readings. Are they on the reference line?')+'</p>'
 document.querySelectorAll('[data-do="preset"]').forEach((b,i)=>b.classList.toggle('on',bias===[0,12,0,12][i]&&spread===[2,2,14,14][i]))
}
