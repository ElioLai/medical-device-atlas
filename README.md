# Device Atlas · 医疗器械原理图谱

> [!IMPORTANT]
> **[MIT + Commons Clause 1.0](LICENSE)**
>
> 个人和企业均可免费使用、修改和分享。**禁止直接转售或换名出售**，也不得对价值全部或主要来自本软件功能的产品或服务收费。可以集成到有独立价值的商业产品中，前提是其价值并非全部或主要来自本软件。分发副本或实质性部分时，请保留版权声明和完整许可（含 Commons Clause）。
>
> Free to use, modify and share, including for internal business use. **No direct resale or rebranding for sale.** You may integrate this software into commercial products, but you may not charge for products or services whose value derives entirely or substantially from its functionality. Include the copyright and full license notices, including the Commons Clause, in copies or substantial portions.

**[在线打开器械图谱](https://eliolai.github.io/medical-device-atlas/)** · [设备总览](https://eliolai.github.io/medical-device-atlas/%E8%AE%BE%E5%A4%87%E6%80%BB%E8%A7%88.html)

[下载 ZIP](https://github.com/ElioLai/medical-device-atlas/archive/refs/heads/main.zip) · [MIT + Commons Clause 1.0](LICENSE) · [器械预览](checks/v2/1366-pulse.png)

转动模型、拆开外壳，沿着信号链观察干扰如何改变读数。图谱提供中英文两种语言，涵盖 16 种设备、80 个组件环节、48 种干扰或故障、32 条关键词和 32 道复习题。

**在 GitHub 上下载试学**　选择 **Code → Download ZIP**，解压后双击 `审阅/设备总览.html`。也可以只下载 `审阅/index.html`，用浏览器打开即可离线体验全部设备。

![透射式脉搏血氧仪的三维教学剖面和信号链](checks/v2/1366-pulse.png)

- [设备总览](审阅/设备总览.html) 可按类型筛选或搜索，缩略图由本项目的三维模型渲染。
- [实验室单文件](审阅/index.html) 默认先看血氧仪剖面。直接复制这一份文件就能使用全部页面。
- [独立设备页](审阅/设备/) 每个 HTML 自带完整图谱，从指定设备进入，不依赖其他文件。
- [新人试学说明](使用说明.md) · [资料与教学边界](checks/资料与教学边界.md) · [浏览器核验](checks/release.md)

## 内容组织

| 分组 | 设备 | 主要观察量 |
| --- | --- | --- |
| 生理测量 | 透射式血氧仪、十二导联心电图机、单导联心电采集器、多参数监护仪、示波法血压计、接触式和红外体温计 | 光电流、电位差、阻抗、气压、电阻、热辐射 |
| 医学影像 | 超声、数字 X 光、CT、MRI | 回波、透射量、角度投影、复数空间频率数据 |
| 体外诊断 | 生化光度、血糖电化学、血细胞阻抗计数 | 光强比、电极电流、阻抗脉冲 |
| 输注与呼吸 | 旋转蠕动泵头、风机与阀式呼吸回路 | 传动与输送、压力、流量、容积 |

每页的 L1 对照输入、输出、准确性和两个关键词。L2 先看基准，再只改变一项条件。L3 提供通俗理解、物理机制和技术出处。L4 可从案例与误区切回同一情景验证。另有任意两台设备的并列比较，以及可调偏移和分散程度的重复测量实验。

## 本地打开与构建

在本目录使用 PowerShell 7 -NoProfile。直接使用页面不需要命令、帐号或网络。推荐新版 Chrome 或 Edge 并启用 WebGL 2。无 WebGL 2 时降级为静态教学图，保留动态图表和学习内容。文件预览器若禁用脚本，应改用支持本地 HTML 的浏览器。

源码包解压后，先在项目根目录执行以下两行。构建只依赖 Python 3.10 或更高版本，第二行用 Node.js 核验数据和信号。构建不安装依赖，也不访问网络。

```pwsh
python -B build.py
node signals.cjs
```

可选的本机静态服务只监听本机回环地址。

```pwsh
python -B -m http.server 8055 --bind 127.0.0.1 --directory 审阅
```

用浏览器打开 [本机实验室](http://127.0.0.1:8055/) 并等待首次载入。服务工作线程按构建内容建立离线缓存，支持根路径、index.html 和设备总览.html。独立设备页在受控访问后按需缓存。每个入口本身已具备所有设备，因此不必先打开每个独立页。双击文件时不注册服务工作线程。

## 维护

- src/content.js 与 src/lessons/ 管理各页内容和双语问答。src/terms.js 是随页术语。src/sources.json 记录来源、版本或章节与公开链接。
- src/signals.js 合成信号与误差实验。src/imaging.js 从几何体模计算成像数据。src/plot.js 绘制波形与图像。所有数值仅供示意。
- src/model.js 管理相机、渲染、材质、组件定位及触控。src/models/ 定义各类结构和运动。src/thumbs/ 提供本地渲染的目录图和兼容预览。
- src/page.html、style.css、app.js、icons.js、library.js 管理界面与学习路径。src/sw.js、manifest.webmanifest 和 icon.svg 提供可选离线应用资源。
- build.py 生成单文件和独立入口，检查记录写在 checks/v2。设备 ID、缩略图、模型、两种语言、五环节、三情景、两道题应保持对应。
- 改动三维结构后可以重渲染缩略图，再运行标准构建。下面的浏览器测试需另有 Chrome、Python Playwright 和 Pillow。仅使用已有本机环境时无需下载。

```pwsh
python -B build.py --preview --thumbs
python -B tools/render.py
python -B build.py
node tools/references.cjs
node signals.cjs
python -B test.py --widths 320,390,844,768,1024,1366
python -B test.py --direct
python -B tools/interact.py
python -B tools/extras.py
python -B pwa_test.py
```

若仅查看成品，不必跑测试。tools/preview.js 只在显式添加 --thumbs 的预览构建中用于导出模型画布。成品不包含测试接口。

## 范围与许可

不接患者、设备或医院系统。无诊疗建议、真实患者数据、临床阈值、给药参数和商业图片。模型仅为非比例教学剖面，不能据此推断具体型号的内部布局或性能。仿真自洽不等于仪器准确性或临床验证。

运行时包含 [Three.js r188](https://github.com/mrdoob/three.js/tree/r188) 的 three.core.js、three.module.js、RoundedBoxGeometry.js，按 [MIT 许可](vendor/THREE-LICENSE.txt) 保留声明。模块链接改为浏览器内存地址以支持离线文件。界面图标与模型为项目代码绘制。资料仅列出处并自行概述，版权归各权利人。

## 在线使用与发布

首次缓存包括完整实验室和设备总览。独立设备页在访问后按需缓存。

更新课程后，请按上面的构建步骤重新生成 `审阅` 目录。将更新后的网页文件提交到 `main` 后，[GitHub Pages 部署流程](https://github.com/ElioLai/medical-device-atlas/actions/workflows/pages.yml) 会发布本站。

## 免费使用与二次开发

本版本的原创代码、教学图示和配套文档适用[MIT + Commons Clause 1.0](LICENSE)。第三方组件沿用各自许可证。引用的标准、手册、商标及外部资料归各自权利人所有。

## Quick start

[Open the interactive lab](https://eliolai.github.io/medical-device-atlas/). Explore 16 medical device models, their signal paths and possible interference using synthetic data. [Download the ZIP](https://github.com/ElioLai/medical-device-atlas/archive/refs/heads/main.zip), extract it and open `审阅/index.html` in a modern browser. No server or account is required. See the [MIT + Commons Clause 1.0 terms](LICENSE). Third-party materials retain their own terms.
