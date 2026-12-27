# Fortuna Portal

基于 **Go 控制面 + Kubernetes 多集群 + Argo Workflows / Argo CD / Argo Rollouts** 的企业级云原生内部开发者平台（IDP）与持续交付控制台前端。

## 权威规范四件套

开发与评审均以以下 4 份文件为单一事实来源（SSOT），优先级高于外部 Skill 或历史参考文件：

| 文档 | 职责 |
| :--- | :--- |
| [PRODUCT.md](./PRODUCT.md) | 产品定位、双视角 12 大模块、核心领域实体与状态机、`PipelineIR` / `Argo YAML` 契约、路由表与 Phase 0–3 路线图 |
| [DESIGN.md](./DESIGN.md) | 视觉北极星（*Porcelain Optics · 青瓷光学仪器*）、三维正交主题、L0–L3 液态玻璃、CJK 排版、A/B/C/D 四类页型与交互/无障碍规范 |
| [ENGINEERING.md](./ENGINEERING.md) | 技术栈矩阵、四层状态边界、Repository 与 SSE/WebSocket 契约、Token 单向生成与静态门禁、安全基线、RBAC 与三层测试门禁 |
| [docs/design-tokens.json](./docs/design-tokens.json) | 机器可读的设计 Token 源（v1.1.0，全系已通过 L0/L1/L2 RGBA 合成 WCAG 2.1 校验） |

其他说明：

- [AGENTS.md](./AGENTS.md)：AI Agent 协作治理与工程护栏。
- `docs/archive/`：已废弃的历史启动规范归档（仅作溯源，请勿作为实现依据）。
- `prototypes/`：历史交互原型参考目录（详见 [prototypes/README.md](./prototypes/README.md)），禁止导入 `src/`。

## 环境要求

- **Node.js**：`22 LTS`（见 [.nvmrc](./.nvmrc)，兼容 `>= 22`）
- **包管理器**：`npm`（锁文件 `package-lock.json`）
- **可选工具**：Python 3（仅用于本地离线查阅 `.agents/skills/ui-ux-pro-max/scripts/search.py`）

## 环境变量

复制 [.env.example](./.env.example) 为 `.env.local` 按需调整：

| 变量 | 说明 | 默认值 |
| :--- | :--- | :--- |
| `VITE_DATA_SOURCE` | 数据源切换：`mock` / `live` | `mock` |
| `VITE_AUTH_MODE` | 认证模式：`dev`（免登 + 角色快切）/ `oidc` | `dev` |
| `VITE_API_BASE_URL` | Go 控制面 HTTP / SSE 基地址 | `http://localhost:8080/api/v1` |
| `VITE_WS_BASE_URL` | `Web Terminal` WebSocket 基地址 | `ws://localhost:8080/ws/v1` |

> 生产构建（`vite build`）内置安全断言：禁止以 `VITE_AUTH_MODE=dev` 或 `VITE_DATA_SOURCE=mock` 打包上线。

## 标准脚本（Phase 0 脚手架初始化后可用）

```bash
npm ci                 # 安装锁定依赖
npm run dev            # 启动本地开发服务
npm run tokens:gen     # 从 docs/design-tokens.json 生成 src/styles/tokens.css
npm run check:tokens   # 漂移校验 + 零硬编码色值 + 合成对比度 WCAG 校验
npm run lint           # ESLint 9 Flat Config（含 react-hooks 与 jsx-a11y）
npm run format:check   # Prettier 格式校验
npm run test           # Vitest + Testing Library 测试
npm run build          # tsc -b && vite build
npm run verify         # 串联 check:tokens && lint && test && build
```
