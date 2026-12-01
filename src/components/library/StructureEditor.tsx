import { Fragment, useEffect, useRef, useState } from 'react';
import { X, Plus, AlertCircle, Check } from 'lucide-react';
import type { LatticeTemplateId } from '../../types/crystal';
import { latticeTemplates, templateById } from '../../data/latticeTemplates';
import { elementBySymbol } from '../../data/elements';
import { useStructureRegistry } from '../../store/useStructureRegistry';
import { useAppStore } from '../../store/useAppStore';
import type { StructureDraft } from '../../data/builders/buildStructure';

const enabledTemplates = latticeTemplates.filter((t) => t.enabled !== false);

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
  const [step, setStep] = useState<0 | 1 | 2>(0);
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
    const labels = ['阳离子 A', '阴离子 B'];
    return labels[idx] || `角色 ${role}`;
  };

  const handleCreate = () => {
    setError('');
    if (!tmpl || !templateId) return;
    for (const role of tmpl.roles) {
      const el = elements[role];
      if (!el) { setError(`请为「${roleLabel(role)}」选择元素`); return; }
      if (!elementBySymbol(el)) { setError(`元素「${el}」不在元素库中`); return; }
    }
    const aNum = parseFloat(a);
    if (!Number.isFinite(aNum) || aNum < 0.5 || aNum > 20) {
      setError('晶格常数 a 需在 0.5–20 Å 范围');
      return;
    }
    if (tmpl.params.includes('c')) {
      const cNum = parseFloat(c);
      if (!Number.isFinite(cNum) || cNum < 0.5 || cNum > 20) {
        setError('晶格常数 c 需在 0.5–20 Å 范围');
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

  const STEP_LABELS = ['选择模板', '指定元素', '设定参数'];

  return (
    <aside className="side-panel editor-panel" aria-label="新建晶体结构">
      <div className="editor-heading">
        <div>
          <span className="eyebrow">新建结构</span>
          <h2>自定义晶体结构</h2>
        </div>
        <button className="icon-button" aria-label="关闭" onClick={onClose}><X /></button>
      </div>

      {/* Stepper */}
      <div className="editor-stepper">
        {STEP_LABELS.map((label, idx) => (
          <Fragment key={label}>
            {idx > 0 && <div className="editor-step-line" />}
            <div
              className="editor-step-chip"
              data-active={idx === step}
              data-done={idx < step}
            >
              <span className="editor-step-num">{idx < step ? <Check size={12} /> : idx + 1}</span>
              {label}
            </div>
          </Fragment>
        ))}
      </div>

      {/* Step 0: Template */}
      {step === 0 && (
        <div className="editor-section">
          <p className="editor-section-title">选择一种晶格模板开始构建</p>
          <div className="editor-fields">
            <div className="editor-field">
              <label htmlFor="template-select">晶格模板</label>
              <select
                id="template-select"
                value={templateId ?? ''}
                onChange={(e) => {
                  const id = e.target.value as LatticeTemplateId | '';
                  setTemplateId(id === '' ? null : id);
                  setElements({}); setA(''); setC('');
                }}
              >
                <option value="">-- 选择模板 --</option>
                {enabledTemplates.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.nameZh}（{t.shortName}）
                  </option>
                ))}
              </select>
            </div>
          </div>
          {tmpl && (
            <div className="editor-preview">
              <p className="eyebrow">模板信息</p>
              <dl>
                <dt>名称</dt><dd>{tmpl.nameZh}（{tmpl.shortName}）</dd>
                <dt>位点</dt><dd>{tmpl.sites.length} 个</dd>
                <dt>元素</dt><dd>{tmpl.roles.length} 种</dd>
                <dt>配位数</dt><dd>{tmpl.ideal.coordinationNumber}</dd>
              </dl>
            </div>
          )}
          <div className="editor-actions">
            <button
              className="btn-next"
              disabled={!templateId}
              onClick={() => setStep(1)}
            >
              下一步：指定元素
            </button>
          </div>
        </div>
      )}

      {/* Step 1: Elements */}
      {step === 1 && tmpl && (
        <div className="editor-section">
          <p className="editor-section-title">为「{tmpl.nameZh}」指定元素</p>
          <div className="editor-fields">
            {tmpl.roles.map((role) => (
              <div key={role} className="editor-field">
                <label htmlFor={`role-${role}`}>{roleLabel(role)}</label>
                <select
                  id={`role-${role}`}
                  value={elements[role] || ''}
                  onChange={(e) => {
                    setError('');
                    const el = e.target.value;
                    setElements((prev) => ({ ...prev, [role]: el }));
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
            <button className="btn-prev" onClick={() => setStep(0)}>上一步</button>
            <button
              className="btn-next"
              disabled={!tmpl.roles.every((r) => elements[r])}
              onClick={() => setStep(2)}
            >
              下一步：设定参数
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Params + Create */}
      {step === 2 && tmpl && (
        <div className="editor-section">
          <p className="editor-section-title">设定晶格参数</p>
          <div className="editor-fields">
            <div className="editor-field">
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
              <div className="editor-field">
                <label htmlFor="param-c">晶格常数 c（Å）</label>
                <input
                  id="param-c"
                  type="number"
                  step="0.001"
                  min="0.5"
                  max="20"
                  placeholder="如 5.211"
                  value={c}
                  onChange={(e) => { setError(''); setC(e.target.value); }}
                />
              </div>
            )}
            <div className="editor-field">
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
            <button className="btn-prev" onClick={() => setStep(1)}>上一步</button>
            <button className="btn-next" onClick={handleCreate}>
              <Plus size={16} /> 创建结构
            </button>
          </div>

          <div className="editor-preview">
            <p className="eyebrow">创建预览</p>
            <dl>
              <dt>模板</dt><dd>{tmpl.nameZh}（{tmpl.shortName}）</dd>
              {tmpl.roles.map((r) => (
                <><dt key={`k-${r}`}>{roleLabel(r)}</dt><dd key={`v-${r}`}>{elements[r] || '—'}</dd></>
              ))}
              <dt>a</dt><dd>{a || '—'} Å</dd>
              {tmpl.params.includes('c') && <><dt>c</dt><dd>{c || '—'} Å</dd></>}
              <dt>名称</dt><dd>{name || '（自动生成）'}</dd>
            </dl>
          </div>
        </div>
      )}
    </aside>
  );
}
