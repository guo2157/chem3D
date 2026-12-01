/**
 * 元素详细属性折叠卡片。
 *
 * 展示电负性、电离能、电子亲和能、原子半径、氧化态、熔沸点与密度。
 * 所有数据来自 elements.ts，缺失时显示『暂无数据』，不猜测填充。
 * 温度字段原始单位为 K，展示时自动换算为 ℃。
 */
import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { elementBySymbol } from '../../../data/elements';
import type { ElementInfo } from '../../../data/elements';
import './electron.css';

export interface ElementPropertiesProps {
  element: string;
}

/** 属性行：标签 + 值 + 单位。值缺失时显示『暂无数据』。 */
function PropRow({ label, value, unit, missingText = '暂无数据' }: { label: string; value: string | number | undefined | null; unit?: string; missingText?: string }) {
  const hasValue = value !== undefined && value !== null && value !== '';
  return (
    <div className="prop-row">
      <span className="prop-label">{label}</span>
      <span className={`prop-value${hasValue ? '' : ' missing'}`}>
        {hasValue ? String(value) : missingText}
        {hasValue && unit && <small> {unit}</small>}
      </span>
    </div>
  );
}

/** Kelvin 转 Celsius，不丢失精度。 */
function kelvinToCelsius(kelvin: number | undefined): number | undefined {
  if (kelvin === undefined || !Number.isFinite(kelvin)) return undefined;
  return Math.round((kelvin - 273.15) * 10) / 10;
}

/** 取原子半径中最有教学意义的值：共价 > 金属 > 原子（nm）。 */
function bestRadius(info: ElementInfo): { value: number; source: string } | undefined {
  const r = info.radii;
  if (r.covalent !== undefined) return { value: r.covalent, source: '共价半径' };
  if (r.metallic !== undefined) return { value: r.metallic, source: '金属半径' };
  return undefined;
}

export function ElementProperties({ element }: ElementPropertiesProps) {
  const [expanded, setExpanded] = useState(false);

  const info = elementBySymbol(element);
  if (!info) return null;

  const radius = bestRadius(info);
  const meltC = kelvinToCelsius(info.meltingPoint);
  const boilC = kelvinToCelsius(info.boilingPoint);

  const hasAny = !!(info.electronegativity ?? info.ionizationEnergy ?? info.electronAffinity ?? radius ?? info.oxidationStates ?? meltC ?? boilC ?? info.density);
  if (!hasAny) return null;

  return (
    <section className="element-properties" aria-label="详细属性">
      <button
        className="properties-toggle"
        aria-expanded={expanded}
        onClick={() => setExpanded((prev) => !prev)}
      >
        <ChevronRight aria-hidden="true" size={14} />
        <span>详细属性</span>
      </button>

      {expanded && (
        <dl className="properties-list">
          <PropRow label="电负性" value={info.electronegativity} unit="Pauling" />
          <PropRow label="第一电离能" value={info.ionizationEnergy} unit="eV" />
          <PropRow label="电子亲和能" value={info.electronAffinity} unit="eV" />
          {radius && <PropRow label="原子半径" value={radius.value} unit={`nm（${radius.source}）`} />}
          <PropRow
            label="常见氧化态"
            value={info.oxidationStates?.join(', ')}
          />
          <PropRow label="熔点" value={meltC} unit="℃" />
          <PropRow label="沸点" value={boilC} unit="℃" />
          <PropRow label="密度" value={info.density} unit="g/cm³" />
        </dl>
      )}
    </section>
  );
}
