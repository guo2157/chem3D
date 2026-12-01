/**
 * 轨道排布视图：方框轨道 + 自旋箭头。
 * 数据来源于 buildOrbitalRows()，按能级顺序展示。
 */

import type { OrbitalRow } from './ElectronOrbitalDiagram';
import './electron.css';

export interface OrbitalDiagramViewProps {
  rows: OrbitalRow[];
  /** 是否显示轨道名称（px, py, pz 等）。 */
  showLabels?: boolean;
}

function SpinArrow({ up, filled }: { up: boolean; filled: boolean }) {
  const direction = up ? '↑' : '↓';
  return (
    <span
      className="orbital-arrow"
      data-spin={up ? 'up' : 'down'}
      data-filled={filled}
      aria-label={filled ? (up ? '自旋向上电子' : '自旋向下电子') : '空位'}
    >
      {filled ? direction : <>&nbsp;</>}
    </span>
  );
}

export function OrbitalDiagramView({ rows, showLabels }: OrbitalDiagramViewProps) {
  if (!rows.length) {
    return <p className="electron-empty">暂无轨道排布数据</p>;
  }

  return (
    <div className="orbital-diagram" role="table" aria-label="轨道排布图">
      {rows.map((row) => (
        <div className="orbital-row" role="row" key={row.label}>
          <div className="orbital-label" role="rowheader">
            <strong>{row.label}</strong>
            {showLabels && row.boxes.some((b) => b.label) && (
              <small>{row.boxes.map((b) => b.label).filter(Boolean).join(' ')}</small>
            )}
          </div>
          <div className="orbital-boxes">
            {row.boxes.map((box, index) => (
              <div
                className={`orbital-box${box.spinUp || box.spinDown ? ' filled' : ''}${box.spinUp && box.spinDown ? ' paired' : ''}`}
                key={`box-${index}`}
                role="cell"
              >
                <SpinArrow up={true} filled={box.spinUp} />
                <SpinArrow up={false} filled={box.spinDown} />
              </div>
            ))}
          </div>
          <div className="orbital-count" role="cell">
            <span>{row.totalElectrons}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
