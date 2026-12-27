import React, { useState, useEffect, useMemo } from 'react';
import {
  GitBranch,
  Play,
  RotateCcw,
  Check,
  X,
  Plus,
  Clock,
  Terminal,
  Code,
  Layers,
  Sparkles,
  Sun,
  Moon,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  ShieldCheck,
  Copy,
  FileText,
  Cpu,
  ChevronRight,
  Activity,
  Box,
  AlignLeft,
  Trash2,
  Download,
  RefreshCw,
  Loader2,
  Menu,
  Sliders,
} from 'lucide-react';

// ============================================================================
// 1. 3D ORTHOGONAL DESIGN TOKENS (4 套国风色系 × Light/Dark × Crisp/Liquid Glass)
// ============================================================================
const THEMES = [
  { id: 'jade-peach', name: '翠蓝 · 十样锦', short: '翠蓝', swatch: '#418388', accent: '#F6C7B3' },
  { id: 'enamel-yellow', name: '搪磁蓝 · 黄栗留', short: '搪磁蓝', swatch: '#105A87', accent: '#F9D65C' },
  { id: 'cloisonne-pink', name: '景泰蓝 · 水红', short: '景泰蓝', swatch: '#2975A9', accent: '#EEC6CF' },
  { id: 'purple-celadon', name: '牵牛紫 · 瓷绿', short: '牵牛紫', swatch: '#4A214D', accent: '#8BB6A3' },
];

const WORKFLOW_CSS = `
  .wf-root {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Segoe UI', Roboto, sans-serif;
    transition: background-color 0.25s ease, color 0.25s ease;
  }
  .font-mono-num {
    font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    font-variant-numeric: tabular-nums;
  }
  .tabular-nums {
    font-variant-numeric: tabular-nums;
  }

  /* ---- 维度一：明暗模式中性表面 ---- */
  .wf-root[data-mode="light"] {
    --bg-canvas: #F8FAFA;
    --bg-surface: #FFFFFF;
    --bg-subtle: #F4F4F5;
    --bg-hover: rgba(15, 23, 42, 0.04);
    --border: #E4E4E7;
    --text-primary: #18181B;
    --text-muted: #71717A;
    --shadow-card: 0 1px 2px rgba(0, 0, 0, 0.035);
    --shadow-float: 0 14px 36px -10px rgba(15, 23, 42, 0.16);
    --error: #D65A4F;
    --error-soft: #FEF2F2;
    --error-border: #FECACA;
    --error-text: #B91C1C;
    --neutral-soft: #F4F4F5;
    --neutral-border: #E4E4E7;
    --neutral-text: #52525B;
  }

  .wf-root[data-mode="dark"] {
    --bg-canvas: #0B0F17;
    --bg-surface: #121824;
    --bg-subtle: #1A2233;
    --bg-hover: rgba(255, 255, 255, 0.05);
    --border: #243044;
    --text-primary: #F1F5F9;
    --text-muted: #94A3B8;
    --shadow-card: 0 1px 2px rgba(0, 0, 0, 0.3);
    --shadow-float: 0 16px 40px -8px rgba(0, 0, 0, 0.6);
    --error: #F87171;
    --error-soft: rgba(239, 68, 68, 0.15);
    --error-border: rgba(248, 113, 113, 0.35);
    --error-text: #FCA5A5;
    --neutral-soft: #1E293B;
    --neutral-border: #334155;
    --neutral-text: #CBD5E1;
  }

  /* ---- 维度二：4 套国风品牌色系 ---- */
  .wf-root[data-theme="jade-peach"][data-mode="light"] {
    --primary: #418388;
    --primary-fg: #FFFFFF;
    --primary-soft: #EBF3F4;
    --primary-border: #C4DCDF;
    --warn: #F6C7B3;
    --warn-bar: #E59876;
    --warn-soft: #FDF2ED;
    --warn-text: #9A4A2E;
    --success: #2E9E7B;
    --success-soft: #ECFDF5;
    --success-border: #A7F3D0;
    --success-text: #0F766E;
    --ambient-1: rgba(65, 131, 136, 0.24);
    --ambient-2: rgba(246, 199, 179, 0.36);
    --ambient-3: rgba(167, 243, 208, 0.24);
  }
  .wf-root[data-theme="jade-peach"][data-mode="dark"] {
    --primary: #5BA8AE;
    --primary-fg: #081C1E;
    --primary-soft: rgba(91, 168, 174, 0.18);
    --primary-border: rgba(91, 168, 174, 0.42);
    --warn: #F6C7B3;
    --warn-bar: #F0B196;
    --warn-soft: rgba(246, 199, 179, 0.15);
    --warn-text: #F6C7B3;
    --success: #34D399;
    --success-soft: rgba(52, 211, 153, 0.14);
    --success-border: rgba(52, 211, 153, 0.32);
    --success-text: #6EE7B7;
    --ambient-1: rgba(65, 131, 136, 0.36);
    --ambient-2: rgba(246, 199, 179, 0.20);
    --ambient-3: rgba(52, 211, 153, 0.14);
  }

  .wf-root[data-theme="enamel-yellow"][data-mode="light"] {
    --primary: #105A87;
    --primary-fg: #FFFFFF;
    --primary-soft: #E8F1F7;
    --primary-border: #BDD7EB;
    --warn: #F9D65C;
    --warn-bar: #E5B82E;
    --warn-soft: #FEF9E7;
    --warn-text: #8A6100;
    --success: #10B981;
    --success-soft: #ECFDF5;
    --success-border: #A7F3D0;
    --success-text: #047857;
    --ambient-1: rgba(16, 90, 135, 0.22);
    --ambient-2: rgba(249, 214, 92, 0.32);
    --ambient-3: rgba(189, 215, 235, 0.32);
  }
  .wf-root[data-theme="enamel-yellow"][data-mode="dark"] {
    --primary: #3B8CC2;
    --primary-fg: #071926;
    --primary-soft: rgba(59, 140, 194, 0.18);
    --primary-border: rgba(59, 140, 194, 0.42);
    --warn: #F9D65C;
    --warn-bar: #F9D65C;
    --warn-soft: rgba(249, 214, 92, 0.14);
    --warn-text: #FDE047;
    --success: #34D399;
    --success-soft: rgba(52, 211, 153, 0.14);
    --success-border: rgba(52, 211, 153, 0.32);
    --success-text: #6EE7B7;
    --ambient-1: rgba(59, 140, 194, 0.34);
    --ambient-2: rgba(249, 214, 92, 0.18);
    --ambient-3: rgba(16, 90, 135, 0.28);
  }

  .wf-root[data-theme="cloisonne-pink"][data-mode="light"] {
    --primary: #2975A9;
    --primary-fg: #FFFFFF;
    --primary-soft: #EAF3F9;
    --primary-border: #C0DCF0;
    --warn: #EEC6CF;
    --warn-bar: #DF9AA9;
    --warn-soft: #FDF2F5;
    --warn-text: #9A344E;
    --success: #16A34A;
    --success-soft: #F0FDF4;
    --success-border: #BBF7D0;
    --success-text: #15803D;
    --ambient-1: rgba(41, 117, 169, 0.22);
    --ambient-2: rgba(238, 198, 207, 0.40);
    --ambient-3: rgba(192, 220, 240, 0.30);
  }
  .wf-root[data-theme="cloisonne-pink"][data-mode="dark"] {
    --primary: #50A1D8;
    --primary-fg: #081C2B;
    --primary-soft: rgba(80, 161, 216, 0.18);
    --primary-border: rgba(80, 161, 216, 0.42);
    --warn: #EEC6CF;
    --warn-bar: #E8A6B6;
    --warn-soft: rgba(238, 198, 207, 0.14);
    --warn-text: #F5CED7;
    --success: #4ADE80;
    --success-soft: rgba(74, 222, 128, 0.14);
    --success-border: rgba(74, 222, 128, 0.32);
    --success-text: #86EFAC;
    --ambient-1: rgba(80, 161, 216, 0.34);
    --ambient-2: rgba(238, 198, 207, 0.22);
    --ambient-3: rgba(41, 117, 169, 0.26);
  }

  .wf-root[data-theme="purple-celadon"][data-mode="light"] {
    --primary: #4A214D;
    --primary-fg: #FFFFFF;
    --primary-soft: #F4EFF5;
    --primary-border: #DACCE0;
    --warn: #E5A93C;
    --warn-bar: #D49A3A;
    --warn-soft: #FEF8EB;
    --warn-text: #8A5A12;
    --success: #8BB6A3;
    --success-soft: #EEF6F2;
    --success-border: #C2DDD0;
    --success-text: #2F644F;
    --ambient-1: rgba(74, 33, 77, 0.18);
    --ambient-2: rgba(139, 182, 163, 0.36);
    --ambient-3: rgba(218, 204, 224, 0.36);
  }
  .wf-root[data-theme="purple-celadon"][data-mode="dark"] {
    --primary: #B879BD;
    --primary-fg: #1F0B21;
    --primary-soft: rgba(184, 121, 189, 0.18);
    --primary-border: rgba(184, 121, 189, 0.42);
    --warn: #FBBF24;
    --warn-bar: #F59E0B;
    --warn-soft: rgba(245, 158, 11, 0.14);
    --warn-text: #FCD34D;
    --success: #8BB6A3;
    --success-soft: rgba(139, 182, 163, 0.16);
    --success-border: rgba(139, 182, 163, 0.38);
    --success-text: #A7D0BE;
    --ambient-1: rgba(184, 121, 189, 0.30);
    --ambient-2: rgba(139, 182, 163, 0.24);
    --ambient-3: rgba(74, 33, 77, 0.36);
  }

  /* ---- 维度三：Liquid Glass 液态玻璃光学材质 ---- */
  .wf-root[data-surface="liquid"] {
    background-image:
      radial-gradient(at 8% 12%, var(--ambient-1) 0px, transparent 52%),
      radial-gradient(at 92% 16%, var(--ambient-2) 0px, transparent 50%),
      radial-gradient(at 50% 88%, var(--ambient-3) 0px, transparent 55%);
    background-attachment: fixed;
  }

  .wf-root[data-surface="liquid"][data-mode="light"] .wf-glass {
    background-color: rgba(255, 255, 255, 0.58) !important;
    backdrop-filter: blur(22px) saturate(190%);
    -webkit-backdrop-filter: blur(22px) saturate(190%);
    border-color: rgba(255, 255, 255, 0.76) !important;
    box-shadow: 0 8px 28px rgba(15, 23, 42, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.94) !important;
  }
  .wf-root[data-surface="liquid"][data-mode="dark"] .wf-glass {
    background-color: rgba(15, 23, 42, 0.54) !important;
    backdrop-filter: blur(24px) saturate(185%);
    -webkit-backdrop-filter: blur(24px) saturate(185%);
    border-color: rgba(255, 255, 255, 0.12) !important;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.16) !important;
  }

  .wf-root[data-surface="liquid"][data-mode="light"] .wf-glass-card {
    background-color: rgba(255, 255, 255, 0.72) !important;
    backdrop-filter: blur(18px) saturate(180%);
    -webkit-backdrop-filter: blur(18px) saturate(180%);
    border-color: rgba(255, 255, 255, 0.84) !important;
    border-radius: 14px !important;
    box-shadow: 0 6px 24px rgba(15, 23, 42, 0.045), inset 0 1px 0 rgba(255, 255, 255, 0.96), inset 0 -1px 0 rgba(15, 23, 42, 0.03) !important;
  }
  .wf-root[data-surface="liquid"][data-mode="dark"] .wf-glass-card {
    background-color: rgba(18, 25, 40, 0.66) !important;
    backdrop-filter: blur(20px) saturate(180%);
    -webkit-backdrop-filter: blur(20px) saturate(180%);
    border-color: rgba(255, 255, 255, 0.14) !important;
    border-radius: 14px !important;
    box-shadow: 0 10px 28px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.18), inset 0 -1px 0 rgba(255, 255, 255, 0.03) !important;
  }

  .wf-root[data-surface="liquid"][data-mode="light"] .wf-glass-strong {
    background-color: rgba(255, 255, 255, 0.76) !important;
    backdrop-filter: blur(28px) saturate(210%);
    -webkit-backdrop-filter: blur(28px) saturate(210%);
    border-color: rgba(255, 255, 255, 0.88) !important;
    box-shadow: 0 20px 50px rgba(15, 23, 42, 0.15), inset 0 1.5px 0 rgba(255, 255, 255, 0.98) !important;
  }
  .wf-root[data-surface="liquid"][data-mode="dark"] .wf-glass-strong {
    background-color: rgba(15, 23, 42, 0.74) !important;
    backdrop-filter: blur(28px) saturate(200%);
    -webkit-backdrop-filter: blur(28px) saturate(200%);
    border-color: rgba(255, 255, 255, 0.16) !important;
    box-shadow: 0 22px 54px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.22) !important;
  }

  .wf-root[data-surface="liquid"] .wf-glass-pill {
    border-radius: 9999px !important;
    backdrop-filter: blur(14px) saturate(180%);
    -webkit-backdrop-filter: blur(14px) saturate(180%);
  }

  /* Running pulse animation */
  @keyframes wfPulseRing {
    0% { box-shadow: 0 0 0 0 var(--primary-border); }
    70% { box-shadow: 0 0 0 6px transparent; }
    100% { box-shadow: 0 0 0 0 transparent; }
  }
  .wf-running-node {
    animation: wfPulseRing 2s infinite;
  }
  .wf-hover:hover {
    background-color: var(--bg-hover);
  }
`;

// ============================================================================
// 2. INITIAL WORKFLOW DATA (Argo Workflows + Argo CD 完整交付流)
// ============================================================================
const INITIAL_WORKFLOW = {
  id: 'wf-order-release',
  runNumber: '#run-482',
  name: 'order-service-release-v3.2',
  cluster: 'cn-east-1-prod-01',
  namespace: 'prod-commerce',
  source: {
    repo: 'org/order-service',
    branch: 'main',
    sha: '9a8f4c2',
    commitMsg: 'feat(checkout): add idempotency guard for payment retry',
    author: 'Zhang San',
    trigger: 'Git Webhook · Push',
  },
  stages: [
    {
      id: 'stage-build',
      name: 'Build & Verify',
      branches: [
        {
          id: 'br-build',
          steps: [
            {
              id: 'go-build',
              name: 'Go Build & Binary',
              type: 'task',
              image: 'golang:1.22-alpine',
              command: 'CGO_ENABLED=0 go build -ldflags="-s -w" -o bin/order-api ./cmd/server',
              cpu: '1000m',
              mem: '2Gi',
              status: 'succeeded',
              durationSec: 84,
              startOffsetSec: 0,
              badge: '',
              artifacts: ['bin/order-api (18.4 MB)', 'build-metadata.json'],
              logs: [
                '[07:01:02] Cloning org/order-service@9a8f4c2 ... done (1.2s)',
                '[07:01:05] go: downloading github.com/gin-gonic/gin v1.9.1',
                '[07:01:18] go: downloading go.opentelemetry.io/otel v1.24.0',
                '[07:02:14] Compiling 128 packages with Go 1.22.1...',
                '[07:02:26] ✓ Binary built successfully: bin/order-api (18.4 MB)',
              ],
            },
            {
              id: 'kaniko-image',
              name: 'Build & Push Image',
              type: 'task',
              image: 'gcr.io/kaniko-project/executor:v1.21',
              command: 'kaniko --dockerfile=Dockerfile --destination=harbor.internal/commerce/order-api:v3.2.0',
              cpu: '2000m',
              mem: '4Gi',
              status: 'succeeded',
              durationSec: 65,
              startOffsetSec: 84,
              badge: '',
              artifacts: ['harbor.internal/commerce/order-api:v3.2.0', 'digest: sha256:8e41f...92a'],
              logs: [
                '[07:02:27] INFO[0000] Retrieving image manifest gcr.io/distroless/static:nonroot',
                '[07:02:45] INFO[0018] Taking snapshot of full filesystem...',
                '[07:03:18] INFO[0051] Pushing image to harbor.internal/commerce/order-api:v3.2.0',
                '[07:03:32] ✓ Pushed digest sha256:8e41f90c3b2d...92a',
              ],
            },
          ],
        },
        {
          id: 'br-security',
          steps: [
            {
              id: 'unit-test',
              name: 'Unit & Contract Test',
              type: 'task',
              image: 'golang:1.22-alpine',
              command: 'go test -race -coverprofile=coverage.out ./...',
              cpu: '1000m',
              mem: '2Gi',
              status: 'succeeded',
              durationSec: 58,
              startOffsetSec: 0,
              badge: '91.4% Cov',
              artifacts: ['coverage.out', 'junit-report.xml'],
              logs: [
                '[07:01:03] === RUN   TestOrderIdempotencyGuard',
                '[07:01:12] --- PASS: TestOrderIdempotencyGuard (0.14s)',
                '[07:01:49] PASS: 164 tests passed, 0 failed, 0 skipped',
                '[07:02:01] ✓ Total statement coverage: 91.4% (Threshold >= 80%)',
              ],
            },
            {
              id: 'trivy-scan',
              name: 'Trivy SBOM & Scan',
              type: 'task',
              image: 'aquasec/trivy:0.48.0',
              command: 'trivy image --severity MEDIUM,HIGH,CRITICAL --format json order-api:v3.2.0',
              cpu: '500m',
              mem: '1Gi',
              status: 'warning',
              durationSec: 42,
              startOffsetSec: 58,
              badge: '2 Low Vulns',
              artifacts: ['trivy-report.json', 'sbom-spdx.json'],
              logs: [
                '[07:02:02] Downloading Trivy vulnerability DB v2...',
                '[07:02:19] Scanning image layers & Go module dependencies...',
                '[07:02:40] Summary: 0 CRITICAL, 0 HIGH, 0 MEDIUM, 2 LOW',
                '[07:02:44] ⚠ Policy passed with warning: 2 LOW CVEs recorded in SBOM',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'stage-gate',
      name: 'Release Gate',
      branches: [
        {
          id: 'br-approval',
          steps: [
            {
              id: 'prod-approval',
              name: 'Prod Release Approval',
              type: 'approval',
              image: 'platform/approval-gate:v1.4',
              command: 'Require 1 approval from @payments-leads before Production rollout',
              cpu: '100m',
              mem: '128Mi',
              status: 'waiting-approval',
              durationSec: 0,
              startOffsetSec: 149,
              badge: 'Action Required',
              artifacts: ['change-ticket-CHG-4910.md'],
              logs: [
                '[07:03:33] Evaluating OPA release policy for prod-commerce...',
                '[07:03:34] Policy matched: high-tier-service-manual-gate',
                '[07:03:34] Notification sent to Slack #release-approvals & Feishu',
                '[07:03:35] ⏳ Paused: Waiting for manual approval from team lead...',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'stage-deploy',
      name: 'K8s Delivery',
      branches: [
        {
          id: 'br-deploy',
          steps: [
            {
              id: 'argocd-sync',
              name: 'Argo CD Sync',
              type: 'task',
              image: 'quay.io/argoproj/argocd:v2.10',
              command: 'argocd app sync order-service-prod --prune --timeout 180',
              cpu: '500m',
              mem: '512Mi',
              status: 'pending',
              durationSec: 36,
              startOffsetSec: 165,
              badge: '',
              artifacts: ['argocd-diff.patch'],
              logs: [
                '[pending] Waiting for upstream Release Gate approval...',
              ],
            },
            {
              id: 'canary-rollout',
              name: 'Canary Rollout',
              type: 'task',
              image: 'quay.io/argoproj/kubectl-argo-rollouts:v1.6',
              command: 'kubectl argo rollouts promote order-service --steps 10%,50%,100%',
              cpu: '500m',
              mem: '512Mi',
              status: 'pending',
              durationSec: 95,
              startOffsetSec: 201,
              badge: '10% → 50% → 100%',
              artifacts: ['prometheus-canary-metrics.json'],
              logs: [
                '[pending] Waiting for Argo CD Sync to reach Healthy state...',
              ],
            },
          ],
        },
      ],
    },
  ],
};

// ============================================================================
// 3. HELPER: FORMAT DURATION & COMPILE ARGO YAML
// ============================================================================
function formatSec(sec) {
  if (!sec || sec <= 0) return '0s';
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return m > 0 ? `${m}m ${s}s` : `${s}s`;
}

function compileWorkflowYAML(wf) {
  const lines = [
    'apiVersion: argoproj.io/v1alpha1',
    'kind: Workflow',
    'metadata:',
    `  name: ${wf.name}-${wf.runNumber.replace('#', '')}`,
    `  namespace: ${wf.namespace}`,
    '  labels:',
    `    platform.io/cluster: ${wf.cluster}`,
    `    platform.io/commit: "${wf.source.sha}"`,
    'spec:',
    '  entrypoint: release-dag',
    '  templates:',
    '    - name: release-dag',
    '      dag:',
    '        tasks:',
  ];

  let prevStageTails = [];
  const allSteps = [];

  wf.stages.forEach((stage) => {
    const stageTails = [];
    stage.branches.forEach((branch) => {
      let prevId = null;
      branch.steps.forEach((step) => {
        allSteps.push(step);
        const deps = prevId ? [prevId] : prevStageTails;
        lines.push(`          - name: ${step.id}`);
        lines.push(`            template: ${step.type === 'approval' ? 'suspend-gate' : `tpl-${step.id}`}`);
        if (deps.length > 0) {
          lines.push(`            dependencies: [${deps.join(', ')}]`);
        }
        prevId = step.id;
      });
      if (prevId) stageTails.push(prevId);
    });
    prevStageTails = stageTails;
  });

  lines.push('    - name: suspend-gate');
  lines.push('      suspend: {}');

  allSteps
    .filter((s) => s.type !== 'approval')
    .forEach((step) => {
      lines.push(`    - name: tpl-${step.id}`);
      lines.push('      container:');
      lines.push(`        image: ${step.image}`);
      lines.push('        command: [sh, -c]');
      lines.push(`        args: ["${step.command}"]`);
      lines.push('        resources:');
      lines.push('          limits:');
      lines.push(`            cpu: "${step.cpu}"`);
      lines.push(`            memory: "${step.mem}"`);
    });

  return lines.join('\n');
}

// ============================================================================
// 4. REUSABLE UI PRIMITIVES (shadcn/ui + Liquid Glass)
// ============================================================================
function Button({ variant = 'default', size = 'md', icon: Icon, children, onClick, disabled, className = '', title }) {
  const sizes = {
    sm: 'h-8 px-2.5 text-xs gap-1.5',
    md: 'h-9 px-3.5 text-xs gap-1.5',
    icon: 'h-8 w-8 p-0 justify-center',
  };

  let style = {};
  if (variant === 'default') {
    style = { backgroundColor: 'var(--primary)', color: 'var(--primary-fg)', border: '1px solid transparent' };
  } else if (variant === 'secondary') {
    style = { backgroundColor: 'var(--primary-soft)', color: 'var(--primary)', border: '1px solid var(--primary-border)' };
  } else if (variant === 'outline') {
    style = { backgroundColor: 'var(--bg-surface)', color: 'var(--text-primary)', border: '1px solid var(--border)' };
  } else if (variant === 'destructive') {
    style = { backgroundColor: 'var(--error)', color: '#FFFFFF', border: '1px solid transparent' };
  } else if (variant === 'ghost') {
    style = { backgroundColor: 'transparent', color: 'var(--text-muted)', border: '1px solid transparent' };
  }

  return (
    <button
      type="button"
      title={title}
      disabled={disabled}
      onClick={onClick}
      style={style}
      className={`inline-flex items-center font-medium rounded-[7px] transition-all whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed hover:opacity-90 ${sizes[size]} ${className}`}
    >
      {Icon && <Icon className="w-3.5 h-3.5 shrink-0" />}
      {children}
    </button>
  );
}

function StatusBadge({ status, label }) {
  const text =
    label ||
    (status === 'succeeded'
      ? 'Succeeded'
      : status === 'running'
      ? 'Running'
      : status === 'warning'
      ? 'Warning'
      : status === 'waiting-approval'
      ? 'Waiting Approval'
      : status === 'failed'
      ? 'Failed'
      : 'Pending');

  const toneMap = {
    succeeded: { bg: 'var(--success-soft)', border: 'var(--success-border)', text: 'var(--success-text)', dot: 'var(--success)' },
    running: { bg: 'var(--primary-soft)', border: 'var(--primary-border)', text: 'var(--primary)', dot: 'var(--primary)' },
    warning: { bg: 'var(--warn-soft)', border: 'var(--warn)', text: 'var(--warn-text)', dot: 'var(--warn-bar)' },
    'waiting-approval': { bg: 'var(--warn-soft)', border: 'var(--warn)', text: 'var(--warn-text)', dot: 'var(--warn-bar)' },
    failed: { bg: 'var(--error-soft)', border: 'var(--error-border)', text: 'var(--error-text)', dot: 'var(--error)' },
    pending: { bg: 'var(--neutral-soft)', border: 'var(--neutral-border)', text: 'var(--neutral-text)', dot: 'var(--text-muted)' },
  };
  const s = toneMap[status] || toneMap.pending;

  return (
    <span
      className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-medium whitespace-nowrap"
      style={{ backgroundColor: s.bg, border: `1px solid ${s.border}`, color: s.text }}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full shrink-0 ${status === 'running' ? 'animate-pulse' : ''}`}
        style={{ backgroundColor: s.dot }}
      />
      {text}
    </span>
  );
}

function SegmentedControl({ options, value, onChange, className = '' }) {
  return (
    <div
      className={`wf-glass-pill inline-flex items-center p-0.5 rounded-[8px] ${className}`}
      style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border)' }}
    >
      {options.map((opt) => {
        const active = opt.value === value;
        const Icon = opt.icon;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition-all cursor-pointer whitespace-nowrap"
            style={
              active
                ? { backgroundColor: 'var(--primary)', color: 'var(--primary-fg)' }
                : { color: 'var(--text-muted)' }
            }
          >
            {Icon && <Icon className="w-3.5 h-3.5" />}
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

// ============================================================================
// 5. MAIN INTERACTIVE WORKFLOW PROTOTYPE
// ============================================================================
export default function App() {
  // 3D Orthogonal Theme State
  const [themeId, setThemeId] = useState('jade-peach');
  const [colorMode, setColorMode] = useState('light');
  const [surfaceMode, setSurfaceMode] = useState('liquid');

  // Workflow State
  const [workflow, setWorkflow] = useState(INITIAL_WORKFLOW);
  const [viewMode, setViewMode] = useState('swimlane'); // 'swimlane' | 'timeline' | 'yaml'
  const [selectedRef, setSelectedRef] = useState(null); // { stageId, branchId, stepId }
  const [inspectorTab, setInspectorTab] = useState('logs'); // 'logs' | 'config' | 'artifacts'
  const [isSimulating, setIsSimulating] = useState(false);
  const [mobileThemeDrawer, setMobileThemeDrawer] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (message, tone = 'success') => {
    setToast({ message, tone });
    setTimeout(() => setToast(null), 3000);
  };

  // Flatten all steps for stats & timeline
  const allSteps = useMemo(() => {
    const list = [];
    workflow.stages.forEach((st, stIdx) => {
      st.branches.forEach((br) => {
        br.steps.forEach((step) => {
          list.push({ ...step, stageId: st.id, stageName: st.name, stageIdx: stIdx, branchId: br.id });
        });
      });
    });
    return list;
  }, [workflow]);

  // Compute overall workflow status
  const overallStatus = useMemo(() => {
    if (allSteps.some((s) => s.status === 'failed')) return 'failed';
    if (allSteps.some((s) => s.status === 'running')) return 'running';
    if (allSteps.some((s) => s.status === 'waiting-approval')) return 'waiting-approval';
    if (allSteps.every((s) => s.status === 'succeeded' || s.status === 'warning')) return 'succeeded';
    return 'pending';
  }, [allSteps]);

  const completedCount = allSteps.filter((s) => s.status === 'succeeded' || s.status === 'warning').length;
  const totalDuration = useMemo(() => {
    return allSteps.reduce((max, s) => Math.max(max, (s.startOffsetSec || 0) + (s.durationSec || 0)), 180);
  }, [allSteps]);

  const selectedStep = useMemo(() => {
    if (!selectedRef) return null;
    for (const st of workflow.stages) {
      if (st.id !== selectedRef.stageId) continue;
      for (const br of st.branches) {
        if (br.id !== selectedRef.branchId) continue;
        const found = br.steps.find((s) => s.id === selectedRef.stepId);
        if (found) return found;
      }
    }
    return null;
  }, [workflow, selectedRef]);

  const compiledYaml = useMemo(() => compileWorkflowYAML(workflow), [workflow]);

  // Helper to update a specific step by ID
  const updateStepById = (stepId, updater) => {
    setWorkflow((prev) => ({
      ...prev,
      stages: prev.stages.map((st) => ({
        ...st,
        branches: st.branches.map((br) => ({
          ...br,
          steps: br.steps.map((s) => (s.id === stepId ? updater(s) : s)),
        })),
      })),
    }));
  };

  // Interactive Action: Approve or Reject the Manual Release Gate
  const handleGateDecision = (decision) => {
    if (decision === 'reject') {
      updateStepById('prod-approval', (s) => ({
        ...s,
        status: 'failed',
        badge: 'Rejected',
        logs: [...s.logs, '[07:04:12] ✗ Release rejected by @zhangsan. Downstream delivery aborted.'],
      }));
      showToast('Release gate rejected — deployment halted', 'warning');
      return;
    }

    // Approve -> animate Argo CD Sync -> Canary Rollout
    updateStepById('prod-approval', (s) => ({
      ...s,
      status: 'succeeded',
      durationSec: 16,
      badge: 'Approved',
      logs: [...s.logs, '[07:04:10] ✓ Approved by @zhangsan. Resuming Argo Workflows DAG...'],
    }));
    showToast('Gate approved! Triggering Argo CD Sync...');
    setIsSimulating(true);

    setTimeout(() => {
      updateStepById('argocd-sync', (s) => ({
        ...s,
        status: 'running',
        logs: [
          '[07:04:11] Connecting to argocd.platform.internal...',
          '[07:04:14] Syncing Deployment/order-service in prod-commerce (3 manifests changed)...',
        ],
      }));
    }, 350);

    setTimeout(() => {
      updateStepById('argocd-sync', (s) => ({
        ...s,
        status: 'succeeded',
        logs: [
          ...s.logs,
          '[07:04:46] ✓ Application order-service-prod is Synced & Healthy',
        ],
      }));
      updateStepById('canary-rollout', (s) => ({
        ...s,
        status: 'running',
        badge: 'Canary 50%',
        logs: [
          '[07:04:47] Starting Argo Rollouts progressive delivery...',
          '[07:04:55] Step 1/3: Traffic weight 10% -> Error rate 0.00%, P99 42ms (PASS)',
          '[07:05:12] Step 2/3: Traffic weight 50% -> Monitoring Prometheus golden signals...',
        ],
      }));
    }, 2200);

    setTimeout(() => {
      updateStepById('canary-rollout', (s) => ({
        ...s,
        status: 'succeeded',
        badge: '100% Live',
        logs: [
          ...s.logs,
          '[07:06:20] Step 3/3: Promoted 100% traffic to v3.2.0',
          '[07:06:22] ✓ Canary Rollout completed cleanly with zero downtime.',
        ],
      }));
      setIsSimulating(false);
      showToast('Workflow #run-482 completed — v3.2.0 is 100% Live!');
    }, 4500);
  };

  // Interactive Action: Replay full workflow from scratch
  const handleReplayWorkflow = () => {
    setWorkflow(INITIAL_WORKFLOW);
    setSelectedRef(null);
    setIsSimulating(false);
    showToast('Reset workflow to Release Gate checkpoint');
  };

  // Swimlane Editing Actions
  const handleInsertStage = (afterIdx) => {
    const id = `stage-${Date.now().toString().slice(-4)}`;
    const stepId = `task-${Date.now().toString().slice(-4)}`;
    const newStage = {
      id,
      name: `Custom Stage ${workflow.stages.length + 1}`,
      branches: [
        {
          id: `br-${Date.now().toString().slice(-4)}`,
          steps: [
            {
              id: stepId,
              name: 'Smoke Verification',
              type: 'task',
              image: 'curlimages/curl:8.5.0',
              command: 'curl -sf https://api.prod.internal/healthz',
              cpu: '250m',
              mem: '256Mi',
              status: 'pending',
              durationSec: 20,
              startOffsetSec: totalDuration,
              badge: '',
              artifacts: ['smoke-check.log'],
              logs: ['[pending] Ready for execution...'],
            },
          ],
        },
      ],
    };
    setWorkflow((prev) => {
      const next = [...prev.stages];
      next.splice(afterIdx + 1, 0, newStage);
      return { ...prev, stages: next };
    });
    showToast('Inserted new workflow stage');
  };

  const handleAddParallelTask = (stageId) => {
    const ts = Date.now().toString().slice(-4);
    const newBranch = {
      id: `br-${ts}`,
      steps: [
        {
          id: `parallel-${ts}`,
          name: 'License & Policy Check',
          type: 'task',
          image: 'openpolicyagent/conftest:v0.50',
          command: 'conftest test deploy/k8s/*.yaml',
          cpu: '500m',
          mem: '512Mi',
          status: 'pending',
          durationSec: 25,
          startOffsetSec: 20,
          badge: 'OPA Gate',
          artifacts: ['opa-report.json'],
          logs: ['[pending] Ready to evaluate Rego policies...'],
        },
      ],
    };
    setWorkflow((prev) => ({
      ...prev,
      stages: prev.stages.map((st) =>
        st.id === stageId ? { ...st, branches: [...st.branches, newBranch] } : st
      ),
    }));
    showToast('Added parallel workflow branch');
  };

  const handleDeleteSelectedStep = () => {
    if (!selectedRef) return;
    setWorkflow((prev) => ({
      ...prev,
      stages: prev.stages
        .map((st) =>
          st.id !== selectedRef.stageId
            ? st
            : {
                ...st,
                branches: st.branches
                  .map((br) =>
                    br.id !== selectedRef.branchId
                      ? br
                      : { ...br, steps: br.steps.filter((s) => s.id !== selectedRef.stepId) }
                  )
                  .filter((br) => br.steps.length > 0),
              }
        )
        .filter((st) => st.branches.length > 0),
    }));
    setSelectedRef(null);
    showToast('Removed workflow node', 'warning');
  };

  const copyText = (text, label) => {
    try {
      navigator.clipboard?.writeText(text);
    } catch {
      // ignore sandbox clipboard errors
    }
    showToast(label || 'Copied to clipboard');
  };

  // Status icon helper for nodes
  const renderStatusIcon = (status) => {
    if (status === 'succeeded') return <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: 'var(--success)' }} />;
    if (status === 'running') return <Loader2 className="w-4 h-4 shrink-0 animate-spin" style={{ color: 'var(--primary)' }} />;
    if (status === 'warning' || status === 'waiting-approval') {
      return <AlertTriangle className="w-4 h-4 shrink-0" style={{ color: 'var(--warn-bar)' }} />;
    }
    if (status === 'failed') return <XCircle className="w-4 h-4 shrink-0" style={{ color: 'var(--error)' }} />;
    return <Clock className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />;
  };

  return (
    <div
      className={`wf-root min-h-screen flex flex-col overflow-x-hidden ${surfaceMode === 'liquid' ? 'pb-20' : 'pb-14'} lg:pb-0`}
      data-theme={themeId}
      data-mode={colorMode}
      data-surface={surfaceMode}
      style={{ backgroundColor: 'var(--bg-canvas)', color: 'var(--text-primary)' }}
    >
      <style>{WORKFLOW_CSS}</style>

      {/* ==================== TOP HEADER (56px Liquid Glass) ==================== */}
      <header
        className="wf-glass h-14 px-3 sm:px-5 flex items-center justify-between gap-2 sticky top-0 z-30"
        style={{ backgroundColor: 'var(--bg-surface)', borderBottom: '1px solid var(--border)' }}
      >
        {/* Left: Brand & Workflow Name */}
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className="w-7 h-7 rounded-[8px] flex items-center justify-center font-bold text-xs shrink-0 shadow-xs"
            style={{ backgroundColor: 'var(--primary)', color: 'var(--primary-fg)' }}
          >
            WF
          </div>
          <div className="min-w-0">
            <div className="hidden sm:flex items-center gap-1.5 text-[11px]" style={{ color: 'var(--text-muted)' }}>
              <span>Delivery Engine</span>
              <ChevronRight className="w-3 h-3" />
              <span>Workflows</span>
              <ChevronRight className="w-3 h-3" />
              <span className="font-mono-num">{workflow.runNumber}</span>
            </div>
            <div className="flex items-center gap-2">
              <h1 className="text-xs sm:text-sm font-bold font-mono-num truncate">{workflow.name}</h1>
              <div className="hidden md:inline-flex">
                <StatusBadge status={overallStatus} />
              </div>
            </div>
          </div>
        </div>

        {/* Center: View Switcher (Desktop) */}
        <div className="hidden lg:flex items-center">
          <SegmentedControl
            value={viewMode}
            onChange={setViewMode}
            options={[
              { value: 'swimlane', label: 'Swimlane Flow', icon: GitBranch },
              { value: 'timeline', label: 'Timeline', icon: AlignLeft },
              { value: 'yaml', label: 'Argo YAML', icon: Code },
            ]}
          />
        </div>

        {/* Right: Replay + 3D Theme Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <Button
            variant="outline"
            size="sm"
            icon={RotateCcw}
            onClick={handleReplayWorkflow}
            disabled={isSimulating}
            className="hidden sm:inline-flex"
          >
            Reset Run
          </Button>

          {/* 4 Chinese Traditional Palettes (Desktop) */}
          <div
            className="wf-glass-pill hidden md:flex items-center gap-1 p-1 rounded-full"
            style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border)' }}
            title="Switch Brand Palette"
          >
            {THEMES.map((t) => (
              <button
                key={t.id}
                type="button"
                title={t.name}
                onClick={() => setThemeId(t.id)}
                className="w-5 h-5 rounded-full flex items-center justify-center transition-transform cursor-pointer"
                style={{
                  backgroundColor: t.swatch,
                  transform: themeId === t.id ? 'scale(1.12)' : 'scale(0.9)',
                  boxShadow: themeId === t.id ? '0 0 0 2px var(--bg-surface)' : 'none',
                }}
              >
                {themeId === t.id && <Check className="w-3 h-3 text-white" />}
              </button>
            ))}
          </div>

          {/* Liquid Glass Toggle */}
          <button
            type="button"
            onClick={() => setSurfaceMode((s) => (s === 'liquid' ? 'crisp' : 'liquid'))}
            className="wf-glass-pill h-8 px-2.5 rounded-[7px] inline-flex items-center gap-1.5 text-xs font-medium cursor-pointer"
            style={
              surfaceMode === 'liquid'
                ? { backgroundColor: 'var(--primary-soft)', border: '1px solid var(--primary)', color: 'var(--primary)' }
                : { backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border)', color: 'var(--text-muted)' }
            }
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{surfaceMode === 'liquid' ? 'Liquid' : 'Crisp'}</span>
          </button>

          {/* Light / Dark Toggle */}
          <button
            type="button"
            onClick={() => setColorMode((m) => (m === 'light' ? 'dark' : 'light'))}
            className="wf-glass-pill h-8 w-8 rounded-[7px] inline-flex items-center justify-center cursor-pointer wf-hover"
            style={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border)', color: 'var(--text-primary)' }}
          >
            {colorMode === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>

          {/* Mobile Palette Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileThemeDrawer((v) => !v)}
            className="md:hidden h-8 w-8 rounded-[7px] inline-flex items-center justify-center cursor-pointer"
            style={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border)' }}
          >
            <Menu className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Mobile Palette Strip */}
      {mobileThemeDrawer && (
        <div
          className="wf-glass md:hidden px-4 py-3 flex items-center justify-between gap-2 text-xs"
          style={{ backgroundColor: 'var(--bg-surface)', borderBottom: '1px solid var(--border)' }}
        >
          <span style={{ color: 'var(--text-muted)' }}>国风色系</span>
          <div className="flex items-center gap-2">
            {THEMES.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setThemeId(t.id)}
                className="px-2 py-1 rounded-full text-[11px] flex items-center gap-1 cursor-pointer"
                style={{
                  backgroundColor: themeId === t.id ? 'var(--primary-soft)' : 'var(--bg-canvas)',
                  border: themeId === t.id ? '1px solid var(--primary)' : '1px solid var(--border)',
                  color: themeId === t.id ? 'var(--primary)' : 'var(--text-primary)',
                }}
              >
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: t.swatch }} />
                {t.short}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ==================== WORKFLOW RUN TELEMETRY BAR ==================== */}
      <div className="px-4 sm:px-6 pt-4">
        <div
          className="wf-glass-card max-w-[1440px] mx-auto px-4 py-3 rounded-[10px] grid grid-cols-2 lg:grid-cols-5 gap-3 text-xs items-center"
          style={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border)' }}
        >
          <div>
            <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>Execution Status</div>
            <div className="mt-1"><StatusBadge status={overallStatus} /></div>
          </div>
          <div>
            <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>Nodes Progress</div>
            <div className="mt-1 flex items-center gap-2">
              <span className="font-mono-num font-semibold">{completedCount} / {allSteps.length}</span>
              <div className="flex-1 max-w-[90px] h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${Math.round((completedCount / Math.max(1, allSteps.length)) * 100)}%`,
                    backgroundColor: overallStatus === 'failed' ? 'var(--error)' : 'var(--primary)',
                  }}
                />
              </div>
            </div>
          </div>
          <div>
            <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>Target Cluster</div>
            <div className="mt-1 font-mono-num font-medium truncate">{workflow.cluster}</div>
          </div>
          <div>
            <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>Source Commit</div>
            <div className="mt-1 font-mono-num truncate">
              {workflow.source.branch} · <span style={{ color: 'var(--primary)' }}>{workflow.source.sha}</span>
            </div>
          </div>
          <div className="col-span-2 lg:col-span-1 flex items-center lg:justify-end gap-2">
            {overallStatus === 'waiting-approval' ? (
              <Button variant="default" size="sm" icon={ShieldCheck} onClick={() => handleGateDecision('approve')}>
                Approve Gate
              </Button>
            ) : (
              <Button variant="secondary" size="sm" icon={Play} onClick={handleReplayWorkflow} disabled={isSimulating}>
                {isSimulating ? 'Rolling out...' : 'Replay Run'}
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* ==================== MAIN WORKSPACE ==================== */}
      <main className="flex-1 flex flex-col mt-4">
        {viewMode === 'swimlane' && (
          /* SCHEME C: VERTICAL SWIMLANE WORKFLOW CANVAS */
          <div className="flex-1 flex flex-col md:flex-row md:overflow-x-auto border-t" style={{ borderColor: 'var(--border)' }}>
            {/* Column 0: Source Trigger */}
            <section
              className="relative md:min-w-[270px] md:w-[270px] p-5 pb-8 md:pb-6 flex flex-col shrink-0 border-b md:border-b-0 md:border-r"
              style={{ borderColor: 'var(--border)' }}
            >
              <div className="flex items-center gap-2 text-xs font-semibold mb-4">
                <GitBranch className="w-4 h-4" style={{ color: 'var(--primary)' }} />
                <span>Source Trigger</span>
              </div>
              <div
                className="wf-glass-card p-4 rounded-[10px] space-y-2.5"
                style={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border)' }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold truncate">{workflow.source.repo}</span>
                  <StatusBadge status="succeeded" label="Triggered" />
                </div>
                <p className="text-[11px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  {workflow.source.commitMsg}
                </p>
                <div className="flex items-center justify-between text-[11px] pt-2" style={{ borderTop: '1px solid var(--border)', color: 'var(--text-muted)' }}>
                  <span className="font-mono-num">{workflow.source.branch} · {workflow.source.sha}</span>
                  <span>{workflow.source.author}</span>
                </div>
              </div>

              {/* Axis "+" Button */}
              <button
                type="button"
                title="Insert Stage"
                onClick={() => handleInsertStage(-1)}
                className="absolute left-1/2 -translate-x-1/2 -bottom-3 md:left-auto md:translate-x-0 md:bottom-auto md:-right-3 md:top-[92px] z-10 w-6 h-6 rounded-[6px] flex items-center justify-center shadow-sm cursor-pointer hover:scale-110 transition-transform"
                style={{ backgroundColor: 'var(--primary)', color: 'var(--primary-fg)' }}
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </section>

            {/* Dynamic Workflow Stage Columns */}
            {workflow.stages.map((stage, stageIdx) => (
              <section
                key={stage.id}
                className="relative md:min-w-[340px] p-5 pb-8 md:pb-6 flex flex-col shrink-0 border-b md:border-b-0 md:border-r"
                style={{ borderColor: 'var(--border)' }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-xs font-semibold">
                    <span
                      className="font-mono-num px-1.5 py-0.5 rounded text-[11px]"
                      style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)' }}
                    >
                      {String(stageIdx + 1).padStart(2, '0')}
                    </span>
                    <span>{stage.name}</span>
                  </div>
                  <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    {stage.branches.length} {stage.branches.length > 1 ? 'parallel' : 'lane'}
                  </span>
                </div>

                {/* Parallel Branches */}
                <div className="flex flex-col gap-3.5">
                  {stage.branches.map((branch) => (
                    <div key={branch.id} className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-0">
                      {branch.steps.map((step, stepIdx) => {
                        const isSelected = selectedRef?.stepId === step.id;
                        const isGateWaiting = step.type === 'approval' && step.status === 'waiting-approval';
                        return (
                          <React.Fragment key={step.id}>
                            <div
                              onClick={() => {
                                setSelectedRef({ stageId: stage.id, branchId: branch.id, stepId: step.id });
                                setInspectorTab('logs');
                              }}
                              className={`wf-glass-card w-full sm:w-[228px] p-3.5 rounded-[10px] text-left transition-all cursor-pointer shrink-0 ${
                                step.status === 'running' ? 'wf-running-node' : ''
                              }`}
                              style={{
                                backgroundColor: 'var(--bg-surface)',
                                border: isSelected
                                  ? '1.5px solid var(--primary)'
                                  : isGateWaiting
                                  ? '1.5px solid var(--warn-bar)'
                                  : '1px solid var(--border)',
                                boxShadow: isSelected ? '0 0 0 3px var(--primary-soft)' : 'var(--shadow-card)',
                              }}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-1.5 min-w-0">
                                  {renderStatusIcon(step.status)}
                                  <span className="text-xs font-semibold truncate">{step.name}</span>
                                </div>
                                {step.type === 'approval' && (
                                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--warn-bar)' }} />
                                )}
                              </div>

                              <div className="mt-1.5 font-mono-num text-[11px] truncate" style={{ color: 'var(--text-muted)' }}>
                                {step.command}
                              </div>

                              <div className="mt-2.5 flex items-center justify-between gap-2">
                                <span className="inline-flex items-center gap-1 text-[11px] font-mono-num" style={{ color: 'var(--text-muted)' }}>
                                  <Clock className="w-3 h-3" />
                                  {step.status === 'pending' ? 'Queued' : formatSec(step.durationSec)}
                                </span>
                                {step.badge && (
                                  <StatusBadge
                                    status={
                                      step.status === 'warning' || step.status === 'waiting-approval'
                                        ? 'warning'
                                        : step.status === 'running'
                                        ? 'running'
                                        : step.status === 'failed'
                                        ? 'failed'
                                        : 'succeeded'
                                    }
                                    label={step.badge}
                                  />
                                )}
                              </div>

                              {/* Inline Approve / Reject directly on Approval Gate Card */}
                              {isGateWaiting && (
                                <div
                                  className="mt-3 pt-2.5 flex items-center gap-2"
                                  style={{ borderTop: '1px solid var(--border)' }}
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  <Button
                                    size="sm"
                                    variant="default"
                                    className="flex-1 justify-center h-7"
                                    onClick={() => handleGateDecision('approve')}
                                  >
                                    Approve
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    className="flex-1 justify-center h-7"
                                    onClick={() => handleGateDecision('reject')}
                                  >
                                    Reject
                                  </Button>
                                </div>
                              )}
                            </div>

                            {/* Serial Flow Connector */}
                            {stepIdx < branch.steps.length - 1 && (
                              <div className="flex sm:flex-row flex-col items-center justify-center sm:w-8 h-5 sm:h-auto shrink-0">
                                <div
                                  className="sm:w-full w-[1.5px] sm:h-[1.5px] h-full"
                                  style={{
                                    backgroundColor:
                                      step.status === 'succeeded' || step.status === 'warning'
                                        ? 'var(--primary)'
                                        : 'var(--border)',
                                  }}
                                />
                              </div>
                            )}
                          </React.Fragment>
                        );
                      })}
                    </div>
                  ))}

                  {/* Add Parallel Branch Button */}
                  <button
                    type="button"
                    onClick={() => handleAddParallelTask(stage.id)}
                    className="wf-glass mt-1 h-10 w-full rounded-[10px] text-xs font-medium flex items-center justify-center gap-1.5 cursor-pointer wf-hover"
                    style={{
                      border: '1px dashed var(--border)',
                      color: 'var(--text-muted)',
                      backgroundColor: 'var(--bg-surface)',
                    }}
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add Parallel Task
                  </button>
                </div>

                {/* Stage Divider "+" Button */}
                <button
                  type="button"
                  title="Insert Stage"
                  onClick={() => handleInsertStage(stageIdx)}
                  className="absolute left-1/2 -translate-x-1/2 -bottom-3 md:left-auto md:translate-x-0 md:bottom-auto md:-right-3 md:top-[92px] z-10 w-6 h-6 rounded-[6px] flex items-center justify-center shadow-sm cursor-pointer hover:scale-110 transition-transform"
                  style={{ backgroundColor: 'var(--primary)', color: 'var(--primary-fg)' }}
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </section>
            ))}

            {/* Trailing "+ Add Stage" Column */}
            <section className="md:min-w-[230px] p-5 flex flex-col shrink-0">
              <div className="text-xs font-medium mb-4" style={{ color: 'var(--text-muted)' }}>
                + Add Stage
              </div>
              <button
                type="button"
                onClick={() => handleInsertStage(workflow.stages.length - 1)}
                className="wf-glass h-24 rounded-[10px] flex flex-col items-center justify-center gap-1 text-xs cursor-pointer wf-hover"
                style={{
                  border: '1px dashed var(--border)',
                  color: 'var(--text-muted)',
                  backgroundColor: 'var(--bg-surface)',
                }}
              >
                <Plus className="w-4 h-4" />
                <span>Add Post-Deploy Stage</span>
              </button>
            </section>
          </div>
        )}

        {viewMode === 'timeline' && (
          /* GANTT EXECUTION TIMELINE VIEW */
          <div className="px-4 sm:px-6 pb-8 max-w-[1440px] w-full mx-auto">
            <div
              className="wf-glass-card rounded-[12px] overflow-hidden"
              style={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border)' }}
            >
              <div
                className="px-5 py-3.5 flex items-center justify-between text-xs"
                style={{ borderBottom: '1px solid var(--border)' }}
              >
                <span className="font-semibold">Execution Gantt Timeline</span>
                <span className="font-mono-num" style={{ color: 'var(--text-muted)' }}>
                  Total Span: {formatSec(totalDuration)}
                </span>
              </div>
              <div className="divide-y" style={{ borderColor: 'var(--border)' }}>
                {allSteps.map((step) => {
                  const leftPct = Math.min(85, Math.round(((step.startOffsetSec || 0) / totalDuration) * 100));
                  const widthPct = Math.max(8, Math.round(((step.durationSec || 18) / totalDuration) * 100));
                  const barColor =
                    step.status === 'succeeded'
                      ? 'var(--success)'
                      : step.status === 'running'
                      ? 'var(--primary)'
                      : step.status === 'warning' || step.status === 'waiting-approval'
                      ? 'var(--warn-bar)'
                      : step.status === 'failed'
                      ? 'var(--error)'
                      : 'var(--border)';

                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => {
                        setSelectedRef({ stageId: step.stageId, branchId: step.branchId, stepId: step.id });
                        setInspectorTab('logs');
                      }}
                      className="w-full px-5 py-3 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-left wf-hover cursor-pointer"
                    >
                      <div className="sm:w-56 shrink-0 flex items-center gap-2 min-w-0">
                        {renderStatusIcon(step.status)}
                        <div className="min-w-0">
                          <div className="text-xs font-medium truncate">{step.name}</div>
                          <div className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
                            {step.stageName}
                          </div>
                        </div>
                      </div>
                      <div className="flex-1 relative h-6 rounded-[6px] overflow-hidden" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                        <div
                          className={`absolute top-1 bottom-1 rounded-[4px] transition-all duration-500 ${
                            step.status === 'running' ? 'animate-pulse' : ''
                          }`}
                          style={{ left: `${leftPct}%`, width: `${Math.min(100 - leftPct, widthPct)}%`, backgroundColor: barColor }}
                        />
                      </div>
                      <div className="sm:w-28 shrink-0 flex items-center justify-between sm:justify-end gap-2 text-xs">
                        <span className="font-mono-num" style={{ color: 'var(--text-muted)' }}>
                          {formatSec(step.durationSec)}
                        </span>
                        <StatusBadge status={step.status} />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {viewMode === 'yaml' && (
          /* LIVE COMPILED ARGO WORKFLOWS YAML VIEW */
          <div className="px-4 sm:px-6 pb-8 max-w-5xl w-full mx-auto space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs">
                <FileText className="w-4 h-4" style={{ color: 'var(--primary)' }} />
                <span className="font-mono-num font-semibold">{workflow.name}.yaml</span>
                <span style={{ color: 'var(--text-muted)' }}>· Live Argo Workflows Manifest</span>
              </div>
              <Button variant="outline" size="sm" icon={Copy} onClick={() => copyText(compiledYaml, 'Copied Argo YAML')}>
                Copy YAML
              </Button>
            </div>
            <pre
              className="p-4 rounded-[12px] text-xs font-mono-num overflow-x-auto leading-relaxed"
              style={{
                backgroundColor: colorMode === 'dark' ? '#0D131F' : '#18181B',
                color: '#E2E8F0',
                border: '1px solid var(--border)',
              }}
            >
              {compiledYaml}
            </pre>
          </div>
        )}
      </main>

      {/* ==================== MOBILE FLOATING GLASS BOTTOM DOCK (< lg) ==================== */}
      <nav
        className={
          surfaceMode === 'liquid'
            ? 'wf-glass-strong lg:hidden fixed bottom-3 left-3 right-3 h-14 px-2 rounded-2xl flex items-center justify-around z-30 border'
            : 'lg:hidden fixed bottom-0 left-0 right-0 h-14 px-2 flex items-center justify-around z-30'
        }
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderTop: surfaceMode === 'liquid' ? undefined : '1px solid var(--border)',
          borderColor: 'var(--border)',
        }}
      >
        {[
          { id: 'swimlane', label: 'Flow', icon: GitBranch },
          { id: 'timeline', label: 'Timeline', icon: AlignLeft },
          { id: 'yaml', label: 'YAML', icon: Code },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = viewMode === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setViewMode(tab.id)}
              className="flex flex-col items-center justify-center gap-0.5 px-3 py-1 text-[10px] font-medium cursor-pointer"
              style={{ color: active ? 'var(--primary)' : 'var(--text-muted)' }}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
        <button
          type="button"
          onClick={handleReplayWorkflow}
          className="flex flex-col items-center justify-center gap-0.5 px-3 py-1 text-[10px] font-medium cursor-pointer"
          style={{ color: 'var(--text-muted)' }}
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset</span>
        </button>
      </nav>

      {/* ==================== LIQUID GLASS NODE INSPECTOR SHEET ==================== */}
      {selectedStep && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="fixed inset-0 bg-black/35 backdrop-blur-[2px]" onClick={() => setSelectedRef(null)} />
          <div
            className="wf-glass-strong relative z-10 w-full sm:w-[480px] h-full flex flex-col"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderLeft: '1px solid var(--border)',
              boxShadow: 'var(--shadow-float)',
            }}
          >
            {/* Sheet Header */}
            <div className="px-5 py-4 flex items-start justify-between gap-3" style={{ borderBottom: '1px solid var(--border)' }}>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  {renderStatusIcon(selectedStep.status)}
                  <h3 className="text-sm font-semibold truncate">{selectedStep.name}</h3>
                  <StatusBadge status={selectedStep.status} />
                </div>
                <p className="text-[11px] font-mono-num mt-1 truncate" style={{ color: 'var(--text-muted)' }}>
                  {selectedStep.image}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedRef(null)}
                className="p-1.5 rounded-[6px] wf-hover cursor-pointer"
                style={{ color: 'var(--text-muted)' }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Sheet Tabs */}
            <div className="px-5 pt-3 pb-2">
              <SegmentedControl
                value={inspectorTab}
                onChange={setInspectorTab}
                options={[
                  { value: 'logs', label: 'Pod Logs', icon: Terminal },
                  { value: 'config', label: 'Parameters', icon: Sliders },
                  { value: 'artifacts', label: 'Artifacts', icon: Box },
                ]}
              />
            </div>

            {/* Sheet Body */}
            <div className="flex-1 overflow-y-auto px-5 py-3 space-y-4 text-xs">
              {selectedStep.type === 'approval' && selectedStep.status === 'waiting-approval' && (
                <div
                  className="p-3.5 rounded-[10px] space-y-2.5"
                  style={{ backgroundColor: 'var(--warn-soft)', border: '1px solid var(--warn)', color: 'var(--warn-text)' }}
                >
                  <div className="font-semibold flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4" />
                    Manual Release Gate Pending
                  </div>
                  <p className="text-[11px]">
                    Approving this gate will immediately resume Argo CD Sync and progressive Canary Rollout to {workflow.cluster}.
                  </p>
                  <div className="flex items-center gap-2 pt-1">
                    <Button size="sm" variant="default" onClick={() => handleGateDecision('approve')}>
                      Approve & Resume
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleGateDecision('reject')}>
                      Reject
                    </Button>
                  </div>
                </div>
              )}

              {inspectorTab === 'logs' && (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono-num" style={{ color: 'var(--text-muted)' }}>
                      pod/{selectedStep.id}-7f9b2 · container: main
                    </span>
                    <Button
                      variant="outline"
                      size="sm"
                      icon={Copy}
                      onClick={() => copyText(selectedStep.logs.join('\n'), 'Copied pod logs')}
                    >
                      Copy
                    </Button>
                  </div>
                  <div
                    className="rounded-[10px] p-3.5 font-mono-num text-[11px] leading-relaxed space-y-1.5 overflow-x-auto"
                    style={{ backgroundColor: '#0D131F', color: '#E2E8F0', border: '1px solid var(--border)' }}
                  >
                    {selectedStep.logs.map((line, i) => (
                      <div
                        key={i}
                        className={
                          line.includes('✓')
                            ? 'text-emerald-400'
                            : line.includes('⚠') || line.includes('⏳')
                            ? 'text-amber-300'
                            : line.includes('✗')
                            ? 'text-rose-400'
                            : 'text-slate-300'
                        }
                      >
                        {line}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {inspectorTab === 'config' && (
                <div className="space-y-3.5">
                  <div>
                    <label className="block mb-1.5 font-medium" style={{ color: 'var(--text-muted)' }}>Task Name</label>
                    <input
                      value={selectedStep.name}
                      onChange={(e) => updateStepById(selectedStep.id, (s) => ({ ...s, name: e.target.value }))}
                      className="w-full h-9 px-3 rounded-[7px] outline-none"
                      style={{ backgroundColor: 'var(--bg-canvas)', border: '1px solid var(--border)' }}
                    />
                  </div>
                  <div>
                    <label className="block mb-1.5 font-medium" style={{ color: 'var(--text-muted)' }}>Container Image</label>
                    <input
                      value={selectedStep.image}
                      onChange={(e) => updateStepById(selectedStep.id, (s) => ({ ...s, image: e.target.value }))}
                      className="w-full h-9 px-3 rounded-[7px] font-mono-num outline-none"
                      style={{ backgroundColor: 'var(--bg-canvas)', border: '1px solid var(--border)' }}
                    />
                  </div>
                  <div>
                    <label className="block mb-1.5 font-medium" style={{ color: 'var(--text-muted)' }}>Command / Args</label>
                    <textarea
                      rows={3}
                      value={selectedStep.command}
                      onChange={(e) => updateStepById(selectedStep.id, (s) => ({ ...s, command: e.target.value }))}
                      className="w-full p-2.5 rounded-[7px] font-mono-num outline-none resize-none"
                      style={{ backgroundColor: 'var(--bg-canvas)', border: '1px solid var(--border)' }}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block mb-1.5 font-medium" style={{ color: 'var(--text-muted)' }}>CPU Limit</label>
                      <input
                        value={selectedStep.cpu}
                        onChange={(e) => updateStepById(selectedStep.id, (s) => ({ ...s, cpu: e.target.value }))}
                        className="w-full h-9 px-3 rounded-[7px] font-mono-num outline-none"
                        style={{ backgroundColor: 'var(--bg-canvas)', border: '1px solid var(--border)' }}
                      />
                    </div>
                    <div>
                      <label className="block mb-1.5 font-medium" style={{ color: 'var(--text-muted)' }}>Memory Limit</label>
                      <input
                        value={selectedStep.mem}
                        onChange={(e) => updateStepById(selectedStep.id, (s) => ({ ...s, mem: e.target.value }))}
                        className="w-full h-9 px-3 rounded-[7px] font-mono-num outline-none"
                        style={{ backgroundColor: 'var(--bg-canvas)', border: '1px solid var(--border)' }}
                      />
                    </div>
                  </div>
                </div>
              )}

              {inspectorTab === 'artifacts' && (
                <div className="space-y-2.5">
                  <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    Outputs archived in S3 artifact repository for {workflow.runNumber}
                  </div>
                  {(selectedStep.artifacts || []).map((art, i) => (
                    <div
                      key={i}
                      className="p-3 rounded-[8px] flex items-center justify-between gap-2"
                      style={{ backgroundColor: 'var(--bg-canvas)', border: '1px solid var(--border)' }}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <Box className="w-4 h-4 shrink-0" style={{ color: 'var(--primary)' }} />
                        <span className="font-mono-num truncate">{art}</span>
                      </div>
                      <Button variant="outline" size="sm" icon={Download} onClick={() => showToast(`Downloading ${art}`)}>
                        Fetch
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Sheet Footer */}
            <div
              className="px-5 py-3.5 flex items-center justify-between gap-2"
              style={{ borderTop: '1px solid var(--border)' }}
            >
              <Button variant="destructive" size="sm" icon={Trash2} onClick={handleDeleteSelectedStep}>
                Delete Node
              </Button>
              <Button variant="default" size="sm" onClick={() => setSelectedRef(null)}>
                Done
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== TOAST NOTIFICATION ==================== */}
      {toast && (
        <div
          className="wf-glass-strong fixed bottom-20 lg:bottom-5 right-4 z-50 px-3.5 py-2.5 rounded-[10px] text-xs font-medium flex items-center gap-2"
          style={{
            backgroundColor: 'var(--bg-surface)',
            border: '1px solid var(--border)',
            borderLeft: `3px solid ${toast.tone === 'warning' ? 'var(--warn-bar)' : 'var(--success)'}`,
            boxShadow: 'var(--shadow-float)',
          }}
        >
          {toast.tone === 'warning' ? (
            <AlertTriangle className="w-3.5 h-3.5" style={{ color: 'var(--warn-bar)' }} />
          ) : (
            <CheckCircle2 className="w-3.5 h-3.5" style={{ color: 'var(--success)' }} />
          )}
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}