lesson('ultrasound',{
 title:'超声成像仪|Ultrasound scanner',code:'B-MODE',match:'xray',
 tag:'发出短声脉冲，用回声的到达时间定位，用强弱表现亮暗。|Short acoustic pulses locate interfaces by echo delay and encode strength as brightness.',
 input:'换能器接收的回声电信号，包括到达时刻和幅度。|Electrical echoes from the transducer, including arrival time and amplitude.',
 output:'由多条扫描线拼出的 B 型灰阶切面。|A B-mode grayscale section assembled from many scan lines.',
 quality:'测距依赖声速假设，弱回声还可能来自拍摄角度、耦合或深部衰减。画面更亮不保证位置更准。|Distance depends on assumed sound speed. Angle, coupling and attenuation affect weak echoes. Brightness alone does not establish location accuracy.',
 check:'对已知间距的体模比较界面位置与间距，再看细小目标能否分开。把几何误差和回声缺失分开记录。|Check known phantom spacings and distinguish nearby targets. Separate geometric errors from missing echoes.',
 waves:['回声强度 · 随深度|Echo versus depth','B 型切面|B-mode section','当前扫描线|Current scan line'],
 chain:[
 ['脉冲激励|Pulser','电子电路给阵列元件短激励。这里只画一条简化扫线。|A pulser briefly drives array elements. One simplified scan line is highlighted.'],
 ['换能阵列|Array','阵列元件在电信号与机械振动之间转换，同一探头可发射也可接收。|Array elements convert between electrical signals and vibration for transmit and receive.'],
 ['耦合与界面|Interfaces','声波经耦合层进入体模，声学性质不同的界面会反射一部分能量。|A coupling layer passes sound into the phantom. Interfaces with different acoustic properties return part of the energy.'],
 ['回波合成|Beamforming','按传播时间对齐不同阵元的回波，合成某一方向的响应。|Echoes are aligned across elements according to travel time to form a directional response.'],
 ['灰阶成像|B-mode','深度由往返时间估计。回声经处理后映射为亮度，各条扫描线组成切面。|Round-trip time estimates depth. Processed echo amplitude becomes brightness across scan lines.']],
 base:'扫线从左向右移动。曲线的峰对应右图当前列的亮界面，深度从上到下增加。|The line sweeps left to right. Peaks correspond to bright interfaces along that column. Depth increases downward.',
 cases:[
 ['耦合中断|Air gap','一段空气间隙使前表面反射增强，局部深层回声明显变弱。|An air gap strengthens the front reflection and weakens deeper echoes in that region.'],
 ['强衰减|Shadow','强衰减体后方出现暗带。那里缺少足够回波，不能据此断定没有结构。|A dark band follows an attenuating object. Weak return does not imply an empty region.'],
 ['声速假设|Speed error','把用于显示的假定声速调高，同一往返时间被映射到更深处。目标本身没有移动。|A higher assumed speed maps the same delay deeper without moving the object.']],
 intro:'像对着山谷喊一声。回声回来得越晚，反射位置通常越远。把许多方向上的回声排到一起，就得到一张切面。|As with an echo in a valley, a later return usually comes from farther away. Combine many directions to form a section.',
 physics:'在均匀介质、直线往返的近似下，深度 d = c × Δt / 2。c 是假定声速，Δt 是往返时间。界面反射与两侧声阻抗及入射角有关。|For a straight round trip in a uniform medium, d = c × Δt / 2. Speed c is assumed and Δt is the round-trip time. Reflection depends on acoustic impedance and angle.',
 scope:'采用线阵 B 型思路。灰度和回声由几何体模合成，不求解完整声场或真实波束形成。声束与扫线慢放。|A linear B-mode concept. Echoes and grayscale come from a geometric phantom, not a full wave or beamforming solver. Scanning is slowed.',
 refs:['fdaUs','tiUs'],
 quiz:[
 [2,'亮界面后面一片暗，能否直接判定为空？|Is a dark region behind a bright interface necessarily empty?','不能，可能是声影|No, it may be an acoustic shadow','能，暗就表示空|Yes, dark means empty',0,'前方结构可削弱往返声波，后方目标会被遮蔽。|An intervening structure can attenuate both paths and hide what is behind it.'],
 [3,'回声到达时间一样而假定声速升高，显示位置怎样变化？|Same delay but higher assumed speed. What happens?','更浅|Shallower','更深|Deeper',1,'深度估计与假定声速成正比。|Estimated depth is proportional to assumed speed.']]
})
lesson('xray',{
 title:'数字 X 光摄影机|Digital X-ray radiography',code:'DR',match:'ct',
 tag:'记录穿过不同路径后剩下的 X 射线，一次投影把深度信息叠在一起。|A detector records transmitted X-rays. A single projection superimposes depth.',
 input:'平板探测器各像素接收的透射信号。|Transmitted signal at each flat-panel pixel.',
 output:'二维投影。这里按常用反相灰阶显示，衰减大的区域偏亮。|A 2D projection. The illustrated display makes greater attenuation brighter.',
 quality:'细节分辨、低对比可见性和探测器均匀性需要分别核对。清晰的投影也存在重叠和放大，不能直接当三维尺寸。|Check detail, low contrast and detector uniformity separately. Even sharp projections have overlap and magnification.',
 check:'对照均匀体模和已知几何图案，分别观察固定条纹、边缘模糊和对比变化。单张图不能确定重叠结构的深度次序。|Compare uniform and patterned phantoms for fixed stripes, blur and contrast. A single projection cannot order overlapping structures in depth.',
 waves:['探测器信号|Detector signal','显示投影|Display image','横向灰阶剖面|Horizontal intensity profile'],
 chain:[
 ['射线源|Source','X 射线管是辐射来源。动画仅表示传播方向，没有曝光控制。|The tube is the radiation source. Animation shows direction only. No exposure controls.'],
 ['限束|Collimator','限束结构约束投影范围，蓝色线条代示不可见的射线路径。|Collimation limits the field. Blue lines indicate otherwise invisible paths.'],
 ['体模|Phantom','不同材料和厚度产生不同衰减。同一路径上前后结构的影响叠加。|Material and thickness affect attenuation. Structures on one path contribute together.'],
 ['平板探测|Detector','这里用间接转换平板。闪烁层先把 X 射线变成可见光，再由光电阵列转换。|This indirect panel uses a scintillator to convert X-rays into light for a photodiode array.'],
 ['投影显示|Projection','读出和校正后的数据映射成灰阶。改变显示映射并不能恢复丢失的信息。|Readout and correction precede grayscale mapping. Display adjustments cannot recover missing data.']],
 base:'左图透射越多越亮，右图按衰减显示。圆片重叠区透射更少，在右图更亮。|Higher transmission is brighter at left. The right image displays attenuation, so overlap appears brighter.',
 cases:[
 ['相对运动|Motion','体模在采集期间移动，多个位置混合，边缘变宽或出现重影。|Movement blends several positions during acquisition, broadening or duplicating edges.'],
 ['散射背景|Scatter','额外散射信号降低相对对比，原本可见的细微差别变得不明显。|Extra scattered signal reduces relative contrast, hiding small differences.'],
 ['列响应异常|Column','一列探测单元响应偏低，图像出现固定竖纹。条纹不随体模形状改变。|Reduced detector response in a column creates a fixed vertical stripe unrelated to the object.']],
 intro:'像把几片深浅不同的透明片叠起来看影子。同一条线上放两片，单张影子很难告诉你哪片在前。|Stack translucent sheets in a light path. A single shadow does not tell you which sheet was first.',
 physics:'在单能、忽略散射的近似下，透射量 I = I₀ exp(−Σμᵢlᵢ)。材料的衰减系数和穿越长度共同决定结果。显示灰阶可与探测器信号方向相反。|For a monoenergetic beam without scatter, I = I₀ exp(−Σμᵢlᵢ). Attenuation and path length both matter. Display grayscale can invert the detector signal.',
 scope:'仅示意间接转换 DR。体模是几何图形，计算采用简化平行投影。扫描标线仅用于读取剖面，整幅投影不逐行曝光。|Indirect DR example. A geometric phantom uses simplified parallel projection. The moving line reads a profile, not a row-by-row exposure.',
 refs:['nihXr','dr','iaea'],
 quiz:[
 [3,'出现贯穿背景和目标的竖纹，先核对什么？|A stripe crosses both object and background. What first?','把竖纹解释成目标结构|Treat it as object structure','探测器列响应与均匀场|Column response and uniform field',1,'局部固定响应异常可跨越整个画面，与体模边界无关。|A column fault crosses object boundaries.'],
 [1,'运动导致模糊，放大显示能恢复原细节吗？|Can display zoom recover detail lost to motion?','不能，采集时已混合|No, positions were combined','能，像素放大就会恢复|Yes, larger pixels recover it',0,'显示放大不等于重新获得丢失的空间信息。|Enlargement does not reacquire spatial information.']]
})
lesson('ct',{
 title:'X 射线计算机断层扫描仪|Computed tomography scanner',code:'CT',match:'xray',
 tag:'绕体模采集多个方向的投影，再计算横断面内的衰减分布。|Multiple X-ray projections around a phantom reconstruct attenuation in a cross section.',
 input:'不同角度、不同探测器位置上的透射信号。|Transmission sampled at multiple angles and detector positions.',
 output:'横断面内衰减分布的估计图。本页仅显示相对灰度。|An estimate of attenuation within a slice. Only relative grayscale is displayed.',
 quality:'几何标定、采样角度、探测器一致性和物体运动都会影响重建。图像看起来平滑也可能损失小目标。|Geometry, angular sampling, detector consistency and motion affect reconstruction. Smoothing can remove small targets.',
 check:'用已知尺寸、位置和均匀区域的体模核对形状、边界及一致性。先查看投影域，再看误差如何扩展到整张切片。|Check known phantom size, location and uniform regions. Inspect projection data first, then the way errors spread across a slice.',
 waves:['投影图 · 纵向为角度|Sinogram · angle ↓','重建切片|Reconstruction','当前角度的投影|Current projection'],
 chain:[
 ['旋转源|Source','射线源随旋转部件改变观察方向。真实系统可采用扇束或锥束等几何。|The source rotates to change the viewing angle. Commercial systems may use fan or cone geometry.'],
 ['体模|Phantom','体模由多个衰减不同的圆形区域组成，横截面位置已知。|The phantom contains disks of known location and different attenuation.'],
 ['探测阵列|Detectors','每个方向得到一排透射样本。取对数后的投影可近似表示路径上的累积衰减。|Each direction yields transmitted samples. Log conversion approximates integrated attenuation.'],
 ['投影集合|Sinogram','把各角度投影排成一幅图。横向是探测位置，纵向是角度。偏心圆的轨迹随角度弯曲。|Stack projections by angle. Detector position runs horizontally and angle vertically. Off-center disks trace curves.'],
 ['断层重建|Slice','先对投影做滤波，再沿各自的方向回投累加，恢复切片的近似分布。|Filter each projection, then accumulate it along the original direction to approximate the section.']],
 base:'左图每一行对应一个角度。移动标线跟随机架，右图是整组投影重建的切片。|Each row represents an angle. A line tracks rotation. The right slice uses the complete projection set.',
 cases:[
 ['角度稀疏|Few views','保留较少的观察方向后，重建出现放射状条纹，细小圆片更难辨认。|Fewer directions generate streaks and obscure small disks.'],
 ['中途移动|Motion','部分角度采到位置变化后的体模。投影轨迹不连续，切片边缘分裂或拖影。|A mid-scan shift breaks projection continuity and produces split edges or streaks.'],
 ['通道偏差|Channel bias','固定探测位置在每个角度都偏高。投影中的竖线回投为环状伪影。|A fixed detector bin reads high across angles. A sinogram stripe becomes a ring artifact.']],
 intro:'从一个方向看，两块圆片可能叠在一起。转到更多方向后，利用这些不同的影子就能估计它们各自的位置。|Two disks may overlap in one view. Additional directions help recover their separate locations.',
 physics:'理想平行束下，负对数透射比近似为沿射线的线积分。直接回投会模糊，本页先用离散斜坡滤波，再做插值回投。多角度数据若彼此不一致，误差会沿回投路径扩散。|The negative log transmission ratio approximates a line integral. This model applies a discrete ramp filter before interpolated backprojection. Inconsistency spreads along projection paths.',
 scope:'用解析圆盘投影和二维平行束滤波反投影计算。整周采样，每隔一行显示稠密投影，不模拟螺旋运动、实际剂量、CT 值或商用重建。|Analytical disk projections and 2D parallel filtered backprojection over a full turn with alternate dense rows displayed. No helical acquisition, dose, CT numbers or proprietary reconstruction.',
 refs:['ct','fbp','iaea'],
 quiz:[
 [3,'固定的探测通道偏差为何在切片上形成环？|Why can one biased detector bin form a ring?','物体本来就是一个环|The object must contain a ring','各方向的偏差都距中心同样远|Backprojected errors share a radius',1,'相同探测位置随角度旋转，回投路径围绕同一半径形成包络。|Rotating lines from the same detector offset create a circular envelope.'],
 [1,'减少观察角度后，放大切片能补回缺失信息吗？|Can display zoom restore missing angular samples?','不能，缺少采集方向|No, directions were not acquired','能，放大就会增加投影|Yes, zoom adds projections',0,'采样角度决定原始数据的覆盖，显示倍率不能改变它。|Angular coverage is set by acquisition, not display magnification.']]
})
lesson('mri',{
 title:'磁共振成像仪|Magnetic resonance imaging',code:'MRI',match:'ct',
 tag:'用磁场、射频和梯度编码位置，把接收信号重建成图像。|Magnetic fields, RF and gradients encode position for image reconstruction.',
 input:'接收线圈中由横向磁化变化感应出的射频信号。|RF signals induced in a receive coil by evolving transverse magnetization.',
 output:'带有空间位置和组织对比的图像。亮暗取决于采集方式和对象特性。|Spatially resolved image contrast depending on the acquisition and object properties.',
 quality:'运动、射频干扰和空间频率覆盖会影响几何、噪声及细节。图像亮度没有跨序列通用的固定含义。|Motion, RF interference and spatial frequency coverage affect geometry, noise and detail. Brightness has no fixed meaning across sequences.',
 check:'对几何体模核对边界、间距和均匀区。对比原始频域与重建图，分清细节损失、重影与周期条纹。|Use a geometric phantom to compare boundaries, spacing and uniformity. Relate raw frequency patterns to blur, ghosting and periodic stripes.',
 waves:['k 空间 · 对数幅度|k-space · log magnitude','重建幅度图|Magnitude image','当前频率行 · 幅度|Current frequency row'],
 chain:[
 ['主磁体|Main field','主磁场使大量氢核的总体磁化出现优选方向。|The main field creates a preferred direction for net magnetization of hydrogen nuclei.'],
 ['射频线圈|RF coil','射频激励改变净磁化方向，随后变化的横向磁化可在线圈中感应出信号。|RF excitation tips net magnetization. Changing transverse magnetization induces a receive signal.'],
 ['梯度线圈|Gradients','叠加随位置改变的磁场，让不同位置在频率或相位上可区分。|Spatially varying fields distinguish locations through frequency and phase.'],
 ['接收采样|Reception','接收信号数字化，按空间频率排入 k 空间。一个样本通常含有整个区域的贡献。|Digitized signals populate k-space by spatial frequency. One sample typically contains contributions from the entire region.'],
 ['图像重建|Image','按编码方式重建图像。本例用二维逆傅里叶变换，显示结果的幅度。|Reconstruction follows the encoding. Here a 2D inverse Fourier transform produces a magnitude image.']],
 base:'左图是空间频率，右图是位置。左边每个点都可能影响右边整幅图。|Left shows spatial frequencies, right shows positions. One frequency sample can affect the entire image.',
 cases:[
 ['细节缺失|Low pass','只保留中心附近的频率，轮廓变软，细小结构变得难以区分。|Keeping mostly central frequencies softens edges and obscures small features.'],
 ['周期运动|Motion','交替采到两个位置的数据。频率行彼此不一致，重建产生移位重影。|Alternating positions across frequency rows create a displaced ghost.'],
 ['频域尖峰|Spike','k 空间中的金圈标出孤立强干扰点。重建后出现跨越图像的周期条纹。|A frequency spike (circled in gold in k-space) creates image-wide stripes.']],
 intro:'可以把图像想成许多疏密不同、方向不同的条纹叠加。k 空间记录的是每一种条纹的贡献，不能把它当作人体切片看。|Think of an image as many patterns of different spacing and orientation. K-space stores their contributions rather than a direct view of a slice.',
 physics:'直角坐标采样的简化模型下，k 空间是图像的复数傅里叶数据。中心附近偏重缓慢变化，外围包含细节。逆变换需要相位和幅度，左图只显示便于观察的对数幅度。|For a simplified Cartesian acquisition, k-space contains complex Fourier data. The center carries slower variation and outer regions carry detail. Reconstruction uses phase and magnitude, though only log magnitude is pictured.',
 scope:'从合成体模正变换得到复数数据，再修改并逆变换。逐行标线仅示意采样，不模拟自旋动力学、序列参数或真实扫描环境。|A synthetic phantom is transformed, modified and inverted. The line illustrates sampling only. No spin dynamics, sequence settings or real scanner environment.',
 refs:['fdaMr','mri'],
 quiz:[
 [3,'频域一个异常点会只影响一个像素吗？|Does one frequency spike affect just one pixel?','不会，可形成全图条纹|No, it can form image-wide stripes','会，位置一一对应|Yes, positions correspond directly',0,'一个空间频率的贡献分布在整幅图上。|A single spatial frequency contributes throughout the image.'],
 [1,'保留中心频率后轮廓仍在，能说明细节完整吗？|Do broad outlines prove that detail is intact?','能，中心包含全部信息|Yes, the center contains everything','不能，边缘信息可能已损失|No, edge information may be lost',1,'外围高空间频率与快速变化和细小特征有关。|Outer high spatial frequencies contribute sharp edges and fine features.']]
})
