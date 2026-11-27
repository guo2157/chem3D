import type { CrystalCategory, CrystalSystem, LatticeTemplateId } from '../types/crystal';

export interface TemplateSite {
  role: string;
  frac: [number, number, number];
  label?: string;
}

export interface LatticeTemplate {
  id: LatticeTemplateId;
  nameZh: string;
  shortName: string;
  crystalSystem: CrystalSystem;
  category: CrystalCategory;
  roles: string[];
  params: Array<'a' | 'c'>;
  fixedAngles: { alpha: number; beta: number; gamma: number };
  sites: TemplateSite[];
  ideal: {
    coordinationNumber: number;
    packingEfficiency: number;
    cOverA?: number;
    aFromRadius: (r: number) => number;
  };
  bondTolerance?: number;
  displayCells: Array<'conventional' | 'hex-prism'>;
  lessonId?: string;
  enabled?: boolean;
}

export const latticeTemplates: LatticeTemplate[] = [
  {
    id: 'sc',
    nameZh: '简单立方',
    shortName: 'SC',
    crystalSystem: 'cubic',
    category: 'basic-lattice',
    roles: ['A'],
    params: ['a'],
    fixedAngles: { alpha: 90, beta: 90, gamma: 90 },
    sites: [{ role: 'A', frac: [0, 0, 0], label: 'vertex' }],
    ideal: {
      coordinationNumber: 6,
      packingEfficiency: 52.36,
      aFromRadius: (r) => 2 * r,
    },
    displayCells: ['conventional'],
    enabled: true,
  },
  {
    id: 'bcc',
    nameZh: '体心立方',
    shortName: 'BCC',
    crystalSystem: 'cubic',
    category: 'metallic',
    roles: ['A'],
    params: ['a'],
    fixedAngles: { alpha: 90, beta: 90, gamma: 90 },
    sites: [
      { role: 'A', frac: [0, 0, 0], label: 'vertex' },
      { role: 'A', frac: [0.5, 0.5, 0.5], label: 'body-center' },
    ],
    ideal: {
      coordinationNumber: 8,
      packingEfficiency: 68.02,
      aFromRadius: (r) => (4 * r) / Math.sqrt(3),
    },
    displayCells: ['conventional'],
    enabled: true,
  },
  {
    id: 'fcc',
    nameZh: '面心立方',
    shortName: 'FCC',
    crystalSystem: 'cubic',
    category: 'metallic',
    roles: ['A'],
    params: ['a'],
    fixedAngles: { alpha: 90, beta: 90, gamma: 90 },
    sites: [
      { role: 'A', frac: [0, 0, 0], label: 'vertex' },
      { role: 'A', frac: [0, 0.5, 0.5], label: 'face-center' },
      { role: 'A', frac: [0.5, 0, 0.5], label: 'face-center' },
      { role: 'A', frac: [0.5, 0.5, 0], label: 'face-center' },
    ],
    ideal: {
      coordinationNumber: 12,
      packingEfficiency: 74.05,
      aFromRadius: (r) => 2 * Math.SQRT2 * r,
    },
    displayCells: ['conventional'],
    enabled: true,
  },
  {
    id: 'hcp',
    nameZh: '六方最密堆积',
    shortName: 'HCP',
    crystalSystem: 'hexagonal',
    category: 'metallic',
    roles: ['A'],
    params: ['a', 'c'],
    fixedAngles: { alpha: 90, beta: 90, gamma: 120 },
    sites: [
      { role: 'A', frac: [0, 0, 0], label: 'vertex' },
      { role: 'A', frac: [1 / 3, 2 / 3, 0.5], label: 'interior' },
    ],
    ideal: {
      coordinationNumber: 12,
      packingEfficiency: 74.05,
      cOverA: Math.sqrt(8 / 3),
      aFromRadius: (r) => 2 * r,
    },
    bondTolerance: 0.12,
    displayCells: ['conventional', 'hex-prism'],
    enabled: false,
  },
];

export function templateById(id: string): LatticeTemplate | undefined {
  return latticeTemplates.find((t) => t.id === id);
}

export interface ReferenceLattice {
  element: string;
  templateId: LatticeTemplateId;
  a: number;
  c?: number;
  status: 'experimental';
  source: string;
}

export const referenceLattices: ReferenceLattice[] = [
  { element: 'Al', templateId: 'fcc', a: 4.050, status: 'experimental', source: '待双源复核' },
  { element: 'Ni', templateId: 'fcc', a: 3.524, status: 'experimental', source: '待双源复核' },
  { element: 'Cu', templateId: 'fcc', a: 3.615, status: 'experimental', source: '待双源复核' },
  { element: 'Ag', templateId: 'fcc', a: 4.086, status: 'experimental', source: '待双源复核' },
  { element: 'Au', templateId: 'fcc', a: 4.078, status: 'experimental', source: '待双源复核' },
  { element: 'Pb', templateId: 'fcc', a: 4.950, status: 'experimental', source: '待双源复核' },
  { element: 'Na', templateId: 'bcc', a: 4.291, status: 'experimental', source: '待双源复核' },
  { element: 'K', templateId: 'bcc', a: 5.328, status: 'experimental', source: '待双源复核' },
  { element: 'Cr', templateId: 'bcc', a: 2.885, status: 'experimental', source: '待双源复核' },
  { element: 'Fe', templateId: 'bcc', a: 2.866, status: 'experimental', source: '待双源复核' },
  { element: 'W', templateId: 'bcc', a: 3.165, status: 'experimental', source: '待双源复核' },
  { element: 'Mg', templateId: 'hcp', a: 3.209, c: 5.211, status: 'experimental', source: '待双源复核' },
  { element: 'Ti', templateId: 'hcp', a: 2.951, c: 4.686, status: 'experimental', source: '待双源复核' },
  { element: 'Co', templateId: 'hcp', a: 2.507, c: 4.069, status: 'experimental', source: '待双源复核' },
  { element: 'Zn', templateId: 'hcp', a: 2.665, c: 4.947, status: 'experimental', source: '待双源复核' },
];

export function referenceForElement(el: string): ReferenceLattice | undefined {
  return referenceLattices.find((r) => r.element === el);
}
