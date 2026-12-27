# Fortuna Portal 工程开发计划与终审签核（DEVELOPMENT_PLAN.md）

> **文档状态**：已审阅签核（基于基线提交 `7ac3599` 编制）  
> **关联权威四件套**：[PRODUCT.md](../PRODUCT.md) · [DESIGN.md](../DESIGN.md) · [ENGINEERING.md](../ENGINEERING.md) · [design-tokens.json](./design-tokens.json)（`v1.1.1`） · [AGENTS.md](../AGENTS.md)

---

## 一、三方架构终审签核（基于基线 `7ac3599`）

### 1.1 终审结论

由软件与云原生架构、UX/UI 设计系统、前端研发流程与工程效能三位架构师完成 Pre-Phase-0 联合终审，**全部达成 `GO`（准予启动 Phase 0 脚手架初始化）**：

| 评审维度 | 终审判定 | 已闭环的关键证据（基线 `7ac3599`） |
| :--- | :---: | :--- |
| **软件与云原生系统架构** | **GO** | Data Router（`createBrowserRouter`）+ `useBlocker` 精准谓词、fail-closed `vite build` 守卫、CSP 兼容外置 `public/theme-init.js`、8 大 Repository 与 `no-restricted-imports` 隔离、`fetch` + `ReadableStream` SSE、路由与作用域 RBAC + SoD、`PipelineIR` / `PipelineRun` 彻底解耦、`ApprovalGate.revision` 乐观锁均已冻结。 |
| **UX/UI 与设计系统** | **GO** | `design-tokens.json` `v1.1.1` 全系 **711 / 711 项 WCAG 2.1 校验通过**（含 L0+L1/L2 RGBA 合成与 `borderStrong` 最小值 `3.47:1`）；4 组表面块 **27 键严格对称**；11 档无碰撞 `zIndex`；`Input` 默认 `--border-strong`；`Running` 深色 `--primary-text`；内建无模糊与低透明降级；自托管字体与 Linux CJK 回退；系统页、`/platform/kit` 三属性隔离与移动端抽屉/Dock（`<= 4` 项）闭环。 |
| **前端研发流程与工程效能** | **GO** | `.github/` 已彻底清理且全库零断链；`.env.development.local` 与 `.nvmrc`（Node `22 LTS`）契约清晰；`.prettierignore` / ESLint `ignores` 边界明确；Phase 0–3 路线图、8 大脚本与内网构建机 6 步 CI 门禁全面对齐；工作区完全干净。 |

### 1.2 实施期重点防坑观察项（非阻塞，编码期必查）

1. **可变字体族名对齐（Phase 0 首要防坑）**：`@fontsource-variable/inter` 与 `@fontsource-variable/jetbrains-mono` 默认注册的 `font-family` 名分别为 `'Inter Variable'` 与 `'JetBrains Mono Variable'`。Phase 0 需在 `src/styles/index.css` 中桥接别名（或补入字体栈首位），确保浏览器命中本地自托管字体。
2. **`tokens.css` 级联覆盖顺序**：`[data-theme][data-mode]` 与 `[data-surface][data-mode]` 选择器权重相同（`0, 2, 0`）。`scripts/generate-tokens.mjs` 必须把 `@media (prefers-reduced-transparency: reduce)` 与 `@supports not (backdrop-filter)` 生成在**所有组合选择器之后**，才能可靠覆盖 `--ambient-1/2/3` 与 `l1NoBlurBg` / `l2NoBlurBg`。
3. **`/platform/kit` Radix Portal 隔离**：Radix `Select` / `Popover` / `Tooltip` / `Dialog` 默认 Portal 到 `document.body`；局部多主题预览卡片内应传入局部 `container` ref，防止浮层串回 `<html>` 全局主题。
4. **SSE 长连接首次 `401` 刷新联动**：`LogStreamTransport` 在 `oidc` 模式下遇首次 `401` 应复用 `httpClient` 单飞刷新锁重试一次，若再次返回 `401 / 403` 或 `EOF` 则立即终态止连。
5. **自动化流节点契约冻结**：Phase 2 开发 `WP-2.3` 前，先冻结 `WorkflowNode` 递归判别联合类型（`action / condition(yesBranch, noBranch) / approval / notify`）及最大嵌套深度/无环校验规则。
6. **Go 控制面联调前置核对**：Phase 3 切换 `live` 前，与后端确认 `camelCase` JSON 字段、`Access-Control-Expose-Headers: X-Request-Id, ETag` 与 `Idempotency-Key` 幂等语义，保障 `types.ts → types.generated.ts` 平滑切换。

---

## 二、总里程碑排期、依赖主路径与 Entry / Exit Gates（6 周）

### 2.1 里程碑总表

| 阶段 | 周期 | 准入条件（Entry Gate） | 核心交付范围 | 准出标准 / DoD（Exit Gate） | 里程碑标签 |
| :--- | :---: | :--- | :--- | :--- | :--- |
| **Phase 0：工程底座、主题与权限骨架** | **Week 1**（5 个工作日） | Pre-Phase-0 终审 `GO`（已达成）；内网构建机 Node `22 LTS` 与 npm 源就绪 | 工程脚手架、Token 流水线与 16 套主题、`httpClient` + 8 大 Repository 骨架、RBAC + Data Router + URL 同步、双层 `ErrorBoundary`、`AppShell`、Tier-1 shadcn 原语、`⌘K`、系统页、`/platform/kit` 与占位首页 | 内网构建机 6 步 CI 全绿（含 fail-closed 守卫验证）；L1/L2 核心单测与交互测试通过；L3 双视口零横向溢出、Console 零报错、无 FOUC | `v0.1.0-phase0` |
| **Phase 1：核心 MVP（双视角 + 方案 C 编排）** | **Week 2–3**（10 个工作日） | Phase 0 Exit Gate 全绿；Mock 覆盖 8 大实体状态机 | `PipelineIR` 校验/`argoCompiler`/`zundo`、Tier-2 复合业务组件、`/platform/overview`、`/platform/clusters`（含 `520px` 终端抽屉）、`/team/workbench`、`/team/pipelines` 列表与方案 C 泳道编排器 | `argoCompiler.test.ts` 100% 边界全绿；`useBlocker` 精确放行同页视图切换与切项目 `reset()` 通过；`排空节点` 双确认与 L3 泳道降维验收通过；6 步 CI 全绿 | `v0.2.0-phase1` |
| **Phase 2：运行态闭环、发布回滚与自动化流** | **Week 4**（5 个工作日） | Phase 1 Exit Gate 全绿；流式与发布 Mock 契约冻结 | `LogStreamTransport` + 流水线运行态（甘特图 + 5,000 行虚拟日志）、`发布门禁` 审批（SoD / `409 CONFLICT` / 拒绝原因）+ `Canary` + 30s 回滚、`自动化流`（条件双分支 + `DryRun` 仿真） | `LogStreamTransport` 跨 chunk/环形缓冲/终态止连单测全绿；审批/拒绝/SoD/`409`/回滚交互测试全绿；三视图切换无状态丢失；6 步 CI 全绿 | `v0.3.0-phase2` |
| **Phase 3：全模块补齐、联调与生产发布** | **Week 5–6**（10 个工作日） | Phase 2 Exit Gate 全绿；Go 控制面 OpenAPI 3.1 冻结（最晚 Week 4 末）；内网 OIDC 就绪 | `应用中心`、`交付引擎`、`治理与安全`（`OPA` 双确认）、`可观测性`（`FinOps`）、`平台/团队设置`；对接 OpenAPI 3.1（`live` + `oidc`）与可选 `xterm.js` PTY；分包优化与全站精修 | 全 12 大业务模块 + 系统页 + `/platform/kit` 通过双视口、Lighthouse A11y `>= 95`、`impeccable` + `unslop`（Polish）与降级实测；生产包剔除 `src/mocks/**`；6 步 CI 全绿 | `v1.0.0-rc1` |

### 2.2 工作包依赖主路径

```mermaid
flowchart LR
  subgraph P0["Phase 0 (Week 1)"]
    WP01["WP-0.1 脚手架与构建守卫"]
    WP02["WP-0.2 Token流水线与主题"]
    WP03["WP-0.3 Env/HTTP/8大Repo"]
    WP04["WP-0.4 RBAC/Router/URL"]
    WP05["WP-0.5 ErrorBoundary/Shell/Kit"]
    WP01 --> WP02
    WP01 --> WP03
    WP03 --> WP04
    WP02 --> WP05
    WP04 --> WP05
  end

  subgraph P1["Phase 1 (Week 2-3)"]
    WP11["WP-1.1 PipelineIR/Compiler"]
    WP12["WP-1.2 复合业务组件库"]
    WP13["WP-1.3 平台MVP与终端"]
    WP14["WP-1.4 团队MVP与泳道编排"]
    WP03 --> WP11
    WP05 --> WP12
    WP12 --> WP13
    WP11 --> WP14
    WP12 --> WP14
  end

  subgraph P2["Phase 2 (Week 4)"]
    WP21["WP-2.1 SSE日志与运行态"]
    WP22["WP-2.2 门禁审批与Canary回滚"]
    WP23["WP-2.3 自动化流与DryRun"]
    WP14 --> WP21
    WP12 --> WP22
    WP14 --> WP22
    WP12 --> WP23
  end

  subgraph P3["Phase 3 (Week 5-6)"]
    WP31["WP-3.1 应用中心与团队设置"]
    WP32["WP-3.2 平台治理与可观测"]
    WP33["WP-3.3 OpenAPI/OIDC联调"]
    WP34["WP-3.4 分包与L3全量验收"]
    WP12 --> WP31
    WP12 --> WP32
    WP21 --> WP33
    WP22 --> WP33
    WP23 --> WP33
    WP31 --> WP33
    WP32 --> WP33
    WP33 --> WP34
  end
```

---

## 三、分阶段 WBS 工作包详细拆解（`WP-0.1` ～ `WP-3.4`）

### 3.1 Phase 0：工程底座、Token 流水线与 AppShell（Week 1）

| 工作包 | 依赖 | 核心模块与交付文件 | 架构与 UX 防坑点 | L1 / L2 测试覆盖 |
| :--- | :--- | :--- | :--- | :--- |
| **WP-0.1 工程脚手架、Lint 与构建安全守卫** | 无（首个必建） | `package.json`, `vite.config.ts`, `tsconfig*.json`, `eslint.config.js`, `.prettierrc`, `.prettierignore`, `vitest.config.ts`, `src/main.tsx` | 1. `tsconfig` 开启 `strict` + `noUncheckedIndexedAccess` + `@/*`；<br>2. `vite.config.ts` 合并 `loadEnv` 与 `process.env`，仅在 `command === 'build' && mode === 'production'` 执行 fail-closed 白名单断言；<br>3. ESLint / Prettier `ignores` 排除 `tokens.css`、`types.generated.ts`、`prototypes/`、`.agents/`、`docs/archive/`；<br>4. 配置 `no-restricted-imports` 阻断 `src/mocks/**` 越界导入；<br>5. 接入自托管 `@fontsource-variable/{inter,jetbrains-mono}`，禁外链字体。 | 反向验证缺省或 `dev / mock` env 执行 `vite build` 必报错；生产占位 env 与 `--mode demo` 可通过；`lint` + `format:check` 零告警。 |
| **WP-0.2 Token 自动化流水线与三维主题防闪烁** | `WP-0.1` | `scripts/generate-tokens.mjs`, `scripts/check-tokens.mjs`, `src/styles/tokens.css`, `src/styles/index.css`, `index.html`, `public/theme-init.js`, `src/store/useThemeStore.ts` | 1. **严禁运行** `.agents/skills/design-system/scripts/`；<br>2. `index.css` 强制使用 `@theme inline`、`@custom-variant dark` 并对齐可变字体族名；<br>3. `tokens.css` 末尾直接生成 `@supports not (backdrop-filter)` 与 `prefers-reduced-transparency`（覆盖 `--ambient-1/2/3`），固化 `--surface-code` / `--focus-ring` 别名；<br>4. `public/theme-init.js` 同步加载、校验 `fortuna.theme.v1` 白名单并写 `<html lang="zh-Hans">`。 | **L1**：`check-tokens` 覆盖零漂移、27 键对称、11 档 `zIndex`、精准零硬编码色值及 L0+L1/L2 RGBA 合成 WCAG AA。<br>**L2**：主题持久化、16 组合切换与损坏 JSON 回退测试。 |
| **WP-0.3 环境变量、HTTP/Error 基座与 8 大 Repository 骨架** | `WP-0.1` | `src/config/env.ts`, `src/api/{types.ts,httpClient.ts,pagination.ts,errors.ts,queryKeys.ts}`, `src/api/repositories/{index,workspace,cluster,application,pipeline,release,governance,observability,workflow}.ts`, `src/api/repositories/mock/*`, `src/mocks/*` | 1. `env.ts` 支持 `/` 同源相对路径，`mock` 模式允许缺省基地址；<br>2. `httpClient.ts` 实现 `401` 单飞刷新锁、`AbortSignal`、`X-Request-Id` 与 `409 CONFLICT` 归一化；<br>3. 组合根使用静态 `import.meta.env.VITE_DATA_SOURCE === 'mock'` 分支以保证生产包 tree-shake 剔除 `src/mocks/**`。 | **L1**：`env.ts` 校验、`ApiError`（含 `409` / 超时 / `requestId`）归一化与并发 `401` 单飞刷新锁单测。 |
| **WP-0.4 作用域 RBAC、Data Router 与 URL 作用域同步** | `WP-0.3` | `src/auth/{permissions.ts,AuthGuard.tsx,Can.tsx}`, `src/store/useAuthStore.ts`, `src/hooks/useScopedSearchParams.ts`, `src/router.tsx` | 1. 强制 `createBrowserRouter` + `<RouterProvider>`（禁 `<BrowserRouter>`）；<br>2. 全量注册路由表（含 `/`、`/login`、`/auth/callback`、`/403`、`*`），未实现首页挂轻量占位页防 `/` 重定向 404；<br>3. `useScopedSearchParams` 原子隔离跨视角参数、`team → project` 级联重置与 `tab` 清筛选。 | **L1**：路由+动作级 RBAC 矩阵单测；`useScopedSearchParams` 隔离/重置/省略默认值单测。<br>**L2**：`AuthGuard` 跳 `/403`、`<Can>` 置灰 + Tooltip 测试。 |
| **WP-0.5 双层 `ErrorBoundary`、Tier-1 原语、`AppShell` 与 `/platform/kit`** | `WP-0.2`, `WP-0.4` | `src/components/layout/{ErrorBoundary.tsx,AppShell.tsx,TopBar.tsx,SideNav.tsx,MobileDock.tsx,CommandPalette.tsx}`, `src/components/ui/*`, `src/store/useLayoutStore.ts`, `src/pages/system/*`, `src/pages/platform/{Kit,OverviewPlaceholder}.tsx`, `src/pages/team/WorkbenchPlaceholder.tsx` | 1. Tier-1 原语落地顺序：`Button` → `Input/Select/Textarea`（默认 `--border-strong`）→ `StatusBadge` → `Card` → `Tooltip`（`z-90`）→ `Skeleton` → `Tabs/SegmentedControl` → `DropdownMenu/Popover`（`z-60`）→ `Sheet`（L1 强玻璃 `440/520px`，`< 640px` 全屏）→ `AlertDialog`（`z-70`）→ `Toast`（`z-80`，最多 3 条 + 移动端抬高避让 Dock）；<br>2. Route/Drawer 级 `ErrorBoundary` 联动 `QueryErrorResetBoundary`；<br>3. 桌面 `64px` 折叠侧栏支持 `:focus-visible` 中文 Tooltip；移动端 `280px` 抽屉收纳上下文/视角/主题/角色快切，Dock 总数 `<= 4` 项；<br>4. `/login`、`/auth/callback` 无 AppShell；`/platform/kit` 预览容器声明三属性且 Radix Portal 隔离。 | **L2**：双层 `ErrorBoundary` 局部容错恢复、Sheet/Dialog 焦点陷阱与 `Escape` 归还、`⌘K` RBAC 过滤与 Mobile Drawer 自动收起测试。 |

### 3.2 Phase 1：核心 MVP（双视角主链路 + 方案 C 泳道编排，Week 2–3）

| 工作包 | 依赖 | 核心模块与交付文件 | 架构与 UX 防坑点 | L1 / L2 测试覆盖 |
| :--- | :--- | :--- | :--- | :--- |
| **WP-1.1 工作流核心引擎与 `zundo` 历史仓库** | `WP-0.3` | `src/core/workflow/{types.ts,validatePipelineIR.ts,argoCompiler.ts,argoCompiler.test.ts}`, `src/store/usePipelineStore.ts` | 1. `validatePipelineIR` 校验重名与空 `Stage` / 空 `Branch`（严禁断开 `prevStageTails` DAG 链）；<br>2. DNS-1123 清洗、`<= 63` 截断与短哈希去重；<br>3. `ApprovalStep` 映射 `suspend.duration`，`secretRef` 映射 `valueFrom.secretKeyRef`，全量使用 `yaml` 库 AST 序列化；<br>4. `usePipelineStore` 仅存设计态 `PipelineIR` 与 `isDirty`，切项目/流水线调用 `reset()`。 | **L1（核心门禁）**：`argoCompiler.test.ts` 全覆盖 DNS-1123、空节点保护、串行/跨 Stage 汇聚、`suspend.duration`、`continueOn/when`、`secretRef`、含冒号/换行恶意命令防注入；`zundo` Undo/Redo 与 `reset()` 单测。 |
| **WP-1.2 Tier-2 复用复合业务组件库** | `WP-0.5` | `src/components/composites/{PageHeader.tsx,KpiCard.tsx,DataTable.tsx,FacetedFilterBar.tsx,ResourceBar.tsx,ConfirmDialog.tsx,DrawerSheet.tsx,MetricChart.tsx,CodeViewer.tsx,EmptyState.tsx,ErrorBanner.tsx}` | 1. `DataTable` 基于 `@tanstack/react-table`，`< 768px` 自动转垂直卡片，长镜像/SHA 单行截断+Tooltip+一键复制；<br>2. `ResourceBar` 固化 `<80% / 80–89% / >=90%` + 图标/文字色觉冗余；<br>3. `ConfirmDialog` 支持三级确认（输入目标名+原因 / 仅填原因 / 轻量回滚）；<br>4. `MetricChart`（Recharts）强制 `connectNulls={false}`；`CodeViewer` 纯 DOM 渲染禁 `dangerouslySetInnerHTML`。 | **L2**：分面筛选与 URL 双向同步、`ConfirmDialog` 三级校验、`ResourceBar` 阈值无障碍属性与 `DataTable` 空/骨架/错误态测试。 |
| **WP-1.3 平台视角 MVP 与 `Web Terminal` 排障闭环** | `WP-1.2` | `src/pages/platform/{OverviewPage.tsx,ClustersPage.tsx}`, `src/api/transports/terminal.ts`, `src/components/composites/WebTerminalDrawer.tsx` | 1. 深链 `?drawer=terminal&cluster=...` 首屏仅渲染待连接态，严禁自动连接 PTY；<br>2. 切 `region` 或离 `/platform/*` 强制 `TerminalTransport.close()`；<br>3. `排空节点` 接入 `<Can permission="cluster:drain">` + 二级强确认 + `AuditLog` 记录。 | **L1**：`TerminalTransport` 状态机/心跳/断链清理单测。<br>**L2**：深链不自动连接断言；筛选降级集群 → 手动连接 → `排空节点` 双确认交互测试。 |
| **WP-1.4 团队视角 MVP 与方案 C 泳道编排器** | `WP-1.1`, `WP-1.2` | `src/pages/team/{WorkbenchPage.tsx,PipelinesPage.tsx,PipelineEditorPage.tsx}`, `src/components/workflow/{SwimlaneCanvas.tsx,StepConfigSheet.tsx,YamlPreviewPane.tsx}` | 1. 编辑页关闭 React Query `refetchOnWindowFocus` 防覆盖草稿；<br>2. `useBlocker` 谓词放行 `?inspect=` / `?view=yaml` / `?drawer=`，仅在路由或 `team/project` 变更时拦截，确认离开后执行 `reset()`；<br>3. `< 1024px` 解除外层 `overflow: hidden` 降维纵向 Stage 栈，`+` 按钮热区 `44×44px`；<br>4. 保存透传 `revision` 与 `Idempotency-Key`。 | **L2**：插入 Stage/串行/并行步骤 → `440px` Sheet 修改 → `⌘Z/⌘⇧Z` → 切 `YAML` 不误弹拦截框 → 切项目/离页精准触发拦截与取消/确认流程测试。 |

### 3.3 Phase 2：运行态闭环、发布回滚与自动化流（Week 4）

| 工作包 | 依赖 | 核心模块与交付文件 | 架构与 UX 防坑点 | L1 / L2 测试覆盖 |
| :--- | :--- | :--- | :--- | :--- |
| **WP-2.1 `LogStreamTransport` 与流水线运行态** | `WP-1.4` | `src/api/transports/logStream.ts`, `src/pages/team/PipelineRunPage.tsx`, `src/components/workflow/{RunGanttChart.tsx,PodLogDrawer.tsx}` | 1. `fetch` + `ReadableStream` 解析跨 chunk SSE；携带 `Last-Event-ID`，首次 `401` 复用单飞刷新锁重试一次，再 `401/403`/`EOF` 终态止连；<br>2. `rAF` / `50–100ms` 批量合帧写入 5,000 行环形缓冲 + `@tanstack/react-virtual` 虚拟滚动（默认不折行+换行开关）；<br>3. 泳道 / 甘特图 / YAML 三视图切换同步 URL `?view=`，零状态丢失。 | **L1**：跨 chunk 解析、5,000 行淘汰、`Last-Event-ID` 续传、`401` 刷新与终态止连单测。<br>**L2**：三视图切换与日志滚动暂停/恢复测试。 |
| **WP-2.2 发布门禁审批、`Canary` 放量与 30s 回滚** | `WP-1.2`, `WP-1.4` | `src/pages/team/{ReleasesPage.tsx,ReleaseDetailPage.tsx}`, `src/components/composites/ApprovalGateCard.tsx` | 1. 审批动作统一走 `ReleaseRepository` 按 `gateId` 提交并携带 `revision`；<br>2. 前端与 Mock/Live 双重执行 SoD（`disallowSelfApproval && currentUser === requester`）；<br>3. `拒绝变更` 必填原因；`409 CONFLICT` 提示冲突并失效刷新；<br>4. 任一灰度态支持轻量确认 30s 回滚。 | **L2（核心门禁）**：批准、拒绝原因必填、SoD 禁自批、`409 CONFLICT` 冲突刷新、`Canary` 放量与 `触发回滚` 全链路交互测试。 |
| **WP-2.3 自动化流模型、`DryRun` 引擎与纵向画布** | `WP-1.2` | `src/core/automation/{types.ts,dryRunEngine.ts}`, `src/pages/team/{WorkflowsPage.tsx,WorkflowEditorPage.tsx}` | 1. 先冻结 `WorkflowNode` 递归判别联合类型与最大深度/无环校验；<br>2. `DryRun` 纯函数仿真零副作用，逐步回放路径与耗时；<br>3. 接入 `useBlocker` 脏守卫与输入区快捷键屏蔽。 | **L1**：条件双分支（是/否命中）、嵌套分支与异常节点路径单测。<br>**L2**：插入条件节点、改参并执行 `试运行` 仿真交互测试。 |

### 3.4 Phase 3：治理完善、OpenAPI 联调与生产发布（Week 5–6）

| 工作包 | 依赖 | 核心模块与交付文件 | 架构与 UX 防坑点 | L1 / L2 / L3 测试覆盖 |
| :--- | :--- | :--- | :--- | :--- |
| **WP-3.1 应用中心与团队设置** | `WP-1.2`, `WP-0.4` | `src/pages/team/{AppsPage.tsx,AppDetailPage.tsx,TeamSettingsPage.tsx}` | 1. Secret 默认脱敏，明文查看受 `app:secret:reveal` 管控、独立拉取并记 `AuditLog`，绝不持久化至 `localStorage` 或长期缓存；<br>2. `/team/settings` 限宽 `max-w-[760px]`，按 `team:member:manage` 区分读写。 | **L2**：Secret 脱敏默认态、无权限置灰、有权限查看并记审计、表单脏离开拦截测试。 |
| **WP-3.2 平台交付、治理与可观测补齐** | `WP-1.2`, `WP-0.4` | `src/pages/platform/{DeliveryPage.tsx,GovernancePage.tsx,ObservabilityPage.tsx,PlatformSettingsPage.tsx}` | 1. 关闭 `OPA` 策略强制输入策略码 + 必填审计原因；<br>2. 可观测性/FinOps 图表强制 `connectNulls={false}` 并联动 16 主题；<br>3. `/platform/governance` 与 `/platform/settings` 严格按 RBAC 矩阵做 `/403` 与只读隔离。 | **L2**：`OPA` 关闭双确认与审计留痕测试；角色访问 `/403` 与只读态验证。 |
| **WP-3.3 OpenAPI 3.1 联调、OIDC 与真实流式适配** | `WP-3.1`, `WP-3.2` | `src/api/types.generated.ts`, `src/api/repositories/live/*`, `src/pages/system/{Login,AuthCallback}.tsx`, `src/api/transports/*`（可选动态 `import('xterm')`） | 1. 核对 `camelCase`、`X-Request-Id`、`ETag` 与 `Idempotency-Key` 后生成 `types.generated.ts`；<br>2. `AuthCallback` 校验同源白名单 `returnTo` 防开放重定向；<br>3. SSE / WS 走 HttpOnly Cookie 或一次性 Ticket，禁 URL 拼 JWT；`xterm.js` 动态按需拆包。 | **L1**：`live` Repository 参数序列化、分页、`409` 透传与 `returnTo` 防开放重定向单测。 |
| **WP-3.4 分包优化、全量精修与生产发布门禁** | `WP-3.3` | `vite.config.ts` (`manualChunks`), 全 12 业务模块 + 系统页 + `/platform/kit` | 1. 手动分包 `vendor-react` / `vendor-radix` / `vendor-tanstack` / `vendor-recharts` + 路由 `React.lazy`；<br>2. 扫描生产 `dist/` 确认 `src/mocks` 零残留、零 `dangerouslySetInnerHTML`；<br>3. 内网构建机 6 步 CI 全绿。 | **L3（全量）**：`1440×900` & `390×844` 全路由验收、Lighthouse A11y `>= 95`、`impeccable` + `unslop`（Polish）终检与容器镜像归档签核。 |

---

## 四、Phase 0 Day-1 脚手架启动清单（Bootstrap Checklist）

### 4.1 环境与锁文件对齐

1. **Node `22 LTS` 对齐**：当前本机检测为 `Node v26.15.0` / `npm 11.21.3`，而 `.nvmrc` 与内网构建机锁定 **`Node 22 LTS`（npm 10.x）**。Day-1 优先安装并切换至 Node 22 生成首版 `package-lock.json`；若暂未切换，须于 Day-1 当天在内网构建机（Node 22）跑通 `npm ci` 验证零原生依赖/锁文件差异。
2. **本地环境变量**：复制 `.env.example` 为 **`.env.development.local`**（切勿命名为 `.env`），防止污染本地生产构建守卫。

### 4.2 标准 `package.json` `engines` 与 `scripts`

```json
{
  "engines": {
    "node": ">=22.0.0",
    "npm": ">=10.0.0"
  },
  "scripts": {
    "dev": "vite",
    "tokens:gen": "node scripts/generate-tokens.mjs",
    "check:tokens": "node scripts/check-tokens.mjs",
    "lint": "eslint .",
    "format": "prettier --write .",
    "format:check": "prettier --check .",
    "test": "vitest run",
    "build": "tsc -b && vite build",
    "build:demo": "tsc -b && vite build --mode demo",
    "verify": "npm run check:tokens && npm run lint && npm run test && npm run build"
  }
}
```

### 4.3 Day-1 初始化顺序与 Skill 调用纪律

1. **查证最新 API**：优先调用 **Context7 MCP** 核对 Tailwind CSS v4（`@theme inline` / `@custom-variant`）、React 19、React Router v7（`createBrowserRouter` / `useBlocker`）、shadcn/ui、Zustand/Zundo 与 ESLint 9 Flat Config 文档。
2. **落盘配置与忽略边界**：初始化 `tsconfig*.json`、`vite.config.ts`、`eslint.config.js`、`.prettierrc`、`.prettierignore`（严格对齐排除 5 项）、`vitest.config.ts`。
3. **跑通 Token 与主题基座**：编写并执行 `scripts/generate-tokens.mjs` + `scripts/check-tokens.mjs`（**严禁运行 `.agents/skills/design-system/scripts/`**），接入 `public/theme-init.js` 与自托管可变字体。
4. **搭建安全与边界骨架**：完成 `env.ts`、`httpClient`、8 大 Repository 接口 + Mock、`AuthGuard` / `Can`、双层 `ErrorBoundary`、`useScopedSearchParams` 与 `AppShell`。
5. **Skill 协作顺序**（遵循 [AGENTS.md](../AGENTS.md) §3）：实现期用 `ui-styling` / `design-system`（仅概念）/ `ui-ux-pro-max`（仅本地 Python 查询） → 阶段末打磨用 `impeccable`（`audit / harden / adapt / polish / critique`）+ `unslop`（**仅 Polish 模式**） → L3 验收用 `chrome-devtools` + `a11y-debugging`。

---

## 五、UX/UI 与无障碍分阶段验收矩阵（L1 / L2 / L3）

| 阶段 | 自动化 / 脚本门禁 | `chrome-devtools` & `a11y-debugging` 实测项 | `impeccable` / `unslop` 复核点 |
| :--- | :--- | :--- | :--- |
| **Phase 0** | `check:tokens`（16 组合、27 键对称、11 档 `zIndex`、合成 WCAG）+ 6 步 CI 全绿 | `/platform/kit` 切遍 16 组合且确认字体为本地自托管（零外链请求）；模拟 `prefers-reduced-transparency`、`prefers-reduced-motion`、`forced-colors`；键盘遍历折叠侧栏 Tooltip、Mobile Drawer Focus Trap 与 Dock `<= 4` 项 | `impeccable: audit` 抽检 4px 栅格、圆角嵌套公式与 `zIndex` 叠层 |
| **Phase 1** | 分层 `AlertDialog`、`ResourceBar` 色觉冗余、`DataTable` 空/骨架/错误态测试通过 | `375 / 768 / 1024 / 1440 / 1920px` 无横向溢出；`< 768px` 表格转卡片、`< 640px` Sheet 全屏；色觉缺陷模拟核验 `ResourceBar`；Recharts `connectNulls={false}`；`a11y-debugging` 表单/弹窗焦点检查 | `impeccable: harden` 校验长镜像名/SHA 截断、骨架屏零抖动与双段式中文报错 |
| **Phase 2** | 脏表单拦截与输入框快捷键屏蔽单测通过 | 桌面 `1440×900` C 类页仅画布内滚动；移动 `390×844` 解除 `overflow: hidden` 且末段不被 Dock 遮挡、`+` 触控热区 `>= 44×44px`；纯键盘遍历泳道并验证 `Escape` 脏拦截；终端/输入框屏蔽全局快捷键 | `impeccable: adapt` 验证 `1024px` 断点衔接与泳道连接线清晰度 |
| **Phase 3** | 全 12 模块 + 系统页 + `/platform/kit` CI 全绿；零 `transition-all` / 零左侧 `3px` 竖条 / 零 `10–11px` 字号扫描 | Performance 录制滚动与抽屉帧率（无嵌套 `backdrop-filter`）；禁用 `backdrop-filter` 实测 `l1NoBlurBg` / `l2NoBlurBg` 可读性；Lighthouse Accessibility `>= 95` 且零 Critical/Serious 违例 | `impeccable: critique + polish` 与 `unslop`（**仅 Polish 模式**）终检 5% 品牌色纪律与中文文案规范 |

---

## 六、研发流程、分支模型与公司内网构建机 CI/CD 流水线

### 6.1 分支模型、提交规范与通用 DoD

- **分支策略**：`main` 受保护（仅允许 Review + 内网 6 步 CI 全绿后 Squash Merge）；特性分支命名 `feat/p<0-3>-<scope>`、`fix/<scope>-<slug>`、`chore/<scope>-<slug>`、`docs/<scope>-<slug>`（单分支周期 2–3 天）。
- **Conventional Commits**：`<type>(<scope>): <imperative summary>`（常用 `type`：`feat / fix / refactor / test / docs / chore / build / perf / style`）。
- **单 PR 通用 DoD**：本地跑通 `npm run format:check` 与 `verify`（生产占位 env 执行 `build`）；逻辑变更附 L1 单测、交互变更附 L2 测试、UI 变更附 L3 双视口自检；无违规导入 `src/mocks/`、无硬编码色值、无 `transition-all`、无外链 CDN。

### 6.2 内网构建机 6 步 CI 流水线参考脚本（CI-only，无强制 Husky）

> **关键隔离**：生产环境变量**仅注入第 6 步**，严禁设为全局作业变量，避免污染第 5 步 `vitest` 测试态。

```bash
#!/usr/bin/env bash
set -euo pipefail

# 0. 校验运行时严格匹配 .nvmrc (Node 22 LTS)
node -e 'const major = Number(process.versions.node.split(".")[0]); if (major !== 22) { console.error("CI must run on Node 22 LTS, got", process.version); process.exit(1); }'

# 1. 锁定依赖安装
npm ci

# 2. 格式检查（忽略 tokens.css / types.generated.ts / prototypes / .agents / docs/archive）
npm run format:check

# 3. Design Tokens 4 项静态门禁（漂移 + 对称/zIndex + 硬编码 + 合成 WCAG）
npm run check:tokens

# 4. ESLint 9 静态与边界检查（react-hooks + jsx-a11y + no-restricted-imports）
npm run lint

# 5. L1/L2 自动化测试（默认/测试态环境）
npm run test

# 6. TypeScript 全量检查 + 生产构建 fail-closed 守卫实测
VITE_DATA_SOURCE=live \
VITE_AUTH_MODE=oidc \
VITE_API_BASE_URL=/api/v1 \
VITE_WS_BASE_URL=/ws/v1 \
npm run build
```

- **反向安全抽检**（建线与修改 `vite.config.ts` 时必跑）：验证缺省 env 或 `VITE_DATA_SOURCE=mock` 执行 `npm run build` 必须非零退出。
- **制品隔离**：Phase 0–2 演示站通过独立 Job 运行 `npm run build:demo` 并部署至隔离预览域；Phase 3 生产站使用真实 `VITE_API_BASE_URL` / `VITE_WS_BASE_URL` 构建不可变容器镜像，支持 30 秒 Tag 回滚。

---

## 七、综合风险登记簿（Risk Register · Top 6）

| 编号 | 风险描述 | 触发信号（Trigger） | 影响 | 缓解与应急预案 |
| :--- | :--- | :--- | :---: | :--- |
| **R1** | 本地 `Node 26 / npm 11` 与构建机 `Node 22 LTS / npm 10` 锁文件及原生二进制漂移 | `npm ci` 报完整性错误或 `@tailwindcss/oxide` / Rollup / esbuild 缺 Linux 二进制 | **高** | Day-1 在 Node 22 生成首版 `package-lock.json` 并于内网构建机验证 `npm ci`；CI 第 0 步强校验主版本 `=== 22`。 |
| **R2** | Go 控制面 OpenAPI 3.1 / SSE / WS PTY 契约延期或字段漂移 | Week 4 末未冻结 Schema，或返回结构/错误码与 `PRODUCT.md` §5 存在差异 | **高** | Week 1 以 `src/api/types.ts` 对齐后端评审签字；业务经 8 大 Repository 与 `transports` 完全解耦，变更仅收口适配层。 |
| **R3** | Tailwind v4 `@theme inline` 级联泄漏、可变字体族名不匹配或合成对比度回归 | `/platform/kit` 预览串色、浏览器未命中自托管字体或暗色玻璃文本 `< 4.5:1` | **中** | `WP-0.2` 优先跑通 `check-tokens` 合成校验、复合选择器与降级块尾部生成；桥接 `'Inter Variable'` / `'JetBrains Mono Variable'`；Portal 传局部容器 ref。 |
| **R4** | `useBlocker` 误拦截同页视图切换或 `zundo` 跨项目脏数据串联 | 点击节点开抽屉/切 YAML 误弹确认框，或 A 项目草稿保存至 B 项目 | **高** | `useBlocker` 谓词严格限定 `pathname` 与 `team / project`；仅在 `proceed()` 回调执行 `reset()`；编辑页禁用 `refetchOnWindowFocus`；以 L2 测试锁定。 |
| **R5** | 生产包误打入 Mock / Dev 免登逻辑或终端深链自动拉起生产 PTY | 线上产物检出 `src/mocks` 或角色切换器；打开分享链接直接建连集群终端 | **高** | 开发环境隔离于 `.env.development.local`；`vite.config.ts` fail-closed 断言 + 静态分支 tree-shake；终端抽屉硬性要求显式点击 `连接终端`。 |
| **R6** | Argo YAML 空节点断链越权、YAML 注入或高频日志 SSE 卡顿/`401` 风暴 | 删除某 Stage 全步骤导致下游越过门禁执行；恶意命令破坏 YAML；实时日志抽屉掉帧 | **高** | `validatePipelineIR` 阻断/透传空节点；`yaml` AST 序列化 + DNS-1123 清洗；`fetch` SSE + `50–100ms` 批量合帧 + 5,000 行环形缓冲 + 虚拟滚动 + `401` 单飞刷新一次。 |
