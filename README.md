# On-Orbit Assembly Benchmark

[浏览基准网站](https://violetlove1.github.io/on-orbit-assembly-bench/) · [English site](https://violetlove1.github.io/on-orbit-assembly-bench/?lang=en)

## 论文

**Behavior-aware Hybrid Planning and Control Method for Space Robot-Structure Systems with Vibration Suppression**  
Le Zhang, Junhui Liu, Hanlin Dong, Zhiqiang Ma, Panfeng Huang · 2026  
[arXiv:2612.05098](https://arxiv.org/abs/2612.05098) · [PDF 全文](https://arxiv.org/pdf/2612.05098)

## 项目主页

这是在轨构建 benchmark 的中英文静态主页。首页汇总工作项，每项研究有独立的详情链接。双击 `index.html` 即可在本机查看。首次默认显示中文，页眉可切换 English。打开详情、返回首页和刷新时均保留语言。分享链接时可用 `?lang=en` 或 `?lang=zh` 指定语言，例如 `project.html?id=behavior-aware&lang=en#results`。

## 日常维护

| 修改内容 | 文件或目录 |
| --- | --- |
| 站名、首页简介 | `content.js` 中的 `name`、`description` |
| 机构名称、简称、徽标路径 | `content.js` 中的 `institution`。徽标当前使用提供的 RCIR 原图，清空 `logo` 会在同一版位显示简称 |
| 首页默认封面、可切换的场景和录像 | `content.js` 中的 `scenes`。首项为默认封面，每项的 `poster` 为图片路径，添加 `video` 即可播放 |
| 工作项标题、作者、实验说明、结果表、论文和代码链接 | `content.js` 中的 `projects` |
| 首页和各工作项的图片 | `assets/` |
| 主题色、字体、页面宽度和移动端布局 | `styles.css` |

在 `content.js` 中用 `bilingual("中文", "English")` 填写站名、正文、标签、图注和表头。作者原文署名、图片路径、实验数值可以填写一次，两种语言共用。导航、页内目录和按钮的双语文案集中在 `site.js` 中的 `interfaceText`。

### 添加工作项

1. 在 `assets/` 下为新工作项建一个目录，放入封面和论文配图。
2. 在 `content.js` 的 `projects` 数组中复制现有对象，用逗号分隔。设置唯一的英文 `id`，例如 `module-alignment`，再替换标题、内容和图片路径。
3. `name` 是目录上的任务简称，`title` 是完整论文题目。`abstract`、`method`、`experiment`、`results` 为详情页栏目，删除尚无内容的栏目及其配图即可。表格和配图均可省略。
4. 资源按钮由 `links` 生成。取得正式 arXiv 摘要页地址后，将它填入已有 `label: "arXiv"` 项的 `url`。空地址不显示按钮；代码、数据可按同样格式另加一项。
5. 打开首页，检查新卡片能否进入对应详情页，以及页内导航和图片是否正确。详情链接采用 `project.html?id=module-alignment`。所有本地资源使用相对路径和正斜杠。

### 论文主图与实验动画

`projects` 中的 `teaserFigure` 是题名、作者及资源入口下方的主图。每个 `demos` 条目对应实验区的一个视图，直接链接为 `project.html?id=behavior-aware&lang=zh#evaluation`。

目前两个视图分别展示原稿的 `walking_snapshots.png` 和 `comparison_results_final_fixed_plus.png`。要给某个视图加动画，把对应的 MP4 放入 `assets/behavior-aware/`，再将该条目的 `video` 从空字符串改成文件相对路径。`src` 始终指向原图，配置视频后兼作播放器封面。更新动画时可一并修改该视图的双语 `caption`。有多个视图时可分别配置。

## GitHub Pages

将这个目录的内容放在目标仓库的根目录，保留 `.nojekyll`。在仓库的 **Settings → Pages → Build and deployment** 中选择 **Deploy from a branch**，指定放置网页文件的分支及 **/(root)**，保存后即可从 Pages 设置页获取网站地址。以后向同一分支推送更新即可重新发布。[GitHub Pages 官方说明](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 首个工作项的内容来源

*Behavior-aware Hybrid Planning and Control Method for Space Robot-Structure Systems with Vibration Suppression* 的题名、署名、研究方法和数值均依据作者提供的 `TAES-Manuscript-2026-03-03` 稿件。摘要为网页简述。工作项卡片使用作者提供的在轨组装系统示意图 `system-schematic.webp`。详情图来自稿件的 `fig` 目录。页面呈现论文报告的数值仿真结果。

## 首页素材来源

| 首页场景 | 原始素材 | 用途 |
| --- | --- | --- |
| 空间机器人柔性结构对接 | `mpic_mujoco_local/SD/对地天线/场景星空.10.jpg` | 默认封面，使用原始星空渲染 |
| 空间机器人柔性结构爬行 | `assets/orbital-assembly.webp` | 以原图中的三分支机器人和交叉桁架为依据，用 ImageGen 参考第一张封面的星空、金属材质和中性光照生成 `assets/scenes/truss-crawling-render.webp` |
| 空间机器人柔性天线拼接 | `assets/scenes/reflector-assembly.webp`，截自原始 MuJoCo 录像约第 6 秒 | 用 ImageGen 依据分瓣反射面、支撑立柱和机械臂生成 `assets/scenes/reflector-assembly-render.webp` 作为海报，播放器使用原始仿真录像 |

首页场景用于展示中心的研究背景，研究工作项由单独的 `projects` 数组维护。打开首页先加载封面图，切换到视频后可使用播放器查看完整仿真。
