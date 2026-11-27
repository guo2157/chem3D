import { describe, expect, it } from 'vitest';
import {
  cellVectors,
  cellVolume,
  fracToCart,
  toWorld,
  cellCenter,
  cellCorners,
  cellEdges,
  cellFacePlanes,
  boundingRadius,
  type Vec3,
} from '../src/math/lattice';
import type { CellParameters } from '../src/types/crystal';

const cubicCell: CellParameters = {
  a: 3,
  b: 3,
  c: 3,
  alpha: 90,
  beta: 90,
  gamma: 90,
  lengthUnit: 'angstrom',
};

const hexCell: CellParameters = {
  a: 3,
  b: 3,
  c: 5,
  alpha: 90,
  beta: 90,
  gamma: 120,
  lengthUnit: 'angstrom',
};

function vecClose(a: Vec3, b: Vec3, digits = 10) {
  for (let i = 0; i < 3; i++) expect(a[i]).toBeCloseTo(b[i], digits);
}

describe('晶胞向量 cellVectors', () => {
  it('立方晶胞 → diag(a, a, a)', () => {
    const m = cellVectors(cubicCell);
    vecClose(m[0], [3, 0, 0]);
    vecClose(m[1], [0, 3, 0]);
    vecClose(m[2], [0, 0, 3]);
  });

  it('六方晶胞 γ=120°', () => {
    const m = cellVectors(hexCell);
    const a = 3;
    const root3 = Math.sqrt(3);
    vecClose(m[0], [a, 0, 0]);
    vecClose(m[1], [-a / 2, (a * root3) / 2, 0]);
    vecClose(m[2], [0, 0, 5]);
  });
});

describe('toWorld 右手系', () => {
  it('行列式 = +1', () => {
    // toWorld 矩阵 M = [[1,0,0],[0,0,1],[0,-1,0]]，det = 1
    const v = toWorld([1, 2, 3]);
    expect(v).toEqual([1, 3, -2]);
  });

  it('toWorld(a⃗) × toWorld(b⃗) 与 toWorld(c⃗) 同向', () => {
    const m = cellVectors(cubicCell);
    const wa = toWorld(m[0]);
    const wb = toWorld(m[1]);
    const wc = toWorld(m[2]);
    const crossAB: Vec3 = [
      wa[1] * wb[2] - wa[2] * wb[1],
      wa[2] * wb[0] - wa[0] * wb[2],
      wa[0] * wb[1] - wa[1] * wb[0],
    ];
    // 同向：点积 > 0
    const dotP = crossAB[0] * wc[0] + crossAB[1] * wc[1] + crossAB[2] * wc[2];
    expect(dotP).toBeGreaterThan(0);
  });
});

describe('cellEdges 棱生成', () => {
  it('1×1×1 → 12', () => {
    const m = cellVectors(cubicCell);
    expect(cellEdges(m, 1)).toHaveLength(12);
  });

  it('2×2×2 → 54', () => {
    const m = cellVectors(cubicCell);
    expect(cellEdges(m, 2)).toHaveLength(54);
  });
});

describe('cellFacePlanes 裁剪平面', () => {
  it('晶胞中心在 6 个平面的保留侧', () => {
    const m = cellVectors(cubicCell);
    const planes = cellFacePlanes(m, 1);
    expect(planes).toHaveLength(6);
    const center = cellCenter(m, 1);
    for (const p of planes) {
      const dist = p.normal[0] * center[0] + p.normal[1] * center[1] + p.normal[2] * center[2] + p.constant;
      expect(dist).toBeGreaterThanOrEqual(-1e-10);
    }
  });

  it('晶胞外点至少被一个平面剔除（立方）', () => {
    const m = cellVectors(cubicCell);
    const planes = cellFacePlanes(m, 1);
    const center = cellCenter(m, 1);
    // 点在晶体坐标下位于 x=−0.1，即居中后 x=−1.6，应在 a 面外
    const rawOutside: Vec3 = [-0.1, 1.5, 1.5];
    const outside: Vec3 = [
      rawOutside[0] - center[0],
      rawOutside[1] - center[1],
      rawOutside[2] - center[2],
    ];
    const rejected = planes.some((p) => {
      const d = p.normal[0] * outside[0] + p.normal[1] * outside[1] + p.normal[2] * outside[2] + p.constant;
      return d < -1e-10;
    });
    expect(rejected).toBe(true);
  });

  it('晶胞外点至少被一个平面剔除（六方）', () => {
    const m = cellVectors(hexCell);
    const planes = cellFacePlanes(m, 1);
    const outside: Vec3 = [-0.1, 2, 3];
    const rejected = planes.some((p) => {
      const d = p.normal[0] * outside[0] + p.normal[1] * outside[1] + p.normal[2] * outside[2] + p.constant;
      return d < -1e-10;
    });
    expect(rejected).toBe(true);
  });
});

describe('cellVolume', () => {
  it('与 |det(V)| 一致（立方）', () => {
    const m = cellVectors(cubicCell);
    expect(cellVolume(m)).toBeCloseTo(27, 10);
  });

  it('与 |det(V)| 一致（六方）', () => {
    const m = cellVectors(hexCell);
    const root3 = Math.sqrt(3);
    const expected = (root3 / 2) * hexCell.a * hexCell.a * hexCell.c;
    expect(cellVolume(m)).toBeCloseTo(expected, 10);
  });
});

describe('fracToCart', () => {
  it('立方晶胞原点不变', () => {
    const m = cellVectors(cubicCell);
    expect(fracToCart([0, 0, 0], m)).toEqual([0, 0, 0]);
  });

  it('立方晶胞对角顶点', () => {
    const m = cellVectors(cubicCell);
    vecClose(fracToCart([1, 1, 1], m), [3, 3, 3]);
  });
});

describe('boundingRadius', () => {
  it('立方 1×1×1 包围球半径 = √3·a/2', () => {
    const m = cellVectors(cubicCell);
    const r = boundingRadius(m, 1);
    expect(r).toBeCloseTo((Math.sqrt(3) * 3) / 2, 8);
  });
});
