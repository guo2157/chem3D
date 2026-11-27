import type { CellParameters } from '../types/crystal';

// ── 基础类型 ──

/** 三维列向量 */
export type Vec3 = [number, number, number];

/** 3×3 矩阵，按列存储：m[a⃗, b⃗, c⃗] */
export type Mat3 = [Vec3, Vec3, Vec3];

// ── 向量工具 ──

function dot(a: Vec3, b: Vec3): number {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}

function cross(a: Vec3, b: Vec3): Vec3 {
  return [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ];
}

function sub(a: Vec3, b: Vec3): Vec3 {
  return [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
}

function add(a: Vec3, b: Vec3): Vec3 {
  return [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
}

function scale(v: Vec3, s: number): Vec3 {
  return [v[0] * s, v[1] * s, v[2] * s];
}

function length(v: Vec3): number {
  return Math.hypot(v[0], v[1], v[2]);
}

function normalize(v: Vec3): Vec3 {
  const l = length(v);
  return l < 1e-12 ? [0, 0, 0] : [v[0] / l, v[1] / l, v[2] / l];
}

function det3(m: Mat3): number {
  const [a, b, c] = m;
  return (
    a[0] * (b[1] * c[2] - b[2] * c[1]) -
    a[1] * (b[0] * c[2] - b[2] * c[0]) +
    a[2] * (b[0] * c[1] - b[1] * c[0])
  );
}

// ── 晶胞向量 ──

/**
 * 返回晶体学晶胞的三个列向量（右手系）：a ∥ x，b 在 xy 平面，c 由角度决定。
 *
 * 公式（晶体坐标系）：
 *   a⃗ = (a, 0, 0)
 *   b⃗ = (b·cos γ, b·sin γ, 0)
 *   c⃗ = (c·cos β, c·(cos α − cos β cos γ)/sin γ, √(c² − cₓ² − c_y²))
 */
export function cellVectors(cell: CellParameters): Mat3 {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const α = toRad(cell.alpha);
  const β = toRad(cell.beta);
  const γ = toRad(cell.gamma);

  const av: Vec3 = [cell.a, 0, 0];
  const bv: Vec3 = [cell.b * Math.cos(γ), cell.b * Math.sin(γ), 0];
  const cx = cell.c * Math.cos(β);
  const cy = (cell.c * (Math.cos(α) - Math.cos(β) * Math.cos(γ))) / Math.sin(γ);
  const cz = Math.sqrt(Math.max(cell.c ** 2 - cx ** 2 - cy ** 2, 0));
  return [av, bv, [cx, cy, cz]];
}

/** 分数坐标 → 晶体笛卡尔坐标：x·a⃗ + y·b⃗ + z·c⃗ */
export function fracToCart(frac: Vec3, m: Mat3): Vec3 {
  return [
    frac[0] * m[0][0] + frac[1] * m[1][0] + frac[2] * m[2][0],
    frac[0] * m[0][1] + frac[1] * m[1][1] + frac[2] * m[2][1],
    frac[0] * m[0][2] + frac[1] * m[1][2] + frac[2] * m[2][2],
  ];
}

/**
 * 晶体坐标 → Three.js 世界坐标（右手系）。
 * 映射 `(x, y, z) → (x, z, −y)`，行列式 = +1，不再镜像。
 */
export function toWorld([x, y, z]: Vec3): Vec3 {
  return [x, z, -y];
}

// ── 晶胞几何 ──

/** 晶胞体积 = |det(M)| */
export function cellVolume(m: Mat3): number {
  return Math.abs(det3(m));
}

/** 晶胞包围盒中心在晶体坐标的偏移量（世界坐标居中时用） */
export function cellCenter(m: Mat3, extension: number): Vec3 {
  const half = extension / 2;
  return [
    half * (m[0][0] + m[1][0] + m[2][0]),
    half * (m[0][1] + m[1][1] + m[2][1]),
    half * (m[0][2] + m[1][2] + m[2][2]),
  ];
}

/** 扩展晶胞的全部角点（extⁿ̅ 个角点） */
export function cellCorners(m: Mat3, extension: number): Vec3[] {
  const corners: Vec3[] = [];
  for (let ix = 0; ix <= extension; ix++) {
    for (let iy = 0; iy <= extension; iy++) {
      for (let iz = 0; iz <= extension; iz++) {
        corners.push(fracToCart([ix, iy, iz], m));
      }
    }
  }
  return corners;
}

/**
 * 扩展晶胞的全部棱（去重），每条棱为一段 [起点, 终点]。
 * 在 extⁿ̅ 个晶胞的网格上，对每根沿 a/b/c 方向的线段各生成一条。
 */
export function cellEdges(m: Mat3, extension: number): [Vec3, Vec3][] {
  const key = (v: Vec3) => v.map((c) => c.toFixed(8)).join(',');
  const edgeSet = new Set<string>();
  const edges: [Vec3, Vec3][] = [];

  const add = (p1: Vec3, p2: Vec3) => {
    const k1 = key(p1);
    const k2 = key(p2);
    const ek = k1 < k2 ? `${k1}|${k2}` : `${k2}|${k1}`;
    if (edgeSet.has(ek)) return;
    edgeSet.add(ek);
    edges.push([p1, p2]);
  };

  for (let ix = 0; ix <= extension; ix++) {
    for (let iy = 0; iy <= extension; iy++) {
      for (let iz = 0; iz <= extension; iz++) {
        const p = fracToCart([ix, iy, iz], m);
        if (ix < extension) add(p, fracToCart([ix + 1, iy, iz], m));
        if (iy < extension) add(p, fracToCart([ix, iy + 1, iz], m));
        if (iz < extension) add(p, fracToCart([ix, iy, iz + 1], m));
      }
    }
  }
  return edges;
}

/**
 * 扩展晶胞的 6 个裁剪平面（法向均指向晶胞内部保留侧）。
 * 返回 `{ normal: Vec3, constant: number }`，满足 `dot(n, p) + constant ≥ 0` 时点在保留侧。
 */
export function cellFacePlanes(
  m: Mat3,
  extension: number,
): Array<{ normal: Vec3; constant: number }> {
  const [a, b, c] = m;
  const center = cellCenter(m, extension);

  // 法向由另外两个向量的叉积给出
  const nA = normalize(cross(b, c));  // ⊥ b⃗×c⃗，即 a 方向的法向
  const nB = normalize(cross(c, a));
  const nC = normalize(cross(a, b));

  // 确保法向指向 +a/+b/+c 方向
  const na: Vec3 = dot(nA, a) > 0 ? nA : scale(nA, -1);
  const nb: Vec3 = dot(nB, b) > 0 ? nB : scale(nB, -1);
  const nc: Vec3 = dot(nC, c) > 0 ? nC : scale(nC, -1);

  // 角点 0 为原点（晶体坐标），距中心的 a 方向投影为半宽
  const origin = fracToCart([0, 0, 0], m);
  const ha = Math.abs(dot(sub(origin, center), na));
  const hb = Math.abs(dot(sub(origin, center), nb));
  const hc = Math.abs(dot(sub(origin, center), nc));

  return [
    { normal: na, constant: ha },
    { normal: scale(na, -1), constant: ha },
    { normal: nb, constant: hb },
    { normal: scale(nb, -1), constant: hb },
    { normal: nc, constant: hc },
    { normal: scale(nc, -1), constant: hc },
  ];
}

/** 包围球半径：extⁿ̅ 个晶胞中距离中心最远的角点距离 */
export function boundingRadius(m: Mat3, extension: number): number {
  const center = cellCenter(m, extension);
  let r = 0;
  for (const corner of cellCorners(m, extension)) {
    const d = length(sub(corner, center));
    if (d > r) r = d;
  }
  return r;
}

/** 最近邻距离：从 3×3×3 超胞中取 [1,2)³ 内的第一个原子计算最短间距 */
export function nearestNeighborDistance(
  atoms: Array<{ cart: Vec3 }>,
): number {
  let dMin = Infinity;
  for (let i = 0; i < atoms.length; i++) {
    for (let j = i + 1; j < atoms.length; j++) {
      const d = length(sub(atoms[i].cart, atoms[j].cart));
      if (d > 1e-8 && d < dMin) dMin = d;
    }
  }
  return dMin;
}
