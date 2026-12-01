/**
 * 核外电子结构卡片：元素基础信息 + 电子层示意图 + 电子排布式。
 *
 * 数据全部来自 src/data/elements.ts（由 scripts/build-elements.mjs 生成并校验），
 * 缺失时显示暂无数据，不做任何猜测填充。
 */
import { useCallback, useMemo, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { elementBySymbol } from '../../../data/elements';
import { useAppStore } from '../../../store/useAppStore';
import { resolveElementColor } from '../../../utils/elementColors';
import {
  formatConfigurationText,
  outermostElectrons,
  shellName,
  totalElectrons,
} from '../../../math/electronConfiguration';
import { ElectronShellDiagram, shellColor } from './ElectronShellDiagram';
import { buildOrbitalRows } from './ElectronOrbitalDiagram';
import { OrbitalDiagramView } from './OrbitalDiagramView';
import { ElectronAnimationControls, buildFillSteps } from './ElectronAnimationControls';
import { Atom3DViewer } from './Atom3DViewer';
import { IonConfigurationCompare } from './IonConfigurationCompare';
import { ElectronTransferAnimation } from './ElectronTransferAnimation';
import { ElementProperties } from './ElementProperties';
import { IsotopeInfo } from './IsotopeInfo';
import type { FillStep } from './ElectronAnimationControls';
import './electron.css';

/** 元素类别中文标签。 */
const KIND_LABELS: Record<string, string> = {
  metal: '金属',
  metalloid: '准金属',
  nonmetal: '非金属',
  'noble-gas': '稀有气体',
};

/** 把相对原子质量显示为最多 3 位小数，去掉无意义的尾随 0。 */
function formatMass(mass: number): string {
  if (!Number.isFinite(mass) || mass <= 0) return '暂无数据';
  return String(Number(mass.toFixed(3)));
}

function Segmented<T extends string>({ value, options, onChange, label }: { value: T; options: { value: T; label: string }[]; onChange: (value: T) => void; label: string }) {
  return <div className="segmented" role="group" aria-label={label}>{options.map((item) => <button key={item.value} aria-pressed={value === item.value} onClick={() => onChange(item.value)}>{item.label}</button>)}</div>;
}

/** 查看模式：电子层分布、轨道排布或 3D 原子模型。 */
type ViewMode = 'shell' | 'orbital' | '3d';

export function ElectronConfiguration({ element }: { element: string }) {
  const [expanded, setExpanded] = useState(true);
  const [viewMode, setViewMode] = useState<ViewMode>('shell');
  const [fillStepIndex, setFillStepIndex] = useState(-1);
  const overrides = useAppStore((state) => state.elementColorOverrides);

  const info = elementBySymbol(element);
  const color = resolveElementColor(element, overrides);
  const shells = info?.electronShells ?? [];
  const fullConfiguration = info?.electronConfigurationFull ?? '';
  const terms = fullConfiguration ? formatConfigurationText(fullConfiguration) : [];
  const hasShellData = shells.length > 0;
  const subshells = info?.electronSubshells ?? [];

  const orbitalRows = useMemo(() => buildOrbitalRows(subshells), [subshells]);
  const fillSteps: FillStep[] = useMemo(() => buildFillSteps(subshells), [subshells]);

  const setViewModeWrapper = useCallback((mode: ViewMode) => { setViewMode(mode); }, []);


  return (
    <section
      className="electron-panel"
      aria-label="核外电子结构"
      style={{ ['--element-color' as string]: color }}
    >
      <header className="electron-panel-header">
        <h3>核外电子结构</h3>
        <button
          className="electron-panel-toggle"
          aria-expanded={expanded}
          onClick={() => setExpanded((value) => !value)}
        >
          <ChevronRight aria-hidden="true" />
          {expanded ? '收起' : '展开'}
        </button>
      </header>

      {expanded && (
        <div className="electron-panel-body">
          {!info ? (
            <p className="electron-empty">{element} 暂无元素数据</p>
          ) : (
            <>
              <div className="element-hero">
                <div className="element-hero-symbol" aria-hidden="true">{info.symbol}</div>
                <div className="element-hero-main">
                  <div className="element-hero-name">
                    <strong>{info.nameZh || info.nameEn}</strong>
                    <small>{info.nameEn}</small>
                  </div>
                  <div className="element-hero-meta">
                    <span>原子序数 <b>{info.number}</b></span>
                    <span>相对原子质量 <b>{formatMass(info.atomicMass)}</b></span>
                  </div>
                  <div className="element-hero-meta">
                    <span className="element-kind-tag">{KIND_LABELS[info.kind] ?? '其他'}</span>
                  </div>
                </div>
              </div>

              {hasShellData ? (
                <>
                  {viewMode === 'shell' && (
                    <ElectronShellDiagram
                      symbol={info.symbol}
                      shells={shells}
                      label={`${info.nameZh || info.nameEn}（${info.symbol}）`}
                    />
                  )}

                  <div className="shell-summary">
                    {shells.map((count, index) => (
                      <div
                        className="shell-chip"
                        key={`chip-${index}`}
                        style={{ ['--shell-color' as string]: shellColor(index) }}
                      >
                        <span>{shellName(index)} 层</span>
                        <strong>{count}</strong>
                        <em />
                      </div>
                    ))}
                  </div>

                  <div className="configuration-block">
                    <span>电子排布式</span>
                    {terms.length > 0 ? (
                      <div className="configuration-text">
                        {terms.map((term, index) => (
                          <span key={`term-${index}`}>{term.orbital}{term.electrons}</span>
                        ))}
                      </div>
                    ) : (
                      <p className="electron-empty">暂无电子排布式数据</p>
                    )}
                    {info.electronConfiguration && (
                      <p className="configuration-shorthand">简写排布：{info.electronConfiguration}</p>
                    )}
                  </div>

                  <Segmented
                    label="查看模式"
                    value={viewMode}
                    onChange={setViewModeWrapper}
                    options={[
                      { value: 'shell' as ViewMode, label: '电子层' },
                      { value: 'orbital' as ViewMode, label: '轨道' },
                      { value: '3d' as ViewMode, label: '3D 模型' },
                    ]}
                  />

                  {viewMode === 'orbital' && orbitalRows.length > 0 && (
                    <>
                      <OrbitalDiagramView rows={orbitalRows} showLabels={false} />
                      <ElectronAnimationControls
                        steps={fillSteps}
                        stepIndex={fillStepIndex}
                        onStepChange={setFillStepIndex}
                      />
                    </>
                  )}

                  {viewMode === '3d' && (
                    <Atom3DViewer
                      symbol={info.symbol}
                      shells={shells}
                      label={`${info.nameZh || info.nameEn}（${info.symbol}）`}
                    />
                  )}

                  <IonConfigurationCompare element={element} />

                  {(element === 'Na' || element === 'Cl') && <ElectronTransferAnimation />}

                  <p className="configuration-facts">
                    <span>最外层电子 <b>{outermostElectrons(shells)}</b></span>
                    <span>电子层数 <b>{shells.length}</b></span>
                    <span>电子总数 <b>{totalElectrons(shells)}</b></span>
                  </p>

                  <ElementProperties element={element} />

                  <IsotopeInfo element={element} />

                  <p className="electron-data-note">
                    电子层图为教学示意，不代表真实电子云分布；轨道排布为基态电子构型示意，遵循泡利不相容原理与洪特规则；3D 原子模型为 Bohr 式的教学交互示意，不代表真实电子云或量子轨道形状；
                    {info.electronConfigurationNote === 'predicted' && '该元素排布为理论预测值。'}
                    {info.electronConfigurationNote === 'calculated' && '该元素排布为理论计算值。'}
                  </p>
                </>
              ) : (
                <p className="electron-empty">该元素暂无电子层数据</p>
              )}
            </>
          )}
        </div>
      )}
    </section>
  );
}
