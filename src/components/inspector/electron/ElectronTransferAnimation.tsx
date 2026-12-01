/**
 * NaCl 离子形成教学动画：Na 原子失去最外层电子转移给 Cl 原子。
 *
 * 教学流程：
 * 第一步：认识中性原子（Na 2,8,1 和 Cl 2,8,7）
 * 第二步：电子转移（Na 的最外层电子向 Cl 移动）
 * 第三步：形成离子（Na → Na⁺，Cl → Cl⁻）
 * 第四步：离子晶体示意（Na⁺ 与 Cl⁻ 交替排列）
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import { elementBySymbol } from '../../../data/elements';
import './electron.css';

const SHELL_COLORS_NA = ['#0f766e', '#2563eb', '#c2410c'];
const SHELL_COLORS_CL = ['#0f766e', '#2563eb', '#7c3aed'];

const VIEW_W = 520;
const VIEW_H = 280;
const NA_CX = 130;
const CL_CX = VIEW_W - 130;
const CENTER_Y = 140;

type Step = 0 | 1 | 2 | 3;

interface ElectronPos {
  x: number;
  y: number;
  baseAngle: number;
  shell: number;
}

export function ElectronTransferAnimation() {
  const reducedMotion = useReducedMotion();
  const [step, setStep] = useState<Step>(0);
  const [playing, setPlaying] = useState(false);
  const [transferProgress, setTransferProgress] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const animFrameRef = useRef<number>(0);

  const naInfo = elementBySymbol('Na');
  const clInfo = elementBySymbol('Cl');
  const naShells = naInfo?.electronShells ?? [2, 8, 1];
  const clShells = clInfo?.electronShells ?? [2, 8, 7];

  const stepLabels = ['认识中性原子', '电子转移', '形成离子', '离子晶体'];
  const totalSteps = 4;

  // 动画自动播放逻辑
  useEffect(() => {
    if (!playing) return;
    if (step === 1) {
      // 电子转移步骤：自动推进 transferProgress
      timerRef.current = setInterval(() => {
        setTransferProgress((prev) => {
          if (prev >= 1) {
            return 1;
          }
          return prev + (reducedMotion ? 0.08 : 0.025);
        });
      }, reducedMotion ? 80 : 30);
    } else if (step === 3) {
      // 最终步骤自动停止
      setPlaying(false);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [playing, step, reducedMotion]);

  // 电子转移完成后自动进入步骤 2
  useEffect(() => {
    if (transferProgress >= 1 && step === 1 && playing) {
      setPlaying(false);
    }
  }, [transferProgress, step, playing]);

  useEffect(() => () => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
  }, []);

  const goStep = useCallback(
    (target: Step) => {
      setPlaying(false);
      setStep(target);
      setTransferProgress(0);
    },
    [],
  );

  const prevStep = () => goStep(Math.max(0, step - 1) as Step);
  const nextStep = () => goStep(Math.min(totalSteps - 1, step + 1) as Step);
  const resetAll = () => goStep(0);
  const togglePlay = () => {
    if (transferProgress >= 1 && step === 1) {
      setTransferProgress(0);
    }
    setPlaying((prev) => !prev);
  };

  // 计算电子在原子周围的分布
  const naElectrons: ElectronPos[] = [];
  const clElectrons: ElectronPos[] = [];
  for (let shell = 0; shell < 3; shell += 1) {
    const naCount = naShells[shell] ?? 0;
    const clCount = step >= 2 ? (clShells[shell] ?? 0) + (shell === 2 ? 1 : 0) : (clShells[shell] ?? 0);
    const naDisplayCount = step >= 2 && shell === 2 ? naCount - 1 : naCount;

    for (let i = 0; i < Math.max(naCount, clCount); i += 1) {
      const angle = (i * 2 * Math.PI) / Math.max(naCount, clCount, 1) + shell * 0.6;
      const radius = 24 + shell * 26;
      if (i < naDisplayCount) {
        naElectrons.push({ x: NA_CX + radius * Math.cos(angle), y: CENTER_Y + radius * Math.sin(angle), baseAngle: angle, shell });
      }
      if (i < clCount) {
        clElectrons.push({ x: CL_CX - radius * Math.cos(angle), y: CENTER_Y + radius * Math.sin(angle), baseAngle: angle, shell });
      }
    }
  }

  // 转移电子的位置（Na 最外层 → Cl 最外层）
  const naOuterElectron = naElectrons.filter((e) => e.shell === 2).pop();
  const transferX = naOuterElectron
    ? naOuterElectron.x + (clElectrons.find((e) => e.shell === 2)?.x ?? CL_CX - 34 - naOuterElectron.x) * transferProgress * (step >= 1 ? 1 : 0)
    : 0;
  const transferY = naOuterElectron ? naOuterElectron.y + (CENTER_Y - 24 - naOuterElectron.y) * transferProgress * 0.3 : 0;

  return (
    <section className="electron-transfer" aria-label="NaCl 离子形成教学动画">
      <h4><Sparkles size={16} /> NaCl 离子形成演示</h4>

      <svg
        className="transfer-diagram"
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        role="img"
        aria-label={`NaCl 离子形成教学动画，当前：${stepLabels[step]}`}
      >
        {/* 背景分隔线 */}
        <line x1={VIEW_W / 2} y1={40} x2={VIEW_W / 2} y2={VIEW_H - 30} stroke="var(--border)" strokeDasharray="6 4" strokeWidth={1} />

        {/* Na 原子核 */}
        <circle cx={NA_CX} cy={CENTER_Y} r={16} fill="#0f766e" stroke="#115e59" strokeWidth={1.5} />
        <text x={NA_CX} y={CENTER_Y + 1} textAnchor="middle" dominantBaseline="central" fill="#fff" fontSize={11} fontWeight={700}>Na</text>

        {/* Na 电子层 */}
        {[1, 2, 3].map((r) => (
          <circle key={`na-ring-${r}`} cx={NA_CX} cy={CENTER_Y} r={24 + (r - 1) * 26} fill="none" stroke={SHELL_COLORS_NA[r - 1]} strokeOpacity={0.28} strokeWidth={1} />
        ))}

        {/* Na 电子 */}
        {naElectrons.map((e, i) => {
          const show = !(step >= 2 && e.shell === 2 && i === naElectrons.filter((el) => el.shell === 2).length - 1);
          if (!show) return null;
          return <circle key={`na-e-${i}`} cx={e.x} cy={e.y} r={3.5} fill={SHELL_COLORS_NA[e.shell]} />;
        })}

        {/* Na 标签 */}
        {step === 0 && <text x={NA_CX} y={CENTER_Y - 68} textAnchor="middle" fill="var(--text-2)" fontSize={11}>Na</text>}
        {step >= 2 && <text x={NA_CX} y={CENTER_Y - 68} textAnchor="middle" fill="var(--primary)" fontSize={12} fontWeight={700}>Na⁺</text>}
        <text x={NA_CX} y={CENTER_Y + 72} textAnchor="middle" fill="var(--text-3)" fontSize={10}>
          {step >= 2 ? '2, 8' : '2, 8, 1'}
        </text>

        {/* Cl 原子核 */}
        <circle cx={CL_CX} cy={CENTER_Y} r={18} fill="#7c3aed" stroke="#5b21b6" strokeWidth={1.5} />
        <text x={CL_CX} y={CENTER_Y + 1} textAnchor="middle" dominantBaseline="central" fill="#fff" fontSize={12} fontWeight={700}>Cl</text>

        {/* Cl 电子层 */}
        {[1, 2, 3].map((r) => (
          <circle key={`cl-ring-${r}`} cx={CL_CX} cy={CENTER_Y} r={24 + (r - 1) * 26} fill="none" stroke={SHELL_COLORS_CL[r - 1]} strokeOpacity={0.28} strokeWidth={1} />
        ))}

        {/* Cl 电子 */}
        {clElectrons.map((e, i) => (
          <circle key={`cl-e-${i}`} cx={e.x} cy={e.y} r={3.5} fill={SHELL_COLORS_CL[e.shell]} />
        ))}

        {/* Cl 标签 */}
        {step === 0 && <text x={CL_CX} y={CENTER_Y - 72} textAnchor="middle" fill="var(--text-2)" fontSize={11}>Cl</text>}
        {step >= 2 && <text x={CL_CX} y={CENTER_Y - 72} textAnchor="middle" fill="var(--danger)" fontSize={12} fontWeight={700}>Cl⁻</text>}
        <text x={CL_CX} y={CENTER_Y + 76} textAnchor="middle" fill="var(--text-3)" fontSize={10}>
          {step >= 2 ? '2, 8, 8' : '2, 8, 7'}
        </text>

        {/* 转移电子 */}
        {step >= 1 && naOuterElectron && (
          <>
            <circle
              cx={transferX}
              cy={transferY}
              r={5}
              fill="#fbbf24"
              stroke="#b45309"
              strokeWidth={1.5}
              opacity={step >= 2 ? 0 : 1}
            >
              <animate attributeName="opacity" values="0.6;1;0.6" dur="0.8s" repeatCount="indefinite" />
            </circle>
            {/* 轨迹虚线 */}
            {step === 1 && transferProgress < 1 && (
              <line
                x1={naOuterElectron.x}
                y1={naOuterElectron.y}
                x2={clElectrons.find((e) => e.shell === 2)?.x ?? CL_CX - 50}
                y2={clElectrons.find((e) => e.shell === 2)?.y ?? CENTER_Y}
                stroke="#fbbf24"
                strokeWidth={1}
                strokeDasharray="4 3"
                opacity={0.4}
              />
            )}
          </>
        )}

        {/* 电子转移箭头 */}
        {step === 1 && (
          <defs>
            <marker id="arrowhead" markerWidth={8} markerHeight={6} refX={7} refY={3} orient="auto">
              <polygon points="0 0, 8 3, 0 6" fill="#fbbf24" />
            </marker>
          </defs>
        )}

        {/* 步骤 3 离子晶体示意 */}
        {step === 3 && (
          <g opacity={0.7}>
            <rect x={NA_CX - 22} y={CENTER_Y + 90} width={44} height={22} rx={4} fill="var(--primary-soft)" stroke="var(--primary)" strokeWidth={1} />
            <text x={NA_CX} y={CENTER_Y + 101} textAnchor="middle" fill="var(--primary)" fontSize={9} fontWeight={600}>Na⁺</text>
            <rect x={CL_CX - 22} y={CENTER_Y + 90} width={44} height={22} rx={4} fill="#fef2f2" stroke="var(--danger)" strokeWidth={1} />
            <text x={CL_CX} y={CENTER_Y + 101} textAnchor="middle" fill="var(--danger)" fontSize={9} fontWeight={600}>Cl⁻</text>
            <text x={VIEW_W / 2} y={CENTER_Y + 130} textAnchor="middle" fill="var(--text-3)" fontSize={10}>
              Na⁺ 与 Cl⁻ 交替排列，形成离子晶体
            </text>
          </g>
        )}
      </svg>

      {/* 步骤说明 */}
      <div className="transfer-step-label">
        <span className="step-badge">{step + 1}/{totalSteps}</span>
        <span>{stepLabels[step]}</span>
      </div>

      {/* 步骤描述 */}
      {step === 0 && <p className="transfer-desc">Na 原子：电子层 2,8,1，最外层 1 个电子；Cl 原子：电子层 2,8,7，最外层 7 个电子。</p>}
      {step === 1 && <p className="transfer-desc">Na 的最外层电子（3s¹）向 Cl 转移。Na 趋于达到 8 电子稳定结构。</p>}
      {step === 2 && <p className="transfer-desc">Na 失去 1 个电子形成 Na⁺（2,8），Cl 得到 1 个电子形成 Cl⁻（2,8,8）。Na → Na⁺ + e⁻，Cl + e⁻ → Cl⁻。</p>}
      {step === 3 && <p className="transfer-desc">Na⁺ 与 Cl⁻ 通过离子键结合，在三维空间交替排列形成 NaCl 离子晶体。可在左侧模型库查看晶体结构。</p>}

      {/* 控制栏 */}
      <div className="transfer-controls" role="group" aria-label="教学步骤控制">
        <button onClick={resetAll} disabled={step === 0 && transferProgress === 0} aria-label="重置">
          <RefreshCw size={14} />
        </button>
        <button onClick={prevStep} disabled={step === 0} aria-label="上一步">
          <ChevronLeft size={15} />
        </button>
        <button onClick={togglePlay} disabled={step !== 1 || transferProgress >= 1} aria-label={playing ? '暂停' : '播放转移'}
          title={step === 1 ? '播放电子转移' : '仅在转移步骤可播放'}
        >
          {playing ? <Pause size={14} /> : <Play size={14} />}
        </button>
        <button onClick={nextStep} disabled={step === totalSteps - 1} aria-label="下一步">
          <ChevronRight size={15} />
        </button>
      </div>
    </section>
  );
}
