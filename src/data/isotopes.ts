/**
 * 常见元素稳定同位素数据。
 *
 * 数据来源：NIST Atomic Weights and Isotopic Compositions、CIAWW 推荐值。
 * 仅收录稳定同位素与极长半衰期同位素（如 ²³⁸U），不包括人工合成的短寿命同位素。
 * 丰度为自然界中的摩尔分数百分比。
 * 本文件为人工整理，不通过 build-elements.mjs 自动生成。
 */

export interface Isotope {
  /** 质量数（质子数 + 中子数）。 */
  massNumber: number;
  /** 天然丰度百分比，范围 0–100，合计 ≈ 100。 */
  abundance: number | undefined;
  /** 是否稳定，false 表示放射性。 */
  stable: boolean;
  /** 半衰期描述，稳定同位素留空。 */
  halfLife: string;
}

export interface ElementIsotopes {
  element: string;
  isotopes: Isotope[];
}

/**
 * 首批 22 个常见元素同位素数据。
 * 未收录的元素暂不展示同位素区域。
 */
export const elementIsotopes: Record<string, Isotope[]> = {
  H: [
    { massNumber: 1, abundance: 99.9885, stable: true, halfLife: '' },
    { massNumber: 2, abundance: 0.0115, stable: true, halfLife: '' },
    { massNumber: 3, abundance: undefined, stable: false, halfLife: '12.32 a' },
  ],
  He: [
    { massNumber: 3, abundance: 0.000134, stable: true, halfLife: '' },
    { massNumber: 4, abundance: 99.999866, stable: true, halfLife: '' },
  ],
  C: [
    { massNumber: 12, abundance: 98.93, stable: true, halfLife: '' },
    { massNumber: 13, abundance: 1.07, stable: true, halfLife: '' },
    { massNumber: 14, abundance: undefined, stable: false, halfLife: '5730 a' },
  ],
  N: [
    { massNumber: 14, abundance: 99.636, stable: true, halfLife: '' },
    { massNumber: 15, abundance: 0.364, stable: true, halfLife: '' },
  ],
  O: [
    { massNumber: 16, abundance: 99.757, stable: true, halfLife: '' },
    { massNumber: 17, abundance: 0.038, stable: true, halfLife: '' },
    { massNumber: 18, abundance: 0.205, stable: true, halfLife: '' },
  ],
  Na: [{ massNumber: 23, abundance: 100, stable: true, halfLife: '' }],
  Mg: [
    { massNumber: 24, abundance: 78.99, stable: true, halfLife: '' },
    { massNumber: 25, abundance: 10.00, stable: true, halfLife: '' },
    { massNumber: 26, abundance: 11.01, stable: true, halfLife: '' },
  ],
  Al: [{ massNumber: 27, abundance: 100, stable: true, halfLife: '' }],
  Si: [
    { massNumber: 28, abundance: 92.2297, stable: true, halfLife: '' },
    { massNumber: 29, abundance: 4.6832, stable: true, halfLife: '' },
    { massNumber: 30, abundance: 3.0872, stable: true, halfLife: '' },
  ],
  P: [{ massNumber: 31, abundance: 100, stable: true, halfLife: '' }],
  S: [
    { massNumber: 32, abundance: 94.99, stable: true, halfLife: '' },
    { massNumber: 33, abundance: 0.75, stable: true, halfLife: '' },
    { massNumber: 34, abundance: 4.25, stable: true, halfLife: '' },
    { massNumber: 36, abundance: 0.01, stable: true, halfLife: '' },
  ],
  Cl: [
    { massNumber: 35, abundance: 75.76, stable: true, halfLife: '' },
    { massNumber: 37, abundance: 24.24, stable: true, halfLife: '' },
  ],
  K: [
    { massNumber: 39, abundance: 93.2581, stable: true, halfLife: '' },
    { massNumber: 40, abundance: 0.0117, stable: false, halfLife: '1.248×10⁹ a' },
    { massNumber: 41, abundance: 6.7302, stable: true, halfLife: '' },
  ],
  Ca: [
    { massNumber: 40, abundance: 96.941, stable: true, halfLife: '' },
    { massNumber: 42, abundance: 0.647, stable: true, halfLife: '' },
    { massNumber: 43, abundance: 0.135, stable: true, halfLife: '' },
    { massNumber: 44, abundance: 2.086, stable: true, halfLife: '' },
    { massNumber: 46, abundance: 0.004, stable: true, halfLife: '' },
    { massNumber: 48, abundance: 0.187, stable: true, halfLife: '' },
  ],
  Fe: [
    { massNumber: 54, abundance: 5.845, stable: true, halfLife: '' },
    { massNumber: 56, abundance: 91.754, stable: true, halfLife: '' },
    { massNumber: 57, abundance: 2.119, stable: true, halfLife: '' },
    { massNumber: 58, abundance: 0.282, stable: true, halfLife: '' },
  ],
  Cu: [
    { massNumber: 63, abundance: 69.15, stable: true, halfLife: '' },
    { massNumber: 65, abundance: 30.85, stable: true, halfLife: '' },
  ],
  Zn: [
    { massNumber: 64, abundance: 49.17, stable: true, halfLife: '' },
    { massNumber: 66, abundance: 27.73, stable: true, halfLife: '' },
    { massNumber: 67, abundance: 4.04, stable: true, halfLife: '' },
    { massNumber: 68, abundance: 18.45, stable: true, halfLife: '' },
    { massNumber: 70, abundance: 0.61, stable: true, halfLife: '' },
  ],
  Br: [
    { massNumber: 79, abundance: 50.69, stable: true, halfLife: '' },
    { massNumber: 81, abundance: 49.31, stable: true, halfLife: '' },
  ],
  Ag: [
    { massNumber: 107, abundance: 51.839, stable: true, halfLife: '' },
    { massNumber: 109, abundance: 48.161, stable: true, halfLife: '' },
  ],
  I: [{ massNumber: 127, abundance: 100, stable: true, halfLife: '' }],
  Pb: [
    { massNumber: 204, abundance: 1.4, stable: true, halfLife: '' },
    { massNumber: 206, abundance: 24.1, stable: true, halfLife: '' },
    { massNumber: 207, abundance: 22.1, stable: true, halfLife: '' },
    { massNumber: 208, abundance: 52.4, stable: true, halfLife: '' },
  ],
  U: [
    { massNumber: 234, abundance: 0.0055, stable: false, halfLife: '2.455×10⁵ a' },
    { massNumber: 235, abundance: 0.720, stable: false, halfLife: '7.038×10⁸ a' },
    { massNumber: 238, abundance: 99.2745, stable: false, halfLife: '4.468×10⁹ a' },
  ],
};

/** 获取元素同行位素列表，无数据返回空数组。 */
export function getIsotopes(element: string): Isotope[] {
  return elementIsotopes[element] ?? [];
}
