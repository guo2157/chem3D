export type LengthUnit = 'angstrom' | 'pm' | 'nm';
export type CrystalCategory = 'basic-lattice' | 'metallic' | 'ionic' | 'covalent' | 'molecular' | 'mixed';
export type PositionType = 'vertex' | 'edge' | 'face' | 'interior';
export type DisplayStyle = 'ball-stick' | 'packing' | 'skeleton';
export type ColoringMode = 'element' | 'position';
export type AppMode = 'explore' | 'teach' | 'classroom';
export type CameraPreset = 'textbook' | 'a' | 'b' | 'c' | '110' | '111' | '100' | '001';
export type AppearancePreset = 'standard' | 'reference';
export type CrystalSystem = 'cubic' | 'tetragonal' | 'hexagonal' | 'orthorhombic';
export type StructureOrigin = 'builtin' | 'user';
export type LatticeTemplateId = 'sc' | 'bcc' | 'fcc' | 'hcp'
  | 'rocksalt' | 'cscl' | 'zincblende' | 'fluorite' | 'diamond';

export interface CellParameters {
  a: number;
  b: number;
  c: number;
  alpha: number;
  beta: number;
  gamma: number;
  lengthUnit: LengthUnit;
}

export interface AtomSite {
  id: string;
  element: string;
  frac: [number, number, number];
  occupancy: number;
}

export interface CrystalStructure {
  schemaVersion: number;           // 新增：持久化迁移用
  id: string;
  version: string;
  name: string;
  shortName: string;
  formula: string;
  aliases?: string[];
  Z: number;                       // 化学式单位数
  category: CrystalCategory;
  crystalSystem: CrystalSystem;    // 变更：从字面量类型扩展为联合类型
  templateId?: LatticeTemplateId;  // 新增
  origin: StructureOrigin;         // 新增
  cell: CellParameters;
  sites: AtomSite[];
  atomicMass: number;
  coordinationNumber: number;
  packingEfficiency: number;
  derived?: {                      // 新增
    nearestNeighborDistance: number;
    coordinationByElement: Record<string, number>;
    idealCoordination?: number;
    idealPackingEfficiency?: number;
    atomCountByElement: Record<string, number>;
  };
  render?: {                       // 新增
    packingRadius?: Record<string, number>;
    bondTolerance?: number;
  };
  teaching: { summary: string; notes: string[] };
  metadata: {
    status: 'verified' | 'experimental';
    source: string;
    sourceUrl?: string;
    notes?: string;
    createdAt?: string;            // 新增
    updatedAt?: string;            // 新增
  };
}

export interface RenderedAtom {
  key: string;
  siteId: string;
  element: string;
  frac: [number, number, number];
  positionType: PositionType;
  contribution: number;
  cart: [number, number, number];
  equivalentCopies: number;
}

/** 两个已渲染原子之间的化学键（最近邻连线）。 */
export interface RenderedBond {
  from: number;
  to: number;
  length: number;
}

export interface TeachingStep {
  id: string;
  title: string;
  narration: string;
  camera: CameraPreset;
  focus?: PositionType | 'all';
  display?: Partial<{
    coloring: ColoringMode;
    displayStyle: DisplayStyle;
    truncate: boolean;
    showBodyDiagonal: boolean;
    extension: 1 | 2 | 3;
  }>;
  calculation?: string;
}
