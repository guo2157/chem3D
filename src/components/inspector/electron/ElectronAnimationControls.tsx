/**
 * 电子填充动画控制。
 * 按能级顺序逐电子填入轨道，直观展示轨道填充过程。
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';
import { useReducedMotion } from '../../../hooks/useReducedMotion';

/** 填充步骤：每一步对应填充一个电子到特定亚层。 */
export interface FillStep {
  /** 亚层记号，如 3d。 */
  orbitalLabel: string;
  /** 该步骤后此亚层已填充的电子数。 */
  filledCount: number;
  /** 该步骤后已填充的总电子数。 */
  totalFilled: number;
  /** 亚层 n。 */
  n: number;
  /** 亚层 l。 */
  l: string;
}

export interface ElectronAnimationControlsProps {
  /** 按顺序的填充步骤。 */
  steps: readonly FillStep[];
  /** 当前步骤索引（从 0 开始），-1 表示未开始。 */
  stepIndex: number;
  /** 步骤变化回调。 */
  onStepChange: (index: number) => void;
}

export function ElectronAnimationControls({ steps, stepIndex, onStepChange }: ElectronAnimationControlsProps) {
  const reducedMotion = useReducedMotion();
  const [playing, setPlaying] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const canPrev = stepIndex > -1;
  const canNext = stepIndex < steps.length - 1;
  const currentStep = stepIndex >= 0 ? steps[stepIndex] : null;
  const intervalMs = reducedMotion ? 800 : 420;

  const stopPlaying = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setPlaying(false);
  }, []);

  useEffect(() => {
    if (!playing) return;
    if (stepIndex >= steps.length - 1) {
      stopPlaying();
      return;
    }
    timerRef.current = setInterval(() => {
      onStepChange(stepIndex + 1);
    }, intervalMs);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [playing, stepIndex, steps.length, intervalMs, onStepChange, stopPlaying]);

  // 当外部 stepIndex 到末尾时自动停止
  useEffect(() => {
    if (stepIndex >= steps.length - 1 && playing) {
      stopPlaying();
    }
  }, [stepIndex, steps.length, playing, stopPlaying]);

  // 组件卸载时清理定时器
  useEffect(() => () => stopPlaying(), [stopPlaying]);

  if (!steps.length) return null;

  return (
    <div className="orbital-animation-controls" role="group" aria-label="电子填充动画控制">
      <button
        onClick={() => onStepChange(-1)}
        disabled={stepIndex === -1}
        aria-label="重置"
        title="重置"
      >
        <RotateCcw aria-hidden="true" />
      </button>
      <button
        onClick={() => onStepChange(Math.max(-1, stepIndex - 1))}
        disabled={!canPrev}
        aria-label="上一步"
      >
        <ChevronLeft aria-hidden="true" />
      </button>
      <button
        onClick={() => setPlaying((prev) => {
          if (prev) return false;
          if (stepIndex >= steps.length - 1) {
            onStepChange(-1);
          }
          return true;
        })}
        disabled={!playing && stepIndex >= steps.length - 1}
        aria-label={playing ? '暂停' : '播放'}
      >
        {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
      </button>
      <button
        onClick={() => onStepChange(Math.min(steps.length - 1, stepIndex + 1))}
        disabled={!canNext}
        aria-label="下一步"
      >
        <ChevronRight aria-hidden="true" />
      </button>
      <span className="orbital-step-counter">
        {currentStep ? `${currentStep.totalFilled}/${steps[steps.length - 1].totalFilled}` : '0/' + steps[steps.length - 1].totalFilled}
      </span>
    </div>
  );
}

/**
 * 根据 electronSubshells 生成逐电子填充步骤。
 * 原始数据已包含真实基态电子排布，这里只是把已排好的电子
 * 按 1s→2s→2p→3s→3p→4s→3d→... 的展示顺序拆成逐步动画。
 */
export function buildFillSteps(
  subshells: readonly { n: number; l: string; electrons: number }[],
): FillStep[] {
  const steps: FillStep[] = [];
  let total = 0;
  for (const sub of subshells) {
    for (let i = 1; i <= sub.electrons; i += 1) {
      total += 1;
      steps.push({
        orbitalLabel: `${sub.n}${sub.l}`,
        filledCount: i,
        totalFilled: total,
        n: sub.n,
        l: sub.l,
      });
    }
  }
  return steps;
}
