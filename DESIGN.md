---
name: Fortuna Portal
description: 东方釉色克制 × 高密度精密云原生交付平台设计规范（Porcelain Optics）
colors:
  canvas-porcelain: "#F6F8F8"
  surface-paper: "#FFFFFF"
  surface-subtle: "#EDF1F2"
  surface-code: "#0C111B"
  ink-primary: "#14181A"
  ink-secondary: "#465056"
  ink-muted: "#556067"
  hairline-default: "#DCE2E5"
  hairline-strong: "#727D85"
  jade-primary: "#356F74"
  jade-hover: "#29585C"
  jade-fg: "#FFFFFF"
  jade-soft: "#EAF3F4"
  jade-border: "#BDD8DB"
  jade-brand-swatch: "#418388"
  peach-warn-bar: "#C96A42"
  peach-warn-soft: "#FCF1EC"
  peach-warn-border: "#F0C3AE"
  peach-warn-text: "#8C4227"
  celadon-success: "#1F8A68"
  celadon-success-soft: "#ECFDF5"
  celadon-success-border: "#A7F3D0"
  celadon-success-text: "#11664D"
  cinnabar-error: "#C93B31"
  cinnabar-error-soft: "#FEF3F2"
  cinnabar-error-border: "#FECDCA"
  cinnabar-error-text: "#B42318"
  cobalt-info: "#1D4ED8"
  cobalt-info-soft: "#EFF6FF"
  cobalt-info-border: "#BFDBFE"
typography:
  page-title:
    fontFamily: "Inter, Noto Sans SC, Noto Sans CJK SC, Source Han Sans SC, -apple-system, BlinkMacSystemFont, PingFang SC, Microsoft YaHei, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.015em"
  section-title:
    fontFamily: "Inter, Noto Sans SC, -apple-system, BlinkMacSystemFont, PingFang SC, Microsoft YaHei, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0em"
  card-title:
    fontFamily: "Inter, Noto Sans SC, -apple-system, BlinkMacSystemFont, PingFang SC, Microsoft YaHei, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0em"
  body:
    fontFamily: "Inter, Noto Sans SC, -apple-system, BlinkMacSystemFont, PingFang SC, Microsoft YaHei, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  ui-control:
    fontFamily: "Inter, Noto Sans SC, -apple-system, BlinkMacSystemFont, PingFang SC, Microsoft YaHei, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0em"
  meta:
    fontFamily: "Inter, Noto Sans SC, -apple-system, BlinkMacSystemFont, PingFang SC, Microsoft YaHei, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  kpi-figure:
    fontFamily: "Inter, Noto Sans SC, -apple-system, BlinkMacSystemFont, PingFang SC, Microsoft YaHei, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.01em"
    fontFeature: "tnum"
  code-mono:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
rounded:
  xs: "4px"
  sm: "6px"
  md: "8px"
  lg: "12px"
  glass: "14px"
  full: "9999px"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "20px"
  "6": "24px"
  "8": "32px"
  "10": "40px"
  "12": "48px"
  "14": "56px"
  "16": "64px"
components:
  button-primary:
    backgroundColor: "{colors.jade-primary}"
    textColor: "{colors.jade-fg}"
    typography: "ui-control"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "36px"
  button-primary-hover:
    backgroundColor: "{colors.jade-hover}"
    textColor: "{colors.jade-fg}"
  button-secondary:
    backgroundColor: "{colors.jade-soft}"
    textColor: "{colors.jade-hover}"
    typography: "ui-control"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "36px"
  button-outline:
    backgroundColor: "{colors.surface-paper}"
    textColor: "{colors.ink-primary}"
    typography: "ui-control"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "36px"
  button-destructive:
    backgroundColor: "{colors.cinnabar-error}"
    textColor: "{colors.jade-fg}" # Light: #FFFFFF (5.06:1); Dark uses --error-fg: #1F0807 (6.93:1)
    typography: "ui-control"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "36px"
  input-default:
    backgroundColor: "{colors.surface-paper}"
    textColor: "{colors.ink-primary}"
    typography: "ui-control"
    rounded: "{rounded.md}"
    padding: "0 12px"
    height: "36px"
  card-operational:
    backgroundColor: "{colors.surface-paper}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.glass}"
    padding: "20px"
  badge-status:
    backgroundColor: "{colors.celadon-success-soft}"
    textColor: "{colors.celadon-success-text}"
    typography: "meta"
    rounded: "{rounded.full}"
    padding: "2px 8px"
  table-row:
    backgroundColor: "{colors.surface-paper}"
    textColor: "{colors.ink-primary}"
    typography: "ui-control"
    padding: "0 16px"
    height: "44px"
---

# Design System: Fortuna Portal

> **权威性说明**：本文档是 **Fortuna Portal** 自有的视觉、页型布局、交互、排版、文案、动效与 Token 设计规范。与 [PRODUCT.md](./PRODUCT.md)（产品与信息架构）、[ENGINEERING.md](./ENGINEERING.md)（技术栈与工程架构）以及配套的 [design-tokens.json](./docs/design-tokens.json)（机器可读 Token 源，v1.1.1）共同构成项目权威四件套；凡涉及视觉、色彩、间距、字号、布局、文案与动效细节，一律以本文档为准。

---

## Overview

**Creative North Star: "青瓷光学仪器 · Porcelain Optics"**

Fortuna Portal 是面向 SRE 与业务研发团队的企业级云原生交付控制台，本质属于高密度 **Operate 模式** 生产工具。它的气质不是消费级炫技营销页，而是一件置身于现代机房值班台的精密光学仪器：底色如青白瓷胎般温润静谧，国风釉色只落在主操作、选中态与关键数据上，光学玻璃只存在于外壳导航与浮层之中，确保运维人员连续数小时巡检集群、审批门禁、排障日志时视线稳定、决策零犹豫。

系统完整保留并重构了 **三维正交主题体系**（4 套国风色系 × Light/Dark 双模 × Liquid Glass 默认 / Crisp 扁平可选），默认状态为 `data-theme="jade-peach"`、`data-mode="light"`、`data-surface="liquid"`，语言体系采用 **简体中文为主、工程专有名词保留英文**。

### 相对原始输入的 9 项架构级重构

| 维度 | 原始输入/原型存在的问题 | Fortuna Portal 自有规范决策 |
| :--- | :--- | :--- |
| **对比度** | 翠蓝 `#418388` 白字仅 `4.35:1`，低于 WCAG AA；部分浅灰文字与告警条不达标 | 默认主色校准为 `#356F74`（`5.71:1`），`#418388` 仅作色板徽记；全部正文 ≥ `4.5:1`，UI 边框与进度条 ≥ `3.0:1` |
| **光学材质** | Liquid Glass 无差别铺开，缺少分层与对比度校准 | 建立 **L0–L3 四层光学表面体系**：L0 铺设可折射的国风大椭圆弥散光晕（浅色 `18%–32%` / 深色 `14%–30%`）；L1 外壳与强浮层抽屉通透毛玻璃（`blur 22–28px saturate 185–210%`）+ 镜面内高光；L2 卡片 `0.72/0.68` 带折射白边与浮影、密集表格 `0.82/0.78`；L3 终端/YAML 100% 实色 `#0C111B` |
| **装饰条** | 告警卡、审批卡、Toast 大量使用左侧 `3px` 彩色竖条 | **全面禁止圆角卡片左侧竖条**，改用完整 `1px` 语义描边、微弱底色洗染与前置状态图标 |
| **字号底线** | 存在 `10px`、`11px` 标签与大面积英文全大写宽字距（`UPPERCASE`） | **全局最小字号锁定 `12px`**；中英文混排遵守 CJK 规则，禁止斜体、禁止无意义英文大写眉题 |
| **间距系统** | 混用任意像素值（如 `2.5px`、`18px`、`52px`、`py-0.5` 等） | 严格收敛至 **4px 基准栅格**，统一控件与表格行高（`32/36/44/48/56px`） |
| **硬编码色值** | 终端、YAML、按钮文字散落 `#0F172A`、`#18181B`、`#FFFFFF` | 设立专属 `--surface-code` 与 `--code-*` 语义 Token，**组件代码零硬编码色值** |
| **动效克制** | 使用 `transition-all`、`hover:scale-110`、`animate-pulse` 与扩散光环 `wfPulseRing` | 统一单条指数缓动曲线，禁止 `transition-all` 与缩放弹跳，仅允许真实 `Running` 态 6px 圆点柔和呼吸，并支持 `prefers-reduced-motion` |
| **无障碍焦点** | 输入框与按钮普遍 `outline-none` 且无替代焦点环 | 所有可交互元素强制 `2px` `--focus-ring` 外轮廓（`outline-offset: 2px`），抽屉/弹窗强制焦点陷阱与 `Escape` 归还 |
| **文案体系** | 原型中英混杂、按钮泛化、缺少变化基期与故障恢复指引 | 统一**简体中文 + 英文工程名词**术语表，强制全角标点、动词+宾语按钮、带基期数值与双段式报错文案 |

**Key Characteristics:**
- **高密度低噪**：信息密集但呼吸有序，同屏高亮元素严格控制在 5% 以内。
- **分级液态玻璃**：外层外壳通透克制，内层业务表格与日志坚实锐利。
- **双模同级精调**：Light 默认如青白瓷，Dark 如深墨仪器屏，非简单反色。
- **可审计工程感**：等宽字体、`tabular-nums` 与 5 态语义色彩形成一致的运维语言。

---

## Colors

色彩体系采用三层结构：`Primitive（原始色阶） → Semantic（语义角色） → Component（组件变量）`。完整机器可读定义见 [design-tokens.json](./docs/design-tokens.json)。

### 中性表面色阶（Neutral Ramps）

浅色带微青瓷冷意，深色带深墨蓝灰底蕴，使中性面自然融于四套国风釉色，避免死灰。

| 语义角色 | CSS 变量 | Light（青白瓷） | 对比度（对 Surface） | Dark（深墨蓝） | 对比度（对 Surface） |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 页面画布 | `--bg-canvas` | `#F6F8F8` | — | `#0A0E14` | — |
| 主表面 | `--bg-surface` | `#FFFFFF` | — | `#111722` | — |
| 抬升/次表面 | `--bg-subtle` | `#EDF1F2` | — | `#192231` | — |
| 悬停态 | `--bg-hover` | `rgba(20, 24, 26, 0.04)` | — | `rgba(238, 242, 246, 0.06)` | — |
| 主文本 | `--text-primary` | `#14181A` | `17.87:1` | `#EEF2F6` | `15.96:1` |
| 次文本 | `--text-secondary` | `#465056` | `8.26:1` | `#A8B3C4` | `8.47:1` |
| 辅助/元信息 | `--text-muted` | `#556067` | `6.45:1`（`subtle` 上 `5.67:1`） | `#94A3B8` | `7.00:1`（`subtle` 上 `6.23:1`） |
| 默认细线 | `--border` | `#DCE2E5` | — | `#243044` | — |
| 强调控件边框 | `--border-strong` | `#727D85` | `4.21:1`（全合成面 ≥ `3.53:1`） | `#6E7E96` | `4.46:1`（全合成面 ≥ `3.4:1`） |

### 4 套国风品牌色系 × 明暗适配

每套色系均通过 WCAG 2.1 数学校验（正文 ≥ `4.5:1`，图形/进度条 ≥ `3.0:1`）。`swatch` 仅用于主题选择器色点展示，禁止直接用作文字底色。

#### 1. `jade-peach` — 翠蓝 · 十样锦（默认）
- **Light**：`--primary` `#356F74`（白字 `5.71:1`；`canvas` 上 `5.36:1`）、`--primary-hover` `#29585C`（`7.94:1`）、`--primary-soft` `#EAF3F4`、`--primary-border` `#BDD8DB`、`--primary-text` `#29585C`（`7.04:1`）；`--warn-bar` `#C96A42`（UI `3.73:1`）、`--warn-soft` `#FCF1EC`、`--warn-border` `#F0C3AE`、`--warn-text` `#8C4227`（`6.48:1`）；品牌色点 `#418388` / `#F6C7B3`。
- **Dark**：`--primary` `#5EB5BC`（`surface` 上 `7.53:1`）、`--primary-fg` `#06191B`（`7.58:1`）、`--primary-text` `#67BEC5`（`surface` 上 `8.34:1`）；`--warn-bar` `#F0B196`（`9.78:1`）、`--warn-text` `#F4C2AC`（`11.25:1`）。

#### 2. `enamel-yellow` — 搪磁蓝 · 黄栗留
- **Light**：`--primary` `#105A87`（白字 `7.41:1`）、`--primary-hover` `#0C486E`（`9.69:1`）、`--primary-soft` `#E8F2F8`、`--primary-border` `#BDD7EB`、`--primary-text` `#0C486E`（`8.53:1`）；`--warn-bar` `#9E7400`（`surface` `4.24:1`、`subtle` `3.73:1`）、`--warn-soft` `#FEF8E6`、`--warn-border` `#F2D680`、`--warn-text` `#7D5600`（`6.18:1`）；品牌色点 `#105A87` / `#F9D65C`。
- **Dark**：`--primary` `#4CA1DB`（`surface` 上 `6.35:1`）、`--primary-fg` `#061826`（`6.37:1`）、`--primary-text` `#68B5EA`（`surface` 上 `8.03:1`）；`--warn-bar` `#F9D65C`（`12.66:1`）、`--warn-text` `#F9D65C`（`12.66:1`）。

#### 3. `cloisonne-pink` — 景泰蓝 · 水红
- **Light**：`--primary` `#236899`（白字 `5.98:1`）、`--primary-hover` `#1B527A`（`8.29:1`）、`--primary-soft` `#EAF3FA`、`--primary-border` `#C0DCF0`、`--primary-text` `#1B527A`（`7.38:1`）；`--warn-bar` `#C65D77`（`surface` `4.01:1`、`subtle` `3.53:1`）、`--warn-soft` `#FCF1F4`、`--warn-border` `#EBC0CB`、`--warn-text` `#8F2F49`（`7.12:1`）；品牌色点 `#2975A9` / `#EEC6CF`。
- **Dark**：`--primary` `#5CAEE6`（`surface` 上 `7.40:1`）、`--primary-fg` `#061929`（`7.34:1`）、`--primary-text` `#6DB7EB`（`surface` 上 `8.23:1`）；`--warn-bar` `#E8A6B6`（`9.03:1`）、`--warn-text` `#F2C6D1`（`11.78:1`）。

#### 4. `purple-celadon` — 牵牛紫 · 瓷绿
- **Light**：`--primary` `#4A214D`（白字 `13.00:1`）、`--primary-hover` `#38183A`（`15.44:1`）、`--primary-soft` `#F4EEF5`、`--primary-border` `#DACCE0`、`--primary-text` `#4A214D`（`11.38:1`）；`--success` `#285B47`（`--success-soft` `#EEF6F2` 上 `7.13:1`）、`--warn-bar` `#A46E13`（`surface` `4.36:1`、`subtle` `3.83:1`）、`--warn-text` `#82520B`（`--warn-soft` `#FEF8EB` 上 `6.28:1`）；品牌色点 `#4A214D` / `#8BB6A3`。
- **Dark**：`--primary` `#C688CB`（`surface` 上 `6.66:1`）、`--primary-fg` `#1C091E`（`7.03:1`）、`--primary-text` `#D69EDB`（`surface` 上 `8.36:1`）；`--success` `#95C4B0`（`9.24:1`）、`--warn-bar` `#F59E0B`（`8.36:1`）、`--warn-text` `#FCD34D`（`12.45:1`）。

### 五态语义色与资源水位阈值

| 语义态 | 典型业务状态 | Light 图标/条 | Light 柔底 / 文本 | Dark 图标/条 | Dark 文本 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Success** | `就绪` / `成功` / `已连接` | `#1F8A68` (`4.29:1`) | `#ECFDF5` / `#11664D` (`6.58:1`) | `#34D399` (`9.34:1`) | `#4ADEA8` (`10.52:1`) |
| **Running** | `运行中` / `同步中` | 跟随 `--primary` | `--primary-soft` / `--primary-text` | 跟随 `--primary` | `--primary-text` |
| **Warning** | `降级` / `待审批` / `有告警` | 跟随主题 `--warn-bar` | `--warn-soft` / `--warn-text` | 跟随主题 `--warn-bar` | `--warn-text` |
| **Error** | `失败` / `已阻断` / `高危` | `#C93B31` (`5.06:1`) | `#FEF3F2` / `#B42318` (`6.05:1`) | `#F87171` (`6.49:1`) | `#FCA5A5` (`9.46:1`) |
| **Info** | `提示` / `变更说明` | `#1D4ED8` (`6.16:1`) | `#EFF6FF` / `#1D4ED8` (`6.16:1`) | `#60A5FA` | `#93C5FD` (`9.96:1`) |
| **Neutral** | `排队中` / `已取消` / `草稿` | `#556067` | `#EDF1F2` / `#465056` | `#94A3B8` | `#A8B3C4` |

- **ResourceBar 水位着色**：`< 80%` → `--primary`；`80%–89%` → `--warn-bar`；`≥ 90%` → `--error`。进度条**不得仅靠颜色传递含义**，右侧必须同时显示精确百分比数字。
- **代码与终端专属表面（L3，始终深色高对比，不随 Light/Dark 切换刺眼白底）**：`--surface-code: #0C111B`、`--code-fg: #E2E8F0`（`15.32:1`）、`--code-muted: #94A3B8`（`7.37:1`）、`--code-success: #4ADE80`（`10.84:1`）、`--code-warn: #FBBF24`（`11.32:1`）、`--code-error: #FB7185`（`7.02:1`）。

### Named Rules

- **The 5% Accent Discipline Rule.** 品牌主色面积占单屏不超过 5%，仅用于主操作按钮、当前激活导航/选项卡、选中态指示、主数据曲线与关键聚焦环；绝不给非交互卡片铺满品牌色。
- **The Contrast-First Rule.** 任何新增主题色或语义配对必须通过脚本校验：正文与占位符 ≥ `4.5:1`，图标、边框、进度条等非文本 UI ≥ `3.0:1`。禁止在彩色底上直接叠中性灰字，必须使用该色系衍生的深色/浅色文本 Token。
- **The Zero-Hardcode Rule.** `src/` 业务组件内严禁出现任何 `#hex`、`rgb()`、`hsl()`、`oklch()` 字面量；所有色彩必须经由 `src/styles/tokens.css` 变量引用。

---

## Typography

根节点强制设置 `<html lang="zh-Hans">`，确保浏览器以简体中文字形与断行规则渲染。

- **UI 字体栈**：`'Inter', 'Noto Sans SC', 'Noto Sans CJK SC', 'Source Han Sans SC', -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif`（`Inter` 优先处理拉丁与数字，覆盖 macOS / Windows / Linux 常见真实 `400/500/600/700` 中文字重，避免伪粗体）。
- **离线 / 内网字体加载策略**：严禁引用 Google Fonts 等外部 CDN；`Inter` 与 `JetBrains Mono` 通过 `@fontsource-variable/inter`、`@fontsource-variable/jetbrains-mono` 本地自托管（`font-display: swap`），中文正文字重优先走系统原生字体，杜绝企业内网/国内网络阻塞或包体膨胀。
- **工程等宽字体栈**：`'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`，**仅用于**集群 ID、K8s 版本、Git SHA、镜像地址、资源配额、YAML、Pod 日志、Web Terminal 命令与按键提示（`<kbd>`）。禁止把等宽字体当作装饰性的“极客风”滥用在中文标题或按钮上。

### 固定字号阶梯（Fixed rem Scale）

Operate 模式不采用随视口漂移的 `clamp()` 流式标题，全端使用固定 rem 阶梯，步进比例克制在 `1.125–1.25`：

| 角色 | Token | 字号 | 行高 | 字重 | 字距 | 使用场景 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Page Title** | `page-title` | `24px` (`1.5rem`) | `1.3` (`32px`) | `700` | `-0.015em` | 每页唯一主标题（如「全局概览」「集群纳管」） |
| **KPI Figure** | `kpi-figure` | `28px` (`1.75rem`) | `1.1` (`32px`) | `600` | `-0.01em` | KPI 卡片核心指标数值（强制 `tabular-nums`） |
| **Section Title** | `section-title` | `16px` (`1rem`) | `1.4` (`22px`) | `600` | `0em` | 区块/分栏主标题、弹窗与抽屉标题 |
| **Card Title** | `card-title` | `14px` (`0.875rem`) | `1.4` (`20px`) | `600` | `0em` | 卡片标题、泳道阶段名、节点标题 |
| **Body** | `body` | `14px` (`0.875rem`) | `1.6` (`22px`) | `400` | `0em` | 说明文案、帮助文字、审批说明、空状态描述 |
| **UI Control** | `ui-control` | `13px` (`0.8125rem`) | `1.4` (`18px`) | `500` | `0em` | 按钮、表单控件、导航项、表格单元格、分段切换 |
| **Meta / Label** | `meta` | `12px` (`0.75rem`) | `1.5` (`18px`) | `400` | `0em` | **全局最小字号底线**：面包屑、表头、徽章、时间戳、次级说明 |
| **Code / Mono** | `code-mono` | `12px` (`0.75rem`) | `1.6` (`19px`) | `400` | `0em` | YAML、Web Terminal、Pod 日志、Git SHA、镜像名 |

### CJK 排版精修准则

- **字重层级**：汉字笔画密集，`500` 与 `400` 在常规屏上对比弱；因此标题明确使用 `600–700`，控件与导航使用 `500`，正文与表格内容使用 `400`。全屏最多同时出现 3 档字重（如 `400 / 500 / 700`）。
- **禁止中文斜体**：CJK 字体无原生斜体，严禁在中文文本上使用 `italic`，强调用字重或语义色表达。
- **行高与换行**：中文正文行高锁定 `1.5–1.65`；启用 `line-break: strict` 避免行首出现句号/右括号；短标题使用 `text-wrap: balance` 避免末行孤字；说明性长文最大行宽 `60–72ch`（约 `32–42` 个汉字），数据表格允许更宽。
- **等宽对齐数字**：所有百分比、耗时、Pod/节点数量、金额、日期与表格数值列强制 `font-variant-numeric: tabular-nums`。

---

## Spacing & Rhythm

严格执行 **4px 基准栅格**，仅允许以下阶梯值：`4, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64`（px）。严禁 `mt-[13px]`、`ml-[7px]`、`py-0.5`（除非 2px 微调徽章内部）等任意值。

### 亲密性与间距层级

| 关系层级 | 标准值 | 典型场景 |
| :--- | :--- | :--- |
| **控件内部** | `4px–8px` | 图标与文案间距 `6px→8px`；徽章水平内边距 `8px` |
| **同组紧密元素** | `4px–8px` | 导航项之间 `4px`；标签与对应输入框 `8px`；筛选 Chip 之间 `8px` |
| **组间分隔** | `16px–20px` | 栅格卡片 `gap: 16px`；卡片内边距 `16px`（紧凑运维）/ `20px`（标准） |
| **区块分隔** | `24px–32px` | 页头区与 KPI 行 `20px`；KPI 行与主内容区块 `24px`；独立区块之间 `32px` |
| **标题上下留白** | 上 > 下 | 区块标题上方 `24px`，下方 `12px`（绝不允许上下倒置） |

### 标准化组件高度（Density Rhythm）

| 元素类型 | 固定高度 | 适用说明 |
| :--- | :--- | :--- |
| 紧凑导航行 / 菜单项 | `32px` | 侧栏二级项、下拉选项 |
| 标准按钮 / 输入框 / 选择器 | `36px` | 桌面端默认交互控件（小号按钮 `32px`，仅限行内/抽屉工具条） |
| 标准数据表格行 | `44px` | 单行数据表；同时作为移动端最小触控热区（`44×44px`） |
| 双行复合表格行 | `52px` | 如集群列表（主名称 + 次行 ID） |
| 固定顶栏 / 页头槽位 | `56px` | App Shell 顶部固定导航栏 |

---

## Layout

### 四区双视角 App Shell（桌面端 ≥ 1024px）

- **顶部栏（Header）**：固定 `56px` 高，L1 光学玻璃层；左侧「Brand Mark + Platform/Team 分段切换 + 动态上下文选择器（平台：区域；团队：团队 → 项目）」，右侧「`⌘K` 搜索触发器 + 主题切换控件 + 用户头像」。
- **左侧主导航栏（Sidebar）**：展开 `228px` / 折叠 `64px`（仅图标 + Tooltip），一级菜单每视角严格 5–6 项，折叠触发器固定于底端。
- **主内容画布（Main Canvas）**：
  - 概览 / 列表 / 工作台 / 设置页：居中流式容器 `max-w-[1440px]`，页面内边距桌面 `24px`、移动端 `16px`。
  - 方案 C 泳道编排器 / 运行态甘特画布 / 自动化流画布：`100%` 全宽贴边渲染，最大化横向视口利用率。
- **右侧滑出抽屉（Sheet）**：配置编辑 `440px`，Web Terminal / Pod 日志 / 集群详情 `520px`；**保留底层列表/泳道上下文，禁止用全屏模态打断高频排障**。

### 响应式断点与 12 列栅格

| 断点 | 宽度 | 结构策略 |
| :--- | :--- | :--- |
| `sm` | `640px` | 表单单列→双列，移动端操作栏横向展开 |
| `md` | `768px` | `DataTable` 由垂直信息卡片切换为完整表格 |
| `lg` | `1024px` | **核心桌面切换点**：侧栏固定常驻、底部 Dock 隐藏、泳道由纵向堆叠转为横向多列 |
| `xl` | `1280px` | 标准 12 列仪表盘舒适密度（KPI 4 列、主图 7–8 列 + 侧表 4–5 列） |
| `2xl` | `1536px` | 常规内容区封顶 `1440px` 居中，编排画布继续横向扩展 |

### 高密度信息排布规则

- **KPI 概览行**：单行固定 4 张等高卡片，只呈现「指标标签 + 主数值 + 带基期变化徽章」；**禁止在 KPI 卡片里塞装饰性迷你折线（sparkline）或环形图**。
- **主辅黄金比**：主趋势图至少占 `7/12` 或 `8/12` 列（高度 `260px–300px`），右侧配 `4/12` 或 `5/12` 列紧凑表格或告警列表；**禁止左右并排两张同类型图表**。
- **零嵌套卡片**：卡片内部若需分组，使用 `1px` 分割线或 `--bg-subtle` 平铺区域，禁止“卡片套带阴影的卡片”。

### 移动端结构降维（< 1024px）

- **顶栏收敛与左侧抽屉**：顶栏仅保留「汉堡抽屉按钮（`aria-expanded`/`aria-controls`）+ 当前页面标题 + 搜索图标 + 明暗快切」。侧滑抽屉宽 `280px`（`max-w-[85vw]`、`z-drawer (40)`），强制 Focus Trap 与路由变更自动收起，且必须完整收纳「**区域 / 团队→项目动态上下文选择器** + 视角切换 + 三维主题 + 用户与 `dev` 角色快切」。
- **桌面端折叠侧栏无障碍**：`Sidebar` 折叠为 `64px` 纯图标态时，除鼠标悬停外必须支持键盘 **`:focus-visible` 触发中文 Tooltip**。
- **底部悬浮玻璃胶囊 Dock**：开启 `liquid` 模式时呈圆角悬浮胶囊（距底部 `12px + env(safe-area-inset-bottom)`），**总数 `≤ 4` 项**（含 1 个「平台/团队快切」）。
- **表格转卡片**：所有 `DataTable` 在 `< 768px` 自动降维为结构化信息卡片（主标识 + 状态徽章顶部对齐，资源水位 2 列栅格，快捷操作固定卡片底栏）。
- **泳道转纵向**：方案 C 水平泳道在 `< 1024px` 自动变为纵向 Stage 流程栈，阶段插入按钮居中落于每段底部连接线处；**移动端 `< 1024px` 必须解除 C 类画布页外层 `overflow: hidden`，恢复整页纵向自然滚动并在底端预留 `pb-24` 避让悬浮 Dock**。
- **触控热区扩展**：在 `< 1024px` 或 `@media (pointer: coarse)` 下，泳道 `+` 插入按钮（视觉仍 `24×24px`）与顶栏图标按钮必须通过伪元素或透明内边距扩展至 **`44×44px` 最小触控热区**；`< 640px` 窄屏下右侧 `Sheet` 自动降维为全屏滑出（`100vw × 100dvh`，底栏适配 `env(safe-area-inset-bottom)`）。

### 四类标准页型蓝图（Page Archetypes）

所有业务路由必须归属以下四类标准页型之一，保证跨模块操作心智与视觉密度一致：

| 页型 | 适用模块 / 路由 | 容器宽度与滚动归属 | 纵向结构与关键槽位 |
| :--- | :--- | :--- | :--- |
| **A 类 · 概览大盘页** | `全局概览`、`团队工作台`、`可观测性` | `max-w-[1440px]` 居中，外层主画布自然滚动 | `PageHeader` → `20px` → 4 列等高 KPI 行 → `24px` → 12 列主辅区（主图 `7–8` 列 + 侧表/告警 `4–5` 列）→ `24px` → 明细表或发布动态流 |
| **B 类 · 高密列表 + 分面筛选 + 右侧抽屉页** | `集群纳管`、`应用中心`、`发布与交付`、`治理与安全`、`交付引擎` | `max-w-[1440px]` 居中，外层自然滚动；表头局部 `sticky top-[56px]` | `PageHeader` → 可选二级 Tab 栏（高 `36px`）→ `16px` → 分面筛选工具条（搜索框 + 虚线筛选 Chip + 已选计数 + `重置筛选`）→ `16px` → `DataTable`（`< 768px` 转垂直卡片）；右侧 `440px` / `520px` Sheet 叠加滑出并同步 URL `?drawer=...` |
| **C 类 · 全宽编排与运行画布页** | `流水线` 编排、`流水线运行态`、`自动化流` | `100%` 全宽，**视口锁定 `height: calc(100dvh - 56px)` + `overflow: hidden`**，仅画布内部滚动 | 固定次级工具条（高 `48px`，含面包屑/运行号、`泳道 / 甘特图 / YAML` 切换、`⌘Z/⌘⇧Z` 与主操作）→ 可选遥测条（高 `44px`）→ 独立滚动工作画布（`flex-1 overflow-auto`）→ 可选底部图例栏（高 `36px`）；右侧 Sheet 覆盖滑出，不挤压底层画布 |
| **D 类 · 配置表单与展示页** | `平台设置`、`团队设置`、`3D Component Kit`、`系统页` | `max-w-[1440px]` 居中，外层主画布自然滚动 | 表单页主内容限宽 `max-w-[760px]`（或左侧 `200px` 子导航 + 右侧 `max-w-[760px]` 分组表单卡片），存在未保存改动时底部显示固定操作条；`/login` 与 `/auth/callback` 为**无 AppShell 独立居中 L2 玻璃认证卡**，`/403` 与 `404` 在已认证态保留 AppShell 并提供返回主 CTA；`/platform/kit` 采用 12 列展示栅格，其局部多主题预览容器必须同时声明 `data-theme`、`data-mode`、`data-surface` 三属性 |

### 滚动归属与 URL 同步布局规范

- **PageHeader 标准槽位**：左侧固定「面包屑（`12px` `--text-muted`）+ 唯一 `page-title`（`24px`）」，右侧最多放置 **1 个 `primary` 主操作按钮 + 1–2 个次级操作按钮**，桌面端与移动端分别保持 `24px` 与 `16px` 水平内边距。
- **滚动容器唯一性**：除 **C 类画布页** 锁定视口实现内部独立滚动外，A / B / D 类页面一律由主画布自然滚动，避免双滚动条嵌套；B 类列表表头使用 `sticky top-[56px]` 贴合固定顶栏下沿。
- **URL SearchParams 现场复原**：区域（`region`）、团队/项目（`team` / `project`）、二级 `tab`、分面筛选（`status` / `env` / `q` / `sort`）、抽屉与画布视图态（`drawer` / `cluster` / `inspect` / `view`）必须同步至 URL SearchParams（省略默认值），确保刷新页面或分享链接可直接复原排障现场。

### 加载、空态与错误态布局（Skeleton / Empty / Error）

- **加载态（Skeleton）**：按页型渲染同构骨架屏（KPI 块、表格行、泳道列），**严禁整页或整表居中转圈**，防止数据回填时布局抖动。
- **空态（Empty）**：在列表或画布内容区居中渲染教学型空态容器，包含 `20px` 线性图标、简洁原因说明与 **1 个明确主行动按钮**（如 `重置筛选` 或 `注册集群`）。
- **错误态（Error）**：采用非破坏性双段式错误条或局部回退卡（完整 `1px` `--error-border` 描边，无左侧竖条），展示 `[具体故障原因] + [可执行恢复动作]`（附 `重试` 按钮与等宽 `requestId` 便于 SRE 追踪）。

---

## Elevation & Depth

### L0–L3 四层光学表面体系（核心重构）

Liquid Glass 的价值在于**让外壳悬浮在工作面之上、让内容区保持手术刀般的清晰度**。本规范严格限制模糊与透明度分布：

| 层级 | 职责与代表组件 | `liquid` · Light | `liquid` · Dark | `crisp` · Light / Dark |
| :--- | :--- | :--- | :--- | :--- |
| **L0 画布层** | 页面根背景（独立 `z-index: 0` 层，避免被 `body` 实色遮挡） | `#F6F8F8` + 3 处国风大椭圆弥散光晕（透明度 **18%–32%**，如 `jade-peach` `0.22/0.30/0.22`） | `#0A0E14` + 3 处大椭圆弥散光晕（透明度 **14%–30%**，如 `jade-peach` `0.30/0.18/0.14`） | 纯色 `--bg-canvas`，无光晕 |
| **L1 光学玻璃壳层** | 顶栏、侧栏、底部图例栏 | `rgba(255,255,255,0.60)` + `blur(22px) saturate(190%)` + `1px solid rgba(255,255,255,0.78)` + `inset 0 1px 0` | `rgba(17,23,34,0.62)` + `blur(24px) saturate(185%)` + `1px solid rgba(255,255,255,0.12)` + `inset 0 1px 0` | 实体 `--bg-surface` + `1px solid --border` |
| **L1 强玻璃浮层 & 胶囊** | 右侧 Sheet 抽屉、`⌘K`、悬浮 Dock、Toast / 壳内胶囊 | 浮层 `0.74` + `blur(28px) saturate(210%)`；壳内胶囊 `0.54`（**禁嵌套 `backdrop-filter`**） | 浮层 `0.74` + `blur(28px) saturate(200%)`；壳内胶囊 `0.62`（**禁嵌套 `backdrop-filter`**） | 实体 `--bg-surface` / `--bg-subtle` + `1px solid --border` |
| **L2 业务玻璃卡片** | KPI 卡、遥测栏、泳道节点 | `rgba(255,255,255,0.72)` + `blur(18px) saturate(180%)` + 半透白边 `0.84` + 顶/底 `inset` 高光与柔浮影 | `rgba(17,23,34,0.68)` + `blur(20px) saturate(180%)` + 半透边 `0.14` + 顶/底 `inset` 高光与浮影 | 实体 `--bg-surface` + `1px solid --border` |
| **L2 高密表格层** | DataTable、甘特时间轴 | `rgba(255,255,255,0.82)` + `blur(18px) saturate(175%)` + 半透白边 `0.86` | `rgba(17,23,34,0.78)` + `blur(20px) saturate(175%)` + 半透边 `0.14` | 实体 `--bg-surface` + `1px solid --border` |
| **L3 绝对不透明代码层** | Web Terminal、Pod 日志、Argo YAML 预览 | **100% 实色 `#0C111B`**，禁用 `backdrop-filter` | **100% 实色 `#0C111B`**，禁用 `backdrop-filter` | **100% 实色 `#0C111B`** |

### 无障碍降级、嵌套合成禁令与 `zIndex` 层级表

- **系统降低透明度**：`@media (prefers-reduced-transparency: reduce)` 由 `scripts/generate-tokens.mjs` 在 `src/styles/tokens.css` 末尾以同优先级 `[data-surface="liquid"][data-mode="..."]` 生成，自动将 L1/L2 光学表面切换为实色面、禁用 `backdrop-filter`、**隐藏 L0 `--ambient-1/2/3`** 并将半透白边重置为实色 `--border`。
- **高对比度模式**：`@media (forced-colors: active)` 下为玻璃边框与状态圆点补充 `1px solid CanvasText` / `Highlight` 兜底，避免半透白边消失。
- **浏览器模糊回退**：`@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px)))` 同样由 `generate-tokens.mjs` 输出至 `tokens.css` 末尾（引用 `l1NoBlurBg` / `l2NoBlurBg`，`0.95 / 0.96` 高不透明度），杜绝在 `index.css` 手写 `rgba()` 冲突 `check:tokens`。
- **禁止嵌套 `backdrop-filter`**：L1 玻璃壳层内部的胶囊（如顶栏分段切换、色板条）只使用半透明底色与高光描边，**不得叠加第二层 `backdrop-filter`**；数据表行、日志行禁用逐行模糊以保障 Safari 帧率。
- **无碰撞 `zIndex` 分层（来自 `design-tokens.json` v1.1.1）**：`base(0) < sticky(20) < header(30) < dock(35) < drawer(40) < sheet(50) < popover(60) < modal(70) < commandPalette(75) < toast(80) < tooltip(90)`，杜绝 Sheet 内弹出 `Select` / `AlertDialog` / `Tooltip` 被遮挡。

### Shadow Vocabulary（阴影词表）

- **Light 模式（克制偏移软阴影）**：
  - `shadow-xs`（小型按钮/悬浮提示）：`0 1px 2px rgba(20, 24, 26, 0.05)`
  - `shadow-card`（静态卡片）：`0 1px 3px rgba(20, 24, 26, 0.04)`
  - `shadow-float`（Sheet / Dialog / `⌘K` / 下拉菜单）：`0 12px 32px -8px rgba(20, 24, 26, 0.14)`
- **Dark 模式（表面阶梯为主，高光细线收边）**：
  - `shadow-card`：`inset 0 1px 0 rgba(255, 255, 255, 0.06)`
  - `shadow-float`：`0 16px 40px -8px rgba(0, 0, 0, 0.56), inset 0 1px 0 rgba(255, 255, 255, 0.12)`

### Named Rules

- **The Tiered Glass Rule.** 液态玻璃必须具备完整光学四要素（半透明底色 + `blur` & `saturate` + 半透镜面边框 + `inset 0 1px 0` 顶高光）且置于可见的 L0 弥散光晕之上；L1 壳层与强浮层抽屉通透（`0.60–0.74`），L2 业务卡片清晰折射（`0.68–0.72`），L2 密集表格略高不透明（`0.78–0.82`），L3 终端与 YAML 永远实色不透明。
- **The Single-Elevation Rule.** 每个层级只声明一种主区分手段：边框或软阴影二选一（禁止在重色 `1px` 边框下叠加宽幅扩散阴影），彻底禁用零偏移彩色发光阴影（Glow Halo）。

---

## Shapes

### 圆角阶梯（Radius Scale）

| Token | 数值 | 适用元素 |
| :--- | :--- | :--- |
| `rounded-xs` | `4px` | 快捷键 `<kbd>`、内联代码片段、进度条内芯 |
| `rounded-sm` | `6px` | 小号按钮、阶段编号角标、插入轴 `+` 按钮、下拉选项 |
| `rounded-md` | `8px` | 标准按钮、输入框、选择器、表单分组容器 |
| `rounded-lg` | `12px` | `crisp` 模式下卡片、弹窗、代码块、终端容器 |
| `rounded-glass` | `14px` | `liquid` 模式下业务卡片、泳道节点、浮动检查面板 |
| `rounded-full` | `9999px` | 状态 Badge、主题色点、分段控制器胶囊、移动端悬浮 Dock |

- **嵌套圆角公式**：`r_inner = max(4px, r_outer - padding)`。例如 `14px` 玻璃卡片内部 `8px` 留白下的子控件应取 `6px`；`12px` 卡片内部 `8px` 留白取 `4px`。禁止全站无论大小一律 `rounded-full`。
- **完整细线描边**：所有警告卡、待审批卡、Toast、漂移告警**一律使用完整 `1px` 四边细线**（配合淡语义底色与前置状态图标），**禁止使用 `border-left: 3px solid ...` 单侧竖条**。

---

## Visuals & Iconography

### 图标系统

- **唯一图标库**：`lucide-react`，统一线性风格 `strokeWidth={1.75}`。
- **尺寸固定 3 档**：`16px`（按钮、表内操作、状态标签内联）、`18px`（侧栏主导航）、`20px`（空状态、弹窗主标识）。
- **对齐与着色**：列表与导航内图标置于固定宽高容器（`w-4 h-4` 或 `w-5 h-5` `shrink-0`），确保纵向文本基线绝对齐平；默认跟随 `--text-muted` / `--text-secondary`，仅选中或语义告警时着色。
- **严禁使用 Emoji 或 Unicode 符号**替代 UI 图标、状态指示或按钮修饰（如 `⚠️`、`🚀`、`✨`、`✓`、`⏳`）。

### 数据可视化规范

- **克制序列与分类色板**：单张折线/柱状图最多同时呈现 2 个主序列（本期 `--primary` 实线 `2px`，对比基期 `--warn-bar` 虚线 `1.5px`）；多团队 `FinOps 成本` 堆叠图使用 `--primary`、`--warn-bar`、`--chart-series-3/4/5` 5 档语义序列。
- **断流不连线**：Recharts 监控/延迟/错误率曲线强制 **`connectNulls={false}`**，严禁跨空数据点连线掩盖宕机窗口。
- **坐标、Tooltip 与空态**：仅保留水平虚线网格（`--chart-grid`），轴标签使用 `JetBrains Mono` `12px` `--chart-axis`；交互式 Tooltip 采用 L1 强玻璃浮层呈现精确数值、单位与时间戳；无数据时保持图表等高并居中渲染教学型空态。
- **表格内微图与长工程字符串**：仅 `ResourceBar` 允许进入数据表；超长镜像名 / Git SHA / Pod 名统一单行截断 + `Tooltip` 全文 + 一键复制按钮。

### 品牌徽标与浏览器原生细节

- **Brand Mark**：简洁扁平单色几何标（`Fortuna`），禁止渐变底块、光斑或 `✨` 修饰。
- **主题化浏览器细节**：从当前主题 Token 同步定义 `::selection`（`--primary-soft` / `--text-primary`）、`caret-color`（`--primary`）、细长圆角滚动条（`6px` 宽，透明轨道，低透明度滑块）及链接 `text-underline-offset: 3px`。

---

## Copy & Language

### 语言定位与术语表

界面采用 **简体中文为主、工程专有名词保留英文**。核心术语全站唯一，禁止混用同义词：

| 英文源词 | Fortuna Portal 标准文案 | 禁用写法 |
| :--- | :--- | :--- |
| Platform View / Team View | `平台视角` / `团队视角` | 运维端 / 研发端 |
| Global Overview | `全局概览` | 仪表盘首页 / 大盘 |
| Infrastructure / Clusters | `基础设施` / `集群纳管` | 集群管理列表 |
| Delivery Engine | `交付引擎` | CD 中心 |
| Governance | `治理与安全` | 权限中心 |
| Observability / FinOps | `可观测性` / `FinOps 成本` | 监控大盘 |
| Workbench | `团队工作台` | 我的主页 |
| Applications | `应用中心` | 微服务列表 |
| CI Pipelines | `流水线` | 构建任务 |
| Releases / Release Gate | `发布与交付` / `发布门禁` | 上线单 / 审核卡 |
| Workflows | `自动化流` | 工作流编排（避免与流水线混淆） |
| Ready / Running / Degraded / Failed / Pending | `就绪` / `运行中` / `降级` / `失败` / `排队中` | 正常/Healthy/错误 混写 |
| Waiting Approval | `待审批` | 需要处理 |
| 保留英文的工程名词 | `Pod`、`Namespace`、`YAML`、`Canary`、`Argo CD`、`Argo Rollouts`、`Git SHA`、`Webhook`、`CVE`、`SBOM`、`RBAC`、`OPA`、`SLA`、`CPU`、`Memory`、`P99` | 禁止强行翻译为“容器组/金丝雀清单” |

### 标点、排版与文案规范

- **中英文留白**：中文与英文/数字之间保持清晰阅读间距，禁止连续多空格；代码/命令内保持原格式。
- **全角标点与句号**：中文语境使用全角标点（`，。：；？（）`）；完整句子（说明、错误、提示）以 `。` 结尾；**标题、按钮、表单标签、表头、徽章、占位符结尾不加句号**；全站禁用感叹号（`!` / `！`）。
- **按钮文案（动词 + 宾语）**：明确动作后果，如 `批准发布`、`拒绝变更`、`注册集群`、`触发回滚`、`复制 YAML`、`保存并发布`；禁止模糊的 `确定`、`提交`、`好的`。
- **占位符**：简短直指可搜/可填对象，如 `筛选集群名称或 ID`、`搜索页面、集群或命令`、`输入 kubectl 命令`。
- **变化值必须带基期**：`+0.8% 较上月`、`-4.2% 较上月预算`、`新增 3 个较上周`。
- **双段式错误文案**：`[具体故障原因] + [可执行恢复动作]`。示例：`Argo CD 同步超时（180s），请检查目标集群网络连通性后重试。`
- **教学型空状态**：说明原因 + 提供 1 个主行动按钮。示例：`当前筛选条件下没有匹配的集群。请重置筛选条件，或注册新集群。`
- **禁用 AI 浮夸词与问候标题**：严禁 `欢迎回来！👋`、`一键赋能`、`极致丝滑`、`智能魔法`、`New ✨` 等无信息量文案；页面主标题始终直接是业务模块名。

---

## Motion

Operate 模式的用户直接进入任务，动效只服务于**状态反馈、空间连续性与执行进度**，不服务于表演。

### 缓动曲线与时长阶梯

- **唯一标准缓动曲线**：`cubic-bezier(0.22, 1, 0.36, 1)`（Exponential Ease-Out，启动利落、收尾稳重，禁用弹性 overshoot 与生硬 `linear`）。
- **4 档时长阶梯**：
  - `120ms`（`--duration-fast`）：悬停底色、按压缩放、复选框/开关切换。
  - `160ms`（`--duration-popover`）：下拉菜单、Popover、Tooltip、筛选面板显隐。
  - `240ms`（`--duration-sheet`）：右侧 Sheet 滑入/滑出、移动端抽屉、分段控制器指示块移动。
  - `360ms`（`--duration-progress`）：`ResourceBar` 进度变化、甘特图阶段推进。

### 严格约束

- **允许动画的属性**：仅限 `transform`、`opacity`、`color`、`background-color`、`border-color`、`box-shadow`。**严禁 `transition-all`**，严禁动画化 `width`/`height`/`top`/`left` 引发重排。
- **按压反馈**：按钮 `:active` 使用 `transform: scale(0.98)`（`120ms`）；禁止卡片悬停 `scale(1.05)` 或轴心按钮大幅放大。
- **禁止页面入场编排**：仪表盘、列表页直接呈现内容，不做飞入或错峰 stagger 入场。
- **实时状态克制指示**：仅真正处于 `运行中`（`Running`）的节点或 Pod 允许其 `6px` 状态圆点执行低幅度透明度呼吸（`1.5s ease-in-out infinite`, opacity `1 → 0.45`）或展示确定性进度条；**禁止扩散光环（如 `wfPulseRing`）及静态元素的脉冲动画**。
- **减弱动态效果**：全局必须声明 `@media (prefers-reduced-motion: reduce)`，将过渡与动画时长降为 `0.01ms` 或直接关闭非关键动画。

---

## Components

所有可交互组件必须完整实现 7 种状态：`Default`、`Hover`、`Focus-Visible`、`Active`、`Selected`、`Disabled`、`Loading / Error`。

### 核心原语与业务复合组件规格

| 组件 | 形态与尺寸 | 关键视觉/交互规则 | 无障碍与状态要求 |
| :--- | :--- | :--- | :--- |
| **Button** | `sm: 32px` / `md: 36px`，圆角 `8px` | 5 变体：`primary`（每屏最多 1 个主行动）、`secondary`（`primary-soft`）、`outline`、`ghost`、`destructive`；`:active` `scale(0.98)` | 纯图标按钮强制 `aria-label` 与 Tooltip；`loading` 禁用点击并保留原宽度防抖动；`:focus-visible` `2px` `--focus-ring` |
| **StatusBadge** | 圆角 `9999px`，`px-2 py-0.5`，`12px` | 5 语义态（含 `6px` 圆点 + 中文标准文案）；高密度表中单列对齐 | `Running` 态圆点柔和呼吸；状态动态变化区配 `aria-live="polite"` |
| **Input / Select / Textarea** | 高 `36px`，圆角 `8px`，内边距 `0 12px` | 默认态 **`1px solid --border-strong`**（满足 WCAG 1.4.11 非文本 `≥ 3.0:1`，`--border` 仅用于装饰分割线/表格细线），错误态 `--error` 完整描边 + 下方 `12px` 具体恢复说明 | 可见 `<label>`（严禁仅靠 placeholder）；`aria-invalid` + `aria-describedby` 关联错误文 |
| **Card** | 圆角 `14px`（`liquid`）/ `12px`（`crisp`），`p-4` 或 `p-5` | L2 高不透明业务面，单层独立存在，严禁嵌套卡片、严禁左侧竖条 | 可点击卡片需提供明确 `:hover` 描边提亮与键盘 `Enter/Space` 聚焦 |
| **DataTable + 分面筛选** | 表头 `36px`，数据行 `44px`/`52px` | 表头固定、数值列右对齐且 `tabular-nums`；虚线分面筛选器支持多维叠加与一键 `重置筛选` | `< 768px` 自动转垂直卡片；加载态使用同结构 **Skeleton 骨架屏**，严禁整表转圈 |
| **Sheet（右侧滑出抽屉）** | 桌面 `440px`（配置）/ `520px`（终端/日志）；`< 640px` 全屏 `100vw × 100dvh` | 统一为 **L1 强玻璃浮层（`0.74 / 0.74` + `blur 28px saturate 200–210%`）**，底部固定操作栏（适配 `safe-area-inset-bottom`）；内嵌终端/日志区锁定 L3 实色 `#0C111B` | 强制焦点陷阱（Focus Trap）、`Escape` 关闭并归还焦点；存在未保存编辑时先触发脏表单确认 |
| **AlertDialog（分层高危确认）** | `max-w-md`，`z-modal (70)` | **二级强确认**（`排空节点`、`关闭 OPA`）：输入目标名 + 必填原因；**必填原因拒绝**（`拒绝变更`）；**轻量确认**（`触发回滚`，展示回退目标版本，保留 30s MTTR） | 禁止点击遮罩误关；主按钮语义色匹配风险等级，聚焦默认落在 `取消` |
| **SegmentedControl** | 外框 `rounded-full` / `rounded-md`，高 `32px` | 用于视角切换（`平台视角` / `团队视角`）与编排视图切换（`泳道` / `甘特图` / `YAML`）；置于 L1 壳内时禁叠加 `backdrop-filter` | 使用 `role="tablist"` / `role="tab"` + `aria-selected` |
| **ResourceBar** | 高 `6px`，圆角 `4px` | `<80%` `--primary`，`80%–89%` `--warn-bar`，`≥90%` `--error`；**色觉障碍冗余**：预警/临界态必须附语义图标或文字标签（如 `86% · 预警` / `94% · 临界`） | `role="progressbar"` + `aria-valuenow/min/max` + 明确标签 |
| **Scheme C 泳道画布** | 纯 DOM Flex 列布局（无坐标图引擎） | 阶段列宽 `320–360px`，连接线采用 `1px --border`（通过为 `--primary`）；插入 `+` 按钮视觉 `24×24px`（触屏热区扩展 `44×44px`） | 键盘可导航至每个节点卡片；`< 1024px` 自动降维纵向阶段流并解除视口锁定 |
| **Web Terminal & Pod Logs** | L3 实色 `#0C111B`，`12px` `JetBrains Mono` | 行高 `1.6`，提供快捷指令按钮与一键复制；日志色彩仅用 `--code-*` Token；**默认不折行（横向滚动）并提供“自动换行”开关** | 高对比度 ≥ `7:1`；5,000 行日志启用虚拟滚动，严禁 `dangerouslySetInnerHTML` |
| **Command Palette (`⌘K`)** | L1 强玻璃浮层，宽 `max-w-lg`，`z-75` | 支持页面跳转、集群搜索、三维主题热切换与快捷命令；按 `RBAC` 权限过滤结果 | 键盘上下键选定、`Enter` 执行、`Escape` 关闭并归还焦点 |
| **Toast 通知** | 右下角浮动，`z-toast (80)`；`< 1024px` 抬高至 `bottom: calc(80px + env(safe-area-inset-bottom))` | 完整 `1px` 边框 + 语义图标 + 简明结论，无左侧竖条；**最多同屏 3 条**，悬停暂停倒计时 | 常规 `aria-live="polite"`；错误提示使用 `role="alert"` 且需手动关闭 |

### 关键交互守卫与全站快捷键

- **脏表单与离开拦截**：存在未保存改动时，切换路由、上下文作用域或关闭带编辑态的 `Sheet` / `Escape` 均需触发二次确认（配合 `useBlocker` 与 `beforeunload`）。
- **全站快捷键与输入区屏蔽**：`⌘K / Ctrl+K` 命令面板、`⌘Z / Ctrl+Z` 撤销、`⌘⇧Z / Ctrl+Shift+Z` 重做、`Escape` 关闭当前最顶层浮层；焦点位于 `input` / `textarea` / `contenteditable` 或 `Web Terminal` 内时，屏蔽单键或全局冲突快捷键。

### 全局焦点与可访问性契约

- 所有交互控件统一 `:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }`，`--focus-ring` 始终取当前主题的 `--primary`（对比度均 ≥ `3.0:1`，多数达 `5.7:1` 以上）。
- `Dialog` / `Sheet` / `⌘K` 打开时焦点自动移入内部首个交互元素，关闭时返回原触发元素。
- 图标按钮必须具备中文 `aria-label`（如 `aria-label="打开 Web Terminal"`、`aria-label="折叠侧边栏"`）。

---

## Do's and Don'ts

### Do:
- **Do** 保持默认组合 `jade-peach` + `light` + `liquid`，并在 `src/styles/tokens.css` 中同时维护全部 16 种正交组合（4 色系 × 2 明暗 × 2 材质）。
- **Do** 严格执行 L0–L3 四层光学表面分工：L0 大椭圆光晕不被 `body` 实底遮盖，L1 外壳/强浮层抽屉通透玻璃（含 `blur + saturate + 镜面高光`，禁嵌套 `backdrop-filter`），L2 业务卡片 `0.68–0.72` / 表格 `0.78–0.82` 兼顾折射与高密可读，L3 终端与 YAML 100% 实色 `#0C111B`。
- **Do** 对所有新增颜色配对执行 WCAG 校验（正文 ≥ `4.5:1`，边框/图标/进度条 ≥ `3.0:1`）。
- **Do** 使用 4px 间距栅格、固定 `12px` 最小字号底线、`Inter + Noto Sans SC` UI 字体、`JetBrains Mono` 工程字体与 `tabular-nums`。
- **Do** 使用简体中文 + 英文工程名词，遵循全角标点与 `动词+宾语` 按钮文案，数值变化附带对比基期。
- **Do** 为所有交互控件提供完整 7 状态、`:focus-visible` 2px 轮廓与 `prefers-reduced-motion` 降级。
- **Do** 优先使用行内编辑或右侧滑出 Sheet 保持运维上下文，加载态使用同构 Skeleton。

### Don't:
- **Don't** 在业务组件中硬编码任何 `#hex`、`rgb()`、`hsl()`、`oklch()` 颜色值。
- **Don't** 把高透明强模糊玻璃直接用在密集 DataTable、长表单或终端日志区域。
- **Don't** 在圆角卡片、告警条、审批卡或 Toast 上使用 `3px` 左侧彩色竖条。
- **Don't** 使用 `10px`/`11px` 文字、英文全大写宽字距眉题、中文斜体、Emoji 图标或 Unicode 字符替代图标。
- **Don't** 使用 `transition-all`、悬停大幅缩放（`hover:scale-110`）、扩散光环（`wfPulseRing`）或首页编排式入场动画。
- **Don't** 嵌套卡片（card inside card）、在 KPI 卡里塞装饰性 sparkline，或并排摆放两张同类型图表。
- **Don't** 使用模糊按钮文案（`确定`/`提交`）、无恢复建议的报错或“欢迎回来！👋”式问候语。
