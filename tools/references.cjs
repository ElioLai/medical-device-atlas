// Generate a traceable, human-readable offline source index from the same lesson records.
const fs=require('node:fs')
const input=['content.js','terms.js',...fs.readdirSync('src/lessons').sort().map(f=>'lessons/'+f)]
const {data,order,terms,families}=new Function(input.map(f=>fs.readFileSync('src/'+f,'utf8')).join('\n')+'\nreturn {data,order,terms,families}')()
const sources=JSON.parse(fs.readFileSync('src/sources.json','utf8'))
const zh=s=>s.split('|')[0],serial=n=>String(n+1).padStart(2,'0')
const catalog=['# 医疗器械图谱 · 资料与教学边界',
'2026-12-27 通过厂商、监管机构、计量机构和学术作者公开材料核对。下列链接供手动查阅。网页未标版本时，以标题、章节或主题及 URL 定位。PDF 页码优先采用文档印刷页或指定图表编号，在线阅读器页序可能不同。',
'每页的工作原理与术语参照所列资料。模型的形状、组件位置、色彩、事件和故障注入均为独立教学设计。数值、时间和轨迹是无量纲合成量，不能用来推断产品性能。对照只在同一行、同一观察窗内进行。厂商示例用于解释一种实现，不能推及同类产品的全部架构。',
'本地使用无需联网。引用不表示背书。资料版权归原权利人，项目未收录原文档或商业图片。']
let prior=-1
function cite(key){
 const [name,part,url]=sources[key]
 return '- ['+name+']('+url+')<br>\n  '+part
}
for(const key of order){
 const d=data[key]
 if(prior!==d.group)catalog.push('## '+zh(families[prior=d.group]))
 catalog.push('### '+serial(d.index)+' '+zh(d.title))
 catalog.push(zh(d.tag)+' '+zh(d.scope))
 catalog.push('关键词包括'+terms[key].map(x=>zh(x[0])).join('、')+'。对照情景包括'+d.faults.slice(1).map(zh).join('、')+'。')
 catalog.push('**准确性与复核**　'+zh(d.quality)+' '+zh(d.check))
 catalog.push(d.refs.map(cite).join('\n'))
}
catalog.push('## 准确性、精密度、重复性和分辨力',
'采用 JCGM 国际计量学词汇。准确性描述接近真值的程度，不定义通用百分数。模拟中以参考为零点，显示均值与参考之差以及样本标准差。分辨力、重复性、偏移和临床有效性需要分别看待。',
['accuracy','precision','repeat','resolution'].map(cite).join('\n'))
catalog.push('## 本地依赖','页面使用 [Three.js r188](https://github.com/mrdoob/three.js/tree/r188) 的 three.core.js、three.module.js 和 RoundedBoxGeometry.js。依照 [MIT 许可](../vendor/THREE-LICENSE.txt) 在每个 HTML 中保留版权和许可文字。动态导入路径在构建时改为本地 Blob。未引入厂商固件、商标图、用户数据或外部运行脚本。')
fs.writeFileSync('checks/资料与教学边界.md',catalog.join('\n\n')+'\n')
console.log('reference index written',Object.keys(sources).length)
