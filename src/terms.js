// Just-in-time vocabulary. Keep the concise explanations beside each device.
const terms={
pulse:[
 ['光电容积描记（PPG）|Photoplethysmography (PPG)','用光学信号跟踪局部血容量随时间的变化。|An optical technique for tracking local blood volume changes over time.'],
 ['灌注|Perfusion','这里指局部组织中的血流供应。指端灌注弱时，脉动成分可能更难分辨。|Blood supply to local tissue. A weak finger pulse can make the pulsatile component hard to resolve.']],
ecg:[
 ['电极|Electrode','和被测对象接触、拾取电位的物理部件。|A physical contact that senses electrical potential.'],
 ['导联|Lead','按规定把不同位置的电位组合起来得到的一种观察角度。同一电极可参与多个导联。|A view formed from a defined combination of potentials. A single electrode can contribute to several leads.']],
patch:[
 ['差模|Differential mode','两个输入之间不相同的部分。信号和干扰都可能以差模出现。|The difference between two inputs. It can contain both the wanted signal and interference.'],
 ['共模|Common mode','两端相对同一参考一起变化的部分，理想差分可消除相同的分量。|The part shared by the two inputs relative to a reference. Ideal subtraction rejects it.']],
monitor:[
 ['通道|Channel','一个信号从传感器到显示的独立处理路径，部分硬件也可以共用。|A processing path from sensor to display. Some hardware can be shared.'],
 ['时间戳|Timestamp','说明某个样本或事件对应的时刻。采集、传输和显示时刻可能不同。|A time label for a sample or event. Acquisition, transmission and display can occur at different times.']],
cuff:[
 ['示波法|Oscillometry','从袖带内的压力振荡特征估计血压的方法。|A method for estimating blood pressure from pressure oscillations in a cuff.'],
 ['包络|Envelope','把快速波动的强弱概括成一条较慢变化的轮廓。|A slower contour that describes changes in the size of rapid oscillations.']],
probe:[
 ['负温度系数（NTC）|Negative temperature coefficient','在本例中，温度升高时电阻减小。|In this sensor, resistance falls as temperature rises.'],
 ['热惯性|Thermal inertia','探头有热容量，吸热和散热需要时间，所以读数会滞后。|The probe stores heat. Warming and cooling take time, causing a delay.']],
infrared:[
 ['视场|Field of view','探测器接收辐射的角度范围，距离会影响覆盖的面积。|The angular region seen by a detector. Distance changes the area it covers.'],
 ['发射率|Emissivity','表面与相同温度下理想黑体的热辐射发射能力之比。|Thermal emission of a surface relative to an ideal blackbody at the same temperature.']],
ultrasound:[
 ['声阻抗|Acoustic impedance','描述声压和质点振动速度关系的量。相邻介质的声阻抗差会影响反射。|A relation between sound pressure and particle velocity. A mismatch at an interface affects reflection.'],
 ['声影|Acoustic shadow','某个结构使后方回声变弱，从而形成的暗区。|A dark region where an intervening structure reduces returning echoes.']],
xray:[
 ['衰减|Attenuation','射线通过材料时，原传播方向上的强度因吸收和散射等作用减小。|A reduction in the original beam due to absorption and scattering.'],
 ['投影|Projection','把同一路径上多个深度的信息合在一起形成的二维表示。|A two-dimensional view that combines contributions from multiple depths.']],
ct:[
 ['正弦图|Sinogram','把许多方向的投影排成图像。理想平行束下，偏离中心的一个点会留下正弦形轨迹。|A stack of projections. With ideal parallel beams, an off-center point traces a sinusoid.'],
 ['反投影|Backprojection','把每个方向的投影数据沿采集路径分回图像网格。|Spreading each projection back across the image grid along its measurement direction.']],
mri:[
 ['射频（RF）|Radiofrequency (RF)','磁共振系统用射频脉冲激励，再接收相应的变化信号。|An MR system transmits RF excitation and receives a changing signal in response.'],
 ['k 空间|K-space','按空间频率组织的原始数据。中心和外围分别偏重较缓和较快的空间变化。|Raw data arranged by spatial frequency. Central and outer regions emphasize slower and faster spatial changes.']],
chemistry:[
 ['体外诊断（IVD）|In vitro diagnostics (IVD)','通过体外检测来自人体的样本获取信息的产品类别，包含仪器、试剂和系统。|Products including instruments, reagents and systems that examine human specimens outside the body.'],
 ['空白|Blank','不包含待测贡献、用于估计背景的对照。合适的空白随检测方法而异。|A reference designed to exclude the contribution of interest. The appropriate blank varies by method.']],
glucose:[
 ['安培法|Amperometry','把电极电流作为主要测量信号的电化学方法。|An electrochemical approach that uses electrode current as its measured signal.'],
 ['跨阻放大|Transimpedance amplification','把输入电流转换为与之相关的输出电压，方便后续数字采样。|Converting an input current to a related output voltage for sampling.']],
counter:[
 ['阻抗|Impedance','表示电路对电流的阻碍和相位关系。本页聚焦电阻性变化。|The relationship between voltage and current, including phase. Here the focus is resistive change.'],
 ['重合|Coincidence','两个颗粒在检测区出现得太近，读出系统无法把它们分成两个独立事件。|Particles pass so close together that the reader cannot resolve separate events.']],
pump:[
 ['容积式输送|Positive displacement','把一段液体隔开，再通过机构运动将它向前推。|Isolate a volume of liquid and move it forward mechanically.'],
 ['脉动|Pulsation','瞬时输送随滚轮周期发生起伏，即使较长时间的平均值保持稳定。|Instantaneous delivery can vary over the roller cycle even if its longer-term average is steady.']],
ventilator:[
 ['容积流量|Volumetric flow','单位时间通过某一截面的气体体积。这里用正负号区分方向。|Volume passing a cross section per time, with sign indicating direction here.'],
 ['积分|Integration','把每小段时间的流量乘以时间长度再累加，得到净容积变化的近似值。|Add flow times interval duration over small intervals to estimate net volume change.']]
}
function glossary(d){
 const a=terms[d.id]
 return '<details class="glossary"><summary>'+tr('关键词|Key terms')+'　'+a.map(([k])=>tr(k)).join(' · ')+'</summary><dl>'+a.map(([k,v])=>'<div><dt>'+tr(k)+'</dt><dd>'+tr(v)+'</dd></div>').join('')+'</dl></details>'
}
