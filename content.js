// 双语字段按中文、英文顺序填写。图片路径、数值和原文署名由两种语言共用。
function bilingual(zh, en) {
  return { zh, en };
}

// 1. 首页参数。资源路径相对于网站根目录，双击 HTML 和 GitHub Pages 共用同一份配置。
const benchmark = {
  name: bilingual("在轨构建基准", "On-Orbit Assembly Benchmark"),
  institution: {
    logo: "assets/rcir.jpg",
    shortName: "RCIR",
    center: bilingual("智能机器人研究中心", "Research Center for Intelligent Robotics"),
    school: bilingual("航天学院", "School of Astronautics"),
    university: bilingual("西北工业大学", "Northwestern Polytechnical University")
  },
  description: bilingual("机器人如何在柔性结构上行走，又如何在轨搬运和装配构件？这里汇集了研究中心围绕这些任务开展的仿真研究。", "How do robots move across, manipulate, and assemble flexible structures in orbit? Explore the simulations and research behind these tasks."),
  // 封面按数组顺序展示。首项是默认场景，poster 用作封面，video 为可选视频地址。
  scenes: [
    {
      name: bilingual("空间机器人柔性结构对接", "Space robot docking with a flexible structure"),
      kind: bilingual("系统渲染图", "System rendering"),
      poster: "assets/scenes/starfield-assembly.webp",
      alt: bilingual("星空下，天线平台的桁架末端与另一航天器上的机械臂相对。", "Against a starfield, a spacecraft-mounted arm faces the free end of a truss extending from an antenna platform."),
      caption: bilingual("航天器上的机械臂朝向柔性桁架的对接端。", "The spacecraft-mounted arm faces the docking interface at the end of the flexible truss.")
    },
    {
      name: bilingual("空间机器人柔性结构爬行", "Space robot crawling on a flexible structure"),
      kind: bilingual("场景示意图", "Scene illustration"),
      poster: "assets/scenes/truss-crawling-render.webp",
      alt: bilingual("三台黄色三分支机器人分布在交叉桁架上，分别夹持框架构件，下方可见地球弧面。", "Three yellow three-branch robots grasp frame modules at different locations on an intersecting truss above Earth."),
      caption: bilingual("三分支机器人以桁架为支撑，用空闲分支夹持待搬运的框架构件。", "The three-branch robots use the truss for support while a free branch holds a frame module.")
    },
    {
      name: bilingual("空间机器人柔性天线拼接", "Space robot assembly of a flexible reflector antenna"),
      kind: bilingual("MuJoCo 仿真", "MuJoCo simulation"),
      poster: "assets/scenes/reflector-assembly-render.webp",
      video: "assets/scenes/reflector-assembly.mp4",
      alt: bilingual("柔性天线拼接场景示意图，白色分瓣反射面下方可见支撑立柱与机械臂。", "Illustration of a segmented white reflector with a support mast and robot arms beneath the dish."),
      caption: bilingual("机械臂在反射面下方作业，视频展示柔性天线的 MuJoCo 拼接仿真。", "The arms work beneath the reflector. The video shows the flexible antenna assembly simulation in MuJoCo.")
    }
  ],

  // 2. 工作项目录。id 用于详情页链接，发布后应保持稳定。
  projects: [{
    id: "behavior-aware",
    name: bilingual("柔性结构上的机器人行走", "Walking on flexible structures"),
    title: bilingual("面向振动抑制的空间机器人–结构系统行为感知混合规划与控制方法", "Behavior-aware Hybrid Planning and Control Method for Space Robot-Structure Systems with Vibration Suppression"),
    summary: bilingual("三分支机器人沿 10 m 柔性梁行走。在 10 个步态周期的仿真中，行为感知规划与控制使接触点均方振动较基线降低 70.3%。", "A three-branch robot walks along a 10 m flexible beam. Over ten simulated gait cycles, behavior-aware planning and control reduced mean squared vibration at the contact point by 70.3% relative to the baseline."),
    type: bilingual("数值仿真", "Numerical simulation"),
    topics: [bilingual("机器人行走", "Locomotion"), bilingual("振动抑制", "Vibration suppression")],
    cover: "assets/behavior-aware/system-schematic.webp",
    coverAlt: bilingual("三分支机器人在轨组装桁架。红色虚线框分别标出从运输卫星取出结构模块和将模块装到桁架上的位置。", "Three-branch robots assemble an orbital truss. Red dashed boxes mark where a robot retrieves a module from the transport satellite and where another attaches a module to the truss."),
    authors: ["Le Zhang", "Junhui Liu", "Hanlin Dong", "Zhiqiang Ma", "Panfeng Huang"],
    affiliation: bilingual("西北工业大学", "Northwestern Polytechnical University"),
    links: [{ label: "arXiv", url: "https://arxiv.org/abs/2612.05098" }],
    abstract: bilingual(
      "机器人每迈一步，接触力都会传递到支撑结构上。在柔性在轨结构上，这些力会使振动延续到后续步态周期。本研究将深度强化学习规划器与自适应反馈最优控制器（AFOC）结合。规划器根据结构运动调整步态，控制器跟踪相应的关节轨迹。数值仿真分别评估关节跟踪误差、梁端振动以及机器人接触点处的振动。",
      "Each step of a walking robot transfers force to the structure beneath it. On a flexible orbital structure, these forces can sustain oscillations across successive steps. This study combines a deep reinforcement learning planner with an adaptive feedback optimal controller (AFOC). The planner adjusts the gait in response to the structural motion, and the controller tracks the resulting joint trajectories. Numerical simulations evaluate joint tracking and vibration at the beam tip and at the robot’s point of contact."
    ),
    method: bilingual(
      "规划器根据机器人与结构的耦合状态调整关节轨迹，使标称步态中保持静止的关节也能参与振动抑制。执行时，AFOC 预测系统下一时刻的状态，并通过凸优化调整反馈增益。",
      "The planner modulates joint trajectories using the state of the coupled robot and structure. This allows joints that would remain stationary during the nominal gait to help suppress vibration. During execution, AFOC predicts the next state and adjusts its feedback gains through convex optimization."
    ),
    methodFigure: {
      src: "assets/behavior-aware/method.webp",
      width: 2300, height: 1164,
      alt: bilingual("方法框图展示强化学习规划器、轨迹参数、自适应控制器及机器人–结构动力学之间的关系。", "Diagram linking the reinforcement learning planner, trajectory parameters, adaptive controller and robot–structure dynamics."),
      caption: bilingual("规划与控制环节共用机器人和柔性结构的状态信息。", "The planning and control loops share the state of the robot and flexible structure.")
    },
    experiment: bilingual(
      "三分支机器人以尺蠖步态沿 10 m 长的柔性梁前进。每个周期的前半段由分支 2 向前伸展，后半段由分支 1 收回。策略训练时每回合包含 4 个步态周期，测试时连续运行 10 个周期（60 s）。仿真记录关节跟踪误差、梁端和接触点位移，以及接触力。",
      "A three-branch robot advances along a 10 m flexible beam using a caterpillar gait. Branch 2 extends during the first half-cycle and Branch 1 retracts during the second. A policy trained on four-cycle episodes is evaluated over ten cycles (60 s). The simulation records joint tracking errors, beam-tip and contact-point displacements, and contact force."
    ),
    teaserFigure: {
      src: "assets/behavior-aware/gait.webp",
      width: 1900, height: 356,
      alt: bilingual("一个尺蠖步态周期内的五个仿真姿态，依次展示机器人的伸展与收回。", "Five simulated robot poses tracing extension and retraction during one caterpillar gait cycle."),
      caption: bilingual("机器人从初始支撑构型出发，经伸展和收回完成一个步态周期。", "One gait cycle, from the initial support configuration through extension and retraction.")
    },
    // 每个实验独立维护。src 为论文原图，video 留空时展示原图，填写 MP4 后原图用作视频封面。
    demos: [
      {
        name: bilingual("行走序列", "Locomotion sequence"),
        src: "assets/behavior-aware/walking-sequence.webp",
        width: 2000, height: 702,
        video: "",
        alt: bilingual("三分支机器人在柔性梁上从起点行至终点，叠加姿态标出了不同时刻的支撑位置。", "Superimposed poses of the three-branch robot show its successive support positions as it walks along the flexible beam."),
        caption: bilingual("不同时刻的机器人构型沿梁依次排列，展示连续步态周期中的支撑位置变化。", "Successive robot configurations along the beam show how its support positions change over multiple gait cycles.")
      },
      {
        name: bilingual("振动与接触力", "Vibration and contact force"),
        src: "assets/behavior-aware/vibration-force.webp",
        width: 1600, height: 1331,
        video: "",
        alt: bilingual("三个子图比较四种方法在 60 秒内的梁端振动、接触点振动和接触力。", "Three time histories compare beam-tip vibration, contact-point vibration, and contact force across four methods over 60 seconds."),
        caption: bilingual("从上至下依次为梁端振动、接触点振动和接触力。原图上方图例标出的那组均方振动数值，按论文正文及作者确认对应接触点。", "From top to bottom, the panels show beam-tip vibration, contact-point vibration, and contact force. The manuscript text and the authors identify the MSV values in the upper legend as contact-point values.")
      }
    ],
    results: bilingual(
      "在 10 个步态周期的仿真中，所提方法使接触点均方振动较基线降低 70.3%。与去掉余弦调制的方案相比，加入余弦调制后振动进一步减小，同时接触力幅值增大。",
      "In the ten-cycle simulation, the proposed method reduced mean squared vibration at the contact point by 70.3% relative to the baseline. It also produced larger contact-force amplitudes than the variant without cosine modulation. The vibration reduction therefore comes with a measurable contact-force trade-off."
    ),
    // 仿真稿中四种方法的接触点均方振动，单位 m²，保留原稿有效数字。
    table: {
      caption: bilingual("10 个步态周期内的接触点振动", "Contact-point vibration over ten gait cycles"),
      columns: [bilingual("规划方法", "Planning method"), bilingual("均方振动（m²）", "Mean squared vibration (m²)")],
      rows: [
        [bilingual("基线", "Baseline"), "1.91 × 10⁻⁴"],
        [bilingual("粒子群优化", "Particle swarm optimization"), "1.56 × 10⁻⁴"],
        [bilingual("无余弦调制", "Without cosine modulation"), "8.23 × 10⁻⁵"],
        [bilingual("行为感知规划与控制", "Behavior-aware planning and control"), "5.67 × 10⁻⁵"]
      ]
    },
    resultsFigure: {
      src: "assets/behavior-aware/vibration.webp",
      alt: bilingual("论文图表比较四种方法在梁端和接触点处的振动。", "Manuscript plots comparing tip and contact-point vibration across four methods."),
      caption: bilingual("论文仿真中的梁端振动指标与接触点振动指标。", "Beam-tip and contact-point vibration measures from the manuscript simulations.")
    }
  }]
};
