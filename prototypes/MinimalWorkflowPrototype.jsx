import React, { useState, useRef, useEffect } from 'react';
import {
  Zap,
  Sparkles,
  GitFork,
  UserCheck,
  Send,
  CheckCircle2,
  Plus,
  Play,
  RotateCcw,
  X,
  Trash2,
  Sun,
  Moon,
  Check,
  Loader2,
  Flag,
  Database,
  Bell,
  Clock,
} from 'lucide-react';

// ============================================================================
// 1. 3D ORTHOGONAL DESIGN TOKENS (4 套国风色系 × 亮/暗模式 × 液态玻璃/极简)
// ============================================================================
const THEMES = [
  { id: 'jade-peach', name: '翠蓝 · 十样锦', swatch: '#418388' },
  { id: 'enamel-yellow', name: '搪磁蓝 · 黄栗留', swatch: '#105A87' },
  { id: 'cloisonne-pink', name: '景泰蓝 · 水红', swatch: '#2975A9' },
  { id: 'purple-celadon', name: '牵牛紫 · 瓷绿', swatch: '#4A214D' },
];

const STYLES = `
  .mw-root {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Segoe UI', sans-serif;
    transition: background-color 0.25s ease, color 0.25s ease;
  }
  .font-mono-num {
    font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
    font-variant-numeric: tabular-nums;
  }

  /* 维度一：明暗中性表面 */
  .mw-root[data-mode="light"] {
    --bg-canvas: #F8FAFA;
    --bg-surface: #FFFFFF;
    --bg-subtle: #F4F4F5;
    --border: #E4E4E7;
    --line: #D4D4D8;
    --dot: rgba(24, 24, 27, 0.08);
    --text-primary: #18181B;
    --text-muted: #71717A;
    --shadow-card: 0 2px 8px rgba(15, 23, 42, 0.04);
    --shadow-float: 0 16px 40px -12px rgba(15, 23, 42, 0.14);
    --error: #D65A4F;
  }
  .mw-root[data-mode="dark"] {
    --bg-canvas: #0B0F17;
    --bg-surface: #121824;
    --bg-subtle: #1A2233;
    --border: #243044;
    --line: #334155;
    --dot: rgba(241, 245, 249, 0.08);
    --text-primary: #F1F5F9;
    --text-muted: #94A3B8;
    --shadow-card: 0 4px 12px rgba(0, 0, 0, 0.28);
    --shadow-float: 0 20px 48px -12px rgba(0, 0, 0, 0.6);
    --error: #F87171;
  }

  /* 维度二：4 套国风色系 */
  .mw-root[data-theme="jade-peach"][data-mode="light"] {
    --primary: #418388; --primary-fg: #FFFFFF; --primary-soft: #EBF3F4; --primary-border: #C4DCDF;
    --warn: #E59876; --warn-soft: #FDF2ED; --warn-text: #9A4A2E;
    --success: #2E9E7B; --success-soft: #ECFDF5; --success-text: #0F766E;
    --amb-1: rgba(65, 131, 136, 0.22); --amb-2: rgba(246, 199, 179, 0.34); --amb-3: rgba(167, 243, 208, 0.20);
  }
  .mw-root[data-theme="jade-peach"][data-mode="dark"] {
    --primary: #5BA8AE; --primary-fg: #081C1E; --primary-soft: rgba(91, 168, 174, 0.18); --primary-border: rgba(91, 168, 174, 0.42);
    --warn: #F6C7B3; --warn-soft: rgba(246, 199, 179, 0.14); --warn-text: #F6C7B3;
    --success: #34D399; --success-soft: rgba(52, 211, 153, 0.14); --success-text: #6EE7B7;
    --amb-1: rgba(65, 131, 136, 0.34); --amb-2: rgba(246, 199, 179, 0.18); --amb-3: rgba(52, 211, 153, 0.12);
  }

  .mw-root[data-theme="enamel-yellow"][data-mode="light"] {
    --primary: #105A87; --primary-fg: #FFFFFF; --primary-soft: #E8F1F7; --primary-border: #BDD7EB;
    --warn: #E5B82E; --warn-soft: #FEF9E7; --warn-text: #8A6100;
    --success: #10B981; --success-soft: #ECFDF5; --success-text: #047857;
    --amb-1: rgba(16, 90, 135, 0.20); --amb-2: rgba(249, 214, 92, 0.30); --amb-3: rgba(189, 215, 235, 0.28);
  }
  .mw-root[data-theme="enamel-yellow"][data-mode="dark"] {
    --primary: #3B8CC2; --primary-fg: #071926; --primary-soft: rgba(59, 140, 194, 0.18); --primary-border: rgba(59, 140, 194, 0.42);
    --warn: #F9D65C; --warn-soft: rgba(249, 214, 92, 0.14); --warn-text: #FDE047;
    --success: #34D399; --success-soft: rgba(52, 211, 153, 0.14); --success-text: #6EE7B7;
    --amb-1: rgba(59, 140, 194, 0.32); --amb-2: rgba(249, 214, 92, 0.16); --amb-3: rgba(16, 90, 135, 0.26);
  }

  .mw-root[data-theme="cloisonne-pink"][data-mode="light"] {
    --primary: #2975A9; --primary-fg: #FFFFFF; --primary-soft: #EAF3F9; --primary-border: #C0DCF0;
    --warn: #DF9AA9; --warn-soft: #FDF2F5; --warn-text: #9A344E;
    --success: #16A34A; --success-soft: #F0FDF4; --success-text: #15803D;
    --amb-1: rgba(41, 117, 169, 0.20); --amb-2: rgba(238, 198, 207, 0.38); --amb-3: rgba(192, 220, 240, 0.28);
  }
  .mw-root[data-theme="cloisonne-pink"][data-mode="dark"] {
    --primary: #50A1D8; --primary-fg: #081C2B; --primary-soft: rgba(80, 161, 216, 0.18); --primary-border: rgba(80, 161, 216, 0.42);
    --warn: #EEC6CF; --warn-soft: rgba(238, 198, 207, 0.14); --warn-text: #F5CED7;
    --success: #4ADE80; --success-soft: rgba(74, 222, 128, 0.14); --success-text: #86EFAC;
    --amb-1: rgba(80, 161, 216, 0.32); --amb-2: rgba(238, 198, 207, 0.20); --amb-3: rgba(41, 117, 169, 0.24);
  }

  .mw-root[data-theme="purple-celadon"][data-mode="light"] {
    --primary: #4A214D; --primary-fg: #FFFFFF; --primary-soft: #F4EFF5; --primary-border: #DACCE0;
    --warn: #D49A3A; --warn-soft: #FEF8EB; --warn-text: #8A5A12;
    --success: #8BB6A3; --success-soft: #EEF6F2; --success-text: #2F644F;
    --amb-1: rgba(74, 33, 77, 0.16); --amb-2: rgba(139, 182, 163, 0.34); --amb-3: rgba(218, 204, 224, 0.32);
  }
  .mw-root[data-theme="purple-celadon"][data-mode="dark"] {
    --primary: #B879BD; --primary-fg: #1F0B21; --primary-soft: rgba(184, 121, 189, 0.18); --primary-border: rgba(184, 121, 189, 0.42);
    --warn: #FBBF24; --warn-soft: rgba(245, 158, 11, 0.14); --warn-text: #FCD34D;
    --success: #8BB6A3; --success-soft: rgba(139, 182, 163, 0.16); --success-text: #A7D0BE;
    --amb-1: rgba(184, 121, 189, 0.28); --amb-2: rgba(139, 182, 163, 0.22); --amb-3: rgba(74, 33, 77, 0.34);
  }

  /* 维度三：画布微点阵 + Liquid Glass 光学材质 */
  .mw-canvas-bg {
    background-image: radial-gradient(var(--dot) 1px, transparent 1px);
    background-size: 22px 22px;
  }
  .mw-root[data-surface="liquid"] .mw-canvas-bg {
    background-image:
      radial-gradient(var(--dot) 1px, transparent 1px),
      radial-gradient(at 14% 12%, var(--amb-1) 0px, transparent 50%),
      radial-gradient(at 88% 20%, var(--amb-2) 0px, transparent 48%),
      radial-gradient(at 50% 88%, var(--amb-3) 0px, transparent 52%);
    background-size: 22px 22px, 100% 100%, 100% 100%, 100% 100%;
    background-attachment: fixed;
  }

  .mw-root[data-surface="liquid"][data-mode="light"] .mw-glass {
    background-color: rgba(255, 255, 255, 0.68) !important;
    backdrop-filter: blur(22px) saturate(190%);
    -webkit-backdrop-filter: blur(22px) saturate(190%);
    border-color: rgba(255, 255, 255, 0.84) !important;
    box-shadow: 0 8px 28px rgba(15, 23, 42, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.96) !important;
  }
  .mw-root[data-surface="liquid"][data-mode="dark"] .mw-glass {
    background-color: rgba(18, 25, 40, 0.64) !important;
    backdrop-filter: blur(24px) saturate(185%);
    -webkit-backdrop-filter: blur(24px) saturate(185%);
    border-color: rgba(255, 255, 255, 0.14) !important;
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.18) !important;
  }

  .mw-root[data-surface="liquid"][data-mode="light"] .mw-glass-float {
    background-color: rgba(255, 255, 255, 0.78) !important;
    backdrop-filter: blur(28px) saturate(210%);
    -webkit-backdrop-filter: blur(28px) saturate(210%);
    border-color: rgba(255, 255, 255, 0.9) !important;
    box-shadow: 0 20px 50px rgba(15, 23, 42, 0.14), inset 0 1.5px 0 rgba(255, 255, 255, 0.98) !important;
  }
  .mw-root[data-surface="liquid"][data-mode="dark"] .mw-glass-float {
    background-color: rgba(15, 23, 42, 0.76) !important;
    backdrop-filter: blur(28px) saturate(200%);
    -webkit-backdrop-filter: blur(28px) saturate(200%);
    border-color: rgba(255, 255, 255, 0.16) !important;
    box-shadow: 0 24px 56px rgba(0, 0, 0, 0.62), inset 0 1px 0 rgba(255, 255, 255, 0.22) !important;
  }

  @keyframes mwGlow {
    0% { box-shadow: 0 0 0 0 var(--primary-border); }
    70% { box-shadow: 0 0 0 8px transparent; }
    100% { box-shadow: 0 0 0 0 transparent; }
  }
  .mw-running {
    animation: mwGlow 1.6s infinite;
  }
`;

// ============================================================================
// 2. NODE TYPE CATALOG & INITIAL CLEAN WORKFLOW DATA
// ============================================================================
const NODE_TYPES = {
  trigger: { label: '触发器', icon: Zap, color: 'var(--primary)', bg: 'var(--primary-soft)' },
  ai: { label: 'AI 处理', icon: Sparkles, color: 'var(--primary)', bg: 'var(--primary-soft)' },
  condition: { label: '条件分支', icon: GitFork, color: 'var(--warn-text)', bg: 'var(--warn-soft)' },
  approval: { label: '人工审批', icon: UserCheck, color: 'var(--warn-text)', bg: 'var(--warn-soft)' },
  notify: { label: '发送通知', icon: Send, color: 'var(--success-text)', bg: 'var(--success-soft)' },
  data: { label: '数据写入', icon: Database, color: 'var(--primary)', bg: 'var(--primary-soft)' },
  delay: { label: '定时等待', icon: Clock, color: 'var(--text-muted)', bg: 'var(--bg-subtle)' },
};

const INSERT_TEMPLATES = [
  { type: 'ai', title: 'AI 智能处理', desc: '调用大模型提取关键信息', config: 'Model: Gemini 2.5 Flash · JSON 输出' },
  { type: 'approval', title: '负责人审批', desc: '发送审批卡片等待确认', config: '审批人: 业务主管 · 超时 2h 提醒' },
  { type: 'notify', title: '消息通知', desc: '推送至飞书 / 钉钉 / 邮件', config: '渠道: 飞书群机器人' },
  { type: 'data', title: '写入记录', desc: '更新数据库或工单系统', config: '目标: 工单主表 (Update)' },
  { type: 'delay', title: '延时等待', desc: '暂停流程等待指定时长', config: '等待时长: 15 分钟' },
];

const INITIAL_FLOW = {
  name: '智能工单分流工作流',
  preNodes: [
    {
      id: 'n-trigger',
      type: 'trigger',
      title: '收到新工单',
      desc: '客户提交表单或 Webhook 触发',
      config: 'POST /hooks/ticket-created',
    },
    {
      id: 'n-ai',
      type: 'ai',
      title: 'AI 意图与紧急度识别',
      desc: '自动摘要问题并判定优先级 (P0–P3)',
      config: '输出字段: priority, category, summary',
    },
  ],
  condition: {
    id: 'n-cond',
    type: 'condition',
    title: '是否为高优先级工单？',
    desc: 'priority == "P0" 或 涉及核心交易',
    config: 'priority == "P0" || tags.includes("vip")',
  },
  trueBranch: [
    {
      id: 'n-approve',
      type: 'approval',
      title: '值班负责人确认',
      desc: '推送加急审批卡片至值班主管',
      config: '审批人: @oncall-lead · 15 分钟升级',
    },
    {
      id: 'n-alert',
      type: 'notify',
      title: '拉起应急协同群',
      desc: '自动建群并同步工单摘要与负责人',
      config: '渠道: 飞书应急群 + 电话提醒',
    },
  ],
  falseBranch: [
    {
      id: 'n-reply',
      type: 'notify',
      title: '发送标准处理指引',
      desc: '匹配知识库方案并自动邮件回复',
      config: '模板: standard-auto-reply-v2',
    },
    {
      id: 'n-archive',
      type: 'data',
      title: '归档至常规处理队列',
      desc: '分配给次日值班客服跟进',
      config: '目标队列: normal-support-queue',
    },
  ],
};

// ============================================================================
// 3. MAIN MINIMALIST WORKFLOW COMPONENT
// ============================================================================
export default function App() {
  // 3D Theme State
  const [themeId, setThemeId] = useState('jade-peach');
  const [colorMode, setColorMode] = useState('light');
  const [surfaceMode, setSurfaceMode] = useState('liquid');

  // Workflow Data State
  const [flow, setFlow] = useState(INITIAL_FLOW);
  const [selectedId, setSelectedId] = useState(null);
  const [pickerTarget, setPickerTarget] = useState(null); // { section: 'preNodes'|'trueBranch'|'falseBranch', index: number }

  // Simulation State
  const [isRunning, setIsRunning] = useState(false);
  const [testBranch, setTestBranch] = useState('true'); // 'true' | 'false'
  const [nodeStatus, setNodeStatus] = useState({}); // { [id]: { state: 'running'|'done', ms?: number } }
  const [endDone, setEndDone] = useState(false);
  const [toast, setToast] = useState(null);
  const timersRef = useRef([]);

  useEffect(() => {
    return () => timersRef.current.forEach(clearTimeout);
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  // Find selected node across all sections
  const findNode = (id) => {
    if (!id) return null;
    if (flow.condition.id === id) return { node: flow.condition, section: 'condition' };
    for (const section of ['preNodes', 'trueBranch', 'falseBranch']) {
      const found = flow[section].find((n) => n.id === id);
      if (found) return { node: found, section };
    }
    return null;
  };

  const selectedEntry = findNode(selectedId);

  // Update node fields in Inspector
  const updateNode = (id, patch) => {
    setFlow((prev) => {
      if (prev.condition.id === id) {
        return { ...prev, condition: { ...prev.condition, ...patch } };
      }
      return {
        ...prev,
        preNodes: prev.preNodes.map((n) => (n.id === id ? { ...n, ...patch } : n)),
        trueBranch: prev.trueBranch.map((n) => (n.id === id ? { ...n, ...patch } : n)),
        falseBranch: prev.falseBranch.map((n) => (n.id === id ? { ...n, ...patch } : n)),
      };
    });
  };

  // Insert node at specific connector index
  const insertNode = (template) => {
    if (!pickerTarget) return;
    const { section, index } = pickerTarget;
    const newNode = {
      id: `n-${Date.now().toString().slice(-4)}`,
      type: template.type,
      title: template.title,
      desc: template.desc,
      config: template.config,
    };
    setFlow((prev) => {
      const list = [...prev[section]];
      list.splice(index, 0, newNode);
      return { ...prev, [section]: list };
    });
    setPickerTarget(null);
    setSelectedId(newNode.id);
    showToast(`已添加节点「${template.title}」`);
  };

  // Delete selected node (cannot delete trigger or condition root)
  const deleteSelected = () => {
    if (!selectedEntry) return;
    const { node, section } = selectedEntry;
    if (node.type === 'trigger' || section === 'condition') return;
    setFlow((prev) => ({
      ...prev,
      [section]: prev[section].filter((n) => n.id !== node.id),
    }));
    setSelectedId(null);
    showToast(`已移除节点「${node.title}」`);
  };

  // Run lightweight step-by-step simulation
  const handleRunSimulation = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    setNodeStatus({});
    setEndDone(false);
    setIsRunning(true);

    const branchList = testBranch === 'true' ? flow.trueBranch : flow.falseBranch;
    const sequence = [...flow.preNodes, flow.condition, ...branchList];

    let delay = 150;
    sequence.forEach((node) => {
      const startTimer = setTimeout(() => {
        setNodeStatus((prev) => ({ ...prev, [node.id]: { state: 'running' } }));
      }, delay);

      const stepMs = node.type === 'ai' ? 320 : node.type === 'approval' ? 280 : 120;
      delay += 520;

      const doneTimer = setTimeout(() => {
        setNodeStatus((prev) => ({ ...prev, [node.id]: { state: 'done', ms: stepMs } }));
      }, delay);

      timersRef.current.push(startTimer, doneTimer);
      delay += 140;
    });

    const finishTimer = setTimeout(() => {
      setEndDone(true);
      setIsRunning(false);
      showToast(`试运行完成 · 命中「${testBranch === 'true' ? '是' : '否'}」分支`);
    }, delay + 120);

    timersRef.current.push(finishTimer);
  };

  const handleReset = () => {
    timersRef.current.forEach(clearTimeout);
    setIsRunning(false);
    setNodeStatus({});
    setEndDone(false);
  };

  // Reusable Connector Line with Inline "+" Button
  const renderConnector = (section, index, active = false) => (
    <div className="relative flex flex-col items-center justify-center h-11 shrink-0 group">
      <div
        className="w-[1.5px] h-full transition-colors duration-300"
        style={{ backgroundColor: active ? 'var(--primary)' : 'var(--line)' }}
      />
      <button
        type="button"
        title="在此处插入节点"
        onClick={(e) => {
          e.stopPropagation();
          setPickerTarget({ section, index });
        }}
        className="mw-glass absolute w-6 h-6 rounded-full flex items-center justify-center transition-all duration-150 cursor-pointer hover:scale-115"
        style={{
          backgroundColor: 'var(--bg-surface)',
          border: '1px solid var(--border)',
          color: 'var(--text-muted)',
        }}
      >
        <Plus className="w-3.5 h-3.5" />
      </button>
    </div>
  );

  // Reusable Minimal Node Card
  const renderNodeCard = (node, compact = false) => {
    const meta = NODE_TYPES[node.type] || NODE_TYPES.data;
    const Icon = meta.icon;
    const isSelected = selectedId === node.id;
    const runInfo = nodeStatus[node.id];
    const isNodeRunning = runInfo?.state === 'running';
    const isNodeDone = runInfo?.state === 'done';

    return (
      <button
        key={node.id}
        type="button"
        onClick={() => setSelectedId(node.id)}
        className={`mw-glass text-left rounded-2xl p-3.5 transition-all duration-200 cursor-pointer w-full ${
          compact ? 'max-w-[260px]' : 'max-w-[300px]'
        } ${isNodeRunning ? 'mw-running' : ''}`}
        style={{
          backgroundColor: 'var(--bg-surface)',
          border: isSelected || isNodeRunning
            ? '1.5px solid var(--primary)'
            : isNodeDone
            ? '1.5px solid var(--success)'
            : '1px solid var(--border)',
          boxShadow: isSelected ? '0 0 0 4px var(--primary-soft)' : 'var(--shadow-card)',
        }}
      >
        <div className="flex items-start gap-3">
          {/* Icon Badge */}
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
            style={{ backgroundColor: meta.bg, color: meta.color }}
          >
            <Icon className="w-4 h-4" />
          </div>

          {/* Minimal Title & 1-Line Subtitle */}
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[13px] font-semibold truncate">{node.title}</span>
              {isNodeRunning && <Loader2 className="w-3.5 h-3.5 shrink-0 animate-spin" style={{ color: 'var(--primary)' }} />}
              {isNodeDone && <CheckCircle2 className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--success)' }} />}
            </div>
            <p className="text-[11px] mt-0.5 truncate" style={{ color: 'var(--text-muted)' }}>
              {node.desc}
            </p>
            {isNodeDone && (
              <div className="mt-1.5 inline-flex items-center gap-1 text-[10px] font-mono-num" style={{ color: 'var(--success-text)' }}>
                <span>已执行 · {runInfo.ms}ms</span>
              </div>
            )}
          </div>
        </div>
      </button>
    );
  };

  return (
    <div
      className="mw-root min-h-screen relative overflow-x-hidden"
      data-theme={themeId}
      data-mode={colorMode}
      data-surface={surfaceMode}
      style={{ backgroundColor: 'var(--bg-canvas)', color: 'var(--text-primary)' }}
    >
      <style>{STYLES}</style>

      {/* ==================== FLOATING MINIMAL TOP PILL BAR ==================== */}
      <header className="fixed top-3.5 left-3.5 right-3.5 z-30 flex justify-center pointer-events-none">
        <div
          className="mw-glass pointer-events-auto w-full max-w-4xl h-12 px-3 sm:px-4 rounded-full flex items-center justify-between gap-2"
          style={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border)' }}
        >
          {/* Left: Title */}
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center shrink-0"
              style={{ backgroundColor: 'var(--primary)', color: 'var(--primary-fg)' }}
            >
              <GitFork className="w-3.5 h-3.5" />
            </div>
            <span className="text-xs sm:text-sm font-semibold truncate">{flow.name}</span>
          </div>

          {/* Right: Run + 3D Theme Mini Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* 4 Chinese Palettes */}
            <div
              className="hidden sm:flex items-center gap-1 p-1 rounded-full"
              style={{ backgroundColor: 'var(--bg-subtle)' }}
              title="切换国风色系"
            >
              {THEMES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  title={t.name}
                  onClick={() => setThemeId(t.id)}
                  className="w-4 h-4 rounded-full flex items-center justify-center transition-transform cursor-pointer"
                  style={{
                    backgroundColor: t.swatch,
                    transform: themeId === t.id ? 'scale(1.15)' : 'scale(0.9)',
                  }}
                >
                  {themeId === t.id && <Check className="w-2.5 h-2.5 text-white" />}
                </button>
              ))}
            </div>

            {/* Liquid Glass Toggle */}
            <button
              type="button"
              onClick={() => setSurfaceMode((s) => (s === 'liquid' ? 'crisp' : 'liquid'))}
              title="切换液态玻璃 / 极简材质"
              className="h-8 px-2.5 rounded-full inline-flex items-center gap-1 text-xs font-medium cursor-pointer"
              style={
                surfaceMode === 'liquid'
                  ? { backgroundColor: 'var(--primary-soft)', color: 'var(--primary)' }
                  : { backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)' }
              }
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span className="hidden md:inline">{surfaceMode === 'liquid' ? '玻璃' : '极简'}</span>
            </button>

            {/* Light / Dark Toggle */}
            <button
              type="button"
              onClick={() => setColorMode((m) => (m === 'light' ? 'dark' : 'light'))}
              title="切换明暗模式"
              className="h-8 w-8 rounded-full inline-flex items-center justify-center cursor-pointer"
              style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-primary)' }}
            >
              {colorMode === 'light' ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
            </button>

            {/* Run / Reset Button */}
            {Object.keys(nodeStatus).length > 0 && !isRunning && (
              <button
                type="button"
                onClick={handleReset}
                title="重置状态"
                className="h-8 w-8 rounded-full inline-flex items-center justify-center cursor-pointer"
                style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)' }}
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}

            <button
              type="button"
              disabled={isRunning}
              onClick={handleRunSimulation}
              className="h-8 px-3.5 rounded-full inline-flex items-center gap-1.5 text-xs font-medium cursor-pointer transition-opacity hover:opacity-90 disabled:opacity-60"
              style={{ backgroundColor: 'var(--primary)', color: 'var(--primary-fg)' }}
            >
              {isRunning ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isRunning ? '运行中' : '试运行'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* ==================== FULL-BLEED BREATHING WORKFLOW CANVAS ==================== */}
      <main
        className="mw-canvas-bg min-h-screen pt-24 pb-28 px-4 flex flex-col items-center"
        onClick={() => setPickerTarget(null)}
      >
        {/* 1. Main Pre-Branch Nodes (Trigger -> AI) */}
        <div className="w-full flex flex-col items-center">
          {flow.preNodes.map((node, idx) => (
            <React.Fragment key={node.id}>
              {renderNodeCard(node)}
              {renderConnector('preNodes', idx + 1, nodeStatus[node.id]?.state === 'done')}
            </React.Fragment>
          ))}

          {/* 2. Condition Root Node */}
          {renderNodeCard(flow.condition)}

          {/* 3. Fork Connector & Branch Switcher */}
          <div className="w-full max-w-[600px] flex flex-col items-center">
            <div
              className="w-[1.5px] h-6 transition-colors"
              style={{ backgroundColor: nodeStatus[flow.condition.id]?.state === 'done' ? 'var(--primary)' : 'var(--line)' }}
            />
            {/* Horizontal Split Bar (Desktop) */}
            <div className="hidden sm:block w-[52%] h-[1.5px]" style={{ backgroundColor: 'var(--line)' }} />

            {/* Two Branches Grid */}
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 mt-4 sm:mt-0">
              {/* TRUE BRANCH */}
              <div className="flex flex-col items-center">
                <div className="hidden sm:block w-[1.5px] h-5" style={{ backgroundColor: testBranch === 'true' && nodeStatus[flow.condition.id]?.state === 'done' ? 'var(--primary)' : 'var(--line)' }} />
                <button
                  type="button"
                  onClick={() => setTestBranch('true')}
                  title="点击设为试运行命中分支"
                  className="mb-3 px-2.5 py-0.5 rounded-full text-[11px] font-medium cursor-pointer transition-all"
                  style={
                    testBranch === 'true'
                      ? { backgroundColor: 'var(--primary-soft)', color: 'var(--primary)', border: '1px solid var(--primary-border)' }
                      : { backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)', border: '1px solid var(--border)' }
                  }
                >
                  是 · 高优先级 {testBranch === 'true' ? '✓' : ''}
                </button>

                {flow.trueBranch.map((node, idx) => (
                  <React.Fragment key={node.id}>
                    {renderNodeCard(node, true)}
                    {renderConnector('trueBranch', idx + 1, nodeStatus[node.id]?.state === 'done')}
                  </React.Fragment>
                ))}
              </div>

              {/* FALSE BRANCH */}
              <div className="flex flex-col items-center">
                <div className="hidden sm:block w-[1.5px] h-5" style={{ backgroundColor: testBranch === 'false' && nodeStatus[flow.condition.id]?.state === 'done' ? 'var(--primary)' : 'var(--line)' }} />
                <button
                  type="button"
                  onClick={() => setTestBranch('false')}
                  title="点击设为试运行命中分支"
                  className="mb-3 px-2.5 py-0.5 rounded-full text-[11px] font-medium cursor-pointer transition-all"
                  style={
                    testBranch === 'false'
                      ? { backgroundColor: 'var(--primary-soft)', color: 'var(--primary)', border: '1px solid var(--primary-border)' }
                      : { backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)', border: '1px solid var(--border)' }
                  }
                >
                  否 · 常规工单 {testBranch === 'false' ? '✓' : ''}
                </button>

                {flow.falseBranch.map((node, idx) => (
                  <React.Fragment key={node.id}>
                    {renderNodeCard(node, true)}
                    {renderConnector('falseBranch', idx + 1, nodeStatus[node.id]?.state === 'done')}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Merge Bar (Desktop) */}
            <div className="hidden sm:block w-[52%] h-[1.5px]" style={{ backgroundColor: 'var(--line)' }} />
            <div
              className="w-[1.5px] h-6"
              style={{ backgroundColor: endDone ? 'var(--success)' : 'var(--line)' }}
            />
          </div>

          {/* 4. Minimal End Pill */}
          <div
            className="mw-glass px-4 py-2 rounded-full inline-flex items-center gap-2 text-xs font-medium"
            style={{
              backgroundColor: 'var(--bg-surface)',
              border: endDone ? '1.5px solid var(--success)' : '1px solid var(--border)',
              color: endDone ? 'var(--success-text)' : 'var(--text-muted)',
            }}
          >
            {endDone ? <CheckCircle2 className="w-3.5 h-3.5" style={{ color: 'var(--success)' }} /> : <Flag className="w-3.5 h-3.5" />}
            <span>{endDone ? '流程执行完成' : '流程结束'}</span>
          </div>
        </div>
      </main>

      {/* ==================== MOBILE FLOATING PALETTE BAR (< sm) ==================== */}
      <div className="sm:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-30">
        <div
          className="mw-glass-float px-3 py-2 rounded-full flex items-center gap-2.5"
          style={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border)' }}
        >
          {THEMES.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setThemeId(t.id)}
              className="w-5 h-5 rounded-full flex items-center justify-center cursor-pointer"
              style={{
                backgroundColor: t.swatch,
                transform: themeId === t.id ? 'scale(1.15)' : 'scale(0.9)',
              }}
            >
              {themeId === t.id && <Check className="w-3 h-3 text-white" />}
            </button>
          ))}
        </div>
      </div>

      {/* ==================== FLOATING NODE INSERT PICKER MODAL ==================== */}
      {pickerTarget && (
        <div className="fixed inset-0 z-40 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/25 backdrop-blur-[2px]" onClick={() => setPickerTarget(null)} />
          <div
            className="mw-glass-float relative z-10 w-full max-w-xs rounded-2xl p-3 space-y-1.5"
            style={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border)' }}
          >
            <div className="px-2 py-1 flex items-center justify-between">
              <span className="text-xs font-semibold">添加工作流节点</span>
              <button type="button" onClick={() => setPickerTarget(null)} className="cursor-pointer" style={{ color: 'var(--text-muted)' }}>
                <X className="w-4 h-4" />
              </button>
            </div>
            {INSERT_TEMPLATES.map((tpl) => {
              const meta = NODE_TYPES[tpl.type];
              const Icon = meta.icon;
              return (
                <button
                  key={tpl.type}
                  type="button"
                  onClick={() => insertNode(tpl)}
                  className="w-full p-2.5 rounded-xl flex items-center gap-3 text-left transition-colors cursor-pointer hover:opacity-85"
                  style={{ backgroundColor: 'var(--bg-subtle)' }}
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                    style={{ backgroundColor: meta.bg, color: meta.color }}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold">{tpl.title}</div>
                    <div className="text-[11px] truncate" style={{ color: 'var(--text-muted)' }}>
                      {tpl.desc}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ==================== FLOATING RIGHT INSPECTOR PANEL ==================== */}
      {selectedEntry && (
        <div className="fixed inset-0 z-40 pointer-events-none flex justify-end">
          <div
            className="fixed inset-0 sm:bg-transparent bg-black/30 pointer-events-auto"
            onClick={() => setSelectedId(null)}
          />
          <aside
            className="mw-glass-float pointer-events-auto relative z-10 mt-20 mb-4 mr-4 ml-4 sm:ml-0 w-full sm:w-[330px] rounded-2xl flex flex-col overflow-hidden"
            style={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border)' }}
          >
            <div className="px-4 py-3.5 flex items-center justify-between" style={{ borderBottom: '1px solid var(--border)' }}>
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-xs font-semibold truncate">{NODE_TYPES[selectedEntry.node.type]?.label}配置</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className="p-1 rounded-lg cursor-pointer"
                style={{ color: 'var(--text-muted)' }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs">
              <div>
                <label className="block mb-1.5 font-medium" style={{ color: 'var(--text-muted)' }}>节点名称</label>
                <input
                  value={selectedEntry.node.title}
                  onChange={(e) => updateNode(selectedEntry.node.id, { title: e.target.value })}
                  className="w-full h-9 px-3 rounded-xl outline-none"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border)' }}
                />
              </div>

              <div>
                <label className="block mb-1.5 font-medium" style={{ color: 'var(--text-muted)' }}>简短说明</label>
                <input
                  value={selectedEntry.node.desc}
                  onChange={(e) => updateNode(selectedEntry.node.id, { desc: e.target.value })}
                  className="w-full h-9 px-3 rounded-xl outline-none"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border)' }}
                />
              </div>

              <div>
                <label className="block mb-1.5 font-medium" style={{ color: 'var(--text-muted)' }}>
                  {selectedEntry.node.type === 'condition' ? '判断规则' : '执行参数'}
                </label>
                <textarea
                  rows={3}
                  value={selectedEntry.node.config}
                  onChange={(e) => updateNode(selectedEntry.node.id, { config: e.target.value })}
                  className="w-full p-3 rounded-xl font-mono-num text-[11px] outline-none resize-none"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border)' }}
                />
              </div>

              {selectedEntry.node.type === 'condition' && (
                <div className="p-3 rounded-xl space-y-2" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                  <div className="font-medium">试运行模拟命中分支</div>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { val: 'true', label: '命中「是」' },
                      { val: 'false', label: '命中「否」' },
                    ].map((opt) => (
                      <button
                        key={opt.val}
                        type="button"
                        onClick={() => setTestBranch(opt.val)}
                        className="h-8 rounded-lg font-medium cursor-pointer"
                        style={
                          testBranch === opt.val
                            ? { backgroundColor: 'var(--primary)', color: 'var(--primary-fg)' }
                            : { backgroundColor: 'var(--bg-surface)', color: 'var(--text-muted)', border: '1px solid var(--border)' }
                        }
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="px-4 py-3 flex items-center justify-between gap-2" style={{ borderTop: '1px solid var(--border)' }}>
              {selectedEntry.node.type !== 'trigger' && selectedEntry.section !== 'condition' ? (
                <button
                  type="button"
                  onClick={deleteSelected}
                  className="h-8 px-3 rounded-xl text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                  style={{ color: 'var(--error)', backgroundColor: 'var(--bg-subtle)' }}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  删除
                </button>
              ) : (
                <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>核心节点不可删除</span>
              )}
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className="h-8 px-4 rounded-xl text-xs font-medium cursor-pointer"
                style={{ backgroundColor: 'var(--primary)', color: 'var(--primary-fg)' }}
              >
                完成
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* ==================== MINIMAL FLOATING TOAST ==================== */}
      {toast && (
        <div
          className="mw-glass-float fixed bottom-16 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full text-xs font-medium flex items-center gap-2 whitespace-nowrap"
          style={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border)' }}
        >
          <Bell className="w-3.5 h-3.5" style={{ color: 'var(--primary)' }} />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}