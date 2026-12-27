# Fortuna Portal — Agent Governance & Project Rules

## 1. Project & Source of Truth

Fortuna Portal maintains a self-contained quartet of authoritative specifications (all cross-links use repository-relative paths):

- **Product & Domain Specification**: `PRODUCT.md` is the single source of truth for product positioning, dual-view IA (`平台视角` / `团队视角`), 8 core domain entities & state machines, separated design-time `PipelineIR` / runtime `PipelineRun`, deterministic `argoproj.io/v1alpha1` compilation rules, split list/editor/system routes, cross-view safety rules, and Phase 0–3 roadmap.
- **Design & Page Layout Specification**: `DESIGN.md` is the single source of truth for visual identity (*Porcelain Optics · 青瓷光学仪器*), L0–L3 Liquid Glass optical hierarchy, WCAG-verified 3D theme rules, CJK typography, 4px spacing grid, 4 page archetypes (`A/B/C/D`), accessibility/browser fallbacks, interaction contracts (`AlertDialog`, dirty guards, Toasts, shortcuts), Chinese-first copy, and motion.
- **Engineering & Security Specification**: `ENGINEERING.md` is the single source of truth for the toolchain (`Node 22 LTS` via `.nvmrc`, `npm`, ESLint 9 Flat Config with `react-hooks`, `jsx-a11y`, `no-restricted-imports`, Prettier), libraries (`@tanstack/react-table`, `@tanstack/react-virtual`, `@tanstack/react-query`, Recharts, `react-hook-form` + `zod`, `yaml`, `@fontsource-variable/inter`, `@fontsource-variable/jetbrains-mono`), Data Router (`createBrowserRouter`), 4-tier state boundaries, `httpClient` + 8 Repositories + `fetch` SSE/WebSocket dual-track transports, Token codegen & composited WCAG gate, security baselines, route+scoped RBAC + SoD, and 3-layer test gates.
- **Design Tokens**: `docs/design-tokens.json` (`v1.1.1`) is the machine-readable source of truth from which `src/styles/tokens.css` is generated via `scripts/generate-tokens.mjs`.
- **Legacy Archive & References**: `docs/archive/` and `prototypes/` are historical references only. Never treat them as authoritative specifications and never import from `prototypes/` into `src/`.

## 2. Tech Stack & Engineering Guardrails

- **Core Stack**: Node `22 LTS` (`.nvmrc`), `npm` (`package-lock.json`), Vite + React 19 + TypeScript (`strict`, `noUncheckedIndexedAccess`) + Tailwind CSS v4 (`@theme inline` + `@custom-variant dark`) + React Router v7 Data Router (`createBrowserRouter`, ban `<BrowserRouter>`) + shadcn/ui (Radix UI) + `lucide-react` + Recharts + `@tanstack/react-table` + `@tanstack/react-virtual` + `@tanstack/react-query` + `react-hook-form` + `zod` + `zustand` / `zundo` + `yaml` + self-hosted `@fontsource-variable/{inter,jetbrains-mono}` (ban external font CDNs) + ESLint 9 Flat Config + Prettier + Vitest + Testing Library.
- **Up-to-date APIs**: Use the Context7 MCP (`resolve-library-id` / `query-docs`) when configuring Tailwind CSS v4, React 19, React Router v7, shadcn/ui, or Zustand/Zundo so no legacy v3 or deprecated APIs slip in.
- **Tailwind v4 & Token Pipeline**: Generate `src/styles/tokens.css` strictly from `docs/design-tokens.json` (never hand-edit; exclude `tokens.css`, `prototypes/`, `.agents/`, `docs/archive/`, `types.generated.ts` in `.prettierignore` & ESLint `ignores`). Use composite selectors (`[data-theme][data-mode]` / `[data-surface][data-mode]`), embed `@supports not (backdrop-filter)` & `@media (prefers-reduced-transparency: reduce)` fallbacks inside `tokens.css`, and bridge variables in `src/styles/index.css` using `@theme inline` and `@custom-variant dark (&:where([data-mode="dark"], [data-mode="dark"] *));`. Keep `fortuna.theme.v1` flat JSON synchronized between external CSP-safe `public/theme-init.js` and `useThemeStore`. Run `npm run check:tokens` to enforce zero drift, surface key symmetry, collision-free `zIndex`, zero hardcoded colors, and L0/L1/L2 RGBA-composited WCAG AA contrast (including `borderStrong`).
- **Security & Fault Isolation**:
  - Default `vite build` (`mode === 'production'`) MUST fail closed unless `VITE_DATA_SOURCE === 'live'`, `VITE_AUTH_MODE === 'oidc'`, and `VITE_API_BASE_URL` is non-empty (local dev uses `.env.development.local`; non-prod demos use `vite build --mode demo`).
  - Validate env vars with `zod` in `src/config/env.ts` (allowing `/` same-origin paths); never put JWTs in SSE/WebSocket URL queries.
  - Strictly forbid `dangerouslySetInnerHTML` for logs, YAML, or terminal output; compile Argo YAML via the `yaml` library (never raw template interpolation).
  - Wrap root and Route/Drawer trees in dual-layer `ErrorBoundary` integrated with `QueryErrorResetBoundary`.
  - Shared links with `?drawer=terminal` MUST NOT auto-connect PTY WebSockets without explicit user click.
- **API, Streaming & Repository Boundaries**: Pages and hooks must never import `src/mocks/` directly (enforced via ESLint `no-restricted-imports`); access data exclusively through the 8 Repositories in `src/api/repositories/` switched by `VITE_DATA_SOURCE=mock|live`. Normalize failures (including `409 CONFLICT`) to `ApiError`. Use `LogStreamTransport` (`fetch` + `ReadableStream` SSE parser — never native `EventSource` — with `Last-Event-ID`, terminal stop on `401/403/EOF`, 5,000-line ring buffer, and virtual list) for `Pod` logs and `TerminalTransport` (WebSocket PTY adapter with heartbeat) for `Web Terminal`.
- **URL Ops State, High-Risk Safety & RBAC**: Manage `region`, `team`, `project`, `tab`, filters, and drawer/view state via `useScopedSearchParams` (view isolation, atomic `project` reset on `team` change, filter reset on `tab` change). Gate routes with `<AuthGuard>` and actions with `<Can permission="..." scope={...}>` (disabled with role Tooltip). Enforce tiered confirmation dialogs for `排空节点`/`关闭 OPA` (type target name + mandatory reason), `拒绝变更` (mandatory reason), `触发回滚` (lightweight confirm), and `disallowSelfApproval: true` SoD on production gates.
- **3D Orthogonal Theme System** (`<html lang="zh-Hans">`, persisted in `fortuna.theme.v1`):
  - `data-theme`: `jade-peach` (default), `enamel-yellow`, `cloisonne-pink`, `purple-celadon`
  - `data-mode`: `light` (default) | `dark`
  - `data-surface`: `liquid` (default, L0–L3 optical hierarchy: L0 elliptical glows over transparent `body`; L1 frosted chrome `0.60/0.62`, strong floats & Sheets `0.74/0.74`, pills `0.54/0.62` with NO nested `backdrop-filter`; L2 cards `0.72/0.68`, tables `0.82/0.78`; L3 opaque `#0C111B` code/terminal/YAML; honor `prefers-reduced-transparency`, `forced-colors`, and `@supports not (backdrop-filter)`) | `crisp` (flat 1px SaaS borders with explicit shadow resets).
- **Typography, Spacing & Craft Floors**:
  - UI font `'Inter', 'Noto Sans SC', ...`, min **`12px`**, no CJK italic, `line-break: strict`; `JetBrains Mono` for technical fields; `tabular-nums` for figures.
  - Strict `4px` grid; zero `3px` left accent bars on rounded cards/toasts/alerts; `2px` `--focus-ring` on `:focus-visible`; `cubic-bezier(0.22, 1, 0.36, 1)` motion (no `transition-all`, no `wfPulseRing`, honor `prefers-reduced-motion`).
  - Simplified Chinese primary + preserved English technical nouns, full-width punctuation, no exclamation marks or emoji icons.
  - `ResourceBar`: `< 80%` → `--primary`, `80%–89%` → `--warn-bar`, `>= 90%` → `--error` (with icon/text redundancy for colorblindness).
- **Scheme C Swimlane Architecture**: Separated design-time `PipelineIR` (`schemaVersion`, `revision`, `TaskStep | ApprovalStep`, `secretRef`) and runtime `PipelineRun`; pure deterministic `compileIRToArgoYAML` (DNS-1123 slugging, empty node guard, serial deps, `prevStageTails`, `suspend.duration`, `valueFrom.secretKeyRef`, `yaml` serializer); `zustand` + `zundo` history reset on project/pipeline switch with `useBlocker` dirty guard.

## 3. Multi-Skill Governance & Conflict Resolution

Thirteen workspace skills are checked into `.agents/skills/`. Follow this strict precedence:

- **Precedence**: `PRODUCT.md`, `DESIGN.md`, `ENGINEERING.md`, `docs/design-tokens.json`, and this `AGENTS.md` override every external skill.
- **Script Conflict Rule**: **Never run `.agents/skills/design-system/scripts/`** (`generate-tokens.cjs` / `validate-tokens.cjs`) in place of the project's own `scripts/generate-tokens.mjs` and `scripts/check-tokens.mjs`.
- **Design & Implementation**: `ui-styling` (shadcn/ui), `design-system` (conceptual 3-layer token guidance only), `ui-ux-pro-max` (local Python queries).
- **Post-Implementation Review & Polish**: `impeccable` (`audit`, `harden`, `adapt`, `polish`, `critique`), `unslop` (**Polish mode only**, respecting CJK & 3D Liquid Glass tokens).
- **Browser & Accessibility QA**: `chrome-devtools` and `a11y-debugging`.
- **Research & Docs**: `deep-research` and `research-visuals`.
- **Off-Scope by Default**: `banner-design`, `slides`, `brand`, `design`, `nano-banana-parallax`, `gemini-frontend-design`.

## 4. Verification & Repository Hygiene

- Always use repository-relative links in Markdown specs (never machine-local `file:///Users/...` paths).
- Run `npm run format:check && npm run verify` after each phase or significant change (once Phase 0 initializes `package.json`); CI runs the same gate via `.github/workflows/ci.yml` (CI-only, no mandatory Husky).
- Keep `PRODUCT.md`, `DESIGN.md`, `ENGINEERING.md`, `AGENTS.md`, `README.md`, `.nvmrc`, `.env.example`, `.github/workflows/ci.yml`, `docs/design-tokens.json`, and `.agents/skills/` committed to Git.
- Do not commit secrets, `.env*` (except `.env.example`), `node_modules/`, `dist/`, `docs/previews/`, `.agents/skills/impeccable/scripts/bin/`, `.impeccable/config.local.json`, or `.agents/hooks.json`.
