import type { CrystalStructure, LatticeTemplateId, StructureOrigin } from '../../types/crystal';
import { templateById } from '../latticeTemplates';
import { elementBySymbol } from '../elements';
import { cellVectors, fracToCart, type Vec3 } from '../../math/lattice';
import { computeNearestNeighborBonds, generateRenderedAtoms } from '../../math/crystal';

export interface StructureDraft {
  templateId: LatticeTemplateId;
  elements: Record<string, string>;
  a: number;
  c?: number;
  name?: string;
  aliases?: string[];
  teachingSummary?: string;
  source?: string;
  sourceUrl?: string;
}

export interface ValidationError {
  field: string;
  message: string;
  level: 'error' | 'warning' | 'info';
}

function sanitizeText(s: string, maxLen: number): string {
  return s.replace(/[\x00-\x1f\x7f]/g, '').slice(0, maxLen);
}

function generateId(templateId: string, elements: Record<string, string>): string {
  const elStr = Object.values(elements).join('-');
  const rand = Math.random().toString(36).slice(2, 8);
  return `u-${templateId}-${elStr}-${rand}`;
}

function elementCategory(symbol: string) {
  const info = elementBySymbol(symbol);
  if (!info) return 'basic-lattice' as const;
  if (info.kind === 'metal') return 'metallic' as const;
  if (info.kind === 'noble-gas') return 'molecular' as const;
  if (info.kind === 'metalloid' || symbol === 'C' || symbol === 'Si' || symbol === 'Ge') return 'covalent' as const;
  return 'basic-lattice' as const;
}

export function validateDraft(draft: StructureDraft): ValidationError[] {
  const errors: ValidationError[] = [];
  const tmpl = templateById(draft.templateId);

  if (!tmpl) {
    errors.push({ field: 'templateId', message: '模版不存在', level: 'error' });
    return errors;
  }

  for (const role of tmpl.roles) {
    const el = draft.elements[role];
    if (!el) {
      errors.push({ field: `elements.${role}`, message: `角色 ${role} 未指定元素`, level: 'error' });
      continue;
    }
    const info = elementBySymbol(el);
    if (!info) {
      errors.push({ field: `elements.${role}`, message: `元素 "${sanitizeText(el, 10)}" 不在元素库中`, level: 'error' });
      continue;
    }
    if (!/^[A-Z][a-z]?$/.test(el)) {
      errors.push({ field: `elements.${role}`, message: '元素符号格式无效', level: 'error' });
    }
  }

  if (!Number.isFinite(draft.a) || draft.a <= 0 || draft.a > 20) {
    errors.push({ field: 'a', message: '晶格常数 a 需在 0.5–20 Å 范围', level: 'error' });
  }

  if (tmpl.params.includes('c')) {
    if (draft.c === undefined || draft.c === null) {
      errors.push({ field: 'c', message: '此模板需指定 c', level: 'error' });
    } else if (!Number.isFinite(draft.c) || draft.c <= 0 || draft.c > 20) {
      errors.push({ field: 'c', message: '晶格常数 c 需在 0.5–20 Å 范围', level: 'error' });
    }
  }

  if (draft.name && draft.name.length > 50) {
    errors.push({ field: 'name', message: '名称不超过 50 字符', level: 'error' });
  }

  if (tmpl.id === 'hcp' && draft.c && draft.a) {
    const cOverA = draft.c / draft.a;
    if (cOverA < 1.2 || cOverA > 2.2) {
      errors.push({ field: 'c', message: 'HCP 的 c/a 应在 1.2–2.2 之间', level: 'error' });
    }
  }

  return errors;
}

export function buildStructure(draft: StructureDraft, opts?: { id?: string }): CrystalStructure {
  const tmpl = templateById(draft.templateId);
  if (!tmpl) throw new Error(`Unknown template: ${draft.templateId}`);

  const errors = validateDraft(draft);
  const fatals = errors.filter((e) => e.level === 'error');
  if (fatals.length > 0) {
    throw new Error('Validation failed: ' + fatals.map((e) => e.message).join('; '));
  }

  const cell = {
    a: draft.a,
    b: draft.a,
    c: draft.c ?? draft.a,
    alpha: tmpl.fixedAngles.alpha,
    beta: tmpl.fixedAngles.beta,
    gamma: tmpl.fixedAngles.gamma,
    lengthUnit: 'angstrom' as const,
  };

  // Build sites from template
  const elementByRole = draft.elements;
  const sites = tmpl.sites.map((s, i) => ({
    id: `${elementByRole[s.role]}${i + 1}`,
    element: elementByRole[s.role],
    frac: [...s.frac] as [number, number, number],
    occupancy: 1,
  }));

  // formula — count elements per role, reduce
  const roleCounts: Record<string, number> = {};
  for (const s of tmpl.sites) {
    roleCounts[s.role] = (roleCounts[s.role] || 0) + 1;
  }
  const elementCounts: Record<string, number> = {};
  for (const [role, count] of Object.entries(roleCounts)) {
    const el = elementByRole[role];
    elementCounts[el] = (elementCounts[el] || 0) + count;
  }
  const entries = Object.entries(elementCounts);
  const g = entries.reduce((acc, [, c]) => gcd(acc, c), 0);
  const formulaParts = entries.map(([el, c]) => el + (c / g === 1 ? '' : String(c / g)));
  const formula = formulaParts.join('');

  // Temporarily build a partial structure to compute derived values
  const partial: CrystalStructure = {
    schemaVersion: 1,
    id: opts?.id ?? generateId(draft.templateId, draft.elements),
    version: '1.0',
    name: sanitizeText(draft.name ?? `${tmpl.nameZh}（${Object.values(draft.elements).join('')}）`, 50),
    shortName: `${tmpl.shortName}-${Object.values(draft.elements).join('')}`,
    formula,
    aliases: draft.aliases?.map((a) => sanitizeText(a, 200)),
    Z: 0,
    category: elementCategory(Object.values(draft.elements)[0]),
    crystalSystem: tmpl.crystalSystem,
    templateId: draft.templateId,
    origin: 'user' as StructureOrigin,
    cell,
    sites,
    atomicMass: 0,
    coordinationNumber: tmpl.ideal.coordinationNumber,
    packingEfficiency: tmpl.ideal.packingEfficiency,
    teaching: {
      summary: sanitizeText(draft.teachingSummary || `${tmpl.nameZh}结构`, 200),
      notes: [],
    },
    metadata: {
      status: 'experimental',
      source: sanitizeText(draft.source || '用户自定义', 200),
      sourceUrl: draft.sourceUrl,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  };

  // Compute derived values using 3×3×3 supercell
  const atoms3 = generateRenderedAtoms(partial, 3);

  // Z = particle count / formula unit atoms (simplified: role count)
  const totalSites = partial.sites.length;
  const formulaUnitAtoms = entries.reduce((sum, [, c]) => sum + c / g, 0);
  const Z = totalSites / formulaUnitAtoms;

  // atomicMass
  let totalMass = 0;
  for (const site of partial.sites) {
    const info = elementBySymbol(site.element);
    totalMass += info?.atomicMass ?? 0;
  }
  const atomicMass = totalMass / Z;

  // nearest neighbor & coordination from 3×3×3
  const bonds = computeNearestNeighborBonds(atoms3, tmpl.bondTolerance ?? 0.05);
  const dMin = bonds.length > 0 ? bonds[0].length : cell.a;
  const coordinationNumber = new Set(bonds.map((b) => b.from)).size > 0
    ? Math.max(...atoms3.map((_, i) => bonds.filter((b) => b.from === i || b.to === i).length))
    : tmpl.ideal.coordinationNumber;

  // packing efficiency for single element
  const isSingleElement = new Set(sites.map((s) => s.element)).size === 1;
  const r = dMin / 2;
  const V = Math.abs(
    cellVectors(cell).reduce((acc, v, idx) => acc + v[0] * (idx === 0 ? 1 : 0), 0) *
    cellVectors(cell)[1][1] * cellVectors(cell)[2][2]
  ) || cell.a * cell.b * cell.c;
  const atomCount = totalSites;
  const actualEta = isSingleElement ? (atomCount * (4 / 3) * Math.PI * r ** 3) / V * 100 : tmpl.ideal.packingEfficiency;

  // coordination by element
  const coordByEl: Record<string, number> = {};
  for (const site of partial.sites) {
    coordByEl[site.element] = coordinationNumber;
  }

  // atom count by element
  const countByEl: Record<string, number> = {};
  for (const site of partial.sites) {
    countByEl[site.element] = (countByEl[site.element] || 0) + 1;
  }

  const result: CrystalStructure = {
    ...partial,
    Z,
    atomicMass: Math.round(atomicMass * 1000) / 1000,
    coordinationNumber,
    packingEfficiency: Math.round(actualEta * 100) / 100,
    derived: {
      nearestNeighborDistance: Math.round(dMin * 10000) / 10000,
      coordinationByElement: coordByEl,
      idealCoordination: tmpl.ideal.coordinationNumber,
      idealPackingEfficiency: tmpl.ideal.packingEfficiency,
      atomCountByElement: countByEl,
    },
    render: {
      bondTolerance: tmpl.bondTolerance,
    },
  };

  return result;
}

function gcd(a: number, b: number): number {
  a = Math.abs(Math.round(a));
  b = Math.abs(Math.round(b));
  while (b) { [a, b] = [b, a % b]; }
  return a;
}
