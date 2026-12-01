/**
 * 中性原子与离子电子排布对比组件。
 *
 * 提供中性原子/离子两种状态的切换，对比展示符号、电荷、电子层分布、
 * 电子排布式与得失电子数。暂不支持离子时显示明确提示。
 */
import { useState } from 'react';
import { elementBySymbol } from '../../../data/elements';
import { getIonConfigs } from '../../../data/ionConfigurations';
import type { IonConfig } from '../../../data/ionConfigurations';
import {
  formatConfigurationText,
  outermostElectrons,
  shellName,
  totalElectrons,
} from '../../../math/electronConfiguration';
import { ElectronShellDiagram, shellColor } from './ElectronShellDiagram';
import './electron.css';

export interface IonConfigurationCompareProps {
  element: string;
}

function IonShellChip({ count, index }: { count: number; index: number }) {
  return (
    <div
      className="shell-chip"
      style={{ ['--shell-color' as string]: shellColor(index) }}
    >
      <span>{shellName(index)} 层</span>
      <strong>{count}</strong>
      <em />
    </div>
  );
}

export function IonConfigurationCompare({ element }: IonConfigurationCompareProps) {
  const [selectedIonIndex, setSelectedIonIndex] = useState<number | null>(null);

  const info = elementBySymbol(element);
  const neutralShells = info?.electronShells ?? [];
  const neutralFullConfig = info?.electronConfigurationFull ?? '';
  const neutralTerms = neutralFullConfig ? formatConfigurationText(neutralFullConfig) : [];

  const ionConfigs = getIonConfigs(element);
  const hasIons = ionConfigs.length > 0;
  const selectedIon: IonConfig | null =
    selectedIonIndex !== null && selectedIonIndex < ionConfigs.length
      ? ionConfigs[selectedIonIndex]
      : null;

  const shells = selectedIon ? selectedIon.electronShells : neutralShells;
  const configFull = selectedIon
    ? selectedIon.electronConfigurationFull
    : neutralFullConfig;
  const terms = configFull ? formatConfigurationText(configFull) : [];

  if (!info) {
    return <p className="electron-empty">{element} 暂无元素数据</p>;
  }

  return (
    <section className="ion-compare" aria-label="中性原子与离子对比">
      <div className="ion-mode-toggle">
        <button
          aria-pressed={selectedIonIndex === null}
          onClick={() => setSelectedIonIndex(null)}
        >
          {info.symbol}
          <small>中性原子</small>
        </button>
        {ionConfigs.map((ion, index) => (
          <button
            key={ion.ionSymbol}
            aria-pressed={selectedIonIndex === index}
            onClick={() => setSelectedIonIndex(index)}
          >
            {ion.ionSymbol}
            <small>{ion.charge > 0 ? `失 ${ion.electronChange} e⁻` : `得 ${-ion.electronChange} e⁻`}</small>
          </button>
        ))}
        {!hasIons && (
          <button aria-pressed={false} disabled>
            暂无离子数据
          </button>
        )}
      </div>

      <ElectronShellDiagram
        symbol={selectedIon ? selectedIon.ionSymbol : info.symbol}
        shells={shells}
        label={selectedIon ? selectedIon.ionSymbol : `${info.nameZh || info.nameEn}`}
      />

      <div className="shell-summary">
        {shells.map((count, index) => (
          <IonShellChip key={`ion-chip-${index}`} count={count} index={index} />
        ))}
      </div>

      <div className="configuration-block">
        <span>{selectedIon ? '离子电子排布式' : '电子排布式'}</span>
        {terms.length > 0 ? (
          <div className="configuration-text">
            {terms.map((term, idx) => (
              <span key={`ion-term-${idx}`}>{term.orbital}{term.electrons}</span>
            ))}
          </div>
        ) : (
          <p className="electron-empty">暂无电子排布式数据</p>
        )}
      </div>

      <p className="configuration-facts">
        <span>最外层电子 <b>{outermostElectrons(shells)}</b></span>
        <span>电子层数 <b>{shells.length}</b></span>
        <span>电子总数 <b>{totalElectrons(shells)}</b></span>
      </p>

      {selectedIon && (
        <div className="ion-change-note">
          <span>
            {selectedIon.charge > 0
              ? `${info.symbol} → ${selectedIon.ionSymbol} + ${selectedIon.electronChange} e⁻`
              : `${info.symbol} + ${-selectedIon.charge} e⁻ → ${selectedIon.ionSymbol}`}
          </span>
          <span>
            电子总数：{info.number} → {selectedIon.totalElectrons}
          </span>
        </div>
      )}

      <p className="electron-data-note">
        离子电子排布为教学对比示意，仅列出与中性原子同构的等价电子层。过渡元素阳离子暂未纳入首批数据。
      </p>
    </section>
  );
}
