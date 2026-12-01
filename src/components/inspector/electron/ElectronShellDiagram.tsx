/**
 * 电子层示意图（教学示意）。
 *
 * 原子核居中，电子层用同心圆表示，每层圆点数量与该层电子数严格一致。
 * 该图只是中学教材常用的分层示意，不代表真实的电子云分布，也不表示电子沿固定圆轨道运动。
 */
import { useId } from 'react';

/** 电子层可选配色，按 K、L、M……顺序取用，色相区分明显但不过度刺眼。 */
const SHELL_COLORS = ['#0f766e', '#2563eb', '#7c3aed', '#c2410c', '#0891b2', '#be123c', '#475569'];

/** 画布尺寸（viewBox 坐标系），实际显示宽度由 CSS 控制。 */
const VIEW = 200;
const CENTER = VIEW / 2;
/** 最内层与最外层的半径，留出标签与描边空间。 */
const MIN_RADIUS = 26;
const MAX_RADIUS = 92;
const NUCLEUS_RADIUS = 17;

/** 取第 index 层的颜色，超出预设时循环取用。 */
export function shellColor(index: number): string {
  return SHELL_COLORS[index % SHELL_COLORS.length];
}

export interface ElectronShellDiagramProps {
  /** 元素符号，显示在原子核中。 */
  symbol: string;
  /** 各层电子数，从 K 层开始。 */
  shells: readonly number[];
  /** 元素名称，用于无障碍描述。 */
  label?: string;
}

/** 把圆点限制在合理区间内，避免电子过多时互相重叠或过少时看不见。 */
function dotRadius(radius: number, count: number): number {
  if (count <= 0) return 0;
  const arc = (2 * Math.PI * radius) / count;
  return Math.max(1.5, Math.min(4.4, arc * 0.3));
}

export function ElectronShellDiagram({ symbol, shells, label }: ElectronShellDiagramProps) {
  const titleId = useId();
  const visibleShells = shells.filter((count, index) => count > 0 || index < shells.length);
  const layerCount = Math.max(visibleShells.length, 1);
  const step = layerCount > 1 ? (MAX_RADIUS - MIN_RADIUS) / (layerCount - 1) : 0;

  return (
    <svg
      className="shell-diagram"
      viewBox={`0 0 ${VIEW} ${VIEW}`}
      role="img"
      aria-labelledby={titleId}
    >
      <title id={titleId}>
        {`${label ?? symbol} 的电子层示意图：${visibleShells
          .map((count, index) => `第 ${index + 1} 层 ${count} 个电子`)
          .join('，')}。教学示意，不代表真实电子云分布。`}
      </title>

      {visibleShells.map((count, index) => {
        const radius = MIN_RADIUS + step * index;
        const color = shellColor(index);
        const dot = dotRadius(radius, count);
        // 每层起始角错开，避免多层电子排成同一条半径方向的直线
        const offset = index * 0.42;
        return (
          <g key={`shell-${index}`}>
            <circle
              cx={CENTER}
              cy={CENTER}
              r={radius}
              fill="none"
              stroke={color}
              strokeOpacity={0.34}
              strokeWidth={1.1}
            />
            {Array.from({ length: count }, (_, electronIndex) => {
              const angle = offset + (electronIndex * 2 * Math.PI) / count - Math.PI / 2;
              return (
                <circle
                  key={`electron-${index}-${electronIndex}`}
                  cx={CENTER + radius * Math.cos(angle)}
                  cy={CENTER + radius * Math.sin(angle)}
                  r={dot}
                  fill={color}
                />
              );
            })}
          </g>
        );
      })}

      <circle
        cx={CENTER}
        cy={CENTER}
        r={NUCLEUS_RADIUS}
        fill="var(--primary-soft)"
        stroke="var(--primary)"
        strokeWidth={1.4}
      />
      <text
        className="shell-svg-nucleus-text"
        x={CENTER}
        y={CENTER}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={symbol.length > 2 ? 10 : 12}
      >
        {symbol}
      </text>
    </svg>
  );
}
