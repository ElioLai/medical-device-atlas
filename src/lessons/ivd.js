lesson('chemistry',{
 title:'生化分析仪 · 吸光度法|Photometric chemistry analyzer',code:'IVD · OPT',match:'glucose',
 tag:'让选定波段的光穿过比色杯，比较空白与样本的透射量。|Compare transmission through a blank and a sample at a selected wavelength.',
 input:'空白光强与样本透射光强。|Blank and sample light intensities.',
 output:'相对空白的吸光度。在适用范围内可再通过校准关系估计目标量。|Absorbance relative to a blank. A validated calibration can then estimate the target quantity.',
 quality:'光源稳定性、光程、空白、浑浊和杂散光都可能改变吸光度。重复测得相似结果不代表背景已被正确扣除。|Source stability, path length, blank, turbidity and stray light affect absorbance. Similar repeats do not prove correct blanking.',
 check:'以光学参考片和空白通道分别比较基线、重复性及不同透射水平下的偏差。先分辨光路变化与样本变化。|Compare blank and optical references for baseline, repeatability and level-dependent deviations. Separate optical effects from sample effects.',
 waves:['空白光强 I₀|Blank intensity I₀','透射光强 I|Transmitted intensity I','吸光度 A|Absorbance A'],
 chain:[
 ['光源|Source','发出用于光度测量的光。光源漂移会改变原始信号。|The source illuminates the optical path. Source drift can change raw readings.'],
 ['选波|Bandpass','滤光或分光结构选出需要观察的波段。|Filters or dispersive optics select a spectral band.'],
 ['比色杯|Cuvette','透明容器限定光程。模型中的有色块表示光学体模。|A clear cell sets the path length. Colored material represents an optical phantom.'],
 ['光电检测|Detector','检测剩余的光。散射、污迹或绕过样本的光也会改变接收量。|The detector measures remaining light. Scatter, marks or bypass light can change the reading.'],
 ['比值换算|Ratio','把透射光与参考相除再取负对数，得到吸光度。|Divide transmitted intensity by the reference and take the negative base-ten logarithm.']],
 base:'本例体模逐渐变深，透射量下降，吸光度上升。空白作为同一光源下的参考。|The synthetic phantom darkens. Transmission falls and absorbance rises relative to a blank.',
 cases:[
 ['光源变暗|Dim source','两路按相同比例减弱。同步空白参考抵消了本例的共同变化。|Both paths dim proportionately. A simultaneous matched blank cancels the shared change.'],
 ['杯壁污迹|Smudge','只有样本光路多了一处遮挡。透射量减少，按原空白换算出的吸光度偏大。|An obstruction affects only the sample path. Lower transmission increases apparent absorbance.'],
 ['杂散光|Stray light','额外光绕过光学体模到达探测器，暗样本的相对误差更明显。|Light bypasses the phantom. Its relative effect is larger at low transmission.']],
 intro:'照两片一样厚的有色玻璃。比较有玻璃时和没有颜色影响时收到的光，可以尽量分开灯本身和玻璃的作用。|Compare colored glass with a matched clear reference to separate the source from the material’s contribution.',
 physics:'A = −log₁₀(I / I₀)。理想均匀、低散射且适用的范围内，吸光度与光程和吸收物浓度成正比。散射、杂散光或反应条件变化都会限制这种换算。|A = −log₁₀(I / I₀). Under suitable low-scattering conditions absorbance is proportional to path length and absorber concentration. Scatter, stray light or reaction variation can limit this relationship.',
 scope:'IVD 是体外诊断产品的统称。本页只取吸光度检测支路，用两只光学体模示意同步对照。真实系统的空白时序和光路可能不同。|IVD covers many products. Only a photometric branch with two simultaneous optical references is shown. Real blank timing and paths vary.',
 refs:['ivd','hitachi','beer'],
 quiz:[
 [1,'两路都变暗，吸光度一定变大吗？|If both paths dim, must absorbance increase?','一定，灯变暗就是吸收变多|Yes, dimming means more absorption','不一定，先看比值|Not necessarily, compare the ratio',1,'本例两路按比例变化，I / I₀ 没变。|Here both scale equally, leaving I / I₀ unchanged.'],
 [2,'样本未变却读到更大吸光度，哪种情况合适？|Which fault can raise apparent absorbance for an unchanged sample?','样本杯壁遮光|An obstruction in the sample path','两路等比例变亮|Both brighten equally',0,'样本侧单独遮光会压低比值，吸光度升高。|An obstruction on one side lowers the ratio and raises absorbance.']]
})
lesson('glucose',{
 title:'电化学血糖仪|Electrochemical glucose meter',code:'IVD · EC',match:'chemistry',
 tag:'试条把化学响应转成微小电流，仪器再读出电流的变化。|A strip produces a small electrochemical current for the reader to measure.',
 input:'试条电极的响应电流和辅助温度信息。|Electrode response current and supporting temperature information.',
 output:'结合试条特性、温度与标定得到的估计。本页仅显示归一化电信号。|An estimate based on strip characteristics, temperature and calibration. The display here shows normalized electrical signals only.',
 quality:'试条状态、温湿度、干扰物和样本特性都可能引入偏差。读出电路重复性好，不能代表试条与仪器组合的准确性。|Strip condition, temperature, humidity, interferents and sample characteristics matter. Repeatable electronics do not establish accuracy of the entire system.',
 check:'用模拟电流单独核对前端零点与增益，再用适用的质量控制方法评价试条和仪器的整体响应。|Use a simulated current to separate electronic offset and gain, then assess the strip and meter together with applicable quality controls.',
 waves:['试条电流|Strip current','前端电压|Front-end voltage','补偿后相对响应|Corrected response'],
 chain:[
 ['试条|Strip','一次性试条包含响应区域和导电图案，仪器要与匹配的试条一起评价。|A strip contains a response region and tracks. Meter and compatible strip must be assessed together.'],
 ['电极|Electrodes','电极把化学过程与外部读出电路连接起来，本例仅给出合成电流。|Electrodes couple electrochemistry to the reader. Only synthetic current is provided.'],
 ['电流读出|Current AFE','跨阻放大器将微小电流转换为便于采样的电压。|A transimpedance stage converts small current to a measurable voltage.'],
 ['温度补偿|Correction','温度会改变试条响应，换算过程可结合温度信息修正。|Temperature changes strip response. Compensation can use temperature information.'],
 ['结果|Result','读出结果依赖试条、电路和校准关系。模型不计算真实浓度。|A result depends on strip, electronics and calibration. No actual concentration is computed.']],
 base:'三行依次表示试条、电路和换算后的响应。只比较相对变化，不显示浓度。|Compare strip, readout and corrected response. The traces have no concentration scale.',
 cases:[
 ['温度变化|Thermal','假设温度让试条灵敏度降低，前两行变小。模型中的理想补偿恢复第三行。|A hypothetical thermal sensitivity drop reduces the first two traces. Ideal compensation restores the third.'],
 ['接触不稳|Contact','电极接口间歇断开。数据出现空段，无法据此推断样本量。|An intermittent connection creates gaps. These cannot determine sample quantity.'],
 ['前端偏移|Offset','试条电流不变，电路增加了固定偏移。第二、三行一起偏离参考。|Strip current is unchanged. A readout offset shifts both downstream rows.']],
 intro:'像用一个转换器把看不见的化学变化变成电表能读的信号。试条负责转换，读出器负责把微小电流辨认出来。|The strip turns an electrochemical response into an electrical signal. The reader resolves a very small current.',
 physics:'安培法读出关注电极电流。跨阻级将电流变为电压，数字化后结合温度和校准关系解释。不同试条体系不能共用一条假定的换算曲线。|Amperometric readout senses electrode current. A transimpedance stage produces voltage for digitization and correction. Different strip systems cannot be assumed to share one calibration.',
 scope:'仅模拟安培法读出。曲线和补偿系数是教学假设，不涉及真实试条配方、样本操作、测试时序或浓度判读。|Amperometric readout only. Curves and compensation are illustrative, without real reagents, specimen handling, assay timing or interpretation.',
 refs:['ivd','tiGlu','adGlu','fdaGlu'],
 quiz:[
 [3,'第一行不变，后两行整体上移，先查哪一段？|First trace unchanged, others higher. Where first?','读出前端的偏移|Readout offset','直接推断样本改变|Assume a sample change',0,'从第一处发生变化的环节开始复核。|Start at the first stage that changed.'],
 [1,'演示能完全补偿温度，真实产品也一定如此吗？|Does exact temperature compensation here guarantee it in a device?','一定，补偿后没有误差|Yes, compensation removes all errors','不一定，取决于模型与条件|No, it depends on conditions and model',1,'本例假定增益变化完全已知，真实系统需要验证适用范围。|The example assumes exact gain knowledge. Actual systems require range validation.']]
})
lesson('counter',{
 title:'血细胞分析仪 · 阻抗计数|Hematology impedance counter',code:'IVD · Z',match:'glucose',
 tag:'颗粒经过小孔时改变局部电阻，用电脉冲记录通过事件。|Particles passing through an aperture change resistance and produce electrical pulses.',
 input:'导电液体中小孔两侧的瞬时阻抗变化。|Transient impedance changes across an aperture in conductive fluid.',
 output:'经识别的事件数与脉冲幅度分布。这里只展示计数通道。|Detected events and a distribution of pulse amplitudes. Only the counting channel is shown.',
 quality:'两个颗粒同时通过可能并成一个事件，杂散脉冲也可能多计。脉冲高低不能单独判断细胞类型。|Coincident particles may merge, while spurious events can overcount. Height alone does not identify cell type.',
 check:'比较参考颗粒的已知事件序列与输出，单独检查空白背景、脉冲分离和通道稳定性。|Compare known reference events with output. Inspect blank background, separation and channel stability separately.',
 waves:['通过事件 · 参考|Passages · reference','阻抗脉冲|Impedance pulses','识别事件|Detected events'],
 chain:[
 ['流道|Channel','示意颗粒沿流道前行。颜色仅用来区分颗粒，不代表细胞分类。|Particles travel along a flow path. Color distinguishes them, not cell types.'],
 ['小孔|Aperture','小孔把检测区域集中到很小的空间。|A narrow opening confines the sensing zone.'],
 ['电极|Electrodes','电极分居小孔两侧，感知导电通路的改变。|Electrodes on either side sense changes to the conducting path.'],
 ['脉冲读出|Pulses','颗粒置换部分导电液体，引起短暂阻抗变化，形成电信号。|A particle displaces conductive liquid, changing impedance briefly and producing a pulse.'],
 ['事件计数|Events','电子系统识别脉冲事件。相邻事件能否分开会影响计数。|Electronics identify events. Resolution of neighboring events affects the count.']],
 base:'每个合成颗粒对应一个阻抗脉冲。比较第一行通过事件与第三行识别事件。|Each synthetic particle yields an impedance pulse. Compare passages with detected events.',
 cases:[
 ['重合|Coincidence','两个颗粒靠得很近，第二行变成一个较大的波峰，识别事件少了一次。|Two close particles merge into one larger peak. The detector reports one fewer event.'],
 ['电噪声|Noise','流道中没有新颗粒，读出端多了一个干扰脉冲，造成多计。|An extra electrical spike is counted without an extra particle.'],
 ['弱响应|Weak pulse','一个通过事件的电信号被压低。它仍在第一行出现，第三行却漏掉了。|One response is attenuated. A reference passage remains but its detected event is missing.']],
 intro:'想象一道只记录开门次数的窄门。如果两个人挨得很近一起经过，门可能只开一次。|Imagine a door that records openings. Two people passing together may produce just one opening.',
 physics:'颗粒与电解液的导电性质不同。通过敏感区时，阻抗短暂改变。在适当的几何和电学条件下，脉冲幅度与排开液体的体积相关，分开的脉冲则用于计数。|A conductivity difference produces a transient impedance change. With suitable geometry and electrical conditions, amplitude relates to displaced volume. Separated pulses support counting.',
 scope:'参照阻抗法计数通道，采用几何颗粒和合成脉冲。没有真实血样、样本制备、分类模型或临床阈值。|An impedance counting channel with geometric particles and synthetic pulses. No specimen, sample preparation, classification or clinical thresholds.',
 refs:['ivd','sys','beck','coinc'],
 quiz:[
 [1,'一个更高的脉冲一定来自一个更大的颗粒吗？|Must a taller pulse be one larger particle?','一定，峰高只看单颗粒|Yes, height always means one particle','不一定，可能有事件重合|No, it may be coincidence',1,'对照第一行，两次靠近的通过事件在第二行合并。|Two reference passages merge into one measured peak.'],
 [2,'计数比参考多一次，如何判断额外事件？|One extra count appears. What should be checked?','比较通过事件、脉冲与空白背景|Compare passages, pulses and blank noise','把所有脉冲都算成真实颗粒|Assume every pulse is a particle',0,'电子噪声可以生成没有对应通过事件的脉冲。|Electrical noise can create an unmatched pulse.']]
})
