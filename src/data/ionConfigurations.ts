/**
 * 经过人工核验的常见离子电子排布数据，用于中性原子与离子对比教学。
 *
 * 注意：
 * - 过渡元素阳离子的失电子顺序为 4s 先于 3d，不能简单删除排布式末尾电子。
 * - 不能将元素的所有氧化态直接当成稳定单原子离子。
 * - 暂时不支持的离子价态应明确显示不支持，不得伪造电子排布。
 */

export interface IonConfig {
  /** 元素符号，例如 Na。 */
  element: string;
  /** 离子符号，例如 Na⁺。 */
  ionSymbol: string;
  /** 离子电荷（+1 表示失去 1 个电子）。 */
  charge: number;
  /** 离子各电子层电子数，从 K 层开始。 */
  electronShells: number[];
  /** 离子的完整电子排布式。 */
  electronConfigurationFull: string;
  /** 相对于中性原子失去或得到的电子数，正数表示失去，负数表示得到。 */
  electronChange: number;
  /** 离子电子总数。 */
  totalElectrons: number;
}

/**
 * 首批经过核验的常见离子配置（高中化学教学常用）。
 *
 * 数据来源：基于 PubChem 中性原子排布 + 人工核验失电子顺序。
 * 暂不包含过渡元素阳离子（Fe²⁺/Fe³⁺ 等），后续扩展。
 */
export const ionConfigurations: Record<string, IonConfig[]> = {
  Na: [
    {
      element: 'Na',
      ionSymbol: 'Na⁺',
      charge: 1,
      electronShells: [2, 8],
      electronConfigurationFull: '1s2 2s2 2p6',
      electronChange: 1,
      totalElectrons: 10,
    },
  ],
  Mg: [
    {
      element: 'Mg',
      ionSymbol: 'Mg²⁺',
      charge: 2,
      electronShells: [2, 8],
      electronConfigurationFull: '1s2 2s2 2p6',
      electronChange: 2,
      totalElectrons: 10,
    },
  ],
  Al: [
    {
      element: 'Al',
      ionSymbol: 'Al³⁺',
      charge: 3,
      electronShells: [2, 8],
      electronConfigurationFull: '1s2 2s2 2p6',
      electronChange: 3,
      totalElectrons: 10,
    },
  ],
  K: [
    {
      element: 'K',
      ionSymbol: 'K⁺',
      charge: 1,
      electronShells: [2, 8, 8],
      electronConfigurationFull: '1s2 2s2 2p6 3s2 3p6',
      electronChange: 1,
      totalElectrons: 18,
    },
  ],
  Ca: [
    {
      element: 'Ca',
      ionSymbol: 'Ca²⁺',
      charge: 2,
      electronShells: [2, 8, 8],
      electronConfigurationFull: '1s2 2s2 2p6 3s2 3p6',
      electronChange: 2,
      totalElectrons: 18,
    },
  ],
  F: [
    {
      element: 'F',
      ionSymbol: 'F⁻',
      charge: -1,
      electronShells: [2, 8],
      electronConfigurationFull: '1s2 2s2 2p6',
      electronChange: -1,
      totalElectrons: 10,
    },
  ],
  O: [
    {
      element: 'O',
      ionSymbol: 'O²⁻',
      charge: -2,
      electronShells: [2, 8],
      electronConfigurationFull: '1s2 2s2 2p6',
      electronChange: -2,
      totalElectrons: 10,
    },
  ],
  Cl: [
    {
      element: 'Cl',
      ionSymbol: 'Cl⁻',
      charge: -1,
      electronShells: [2, 8, 8],
      electronConfigurationFull: '1s2 2s2 2p6 3s2 3p6',
      electronChange: -1,
      totalElectrons: 18,
    },
  ],
};

/** 获取元素支持的所有离子配置。 */
export function getIonConfigs(element: string): IonConfig[] {
  return ionConfigurations[element] ?? [];
}
