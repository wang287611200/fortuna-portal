# Fortuna Portal 前端工程与技术架构规范（ENGINEERING.md）

> **文档权威性**：本文档是 **Fortuna Portal** 自有的前端技术栈选型、状态边界、API 与实时流契约、Token 自动化流水线、安全基线、权限守卫、代码质量与测试验收规范。与 [PRODUCT.md](./PRODUCT.md)（产品、领域实体与路线图）、[DESIGN.md](./DESIGN.md)（视觉、页型布局、文案与无障碍）以及 [design-tokens.json](./docs/design-tokens.json)（设计 Token 源）共同构成项目权威四件套。

---

## 一、运行时与技术栈矩阵

### 1.1 运行时与包管理

- **Node.js**：锁定 `22 LTS`（见 [.nvmrc](./.nvmrc)，`package.json#engines.node >= 22`；兼容更高版本运行时，CI 统一以 `.nvmrc` 为准）。
- **包管理器**：`npm`（锁文件 `package-lock.json` 入库，确保跨开发机零额外包管理器依赖）。
- **可选辅助工具**：Python 3（仅用于本地离线查阅 `.agents/skills/ui-ux-pro-max/scripts/search.py`）。

### 1.2 核心依赖与分工

| 层级 | 选型 | 核心用途与约束 |
| :--- | :--- | :--- |
| **构建与框架** | Vite + React 19 + TypeScript | `strict: true`、`noUncheckedIndexedAccess: true`，路径别名 `@/*` 映射至 `src/*` |
| **样式体系** | Tailwind CSS v4（CSS-first `@theme inline`） | 禁止遗留 `tailwind.config.js` v3 配置；必须搭配 `@custom-variant dark` 绑定 `data-mode="dark"` |
| **路由** | React Router v7（Data Router） | **强制使用 `createBrowserRouter` + `<RouterProvider>`（禁 `<BrowserRouter>`）**，确保 `useBlocker` 正常生效；承载双视角路由树、`React.lazy` 懒加载与 URL SearchParams 同步 |
| **基础 UI 原语** | shadcn/ui（Radix UI）+ `lucide-react` | 统一无障碍原语（焦点陷阱、`Escape` 关闭、ARIA 语义）；图标锁定 `strokeWidth={1.75}`，禁 Emoji |
| **数据可视化** | Recharts | 通过 CSS Variables 直接联动 16 套主题；监控断点强制 `connectNulls={false}` |
| **表格与虚拟滚动** | `@tanstack/react-table` + `@tanstack/react-virtual` | 表格排序/分面筛选/卡片降维；5,000 行 `Pod` 日志采用虚拟滚动防 Liquid Glass 抽屉卡顿 |
| **服务端状态** | `@tanstack/react-query` | 统一缓存、失效、分页、`AbortSignal` 与 `QueryErrorResetBoundary` 联动 |
| **表单与校验** | `react-hook-form` + `zod` | 表单受控校验与 `src/config/env.ts` 启动期环境变量校验 |
| **客户端全局状态** | `zustand` + `zundo` | 托管三维主题、布局偏好、身份/角色与设计态 `PipelineIR` 撤销重做（`⌘Z` / `⌘⇧Z`） |
| **YAML 序列化** | `yaml` | `argoCompiler.ts` 标准 AST 序列化器，严禁手工字符串拼接 `YAML` 防注入 |
| **代码高亮与终端** | 渐进双轨（纯 DOM → 适配器预留） | Phase 0–2 使用纯 DOM 转义渲染（禁 `dangerouslySetInnerHTML`）；Phase 3 通过 `TerminalTransport` / `LogStreamTransport` 平滑接入 `xterm.js` + WebSocket PTY |
| **字体加载** | `@fontsource-variable/inter` + `@fontsource-variable/jetbrains-mono` | **严禁外部 Google Fonts CDN**（保障企业内网与国内网络离线可用）；中文正文优先走系统原生字重字体（含 Linux `Noto Sans CJK SC` / `Source Han Sans SC` 回退） |
| **Lint 与格式化** | ESLint 9 Flat Config + Prettier | 包含 `typescript-eslint`、`eslint-plugin-react-hooks`、`eslint-plugin-jsx-a11y`、`no-restricted-imports` 与 `eslint-config-prettier` |
| **测试体系** | Vitest + Testing Library + `jsdom` | `@testing-library/react` + `@testing-library/user-event` 覆盖单测与关键交互测试 |

---

## 二、四层状态边界、URL 规则与目录规范

### 2.1 状态分层边界

| 状态层 | 承载工具 | 托管内容 | 规范约束 |
| :--- | :--- | :--- | :--- |
| **1. URL SearchParams** | React Router + `useScopedSearchParams` | `region`、`team`、`project`、二级 `tab`、筛选（`status` / `env` / `q` / `sort`）、抽屉与视图态（`drawer` / `cluster` / `inspect` / `view`） | 支持刷新与分享复原排障现场；默认值从 URL 省略 |
| **2. 服务端状态** | `@tanstack/react-query` | 7 大 Repository 数据（列表、详情、运行快照、审计流水） | `src/api/queryKeys.ts` 统一生成 Key；`usePipelineStore` 编辑态初始化时关闭自动 `refetchOnWindowFocus` 覆盖 |
| **3. 客户端全局 / 持久状态** | `zustand`（+ `zundo`） | `useThemeStore`、`usePipelineStore`、`useLayoutStore`、`useAuthStore` | `usePipelineStore` 仅存设计态 `PipelineIR` 与 `isDirty`；切项目/流水线强制 `reset()` |
| **4. 组件局部状态** | React `useState` / `react-hook-form` | 表单编辑态、弹层瞬时开关、临时 hover 高亮 | 禁将服务端数据或可分享筛选条件滞留在局部 `useState` |

### 2.2 URL 作用域清理与安全拉起规则

`src/hooks/useScopedSearchParams.ts` 必须内置以下 4 条原子规则：

1. **跨视角隔离**：`/platform/*` ↔ `/team/*` 切换时自动清理对方专属参数（`region` 与 `team / project` 互斥，并清空 `drawer / cluster / inspect`），记忆上次各视角上下文。
2. **组织级联重置**：切换 `team` 时原子清空不隶属新团队的 `project` 与筛选参数，避免发出错配请求触发 `403 / 404`。
3. **Tab 筛选清空**：切换二级 `tab` 时清空上一 Tab 残留的 `status / env / q / sort`。
4. **终端防自动连接**：打开含 `?drawer=terminal&cluster=...` 的分享链接时，**禁止在首屏渲染阶段自动建立生产 PTY WebSocket 连接**，必须由用户显式点击 `连接终端` 按钮后发起连接。
5. **`useBlocker` 精准谓词**：启用未保存离开拦截时，谓词**仅在 `pathname` 变更或 `team` / `project` 作用域变更时触发**，必须放行同路径 SearchParams 变更（如 `?drawer=config`、`?inspect=...`、`?view=yaml`），防止点击节点或切视图时误弹拦截框。

### 2.3 `public/theme-init.js` 防闪烁（FOUC）与 `useThemeStore` 共享契约

两者必须共享同一持久化契约，严禁使用不一致的 Zustand 默认包裹格式；**防闪烁脚本必须外置为 `public/theme-init.js`（`<script src="/theme-init.js"></script>`），严禁使用内联 `<script>`**，以兼容严格 CSP（`script-src 'self'`）：

- **统一 `localStorage` Key**：`fortuna.theme.v1`
- **统一扁平 JSON 结构**：`{ "theme": "jade-peach", "mode": "light", "surface": "liquid" }`
- **合法枚举白名单**：非法或损坏 JSON 自动回退至默认值（`jade-peach` + `light` + `liquid`），同步写入 `<html lang="zh-Hans">` 的 `data-theme`、`data-mode`、`data-surface`。

### 2.4 双层 `ErrorBoundary` 容错架构

通过 `src/components/layout/ErrorBoundary.tsx` 配合 `@tanstack/react-query` 的 `QueryErrorResetBoundary` 实现两级隔离：

- **App 级**：包裹根应用，防止极端未捕获异常导致整站白屏，提供双段式中文报错与 `重新加载页面`。
- **Route / Drawer 级**：包裹主画布与右侧 `Sheet`，Recharts、泳道或日志异常**绝不击穿 AppShell 顶栏与终端排障入口**，并在路由或作用域变更时自动 reset。

### 2.5 标准工程目录与职责

```text
fortuna-portal/
├── index.html                           # 含 <html lang="zh-Hans"> 与 <script src="/theme-init.js">
├── public/
│   └── theme-init.js                    # 外置同步防闪烁脚本（兼容严格 CSP，读取 fortuna.theme.v1）
├── scripts/
│   ├── generate-tokens.mjs              # 从 docs/design-tokens.json 单向生成 src/styles/tokens.css
│   └── check-tokens.mjs                 # 漂移校验、精准色值扫描、键对称与 RGBA 合成 WCAG 校验
├── src/
│   ├── main.tsx                         # React 19 挂载、env 校验、QueryClient 与 Router
│   ├── App.tsx                          # 路由总控、App 级 ErrorBoundary、AuthGuard、3D ThemeProvider
│   ├── config/
│   │   └── env.ts                       # zod 校验 VITE_DATA_SOURCE/AUTH_MODE/API_BASE_URL/WS_BASE_URL
│   ├── styles/
│   │   ├── tokens.css                   # 自动生成只读文件，禁止手工编辑
│   │   └── index.css                    # @import "tailwindcss" + @custom-variant dark + @theme inline
│   ├── api/
│   │   ├── types.ts                     # Phase 0–2 依据 PRODUCT.md 手写等价实体类型（过渡期契约）
│   │   ├── types.generated.ts           # Phase 3 由 Go 控制面 OpenAPI 3.1 生成的只读类型
│   │   ├── httpClient.ts                # 超时、401 单飞刷新、CSRF/Cookie、X-Request-Id、Idempotency-Key
│   │   ├── pagination.ts                # 统一 PageRequest / PageResult<T> 契约
│   │   ├── errors.ts                    # 统一 ApiError 模型（含 409 CONFLICT）与双段式中文映射
│   │   ├── queryKeys.ts                 # React Query Key 工厂
│   │   ├── repositories/                # 7 大领域 Repository 接口与 mock/live 双实现
│   │   └── transports/                  # LogStreamTransport (SSE) 与 TerminalTransport (WebSocket)
│   ├── auth/
│   │   ├── permissions.ts               # 多租户作用域 RBAC 权限点与角色矩阵
│   │   ├── AuthGuard.tsx                # 路由级权限守卫
│   │   └── Can.tsx                      # 组件级权限控制（支持 scope，无权限禁用 + Tooltip）
│   ├── core/workflow/                   # PipelineIR、validatePipelineIR、argoCompiler 与 Vitest 单测
│   ├── store/                           # useThemeStore、usePipelineStore、useLayoutStore、useAuthStore
│   ├── hooks/useScopedSearchParams.ts   # URL 作用域与筛选同步 Hook
│   ├── components/{ui,layout,composites}/
│   ├── pages/{platform,team,system}/
│   └── mocks/                           # 仅由 api/repositories/mock/* 引用（ESLint 强制拦截）
```

---

## 三、Go 控制面 API 契约、Repository 适配层与实时流

### 3.1 8 大 Repository 适配层与分页/取消契约

业务数据访问统一收口至以下 8 个接口，由 `VITE_DATA_SOURCE=mock | live` 在组合根切换实现（**ESLint `no-restricted-imports` 强制禁止 `src/api/repositories/mock/**` 之外任何文件直接导入 `src/mocks/**`**）：

- `WorkspaceRepository`（顶栏 `Region / Team / Project` 上下文元数据、`/platform/settings` 与 `/team/settings` 配置）
- `ClusterRepository`（集群纳管、`排空节点`、`重连 Argo CD`）
- `ApplicationRepository`（应用列表、环境拓扑、配置与受控密钥查看）
- `PipelineRepository`（`PipelineIR` CRUD、`PipelineRun` 触发与甘特时间轴、`/platform/delivery` 构建队列/`Argo CD` 实例/插件市场 Schema）
- `ReleaseRepository`（发布单、`ApprovalGate` 统一按 `gateId` 承接审批/拒绝、`Canary` 放量、`触发回滚`）
- `GovernanceRepository`（租户配额、`RBAC`、`OPA` 策略、审计日志）
- `ObservabilityRepository`（监控指标、集中日志、告警聚合、`FinOps 成本`）
- `WorkflowRepository`（`WorkflowDefinition` CRUD 与 `DryRun` 仿真）

所有列表接口统一接收 `PageRequest`（`page`、`pageSize`、`sort`、`filters`、`signal?: AbortSignal`）并返回 `PageResult<T>`（`items`、`total`、`page`、`pageSize`）；写操作支持透传 `revision`（乐观锁 `If-Match` / body）与 `Idempotency-Key` 请求头。

### 3.2 `httpClient.ts` 与统一错误模型（`ApiError`）

- `src/api/httpClient.ts` 集中处理：请求超时、Cookie 凭据 / CSRF、**`401` 单飞 Token 刷新锁**（避免并发请求雪崩重登）、提取响应头 `X-Request-Id`、统一 `AbortSignal` 透传。
- 所有异常归一化为 `ApiError`（特别对多人同时审批或保存产生的 **`409 CONFLICT`** 给出“数据已变更，请刷新后重试”提示）：

```typescript
export interface ApiError {
  code: string;         // 如 ARGO_SYNC_TIMEOUT、CONFLICT、UNAUTHORIZED
  status?: number;      // HTTP 状态码
  message: string;      // 具体故障原因（简体中文）
  recoveryHint: string; // 可执行的恢复动作指引
  requestId?: string;   // 链路追踪 ID（JetBrains Mono 展示）
}
```

### 3.3 实时流传输抽象（鉴权、续传、心跳与背压）

- **鉴权铁律**：`oidc` 生产态下 SSE / WebSocket **严禁将 JWT 拼入 URL Query**（防泄漏至代理与网关日志）；统一采用 HttpOnly Cookie + Origin 校验，或先经 HTTPS 获取短期一次性 Ticket。

| 场景 | 协议与接口 | 行为与资源约束 |
| :--- | :--- | :--- |
| **`Pod` 日志与运行事件** | `fetch` + `ReadableStream` SSE 解析 / `LogStreamTransport` | **禁止直接用原生 `EventSource`**（无法读取 `401 / 403` HTTP 状态码与自定义请求头）；支持 `Last-Event-ID` 断点续传、指数退避重连、终态中止（`401` / `403` / `EOF` 停止死循环）；采用 `rAF` / `50–100ms` 批量合帧 + **5,000 行环形缓冲** + **`@tanstack/react-virtual`** 虚拟滚动；暂停/恢复自动滚屏 |
| **`Web Terminal` 交互** | `WebSocket` / `TerminalTransport` | 统一契约：`connect()`、`send(input)`、`resize(cols, rows)`、`onData(cb)`、`onStatusChange(cb)`、`onError(cb)`、`onClose(cb)`、`close()`；内置应用层心跳保活（防 Ingress 60s 静默断链）；Phase 0–2 由纯 DOM 仿真适配器驱动，Phase 3 接入真实 PTY + `xterm.js` |

---

## 四、Design Tokens 单向生成与 Tailwind v4 桥接

### 4.1 单向生成与 Tailwind CSS v4 铁律

```text
docs/design-tokens.json (v1.1.1)
        │  npm run tokens:gen (node scripts/generate-tokens.mjs)
        ▼
src/styles/tokens.css   （只读产物，禁止手改；复合选择器按 modes → themes → surfaces 输出）
        │  @import "tailwindcss";
        │  @custom-variant dark (&:where([data-mode="dark"], [data-mode="dark"] *));
        │  @theme inline { ... }
        ▼
src/styles/index.css
```

- **必须使用 `@theme inline`**：禁止静态 `@theme`，否则 `/platform/kit` 局部多主题并排预览与透明度修饰符（如 `bg-primary/15`）将发生级联失效。
- **复合选择器与局部主题隔离**：`tokens.css` 统一输出 `[data-theme="..."][data-mode="..."]` 与 `[data-surface="..."][data-mode="..."]`；`/platform/kit` 局部预览容器必须同时声明 `data-theme`、`data-mode`、`data-surface` 三属性（避免 `purple-celadon` 的 `--success*` 跨主题泄漏），业务组件优先使用语义 CSS 变量而非 `dark:*` 工具类。
- **显式别名映射**：`generate-tokens.mjs` 显式固化 `semantic.code.surface → --surface-code` 与 `semantic.focus.color → --focus-ring`。
- **对称重置与降级块内建**：`crisp` 模式必须显式输出全部 `*Shadow` / `*Inset` 重置值；`@supports not (backdrop-filter)` 与 `@media (prefers-reduced-transparency: reduce)` 降级块**由 `generate-tokens.mjs` 直接生成至 `tokens.css` 末尾**（引用 `l1NoBlurBg` / `l2NoBlurBg` 同权重覆盖），避免在 `index.css` 手写 `rgba()` 触发 `check:tokens` 拦截。

### 4.2 `npm run check:tokens` 四项自动门禁

1. **零漂移校验**：内存中重新生成并与磁盘 `src/styles/tokens.css` 逐字节比对，差异即阻断。
2. **键集对称与 `zIndex` 唯一性校验**：校验 `liquid`/`crisp` 四组表面块键集严格对称，且 `zIndex` 无碰撞、单调递增。
3. **精准零硬编码色值扫描**：扫描 `src/**/*.{ts,tsx,css}`（排除 `src/styles/tokens.css`、`src/mocks/` 及 SVG `url(#...)` 引用），拦截 `#hex`、`rgb(`、`rgba(`、`hsl(`、`oklch(`。
4. **合成 WCAG 2.1 对比度门禁**：除实底配对外，必须执行 **L0 单峰光晕 + L1/L2 半透明表面 RGBA 合成对比度校验** 与 `warnBar` 对 `bgSubtle` 校验（正文 `>= 4.5:1`，UI `>= 3.0:1`）。

---

## 五、安全基线与多租户 RBAC 权限守卫

### 5.1 前端安全基线

- **生产构建防泄漏断言（fail-closed）**：在 `vite.config.ts` 中，仅当 `command === 'build' && mode === 'production'`（默认 `vite build`）时强制白名单校验：**必须显式满足 `VITE_DATA_SOURCE === 'live' && VITE_AUTH_MODE === 'oidc' && Boolean(VITE_API_BASE_URL)`**，空值或 `dev` / `mock` 一律中止构建；同时通过静态 `import.meta.env.VITE_DATA_SOURCE` 条件分支确保生产包 tree-shake 剔除 `src/mocks/**`。Phase 0–2 演示包显式使用 `vite build --mode demo`（非生产态）。
- **环境变量启动校验**：`src/config/env.ts` 使用 `zod` 校验 `VITE_DATA_SOURCE`、`VITE_AUTH_MODE`、`VITE_API_BASE_URL`、`VITE_WS_BASE_URL`；`VITE_API_BASE_URL` / `VITE_WS_BASE_URL` **允许 `/` 开头的同源相对路径**（适配 K8s Ingress + HttpOnly Cookie），`mock` 模式下允许缺省。
- **XSS 零容忍**：纯 DOM `YAML` 预览、`Pod` 日志与仿真终端**严禁使用 `dangerouslySetInnerHTML`**，一律以 React 文本节点安全渲染。
- **YAML 防注入**：`argoCompiler.ts` 必须使用 `yaml` 库进行 AST 序列化，禁止字符串拼接用户字段。

### 5.2 作用域 RBAC 权限点与职责分离（SoD）

`<Can permission="..." scope={{ team, project, env }}>` 支持多租户作用域判定（无权限时按钮置 `disabled` 并悬浮 Tooltip 说明所需角色）：

| 权限点 | 允许操作 | 典型默认角色 |
| :--- | :--- | :--- |
| `cluster:terminal` | 打开 `Web Terminal` 并执行命令 | `SRE` |
| `cluster:drain` | 执行 `排空节点`、`重连 Argo CD`、`注册集群` | `SRE` |
| `app:secret:reveal` | 明文查看应用 Secret（强制记审计日志） | `SRE`、`Tech Lead` |
| `pipeline:publish` | 编辑方案 C 泳道并 `保存并发布` | `Dev`、`Tech Lead` |
| `workflow:publish` | 发布或停用 `自动化流` | `Dev`、`Tech Lead` |
| `release:approve` | 在 `发布门禁` 执行 `批准发布` / `拒绝变更`（受 `disallowSelfApproval` 约束） | `Tech Lead` |
| `release:rollback` | 执行 `触发回滚` | `SRE`、`Tech Lead` |
| `governance:opa:edit` | 启用或关闭 `OPA` 策略门禁（关闭需双确认 + 原因） | `SRE` |
| `team:member:manage` | 管理团队成员角色与仓库绑定 | `Tech Lead` |
| `platform:settings:edit` | 修改 SSO/OIDC 与全局通知源 | `SRE` |

双模式认证：`VITE_AUTH_MODE=dev`（免登，用户头像内置 `SRE` / `Dev` / `Tech Lead` 角色快切器）；`oidc`（生产对接 Go 控制面 SSO/OIDC）。

### 5.3 视角与路由级 RBAC 访问矩阵

作为 Phase 0 `AuthGuard.tsx`、`⌘K` 检索过滤与 `/403` 的唯一判定依据：

| 路由 / 模块 | `SRE` | `Dev` | `Tech Lead` |
| :--- | :---: | :---: | :---: |
| `/platform/overview`、`/platform/observability` | 读写 / 巡检 | 只读 | 只读 |
| `/platform/clusters`、`/platform/delivery` | 读写（含终端/排空） | 只读（无终端） | 只读（无终端） |
| `/platform/governance` | 读写（含 `OPA` 管控） | `/403` | 只读 |
| `/platform/settings` | 读写 | `/403` | `/403` |
| `/platform/kit` | 访问 | 访问 | 访问 |
| `/team/workbench`、`/team/apps`、`/team/pipelines`、`/team/releases`、`/team/workflows` | 可进入（含秘钥/回滚） | 可进入（按动作授权） | 可进入（含门禁审批） |
| `/team/settings` | 只读 | 只读 | 读写（`team:member:manage`） |

---

## 六、构建、CI 门禁、Scripts 与三层测试

### 6.1 标准 `package.json` 脚本

| 命令 | 执行内容 | 触发时机 |
| :--- | :--- | :--- |
| `npm run dev` | 启动 Vite 开发服务器 | 本地开发 |
| `npm run tokens:gen` | 由 `docs/design-tokens.json` 生成 `src/styles/tokens.css` | 修改 Token 源后 |
| `npm run check:tokens` | 漂移 + 键对称 + 精准零硬编码 + 合成 WCAG 校验 | 本地 / CI |
| `npm run lint` | `eslint .`（含 `react-hooks`、`jsx-a11y`、`no-restricted-imports`） | 本地 / CI |
| `npm run format:check` | `prettier --check .` | CI（建议提交前跑） |
| `npm run test` | `vitest run` | 本地 / CI |
| `npm run build` | `tsc -b && vite build`（含生产禁 `dev/mock` 断言） | 阶段验收 / CI |
| `npm run verify` | 串联 `check:tokens && lint && test && build` | 里程碑合并前必跑 |

### 6.2 CI、忽略清单与分包策略

- **CI-only 门禁**：通过 [.github/workflows/ci.yml](./.github/workflows/ci.yml) 在 `main` 分支 push 与 PR 自动执行（先检测 `package.json` 与 `package-lock.json`，再按 `npm ci` → `format:check` → `check:tokens` → `lint` → `test` → 注入生产占位环境变量的 `build` 分步执行，避免生产变量污染 `vitest`）；本地开发请将 `.env.example` 复制为 **`.env.development.local`**（避免污染本地 `vite build`）。
- **Prettier / ESLint 忽略边界**：Phase 0 必须在 `.prettierignore` 与 `eslint.config.js#ignores` 中显式排除 `prototypes/`、`.agents/`、`docs/archive/`、`src/styles/tokens.css` 与 `src/api/types.generated.ts`，防止格式化工具误改自动生成的 `tokens.css` 触发 `check:tokens` 字节校验失败。
- **分包策略**：路由级 `React.lazy` + 同构 Skeleton `Suspense`；Vite 手动拆分 `vendor-react`、`vendor-radix`、`vendor-tanstack`、`vendor-recharts`。

### 6.3 三层测试与验收门禁

1. **L1 · Vitest 纯逻辑单测**：`argoCompiler`（DNS-1123 清洗、空节点保护、串行/跨 Stage 汇聚、`suspend.duration`、`secretRef`、YAML 转义）、`useScopedSearchParams` 级联与隔离规则、多租户 RBAC 矩阵、`ApiError` 归一化、`LogStreamTransport` 环形缓冲与终态止连、`zundo` 历史回退。
2. **L2 · Testing Library 关键交互测试**：三维主题切换与 `fortuna.theme.v1` 持久化、分面筛选与 URL 双向同步、`发布门禁` 审批/拒绝必填原因/SoD 禁自批/回滚确认、`Sheet` 焦点陷阱与 `Escape` 归还、`ErrorBoundary` 局部容错恢复。
3. **L3 · Chrome DevTools 浏览器与无障碍验收**：桌面（`1440×900`）与移动（`390×844`）双视口零横向溢出、`:focus-visible` `2px` 轮廓、`prefers-reduced-motion` / `prefers-reduced-transparency` 降级与 Console 零报错。
