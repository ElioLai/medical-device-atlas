lesson('pump',{
 title:'输注机构 · 蠕动泵头|Peristaltic infusion mechanism',code:'PUMP',match:'ventilator',
 tag:'滚轮沿软管移动挤压点，分段推动液体。观察轴在转却没有输送的情况。|Rollers move an occlusion along a tube. Watch how a turning shaft can fail to deliver.',
 input:'驱动指令和轴运动反馈。它们并未直接测量出口液体。|Drive command and shaft feedback. Neither directly measures liquid at the outlet.',
 output:'液体沿软管的输送趋势。最后一行是模型中的实际效果，未假定产品内置流量计。|Transport through a tube. The final trace models delivery independently of any built-in meter.',
 quality:'管材回弹、压紧程度、阻力及打滑都可能改变实际输送。平均输送和瞬时脉动需要分开评估。|Tubing recovery, occlusion, resistance and slip affect delivery. Average delivery and pulsation are different properties.',
 check:'在非临床台架上把驱动记录与独立的出口体积或质量参考对照，区分传动问题和流体路径问题。|For bench verification, compare drive records with independent outlet volume or mass measurements. Separate transmission and fluid-path failures.',
 waves:['驱动指令|Command','轴运动反馈|Shaft feedback','输送趋势 · 独立观察|Delivery · separate observation'],
 chain:[
 ['驱动轴|Shaft','指令作用于驱动机构。中心的刻线用来辨认轴是否在转动。|A command drives the shaft. The center mark reveals rotation.'],
 ['滚轮|Rollers','轮盘带动滚轮沿软管运动，改变挤压位置。|The rotor carries rollers and moves the occlusion along the tube.'],
 ['压轨|Track','固定压轨提供反力，使滚轮可以从另一侧压迫软管。|A stationary track supports the tube opposite the roller.'],
 ['软管|Tube','被压住的管腔局部闭合，释放后回弹。|The lumen closes locally under compression and recovers after release.'],
 ['输送|Delivery','蓝点表示液体运动方向。下口为入口，上口为出口，动画速度不代表实际流量。|Blue markers show direction from the lower inlet to the upper outlet. Animation speed is not a flow measurement.']],
 base:'中心轴和滚轮一起转，挤压位置沿管路移动。输送可以有周期性起伏。|The shaft and rollers rotate together. Moving compression can cause periodic delivery fluctuations.',
 cases:[
 ['停转|Stall','仍有驱动指令，但轴与滚轮都不动。出口输送停止。|The command persists but the shaft and rollers stop, halting delivery.'],
 ['打滑|Slip','假设传动完全脱开。中心轴还转，轮盘不动，液体也不再向前。|A complete decoupling leaves the shaft turning while the rotor and liquid stop.'],
 ['空管|Empty','轮盘和轴都在转，管内却没有可输送的液体。|Shaft and rotor turn, but there is no liquid to transport.']],
 intro:'好比沿软管向前推的手指。挤压点前移，前方液体被推走，后面的软管重新张开。|Like fingers moving along a hose, compression pushes liquid ahead while the released tube opens behind.',
 physics:'理想闭合下，滚轮与压轨把液体分隔成若干段，挤压位置移动产生容积输送。实际输送还受管壁变形、回流与负载影响。|Ideal occlusion traps segments of liquid. Moving occlusions displace volume. Real transport also depends on tube deformation, backflow and load.',
 scope:'仅对应一种旋转蠕动机构。液体点、局部挤压与曲线均为示意，没有给药量、流速设置、实际报警或完整流体计算。|One rotary peristaltic mechanism. Markers, compression and curves are illustrative. No doses, flow settings, alarms or full fluid model.',
 refs:['pump'],
 quiz:[
 [2,'驱动轴正在转，足以证明液体已输出吗？|Does shaft rotation prove liquid delivery?','不足，还要观察传动与输送|No, inspect the rotor and delivery','足够，转动就是输出|Yes, rotation equals delivery',0,'这里轴在转而滚轮不动。出口需要独立证据。|The shaft turns without the rotor. Delivery needs separate evidence.'],
 [3,'打滑与空管都没有液体输出，看哪里能区分？|Both slip and empty tubing stop liquid delivery. What distinguishes them?','只看驱动指令|Drive command only','比较滚轮有没有随轴转动|Whether rollers turn with the shaft',1,'本例空管时滚轮仍转，完全打滑时滚轮停止。|The rotor still turns with an empty tube but stops under complete slip.']]
})
lesson('ventilator',{
 title:'呼吸机 · 气路与反馈|Ventilator flow circuit',code:'VENT',match:'pump',
 tag:'用风机、阀和测试气囊观察气流去向，分开看压力、流量和容积变化。|Follow air through a blower, valves and a test bag. Compare pressure, flow and volume.',
 input:'气路压力、送出和返回的气流信号。|Pressure and flow signals from the outgoing and return paths.',
 output:'气体输送与回流的时间变化，以及由流量积分得到的相对容积。|Delivery and return over time, with relative volume estimated by integrating flow.',
 quality:'漏气、传感器零点、测量位置和回路储气都会影响容积估计。有压力并不能证明目标端获得了预期的气体。|Leaks, sensor offset, measurement location and gas stored in tubing affect estimated volume. Pressure alone cannot establish target delivery.',
 check:'用测试气囊和独立流量参考，对照送出与返回、传感器零点和积分结果。只比较模拟回路，不连接人体或设备。|Compare outgoing and returning flow, sensor zero and integration against a test bag and independent reference. The simulated circuit has no human or device connection.',
 waves:['气路相对压力|Circuit pressure','流量 · 送出为正，返回为负|Flow · out + / return −','流量积分 · 相对容积|Flow integral · relative volume'],
 chain:[
 ['风机|Blower','风机提供形成气流所需的压差。|A blower generates a pressure difference for flow.'],
 ['阀组|Valves','阀改变可用通路，图中上路送气、下路回气。|Valves route gas. The upper path supplies and the lower path returns gas.'],
 ['测试气囊|Test bag','气囊用来可视化容积变化，它不是肺部生理模型。|The bag visualizes volume change. It does not model lung physiology.'],
 ['压力与流量|Sensors','压力描述单位面积上的作用，流量描述单位时间通过的气体体积。二者不能互相替代。|Pressure is force per area. Volumetric flow measures volume passing per time. They are distinct.'],
 ['反馈显示|Feedback','对带方向的流量随时间累加可估计净容积变化。传感器偏移也会被一起累加。|Integrating signed flow estimates net volume change. Sensor bias accumulates as well.']],
 base:'蓝点送出，绿色点返回。流量改变方向时，积分曲线从上升转为下降。|Blue markers travel out and green ones return. A flow reversal changes the slope of the integral.',
 cases:[
 ['回路泄漏|Leak','一部分气体从支路逸出。返回量减少，仪器端的积分不再代表气囊实际容积。|Some gas escapes through a branch. Reduced return means the integral no longer tracks actual bag volume.'],
 ['通路受限|Restriction','在这个简化模型里，同一压力趋势下通过的流量减小，气囊起伏也变小。|In this simplified model the same pressure pattern produces less flow and smaller bag excursions.'],
 ['零点漂移|Drift','气囊动作保持不变。流量信号带有小偏移，积分后误差逐渐累积。|The bag motion is unchanged. A small flow offset accumulates in the integral.']],
 intro:'把测试气囊想成有进出口的容器。观察每一刻进多少、出多少，把这些差额累加起来，就能跟踪容积变化。|Think of a test bag with an inlet and outlet. Accumulate inflow minus outflow to follow volume change.',
 physics:'理想密闭条件下，容积变化 ΔV = ∫Q(t)dt。若某处漏气，传感器位置与气囊之间就多了一条流量路径。零点偏差 b 还会带来随时间积累的误差 b × t。|For a sealed ideal circuit, ΔV = ∫Q(t)dt. A leak adds a path between the sensor and bag. Flow offset b introduces an accumulated error b × t.',
 scope:'参考风机与阀控制框图，以及设备厂对送回量差异的说明。这里只用假设的压力和流量波形，不重建控制器、通气模式或临床参数。|Based on blower and valve architecture and a manufacturer’s description of volume differences. Pressure and flow are synthetic. No controller, ventilation mode or clinical parameters.',
 refs:['tiVent','ham'],
 quiz:[
 [3,'气囊每次回到原状，积分曲线却越走越高，可能是什么？|Bag returns to baseline but the integral keeps rising. Why?','气囊一定在持续变大|The bag must be growing','流量传感器有固定偏移|A flow measurement offset',1,'固定偏移也会被积分。需要把真实运动与测量链分开核对。|Offset is integrated too. Compare actual motion and readout separately.'],
 [1,'送出量大于返回量，是否全部留在气囊？|Does every bit of missing return stay in the bag?','不一定，另有路径可能漏气|No, another path may leak','一定，差额都在气囊中|Yes, the bag holds it all',0,'本例支路带走了气体。传感器两端的差并不只反映储气。|The branch removes gas. The difference also reflects the leak.']]
})
