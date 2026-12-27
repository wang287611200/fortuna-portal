> **已废弃归档声明（Deprecated）**：本文件为项目初始化前的历史输入规范，**不再具有权威性**。请勿依据本文件或其中的旧版 Prompt / 尺寸参数进行开发。最新权威规范请以仓库根目录四件套为准：
> - [README.md](../../README.md)
> - [PRODUCT.md](../../PRODUCT.md)
> - [DESIGN.md](../../DESIGN.md)
> - [ENGINEERING.md](../../ENGINEERING.md)
> - [docs/design-tokens.json](../design-tokens.json)

---

# 云原生交付平台 · 完整产品设计规范与工程交接总纲 (v2.0)

> **文档说明**：本文档整合了《整体业务需求与规划 (PRD)》《信息架构与操作流程 (IA)》《前端 UI/UX 与三维主题设计规范》《方案 C 泳道核心架构》以及《Google Antigravity 工程初始化指南》。  
> **技术栈底座**：Vite + React 19 + TypeScript + Tailwind CSS v4 + **shadcn/ui (Radix UI)** + `lucide-react` + `zustand / zundo`。

---

## 一、产品定位与核心业务需求 (PRD)

### 1.1 产品定位
基于 **Go 控制面 + Kubernetes 多集群 + Argo Workflows / Argo CD / Argo Rollouts** 构建的企业级 **云原生内部开发者平台（IDP）与持续交付平台**，解决多集群治理割裂、CI/CD 编排门槛高、生产发布风控与效率失衡以及研发协作流碎片化四大核心痛点。

### 1.2 「双视角」业务隔离架构
顶栏一键切换视角，同一套 App Shell 承载两套完全隔离的菜单树与上下文作用域：

| 维度 | 平台视角（Platform View） | 团队视角（Team View） |
| :--- | :--- | :--- |
| **目标角色** | SRE、平台工程师、云基础设施管理员 | 业务研发工程师（Dev）、技术主管（Tech Lead） |
| **顶栏上下文** | 区域作用域（`Global` / `cn-east-1` / `us-west-2` 等） | 组织级联作用域（`Team 团队` → `Project 项目`） |
| **核心诉求** | 稳态运行、资源水位、多租户隔离、安全合规、FinOps 成本 | 自助构建、快速发版、环境版本矩阵、一键审批与极速回滚 |
| **高频交互** | 集群水位巡检、分面筛选、右侧 Web Terminal 排障 | 泳道流水线编排、发布门禁审批、Pod 日志查看、自动化流试跑 |

### 1.3 双视角 12 大业务模块矩阵

#### A. 平台视角（Platform View · 6 大模块）
| 一级菜单（中 / 英） | 图标 | 二级 Tab / 核心子功能 | 核心页面与交互 |
| :--- | :--- | :--- | :--- |
| **全局概览** (`Global Overview`) | `Globe` | 多区域水位、14 天交付趋势、全局发布动态、漂移告警 | 4 列 KPI 卡 + 区域水位表 + 双折线趋势图 + 发布单点击滑出 Sheet 回滚 |
| **基础设施** (`Infrastructure`) | `Server` | 集群纳管 (`Clusters`)、节点池、镜像仓库、网关 | 虚线分面筛选 + 高密度 DataTable + 注册集群弹窗 + 右侧 500px Web Terminal 抽屉 |
| **交付引擎** (`Delivery Engine`) | `GitBranch` | 全局构建队列、Argo CD 实例、插件市场 | 运行中队列监控 + 插件卡片市场（容器镜像与参数 Schema） |
| **治理与安全** (`Governance`) | `Shield` | 租户配额、RBAC 权限、OPA 策略门禁、审计日志 | 租户配额进度表 + OPA 策略开关（如禁 `:latest`、高危 CVE 阻断）+ 审计流水 |
| **可观测性** (`Observability`) | `Activity` | 指标监控、集中日志、告警中心、成本分摊 (`FinOps`) | 跨集群告警聚合列表 + 团队维度资源成本占比与趋势 |
| **平台设置** (`Settings`) | `Settings` | 身份源 (`SSO/OIDC`)、通知渠道、**3D Component Kit** | 集成表单 + 三维主题与 shadcn/ui 组件实时看板（支持一键复制 CSS） |

#### B. 团队视角（Team View · 6 大模块）
| 一级菜单（中 / 英） | 图标 | 二级 Tab / 核心子功能 | 核心页面与交互 |
| :--- | :--- | :--- | :--- |
| **团队工作台** (`Workbench`) | `LayoutGrid` | 应用环境矩阵、待我审批、最近部署 | 4 列研发 KPI + `Dev/Stage/Prod` 版本矩阵 + 右侧「待我审批」直接 `Approve/Reject` |
| **应用中心** (`Applications`) | `Box` | 应用列表、环境拓扑、配置与密钥 (`ConfigMaps/Secrets`) | 服务生命周期管理 + 密钥脱敏/明文一键切换 |
| **流水线** (`CI Pipelines`) | `GitBranch` | 流水线列表、**方案 C 垂直泳道编排**、执行监控与甘特图 | 纯 DOM 垂直泳道编排 + Undo/Redo + 实时 Argo YAML + 门禁审批 + 彩色 Pod 日志 |
| **发布与交付** (`Releases`) | `Rocket` | 发布单、灰度策略 (`Canary Rollouts`)、一键回滚 | 变更窗口管控 + `10%→50%→100%` 渐进式放量 + 30 秒回滚 |
| **自动化流** (`Workflows`) | `GitFork` | 极简通用工作流（工单分流 / 告警响应 / 审批联动） | 无干扰纵向画布 + 悬浮胶囊顶栏 + 条件双分支 + 一键「试运行」流光仿真 |
| **团队设置** (`Team Settings`) | `Sliders` | 成员角色、命名空间配额、Git 仓库绑定 | 团队自治配置，免提工单找运维 |

---

## 二、页面布局骨架与核心操作闭环 (IA & Flows)

### 2.1 App Shell 四区结构（桌面端 ≥ 1024px）
```text
+-----------------------------------------------------------------------------------+
| [Logo] | [Platform | Team] | [上下文: 区域 / 团队>项目] |  [⌘K] [色系][玻璃][明暗] [头像] | ← 固定顶栏 (56px)
+-----------------+-----------------------------------------------------------------+
| 左侧主导航栏     | [面包屑] 页面主标题                           [次操作] [主操作] | ← 页头区
| (228px 可折叠   |-----------------------------------------------------------------+
|  至 64px)       |               主内容画布 (标准页 max-w-1440px / 编排页 100% 全宽)  |
|  • 5~6 一级菜单 |                                           +-------------------+ |
|                 |                                           | 右侧滑出 Sheet 抽屉 | | ← 400~520px
|-----------------|                                           | (配置/终端/日志)   | |   保留列表上下文
| [折叠] [设置]   |                                           +-------------------+ |
+-----------------+-----------------------------------------------------------------+
```

### 2.2 移动端响应式规范（Mobile < 1024px）
* **顶栏收敛**：仅保留「汉堡菜单 + 品牌/页面标题 + 搜索 + 明暗切换」，三维主题与视角切换收纳进侧边抽屉。
* **底部悬浮玻璃胶囊 Dock**：开启 Liquid Glass 时呈圆角悬浮胶囊，常驻 3 个高频入口 + 1 个「平台/团队快切」按钮。
* **内容降维**：所有 `DataTable` 自动转为垂直信息卡片；方案 C 横向泳道自动转为**纵向阶段流**，阶段 `+` 按钮落至每段底部居中。

### 2.3 四条核心端到端操作闭环
1. **多集群纳管与排障（SRE）**：`基础设施 → 集群纳管` → 点击虚线筛选 `+ Status: Degraded` → 点行内终端图标右侧滑出 `500px Sheet`（不离列表）→ 快捷指令定位 `CrashLoopBackOff` → 点底栏 `Drain Node` / `Reconnect Argo CD` 恢复 `Ready`。
2. **方案 C 泳道编排（Dev）**：`流水线 → 新建` → 首列 `Source` 绑定 Git 仓库 → 点分割线 `+` 插入 Stage → 悬停连线 `+` 插串行步骤、列底虚线 `+ Add Parallel Task` 加并行分支 → 点卡片滑出 `400px Sheet` 改参 → 切 `</> Code View` 校验实时编译的 Argo YAML → `Save & Publish`。
3. **生产门禁与灰度回滚（Dev + Tech Lead）**：触发运行 `#run-482` → 并行构建与 Trivy 扫描 → 抵达 `Release Gate` 自动挂起 → 主管在卡片或工作台直接点 `Approve` → 自动推进 `Argo CD Sync → Canary 10%/50%/100%`；若监控异常，30 秒内一键回滚。
4. **极简自动化工作流（通用协作）**：进入无干扰纵向画布 → 点连线 `+` 插入 AI 处理 / 条件分支 / 审批 / 通知 → 右侧浮出圆角配置卡 → 选定「是/否」命中分支点顶栏「试运行」，流光逐步验证路径与耗时。

---

## 三、三维主题 Design Tokens 与组件设计规范

### 3.1 设计原则与排版圆角
* **字体栈**：UI 采用 `Inter, PingFang SC, sans-serif`；工程字段（集群 ID、K8s 版本、Git SHA、镜像、YAML、终端）强制 `JetBrains Mono`；所有百分比、耗时、数量强制 `font-variant-numeric: tabular-nums`。
* **圆角体系**：卡片/抽屉/弹窗 `8px`（液态玻璃态卡片 `14px`）；按钮/输入框/轴心 `+` 按钮 `6px`；Badge/开关/悬浮胶囊 `9999px`。
* **组件边界**：严格使用 **shadcn/ui** 风格原语（Button、五态语义 Badge、Card、Sheet、Tabs、Command `⌘K`、Toast）+ 云原生业务复合组件（KPICard、ResourceBar、DataTable、Web Terminal、SwimlaneCanvas）。
* **ResourceBar 水位着色阈值**：`< 80%` 品牌主色 `--primary`；`80% - 89%` 暖色告警 `--warn-bar`；`≥ 90%` 危险红 `--error`。

### 3.2 三维正交主题体系（16 种实时组合）
通过根节点 3 个独立属性控制，彻底解耦颜色、明暗与材质：
1. **维度一 · 品牌色系（`data-theme`）**：
   * `jade-peach`：**翠蓝 `#418388` · 十样锦 `#F6C7B3`**（默认推荐）
   * `enamel-yellow`：**搪磁蓝 `#105A87` · 黄栗留 `#F9D65C`**
   * `cloisonne-pink`：**景泰蓝 `#2975A9` · 水红 `#EEC6CF`**
   * `purple-celadon`：**牵牛紫 `#4A214D` · 瓷绿 `#8BB6A3`**
2. **维度二 · 明暗模式（`data-mode`）**：`light`（浅色） / `dark`（暗色，自动提亮品牌主色明度并切换高对比 `--primary-fg`）。
3. **维度三 · 光学材质（`data-surface`）**：
   * `crisp`：极简扁平 SaaS 工艺（纯白卡片 + `1px` 细线）。
   * `liquid`：**Liquid Glass 液态玻璃**（底层叠加联动国风色系的弥散氛围光晕 + `backdrop-filter: blur(22px) saturate(190%)` + 顶部 `1px` 镜面高光内描边；数据表与代码区保持高不透明度以保障排障清晰度）。

### 3.3 工程落地 `src/styles/tokens.css` 核心代码
```css
/* ---- 维度一：明暗中性表面 ---- */
:root[data-mode="light"] {
  --bg-canvas: #F8FAFA; --bg-surface: #FFFFFF; --bg-subtle: #F4F4F5; --bg-hover: #F4F5F6;
  --border: #E4E4E7; --text-primary: #18181B; --text-muted: #71717A;
  --error: #D65A4F; --error-soft: #FEF2F2; --error-border: #FECACA; --error-text: #B91C1C;
}
:root[data-mode="dark"] {
  --bg-canvas: #0B0F17; --bg-surface: #121824; --bg-subtle: #1A2233; --bg-hover: #1E283B;
  --border: #243044; --text-primary: #F1F5F9; --text-muted: #94A3B8;
  --error: #F87171; --error-soft: rgba(239,68,68,0.14); --error-border: rgba(248,113,113,0.35); --error-text: #FCA5A5;
}

/* ---- 维度二：4 套国风品牌色系（示例：默认翠蓝 · 十样锦） ---- */
:root[data-theme="jade-peach"][data-mode="light"] {
  --primary: #418388; --primary-fg: #FFFFFF; --primary-soft: #EBF3F4; --primary-border: #C4DCDF;
  --warn: #F6C7B3; --warn-bar: #E59876; --warn-soft: #FDF2ED; --warn-text: #9A4A2E;
  --success: #2E9E7B; --success-soft: #ECFDF5; --success-border: #A7F3D0; --success-text: #0F766E;
  --ambient-1: rgba(65, 131, 136, 0.24); --ambient-2: rgba(246, 199, 179, 0.34); --ambient-3: rgba(167, 243, 208, 0.22);
}
:root[data-theme="jade-peach"][data-mode="dark"] {
  --primary: #5BA8AE; --primary-fg: #081C1E; --primary-soft: rgba(91,168,174,0.16); --primary-border: rgba(91,168,174,0.38);
  --warn: #F6C7B3; --warn-bar: #F0B196; --warn-soft: rgba(246,199,179,0.14); --warn-text: #F6C7B3;
  --success: #34D399; --success-soft: rgba(52,211,153,0.14); --success-border: rgba(52,211,153,0.32); --success-text: #6EE7B7;
  --ambient-1: rgba(65, 131, 136, 0.36); --ambient-2: rgba(246, 199, 179, 0.20); --ambient-3: rgba(52, 211, 153, 0.14);
}
/* 其余 3 套色系（enamel-yellow / cloisonne-pink / purple-celadon）按相同 Token 结构扩展 */

/* ---- 维度三：Liquid Glass 光学材质 ---- */
:root[data-surface="liquid"] {
  background-image:
    radial-gradient(at 8% 12%, var(--ambient-1) 0px, transparent 52%),
    radial-gradient(at 90% 18%, var(--ambient-2) 0px, transparent 50%),
    radial-gradient(at 52% 88%, var(--ambient-3) 0px, transparent 55%);
  background-attachment: fixed;
}
:root[data-surface="liquid"][data-mode="light"] .cndp-glass-card {
  background-color: rgba(255, 255, 255, 0.70);
  backdrop-filter: blur(18px) saturate(175%);
  border-color: rgba(255, 255, 255, 0.80);
  border-radius: 14px;
  box-shadow: 0 6px 24px rgba(15, 23, 42, 0.045), inset 0 1px 0 rgba(255, 255, 255, 0.95);
}
:root[data-surface="liquid"][data-mode="dark"] .cndp-glass-card {
  background-color: rgba(18, 25, 40, 0.64);
  backdrop-filter: blur(20px) saturate(175%);
  border-color: rgba(255, 255, 255, 0.13);
  border-radius: 14px;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.16);
}
```

---

## 四、方案 C 纯 DOM 垂直泳道核心数据与编译契约

前端与数据库（PostgreSQL `JSONB`）仅存储**零坐标依赖的树状中间态 `PipelineIR`**，彻底规避图引擎坐标漂移与缩放模糊：

```typescript
// src/core/workflow/types.ts
export interface PipelineIR {
  id: string;
  name: string;
  source: { repo: string; branch: string; sha?: string; triggerLabel: string; webhookActive: boolean };
  variables: Array<{ key: string; value: string; secret?: boolean }>;
  stages: Array<{
    id: string;
    name: string;
    branches: Array<{
      id: string;
      steps: Array<{
        id: string;
        name: string;
        pluginKey: string;
        image: string;
        command: string;
        cpuLimit: string;
        memLimit: string;
        failOnError: boolean;
        condition?: string;
        duration?: string;
        status?: 'Ready' | 'Running' | 'Degraded' | 'Failed' | 'Pending';
        badgeText?: string;
      }>;
    }>;
  }>;
}
```

* **Argo YAML 编译规则（`compileIRToArgoYAML`）**：遍历 `stages → branches → steps`；同分支内后继节点依赖前驱节点（`[prevStepId]`）；每个分支的首节点自动汇聚依赖上一 Stage 所有分支的末尾节点（`prevStageTails`），实时输出标准 `argoproj.io/v1alpha1` `WorkflowTemplate` YAML。
* **状态管理**：使用 `zustand` + `zundo` 托管 `PipelineIR`，开箱即支持 `⌘Z / ⌘⇧Z` 撤销重做。

---

## 五、前端原型分阶段落地路线图 (Roadmap)

| 阶段 | 周期 | 核心目标与交付物 |
| :--- | :--- | :--- |
| **Phase 0：底座与主题** | Week 1 | 初始化 `Vite + React 19 + TS + Tailwind v4 + shadcn/ui`；落地三维主题 `tokens.css`、`AppShell`、`⌘K` 与 Component Kit 页面 |
| **Phase 1：核心 MVP** | Week 2–3 | 跑通平台视角「全局概览」「集群纳管 + Web 终端」与团队视角「团队工作台」「方案 C 泳道编排 + 实时 YAML」 |
| **Phase 2：执行态与自动化流** | Week 4 | 补齐流水线运行态（审批门禁、灰度仿真、甘特时间轴、Pod 日志）与极简通用自动化工作流画布 |
| **Phase 3：治理与联调准备** | Week 5–6 | 补齐应用中心、治理/OPA 策略、FinOps 页面；统一抽离 Mock 层对齐 Go 控制面 OpenAPI；完成桌面/手机全响应式与 WCAG 验收 |

---

## 六、Google Antigravity 一键初始化与 GitHub 归档指南

### 6.1 推荐一体化仓库结构
```text
cloud-native-delivery-platform/
├── README.md                                  # 项目总览与启动指南
├── docs/
│   └── cloud_native_platform_master_spec.md   # 本总纲文档（单文件涵盖全部规范）
├── prototypes/                                # 可选：放入对话中导出的 3 个 .jsx 原型供参考
│   ├── CloudNativePlatform.jsx
│   ├── WorkflowOrchestrationPrototype.jsx
│   └── MinimalWorkflowPrototype.jsx
└── src/
    ├── App.tsx                                # 路由总控 + 3D ThemeProvider
    ├── styles/tokens.css                      # 三维正交主题 Token
    ├── core/workflow/{types.ts, argoCompiler.ts}
    ├── store/{useThemeStore.ts, usePipelineStore.ts}
    ├── components/{ui/, layout/, composites/}
    └── pages/{platform/, team/}
```

### 6.2 喂给 Google Antigravity Agent 的 Master Prompt
将本总纲放入工作区 `docs/cloud_native_platform_master_spec.md`（若方便也可把 3 个 `.jsx` 放入 `prototypes/`），然后直接把以下指令发送给 Antigravity Agent：

```text
请先完整阅读 `docs/cloud_native_platform_master_spec.md`（以及 `prototypes/` 下已有的参考原型，如有），帮我初始化并构建一个完整的 Vite + React 19 + TypeScript + Tailwind CSS v4 + shadcn/ui 前端工程。

核心要求：
1. 完整实现三维正交主题系统（`src/styles/tokens.css` + `useThemeStore.ts` 持久化 localStorage）：4 套国风色系（翠蓝·十样锦 / 搪磁蓝·黄栗留 / 景泰蓝·水红 / 牵牛紫·瓷绿）× 亮/暗双模式 × 极简/液态玻璃（默认开启 jade-peach + light + liquid）。
2. 构建响应式 `AppShell`：桌面端 56px 顶栏（Platform/Team 双视角切换、动态上下文选择器、⌘K 命令面板、三维主题热切换）+ 可折叠侧栏；移动端（<1024px）自动启用底部悬浮玻璃胶囊 Dock、抽屉菜单与表格转卡片。
3. 拆分为真实多路由页面：
   - 平台视角：`/platform/overview`（全局概览）、`/platform/clusters`（集群纳管 + Web 终端抽屉）、`/platform/kit`（3D Component Kit）
   - 团队视角：`/team/workbench`（团队工作台 + 应用矩阵 + 审批流）、`/team/pipelines`（方案 C 纯 DOM 垂直泳道编排 + Undo/Redo + 实时 Argo YAML）、`/team/pipelines/runs/482`（运行态仿真 + 人工门禁 + 甘特图 + Pod 日志）、`/team/workflows`（极简纵向自动化工作流 + 试运行仿真）
4. 抽离 `src/core/workflow/types.ts`（PipelineIR）与 `argoCompiler.ts` 纯函数，所有组件严格使用 TypeScript 与 CSS Variables（零硬编码色值）。
5. 生成根目录 `README.md`，自动执行 `npm install` 与 `npm run build` 验证零报错并启动开发预览。
```

### 6.3 推送至 GitHub
在 Antigravity 内置终端执行以下命令即可将**规范总纲 + 原型 + 完整前端工程**一次性归档到 GitHub：
```bash
git init
git add .
git commit -m "feat: initialize cloud-native delivery platform prototype & master spec"
git branch -M main
git remote add origin https://github.com/<your-username>/cloud-native-delivery-platform.git
git push -u origin main
```