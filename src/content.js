// Each record describes a teaching model. “|” separates Chinese and English.
const order=['pulse','ecg','patch','monitor','cuff','probe','infrared','ultrasound','xray','ct','mri','chemistry','glucose','counter','pump','ventilator']
const families=['生理测量|Vital signs','医学影像|Imaging','体外诊断|In vitro','输注与呼吸|Delivery & ventilation']
const data={}
function lesson(id,d){
 if(!order.includes(id)||id in data) throw Error('Unexpected device '+id)
 const n=order.indexOf(id)
 d.id=id;d.index=n;d.group=n<7?0:n<11?1:n<14?2:3
 d.parts=d.chain.map(v=>v[0]);d.notes=d.chain.map(v=>v[1])
 d.faults=['基准|Baseline',...d.cases.map(v=>v[0])]
 d.effects=[d.base,...d.cases.map(v=>v[1])]
 data[id]=d
}
let en=false
const tr=s=>s?.split('|')[+en]||s?.split('|')[0]||''
const n2=i=>String(i+1).padStart(2,'0')
const familyNote=[
 '比较光、电、压力和温度信号，分清传感器读数与算法估计。|Compare light, voltage, pressure and temperature with the estimates derived from them.',
 '同一组几何体模，看看回声、投影和空间编码如何形成不同的图像。|Explore echoes, projections and spatial encoding using geometric test objects.',
 'IVD 是体外诊断这一类产品的统称。这里用三个例子比较光强、电流和阻抗脉冲。|In vitro diagnostics (IVD) is a family of products. Compare light intensity, current and impedance pulses.',
 '跟踪指令、运动和实际输送的差别。这里只演示机构与反馈。|Separate the command, the motion and the delivered effect. Mechanisms and feedback only.'
]
