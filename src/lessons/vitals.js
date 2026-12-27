lesson('pulse',{
 title:'透射式脉搏血氧仪|Transmission pulse oximeter',code:'PPG',match:'monitor',
 tag:'交替点亮两种光，比较穿过指端后随脉动变化的部分。|Two alternating lights reveal pulsatile changes in transmission through a finger.',
 input:'光电二极管接收的透射光，先转换为电流。|Transmitted light converted to current by a photodiode.',
 output:'脉搏波与经标定的血氧饱和度估计。这里仅显示合成波形。|Pulse waveform and a calibrated estimate of oxygen saturation. Only a synthetic trace is shown.',
 quality:'波形稳定也可能有偏差。灌注、皮肤色素、皮肤温度及指甲覆盖物等都可能影响准确性。|A steady trace can still be biased. Perfusion, skin pigmentation, skin temperature and nail coverings can influence accuracy.',
 check:'用同一模拟输入比较亮灯、关灯和扣背景后的信号。光学模拟器只能复核响应，不能代替不同人群中的临床验证。|Compare on, off and background-corrected signals with the same simulated input. Optical simulators test response, not clinical accuracy across populations.',
 waves:['红光采样|Red sample','红外采样|IR sample','扣背景后的红光变化 · 放大|Corrected red variation · enlarged'],
 chain:[
 ['双光源|Dual LED','红光和红外光分时发射。紫色只是不可见红外的示意色。关灯时另采一份背景。|Red and infrared light are emitted in turn. Purple represents invisible infrared. The off slot samples the background.'],
 ['光路与接收|Optics','部分光被组织吸收或散射，对侧的光电二极管把收到的光转成电流。|Tissue absorbs and scatters light. The opposite photodiode converts the received light to current.'],
 ['模拟前端|Front end','跨阻放大器把电流变为电压。模数转换器 ADC 再将电压转为数字样本。|A transimpedance amplifier turns current into voltage. An analog-to-digital converter (ADC) digitizes it.'],
 ['双路处理|Processing','分离两种光的样本，去除背景，比较各自的脉动分量与基线。|Separate the two wavelengths, remove background and compare pulsation relative to each baseline.'],
 ['显示|Display','仪器可从两路信号估计血氧。模型屏幕只画红光通道扣背景、减固定基线后的变化。|Real devices estimate saturation from both channels. This screen shows red variation after removing background and a fixed baseline.']],
 base:'上两行是按波长分开的样本，第三行放大红光的细小变化。看灯灭时如何采集背景。|The top rows separate wavelengths. The third magnifies red variation. Notice the dark slot.',
 cases:[
 ['环境光|Ambient','黄线表示额外照明。两路都上移，稳定背景被相减抵消，第三行与基准重合。|Yellow marks extra light. Both levels rise. Stable background cancels, so the last trace matches baseline.'],
 ['运动|Motion','指端移动改变光路。背景扣除不了随动伪差，额外的波峰可能被误认成脉动。|Motion changes the light path. Subtraction leaves artifacts that may resemble pulsation.'],
 ['遮挡|Blocked','灯仍在闪，接收端却只剩背景。第三行以断线示意无可用脉动。|The lights still flash but only background remains. A gap marks unavailable pulsation.']],
 intro:'像用两盏颜色不同的灯轮流照一片半透明薄膜。先看穿过去多少，再看亮度每次起伏占平均亮度的多少。|Imagine shining two colors through a translucent sheet. Look at transmission, then at the size of each fluctuation relative to the average.',
 physics:'氧合与脱氧血红蛋白对不同波长的吸收不同。常用思路是分别取红光、红外的脉动量 AC 与基线 DC 之比，再比较两路比值。比值还需要标定，不能直接当作血氧饱和度。|Oxygenated and deoxygenated hemoglobin absorb wavelengths differently. Compare AC/DC for red with AC/DC for infrared. The resulting ratio still requires calibration.',
 scope:'框图用于说明透射光路。背景扣除另参考 AFE4404。三时隙慢放，波形按完整周期重排。假定背景稳定、前端不饱和。|The block diagram supports the light path. Ambient subtraction follows AFE4404 separately. Slots are slowed and regrouped by cycle, with stable background and no clipping.',
 refs:['tiPulse','tiAfe','fdaPulse'],
 quiz:[
 [3,'灯亮却没有脉搏波，先查什么？|Lights flash but there is no pulse wave. What comes first?','直接判定屏幕损坏|Assume display failure','比较亮灯和关灯的接收量|Compare on and off readings',1,'两者接近时先沿光路和接收前端复核。屏幕空白本身无法定位故障。|Similar readings point to the path or receiver. A blank display alone cannot locate a fault.'],
 [1,'扣除背景后波形重合，意味着什么？|What does matching after subtraction show?','此处的稳定背景得到了抵消|Stable background was cancelled here','任何照明下都不会有误差|All lighting errors are eliminated',0,'背景快速变化或前端过载时，相减可能无法恢复原信号。|Rapid changes or clipping can prevent recovery.']]
})
lesson('ecg',{
 title:'十二导联心电图机|12-lead electrocardiograph',code:'ECG',match:'patch',
 tag:'10 个电极提供电位信息，组合出 12 个观察心脏电活动的角度。|Ten electrodes provide potentials for twelve views of electrical activity.',
 input:'各电极相对于参考点的电位差。|Electrode potentials measured relative to a reference.',
 output:'六个肢体导联和六个胸导联。本页重点显示 I、II、III。|Six limb and six precordial leads. This page highlights I, II and III.',
 quality:'接线对应关系、通道增益和时间基准都会影响记录。波形平滑或代数关系成立，仍不能证明接线正确。|Lead assignment, channel gain and timing matter. Smooth traces or consistent equations do not prove correct wiring.',
 check:'用已知多通道模拟信号分别核对标签、极性、幅度比例和时间轴。再比较干扰是否只影响共享同一输入的导联。|Use known multichannel test signals to verify labels, polarity, scale and timing. Look for leads that share the affected input.',
 waves:['I · 左臂减右臂|I · LA − RA','II · 左腿减右臂|II · LL − RA','III · II 减 I|III · II − I'],
 chain:[
 ['电极组|Electrodes','四个肢体电极和六个胸电极。电极是接触点，导联是按指定方式得到的电位差。|Four limb and six chest electrodes. An electrode is a contact. A lead is a defined voltage difference.'],
 ['导联线|Cable','各根线把电位送到对应输入。模型把十个接口平铺展示，不代表人体放置位置。|Cables route each potential to its input. The ten contacts are laid out for clarity, not as a placement guide.'],
 ['采集前端|Acquisition','放大微弱差分信号，抑制共同干扰并采样。右腿电极在所引电路中用于驱动反馈。|The front end amplifies differences, suppresses shared pickup and samples. The cited circuit uses right-leg feedback.'],
 ['导联运算|Lead math','I 是左臂减右臂，II 是左腿减右臂，两者相减可得 III。其余导联使用不同参考。|I is LA minus RA. II is LL minus RA. Their difference II − I yields III. Other leads use different references.'],
 ['记录|Record','屏幕和记录纸呈现多个视角。信号的采集顺序与显示布局是两个问题。|The display and paper present several views. Acquisition order and display layout are separate issues.']],
 base:'三条曲线来自同一组输入。III 等于 II 减 I，并不需要再多贴一对电极。|Three traces share inputs. III equals II minus I, without another electrode pair.',
 cases:[
 ['臂线互换|Arm swap','交换左右臂输入，I 反向，II 和 III 互换。所有波形仍在，标签含义已经变了。|Swapping arm inputs inverts I and exchanges II and III. Traces remain, but their meaning changes.'],
 ['接触漂移|Drift','只给左臂输入加入慢漂移。I 与 III 向相反方向漂移，II 不变。|A slow shift at LA moves I and III in opposite directions. II stays unchanged.'],
 ['共模残留|Pickup','右臂输入多拾取一份纹波。I、II 都受影响，相减所得的 III 抵消了它。|Extra ripple at RA affects I and II. Subtracting them cancels it in III.']],
 intro:'好比从不同方向看同一支箭。导联规定了观察方向，同一件事在不同方向上投影的大小和正负可以不同。|Like viewing an arrow along several axes, each lead can show a different magnitude and sign for the same event.',
 physics:'I = LA − RA，II = LL − RA，III = LL − LA。胸导联可用左臂、右臂与左腿电位的平均值作为参考。加压肢体导联也由肢体电位组合得到。|I = LA − RA, II = LL − RA and III = LL − LA. Precordial leads can use the mean of LA, RA and LL as a reference. Augmented leads are also combinations of limb potentials.',
 scope:'依据 TI 的十电极实现解释导联推导。这里只合成三条肢体导联，不复现商品记录格式、滤波规范或心电判读。|Lead derivation follows TI’s ten-electrode example. Only three limb traces are synthesized. No clinical interpretation, product layout or filter specification is simulated.',
 refs:['tiEcg'],
 quiz:[
 [1,'I 反向而 II 与 III 互换，哪种解释符合模型？|I reverses while II and III exchange. Which change fits?','左右臂输入互换|Arm inputs exchanged','三路增益一起降低|All gains fell',0,'交换 LA 和 RA 代入三个等式就能复现。整体增益变化不会交换曲线。|Exchange LA and RA in the equations to reproduce it. A gain change does not exchange traces.'],
 [2,'I、III 漂移而 II 稳定，哪个输入值得先复核？|I and III drift while II holds. Which input is shared?','右臂 RA|Right arm RA','左臂 LA|Left arm LA',1,'左臂在 I 中是正项，在 III 中是负项，II 不含它。|LA enters I positively and III negatively. II does not use it.']]
})
lesson('patch',{
 title:'单导联心电采集器|Single-lead ECG recorder',code:'1-ECG',match:'ecg',
 tag:'用两个输入的差值保留电活动，观察共同干扰怎样被抑制。|Subtract two inputs to retain electrical activity and reject shared interference.',
 input:'两个电极分别拾取的电位。|Potentials at two electrodes.',
 output:'一个方向上的心电电压随时间变化的记录。|A recording of electrical potential difference along a single axis.',
 quality:'电极接触不一致、前端过载或滤波都会改变波形。单路记录无法补出缺少的空间视角。|Contact imbalance, clipping and filtering can change shape. One view cannot supply missing spatial information.',
 check:'对两端同时加入相同的测试扰动，再只改变一端的耦合。用已知差分输入核对波形幅度和时序。|Apply the same simulated disturbance to both inputs, then change one coupling. Check amplitude and timing using a known differential input.',
 waves:['输入 A|Input A','输入 B|Input B','差分输出|Differential output'],
 chain:[
 ['电极|Contacts','接触点将局部电位引至输入，接触状态会影响耦合。|Contacts couple local potentials into the instrument. Contact quality affects pickup.'],
 ['引线|Wires','两根线可能同时拾取同一个外界电场的影响。|Both wires may couple to the same external electric field.'],
 ['差分前端|Difference','将两个输入相减再放大，共同变化受到抑制。|The front end amplifies differences while rejecting shared changes.'],
 ['采样|ADC','滤波后的电压送到外部 ADC，按时间顺序形成数字样本。|An external ADC samples the conditioned voltage over time.'],
 ['显示|Trace','显示合成差分波。这里用缺口标记输入失效。|A synthetic difference trace is shown. A gap marks invalid input.']],
 base:'两端都含有信号。第三行画 A 减 B，注意不同的部分如何留下来。|Both inputs carry signal. The last trace shows what remains after A minus B.',
 cases:[
 ['共模|Common','两端叠加完全相同的纹波，理想相减后纹波消失。|The same ripple on both inputs cancels under ideal subtraction.'],
 ['失配|Imbalance','两端拾取的纹波幅度不同，差分后仍留下干扰。|Unequal ripple amplitudes leave interference after subtraction.'],
 ['脱落|Detached','一端脱离，输出标记为无效。信号缺失不能用来推断生理状态。|One contact detaches. The output is invalid. Missing data says nothing about physiology.']],
 intro:'两只浮标一起升高，彼此的高度差可以不变。共模就是两端一起改变的那一部分。|Two floats can rise together without changing their height difference. The shared change is common mode.',
 physics:'当 A = s/2 + n 且 B = −s/2 + n 时，A − B = s。只有同时同量叠加的 n 被理想抵消。实际电路的共模抑制能力有限。|When A = s/2 + n and B = −s/2 + n, A − B = s. Only equal, simultaneous pickup cancels ideally. Real rejection is finite.',
 scope:'参考单导联模拟前端的调理和脱落检测功能。模型省略偏置、输入保护和滤波细节。|Uses the conditioning and lead-off functions of a single-lead front end. Bias, input protection and filtering details are omitted.',
 refs:['adEcg'],
 quiz:[
 [2,'相减后为什么还有纹波？|Why is ripple left after subtraction?','相减可以消除所有噪声|Subtraction removes all noise','两端拾取量不同|Pickup differs between inputs',1,'先看两路输入的纹波幅度，再切回共模对照。|Compare input ripple amplitudes and switch back to equal pickup.'],
 [3,'断开一个电极后应如何理解缺口？|What does the gap mean with one electrode off?','这段没有可用的差分记录|No usable differential record','输入的真实差值为零|The true difference is zero',0,'测量条件失效和测得零值是两种状态。|Invalid measurement and measured zero are different states.']]
})
lesson('monitor',{
 title:'多参数监护仪|Multiparameter monitor',code:'MON',match:'ecg',
 tag:'把心电、光电脉搏和呼吸信号放到同一时间轴，辨别单路干扰。|View ECG, pulse and respiration on one timeline to isolate channel-specific artifacts.',
 input:'电极电位、光电流及随胸部变化的阻抗信号。|Electrode potentials, photocurrent and impedance changes related to chest motion.',
 output:'多路波形及趋势。实际参数的更新时间与有效性可以不同。|Waveforms and trends. Update times and validity can differ by channel.',
 quality:'同屏不等于同时。不同生理过程、滤波延迟和数据保持都可能形成时差。比较前先确认通道来源、时间戳与有效性。|Shared display does not guarantee simultaneity. Physiology, filter delays and held data can introduce offsets. Check source, timestamp and validity.',
 check:'用带共同时间标记的模拟输入对照每路采集和显示，区分数据缺失、处理延迟与传感器干扰。|Compare acquisition and display using simulated inputs with shared time markers. Distinguish dropout, delay and sensor artifacts.',
 waves:['心电 · ECG|ECG','光电脉搏 · PPG|Optical pulse · PPG','阻抗呼吸 · RESP|Impedance respiration'],
 chain:[
 ['传感器|Sensors','电极、光学指夹各自提供观察量。阻抗呼吸可复用一部分电极。|Electrodes and an optical clip sense different quantities. Impedance respiration can share electrodes.'],
 ['分路调理|Front ends','心电通道测电位差，光学通道接收光电流，呼吸通道检测阻抗变化。|ECG senses voltage difference, optics receive photocurrent and respiration tracks impedance changes.'],
 ['时序|Timing','不同通道可以按不同频率采样。要对齐波形，需要知道样本对应的时刻。|Sampling rates may differ. Alignment needs a time reference for each sample.'],
 ['质量判断|Validity','各路单独标记接触异常、丢失或延迟。屏幕上还在滚动的线不一定都是新数据。|Each channel needs its own validity information. A scrolling display does not guarantee fresh data.'],
 ['同屏显示|Screen','并列呈现各通道，读图时先看名称和数据状态，再看时间关系。|Channels appear together. Check labels and validity before comparing timing.']],
 base:'三行共用时间轴。光电脉搏峰在心电尖峰之后出现，呼吸变化更慢。|The pulse peak follows the ECG spike. Respiration changes more slowly on the same timeline.',
 cases:[
 ['指夹运动|Clip motion','只让指夹晃动。第二行出现额外波峰，第一和第三行不变。|Only the clip moves. The middle trace gains extra peaks while the others hold.'],
 ['显示延迟|Display lag','只增加光学通道的显示延迟，波峰整体右移，波形本身没有改变。|Only the optical display is delayed. Peaks move right without changing shape.'],
 ['呼吸丢帧|Dropout','呼吸数据间歇缺失，其余两路继续更新。缺失段不补成零。|Respiratory samples drop out intermittently. Other traces continue. Missing samples are not filled with zeros.']],
 intro:'像把几台相机拍到的画面拼在一起。需要知道每路在看什么，还要检查各自的时钟。|Like combining several cameras, you need to know what each sees and whether their clocks agree.',
 physics:'心电反映电位差，光电脉搏与外周血容量变化有关，阻抗呼吸反映胸部阻抗变化。它们可能相关，却不能互相替代。延迟会改变事件之间的表观间隔。|ECG follows voltage, the optical pulse reflects peripheral volume changes and impedance respiration follows thoracic impedance. They are related but not interchangeable. Lag changes apparent timing.',
 scope:'以多参数前端框图为依据，仅展示三路时间序列。延迟和丢帧是教学注入，不模拟临床报警、真实时差或病情。|Based on a multiparameter front end. Lag and dropout are synthetic. No clinical alarms, real timing values or patient states are modeled.',
 refs:['tiMonitor','tiPulse'],
 quiz:[
 [1,'只有光电脉搏变乱，先从哪里核对？|Only the optical pulse is distorted. Where to start?','指夹与光学支路|Clip and optical path','直接断定全部通道损坏|Declare all channels faulty',0,'另外两路可作为对照。单一支路故障不能自动外推到整机。|The other channels serve as controls. A single fault does not implicate the whole monitor.'],
 [2,'脉搏峰又晚了一点，能直接认定生理变化吗？|Does a later pulse peak prove a physiological change?','能，同屏就没有延迟|Yes, displays cannot lag','不能，还需核对时序|No, check timing first',1,'这里仅改变显示链的延迟，就能产生相同表象。|This example reproduces the change by adding display lag alone.']]
})
lesson('cuff',{
 title:'示波法电子血压计|Oscillometric blood pressure monitor',code:'NIBP',match:'pulse',
 tag:'从袖带的缓慢压力变化中分离微小振荡，再看振幅怎样改变。|Separate small oscillations from changing cuff pressure and track their amplitude.',
 input:'袖带中的气压，包括慢变化和叠加的微弱振荡。|Air pressure in the cuff, including its slow trend and small oscillations.',
 output:'根据振荡特征和算法估计血压。本页止于振幅包络。|Blood pressure is estimated from the oscillations by an algorithm. Here we stop at the envelope.',
 quality:'袖带匹配、动作、气路密封和传感器偏移都会影响观测。压力传感器校准正确，仍需验证整套估计算法。|Cuff fit, motion, leaks and sensor offset affect measurement. A calibrated pressure sensor alone cannot validate the estimation algorithm.',
 check:'把已知的静态压力输入和模拟振荡输入分开核对，比较零点、慢趋势和振荡波形。整机准确性还需要适当的对照研究。|Check static reference pressure separately from synthetic oscillations. Compare offset, slow trend and pulse shape. System accuracy needs appropriate reference studies.',
 waves:['袖带压力 · 含振荡|Cuff pressure','分离出的振荡|Isolated oscillations','振幅包络|Amplitude envelope'],
 chain:[
 ['袖带|Cuff','充气囊与外部组织耦合，微小的容积变化传到袖带内。|An inflatable bladder couples small volume changes into the cuff.'],
 ['泵与阀|Pneumatics','气泵和阀改变袖带压力。这里只慢放一段压力下降过程。|Pump and valve vary cuff pressure. Only a falling-pressure interval is shown.'],
 ['压力传感|Pressure','传感器把气压变成电信号，经过放大后采样。|A pressure sensor produces an electrical signal for amplification and sampling.'],
 ['分离振荡|Extraction','将缓慢的压力趋势与叠加的振荡分开，观察每次波动有多大。|Separate the slow trend from the oscillating component and examine its amplitude.'],
 ['包络分析|Envelope','连接振荡的幅度变化形成包络。实际设备进一步用算法估计结果。|The amplitude trend forms an envelope. A device applies a further estimation algorithm.']],
 base:'第一行整体下降，第二行振荡先增强再减弱。第三行把强弱变化单独画出来。|A falling pressure carries oscillations that grow and fade. The last line isolates their amplitude.',
 cases:[
 ['动作|Motion','模拟袖带突然移动，振荡中多出一段扰动，包络上出现局部隆起。|A short movement adds a disturbance and a local bump to the envelope.'],
 ['漏气|Leak','压力下降变快，在本例中经过同一压力区间的时间缩短，包络向前压缩。|A faster fall shortens the time spent in the same pressure range. The envelope compresses.'],
 ['零点偏移|Offset','传感器叠加固定偏移。振荡看似相同，所对应的压力刻度却已改变。|A constant sensor offset leaves oscillations unchanged but shifts their pressure reference.']],
 intro:'像观察一条缓慢下坡的路面上叠着的细小波纹。把坡度去掉，才能清楚看到波纹在哪里最明显。|Think of ripples on a sloping surface. Remove the slope to see where the ripples are strongest.',
 physics:'袖带测得的压力可分成慢趋势与脉动分量。用振幅随压力的变化提取特征。包络峰本身不能直接给出一对收缩压和舒张压。|Cuff pressure contains a slow trend and a pulsatile component. Algorithms use amplitude as a function of pressure. The envelope peak alone does not give both systolic and diastolic values.',
 scope:'参考示波法和气路框图。图中的包络是合成函数，横轴为演示时间，不包含压力目标、判定阈值或设备控制参数。|Based on oscillometry and a pneumatic block diagram. The envelope is synthetic over demonstration time. No pressure targets, thresholds or device settings.',
 refs:['nxpBp','adBp','omBp'],
 quiz:[
 [3,'振荡完全一样，能排除压力偏移吗？|Do identical oscillations rule out pressure offset?','不能，还需核对压力参考|No, check the pressure reference','能，振荡一样就足够|Yes, matching pulses suffice',0,'固定偏移可以在去趋势时消失，但原始压力坐标已改变。|Removing a trend can hide a constant shift in the original pressure scale.'],
 [1,'包络突然多出一处隆起，先对照什么？|A new bump appears in the envelope. What to compare?','只看最终数字|Only the final number','同一时刻的原始压力与振荡|Raw pressure and oscillations at that time',1,'同一时段有扰动时，需考虑动作混入。|A concurrent disturbance suggests possible motion pickup.']]
})
lesson('probe',{
 title:'接触式电子体温计|Contact thermometer',code:'NTC',match:'infrared',
 tag:'探头先与被测表面交换热量，再把电阻变化换算成温度。|The probe exchanges heat with a surface and converts a resistance change into temperature.',
 input:'负温度系数热敏电阻的电阻值，通常经分压读出。|Resistance of an NTC thermistor, commonly sensed through a voltage divider.',
 output:'探头温度的估计值。它与目标表面温度之间可能有时差和偏差。|An estimate of probe temperature, which may lag or differ from the surface.',
 quality:'热接触、散热、自热、参考电阻和标定关系都会影响结果。显示的小数位数只说明读数分辨力的一部分。|Contact, heat loss, self-heating, reference resistance and calibration matter. Display digits alone do not establish accuracy.',
 check:'对同一已知温度参考，分别比较达到稳定前的响应和稳定后的差值。分开检查热传递与电阻读出。|At a known reference, compare transient response and final deviation separately. Check heat transfer and electrical readout independently.',
 waves:['目标表面|Target surface','热敏电阻 · 相对阻值|Relative NTC resistance','换算温度 · 相对值|Inferred temperature'],
 chain:[
 ['感温头|Tip','金属头与目标之间交换热量，探头不会瞬间达到目标温度。|Heat enters or leaves through the tip. The probe cannot respond instantly.'],
 ['热敏电阻|NTC','这里选用 NTC，温度上升时电阻降低。|The chosen NTC thermistor decreases in resistance as temperature rises.'],
 ['分压|Divider','与参考电阻组成分压网络，把电阻变化变成电压变化。|A reference resistor and the thermistor turn resistance change into voltage.'],
 ['标定换算|Calibration','采样电压后，按标定关系把电信号映射为温度。|Sampled voltage is mapped to temperature through calibration.'],
 ['读数|Readout','屏幕显示换算过程的趋势，真实仪器也可能使用预测算法。|The screen shows the conversion trend. Actual instruments may also use prediction.']],
 base:'目标温度先升高。探头逐步升温，阻值下降，换算值逐渐靠近目标。|After a target step, resistance falls and the reading approaches the target gradually.',
 cases:[
 ['接触差|Weak contact','热量传递变慢。同一时刻读取时偏离更大，继续观察会逐步接近。|Heat transfer slows. At the same instant the deviation is larger and then diminishes.'],
 ['散热|Heat loss','本例周围更冷，热量流向环境。读数最终稳定，却明显低于参考。|A cooler environment draws heat away. The reading stabilizes below the reference.'],
 ['换算偏移|Bias','探头的电阻曲线未变，换算结果整体上移。问题发生在读出端。|Resistance is unchanged. Conversion shifts the result upward at readout.']],
 intro:'把一把凉勺子放到温水里，勺子需要一点时间才会变暖。测温元件也有类似的滞后。|A cold spoon warms gradually in warm water. A temperature sensor has similar lag.',
 physics:'热容量与热阻共同影响响应速度。NTC 的阻温关系通常非线性，读出电路须按元件特性换算。热量同时流向环境时，稳定点也可能偏移。|Thermal capacity and resistance affect response speed. The NTC curve is nonlinear and must be converted accordingly. Heat exchange with the environment can shift equilibrium.',
 scope:'以 TI 接触式框图为依据。演示使用单一热时间常数和归一化阻温映射，不代表任何型号的测量时间或允差。|Based on TI’s contact design. One time constant and a normalized resistance curve are used, without product timing or tolerance claims.',
 refs:['tiTemp'],
 quiz:[
 [2,'读数已经不动，是否必然准确？|Does a stable reading guarantee accuracy?','是，稳定就等于准确|Yes, stability proves accuracy','否，稳定点仍可能偏移|No, equilibrium may be biased',1,'本例环境散热造成偏移。稳定描述变化速度，准确性还要看与参考相差多少。|Heat loss shifts equilibrium. Stability describes change, not agreement with a reference.'],
 [3,'阻值不变但换算值上移，应先复核哪里？|Resistance matches but the result shifts. Where first?','转换关系与读出偏移|Conversion and readout offset','只检查探头接触|Only probe contact',0,'对照上游电阻和下游读数，能把问题缩小到读出链。|Comparing the upstream resistance and downstream result narrows the issue to readout.']]
})
lesson('infrared',{
 title:'非接触红外体温计|Infrared thermometer',code:'IR',match:'probe',
 tag:'接收视场内的热辐射，用探测器自身温度帮助估计目标表面温度。|Thermal radiation in the field of view and detector temperature inform a surface estimate.',
 input:'热电堆输出和传感器自身温度。|Thermopile output and the sensor’s own temperature.',
 output:'对视场内目标表面温度的估计。产品可能再作部位相关换算。|A surface temperature estimate over the viewed area. Products may apply additional site-specific conversion.',
 quality:'视场是否被目标填满、表面状态、环境反射和传感器热平衡都会影响结果。表面温度不能直接等同于核心温度。|Target coverage, surface condition, reflections and sensor equilibrium matter. Surface temperature is distinct from core temperature.',
 check:'用已知辐射参考源检查不同视场覆盖与环境条件下的重复性和偏差。显示端稳定不能证明光路中只有目标。|Use a known radiance reference to compare repeatability and bias across coverage and environment. A steady reading can still include background.',
 waves:['目标辐射参考|Target radiance','热电堆响应|Thermopile response','补偿后的表面估计|Compensated estimate'],
 chain:[
 ['视场|Field','视场决定接收哪些方向的辐射。蓝色锥形只画接收范围，仪器不会靠这束光加热目标。|The blue cone shows the receiving field only. It does not heat the target.'],
 ['光学窗口|Window','窗口与光学结构限定进入探测器的辐射。|The window and optics limit the radiation reaching the detector.'],
 ['热电堆|Thermopile','辐射改变热端与冷端的温差，多组热电偶产生微小电压。|Radiation changes the junction temperature difference. Thermocouples produce a small voltage.'],
 ['本体补偿|Correction','同时读取传感器本体温度，补偿器件自身热状态的影响。|Sensor temperature is also measured to compensate for its thermal state.'],
 ['表面估计|Estimate','按模型换算表面估计值。图中只给出相对趋势。|A model estimates the surface value. Only a relative trend is shown.']],
 base:'模拟目标在视场内保持稳定。本体温度慢慢变化，补偿使最后一行接近水平。|The target stays stable. Sensor temperature drifts, while compensation keeps the last trace steady.',
 cases:[
 ['混入背景|Background','视场越过目标边缘，混入较冷背景，最后一行下降。|The field extends past the target and receives a cooler background. The estimate falls.'],
 ['窗口遮挡|Obstruction','部分窗口被较冷物体遮挡，探测器收到的辐射减少。|A cooler obstruction covers part of the window, reducing received radiation.'],
 ['补偿滞后|Lag','本体温度变化时补偿跟不上。目标不变，估计值仍随之漂移。|Compensation lags sensor changes, causing drift despite an unchanged target.']],
 intro:'像隔着一个小框看远处。框里如果既有目标又有背景，仪器就会同时接收到两边的热辐射。|Like looking through a frame, the sensor sees both the target and any background included in its view.',
 physics:'热电堆受目标与器件之间的净辐射交换影响。本体温度用于补偿。物体的发射率和对周围辐射的反射也会改变接收量。|Thermopile output depends on net radiative exchange. Sensor temperature supports compensation. Emissivity and reflected radiation also affect the signal.',
 scope:'参考热电堆芯片和 FDA 对非接触测温的说明。图中使用相对辐射量的线性化示例，不提供实际测温距离或体温换算。|Based on thermopile and FDA information. This is a linearized relative-radiance example without measurement distances or body-temperature conversion.',
 refs:['mlx','fdaIr'],
 quiz:[
 [1,'目标温度没变，为什么估计值降低？|Why can the estimate fall with a fixed target?','视场内混入更冷背景|Cooler background enters view','仪器测得了核心温度|It measured core temperature',0,'传感器接收整个视场的贡献，背景可以改变输入。|Radiation comes from across the field, including its background.'],
 [3,'补偿要额外知道什么？|What is also needed for compensation?','显示屏亮度|Display brightness','热电堆本体温度|Sensor temperature',1,'净辐射响应与器件自身温度有关。|Net response depends on the detector’s own temperature.']]
})
