/**
 * 同位素信息折叠卡片。
 *
 * 以紧凑表格展示元素稳定同位素的质量数、天然丰度与半衰期。
 * 数据来源：NIST 原子量与同位素组成 / CIAWW 推荐值。
 * 元素无同位素数据时不展示该区域。
 */
import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { getIsotopes } from '../../../data/isotopes';
import type { Isotope } from '../../../data/isotopes';
import './electron.css';

export interface IsotopeInfoProps {
  element: string;
}

function formatAbundance(value: number | undefined): string {
  if (value === undefined) return '—';
  if (value >= 10) return `${value.toFixed(1)}%`;
  if (value >= 1) return `${value.toFixed(2)}%`;
  if (value >= 0.01) return `${value.toFixed(3)}%`;
  return `${value.toExponential(2)}`;
}

function IsotopeRow({ isotope, symbol }: { isotope: Isotope; symbol: string }) {
  return (
    <tr>
      <td className="isotope-mass">
        <sup>{isotope.massNumber}</sup>{symbol}
      </td>
      <td className="isotope-abundance">
        {formatAbundance(isotope.abundance)}
      </td>
      <td className="isotope-stability">
        {isotope.stable ? (
          <span className="stable-badge">稳定</span>
        ) : (
          <span className="radioactive-badge" title={isotope.halfLife}>
            {isotope.halfLife}
          </span>
        )}
      </td>
    </tr>
  );
}

export function IsotopeInfo({ element }: IsotopeInfoProps) {
  const [expanded, setExpanded] = useState(false);

  const isotopes = getIsotopes(element);
  if (!isotopes.length) return null;

  const symbol = element;

  return (
    <section className="isotope-section" aria-label="同位素信息">
      <button
        className="properties-toggle"
        aria-expanded={expanded}
        onClick={() => setExpanded((prev) => !prev)}
      >
        <ChevronRight aria-hidden="true" size={14} />
        <span>同位素信息（{isotopes.length} 种）</span>
      </button>

      {expanded && (
        <>
          <table className="isotope-table">
            <thead>
              <tr>
                <th>同位素</th>
                <th>天然丰度</th>
                <th>半衰期</th>
              </tr>
            </thead>
            <tbody>
              {isotopes.map((isotope) => (
                <IsotopeRow
                  key={`${symbol}-${isotope.massNumber}`}
                  isotope={isotope}
                  symbol={symbol}
                />
              ))}
            </tbody>
          </table>
          <p className="electron-data-note">
            同位素数据来自 NIST 原子量与同位素组成数据库及 CIAWW 推荐值，为教学参考。
          </p>
        </>
      )}
    </section>
  );
}
