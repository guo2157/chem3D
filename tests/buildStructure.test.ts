import { describe, expect, it } from 'vitest';
import { buildStructure, validateDraft, type StructureDraft } from '../src/data/builders/buildStructure';

const fccAl: StructureDraft = { templateId: 'fcc', elements: { A: 'Al' }, a: 4.050 };
const bccNa: StructureDraft = { templateId: 'bcc', elements: { A: 'Na' }, a: 4.291 };
const scPo: StructureDraft = { templateId: 'sc', elements: { A: 'Po' }, a: 3.359 };

describe('buildStructure', () => {
  it('FCC-Al 生成结构', () => {
    const s = buildStructure(fccAl);
    expect(s.Z).toBe(4);
    expect(s.coordinationNumber).toBe(12);
    expect(s.packingEfficiency).toBeCloseTo(74.05, -1);
    expect(s.atomicMass).toBeCloseTo(26.982, 0);
    expect(s.category).toBe('metallic');
    expect(s.origin).toBe('user');
    expect(s.sites).toHaveLength(4);
  });

  it('BCC-Na 生成结构', () => {
    const s = buildStructure(bccNa);
    expect(s.Z).toBe(2);
    expect(s.coordinationNumber).toBe(8);
    expect(s.packingEfficiency).toBeCloseTo(68.02, -1);
    expect(s.atomicMass).toBeCloseTo(22.99, 1);
    expect(s.sites).toHaveLength(2);
  });

  it('SC-Po 生成结构', () => {
    const s = buildStructure(scPo);
    expect(s.Z).toBe(1);
    expect(s.coordinationNumber).toBe(6);
    expect(s.sites).toHaveLength(1);
  });

  it('FCC-Ar 为 molecular', () => {
    const s = buildStructure({ templateId: 'fcc', elements: { A: 'Ar' }, a: 5.3 });
    expect(s.category).toBe('molecular');
  });

  it('BCC-Fe（用户生成）为 metallic', () => {
    const s = buildStructure({ templateId: 'bcc', elements: { A: 'Fe' }, a: 2.866 });
    expect(s.category).toBe('metallic');
    expect(s.coordinationNumber).toBe(8);
  });

  it('公式包含正确元素', () => {
    const s = buildStructure(fccAl);
    expect(s.formula).toBe('Al');
  });
});

describe('validateDraft', () => {
  it('合法 draft 无错误', () => {
    const errors = validateDraft(fccAl);
    expect(errors.filter((e) => e.level === 'error')).toHaveLength(0);
  });

  it('未知模板 → 错误', () => {
    const errors = validateDraft({ templateId: 'unknown' as any, elements: { A: 'Al' }, a: 4 });
    expect(errors.some((e) => e.level === 'error')).toBe(true);
  });

  it('未知元素 → 错误', () => {
    const errors = validateDraft({ templateId: 'fcc', elements: { A: 'Xx' }, a: 4 });
    expect(errors.some((e) => e.level === 'error')).toBe(true);
  });

  it('a <= 0 → 错误', () => {
    const errors = validateDraft({ templateId: 'fcc', elements: { A: 'Al' }, a: 0 });
    expect(errors.some((e) => e.level === 'error')).toBe(true);
  });

  it('名称超长 → 错误', () => {
    const errors = validateDraft({ templateId: 'fcc', elements: { A: 'Al' }, a: 4, name: 'x'.repeat(51) });
    expect(errors.some((e) => e.field === 'name' && e.level === 'error')).toBe(true);
  });
});
