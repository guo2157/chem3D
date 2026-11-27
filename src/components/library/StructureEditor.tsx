import { useState } from 'react';
import { Atom, X, Plus, AlertCircle } from 'lucide-react';
import type { LatticeTemplateId } from '../../types/crystal';
import { latticeTemplates, templateById } from '../../data/latticeTemplates';
import { elementBySymbol } from '../../data/elements';
import { useStructureRegistry } from '../../store/useStructureRegistry';
import { useAppStore } from '../../store/useAppStore';
import type { StructureDraft } from '../../data/builders/buildStructure';

const enabledTemplates = latticeTemplates.filter((t) => t.enabled !== false);

// 常用化学教学元素（前 30 个 + 常用金属/非金属）
const COMMON_ELEMENTS = [
  'H', 'He', 'Li', 'C', 'N', 'O', 'F', 'Ne',
  'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar',
  'K', 'Ca', 'Ti', 'Cr', 'Mn', 'Fe', 'Co', 'Ni',
  'Cu', 'Zn', 'Ga', 'Ge', 'As', 'Br', 'Ag', 'I',
  'Cs', 'Ba', 'W', 'Pt', 'Au', 'Hg', 'Pb', 'Po',
];

interface Props {
  onClose: () => void;
}

export function StructureEditor({ onClose }: Props) {
  const [step, setStep] = useState<'template' | 'elements' | 'params'>('template');
  const [templateId, setTemplateId] = useState<LatticeTemplateId | null>(null);
  const [elements, setElements] = useState<Record<string, string>>({});
  const [a, setA] = useState<string>('');
  const [c, setC] = useState<string>('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const addStructure = useStructureRegistry((state) => state.add);
  const setModel = useAppStore((state) => state.setModel);

  const tmpl = templateId ? templateById(templateId) : undefined;

  const roleLabel = (role: string): string => {
    if (tmpl?.roles.length === 1) return '元素';
    const idx = tmpl?.roles.indexOf(role) ?? 0;
    const labels = ['阳离子 A', '阴离子 B', 'F位 C'];
    return labels[idx] || `角色 ${role}`;
  };

  const handleCreate = () => {
    setError('');
    if (!tmpl || !templateId) return;

    // 校验元素
    for (const role of tmpl.roles) {
      const el = elements[role];
      if (!el) {
        setError(`请为「${roleLabel(role)}」选择元素`);
        return;
      }
      if (!elementBySymbol(el)) {
        setError(`元素「${el}」不在元素库中`);
        return;
      }
    }

    const aNum = parseFloat(a);
    if (!Number.isFinite(aNum) || aNum <= 0 || aNum > 20) {
      setError('晶格常数 a 需在 0.5–20 Å 范围');
      return;
    }

    if (tmpl.params.includes('c')) {
      const cNum = parseFloat(c);
      if (!Number.isFinite(cNum) || cNum <= 0 || cNum > 20) {
        setError('晶格常数 c 需在 0.5–20 Å 范围');
        return;
      }
      if (templateId === 'hcp' && (cNum / aNum < 1.2 || cNum / aNum > 2.2)) {
        setError('HCP 的 c/a 应在 1.2–2.2 之间');
        return;
      }
    }

    try {
      const draft: StructureDraft = {
        templateId,
        elements,
        a: aNum,
        c: tmpl.params.includes('c') ? parseFloat(c) : undefined,
        name: name.trim() || undefined,
      };
      const structure = addStructure(draft);
      setModel(structure.id);
      onClose();
    } catch (err: any) {
      setError(err?.message || '创建失败，请检查参数');
    }
  };

  return (
    <aside className="side-panel library-panel" aria-label="新建晶体结构">
      <div className="panel-heading">
        <div><span className="eyebrow">新建结构</span><h2>自定义晶体结构</h2></div>
        <button className="icon-button" aria-label="关闭" onClick={onClose}><X /></button>
      </div>

      {/* 步骤 1：选模板 */}
      {step === 'template' && (
        <>
          <p className="editor-hint">第 1 步：选择晶格模板</p>
          <div className="template-grid">
            {enabledTemplates.map((t) => (
              <button
                key={t.id}
                className="template-card"
                data-selected={t.id === templateId}
                onClick={() => { setTemplateId(t.id); setElements({}); setA(''); setC(''); }}
              >
                <Atom aria-hidden="true" />
                <strong>{t.nameZh}</strong>
                <small>{t.shortName}</small>
                <span className="template-detail">
                  {t.roles.length} 种元素 · {t.sites.length} 个位点
                </span>
              </button>
            ))}
          </div>
          <div className="editor-actions">
            <button
              className="primary-button"
              disabled={!templateId}
              onClick={() => setStep('elements')}
            >
              下一步：指定元素
            </button>
          </div>
        </>
      )}

      {/* 步骤 2：填元素 */}
      {step === 'elements' && tmpl && (
        <>
          <p className="editor-hint">第 2 步：为「{tmpl.nameZh}」指定元素</p>
          <div className="element-fields">
            {tmpl.roles.map((role) => (
              <div key={role} className="form-field">
                <label htmlFor={`role-${role}`}>{roleLabel(role)}</label>
                <select
                  id={`role-${role}`}
                  value={elements[role] || ''}
                  onChange={(e) => {
                    setError('');
                    const el = e.target.value;
                    setElements((prev) => ({ ...prev, [role]: el }));
                    // 自动填充参考晶格常数
                    if (el) {
                      const info = elementBySymbol(el);
                      if (info?.referenceLattice && info.referenceLattice.templateId === tmpl.id) {
                        setA(String(info.referenceLattice.a));
                        if (info.referenceLattice.c) setC(String(info.referenceLattice.c));
                      }
                    }
                  }}
                >
                  <option value="">-- 选择元素 --</option>
                  {COMMON_ELEMENTS.map((sym) => {
                    const info = elementBySymbol(sym);
                    return (
                      <option key={sym} value={sym}>
                        {sym}{info?.nameZh ? ` — ${info.nameZh}` : ''}
                      </option>
                    );
                  })}
                </select>
              </div>
            ))}
          </div>
          <div className="editor-actions">
            <button className="secondary-button" onClick={() => setStep('template')}>上一步</button>
            <button
              className="primary-button"
              disabled={!tmpl.roles.every((r) => elements[r])}
              onClick={() => setStep('params')}
            >
              下一步：设定参数
            </button>
          </div>
        </>
      )}

      {/* 步骤 3：填参数 + 命名 + 创建 */}
      {step === 'params' && tmpl && (
        <>
          <p className="editor-hint">第 3 步：设定晶格参数</p>
          <div className="element-fields">
            <div className="form-field">
              <label htmlFor="param-a">晶格常数 a（Å）</label>
              <input
                id="param-a"
                type="number"
                step="0.001"
                min="0.5"
                max="20"
                placeholder={`如 ${tmpl.id === 'bcc' ? '2.866' : tmpl.id === 'fcc' ? '3.615' : '4'}`}
                value={a}
                onChange={(e) => { setError(''); setA(e.target.value); }}
              />
            </div>
            {tmpl.params.includes('c') && (
              <div className="form-field">
                <label htmlFor="param-c">晶格常数 c（Å）</label>
                <input
                  id="param-c"
                  type="number"
                  step="0.001"
                  min="0.5"
                  max="20"
                  placeholder={`建议 c/a ≈ ${(tmpl.ideal.cOverA ?? 1.633).toFixed(3)}`}
                  value={c}
                  onChange={(e) => { setError(''); setC(e.target.value); }}
                />
              </div>
            )}
            <div className="form-field">
              <label htmlFor="struct-name">结构名称（可选）</label>
              <input
                id="struct-name"
                type="text"
                maxLength={50}
                placeholder={`如 ${tmpl.nameZh}（${Object.values(elements).join('')}）`}
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          </div>

          {error && (
            <div className="editor-error">
              <AlertCircle size={16} /> {error}
            </div>
          )}

          <div className="editor-actions">
            <button className="secondary-button" onClick={() => setStep('elements')}>上一步</button>
            <button className="primary-button create-button" onClick={handleCreate}>
              <Plus size={16} /> 创建结构
            </button>
          </div>

          {/* 预览 */}
          <div className="editor-preview">
            <p className="eyebrow">创建预览</p>
            <dl>
              <dt>模板</dt><dd>{tmpl.nameZh}（{tmpl.shortName}）</dd>
              {tmpl.roles.map((r) => (
                <div key={r}><dt>{roleLabel(r)}</dt><dd>{elements[r] || '—'}</dd></div>
              ))}
              <dt>a</dt><dd>{a || '—'} Å</dd>
              {tmpl.params.includes('c') && <><dt>c</dt><dd>{c || '—'} Å</dd></>}
              <dt>名称</dt><dd>{name || '（自动生成）'}</dd>
            </dl>
          </div>
        </>
      )}
    </aside>
  );
}
