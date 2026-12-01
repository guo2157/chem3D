/**
 * 轨道排布图：方框表示轨道，箭头表示电子自旋方向。
 *
 * 遵循泡利不相容原理（每轨道最多 2 个自旋相反的电子）和洪特规则
 *（简并轨道先各自占据一个，再配对）。
 * 电子排布取自 elements.ts 的 electronSubshells，已是真实基态数据
 *（含 Cr、Cu 等特例），不依赖通用填充算法。
 */

/** 按大规模能量排序的轨道序列，用于展示顺序。 */
export const ENERGY_ORDER: { n: number; l: string }[] = [
  { n: 1, l: 's' },
  { n: 2, l: 's' }, { n: 2, l: 'p' },
  { n: 3, l: 's' }, { n: 3, l: 'p' },
  { n: 4, l: 's' }, { n: 3, l: 'd' }, { n: 4, l: 'p' },
  { n: 5, l: 's' }, { n: 4, l: 'd' }, { n: 5, l: 'p' },
  { n: 6, l: 's' }, { n: 4, l: 'f' }, { n: 5, l: 'd' }, { n: 6, l: 'p' },
  { n: 7, l: 's' }, { n: 5, l: 'f' }, { n: 6, l: 'd' }, { n: 7, l: 'p' },
];

/** 亚层符号到轨道盒子数（s=1, p=3, d=5, f=7）。 */
export const ORBITAL_BOX_COUNT: Record<string, number> = {
  s: 1,
  p: 3,
  d: 5,
  f: 7,
};

/** 亚层符号到轨道名称（px, py, pz 等）。 */
const ORBITAL_NAMES: Record<string, string[]> = {
  s: [],
  p: ['x', 'y', 'z'],
  d: ['xy', 'xz', 'yz', 'x²-y²', 'z²'],
  f: ['xyz', 'x(z²-y²)', 'xz²', 'z³', 'yz²', 'x(x²-3y²)', 'y(3x²-y²)'],
};

export interface ElectronSubshell {
  n: number;
  l: string;
  electrons: number;
}

export interface OrbitalRow {
  label: string;
  name: string;
  n: number;
  l: string;
  boxes: OrbitalBox[];
  totalElectrons: number;
}

export interface OrbitalBox {
  label: string;
  spinUp: boolean;
  spinDown: boolean;
}

/**
 * 将 electronSubshells 转换为轨道排布数据。
 *
 * 对每个亚层，将电子填入方框轨道：
 * - 简并轨道（p/d/f）先按洪特规则各自填入一个同向电子
 * - 电子数超过简并轨道数后，再依次配对
 */
export function buildOrbitalRows(subshells: readonly ElectronSubshell[]): OrbitalRow[] {
  const byKey = new Map<string, ElectronSubshell>();
  for (const s of subshells) {
    byKey.set(`${s.n}${s.l}`, s);
  }

  const rows: OrbitalRow[] = [];
  for (const order of ENERGY_ORDER) {
    const key = `${order.n}${order.l}`;
    const actual = byKey.get(key);
    if (!actual) continue;

    const boxCount = ORBITAL_BOX_COUNT[order.l] ?? 1;
    const electrons = actual.electrons;
    const names = ORBITAL_NAMES[order.l] ?? [];

    // Hund's rule: fill one spin-up per box first, then pair remaining
    const simpleBoxes: OrbitalBox[] = [];
    for (let i = 0; i < boxCount; i += 1) {
      simpleBoxes.push({ label: names[i] ?? '', spinUp: false, spinDown: false });
    }
    const remaining = electrons;
    // First pass: fill one spin-up per box (Hund)
    for (let i = 0; i < Math.min(remaining, boxCount); i += 1) {
      simpleBoxes[i].spinUp = true;
    }
    // Second pass: pair remaining electrons (spin-down)
    const pairedCount = Math.max(0, remaining - boxCount);
    for (let i = 0; i < pairedCount; i += 1) {
      simpleBoxes[i].spinDown = true;
    }

    rows.push({
      label: `${order.n}${order.l}`,
      name: `${order.n}${order.l}`,
      n: order.n,
      l: order.l,
      boxes: simpleBoxes,
      totalElectrons: electrons,
    });
  }

  return rows;
}

/** 判断某亚层是否在指定轨道序列中存在电子。 */
export function hasElectronsInOrbital(subshells: readonly ElectronSubshell[], n: number, l: string): boolean {
  return subshells.some((s) => s.n === n && s.l === l && s.electrons > 0);
}
