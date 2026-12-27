# Fortuna Portal — Agent Governance & Project Rules

## 1. Project & Source of Truth

- **Authoritative Spec**: `docs/cloud_native_platform_master_spec.md` (v2.0) is the single source of truth for PRD, dual-view information architecture, 3D orthogonal theme tokens, Scheme C pure-DOM swimlane `PipelineIR`, Argo Workflows YAML compiler, and the phased roadmap.
- **Reference Prototypes**: `prototypes/` holds three standalone interactive reference files:
  - `prototypes/CloudNativePlatform.jsx` (Platform/Team dual-view shell, overview, clusters + Web Terminal, workbench, Scheme C swimlane editor, 3D Component Kit)
  - `prototypes/WorkflowOrchestrationPrototype.jsx` (Pipeline run `#run-482`: swimlane status, Gantt timeline, Argo YAML, release gate approval, Pod logs)
  - `prototypes/MinimalWorkflowPrototype.jsx` (Minimalist vertical automation workflow with condition fork & simulation)
- Never import files from `prototypes/` into `src/`. Use them as visual, data-shape, and interaction references when building production TypeScript modules.

## 2. Tech Stack & Engineering Guardrails

- **Core Stack**: Vite + React 19 + TypeScript (`strict`) + Tailwind CSS v4 + shadcn/ui (Radix UI) + `lucide-react` + React Router + `zustand` / `zundo` + Vitest.
- **Up-to-date APIs**: Use the Context7 MCP (`resolve-library-id` / `query-docs`) when configuring Tailwind CSS v4 (CSS-first `@theme`), React 19, shadcn/ui, or Zustand/Zundo so no legacy v3 or deprecated APIs slip in.
- **Zero Hardcoded Colors**: Components must not hardcode hex/rgb/hsl colors. All surfaces, borders, text, shadows, and semantic states MUST reference CSS variables from `src/styles/tokens.css`.
- **3D Orthogonal Theme System** (applied to root via 3 independent data attributes, persisted in `localStorage`):
  - `data-theme`: `jade-peach` (default, 翠蓝 · 十样锦), `enamel-yellow` (搪磁蓝 · 黄栗留), `cloisonne-pink` (景泰蓝 · 水红), `purple-celadon` (牵牛紫 · 瓷绿)
  - `data-mode`: `light` (default) | `dark`
  - `data-surface`: `liquid` (default, Liquid Glass with theme-linked ambient glow & `backdrop-filter`) | `crisp` (flat 1px SaaS borders)
  - Keep dense data tables, logs, YAML, and terminals at high opacity for legibility.
- **Typography & Metrics**:
  - UI copy: `Inter, -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Segoe UI', sans-serif`
  - Technical fields (cluster ID, K8s version, Git SHA, image, YAML, terminal): `JetBrains Mono`
  - Numbers/percentages/durations/counts: `font-variant-numeric: tabular-nums`
  - `ResourceBar` watermarks: `< 80%` → `--primary`, `80%–89%` → `--warn-bar`, `>= 90%` → `--error`.
- **Scheme C Swimlane Architecture**:
  - Persist coordinate-free tree-structured `PipelineIR` (no canvas/SVG graph-layout engines like ReactFlow/X6).
  - Compile deterministically to `argoproj.io/v1alpha1` YAML via pure functions under `src/core/workflow/` backed by Vitest unit tests.
  - Manage undo/redo (`⌘Z` / `⌘⇧Z`) through `zustand` + `zundo`.
- **Responsive Degradation**:
  - Desktop (`>= 1024px`): 56px fixed top header (Platform/Team switcher, dynamic context selector, `⌘K` palette, 3D theme controls), collapsible left sidebar (`228px` → `64px`), and right slide-over Sheets (`400–520px`).
  - Mobile (`< 1024px`): condensed header + drawer menu, floating glass capsule bottom dock (in `liquid` mode), `DataTable` → vertical cards, and horizontal swimlanes → vertical stage stack.

## 3. Multi-Skill Governance & Conflict Resolution

Thirteen workspace skills are checked into `.agents/skills/`. Because several share overlapping UI guidance, follow this strict precedence and division of responsibilities:

- **Precedence**: `docs/cloud_native_platform_master_spec.md` and this `AGENTS.md` override every external skill. No skill may remove or replace the 4 Chinese palettes, Light/Dark mode, Liquid Glass surface option, or the Platform/Team dual-view shell.
- **Design & Implementation**:
  - `ui-styling`: shadcn/ui (Radix + Tailwind CSS) components, accessible dialogs/forms/tables, utility styling.
  - `design-system`: three-layer token structure (`primitive → semantic → component`) and CSS variable organization.
  - `ui-ux-pro-max`: targeted local queries via `python3 .agents/skills/ui-ux-pro-max/scripts/search.py` for UX guidelines, accessibility outcomes, charts, and stack patterns.
- **Post-Implementation Review & Polish**:
  - `impeccable`: `audit`, `harden`, `adapt`, `polish`, `critique` (always honoring *"The brief wins"*).
  - `unslop`: **Polish mode only** — refine spacing rhythm, CJK typography (`references/cjk.md`), icon restraint, alignment, and copy while keeping 3D tokens and Liquid Glass intact.
- **Browser & Accessibility QA**:
  - Use `chrome-devtools` and `a11y-debugging` (global skills) to inspect rendered desktop/mobile viewports, contrast, focus states, and console errors.
- **Research & Docs**:
  - `deep-research` and `research-visuals` when investigating architecture or producing standalone report visuals.
- **Off-Scope by Default** (activate only when explicitly requested by the user):
  - `banner-design`, `slides`, `brand`, `design`, `nano-banana-parallax`, `gemini-frontend-design`.

## 4. Verification & Repository Hygiene

- After completing each phase or significant change, run `npm run build` (and `npm test` / Vitest once configured) and confirm zero TypeScript or bundler errors.
- Keep `.agents/skills/`, `docs/`, `prototypes/`, and `AGENTS.md` committed to Git so the full setup migrates cleanly across development machines.
- Do not commit secrets, `.env*` files, `node_modules/`, `dist/`, downloaded engine binaries (`.agents/skills/impeccable/scripts/bin/`), or local overrides (`.impeccable/config.local.json`).
- Leave `.agents/hooks.json` uninstalled unless explicitly requested; `impeccable` hooks remain opt-in to avoid per-edit overhead.
