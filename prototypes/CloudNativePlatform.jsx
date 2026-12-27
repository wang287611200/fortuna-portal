import React, { useState, useEffect, useMemo } from 'react';
import {
  Globe,
  Server,
  GitBranch,
  Activity,
  Layers,
  Terminal,
  Search,
  Sun,
  Moon,
  Menu,
  X,
  Plus,
  Check,
  ChevronRight,
  RotateCcw,
  RotateCw,
  Code,
  Play,
  Copy,
  Trash2,
  RefreshCw,
  PanelLeft,
  ArrowLeftRight,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  LayoutGrid,
  Cpu,
  Edit2,
  Lock,
  Palette,
  FileText,
  Sparkles,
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

const THEME_CSS = `
  .cndp-root {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Segoe UI', Roboto, sans-serif;
    transition: background-color 0.2s ease, color 0.2s ease;
  }
  .font-mono-num {
    font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    font-variant-numeric: tabular-nums;
  }
  .tabular-nums {
    font-variant-numeric: tabular-nums;
  }

  /* ---- 维度一：明暗模式表面与中性色 ---- */
  .cndp-root[data-mode="light"] {
    --bg-canvas: #F8FAFA;
    --bg-surface: #FFFFFF;
    --bg-subtle: #F4F4F5;
    --bg-hover: #F4F5F6;
    --border: #E4E4E7;
    --text-primary: #18181B;
    --text-muted: #71717A;
    --shadow-card: 0 1px 2px rgba(0, 0, 0, 0.03);
    --shadow-float: 0 10px 30px -10px rgba(0, 0, 0, 0.14);
    --error: #D65A4F;
    --error-soft: #FEF2F2;
    --error-border: #FECACA;
    --error-text: #B91C1C;
    --neutral-soft: #F4F4F5;
    --neutral-border: #E4E4E7;
    --neutral-text: #52525B;
  }

  .cndp-root[data-mode="dark"] {
    --bg-canvas: #0B0F17;
    --bg-surface: #121824;
    --bg-subtle: #1A2233;
    --bg-hover: #1E283B;
    --border: #243044;
    --text-primary: #F1F5F9;
    --text-muted: #94A3B8;
    --shadow-card: 0 1px 2px rgba(0, 0, 0, 0.25);
    --shadow-float: 0 12px 32px -8px rgba(0, 0, 0, 0.55);
    --error: #F87171;
    --error-soft: rgba(239, 68, 68, 0.14);
    --error-border: rgba(248, 113, 113, 0.35);
    --error-text: #FCA5A5;
    --neutral-soft: #1E293B;
    --neutral-border: #334155;
    --neutral-text: #CBD5E1;
  }

  /* ---- 维度二：4 套国风品牌色系 × 明暗适配 ---- */
  /* 1. 翠蓝 · 十样锦 */
  .cndp-root[data-theme="jade-peach"][data-mode="light"] {
    --primary: #418388;
    --primary-hover: #346B70;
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
    --ambient-2: rgba(246, 199, 179, 0.34);
    --ambient-3: rgba(167, 243, 208, 0.22);
  }
  .cndp-root[data-theme="jade-peach"][data-mode="dark"] {
    --primary: #5BA8AE;
    --primary-hover: #6DBBC1;
    --primary-fg: #081C1E;
    --primary-soft: rgba(91, 168, 174, 0.16);
    --primary-border: rgba(91, 168, 174, 0.38);
    --warn: #F6C7B3;
    --warn-bar: #F0B196;
    --warn-soft: rgba(246, 199, 179, 0.14);
    --warn-text: #F6C7B3;
    --success: #34D399;
    --success-soft: rgba(52, 211, 153, 0.14);
    --success-border: rgba(52, 211, 153, 0.32);
    --success-text: #6EE7B7;
    --ambient-1: rgba(65, 131, 136, 0.36);
    --ambient-2: rgba(246, 199, 179, 0.20);
    --ambient-3: rgba(52, 211, 153, 0.14);
  }

  /* 2. 搪磁蓝 · 黄栗留 */
  .cndp-root[data-theme="enamel-yellow"][data-mode="light"] {
    --primary: #105A87;
    --primary-hover: #0C476B;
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
    --ambient-2: rgba(249, 214, 92, 0.30);
    --ambient-3: rgba(189, 215, 235, 0.32);
  }
  .cndp-root[data-theme="enamel-yellow"][data-mode="dark"] {
    --primary: #3B8CC2;
    --primary-hover: #539FD1;
    --primary-fg: #071926;
    --primary-soft: rgba(59, 140, 194, 0.16);
    --primary-border: rgba(59, 140, 194, 0.4);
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

  /* 3. 景泰蓝 · 水红 */
  .cndp-root[data-theme="cloisonne-pink"][data-mode="light"] {
    --primary: #2975A9;
    --primary-hover: #1F5D88;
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
    --ambient-2: rgba(238, 198, 207, 0.38);
    --ambient-3: rgba(192, 220, 240, 0.30);
  }
  .cndp-root[data-theme="cloisonne-pink"][data-mode="dark"] {
    --primary: #50A1D8;
    --primary-hover: #6BB2E3;
    --primary-fg: #081C2B;
    --primary-soft: rgba(80, 161, 216, 0.16);
    --primary-border: rgba(80, 161, 216, 0.4);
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

  /* 4. 牵牛紫 · 瓷绿 */
  .cndp-root[data-theme="purple-celadon"][data-mode="light"] {
    --primary: #4A214D;
    --primary-hover: #38183A;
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
    --ambient-2: rgba(139, 182, 163, 0.34);
    --ambient-3: rgba(218, 204, 224, 0.34);
  }
  .cndp-root[data-theme="purple-celadon"][data-mode="dark"] {
    --primary: #B879BD;
    --primary-hover: #C991CE;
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

  /* ---- 维度三：Liquid Glass（液态玻璃光学材质层） ---- */
  .cndp-root[data-surface="liquid"] {
    background-image:
      radial-gradient(at 8% 12%, var(--ambient-1) 0px, transparent 52%),
      radial-gradient(at 90% 18%, var(--ambient-2) 0px, transparent 50%),
      radial-gradient(at 52% 88%, var(--ambient-3) 0px, transparent 55%);
    background-attachment: fixed;
  }

  .cndp-root[data-surface="liquid"][data-mode="light"] .cndp-glass {
    background-color: rgba(255, 255, 255, 0.56) !important;
    backdrop-filter: blur(22px) saturate(190%);
    -webkit-backdrop-filter: blur(22px) saturate(190%);
    border-color: rgba(255, 255, 255, 0.72) !important;
    box-shadow: 0 8px 30px rgba(15, 23, 42, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.92) !important;
  }
  .cndp-root[data-surface="liquid"][data-mode="dark"] .cndp-glass {
    background-color: rgba(15, 23, 42, 0.52) !important;
    backdrop-filter: blur(24px) saturate(185%);
    -webkit-backdrop-filter: blur(24px) saturate(185%);
    border-color: rgba(255, 255, 255, 0.12) !important;
    box-shadow: 0 10px 32px rgba(0, 0, 0, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.16) !important;
  }

  .cndp-root[data-surface="liquid"][data-mode="light"] .cndp-glass-card {
    background-color: rgba(255, 255, 255, 0.70) !important;
    backdrop-filter: blur(18px) saturate(175%);
    -webkit-backdrop-filter: blur(18px) saturate(175%);
    border-color: rgba(255, 255, 255, 0.80) !important;
    border-radius: 14px !important;
    box-shadow: 0 6px 24px rgba(15, 23, 42, 0.045), inset 0 1px 0 rgba(255, 255, 255, 0.95), inset 0 -1px 0 rgba(15, 23, 42, 0.03) !important;
  }
  .cndp-root[data-surface="liquid"][data-mode="dark"] .cndp-glass-card {
    background-color: rgba(18, 25, 40, 0.64) !important;
    backdrop-filter: blur(20px) saturate(175%);
    -webkit-backdrop-filter: blur(20px) saturate(175%);
    border-color: rgba(255, 255, 255, 0.13) !important;
    border-radius: 14px !important;
    box-shadow: 0 10px 28px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.16), inset 0 -1px 0 rgba(255, 255, 255, 0.03) !important;
  }

  .cndp-root[data-surface="liquid"][data-mode="light"] .cndp-glass-strong {
    background-color: rgba(255, 255, 255, 0.74) !important;
    backdrop-filter: blur(28px) saturate(210%);
    -webkit-backdrop-filter: blur(28px) saturate(210%);
    border-color: rgba(255, 255, 255, 0.86) !important;
    box-shadow: 0 18px 48px rgba(15, 23, 42, 0.14), inset 0 1.5px 0 rgba(255, 255, 255, 0.98) !important;
  }
  .cndp-root[data-surface="liquid"][data-mode="dark"] .cndp-glass-strong {
    background-color: rgba(15, 23, 42, 0.72) !important;
    backdrop-filter: blur(28px) saturate(200%);
    -webkit-backdrop-filter: blur(28px) saturate(200%);
    border-color: rgba(255, 255, 255, 0.16) !important;
    box-shadow: 0 20px 52px rgba(0, 0, 0, 0.58), inset 0 1px 0 rgba(255, 255, 255, 0.22) !important;
  }

  .cndp-root[data-surface="liquid"] .cndp-glass-pill {
    border-radius: 9999px !important;
    backdrop-filter: blur(14px) saturate(180%);
    -webkit-backdrop-filter: blur(14px) saturate(180%);
  }
  .cndp-root[data-surface="liquid"][data-mode="light"] .cndp-glass-pill {
    background-color: rgba(255, 255, 255, 0.54) !important;
    border-color: rgba(255, 255, 255, 0.78) !important;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.9);
  }
  .cndp-root[data-surface="liquid"][data-mode="dark"] .cndp-glass-pill {
    background-color: rgba(30, 41, 59, 0.52) !important;
    border-color: rgba(255, 255, 255, 0.14) !important;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14);
  }

  .cndp-row:hover {
    background-color: var(--bg-hover);
  }
`;

// ============================================================================
// 2. INITIAL DOMAIN DATA (平台视角 & 团队视角 & 方案 C 流水线 IR)
// ============================================================================
const INITIAL_CLUSTERS = [
  { id: 'cl-01-sh', name: 'cn-east-1-prod-01', region: 'cn-east-1', version: 'v1.28.4', nodes: 64, pods: 1280, cpu: 76, mem: 68, status: 'Ready', argocd: 'Connected' },
  { id: 'cl-02-bj', name: 'cn-north-1-stage-02', region: 'cn-north-1', version: 'v1.27.8', nodes: 32, pods: 640, cpu: 62, mem: 55, status: 'Ready', argocd: 'Connected' },
  { id: 'cl-03-or', name: 'us-west-2-prod-01', region: 'us-west-2', version: 'v1.28.2', nodes: 48, pods: 960, cpu: 81, mem: 72, status: 'Ready', argocd: 'Connected' },
  { id: 'cl-04-fra', name: 'eu-central-1-prod-01', region: 'eu-central-1', version: 'v1.27.6', nodes: 40, pods: 800, cpu: 92, mem: 84, status: 'Degraded', argocd: 'Syncing' },
  { id: 'cl-05-sh', name: 'cn-east-1-dev-03', region: 'cn-east-1', version: 'v1.28.4', nodes: 16, pods: 320, cpu: 45, mem: 38, status: 'Ready', argocd: 'Connected' },
];

const REGIONAL_CAPACITY = [
  { region: 'cn-east-1', clusters: 8, cpu: 76, mem: 68, status: 'Active' },
  { region: 'cn-north-1', clusters: 6, cpu: 62, mem: 55, status: 'Active' },
  { region: 'us-west-2', clusters: 5, cpu: 81, mem: 72, status: 'Active' },
  { region: 'eu-central-1', clusters: 5, cpu: 92, mem: 84, status: 'Degraded' },
];

const INITIAL_RELEASES = [
  { id: 'rel-frontend-v2.4', app: 'web-frontend', region: 'cn-east-1', status: 'Succeeded', time: '12m ago', actor: 'Li Si', sha: '9a8f4c2' },
  { id: 'rel-auth-v1.12', app: 'auth-service', region: 'us-west-2', status: 'Running', time: '24m ago', actor: 'Zhang San', sha: '3d71e0a' },
  { id: 'rel-payment-v3.1', app: 'payment-gateway', region: 'eu-central-1', status: 'Pending Approval', time: '45m ago', actor: 'Wang Wu', sha: '7c20b1f' },
  { id: 'rel-data-sync-v0.8', app: 'data-pipeline', region: 'cn-north-1', status: 'Succeeded', time: '1h ago', actor: 'Zhao Liu', sha: '1e9a884' },
];

const INITIAL_APPS = [
  { id: 'app-1', name: 'order-api', dev: 'v2.14.0', devStatus: 'Ready', stage: 'v2.13.8', stageStatus: 'Running', prod: 'v2.13.2', prodStatus: 'Ready', sla: '99.9%' },
  { id: 'app-2', name: 'payment-service', dev: 'v3.1.2', devStatus: 'Ready', stage: 'v3.1.1', stageStatus: 'Pending Approval', prod: 'v3.0.8', prodStatus: 'Ready', sla: '100%' },
  { id: 'app-3', name: 'cart-service', dev: 'v1.8.4', devStatus: 'Ready', stage: 'v1.8.4', stageStatus: 'Ready', prod: 'v1.8.3', prodStatus: 'Ready', sla: '99.8%' },
  { id: 'app-4', name: 'inventory-worker', dev: 'v0.9.1', devStatus: 'Ready', stage: 'v0.9.0', stageStatus: 'Failed', prod: 'v0.8.9', prodStatus: 'Ready', sla: '98.4%' },
];

const INITIAL_APPROVALS = [
  { id: 'apr-1', release: 'rel-payment-v3.1.1', appId: 'app-2', target: 'eu-central-1-prod', requester: 'Zhang San', time: '12m ago' },
  { id: 'apr-2', release: 'rel-order-v2.14.0', appId: 'app-1', target: 'cn-east-1-prod', requester: 'Li Si', time: '28m ago' },
];

const PLUGIN_OPTIONS = [
  { key: 'go-build', label: 'Go Build', image: 'golang:1.22-alpine', command: 'go build -v -o bin/app ./cmd/server' },
  { key: 'kaniko-image', label: 'Container Image (Kaniko)', image: 'gcr.io/kaniko-project/executor:v1.21', command: 'kaniko --dockerfile=Dockerfile --destination=registry/app' },
  { key: 'unit-test', label: 'Unit Test', image: 'golang:1.22-alpine', command: 'go test -race -cover ./...' },
  { key: 'trivy-scan', label: 'Trivy Vulnerability Scan', image: 'aquasec/trivy:0.48.0', command: 'trivy image --severity MEDIUM,HIGH,CRITICAL registry/app' },
  { key: 'argocd-sync', label: 'Argo CD Sync', image: 'quay.io/argoproj/argocd:v2.10', command: 'argocd app sync web-app-frontend --prune' },
  { key: 'canary-rollout', label: 'Argo Rollouts Canary', image: 'quay.io/argoproj/kubectl-argo-rollouts:v1.6', command: 'kubectl argo rollouts promote web-app-frontend' },
];

const INITIAL_PIPELINE = {
  id: 'pipe-web-frontend',
  name: 'web-app-frontend-ci',
  source: {
    repo: 'org/web-app-frontend',
    branch: 'main',
    sha: '9a8f4c2',
    triggerLabel: 'Webhook Active · Trigger on Push',
    webhookActive: true,
  },
  variables: [
    { key: 'REGISTRY_URL', value: 'harbor.internal.cloud/frontend', secret: false },
    { key: 'ARGOCD_SERVER', value: 'argocd.platform.internal', secret: false },
    { key: 'HARBOR_TOKEN', value: 'hb_live_98a7f6d5c4b3a210', secret: true },
  ],
  stages: [
    {
      id: 'stage-build',
      name: 'Build & Test',
      branches: [
        {
          id: 'br-1',
          steps: [
            {
              id: 'go-build',
              name: 'Go Build',
              pluginKey: 'go-build',
              image: 'golang:1.22-alpine',
              command: 'go build -v -o bin/app',
              cpuLimit: '1000m',
              memLimit: '2Gi',
              failOnError: true,
              condition: 'always()',
              duration: '2m 14s',
              status: 'Ready',
              badgeText: '',
            },
            {
              id: 'container-image',
              name: 'Container Image',
              pluginKey: 'kaniko-image',
              image: 'gcr.io/kaniko-project/executor:v1.21',
              command: 'kaniko push registry/app',
              cpuLimit: '2000m',
              memLimit: '4Gi',
              failOnError: true,
              condition: 'succeeded()',
              duration: '1m 45s',
              status: 'Ready',
              badgeText: '',
            },
          ],
        },
        {
          id: 'br-2',
          steps: [
            {
              id: 'unit-test',
              name: 'Unit Test',
              pluginKey: 'unit-test',
              image: 'golang:1.22-alpine',
              command: 'go test ./... · 142 passed',
              cpuLimit: '1000m',
              memLimit: '2Gi',
              failOnError: true,
              condition: 'always()',
              duration: '58s',
              status: 'Ready',
              badgeText: '',
            },
            {
              id: 'trivy-scan',
              name: 'Trivy Scan',
              pluginKey: 'trivy-scan',
              image: 'aquasec/trivy:0.48.0',
              command: 'trivy image --severity HIGH,CRITICAL',
              cpuLimit: '500m',
              memLimit: '1Gi',
              failOnError: true,
              condition: 'succeeded()',
              duration: '42s',
              status: 'Degraded',
              badgeText: '2 Low Vulns',
            },
          ],
        },
      ],
    },
    {
      id: 'stage-deploy',
      name: 'K8s Deploy',
      branches: [
        {
          id: 'br-3',
          steps: [
            {
              id: 'argocd-sync',
              name: 'Argo CD Sync',
              pluginKey: 'argocd-sync',
              image: 'quay.io/argoproj/argocd:v2.10',
              command: 'Target: cluster-prod / app-ns',
              cpuLimit: '500m',
              memLimit: '512Mi',
              failOnError: true,
              condition: 'succeeded()',
              duration: '1m 20s',
              status: 'Ready',
              badgeText: '',
            },
            {
              id: 'canary-rollout',
              name: 'Canary Rollout',
              pluginKey: 'canary-rollout',
              image: 'quay.io/argoproj/kubectl-argo-rollouts:v1.6',
              command: '10% -> 50% -> 100% · Argo Rollouts',
              cpuLimit: '500m',
              memLimit: '512Mi',
              failOnError: true,
              condition: 'succeeded()',
              duration: '3m 10s',
              status: 'Running',
              badgeText: '',
            },
          ],
        },
      ],
    },
  ],
};

// ============================================================================
// 3. PURE COMPILER: PipelineIR -> Argo Workflows WorkflowTemplate YAML
// ============================================================================
function compileIRToArgoYAML(ir) {
  const lines = [
    'apiVersion: argoproj.io/v1alpha1',
    'kind: WorkflowTemplate',
    'metadata:',
    `  name: ${ir.name}`,
    '  annotations:',
    `    platform.io/source-repo: "${ir.source.repo}"`,
    `    platform.io/source-branch: "${ir.source.branch}"`,
    'spec:',
    '  entrypoint: main-dag',
    '  arguments:',
    '    parameters:',
  ];

  ir.variables.forEach((v) => {
    lines.push(`      - name: ${v.key}`);
    lines.push(`        value: "${v.secret ? '******' : v.value}"`);
  });

  lines.push('  templates:');
  lines.push('    - name: main-dag');
  lines.push('      dag:');
  lines.push('        tasks:');

  let prevStageTails = [];
  const usedSteps = [];

  ir.stages.forEach((stage) => {
    const currentStageTails = [];
    stage.branches.forEach((branch) => {
      let prevStepId = null;
      branch.steps.forEach((step) => {
        usedSteps.push(step);
        const deps = prevStepId ? [prevStepId] : prevStageTails;
        lines.push(`          - name: ${step.id}`);
        lines.push(`            template: tpl-${step.id}`);
        if (deps.length > 0) {
          lines.push(`            dependencies: [${deps.join(', ')}]`);
        }
        if (step.condition && step.condition !== 'always()') {
          lines.push(`            when: "{{workflow.status}} == Succeeded"`);
        }
        prevStepId = step.id;
      });
      if (prevStepId) currentStageTails.push(prevStepId);
    });
    prevStageTails = currentStageTails;
  });

  usedSteps.forEach((step) => {
    lines.push(`    - name: tpl-${step.id}`);
    lines.push('      container:');
    lines.push(`        image: ${step.image}`);
    lines.push('        command: [sh, -c]');
    lines.push(`        args: ["${step.command}"]`);
    lines.push('        resources:');
    lines.push('          limits:');
    lines.push(`            cpu: "${step.cpuLimit || '1000m'}"`);
    lines.push(`            memory: "${step.memLimit || '1Gi'}"`);
  });

  return lines.join('\n');
}

// ============================================================================
// 4. SHADCN/UI PRIMITIVE COMPONENTS
// ============================================================================
function Button({ variant = 'default', size = 'md', icon: Icon, children, className = '', onClick, disabled, type = 'button', title }) {
  const sizeStyles = {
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
  } else if (variant === 'ghost') {
    style = { backgroundColor: 'transparent', color: 'var(--text-muted)', border: '1px solid transparent' };
  } else if (variant === 'destructive') {
    style = { backgroundColor: 'var(--error)', color: '#FFFFFF', border: '1px solid transparent' };
  }

  return (
    <button
      type={type}
      title={title}
      disabled={disabled}
      onClick={onClick}
      style={style}
      className={`inline-flex items-center font-medium rounded-[6px] transition-opacity whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed hover:opacity-90 ${sizeStyles[size]} ${className}`}
    >
      {Icon && <Icon className="w-3.5 h-3.5 shrink-0" />}
      {children}
    </button>
  );
}

function Badge({ children, tone, showDot = true, className = '' }) {
  const label = String(children || '');
  const resolvedTone =
    tone ||
    (/ready|active|succeeded|healthy|connected/i.test(label)
      ? 'success'
      : /running|syncing/i.test(label)
      ? 'running'
      : /degraded|pending|warning|vuln|review/i.test(label)
      ? 'warning'
      : /failed|blocked|error/i.test(label)
      ? 'error'
      : 'neutral');

  const stylesMap = {
    success: { bg: 'var(--success-soft)', border: 'var(--success-border)', text: 'var(--success-text)', dot: 'var(--success)' },
    running: { bg: 'var(--primary-soft)', border: 'var(--primary-border)', text: 'var(--primary)', dot: 'var(--primary)' },
    warning: { bg: 'var(--warn-soft)', border: 'var(--warn)', text: 'var(--warn-text)', dot: 'var(--warn-bar)' },
    error: { bg: 'var(--error-soft)', border: 'var(--error-border)', text: 'var(--error-text)', dot: 'var(--error)' },
    neutral: { bg: 'var(--neutral-soft)', border: 'var(--neutral-border)', text: 'var(--neutral-text)', dot: 'var(--text-muted)' },
  };

  const s = stylesMap[resolvedTone];
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-medium whitespace-nowrap ${className}`}
      style={{ backgroundColor: s.bg, border: `1px solid ${s.border}`, color: s.text }}
    >
      {showDot && <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: s.dot }} />}
      {children}
    </span>
  );
}

function Card({ children, className = '' }) {
  return (
    <div
      className={`cndp-glass-card rounded-[8px] transition-all duration-200 ${className}`}
      style={{
        backgroundColor: 'var(--bg-surface)',
        border: '1px solid var(--border)',
        boxShadow: 'var(--shadow-card)',
      }}
    >
      {children}
    </div>
  );
}

function ResourceBar({ value, showLabel = true }) {
  const barColor = value >= 90 ? 'var(--error)' : value >= 80 ? 'var(--warn-bar)' : 'var(--primary)';
  return (
    <div className="flex items-center gap-2.5 w-full">
      <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-subtle)' }}>
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{ width: `${Math.min(100, Math.max(0, value))}%`, backgroundColor: barColor }}
        />
      </div>
      {showLabel && (
        <span className="text-xs font-mono-num w-8 text-right shrink-0" style={{ color: 'var(--text-muted)' }}>
          {value}%
        </span>
      )}
    </div>
  );
}

function SegmentedTabs({ options, value, onChange, className = '' }) {
  return (
    <div
      className={`cndp-glass-pill inline-flex items-center p-0.5 rounded-[7px] ${className}`}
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

function Sheet({ open, onClose, title, subtitle, badge, widthClass = 'sm:w-[440px]', children, footer }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-black/35 backdrop-blur-[2px]" onClick={onClose} />
      <div
        className={`cndp-glass-strong relative z-10 w-full ${widthClass} h-full flex flex-col`}
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderLeft: '1px solid var(--border)',
          boxShadow: 'var(--shadow-float)',
        }}
      >
        <div className="flex items-start justify-between gap-3 px-5 py-4" style={{ borderBottom: '1px solid var(--border)' }}>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-sm font-semibold truncate">{title}</h3>
              {badge}
            </div>
            {subtitle && (
              <p className="text-xs mt-0.5 truncate" style={{ color: 'var(--text-muted)' }}>
                {subtitle}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-[6px] cndp-row cursor-pointer"
            style={{ color: 'var(--text-muted)' }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4">{children}</div>
        {footer && (
          <div
            className="px-5 py-3.5 flex items-center justify-end gap-2"
            style={{ borderTop: '1px solid var(--border)', backgroundColor: 'var(--bg-surface)' }}
          >
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// 5. MAIN APPLICATION
// ============================================================================
export default function App() {
  // ---- 3D Orthogonal Theme State (Brand Palette × Light/Dark × Crisp/Liquid Glass) ----
  const [themeId, setThemeId] = useState('jade-peach');
  const [colorMode, setColorMode] = useState('light');
  const [surfaceMode, setSurfaceMode] = useState('liquid'); // 'crisp' | 'liquid'

  // ---- App Shell & Navigation State ----
  const [viewMode, setViewMode] = useState('team'); // 'platform' | 'team'
  const [activePage, setActivePage] = useState('pipelines'); // 'overview' | 'clusters' | 'workbench' | 'pipelines' | 'kit'
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [regionContext, setRegionContext] = useState('Global · All Regions');
  const [teamContext, setTeamContext] = useState('Ecommerce-R&D');
  const [projectContext, setProjectContext] = useState('Order & Payment');
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState('');
  const [toast, setToast] = useState(null);

  // ---- Domain Data State ----
  const [clusters, setClusters] = useState(INITIAL_CLUSTERS);
  const [releases, setReleases] = useState(INITIAL_RELEASES);
  const [apps, setApps] = useState(INITIAL_APPS);
  const [approvals, setApprovals] = useState(INITIAL_APPROVALS);

  // ---- Cluster Filters & Modals ----
  const [filterQuery, setFilterQuery] = useState('');
  const [filterRegion, setFilterRegion] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [openFacet, setOpenFacet] = useState(null);
  const [selectedClusterIds, setSelectedClusterIds] = useState(['cl-05-sh']);
  const [sheetClusterId, setSheetClusterId] = useState(null);
  const [clusterSheetTab, setClusterSheetTab] = useState('terminal');
  const [terminalLogs, setTerminalLogs] = useState([
    '$ kubectl get pods -n kube-system',
    'NAME                               READY   STATUS             RESTARTS   AGE',
    'aws-node-7898d                     1/1     Running            0          14d',
    'coredns-589574c7d5-2g799           1/1     Running            0          14d',
    'metrics-server-5k7ccb8999-1b29e    0/1     CrashLoopBackOff   12         3h',
    'argocd-application-controller-0    1/1     Running            0          14d',
  ]);
  const [terminalCmd, setTerminalCmd] = useState('');
  const [registerModalOpen, setRegisterModalOpen] = useState(false);
  const [newClusterName, setNewClusterName] = useState('');
  const [newClusterRegion, setNewClusterRegion] = useState('cn-east-1');

  // ---- Release Detail Sheet ----
  const [sheetReleaseId, setSheetReleaseId] = useState(null);

  // ---- Scheme C Swimlane Pipeline Editor State ----
  const [pipelineHistory, setPipelineHistory] = useState([INITIAL_PIPELINE]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [editorView, setEditorView] = useState('visual'); // 'visual' | 'code'
  const [editorTab, setEditorTab] = useState('orchestration');
  const [selectedStepRef, setSelectedStepRef] = useState(null);
  const [stepDraft, setStepDraft] = useState(null);
  const [revealSecrets, setRevealSecrets] = useState(false);

  const pipelineIR = pipelineHistory[historyIndex];

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setCmdOpen(false);
        setOpenFacet(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const showToast = (message, tone = 'success') => {
    setToast({ message, tone });
    setTimeout(() => setToast(null), 3000);
  };

  const handleSwitchView = (nextView) => {
    setViewMode(nextView);
    if (nextView === 'platform' && (activePage === 'workbench' || activePage === 'pipelines')) {
      setActivePage('overview');
    } else if (nextView === 'team' && (activePage === 'overview' || activePage === 'clusters')) {
      setActivePage('pipelines');
    }
    setMobileMenuOpen(false);
  };

  const commitPipeline = (updater) => {
    const next = typeof updater === 'function' ? updater(pipelineIR) : updater;
    const sliced = pipelineHistory.slice(0, historyIndex + 1);
    setPipelineHistory([...sliced, next]);
    setHistoryIndex(sliced.length);
  };

  const handleUndo = () => {
    if (historyIndex > 0) setHistoryIndex(historyIndex - 1);
  };

  const handleRedo = () => {
    if (historyIndex < pipelineHistory.length - 1) setHistoryIndex(historyIndex + 1);
  };

  const handleInsertStage = (afterIdx) => {
    const newId = `stage-${Date.now().toString().slice(-4)}`;
    const newStepId = `step-${Date.now().toString().slice(-4)}`;
    const newStage = {
      id: newId,
      name: `Custom Stage ${pipelineIR.stages.length + 1}`,
      branches: [
        {
          id: `br-${Date.now().toString().slice(-4)}`,
          steps: [
            {
              id: newStepId,
              name: 'Shell Task',
              pluginKey: 'go-build',
              image: 'alpine:3.19',
              command: 'echo "Running custom stage..."',
              cpuLimit: '500m',
              memLimit: '512Mi',
              failOnError: true,
              condition: 'succeeded()',
              duration: '15s',
              status: 'Ready',
              badgeText: '',
            },
          ],
        },
      ],
    };
    commitPipeline((prev) => {
      const nextStages = [...prev.stages];
      nextStages.splice(afterIdx + 1, 0, newStage);
      return { ...prev, stages: nextStages };
    });
    showToast('Inserted new swimlane stage');
  };

  const handleAddParallelBranch = (stageId) => {
    const ts = Date.now().toString().slice(-4);
    const newBranch = {
      id: `br-${ts}`,
      steps: [
        {
          id: `parallel-${ts}`,
          name: 'Security Gate',
          pluginKey: 'trivy-scan',
          image: 'aquasec/trivy:0.48.0',
          command: 'trivy fs --exit-code 1 .',
          cpuLimit: '500m',
          memLimit: '1Gi',
          failOnError: true,
          condition: 'always()',
          duration: '30s',
          status: 'Ready',
          badgeText: '',
        },
      ],
    };
    commitPipeline((prev) => ({
      ...prev,
      stages: prev.stages.map((st) =>
        st.id === stageId ? { ...st, branches: [...st.branches, newBranch] } : st
      ),
    }));
    showToast('Added parallel branch');
  };

  const handleInsertSerialStep = (stageId, branchId, afterStepIdx) => {
    const ts = Date.now().toString().slice(-4);
    const newStep = {
      id: `step-${ts}`,
      name: 'Post Check',
      pluginKey: 'unit-test',
      image: 'curlimages/curl:8.5.0',
      command: 'curl -f http://service/healthz',
      cpuLimit: '250m',
      memLimit: '256Mi',
      failOnError: true,
      condition: 'succeeded()',
      duration: '12s',
      status: 'Ready',
      badgeText: '',
    };
    commitPipeline((prev) => ({
      ...prev,
      stages: prev.stages.map((st) =>
        st.id !== stageId
          ? st
          : {
              ...st,
              branches: st.branches.map((br) => {
                if (br.id !== branchId) return br;
                const nextSteps = [...br.steps];
                nextSteps.splice(afterStepIdx + 1, 0, newStep);
                return { ...br, steps: nextSteps };
              }),
            }
      ),
    }));
    showToast('Inserted serial task');
  };

  const openStepConfig = (stageId, branchId, step) => {
    setSelectedStepRef({ stageId, branchId, stepId: step.id });
    setStepDraft({ ...step });
  };

  const handleApplyStepDraft = () => {
    if (!selectedStepRef || !stepDraft) return;
    commitPipeline((prev) => ({
      ...prev,
      stages: prev.stages.map((st) =>
        st.id !== selectedStepRef.stageId
          ? st
          : {
              ...st,
              branches: st.branches.map((br) =>
                br.id !== selectedStepRef.branchId
                  ? br
                  : {
                      ...br,
                      steps: br.steps.map((s) => (s.id === selectedStepRef.stepId ? { ...stepDraft } : s)),
                    }
              ),
            }
      ),
    }));
    setSelectedStepRef(null);
    showToast(`Updated task "${stepDraft.name}"`);
  };

  const handleDeleteStep = () => {
    if (!selectedStepRef) return;
    commitPipeline((prev) => ({
      ...prev,
      stages: prev.stages
        .map((st) =>
          st.id !== selectedStepRef.stageId
            ? st
            : {
                ...st,
                branches: st.branches
                  .map((br) =>
                    br.id !== selectedStepRef.branchId
                      ? br
                      : { ...br, steps: br.steps.filter((s) => s.id !== selectedStepRef.stepId) }
                  )
                  .filter((br) => br.steps.length > 0),
              }
        )
        .filter((st) => st.branches.length > 0),
    }));
    setSelectedStepRef(null);
    showToast('Deleted pipeline task', 'warning');
  };

  const filteredClusters = useMemo(() => {
    return clusters.filter((c) => {
      if (filterRegion !== 'All' && c.region !== filterRegion) return false;
      if (filterStatus !== 'All' && c.status !== filterStatus) return false;
      if (filterQuery && !`${c.name} ${c.id} ${c.region}`.toLowerCase().includes(filterQuery.toLowerCase())) {
        return false;
      }
      return true;
    });
  }, [clusters, filterRegion, filterStatus, filterQuery]);

  const activeCluster = clusters.find((c) => c.id === sheetClusterId) || null;
  const activeRelease = releases.find((r) => r.id === sheetReleaseId) || null;
  const compiledYaml = useMemo(() => compileIRToArgoYAML(pipelineIR), [pipelineIR]);

  const handleRunTerminal = (cmdText) => {
    const cmd = (cmdText || terminalCmd).trim();
    if (!cmd) return;
    if (cmd === 'clear') {
      setTerminalLogs([]);
      setTerminalCmd('');
      return;
    }
    let output = `[ok] executed "${cmd}" on ${activeCluster?.name || 'cluster'}`;
    if (cmd.includes('nodes')) {
      output = 'node-01 Ready 62d | node-02 Ready 62d | node-04 MemoryPressure (92%)';
    } else if (cmd.includes('pods')) {
      output = 'metrics-server-5k7ccb8999-1b29e  0/1  CrashLoopBackOff  12  3h';
    }
    setTerminalLogs((prev) => [...prev, `$ ${cmd}`, output]);
    setTerminalCmd('');
  };

  const handleApproval = (apr, decision) => {
    setApprovals((prev) => prev.filter((item) => item.id !== apr.id));
    setApps((prev) =>
      prev.map((app) =>
        app.id === apr.appId
          ? { ...app, stageStatus: decision === 'approve' ? 'Ready' : 'Failed' }
          : app
      )
    );
    showToast(
      decision === 'approve' ? `Approved ${apr.release} -> Deploying` : `Rejected ${apr.release}`,
      decision === 'approve' ? 'success' : 'warning'
    );
  };

  const navItems =
    viewMode === 'platform'
      ? [
          { id: 'overview', label: 'Global Overview', icon: Globe },
          { id: 'clusters', label: 'Cluster Management', icon: Server },
          { id: 'kit', label: 'Component Kit', icon: Palette },
        ]
      : [
          { id: 'workbench', label: 'Team Workbench', icon: LayoutGrid },
          { id: 'pipelines', label: 'CI Pipelines', icon: GitBranch },
          { id: 'kit', label: 'Component Kit', icon: Palette },
        ];

  const currentThemeObj = THEMES.find((t) => t.id === themeId) || THEMES[0];

  const copyText = (text, label = 'Copied to clipboard') => {
    try {
      navigator.clipboard?.writeText(text);
    } catch {
      // Fallback ignored in sandbox
    }
    showToast(label);
  };

  // ============================================================================
  // 6. PAGE RENDERERS
  // ============================================================================
  const renderOverviewPage = () => (
    <div className="p-4 sm:p-6 max-w-[1440px] mx-auto space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="text-[11px] font-medium mb-0.5" style={{ color: 'var(--text-muted)' }}>
            Platform / Global Overview
          </div>
          <h1 className="text-xl font-bold tracking-tight">Global Overview</h1>
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
            Real-time multi-region infrastructure health & delivery telemetry
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" icon={RefreshCw} onClick={() => showToast('Synced all 4 regions')}>
            Sync All Regions
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <Card className="p-4">
          <div className="flex items-center justify-between text-xs" style={{ color: 'var(--text-muted)' }}>
            <span>Managed Clusters</span>
            <Server className="w-4 h-4" />
          </div>
          <div className="mt-2 flex items-center gap-2.5">
            <span className="text-2xl font-bold tabular-nums">24 / 24</span>
            <Badge>Healthy</Badge>
          </div>
          <div className="mt-1.5 text-[11px]" style={{ color: 'var(--text-muted)' }}>
            Across 4 geographical regions
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between text-xs" style={{ color: 'var(--text-muted)' }}>
            <span>Release Success Rate</span>
            <Activity className="w-4 h-4" />
          </div>
          <div className="mt-2 flex items-center gap-2.5">
            <span className="text-2xl font-bold tabular-nums">99.4%</span>
            <Badge tone="success" showDot={false}>+0.8%</Badge>
          </div>
          <div className="mt-1.5 text-[11px]" style={{ color: 'var(--text-muted)' }}>
            420 deployments MTD
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between text-xs" style={{ color: 'var(--text-muted)' }}>
            <span>Active Workloads</span>
            <Cpu className="w-4 h-4" />
          </div>
          <div className="mt-2 text-2xl font-bold tabular-nums">12,480</div>
          <div className="mt-2">
            <ResourceBar value={74} />
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between text-xs" style={{ color: 'var(--text-muted)' }}>
            <span>FinOps Cost (MTD)</span>
            <Layers className="w-4 h-4" />
          </div>
          <div className="mt-2 flex items-center gap-2.5">
            <span className="text-2xl font-bold tabular-nums">$42.8k</span>
            <Badge tone="success" showDot={false}>-4.2%</Badge>
          </div>
          <div className="mt-1.5 text-[11px]" style={{ color: 'var(--text-muted)' }}>
            Projected monthly: $51.2k
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <Card className="lg:col-span-7 p-4 sm:p-5">
          <div className="mb-3">
            <h2 className="text-sm font-semibold">Regional Cluster Capacity</h2>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
              Compute & memory allocation across active regions
            </p>
          </div>

          <div className="md:hidden space-y-2.5">
            {REGIONAL_CAPACITY.map((r) => (
              <div
                key={r.region}
                className="p-3 rounded-[6px] space-y-2 text-xs"
                style={{ backgroundColor: 'var(--bg-canvas)', border: '1px solid var(--border)' }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-mono-num font-semibold">{r.region}</span>
                    <span className="ml-2 text-[11px]" style={{ color: 'var(--text-muted)' }}>
                      {r.clusters} Clusters
                    </span>
                  </div>
                  <Badge>{r.status}</Badge>
                </div>
                <div className="grid grid-cols-2 gap-3 text-[11px]">
                  <div className="space-y-1">
                    <span style={{ color: 'var(--text-muted)' }}>CPU</span>
                    <ResourceBar value={r.cpu} />
                  </div>
                  <div className="space-y-1">
                    <span style={{ color: 'var(--text-muted)' }}>Memory</span>
                    <ResourceBar value={r.mem} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--text-muted)' }}>
                  <th className="py-2 font-medium">Region</th>
                  <th className="py-2 font-medium">Clusters</th>
                  <th className="py-2 font-medium w-36">CPU</th>
                  <th className="py-2 font-medium w-36">Memory</th>
                  <th className="py-2 font-medium text-right">Status</th>
                </tr>
              </thead>
              <tbody>
                {REGIONAL_CAPACITY.map((r, i) => (
                  <tr
                    key={r.region}
                    className="h-12"
                    style={{ borderBottom: i < REGIONAL_CAPACITY.length - 1 ? '1px solid var(--border)' : 'none' }}
                  >
                    <td className="font-mono-num font-medium">{r.region}</td>
                    <td className="tabular-nums" style={{ color: 'var(--text-muted)' }}>{r.clusters} Clusters</td>
                    <td className="pr-3"><ResourceBar value={r.cpu} /></td>
                    <td className="pr-3"><ResourceBar value={r.mem} /></td>
                    <td className="text-right"><Badge>{r.status}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card className="lg:col-span-5 p-4 sm:p-5 flex flex-col">
          <div className="mb-3">
            <h2 className="text-sm font-semibold">Cross-Region Delivery Trend</h2>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
              Daily Argo CD deployments over last 14 days
            </p>
          </div>
          <div className="flex-1 flex items-center justify-center min-h-[170px]">
            <svg viewBox="0 0 360 150" className="w-full h-full overflow-visible">
              <defs>
                <linearGradient id="trendGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.01" />
                </linearGradient>
              </defs>
              {[30, 65, 100, 135].map((y) => (
                <line key={y} x1="0" y1={y} x2="360" y2={y} stroke="var(--border)" strokeDasharray="3 3" strokeWidth="1" />
              ))}
              <path
                d="M0,115 C30,90 50,120 85,105 C120,90 140,45 175,65 C210,85 235,30 270,55 C305,80 330,35 360,50 L360,135 L0,135 Z"
                fill="url(#trendGrad)"
              />
              <path
                d="M0,115 C30,90 50,120 85,105 C120,90 140,45 175,65 C210,85 235,30 270,55 C305,80 330,35 360,50"
                fill="none"
                stroke="var(--primary)"
                strokeWidth="2.2"
              />
              <path
                d="M0,125 C35,112 60,122 95,118 C130,114 155,82 190,95 C225,108 250,75 285,88 C320,101 340,78 360,85"
                fill="none"
                stroke="var(--warn-bar)"
                strokeWidth="1.6"
                strokeDasharray="4 4"
              />
            </svg>
          </div>
          <div className="flex items-center justify-center gap-5 text-[11px] mt-1" style={{ color: 'var(--text-muted)' }}>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-0.5 rounded-full" style={{ backgroundColor: 'var(--primary)' }} />
              Current Period
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-0.5 rounded-full" style={{ backgroundColor: 'var(--warn-bar)' }} />
              Previous Period
            </span>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <Card className="lg:col-span-7 p-4 sm:p-5">
          <div className="mb-3">
            <h2 className="text-sm font-semibold">Recent Global Releases</h2>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
              Click any release to inspect details or trigger rollback
            </p>
          </div>

          <div className="md:hidden space-y-2.5">
            {releases.map((rel) => (
              <button
                key={rel.id}
                type="button"
                onClick={() => setSheetReleaseId(rel.id)}
                className="w-full text-left p-3 rounded-[6px] space-y-1.5 text-xs cursor-pointer"
                style={{ backgroundColor: 'var(--bg-canvas)', border: '1px solid var(--border)' }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-num font-semibold truncate">{rel.id}</span>
                  <Badge>{rel.status}</Badge>
                </div>
                <div className="flex items-center justify-between text-[11px]" style={{ color: 'var(--text-muted)' }}>
                  <span>{rel.app} · <span className="font-mono-num">{rel.region}</span></span>
                  <span>{rel.time}</span>
                </div>
              </button>
            ))}
          </div>

          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--text-muted)' }}>
                  <th className="py-2 font-medium">Release</th>
                  <th className="py-2 font-medium">Application</th>
                  <th className="py-2 font-medium">Region</th>
                  <th className="py-2 font-medium">Status</th>
                  <th className="py-2 font-medium text-right">Time</th>
                </tr>
              </thead>
              <tbody>
                {releases.map((rel, i) => (
                  <tr
                    key={rel.id}
                    onClick={() => setSheetReleaseId(rel.id)}
                    className="h-12 cndp-row cursor-pointer"
                    style={{ borderBottom: i < releases.length - 1 ? '1px solid var(--border)' : 'none' }}
                  >
                    <td className="font-mono-num font-medium">{rel.id}</td>
                    <td>{rel.app}</td>
                    <td className="font-mono-num" style={{ color: 'var(--text-muted)' }}>{rel.region}</td>
                    <td><Badge>{rel.status}</Badge></td>
                    <td className="text-right tabular-nums" style={{ color: 'var(--text-muted)' }}>{rel.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card className="lg:col-span-5 p-4 sm:p-5">
          <div className="mb-3">
            <h2 className="text-sm font-semibold">Policy Gates & Drift Alerts</h2>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
              Active governance and configuration drift notifications
            </p>
          </div>
          <div className="space-y-2.5 text-xs">
            {[
              { title: 'Config drift on cn-east-1-prod-02', sub: 'Namespace default out of sync', time: '5m ago' },
              { title: 'Policy Gate Blocked: cn-north-1-stage', sub: 'Unauthorized container image tag :latest', time: '18m ago' },
              { title: 'Resource Threshold Warning: eu-central-1', sub: 'Memory allocation > 90% on node-04', time: '32m ago' },
            ].map((alert, idx) => (
              <div
                key={idx}
                className="p-3 rounded-[6px] flex items-start justify-between gap-3"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  border: '1px solid var(--border)',
                  borderLeft: '3px solid var(--warn-bar)',
                }}
              >
                <div className="min-w-0">
                  <div className="font-medium truncate">{alert.title}</div>
                  <div className="text-[11px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
                    {alert.sub}
                  </div>
                </div>
                <span className="text-[11px] shrink-0 tabular-nums" style={{ color: 'var(--text-muted)' }}>
                  {alert.time}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );

  const renderClustersPage = () => (
    <div className="p-4 sm:p-6 max-w-[1440px] mx-auto space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="text-[11px] font-medium mb-0.5" style={{ color: 'var(--text-muted)' }}>
            Platform / Infrastructure / Clusters
          </div>
          <h1 className="text-xl font-bold tracking-tight">Cluster Management</h1>
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
            Multi-region Kubernetes fleet health, credentials, and capacity
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" icon={Activity} onClick={() => showToast('Fleet inspection completed (23/24 Ready)')}>
            Inspect
          </Button>
          <Button variant="default" icon={Plus} onClick={() => setRegisterModalOpen(true)}>
            Register Cluster
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div
          className="flex items-center gap-2 h-8 px-2.5 rounded-[6px] w-full sm:w-64 text-xs"
          style={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border)' }}
        >
          <Search className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--text-muted)' }} />
          <input
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            placeholder="Filter clusters..."
            className="bg-transparent outline-none w-full text-xs"
          />
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => setOpenFacet(openFacet === 'region' ? null : 'region')}
            className="h-8 px-2.5 rounded-[6px] text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
            style={{ backgroundColor: 'var(--bg-surface)', border: '1px dashed var(--border)' }}
          >
            <Plus className="w-3 h-3" />
            <span>Region</span>
            {filterRegion !== 'All' && (
              <span className="px-1.5 py-0.2 rounded text-[10px] font-mono-num" style={{ backgroundColor: 'var(--primary-soft)', color: 'var(--primary)' }}>
                {filterRegion}
              </span>
            )}
          </button>
          {openFacet === 'region' && (
            <div
              className="absolute left-0 mt-1 w-40 rounded-[6px] p-1 z-20 text-xs"
              style={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-float)' }}
            >
              {['All', 'cn-east-1', 'cn-north-1', 'us-west-2', 'eu-central-1'].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => { setFilterRegion(r); setOpenFacet(null); }}
                  className="w-full text-left px-2.5 py-1.5 rounded cndp-row flex items-center justify-between cursor-pointer"
                >
                  <span className="font-mono-num">{r}</span>
                  {filterRegion === r && <Check className="w-3.5 h-3.5" style={{ color: 'var(--primary)' }} />}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => setOpenFacet(openFacet === 'status' ? null : 'status')}
            className="h-8 px-2.5 rounded-[6px] text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
            style={{ backgroundColor: 'var(--bg-surface)', border: '1px dashed var(--border)' }}
          >
            <Plus className="w-3 h-3" />
            <span>Status</span>
            {filterStatus !== 'All' && (
              <span className="px-1.5 py-0.2 rounded text-[10px]" style={{ backgroundColor: 'var(--primary-soft)', color: 'var(--primary)' }}>
                {filterStatus}
              </span>
            )}
          </button>
          {openFacet === 'status' && (
            <div
              className="absolute left-0 mt-1 w-36 rounded-[6px] p-1 z-20 text-xs"
              style={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-float)' }}
            >
              {['All', 'Ready', 'Degraded'].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => { setFilterStatus(st); setOpenFacet(null); }}
                  className="w-full text-left px-2.5 py-1.5 rounded cndp-row flex items-center justify-between cursor-pointer"
                >
                  <span>{st}</span>
                  {filterStatus === st && <Check className="w-3.5 h-3.5" style={{ color: 'var(--primary)' }} />}
                </button>
              ))}
            </div>
          )}
        </div>

        {(filterQuery || filterRegion !== 'All' || filterStatus !== 'All') && (
          <Button
            variant="ghost"
            size="sm"
            icon={X}
            onClick={() => { setFilterQuery(''); setFilterRegion('All'); setFilterStatus('All'); }}
          >
            Reset
          </Button>
        )}
      </div>

      <div className="md:hidden space-y-3">
        {filteredClusters.map((c) => (
          <Card key={c.id} className="p-4 space-y-3 text-xs">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="font-mono-num font-semibold text-sm">{c.name}</div>
                <div className="font-mono-num text-[11px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
                  {c.id} · {c.region} · {c.version}
                </div>
              </div>
              <Badge>{c.status}</Badge>
            </div>
            <div className="grid grid-cols-2 gap-3 text-[11px]">
              <div className="space-y-1">
                <span style={{ color: 'var(--text-muted)' }}>CPU Usage</span>
                <ResourceBar value={c.cpu} />
              </div>
              <div className="space-y-1">
                <span style={{ color: 'var(--text-muted)' }}>Memory Usage</span>
                <ResourceBar value={c.mem} />
              </div>
            </div>
            <div className="flex items-center justify-between pt-2" style={{ borderTop: '1px solid var(--border)' }}>
              <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                Argo CD: <strong style={{ color: 'var(--text-primary)' }}>{c.argocd}</strong>
              </span>
              <div className="flex items-center gap-1.5">
                <Button
                  variant="outline"
                  size="sm"
                  icon={Terminal}
                  onClick={() => { setSheetClusterId(c.id); setClusterSheetTab('terminal'); }}
                >
                  Terminal
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => { setSheetClusterId(c.id); setClusterSheetTab('overview'); }}
                >
                  Manage
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="hidden md:block overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr style={{ backgroundColor: 'var(--bg-canvas)', borderBottom: '1px solid var(--border)', color: 'var(--text-muted)' }}>
                <th className="py-2.5 pl-4 w-10">
                  <input
                    type="checkbox"
                    checked={selectedClusterIds.length === filteredClusters.length && filteredClusters.length > 0}
                    onChange={(e) =>
                      setSelectedClusterIds(e.target.checked ? filteredClusters.map((c) => c.id) : [])
                    }
                  />
                </th>
                <th className="py-2.5 font-medium">Cluster Name & ID</th>
                <th className="py-2.5 font-medium">Region</th>
                <th className="py-2.5 font-medium">K8s Version</th>
                <th className="py-2.5 font-medium">Nodes / Pods</th>
                <th className="py-2.5 font-medium w-32">CPU Usage</th>
                <th className="py-2.5 font-medium w-32">Memory</th>
                <th className="py-2.5 font-medium">Status</th>
                <th className="py-2.5 pr-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredClusters.map((c, idx) => (
                <tr
                  key={c.id}
                  className="h-[52px] cndp-row"
                  style={{ borderBottom: idx < filteredClusters.length - 1 ? '1px solid var(--border)' : 'none' }}
                >
                  <td className="pl-4">
                    <input
                      type="checkbox"
                      checked={selectedClusterIds.includes(c.id)}
                      onChange={() =>
                        setSelectedClusterIds((prev) =>
                          prev.includes(c.id) ? prev.filter((id) => id !== c.id) : [...prev, c.id]
                        )
                      }
                    />
                  </td>
                  <td>
                    <div className="font-mono-num font-medium">{c.name}</div>
                    <div className="font-mono-num text-[11px]" style={{ color: 'var(--text-muted)' }}>{c.id}</div>
                  </td>
                  <td className="font-mono-num">{c.region}</td>
                  <td className="font-mono-num">{c.version}</td>
                  <td className="tabular-nums">{c.nodes} / {c.pods}</td>
                  <td className="pr-3"><ResourceBar value={c.cpu} /></td>
                  <td className="pr-3"><ResourceBar value={c.mem} /></td>
                  <td><Badge>{c.status}</Badge></td>
                  <td className="pr-4 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => { setSheetClusterId(c.id); setClusterSheetTab('overview'); }}
                      >
                        Manage
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        icon={Terminal}
                        title="Open Web Terminal"
                        onClick={() => { setSheetClusterId(c.id); setClusterSheetTab('terminal'); }}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div
          className="px-4 py-2.5 flex items-center justify-between text-xs"
          style={{ borderTop: '1px solid var(--border)', color: 'var(--text-muted)' }}
        >
          <span>{selectedClusterIds.length} of {filteredClusters.length} row(s) selected.</span>
          <span className="tabular-nums">Page 1 of 1</span>
        </div>
      </Card>
    </div>
  );

  const renderWorkbenchPage = () => (
    <div className="p-4 sm:p-6 max-w-[1440px] mx-auto space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="text-[11px] font-medium mb-0.5" style={{ color: 'var(--text-muted)' }}>
            Team View / {teamContext} / {projectContext}
          </div>
          <h1 className="text-xl font-bold tracking-tight">Team Workbench</h1>
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
            Self-service application delivery, approvals, and namespace quotas
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" icon={Play} onClick={() => setActivePage('pipelines')}>
            Open Pipelines
          </Button>
          <Button variant="default" icon={Plus} onClick={() => showToast('New Application wizard ready')}>
            New Application
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <Card className="p-4">
          <div className="text-xs" style={{ color: 'var(--text-muted)' }}>My Applications</div>
          <div className="mt-2 text-2xl font-bold tabular-nums">12 / 14</div>
          <div className="mt-1"><Badge tone="success">12 Active</Badge></div>
        </Card>
        <Card className="p-4">
          <div className="text-xs" style={{ color: 'var(--text-muted)' }}>Running Pipelines</div>
          <div className="mt-2 text-2xl font-bold tabular-nums">3</div>
          <div className="mt-1"><Badge tone="running">Argo Active</Badge></div>
        </Card>
        <Card className="p-4">
          <div className="text-xs" style={{ color: 'var(--text-muted)' }}>Release Success</div>
          <div className="mt-2 text-2xl font-bold tabular-nums">99.2%</div>
          <div className="mt-1"><Badge tone="success" showDot={false}>+1.4% MTD</Badge></div>
        </Card>
        <Card className="p-4">
          <div className="text-xs" style={{ color: 'var(--text-muted)' }}>Pending Approvals</div>
          <div className="mt-2 text-2xl font-bold tabular-nums">{approvals.length}</div>
          <div className="mt-1">
            <Badge tone={approvals.length > 0 ? 'warning' : 'success'}>
              {approvals.length > 0 ? 'Requires Review' : 'All Clear'}
            </Badge>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <Card className="lg:col-span-8 p-4 sm:p-5">
          <div className="mb-3">
            <h2 className="text-sm font-semibold">Applications & Environment Matrix</h2>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
              Live version status across Dev, Staging, and Production
            </p>
          </div>

          <div className="md:hidden space-y-2.5 text-xs">
            {apps.map((app) => (
              <div
                key={app.id}
                className="p-3 rounded-[6px] space-y-2"
                style={{ backgroundColor: 'var(--bg-canvas)', border: '1px solid var(--border)' }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-num font-semibold">{app.name}</span>
                  <span className="text-[11px] tabular-nums" style={{ color: 'var(--text-muted)' }}>SLA {app.sla}</span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-[11px]">
                  <div>
                    <div style={{ color: 'var(--text-muted)' }}>Dev · {app.dev}</div>
                    <Badge className="mt-1">{app.devStatus}</Badge>
                  </div>
                  <div>
                    <div style={{ color: 'var(--text-muted)' }}>Stage · {app.stage}</div>
                    <Badge className="mt-1">{app.stageStatus}</Badge>
                  </div>
                  <div>
                    <div style={{ color: 'var(--text-muted)' }}>Prod · {app.prod}</div>
                    <Badge className="mt-1">{app.prodStatus}</Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--text-muted)' }}>
                  <th className="py-2 font-medium">Application</th>
                  <th className="py-2 font-medium">Dev</th>
                  <th className="py-2 font-medium">Staging</th>
                  <th className="py-2 font-medium">Prod</th>
                  <th className="py-2 font-medium text-right">SLA</th>
                </tr>
              </thead>
              <tbody>
                {apps.map((app, i) => (
                  <tr
                    key={app.id}
                    className="h-12"
                    style={{ borderBottom: i < apps.length - 1 ? '1px solid var(--border)' : 'none' }}
                  >
                    <td className="font-mono-num font-medium">{app.name}</td>
                    <td>
                      <span className="font-mono-num mr-1.5" style={{ color: 'var(--text-muted)' }}>{app.dev}</span>
                      <Badge>{app.devStatus}</Badge>
                    </td>
                    <td>
                      <span className="font-mono-num mr-1.5" style={{ color: 'var(--text-muted)' }}>{app.stage}</span>
                      <Badge>{app.stageStatus}</Badge>
                    </td>
                    <td>
                      <span className="font-mono-num mr-1.5" style={{ color: 'var(--text-muted)' }}>{app.prod}</span>
                      <Badge>{app.prodStatus}</Badge>
                    </td>
                    <td className="text-right tabular-nums">{app.sla}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card className="lg:col-span-4 p-4 sm:p-5">
          <div className="mb-3">
            <h2 className="text-sm font-semibold">Pending Approvals</h2>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
              Awaiting team lead release authorization
            </p>
          </div>
          {approvals.length === 0 ? (
            <div className="py-10 text-center text-xs" style={{ color: 'var(--text-muted)' }}>
              <CheckCircle2 className="w-6 h-6 mx-auto mb-2" style={{ color: 'var(--success)' }} />
              All release gates cleared.
            </div>
          ) : (
            <div className="space-y-3">
              {approvals.map((apr) => (
                <div
                  key={apr.id}
                  className="p-3.5 rounded-[6px] space-y-2.5 text-xs"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    border: '1px solid var(--border)',
                    borderLeft: '3px solid var(--warn-bar)',
                  }}
                >
                  <div>
                    <div className="font-mono-num font-semibold">{apr.release}</div>
                    <div className="text-[11px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
                      Target: <span className="font-mono-num">{apr.target}</span> · By {apr.requester} ({apr.time})
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button size="sm" variant="default" onClick={() => handleApproval(apr, 'approve')}>
                      Approve
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleApproval(apr, 'reject')}>
                      Reject
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );

  const renderPipelinesPage = () => (
    <div className="flex flex-col h-full min-h-[calc(100vh-56px)]">
      <div
        className="cndp-glass px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3"
        style={{ backgroundColor: 'var(--bg-surface)', borderBottom: '1px solid var(--border)' }}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="min-w-0">
            <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
              CI Pipelines / Workflow Definition
            </div>
            <div className="flex items-center gap-2 mt-0.5">
              <h1 className="text-base sm:text-lg font-bold font-mono-num truncate">{pipelineIR.name}</h1>
              <Badge tone="neutral" showDot={false}>DOM Swimlane</Badge>
            </div>
          </div>
        </div>

        <SegmentedTabs
          value={editorView}
          onChange={setEditorView}
          options={[
            { value: 'code', label: 'Code View', icon: Code },
            { value: 'visual', label: 'Visual View', icon: GitBranch },
          ]}
        />

        <div className="flex items-center gap-1.5">
          <Button variant="outline" size="icon" icon={RotateCcw} disabled={historyIndex === 0} onClick={handleUndo} title="Undo" />
          <Button
            variant="outline"
            size="icon"
            icon={RotateCw}
            disabled={historyIndex >= pipelineHistory.length - 1}
            onClick={handleRedo}
            title="Redo"
          />
          <Button variant="outline" size="sm" onClick={() => showToast('Argo WorkflowTemplate schema valid')}>
            Validate
          </Button>
          <Button variant="default" size="sm" icon={Play} onClick={() => showToast('Published & triggered pipeline run')}>
            Save & Publish
          </Button>
        </div>
      </div>

      <div
        className="cndp-glass px-4 sm:px-6 flex items-center gap-5 overflow-x-auto text-xs"
        style={{ backgroundColor: 'var(--bg-surface)', borderBottom: '1px solid var(--border)' }}
      >
        {[
          { id: 'basic', label: 'Basic Info' },
          { id: 'orchestration', label: 'Workflow Orchestration' },
          { id: 'variables', label: 'Variables & Secrets' },
          { id: 'advanced', label: 'Advanced' },
        ].map((tab) => {
          const active = editorTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setEditorTab(tab.id)}
              className="py-2.5 font-medium whitespace-nowrap border-b-2 transition-colors cursor-pointer"
              style={{
                borderColor: active ? 'var(--primary)' : 'transparent',
                color: active ? 'var(--primary)' : 'var(--text-muted)',
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="flex-1 flex flex-col">
        {editorView === 'code' ? (
          <div className="p-4 sm:p-6 max-w-5xl w-full mx-auto space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs">
                <FileText className="w-4 h-4" style={{ color: 'var(--primary)' }} />
                <span className="font-mono-num font-semibold">{pipelineIR.name}.yaml</span>
                <span style={{ color: 'var(--text-muted)' }}>· Compiled live from PipelineIR</span>
              </div>
              <Button variant="outline" size="sm" icon={Copy} onClick={() => copyText(compiledYaml, 'Copied Argo YAML')}>
                Copy YAML
              </Button>
            </div>
            <pre
              className="p-4 rounded-[8px] text-xs font-mono-num overflow-x-auto leading-relaxed"
              style={{
                backgroundColor: colorMode === 'dark' ? '#0F172A' : '#18181B',
                color: '#E2E8F0',
                border: '1px solid var(--border)',
              }}
            >
              {compiledYaml}
            </pre>
          </div>
        ) : editorTab === 'variables' ? (
          <div className="p-4 sm:p-6 max-w-4xl w-full mx-auto">
            <Card className="p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-semibold">Pipeline Variables & Secrets</h2>
                  <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                    Injected as Argo Workflow parameters during execution
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  icon={revealSecrets ? EyeOff : Eye}
                  onClick={() => setRevealSecrets((v) => !v)}
                >
                  {revealSecrets ? 'Mask Secrets' : 'Reveal Secrets'}
                </Button>
              </div>
              <div className="space-y-2">
                {pipelineIR.variables.map((v, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-[6px] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                    style={{ backgroundColor: 'var(--bg-canvas)', border: '1px solid var(--border)' }}
                  >
                    <div className="flex items-center gap-2">
                      {v.secret && <Lock className="w-3.5 h-3.5" style={{ color: 'var(--warn-bar)' }} />}
                      <span className="font-mono-num font-semibold">{v.key}</span>
                    </div>
                    <span className="font-mono-num" style={{ color: 'var(--text-muted)' }}>
                      {v.secret && !revealSecrets ? '••••••••••••••••' : v.value}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        ) : editorTab === 'basic' || editorTab === 'advanced' ? (
          <div className="p-4 sm:p-6 max-w-3xl w-full mx-auto">
            <Card className="p-5 space-y-4 text-xs">
              <h2 className="text-sm font-semibold">{editorTab === 'basic' ? 'Basic Information' : 'Advanced Execution Policy'}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block mb-1.5 font-medium" style={{ color: 'var(--text-muted)' }}>Pipeline Name</label>
                  <input
                    value={pipelineIR.name}
                    onChange={(e) => commitPipeline((p) => ({ ...p, name: e.target.value }))}
                    className="w-full h-9 px-3 rounded-[6px] font-mono-num text-xs outline-none"
                    style={{ backgroundColor: 'var(--bg-canvas)', border: '1px solid var(--border)' }}
                  />
                </div>
                <div>
                  <label className="block mb-1.5 font-medium" style={{ color: 'var(--text-muted)' }}>Default Timeout</label>
                  <input
                    defaultValue="30m"
                    className="w-full h-9 px-3 rounded-[6px] font-mono-num text-xs outline-none"
                    style={{ backgroundColor: 'var(--bg-canvas)', border: '1px solid var(--border)' }}
                  />
                </div>
              </div>
            </Card>
          </div>
        ) : (
          <div className="flex-1 flex flex-col md:flex-row md:overflow-x-auto">
            <section
              className="relative md:min-w-[270px] md:w-[270px] p-5 pb-8 md:pb-6 flex flex-col shrink-0 border-b md:border-b-0 md:border-r"
              style={{ borderColor: 'var(--border)' }}
            >
              <div className="flex items-center gap-2 text-xs font-semibold mb-4">
                <GitBranch className="w-4 h-4" style={{ color: 'var(--primary)' }} />
                <span>Source</span>
              </div>
              <div
                className="cndp-glass-card p-4 rounded-[8px] text-left"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  border: '1px solid var(--border)',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold">git-repo-source</span>
                  <Edit2 className="w-3.5 h-3.5" style={{ color: 'var(--text-muted)' }} />
                </div>
                <div className="mt-1 font-mono-num text-[11px]" style={{ color: 'var(--text-muted)' }}>
                  {pipelineIR.source.repo} · {pipelineIR.source.branch}
                </div>
                <div className="mt-2.5 flex items-center gap-2">
                  <span
                    className="px-1.5 py-0.5 rounded text-[10px] font-mono-num"
                    style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)' }}
                  >
                    SHA: {pipelineIR.source.sha}
                  </span>
                  <Badge tone="success" showDot={false}>Webhook</Badge>
                </div>
                <div className="mt-2 text-[11px]" style={{ color: 'var(--text-muted)' }}>
                  {pipelineIR.source.triggerLabel}
                </div>
              </div>

              <button
                type="button"
                title="Insert Stage"
                onClick={() => handleInsertStage(-1)}
                className="absolute left-1/2 -translate-x-1/2 -bottom-3 md:left-auto md:translate-x-0 md:bottom-auto md:-right-3 md:top-[84px] z-10 w-6 h-6 rounded-[6px] flex items-center justify-center shadow-sm cursor-pointer hover:scale-110 transition-transform"
                style={{ backgroundColor: 'var(--primary)', color: 'var(--primary-fg)' }}
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </section>

            {pipelineIR.stages.map((stage, stageIdx) => (
              <section
                key={stage.id}
                className="relative md:min-w-[380px] p-5 pb-8 md:pb-6 flex flex-col shrink-0 border-b md:border-b-0 md:border-r"
                style={{ borderColor: 'var(--border)' }}
              >
                <div className="flex items-center gap-2 text-xs font-semibold mb-4">
                  <span className="font-mono-num px-1.5 py-0.5 rounded text-[11px]" style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)' }}>
                    {String(stageIdx + 1).padStart(2, '0')}
                  </span>
                  <span>{stage.name}</span>
                </div>

                <div className="flex flex-col gap-3.5">
                  {stage.branches.map((branch) => (
                    <div key={branch.id} className="relative flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-0">
                      {branch.steps.map((step, stepIdx) => {
                        const isSelected = selectedStepRef?.stepId === step.id;
                        return (
                          <React.Fragment key={step.id}>
                            <button
                              type="button"
                              onClick={() => openStepConfig(stage.id, branch.id, step)}
                              className="cndp-glass-card w-full sm:w-[205px] p-3.5 rounded-[8px] text-left transition-all cursor-pointer shrink-0"
                              style={{
                                backgroundColor: 'var(--bg-surface)',
                                border: isSelected ? '1.5px solid var(--primary)' : '1px solid var(--border)',
                                boxShadow: isSelected ? '0 0 0 3px var(--primary-soft)' : 'var(--shadow-card)',
                              }}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-semibold truncate">{step.name}</span>
                                <span
                                  className="w-2 h-2 rounded-full shrink-0"
                                  style={{
                                    backgroundColor:
                                      step.status === 'Degraded'
                                        ? 'var(--warn-bar)'
                                        : step.status === 'Running'
                                        ? 'var(--primary)'
                                        : 'var(--success)',
                                  }}
                                />
                              </div>
                              <div className="mt-1 font-mono-num text-[11px] truncate" style={{ color: 'var(--text-muted)' }}>
                                {step.command}
                              </div>
                              <div className="mt-2.5 flex items-center justify-between gap-2">
                                <span className="inline-flex items-center gap-1 text-[11px] tabular-nums" style={{ color: 'var(--text-muted)' }}>
                                  <Clock className="w-3 h-3" />
                                  {step.duration}
                                </span>
                                {step.badgeText && <Badge tone="warning" showDot={false}>{step.badgeText}</Badge>}
                              </div>
                            </button>

                            {stepIdx < branch.steps.length - 1 && (
                              <div className="flex sm:flex-row flex-col items-center justify-center sm:w-9 h-6 sm:h-auto relative group shrink-0">
                                <div className="sm:w-full w-[1.5px] sm:h-[1.5px] h-full" style={{ backgroundColor: 'var(--border)' }} />
                                <button
                                  type="button"
                                  title="Insert Serial Task"
                                  onClick={() => handleInsertSerialStep(stage.id, branch.id, stepIdx)}
                                  className="absolute w-5 h-5 rounded-full flex items-center justify-center cursor-pointer sm:opacity-0 group-hover:opacity-100 transition-opacity"
                                  style={{
                                    backgroundColor: 'var(--bg-surface)',
                                    border: '1px solid var(--primary)',
                                    color: 'var(--primary)',
                                  }}
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>
                            )}
                          </React.Fragment>
                        );
                      })}
                    </div>
                  ))}

                  <button
                    type="button"
                    onClick={() => handleAddParallelBranch(stage.id)}
                    className="cndp-glass mt-1 h-10 w-full rounded-[8px] text-xs font-medium flex items-center justify-center gap-1.5 cursor-pointer cndp-row"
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

                <button
                  type="button"
                  title="Insert Stage"
                  onClick={() => handleInsertStage(stageIdx)}
                  className="absolute left-1/2 -translate-x-1/2 -bottom-3 md:left-auto md:translate-x-0 md:bottom-auto md:-right-3 md:top-[84px] z-10 w-6 h-6 rounded-[6px] flex items-center justify-center shadow-sm cursor-pointer hover:scale-110 transition-transform"
                  style={{ backgroundColor: 'var(--primary)', color: 'var(--primary-fg)' }}
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </section>
            ))}

            <section className="md:min-w-[240px] p-5 flex flex-col shrink-0">
              <div className="text-xs font-medium mb-4" style={{ color: 'var(--text-muted)' }}>
                + Add Stage
              </div>
              <button
                type="button"
                onClick={() => handleInsertStage(pipelineIR.stages.length - 1)}
                className="cndp-glass h-24 rounded-[8px] flex flex-col items-center justify-center gap-1 text-xs cursor-pointer cndp-row"
                style={{
                  border: '1px dashed var(--border)',
                  color: 'var(--text-muted)',
                  backgroundColor: 'var(--bg-surface)',
                }}
              >
                <Plus className="w-4 h-4" />
                <span>Add deployment or gate stage</span>
              </button>
            </section>
          </div>
        )}
      </div>
    </div>
  );

  const renderKitPage = () => {
    const tokenSnippet = `:root[data-theme="${themeId}"][data-mode="${colorMode}"][data-surface="${surfaceMode}"] {\n  /* Palette: ${currentThemeObj.name} | Mode: ${colorMode} | Surface: ${surfaceMode} */\n  --primary: ${currentThemeObj.swatch};\n  --accent-warn: ${currentThemeObj.accent};\n  backdrop-filter: ${surfaceMode === 'liquid' ? 'blur(22px) saturate(190%)' : 'none'};\n}`;
    return (
      <div className="p-4 sm:p-6 max-w-[1440px] mx-auto space-y-5">
        <div>
          <div className="text-[11px] font-medium mb-0.5" style={{ color: 'var(--text-muted)' }}>
            Design System / shadcn/ui Component Kit
          </div>
          <h1 className="text-xl font-bold tracking-tight">3D Theme Tokens & Component Kit</h1>
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
            Active: <strong>{currentThemeObj.name}</strong> × <strong>{colorMode === 'light' ? 'Light' : 'Dark'}</strong> ×{' '}
            <strong>{surfaceMode === 'liquid' ? 'Liquid Glass' : 'Crisp Flat'}</strong>
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Card className="p-5 space-y-4">
            <h2 className="text-sm font-semibold">01 / Buttons & Status Badges</h2>
            <div className="flex flex-wrap gap-2">
              <Button variant="default" icon={Play}>Publish & Run</Button>
              <Button variant="secondary">View Details</Button>
              <Button variant="outline">Validate</Button>
              <Button variant="ghost">Cancel</Button>
              <Button variant="destructive" icon={Trash2}>Delete</Button>
            </div>
            <div className="flex flex-wrap gap-2 pt-2" style={{ borderTop: '1px solid var(--border)' }}>
              <Badge>Ready</Badge>
              <Badge>Running</Badge>
              <Badge>Degraded</Badge>
              <Badge>Failed</Badge>
              <Badge>Waiting</Badge>
            </div>
          </Card>

          <Card className="p-5 space-y-4">
            <h2 className="text-sm font-semibold">02 / Resource Threshold Watermarks</h2>
            <div className="space-y-3 text-xs">
              <div>
                <div className="mb-1" style={{ color: 'var(--text-muted)' }}>Normal (&lt; 80%) · Brand Primary</div>
                <ResourceBar value={68} />
              </div>
              <div>
                <div className="mb-1" style={{ color: 'var(--text-muted)' }}>Elevated (80% - 89%) · Warm Accent</div>
                <ResourceBar value={86} />
              </div>
              <div>
                <div className="mb-1" style={{ color: 'var(--text-muted)' }}>Critical (&ge; 90%) · Semantic Error</div>
                <ResourceBar value={94} />
              </div>
            </div>
          </Card>

          <Card className="p-5 space-y-4 lg:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-semibold">03 / Active 3D Theme Selector (data-theme × data-mode × data-surface)</h2>
              <div className="flex items-center gap-2">
                <SegmentedTabs
                  value={surfaceMode}
                  onChange={setSurfaceMode}
                  options={[
                    { value: 'crisp', label: 'Crisp' },
                    { value: 'liquid', label: 'Liquid Glass', icon: Sparkles },
                  ]}
                />
                <Button variant="outline" size="sm" icon={Copy} onClick={() => copyText(tokenSnippet, 'Copied CSS snippet')}>
                  Copy CSS
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {THEMES.map((t) => {
                const active = t.id === themeId;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setThemeId(t.id)}
                    className="p-3 rounded-[8px] text-left transition-all cursor-pointer flex items-center justify-between"
                    style={{
                      backgroundColor: active ? 'var(--primary-soft)' : 'var(--bg-canvas)',
                      border: active ? '1.5px solid var(--primary)' : '1px solid var(--border)',
                    }}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-4 h-4 rounded-full shrink-0" style={{ backgroundColor: t.swatch }} />
                      <span className="text-xs font-medium truncate">{t.name}</span>
                    </div>
                    {active && <Check className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--primary)' }} />}
                  </button>
                );
              })}
            </div>

            <pre
              className="p-3.5 rounded-[8px] text-xs font-mono-num overflow-x-auto leading-relaxed"
              style={{
                backgroundColor: colorMode === 'dark' ? '#0F172A' : '#18181B',
                color: '#E2E8F0',
                border: '1px solid var(--border)',
              }}
            >
              {tokenSnippet}
            </pre>
          </Card>
        </div>
      </div>
    );
  };

  // ============================================================================
  // 7. APP SHELL RENDER
  // ============================================================================
  return (
    <div
      className={`cndp-root min-h-screen flex flex-col overflow-x-hidden ${surfaceMode === 'liquid' ? 'pb-20' : 'pb-14'} lg:pb-0`}
      data-theme={themeId}
      data-mode={colorMode}
      data-surface={surfaceMode}
      style={{ backgroundColor: 'var(--bg-canvas)', color: 'var(--text-primary)' }}
    >
      <style>{THEME_CSS}</style>

      <header
        className="cndp-glass h-14 px-3 sm:px-4 flex items-center justify-between gap-2 sticky top-0 z-30"
        style={{ backgroundColor: 'var(--bg-surface)', borderBottom: '1px solid var(--border)' }}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden h-8 w-8 rounded-[6px] inline-flex items-center justify-center cndp-row cursor-pointer"
            style={{ border: '1px solid var(--border)' }}
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>

          <div className="flex items-center gap-2 shrink-0">
            <div
              className="w-7 h-7 rounded-[7px] flex items-center justify-center font-bold text-xs shadow-xs"
              style={{ backgroundColor: 'var(--primary)', color: 'var(--primary-fg)' }}
            >
              CN
            </div>
            <span className="font-semibold text-sm tracking-tight hidden sm:inline">CloudNative</span>
          </div>

          <div className="hidden lg:flex items-center gap-2.5 ml-2">
            <SegmentedTabs
              value={viewMode}
              onChange={handleSwitchView}
              options={[
                { value: 'platform', label: 'Platform View' },
                { value: 'team', label: 'Team View' },
              ]}
            />

            {viewMode === 'platform' ? (
              <select
                value={regionContext}
                onChange={(e) => setRegionContext(e.target.value)}
                className="cndp-glass-pill h-8 px-2.5 rounded-[6px] text-xs outline-none cursor-pointer"
                style={{ backgroundColor: 'var(--bg-canvas)', border: '1px solid var(--border)', color: 'var(--text-primary)' }}
              >
                <option>Global · All Regions</option>
                <option>cn-east-1 (Shanghai)</option>
                <option>us-west-2 (Oregon)</option>
                <option>eu-central-1 (Frankfurt)</option>
              </select>
            ) : (
              <div className="flex items-center gap-1.5">
                <select
                  value={teamContext}
                  onChange={(e) => setTeamContext(e.target.value)}
                  className="cndp-glass-pill h-8 px-2.5 rounded-[6px] text-xs outline-none cursor-pointer"
                  style={{ backgroundColor: 'var(--bg-canvas)', border: '1px solid var(--border)', color: 'var(--text-primary)' }}
                >
                  <option>Ecommerce-R&D</option>
                  <option>Payments-Core</option>
                  <option>Data-Platform</option>
                </select>
                <ChevronRight className="w-3.5 h-3.5" style={{ color: 'var(--text-muted)' }} />
                <select
                  value={projectContext}
                  onChange={(e) => setProjectContext(e.target.value)}
                  className="cndp-glass-pill h-8 px-2.5 rounded-[6px] text-xs outline-none cursor-pointer"
                  style={{ backgroundColor: 'var(--bg-canvas)', border: '1px solid var(--border)', color: 'var(--text-primary)' }}
                >
                  <option>Order & Payment</option>
                  <option>Storefront Web</option>
                  <option>Search Engine</option>
                </select>
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setCmdOpen(true)}
            className="cndp-glass-pill h-8 px-2.5 rounded-[6px] text-xs inline-flex items-center gap-2 cursor-pointer cndp-row"
            style={{ backgroundColor: 'var(--bg-canvas)', border: '1px solid var(--border)', color: 'var(--text-muted)' }}
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Search...</span>
            <kbd
              className="hidden sm:inline px-1 rounded text-[10px] font-mono-num"
              style={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border)' }}
            >
              ⌘K
            </kbd>
          </button>

          <div
            className="cndp-glass-pill hidden md:flex items-center gap-1 p-1 rounded-full"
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
                  transform: themeId === t.id ? 'scale(1.12)' : 'scale(0.92)',
                  boxShadow: themeId === t.id ? '0 0 0 2px var(--bg-surface)' : 'none',
                }}
              >
                {themeId === t.id && <Check className="w-3 h-3 text-white" />}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setSurfaceMode((s) => (s === 'liquid' ? 'crisp' : 'liquid'))}
            title={surfaceMode === 'liquid' ? 'Switch to Crisp Flat Surface' : 'Enable Liquid Glass Surface'}
            className="cndp-glass-pill h-8 px-2.5 rounded-[6px] inline-flex items-center gap-1.5 text-xs font-medium cursor-pointer transition-all"
            style={
              surfaceMode === 'liquid'
                ? { backgroundColor: 'var(--primary-soft)', border: '1px solid var(--primary)', color: 'var(--primary)' }
                : { backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border)', color: 'var(--text-muted)' }
            }
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">{surfaceMode === 'liquid' ? 'Liquid' : 'Crisp'}</span>
          </button>

          <button
            type="button"
            onClick={() => setColorMode((m) => (m === 'light' ? 'dark' : 'light'))}
            title={colorMode === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
            className="cndp-glass-pill h-8 w-8 rounded-[6px] inline-flex items-center justify-center cursor-pointer cndp-row"
            style={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border)', color: 'var(--text-primary)' }}
          >
            {colorMode === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>

          <div
            className="hidden sm:flex w-7 h-7 rounded-full items-center justify-center text-[11px] font-semibold"
            style={{ backgroundColor: 'var(--primary-soft)', color: 'var(--primary)', border: '1px solid var(--primary-border)' }}
          >
            JD
          </div>
        </div>
      </header>

      <div className="flex-1 flex min-h-0 relative">
        {mobileMenuOpen && (
          <div
            className="fixed inset-0 top-14 z-30 lg:hidden bg-black/35 backdrop-blur-[2px]"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}

        <aside
          className={`cndp-glass fixed lg:static top-14 bottom-0 left-0 z-40 flex flex-col justify-between transition-all duration-200 shrink-0 ${
            mobileMenuOpen ? 'translate-x-0 w-64' : '-translate-x-full lg:translate-x-0'
          } ${sidebarCollapsed ? 'lg:w-16' : 'lg:w-[228px]'}`}
          style={{ backgroundColor: 'var(--bg-surface)', borderRight: '1px solid var(--border)' }}
        >
          <div className="p-3 space-y-4 overflow-y-auto">
            <div className="lg:hidden space-y-3 pb-3" style={{ borderBottom: '1px solid var(--border)' }}>
              <SegmentedTabs
                className="w-full justify-between"
                value={viewMode}
                onChange={handleSwitchView}
                options={[
                  { value: 'platform', label: 'Platform' },
                  { value: 'team', label: 'Team' },
                ]}
              />
              <div>
                <div className="text-[11px] font-medium mb-1.5" style={{ color: 'var(--text-muted)' }}>
                  材质质感 (Surface)
                </div>
                <SegmentedTabs
                  className="w-full justify-between"
                  value={surfaceMode}
                  onChange={setSurfaceMode}
                  options={[
                    { value: 'crisp', label: '极简扁平' },
                    { value: 'liquid', label: '液态玻璃', icon: Sparkles },
                  ]}
                />
              </div>
              <div>
                <div className="text-[11px] font-medium mb-1.5" style={{ color: 'var(--text-muted)' }}>
                  国风品牌色系
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {THEMES.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setThemeId(t.id)}
                      className="flex items-center gap-1.5 px-2 py-1.5 rounded-[6px] text-[11px] cursor-pointer"
                      style={{
                        backgroundColor: themeId === t.id ? 'var(--primary-soft)' : 'var(--bg-canvas)',
                        border: themeId === t.id ? '1px solid var(--primary)' : '1px solid var(--border)',
                        color: themeId === t.id ? 'var(--primary)' : 'var(--text-primary)',
                      }}
                    >
                      <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: t.swatch }} />
                      <span className="truncate">{t.short}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <nav className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActivePage(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className="relative w-full flex items-center gap-2.5 px-3 py-2 rounded-[6px] text-xs font-medium transition-colors cursor-pointer cndp-row"
                    style={
                      active
                        ? { backgroundColor: 'var(--primary-soft)', color: 'var(--primary)' }
                        : { color: 'var(--text-muted)' }
                    }
                  >
                    {active && (
                      <span
                        className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r-full"
                        style={{ backgroundColor: 'var(--primary)' }}
                      />
                    )}
                    <Icon className="w-4 h-4 shrink-0" />
                    {(!sidebarCollapsed || mobileMenuOpen) && <span className="truncate">{item.label}</span>}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="p-3 hidden lg:block" style={{ borderTop: '1px solid var(--border)' }}>
            <button
              type="button"
              onClick={() => setSidebarCollapsed((c) => !c)}
              className="w-full flex items-center gap-2 px-2.5 py-2 rounded-[6px] text-xs cndp-row cursor-pointer"
              style={{ color: 'var(--text-muted)' }}
            >
              <PanelLeft className="w-4 h-4 shrink-0" />
              {!sidebarCollapsed && <span>Collapse Sidebar</span>}
            </button>
          </div>
        </aside>

        <main className="flex-1 min-w-0">
          {activePage === 'overview' && renderOverviewPage()}
          {activePage === 'clusters' && renderClustersPage()}
          {activePage === 'workbench' && renderWorkbenchPage()}
          {activePage === 'pipelines' && renderPipelinesPage()}
          {activePage === 'kit' && renderKitPage()}
        </main>
      </div>

      <nav
        className={
          surfaceMode === 'liquid'
            ? 'cndp-glass-strong lg:hidden fixed bottom-3 left-3 right-3 h-14 px-2 rounded-2xl flex items-center justify-around z-30 border'
            : 'lg:hidden fixed bottom-0 left-0 right-0 h-14 px-2 flex items-center justify-around z-30'
        }
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderTop: surfaceMode === 'liquid' ? undefined : '1px solid var(--border)',
          borderColor: 'var(--border)',
        }}
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activePage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActivePage(item.id)}
              className="flex flex-col items-center justify-center gap-0.5 px-2 py-1 text-[10px] font-medium cursor-pointer"
              style={{ color: active ? 'var(--primary)' : 'var(--text-muted)' }}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label.split(' ')[0]}</span>
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => handleSwitchView(viewMode === 'platform' ? 'team' : 'platform')}
          className="flex flex-col items-center justify-center gap-0.5 px-2 py-1 text-[10px] font-medium cursor-pointer"
          style={{ color: 'var(--text-muted)' }}
        >
          <ArrowLeftRight className="w-4 h-4" />
          <span>{viewMode === 'platform' ? 'Team' : 'Platform'}</span>
        </button>
      </nav>

      <Sheet
        open={Boolean(selectedStepRef && stepDraft)}
        onClose={() => setSelectedStepRef(null)}
        title={stepDraft ? `${stepDraft.name} · Task Config` : ''}
        subtitle="Configure container template, resources & Argo execution policy"
        badge={stepDraft ? <Badge>{stepDraft.status}</Badge> : null}
        footer={
          <div className="w-full flex items-center justify-between gap-2">
            <Button variant="destructive" size="sm" icon={Trash2} onClick={handleDeleteStep}>
              Delete
            </Button>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => setSelectedStepRef(null)}>
                Cancel
              </Button>
              <Button variant="default" size="sm" onClick={handleApplyStepDraft}>
                Apply Changes
              </Button>
            </div>
          </div>
        }
      >
        {stepDraft && (
          <div className="space-y-4 text-xs">
            <div>
              <label className="block mb-1.5 font-medium" style={{ color: 'var(--text-muted)' }}>Task Name</label>
              <input
                value={stepDraft.name}
                onChange={(e) => setStepDraft({ ...stepDraft, name: e.target.value })}
                className="w-full h-9 px-3 rounded-[6px] outline-none"
                style={{ backgroundColor: 'var(--bg-canvas)', border: '1px solid var(--border)' }}
              />
            </div>

            <div>
              <label className="block mb-1.5 font-medium" style={{ color: 'var(--text-muted)' }}>Plugin Template</label>
              <select
                value={stepDraft.pluginKey}
                onChange={(e) => {
                  const found = PLUGIN_OPTIONS.find((p) => p.key === e.target.value);
                  setStepDraft({
                    ...stepDraft,
                    pluginKey: e.target.value,
                    image: found ? found.image : stepDraft.image,
                    command: found ? found.command : stepDraft.command,
                  });
                }}
                className="w-full h-9 px-3 rounded-[6px] outline-none"
                style={{ backgroundColor: 'var(--bg-canvas)', border: '1px solid var(--border)', color: 'var(--text-primary)' }}
              >
                {PLUGIN_OPTIONS.map((p) => (
                  <option key={p.key} value={p.key}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block mb-1.5 font-medium" style={{ color: 'var(--text-muted)' }}>Container Image</label>
              <input
                value={stepDraft.image}
                onChange={(e) => setStepDraft({ ...stepDraft, image: e.target.value })}
                className="w-full h-9 px-3 rounded-[6px] font-mono-num outline-none"
                style={{ backgroundColor: 'var(--bg-canvas)', border: '1px solid var(--border)' }}
              />
            </div>

            <div>
              <label className="block mb-1.5 font-medium" style={{ color: 'var(--text-muted)' }}>Command / Args</label>
              <textarea
                rows={3}
                value={stepDraft.command}
                onChange={(e) => setStepDraft({ ...stepDraft, command: e.target.value })}
                className="w-full p-2.5 rounded-[6px] font-mono-num outline-none resize-none"
                style={{ backgroundColor: 'var(--bg-canvas)', border: '1px solid var(--border)' }}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block mb-1.5 font-medium" style={{ color: 'var(--text-muted)' }}>CPU Limit</label>
                <input
                  value={stepDraft.cpuLimit}
                  onChange={(e) => setStepDraft({ ...stepDraft, cpuLimit: e.target.value })}
                  className="w-full h-9 px-3 rounded-[6px] font-mono-num outline-none"
                  style={{ backgroundColor: 'var(--bg-canvas)', border: '1px solid var(--border)' }}
                />
              </div>
              <div>
                <label className="block mb-1.5 font-medium" style={{ color: 'var(--text-muted)' }}>Memory Limit</label>
                <input
                  value={stepDraft.memLimit}
                  onChange={(e) => setStepDraft({ ...stepDraft, memLimit: e.target.value })}
                  className="w-full h-9 px-3 rounded-[6px] font-mono-num outline-none"
                  style={{ backgroundColor: 'var(--bg-canvas)', border: '1px solid var(--border)' }}
                />
              </div>
            </div>

            <div
              className="p-3 rounded-[6px] flex items-center justify-between"
              style={{ backgroundColor: 'var(--bg-canvas)', border: '1px solid var(--border)' }}
            >
              <div>
                <div className="font-medium">Fail Pipeline on Error</div>
                <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                  Halt downstream stages if exit code != 0
                </div>
              </div>
              <input
                type="checkbox"
                checked={stepDraft.failOnError}
                onChange={(e) => setStepDraft({ ...stepDraft, failOnError: e.target.checked })}
                className="w-4 h-4 accent-[var(--primary)]"
              />
            </div>
          </div>
        )}
      </Sheet>

      <Sheet
        open={Boolean(activeCluster)}
        onClose={() => setSheetClusterId(null)}
        title={activeCluster?.name || ''}
        subtitle={activeCluster ? `${activeCluster.id} · ${activeCluster.region} · ${activeCluster.version}` : ''}
        badge={activeCluster ? <Badge>{activeCluster.status}</Badge> : null}
        widthClass="sm:w-[500px]"
        footer={
          <>
            <Button
              variant="outline"
              size="sm"
              onClick={() => showToast(`Cordoned node-04 on ${activeCluster?.name}`, 'warning')}
            >
              Drain Node
            </Button>
            <Button
              variant="default"
              size="sm"
              onClick={() => {
                setClusters((prev) =>
                  prev.map((c) =>
                    c.id === activeCluster?.id ? { ...c, status: 'Ready', argocd: 'Connected' } : c
                  )
                );
                showToast(`Reconnected Argo CD agent on ${activeCluster?.name}`);
              }}
            >
              Reconnect Argo CD
            </Button>
          </>
        }
      >
        {activeCluster && (
          <div className="space-y-4">
            <SegmentedTabs
              value={clusterSheetTab}
              onChange={setClusterSheetTab}
              options={[
                { value: 'overview', label: 'Overview' },
                { value: 'terminal', label: 'Web Terminal', icon: Terminal },
              ]}
            />

            {clusterSheetTab === 'overview' ? (
              <div className="space-y-3 text-xs">
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-[6px]" style={{ backgroundColor: 'var(--bg-canvas)', border: '1px solid var(--border)' }}>
                    <div style={{ color: 'var(--text-muted)' }}>Nodes / Pods</div>
                    <div className="mt-1 font-mono-num text-base font-bold">{activeCluster.nodes} / {activeCluster.pods}</div>
                  </div>
                  <div className="p-3 rounded-[6px]" style={{ backgroundColor: 'var(--bg-canvas)', border: '1px solid var(--border)' }}>
                    <div style={{ color: 'var(--text-muted)' }}>Argo CD Agent</div>
                    <div className="mt-1"><Badge>{activeCluster.argocd}</Badge></div>
                  </div>
                </div>
                <div className="p-3.5 rounded-[6px] space-y-2.5" style={{ backgroundColor: 'var(--bg-canvas)', border: '1px solid var(--border)' }}>
                  <div>
                    <div className="mb-1" style={{ color: 'var(--text-muted)' }}>CPU Utilization</div>
                    <ResourceBar value={activeCluster.cpu} />
                  </div>
                  <div>
                    <div className="mb-1" style={{ color: 'var(--text-muted)' }}>Memory Utilization</div>
                    <ResourceBar value={activeCluster.mem} />
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {['kubectl get pods -n kube-system', 'kubectl get nodes', 'clear'].map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => handleRunTerminal(q)}
                      className="px-2 py-1 rounded text-[11px] font-mono-num cursor-pointer"
                      style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border)' }}
                    >
                      {q}
                    </button>
                  ))}
                </div>

                <div className="rounded-[8px] overflow-hidden" style={{ backgroundColor: '#0F172A', border: '1px solid var(--border)' }}>
                  <div className="px-3 py-2 text-[11px] font-mono-num text-slate-400 border-b border-slate-800 flex items-center justify-between">
                    <span>kube-system · bash</span>
                    <span>{activeCluster.id}</span>
                  </div>
                  <div className="p-3 font-mono-num text-[11px] text-slate-200 space-y-1 max-h-60 overflow-y-auto">
                    {terminalLogs.map((line, i) => (
                      <div key={i} className={line.startsWith('$') ? 'text-emerald-400' : 'text-slate-300'}>
                        {line}
                      </div>
                    ))}
                  </div>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleRunTerminal();
                    }}
                    className="flex items-center px-3 py-2 border-t border-slate-800 gap-2"
                  >
                    <span className="text-emerald-400 font-mono-num text-xs">$</span>
                    <input
                      value={terminalCmd}
                      onChange={(e) => setTerminalCmd(e.target.value)}
                      placeholder="Type kubectl command..."
                      className="bg-transparent text-slate-100 font-mono-num text-xs outline-none flex-1"
                    />
                  </form>
                </div>

                {activeCluster.status === 'Degraded' && (
                  <div
                    className="p-3 rounded-[6px] text-xs"
                    style={{ backgroundColor: 'var(--warn-soft)', border: '1px solid var(--warn)', color: 'var(--warn-text)' }}
                  >
                    Memory pressure detected on node-04 (92%). metrics-server failed to recover.
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </Sheet>

      <Sheet
        open={Boolean(activeRelease)}
        onClose={() => setSheetReleaseId(null)}
        title={activeRelease?.id || ''}
        subtitle={activeRelease ? `${activeRelease.app} · ${activeRelease.region}` : ''}
        badge={activeRelease ? <Badge>{activeRelease.status}</Badge> : null}
        footer={
          <>
            <Button variant="outline" size="sm" onClick={() => setSheetReleaseId(null)}>
              Close
            </Button>
            <Button
              variant="destructive"
              size="sm"
              onClick={() => {
                setReleases((prev) =>
                  prev.map((r) => (r.id === activeRelease.id ? { ...r, status: 'Running', time: 'Just now' } : r))
                );
                showToast(`Triggered rollback for ${activeRelease.id}`, 'warning');
                setSheetReleaseId(null);
              }}
            >
              Trigger Rollback
            </Button>
          </>
        }
      >
        {activeRelease && (
          <div className="space-y-3 text-xs">
            <div className="p-3.5 rounded-[6px] space-y-2" style={{ backgroundColor: 'var(--bg-canvas)', border: '1px solid var(--border)' }}>
              <div className="flex justify-between">
                <span style={{ color: 'var(--text-muted)' }}>Git Commit</span>
                <span className="font-mono-num">{activeRelease.sha}</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: 'var(--text-muted)' }}>Triggered By</span>
                <span>{activeRelease.actor}</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: 'var(--text-muted)' }}>Timestamp</span>
                <span>{activeRelease.time}</span>
              </div>
            </div>
          </div>
        )}
      </Sheet>

      {registerModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/40 backdrop-blur-[2px]" onClick={() => setRegisterModalOpen(false)} />
          <div
            className="cndp-glass-strong relative z-10 w-full max-w-md rounded-[12px] p-5 space-y-4 text-xs"
            style={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-float)' }}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold">Register Kubernetes Cluster</h3>
              <button type="button" onClick={() => setRegisterModalOpen(false)} className="cursor-pointer" style={{ color: 'var(--text-muted)' }}>
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="block mb-1 font-medium" style={{ color: 'var(--text-muted)' }}>Cluster Name</label>
                <input
                  value={newClusterName}
                  onChange={(e) => setNewClusterName(e.target.value)}
                  placeholder="e.g. ap-southeast-1-prod-01"
                  className="w-full h-9 px-3 rounded-[6px] font-mono-num outline-none"
                  style={{ backgroundColor: 'var(--bg-canvas)', border: '1px solid var(--border)' }}
                />
              </div>
              <div>
                <label className="block mb-1 font-medium" style={{ color: 'var(--text-muted)' }}>Region</label>
                <select
                  value={newClusterRegion}
                  onChange={(e) => setNewClusterRegion(e.target.value)}
                  className="w-full h-9 px-3 rounded-[6px] outline-none"
                  style={{ backgroundColor: 'var(--bg-canvas)', border: '1px solid var(--border)', color: 'var(--text-primary)' }}
                >
                  <option value="cn-east-1">cn-east-1</option>
                  <option value="cn-north-1">cn-north-1</option>
                  <option value="us-west-2">us-west-2</option>
                  <option value="eu-central-1">eu-central-1</option>
                </select>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" size="sm" onClick={() => setRegisterModalOpen(false)}>Cancel</Button>
              <Button
                variant="default"
                size="sm"
                onClick={() => {
                  const name = newClusterName.trim() || `cn-east-1-edge-0${clusters.length + 1}`;
                  setClusters((prev) => [
                    {
                      id: `cl-0${prev.length + 1}-new`,
                      name,
                      region: newClusterRegion,
                      version: 'v1.28.4',
                      nodes: 12,
                      pods: 240,
                      cpu: 32,
                      mem: 28,
                      status: 'Ready',
                      argocd: 'Connected',
                    },
                    ...prev,
                  ]);
                  setNewClusterName('');
                  setRegisterModalOpen(false);
                  showToast(`Registered cluster "${name}"`);
                }}
              >
                Connect Cluster
              </Button>
            </div>
          </div>
        </div>
      )}

      {cmdOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4">
          <div className="fixed inset-0 bg-black/40 backdrop-blur-[2px]" onClick={() => setCmdOpen(false)} />
          <div
            className="cndp-glass-strong relative z-10 w-full max-w-lg rounded-[12px] overflow-hidden text-xs"
            style={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-float)' }}
          >
            <div className="flex items-center gap-2 px-3.5 h-11" style={{ borderBottom: '1px solid var(--border)' }}>
              <Search className="w-4 h-4" style={{ color: 'var(--text-muted)' }} />
              <input
                autoFocus
                value={cmdQuery}
                onChange={(e) => setCmdQuery(e.target.value)}
                placeholder="Jump to page, switch theme, or toggle Liquid Glass..."
                className="flex-1 bg-transparent outline-none text-xs"
              />
              <button type="button" onClick={() => setCmdOpen(false)} className="cursor-pointer" style={{ color: 'var(--text-muted)' }}>
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-2 max-h-80 overflow-y-auto space-y-1">
              <div className="px-2 py-1 text-[10px] font-semibold uppercase" style={{ color: 'var(--text-muted)' }}>
                Navigation
              </div>
              {[
                { label: 'CI Pipelines · Swimlane Editor', action: () => { setViewMode('team'); setActivePage('pipelines'); } },
                { label: 'Team Workbench', action: () => { setViewMode('team'); setActivePage('workbench'); } },
                { label: 'Cluster Management (Platform View)', action: () => { setViewMode('platform'); setActivePage('clusters'); } },
                { label: 'Global Overview (Platform View)', action: () => { setViewMode('platform'); setActivePage('overview'); } },
                { label: '3D Theme Tokens & Component Kit', action: () => setActivePage('kit') },
              ]
                .filter((i) => i.label.toLowerCase().includes(cmdQuery.toLowerCase()))
                .map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      item.action();
                      setCmdOpen(false);
                    }}
                    className="w-full text-left px-2.5 py-2 rounded-[6px] cndp-row flex items-center justify-between cursor-pointer"
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="w-3.5 h-3.5" style={{ color: 'var(--text-muted)' }} />
                  </button>
                ))}

              <div className="px-2 pt-2 pb-1 text-[10px] font-semibold uppercase" style={{ color: 'var(--text-muted)' }}>
                3D Theme Controls
              </div>
              <button
                type="button"
                onClick={() => { setSurfaceMode((s) => (s === 'liquid' ? 'crisp' : 'liquid')); setCmdOpen(false); }}
                className="w-full text-left px-2.5 py-2 rounded-[6px] cndp-row flex items-center justify-between cursor-pointer"
              >
                <span>Toggle Surface ({surfaceMode === 'liquid' ? 'Switch to Crisp Flat' : 'Enable Liquid Glass'})</span>
                <Sparkles className="w-3.5 h-3.5" style={{ color: 'var(--primary)' }} />
              </button>
              <button
                type="button"
                onClick={() => { setColorMode((m) => (m === 'light' ? 'dark' : 'light')); setCmdOpen(false); }}
                className="w-full text-left px-2.5 py-2 rounded-[6px] cndp-row flex items-center justify-between cursor-pointer"
              >
                <span>Toggle Appearance ({colorMode === 'light' ? 'Switch to Dark' : 'Switch to Light'})</span>
                {colorMode === 'light' ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
              </button>
              {THEMES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => { setThemeId(t.id); setCmdOpen(false); }}
                  className="w-full text-left px-2.5 py-2 rounded-[6px] cndp-row flex items-center justify-between cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: t.swatch }} />
                    Theme: {t.name}
                  </span>
                  {themeId === t.id && <Check className="w-3.5 h-3.5" style={{ color: 'var(--primary)' }} />}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div
          className="cndp-glass-strong fixed bottom-20 lg:bottom-5 right-4 z-50 px-3.5 py-2.5 rounded-[10px] text-xs font-medium flex items-center gap-2"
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