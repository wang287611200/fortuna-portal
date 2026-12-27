# Fortuna Portal 产品与架构规范（PRODUCT.md）

> **文档权威性**：本文档是 **Fortuna Portal** 自有的产品需求、信息架构、核心领域实体与状态机、`PipelineIR` / `Argo YAML` 契约、路由规划与分阶段路线图规范。视觉、页型布局、文案与动效以 [DESIGN.md](./DESIGN.md) 为准，技术栈、状态边界、API/实时流、Token 门禁、安全与测试规范以 [ENGINEERING.md](./ENGINEERING.md) 为准，设计 Token 源见 [design-tokens.json](./docs/design-tokens.json)。

---

## 一、产品定位与核心痛点

### 1.1 产品定位

**Fortuna Portal** 是基于 **Go 控制面 + Kubernetes 多集群 + Argo Workflows / Argo CD / Argo Rollouts** 构建的企业级云原生内部开发者平台（IDP）与持续交付平台，为运维与研发团队提供统一的多集群治理、自助流水线编排、可控发布门禁与自动化协作工作台。

### 1.2 解决的四大核心痛点

1. **多集群治理割裂**：跨区域、跨云集群状态分散，缺乏统一的资源水位巡检与就地排障入口。
2. **CI/CD 编排门槛高**：研发手写复杂 Argo `YAML` 易出错，传统自由画布图引擎又存在坐标漂移、难以版本对比与 diff 审计的问题。
3. **生产发布风控与效率失衡**：缺乏内置 `OPA` 策略拦截、`发布门禁` 审批流、`Canary` 渐进放量与秒级回滚闭环。
4. **研发协作流碎片化**：工单分流、告警响应与审批通知分散在多个工具中，缺少轻量可试跑的自动化流引擎。

### 1.3 目标角色

| 角色 | 典型视角 | 高频诉求 |
| :--- | :--- | :--- |
| **SRE / 平台工程师 / 云基础设施管理员** | `平台视角` | 集群水位巡检、分面筛选定位降级节点、右侧 `Web Terminal` 就地排障、`OPA` 策略管控与 `FinOps 成本` 治理 |
| **业务研发工程师（Dev）** | `团队视角` | 自助创建 `流水线`、修改参数并校验实时 `Argo YAML`、查看 `Pod` 日志与触发 `Canary` 发布 |
| **技术主管（Tech Lead）** | `团队视角` | 跨 `Dev / Stage / Prod` 环境矩阵总览、`发布门禁` 快速审批与异常 30 秒回滚 |

---

## 二、双视角信息架构（Dual-View IA）

顶栏一键切换 `平台视角` 与 `团队视角`，同一套 App Shell 承载两套完全隔离的导航菜单树与上下文作用域：

| 维度 | 平台视角（Platform View） | 团队视角（Team View） |
| :--- | :--- | :--- |
| **顶栏上下文** | 区域作用域（`全局` / `cn-east-1` / `cn-north-1` / `us-west-2` / `eu-central-1`） | 组织级联作用域（`团队` → `项目`） |
| **核心目标** | 稳态运行、资源水位、多租户隔离、安全合规、`FinOps 成本` | 自助构建、快速发版、环境版本矩阵、一键审批与极速回滚 |
| **高频交互** | 分面筛选、表格巡检、右侧 `520px` `Web Terminal` 抽屉 | 方案 C 泳道编排、`发布门禁` 审批、`Pod` 日志查看、`自动化流` 试跑 |

### 2.1 平台视角 · 6 大模块

| 一级菜单 | 图标（`lucide-react`） | 核心子功能 / Tab | 核心交互 |
| :--- | :--- | :--- | :--- |
| **全局概览** | `Globe` | 多区域水位、14 天交付趋势、全局发布动态、漂移告警 | 4 列 KPI 卡 + 区域水位表 + 双折线趋势图 + 发布单点击滑出 Sheet 回滚 |
| **基础设施** | `Server` | `集群纳管`、节点池、镜像仓库、网关 | 虚线分面筛选 + 高密度 DataTable + 注册集群弹窗 + 右侧 `520px` `Web Terminal` 抽屉 |
| **交付引擎** | `GitBranch` | 全局构建队列、`Argo CD` 实例、插件市场 | 运行中队列监控 + 插件卡片市场（容器镜像与参数 Schema） |
| **治理与安全** | `Shield` | 租户配额、`RBAC` 权限、`OPA` 策略门禁、审计日志 | 租户配额进度表 + `OPA` 策略管控（禁 `:latest`、高危 `CVE` 阻断）+ 审计流水 |
| **可观测性** | `Activity` | 指标监控、集中日志、告警中心、`FinOps 成本` | 跨集群告警聚合列表 + 团队维度资源成本占比与趋势 |
| **平台设置** | `Settings` | 身份源（SSO / OIDC）、通知渠道、`3D Component Kit` | 集成配置表单 + 三维主题与组件实时看板（支持一键复制 CSS Variables） |

### 2.2 团队视角 · 6 大模块

| 一级菜单 | 图标（`lucide-react`） | 核心子功能 / Tab | 核心交互 |
| :--- | :--- | :--- | :--- |
| **团队工作台** | `LayoutGrid` | 应用环境矩阵、待我审批、最近部署 | 4 列研发 KPI + `Dev / Stage / Prod` 版本矩阵 + 右侧「待我审批」直接 `批准发布` / `拒绝变更` |
| **应用中心** | `Box` | 应用列表、环境拓扑、配置与密钥（ConfigMaps / Secrets） | 服务生命周期管理 + 受控密钥脱敏 / 明文查看（`app:secret:reveal` + 审计留痕） |
| **流水线** | `GitBranch` | 流水线列表、方案 C 垂直泳道编排、执行监控与甘特图 | 纯 DOM 垂直泳道编排 + Undo / Redo + 实时 `Argo YAML` + `发布门禁` 审批 + 彩色 `Pod` 日志 |
| **发布与交付** | `Rocket` | 发布单、`Canary` 灰度策略（`Argo Rollouts`）、一键回滚 | 变更窗口管控 + `10% → 50% → 100%` 渐进式放量 + 30 秒回滚 |
| **自动化流** | `GitFork` | 极简通用工作流列表与编辑器（工单分流 / 告警响应 / 审批联动） | 无干扰纵向画布 + 悬浮胶囊顶栏 + 条件双分支 + 一键「试运行」仿真 |
| **团队设置** | `Sliders` | 成员角色、`Namespace` 配额、Git 仓库绑定 | 团队自治配置，免提工单找运维 |

---

## 三、页面骨架与四条核心操作闭环

### 3.1 App Shell 与响应式降维

- **桌面端（`>= 1024px`）**：
  - 固定 `56px` 顶栏（Brand Mark、`平台视角` / `团队视角` 分段切换、动态上下文选择器、`⌘K` 命令面板、三维主题热切换控件、用户头像）。
  - 可折叠左侧导航栏（展开 `228px` / 折叠 `64px`，仅图标 + Tooltip）。
  - 主内容画布（标准页面 `max-w-[1440px]` 居中；编排与甘特图画布 `100%` 全宽）。
  - 右侧滑出 Sheet 抽屉（配置编辑 `440px` / `Web Terminal`、`Pod` 日志与集群详情 `520px`），保留底层列表或泳道上下文。
- **移动端（`< 1024px`）**：
  - 顶栏收敛为「汉堡抽屉 + 当前页面标题 + 搜索图标 + 明暗快切」，三维主题与视角切换收纳进侧边抽屉。
  - `liquid` 模式下启用底部悬浮玻璃胶囊 Dock（**总计 `<= 4` 项**，含 1 个视角快切）。
  - `< 768px` 所有 `DataTable` 降维为垂直信息卡片；`< 640px` Sheet 降维为全屏滑出（`100vw × 100dvh`）；`< 1024px` 方案 C 横向泳道降维为纵向 Stage 流程栈。

### 3.2 四条核心端到端操作闭环

1. **多集群纳管与就地排障（SRE）**：
   - 进入 `基础设施 → 集群纳管`，点击虚线分面筛选 `状态：降级`。
   - 点击目标行内终端按钮，右侧滑出 `520px` `Web Terminal` 抽屉（分享深链禁止未确认自动连接生产 PTY）。
   - 执行快捷指令定位 `CrashLoopBackOff` 的 `Pod`，通过底栏 `排空节点`（需输入集群名 + 填写原因）或 `重连 Argo CD` 将集群恢复为 `就绪`。
2. **方案 C 纯 DOM 泳道编排（Dev）**：
   - 进入 `流水线` 列表页（`/team/pipelines`），点击 `新建流水线` 跳转 `/team/pipelines/new`。
   - 首列 `Source` 绑定 Git 仓库、分支与 `Webhook`；点击 Stage 分割线 `+` 插入阶段、悬停连线 `+` 插入串行步骤、列底 `添加并行任务` 新增并行分支。
   - 点击节点卡片滑出 `440px` 配置 Sheet 修改镜像、命令、资源限额与失败策略；支持 `⌘Z` / `⌘⇧Z` 撤销重做。
   - 切换 `YAML` 视图校验实时编译的 `argoproj.io/v1alpha1` `WorkflowTemplate`，确认无误后点击 `保存并发布`。
3. **生产门禁审批与灰度回滚（Dev + Tech Lead）**：
   - 触发运行（如 `#run-482`），并行完成构建、`SBOM` 生成与 `Trivy` 漏洞扫描。
   - 流程抵达 `发布门禁`（`OPA` 策略校验通过后挂起为 `待审批`），主管在泳道卡片或 `团队工作台` 点击 `批准发布`（遵循职责分离 `disallowSelfApproval: true`）或 `拒绝变更`（必填拒绝原因）。
   - 放行后自动推进 `Argo CD 同步 → Canary 灰度发布 10% → 50% → 100%`；若 `P99` 延迟或错误率越界，30 秒内通过轻量确认卡点击 `触发回滚`。
4. **极简自动化流编排与试运行（通用协作）**：
   - 进入 `自动化流` 列表页（`/team/workflows`），新建或打开纵向画布，点击连线 `+` 插入智能处理、条件双分支、审批或通知节点。
   - 右侧浮出配置卡设置规则参数；选定「是 / 否」命中分支后点击顶栏 `试运行`，逐步验证执行路径与耗时。

---

## 四、方案 C 核心数据与编译契约

### 4.1 设计态 `PipelineIR` 与运行态 `PipelineRun` 彻底分离

设计态持久化模板（PostgreSQL `JSONB`）与运行态执行快照严格分离，**杜绝运行态字段污染 `zundo` 撤销栈与数据库模板**。

```typescript
// src/core/workflow/types.ts

/** 设计态：变量采用可区分联合，密钥永不在前端或 JSONB 保存明文 */
export type PipelineVariable =
  | { kind: 'plain'; key: string; value: string }
  | { kind: 'secretRef'; key: string; secretName: string; secretKey: string };

export interface PipelineArtifact {
  name: string;
  path: string;
  from?: string;
}

export interface PipelineVolumeRef {
  name: string;
  mountPath: string;
  pvcName?: string;
}

export interface RetryStrategy {
  limit: number;
  backoffDuration?: string; // 如 "30s"
}

/** 判别联合：任务节点 vs 审批门禁节点 */
export interface TaskStep {
  id: string;
  type: 'task';
  name: string;
  pluginKey: string;
  image: string;
  command: string[];
  args?: string[];
  workingDir?: string;
  env?: PipelineVariable[];
  artifacts?: { inputs?: PipelineArtifact[]; outputs?: PipelineArtifact[] };
  volumes?: PipelineVolumeRef[];
  cpuLimit: string;
  memLimit: string;
  timeoutSeconds?: number;
  retryStrategy?: RetryStrategy;
  continueOn?: { failed?: boolean; error?: boolean };
  when?: string; // Argo 条件表达式
}

export interface ApprovalStep {
  id: string;
  type: 'approval';
  name: string;
  approvers: string[];
  quorum: 'any' | 'all' | number;
  timeoutSeconds: number;       // 编译为 suspend.duration，防止永久挂起
  opaPolicyRef?: string;
  disallowSelfApproval: boolean; // 默认 true（职责分离 SoD）
}

export type PipelineStep = TaskStep | ApprovalStep;

export interface PipelineBranch {
  id: string;
  steps: PipelineStep[];
}

export interface PipelineStage {
  id: string;
  name: string;
  branches: PipelineBranch[];
}

export interface PipelineParameter {
  name: string;
  defaultValue?: string;
  description?: string;
}

export interface PipelineSource {
  repo: string;
  branch: string;
  triggerLabel: string;
  webhookActive: boolean;
}

/** 设计态模板（存入 DB JSONB 与 zundo 历史） */
export interface PipelineIR {
  schemaVersion: 1;
  id: string;
  name: string;
  revision: number;             // 乐观锁版本号，配合 ETag / 409 CONFLICT
  teamId: string;
  projectId: string;
  namespace: string;
  serviceAccountName?: string;
  imagePullSecrets?: string[];
  parameters?: PipelineParameter[];
  source: PipelineSource;
  variables: PipelineVariable[];
  stages: PipelineStage[];
  updatedAt: string;
}

/** 运行态：与 Argo Workflows 原生状态机严格对齐 */
export type ArgoPhase =
  | 'Pending'
  | 'Running'
  | 'Succeeded'
  | 'Failed'
  | 'Error'
  | 'Skipped'
  | 'Suspended';

export interface StepExecution {
  stepId: string;
  phase: ArgoPhase;
  startedAt?: string;
  finishedAt?: string;
  durationMs?: number;
  podName?: string;
  badgeText?: string;
}

export interface PipelineRun {
  runId: string;
  pipelineId: string;
  pipelineRevision: number;
  gitSha: string;
  triggeredBy: string;
  phase: ArgoPhase;
  steps: Record<string, StepExecution>;
  startedAt: string;
  finishedAt?: string;
}
```

### 4.2 确定性 `Argo Workflows` 编译规则

`compileIRToArgoYAML(ir: PipelineIR): string` 位于 `src/core/workflow/argoCompiler.ts`，必须是无副作用纯函数，并由 Vitest 单元测试全路径覆盖：

1. **前置校验（`validatePipelineIR`）**：编译前校验重名、必填项与非法依赖；对空 `Stage`（`branches: []`）或空 `Branch`（`steps: []`）阻断发布或自动透传上游依赖，**严禁断开 `prevStageTails` DAG 链**导致下游越过门禁提前并发执行。
2. **K8s DNS-1123 命名清洗**：将 `step.id` / `stage.id` 统一转换为小写字母/数字/连字符（`<= 63` 字符），若发生截断或重名碰撞自动追加稳定短哈希后缀。
3. **标准清单与依赖拓扑**：输出 `apiVersion: argoproj.io/v1alpha1`、`kind: WorkflowTemplate`、`metadata.namespace` 与 `spec.serviceAccountName` / `imagePullSecrets`；同分支内后继节点依赖 `[prevStepSlug]`，新 Stage 各分支首节点汇聚依赖上一 Stage 全部末尾节点 `[...prevStageTails]`。
4. **门禁与容错映射**：`ApprovalStep` 编译为 `suspend: { duration: "<timeoutSeconds>s" }`；`TaskStep.continueOn` 映射为 Argo `continueOn`，`timeoutSeconds` 映射为 `activeDeadlineSeconds`，`when` 映射为 DAG task `when` 字段。
5. **密钥强制引用**：`kind: 'secretRef'` 变量**一律编译为 `valueFrom.secretKeyRef`**，严禁在可执行 `YAML` 中输出明文或假掩码占位符。
6. **安全序列化**：强制使用标准 YAML AST 序列化库（`yaml`），**严禁模板字符串手工拼接** `command` / `name` / `branch` 等用户输入，从根源杜绝 Argo `YAML` 注入。

### 4.3 前端状态与持久化

- **流水线编辑历史**：`usePipelineStore`（`zustand` + `zundo`）仅托管 `PipelineIR` 与 `isDirty`，原生支持 `⌘Z` / `⌘⇧Z` 撤销重做；切换流水线或项目时强制 `reset()` 历史栈。
- **三维主题持久化**：`useThemeStore` 通过固定 Key `fortuna.theme.v1` 将 `{ theme, mode, surface }` 扁平 JSON 持久化至 `localStorage`，启动时由 `index.html` 同步防闪烁脚本写入 `<html lang="zh-Hans">`。

---

## 五、核心领域实体与状态机契约（8 大实体）

为保证 Mock 层与 Go 控制面 OpenAPI 3.1 零偏差联调，以下 8 大核心实体最小字段集与合法状态转换在 Phase 0 前冻结：

| 实体 | 关键最小字段 | 状态枚举与合法转换 |
| :--- | :--- | :--- |
| **`Cluster`** | `id`, `name`, `region`, `k8sVersion`, `provider`, `cpuPct`, `memPct`, `nodeCount`, `argoConnected`, `status`, `updatedAt` | `Provisioning → Ready`；`Ready ↔ Degraded ↔ Draining`；`Degraded → Offline`（禁直删 `Ready` 生产集群） |
| **`Application`** | `id`, `name`, `teamId`, `projectId`, `repo`, `owner`, `envs: { dev, stage, prod }`, `secretCount`, `updatedAt` | `Active ↔ Frozen`；`Active → Deprecated`；各环境持独立版本 SHA 与同步态（`Synced / OutOfSync / Progressing / Degraded`） |
| **`PipelineRun`** | `runId`, `pipelineId`, `pipelineRevision`, `gitSha`, `triggeredBy`, `phase`, `steps`, `startedAt`, `finishedAt` | `Pending → Running`；`Running → Suspended \| Succeeded \| Failed \| Error`；`Suspended → Running \| Failed`（拒绝/超时） |
| **`Release`** | `id`, `appId`, `env`, `version`, `previousVersion`, `strategy`（`canary` / `blue-green` / `rolling`）, `canaryWeight`, `p99Ms`, `errorRatePct`, `revision`, `status` | `Draft → WaitingApproval → Syncing → Canary10 → Canary50 → Succeeded`；任一灰度阶段可 `→ RolledBack`（30s 目标）或 `→ Failed` |
| **`ApprovalGate`** | `id`, `revision`, `releaseId?`, `runId?`, `stepId`, `requester`, `approvers`, `quorum`, `disallowSelfApproval`, `opaPassed`, `expiresAt`, `decisionReason?`, `status` | `Pending → Approved \| Rejected \| Expired`（终态不可逆；并发审批走 `revision` 乐观锁返回 `409 CONFLICT`） |
| **`OpaPolicy`** | `id`, `code`, `name`, `severity`（`Block` / `Warn`）, `scope`, `enabled`, `violationCount`, `updatedBy`, `updatedAt` | `Enabled ↔ Disabled`（关闭需输入策略码 + 必填审计原因） |
| **`WorkflowDefinition`** | `id`, `name`, `teamId`, `projectId`, `revision`, `trigger`, `nodes: WorkflowNode[]`（支持 `action / condition(yesBranch, noBranch) / approval / notify` 树）, `status` | `Draft → Published ↔ Disabled`；支持无副作用 `DryRun` 仿真路径追踪 |
| **`AuditLog`** | `id`, `timestamp`, `actor`, `role`, `action`, `resourceType`, `resourceId`, `reason?`, `requestId`, `result`（`Allowed` / `Denied` / `Failed`） | 只追加不可变记录（Append-only）；覆盖 `排空节点`、`关闭 OPA`、`批准/拒绝门禁`、`触发回滚`、`查看密钥明文` |

---

## 六、路由规划、上下文保护与工程目录

### 6.1 完整路由表

| 分类 | 路由路径 | 对应模块 / 页面 | 页型（`DESIGN.md`） |
| :--- | :--- | :--- | :--- |
| 系统路由 | `/` | 按角色重定向（`SRE` → `/platform/overview`，`Dev / Tech Lead` → `/team/workbench`） | — |
| 系统路由 | `/login`、`/auth/callback` | SSO / OIDC 登录与回调（无 AppShell 独立居中 L2 玻璃认证卡） | D |
| 系统路由 | `/403`、`*` | 无权限提示（含申请说明） / 404 未找到页面（已认证态保留 AppShell） | D |
| 平台视角 | `/platform/overview` | `全局概览` | A |
| 平台视角 | `/platform/clusters` | `基础设施 → 集群纳管`（含 `520px` `Web Terminal` 抽屉） | B |
| 平台视角 | `/platform/delivery` | `交付引擎`（构建队列、`Argo CD` 实例、插件市场） | B |
| 平台视角 | `/platform/governance` | `治理与安全`（租户配额、`RBAC`、`OPA` 策略、审计日志） | B |
| 平台视角 | `/platform/observability` | `可观测性`（指标、集中日志、告警、`FinOps 成本`） | A |
| 平台视角 | `/platform/settings` | `平台设置`（身份源、通知渠道） | D |
| 平台视角 | `/platform/kit` | `3D Component Kit`（三维主题与组件实时看板） | D |
| 团队视角 | `/team/workbench` | `团队工作台`（环境矩阵、待我审批、最近部署） | A |
| 团队视角 | `/team/apps`、`/team/apps/:appId` | `应用中心` 列表与详情（环境拓扑、受控配置与密钥） | B |
| 团队视角 | `/team/pipelines` | `流水线` 列表 | B |
| 团队视角 | `/team/pipelines/new`、`/team/pipelines/:pipelineId/edit` | 方案 C 纯 DOM 泳道编排器 + 实时 `Argo YAML` | C |
| 团队视角 | `/team/pipelines/:pipelineId/runs/:runId` | 流水线运行态（执行状态、甘特图、`发布门禁`、`Pod` 日志） | C |
| 团队视角 | `/team/releases`、`/team/releases/:releaseId` | `发布与交付` 列表与单次灰度/回滚审计详情 | B |
| 团队视角 | `/team/workflows` | `自动化流` 列表 | B |
| 团队视角 | `/team/workflows/new`、`/team/workflows/:workflowId` | 极简纵向画布 + 条件双分支 + 试运行仿真 | C |
| 团队视角 | `/team/settings` | `团队设置`（成员角色、`Namespace` 配额、Git 仓库） | D |

### 6.2 跨视角与上下文切换安全规则

1. **未保存改动拦截**：当 `/team/pipelines/:pipelineId/edit`、`自动化流` 或设置表单存在 `isDirty === true` 时，切换 `团队 / 项目`、`平台视角 / 团队视角` 或跳转其他路由必须触发 `useBlocker` 确认弹窗（并注册浏览器 `beforeunload`）。
2. **历史与状态隔离**：确认切换项目或流水线后，强制调用 `usePipelineStore.reset()` 清空 `zundo` 撤销栈，防止 A 项目流水线误保存至 B 项目。
3. **终端安全释放**：切换 `region` 或切离 `平台视角` 时，立即调用 `TerminalTransport.close()` 并清理专属 URL 参数（`region` 与 `team / project` 互斥，`drawer / cluster / inspect` 随离开重置）。
4. **`⌘K` 跨视角检索**：搜索结果严格按当前用户 `RBAC` 权限过滤；跨视角跳转时自动同步目标视角上下文，并同样受未保存拦截守卫约束。

### 6.3 目标仓库结构

```text
fortuna-portal/
├── README.md                          # 项目总览、规范索引、环境与命令速查
├── PRODUCT.md                         # 产品需求、领域实体/状态机、PipelineIR 与路线图（本文档）
├── DESIGN.md                          # 视觉、A/B/C/D 页型、三维主题、L0–L3 光学与交互/无障碍规范
├── ENGINEERING.md                     # 技术栈、状态边界、API/实时流、Token 门禁、安全与测试规范
├── AGENTS.md                          # AI Agent 协作规则与工程护栏
├── .nvmrc                             # 锁定 Node 22 LTS
├── .env.example                       # 环境变量模板
├── .github/workflows/ci.yml           # CI 门禁（format:check + verify）
├── scripts/
│   ├── generate-tokens.mjs            # 由 design-tokens.json 单向生成 src/styles/tokens.css
│   └── check-tokens.mjs               # 漂移校验、精准色值扫描、键对称与 RGBA 合成 WCAG 校验
├── docs/
│   ├── design-tokens.json             # 机器可读的设计 Token 源（v1.1.1）
│   └── archive/                       # 已废弃的历史启动规范归档
├── prototypes/                        # 历史交互原型参考（禁导入 src/）
└── src/
    ├── config/env.ts                  # zod 校验 import.meta.env
    ├── api/                           # types.ts/types.generated.ts、httpClient、8 大 Repository 与 transports
    ├── auth/                          # 作用域 RBAC 权限点、AuthGuard 与 Can 守卫组件
    ├── core/workflow/                 # PipelineIR、validatePipelineIR、argoCompiler 与 Vitest 单测
    ├── store/                         # useThemeStore、usePipelineStore、useLayoutStore、useAuthStore
    ├── hooks/useScopedSearchParams.ts # URL SearchParams 级联与作用域同步 Hook
    ├── components/{ui,layout,composites}/
    ├── pages/{platform,team,system}/
    └── mocks/                         # 仅由 api/repositories/mock/* 引用（ESLint 强制拦截）
```

---

## 七、分阶段路线图与验收门禁

| 阶段 | 周期 | 核心目标与交付路由 / 基础设施 | 验收门禁 |
| :--- | :--- | :--- | :--- |
| **Phase 0：底座与主题** | Week 1 | 初始化 `Vite + React 19 + TS (strict, noUncheckedIndexedAccess) + Tailwind CSS v4 (@theme inline + @custom-variant dark) + Data Router (createBrowserRouter) + shadcn/ui + ESLint 9 (react-hooks, jsx-a11y, no-restricted-imports) + Prettier + Vitest`；落地 `scripts/{generate-tokens,check-tokens}.mjs`、`public/theme-init.js`、`src/config/env.ts`、`src/api/{httpClient,pagination,errors,repositories}` 骨架（8 大接口 + Mock 适配）、`src/auth/`（含路由+动作级 RBAC 与 `dev` 角色快切）、`ErrorBoundary`、`useScopedSearchParams`、`AppShell`、`⌘K`、系统路由（`/` `/login` `/auth/callback` `/403` `*`）、`/platform/kit` 及 `/platform/overview`、`/team/workbench` 轻量占位页（防 `/` 重定向 404） | `npm run format:check && npm run verify`（`build` 以生产占位 env 校验 fail-closed 守卫）全绿；L2 主题持久化与 `ErrorBoundary` 测试通过；L3 双视口冒烟零溢出零报错 |
| **Phase 1：核心 MVP** | Week 2–3 | 跑通 `/platform/overview`、`/platform/clusters`（含 `520px` `Web Terminal` 抽屉与 `排空节点` 二次确认）、`/team/workbench`、`/team/pipelines` 列表与 `/team/pipelines/new` + `/team/pipelines/:pipelineId/edit`（方案 C 泳道 + `440px` Sheet + `⌘Z/⌘⇧Z` + `useBlocker` + 实时 `Argo YAML`） | `argoCompiler.test.ts` 覆盖 DNS-1123 清洗、空节点保护、串行、跨 Stage 汇聚、`suspend.duration` 门禁、`secretRef` 与 YAML 转义防注入全绿；`npm run verify` 全绿 |
| **Phase 2：执行态与自动化流** | Week 4 | 补齐 `/team/pipelines/:pipelineId/runs/:runId`（审批门禁与 SoD 禁自批、`Canary` 放量仿真、甘特图、`Pod` 日志虚拟列表）、`/team/releases` + `:releaseId`（轻量回滚确认与 30s 止血）、`/team/workflows` 列表 + `/team/workflows/new` + `:workflowId`（条件双分支 + 试运行仿真） | `批准发布` / `拒绝变更`（必填原因）/ `409 CONFLICT` 冲突刷新与 `触发回滚` 闭环可交互；泳道/甘特图/YAML 三视图切换无状态丢失 |
| **Phase 3：治理完善与联调上线** | Week 5–6 | 补齐 `/team/apps` + `:appId`（含 `app:secret:reveal` 审计）、`/platform/delivery`、`/platform/governance`（`OPA` 策略关闭二次确认）、`/platform/observability`（`FinOps 成本`）、`/platform/settings`、`/team/settings`；通过 `VITE_DATA_SOURCE=live` 与 `VITE_AUTH_MODE=oidc` 对接 Go 控制面 OpenAPI 3.1，可选接入 `xterm.js` + 真实 WebSocket PTY | 全 12 大业务模块 + 系统页与 `3D Component Kit` 双视口检查及 WCAG 合成对比度通过；生产构建通过 fail-closed 安全断言；Console 零错误 |
