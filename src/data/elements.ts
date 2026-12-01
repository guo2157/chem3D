// AUTO-GENERATED from src/data/raw/pubchem-periodic-table.json
// Date: 2026-12-01
// Source: PubChem Periodic Table JSON via https://pubchem.ncbi.nlm.nih.gov/rest/pug/periodictable/JSON
// Chinese names: manually curated (elements 1-86), needs human review
//
// 电子排布相关字段由 scripts/build-elements.mjs 解析生成：
//   electronConfiguration       原始简写排布，例如 [Ne]3s1
//   electronConfigurationFull   展开后的完整排布，按 n、l 排序，例如 1s2 2s2 2p6 3s1
//   electronShells              电子层分布，例如 [2, 8, 1]
//   electronSubshells           亚层明细，供轨道排布图使用
// 生成时校验「各层电子数之和 = 原子序数」，不一致直接构建失败。
//
// DO NOT EDIT BY HAND — edit scripts/build-elements.mjs and re-run
/** 单个亚层（n 主量子数、l 亚层符号、electrons 电子数）。 */
export interface ElectronSubshell {
  n: number;
  l: 's' | 'p' | 'd' | 'f';
  electrons: number;
}

export interface ElementInfo {
  symbol: string;
  number: number;
  nameZh: string;
  nameEn: string;
  atomicMass: number;
  cpkColor: string;
  radii: {
    metallic?: number;
    covalent?: number;
    ionic?: Record<string, number>;
  };
  kind: 'metal' | 'metalloid' | 'nonmetal' | 'noble-gas';
  /** 原始简写电子排布，例如 [Ne]3s1；数据缺失时为 undefined，不猜测填充。 */
  electronConfiguration?: string;
  /** 展开后的完整电子排布，按 n、l 排序，例如 1s2 2s2 2p6 3s1。 */
  electronConfigurationFull?: string;
  /** 各电子层电子数，从 K 层开始，例如 [2, 8, 1]。 */
  electronShells?: number[];
  /** 亚层明细，供轨道排布图使用。 */
  electronSubshells?: ElectronSubshell[];
  /** 原始数据对超重元素的标注：calculated / predicted；常规元素为 undefined。 */
  electronConfigurationNote?: string;
  /** 电负性（Pauling 标度）。 */
  electronegativity?: number;
  /** 第一电离能，单位 eV。 */
  ionizationEnergy?: number;
  /** 电子亲和能，单位 eV。 */
  electronAffinity?: number;
  /** 常见氧化态。 */
  oxidationStates?: number[];
  /** 熔点，单位 K（原始数据单位，展示时换算为摄氏度）。 */
  meltingPoint?: number;
  /** 沸点，单位 K（原始数据单位，展示时换算为摄氏度）。 */
  boilingPoint?: number;
  /** 密度，单位 g/cm3。 */
  density?: number;
  preferredLattice?: string;
  referenceLattice?: { a: number; c?: number; source: string };
}
export const elements: Record<string, ElementInfo> = {
  "H": {
    "symbol": "H",
    "number": 1,
    "nameEn": "Hydrogen",
    "nameZh": "氢",
    "atomicMass": 1.008,
    "cpkColor": "#FFFFFF",
    "radii": {
      "metallic": 1.2
    },
    "kind": "nonmetal",
    "electronConfiguration": "1s1",
    "electronConfigurationFull": "1s1",
    "electronShells": [
      1
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 1
      }
    ],
    "electronegativity": 2.2,
    "ionizationEnergy": 13.598,
    "electronAffinity": 0.754,
    "oxidationStates": [
      1,
      -1
    ],
    "meltingPoint": 13.81,
    "boilingPoint": 20.28,
    "density": 0.00008988
  },
  "He": {
    "symbol": "He",
    "number": 2,
    "nameEn": "Helium",
    "nameZh": "氦",
    "atomicMass": 4.0026,
    "cpkColor": "#D9FFFF",
    "radii": {
      "metallic": 1.4
    },
    "kind": "noble-gas",
    "electronConfiguration": "1s2",
    "electronConfigurationFull": "1s2",
    "electronShells": [
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      }
    ],
    "ionizationEnergy": 24.587,
    "oxidationStates": [
      0
    ],
    "meltingPoint": 0.95,
    "boilingPoint": 4.22,
    "density": 0.0001785
  },
  "Li": {
    "symbol": "Li",
    "number": 3,
    "nameEn": "Lithium",
    "nameZh": "锂",
    "atomicMass": 7,
    "cpkColor": "#CC80FF",
    "radii": {
      "metallic": 1.82
    },
    "kind": "metal",
    "electronConfiguration": "[He]2s1",
    "electronConfigurationFull": "1s2 2s1",
    "electronShells": [
      2,
      1
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 1
      }
    ],
    "electronegativity": 0.98,
    "ionizationEnergy": 5.392,
    "electronAffinity": 0.618,
    "oxidationStates": [
      1
    ],
    "meltingPoint": 453.65,
    "boilingPoint": 1615,
    "density": 0.534
  },
  "Be": {
    "symbol": "Be",
    "number": 4,
    "nameEn": "Beryllium",
    "nameZh": "铍",
    "atomicMass": 9.012183,
    "cpkColor": "#C2FF00",
    "radii": {
      "metallic": 1.53
    },
    "kind": "metal",
    "electronConfiguration": "[He]2s2",
    "electronConfigurationFull": "1s2 2s2",
    "electronShells": [
      2,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 1.57,
    "ionizationEnergy": 9.323,
    "oxidationStates": [
      2
    ],
    "meltingPoint": 1560,
    "boilingPoint": 2744,
    "density": 1.85
  },
  "B": {
    "symbol": "B",
    "number": 5,
    "nameEn": "Boron",
    "nameZh": "硼",
    "atomicMass": 10.81,
    "cpkColor": "#FFB5B5",
    "radii": {
      "metallic": 1.92
    },
    "kind": "metalloid",
    "electronConfiguration": "[He]2s2 2p1",
    "electronConfigurationFull": "1s2 2s2 2p1",
    "electronShells": [
      2,
      3
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 1
      }
    ],
    "electronegativity": 2.04,
    "ionizationEnergy": 8.298,
    "electronAffinity": 0.277,
    "oxidationStates": [
      3
    ],
    "meltingPoint": 2348,
    "boilingPoint": 4273,
    "density": 2.37
  },
  "C": {
    "symbol": "C",
    "number": 6,
    "nameEn": "Carbon",
    "nameZh": "碳",
    "atomicMass": 12.011,
    "cpkColor": "#909090",
    "radii": {
      "metallic": 1.7
    },
    "kind": "nonmetal",
    "electronConfiguration": "[He]2s2 2p2",
    "electronConfigurationFull": "1s2 2s2 2p2",
    "electronShells": [
      2,
      4
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 2
      }
    ],
    "electronegativity": 2.55,
    "ionizationEnergy": 11.26,
    "electronAffinity": 1.263,
    "oxidationStates": [
      4,
      2,
      -4
    ],
    "meltingPoint": 3823,
    "boilingPoint": 4098,
    "density": 2.267
  },
  "N": {
    "symbol": "N",
    "number": 7,
    "nameEn": "Nitrogen",
    "nameZh": "氮",
    "atomicMass": 14.007,
    "cpkColor": "#3050F8",
    "radii": {
      "metallic": 1.55
    },
    "kind": "nonmetal",
    "electronConfiguration": "[He]2s2 2p3",
    "electronConfigurationFull": "1s2 2s2 2p3",
    "electronShells": [
      2,
      5
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 3
      }
    ],
    "electronegativity": 3.04,
    "ionizationEnergy": 14.534,
    "oxidationStates": [
      5,
      4,
      3,
      2,
      1,
      -1,
      -2,
      -3
    ],
    "meltingPoint": 63.15,
    "boilingPoint": 77.36,
    "density": 0.0012506
  },
  "O": {
    "symbol": "O",
    "number": 8,
    "nameEn": "Oxygen",
    "nameZh": "氧",
    "atomicMass": 15.999,
    "cpkColor": "#FF0D0D",
    "radii": {
      "metallic": 1.52
    },
    "kind": "nonmetal",
    "electronConfiguration": "[He]2s2 2p4",
    "electronConfigurationFull": "1s2 2s2 2p4",
    "electronShells": [
      2,
      6
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 4
      }
    ],
    "electronegativity": 3.44,
    "ionizationEnergy": 13.618,
    "electronAffinity": 1.461,
    "oxidationStates": [
      -2
    ],
    "meltingPoint": 54.36,
    "boilingPoint": 90.2,
    "density": 0.001429
  },
  "F": {
    "symbol": "F",
    "number": 9,
    "nameEn": "Fluorine",
    "nameZh": "氟",
    "atomicMass": 18.99840316,
    "cpkColor": "#90E050",
    "radii": {
      "metallic": 1.35
    },
    "kind": "nonmetal",
    "electronConfiguration": "[He]2s2 2p5",
    "electronConfigurationFull": "1s2 2s2 2p5",
    "electronShells": [
      2,
      7
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 5
      }
    ],
    "electronegativity": 3.98,
    "ionizationEnergy": 17.423,
    "electronAffinity": 3.339,
    "oxidationStates": [
      -1
    ],
    "meltingPoint": 53.53,
    "boilingPoint": 85.03,
    "density": 0.001696
  },
  "Ne": {
    "symbol": "Ne",
    "number": 10,
    "nameEn": "Neon",
    "nameZh": "氖",
    "atomicMass": 20.18,
    "cpkColor": "#B3E3F5",
    "radii": {
      "metallic": 1.54
    },
    "kind": "noble-gas",
    "electronConfiguration": "[He]2s2 2p6",
    "electronConfigurationFull": "1s2 2s2 2p6",
    "electronShells": [
      2,
      8
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      }
    ],
    "ionizationEnergy": 21.565,
    "oxidationStates": [
      0
    ],
    "meltingPoint": 24.56,
    "boilingPoint": 27.07,
    "density": 0.0008999
  },
  "Na": {
    "symbol": "Na",
    "number": 11,
    "nameEn": "Sodium",
    "nameZh": "钠",
    "atomicMass": 22.9897693,
    "cpkColor": "#AB5CF2",
    "radii": {
      "metallic": 2.27
    },
    "kind": "metal",
    "electronConfiguration": "[Ne]3s1",
    "electronConfigurationFull": "1s2 2s2 2p6 3s1",
    "electronShells": [
      2,
      8,
      1
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 1
      }
    ],
    "electronegativity": 0.93,
    "ionizationEnergy": 5.139,
    "electronAffinity": 0.548,
    "oxidationStates": [
      1
    ],
    "meltingPoint": 370.95,
    "boilingPoint": 1156,
    "density": 0.97
  },
  "Mg": {
    "symbol": "Mg",
    "number": 12,
    "nameEn": "Magnesium",
    "nameZh": "镁",
    "atomicMass": 24.305,
    "cpkColor": "#8AFF00",
    "radii": {
      "metallic": 1.73
    },
    "kind": "metal",
    "electronConfiguration": "[Ne]3s2",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2",
    "electronShells": [
      2,
      8,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 1.31,
    "ionizationEnergy": 7.646,
    "oxidationStates": [
      2
    ],
    "meltingPoint": 923,
    "boilingPoint": 1363,
    "density": 1.74
  },
  "Al": {
    "symbol": "Al",
    "number": 13,
    "nameEn": "Aluminum",
    "nameZh": "铝",
    "atomicMass": 26.981538,
    "cpkColor": "#BFA6A6",
    "radii": {
      "metallic": 1.84
    },
    "kind": "metal",
    "electronConfiguration": "[Ne]3s2 3p1",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p1",
    "electronShells": [
      2,
      8,
      3
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 1
      }
    ],
    "electronegativity": 1.61,
    "ionizationEnergy": 5.986,
    "electronAffinity": 0.441,
    "oxidationStates": [
      3
    ],
    "meltingPoint": 933.437,
    "boilingPoint": 2792,
    "density": 2.7
  },
  "Si": {
    "symbol": "Si",
    "number": 14,
    "nameEn": "Silicon",
    "nameZh": "硅",
    "atomicMass": 28.085,
    "cpkColor": "#F0C8A0",
    "radii": {
      "metallic": 2.1
    },
    "kind": "metalloid",
    "electronConfiguration": "[Ne]3s2 3p2",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p2",
    "electronShells": [
      2,
      8,
      4
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 2
      }
    ],
    "electronegativity": 1.9,
    "ionizationEnergy": 8.152,
    "electronAffinity": 1.385,
    "oxidationStates": [
      4,
      2,
      -4
    ],
    "meltingPoint": 1687,
    "boilingPoint": 3538,
    "density": 2.3296
  },
  "P": {
    "symbol": "P",
    "number": 15,
    "nameEn": "Phosphorus",
    "nameZh": "磷",
    "atomicMass": 30.973762,
    "cpkColor": "#FF8000",
    "radii": {
      "metallic": 1.8
    },
    "kind": "nonmetal",
    "electronConfiguration": "[Ne]3s2 3p3",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p3",
    "electronShells": [
      2,
      8,
      5
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 3
      }
    ],
    "electronegativity": 2.19,
    "ionizationEnergy": 10.487,
    "electronAffinity": 0.746,
    "oxidationStates": [
      5,
      3,
      -3
    ],
    "meltingPoint": 317.3,
    "boilingPoint": 553.65,
    "density": 1.82
  },
  "S": {
    "symbol": "S",
    "number": 16,
    "nameEn": "Sulfur",
    "nameZh": "硫",
    "atomicMass": 32.07,
    "cpkColor": "#FFFF30",
    "radii": {
      "metallic": 1.8
    },
    "kind": "nonmetal",
    "electronConfiguration": "[Ne]3s2 3p4",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p4",
    "electronShells": [
      2,
      8,
      6
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 4
      }
    ],
    "electronegativity": 2.58,
    "ionizationEnergy": 10.36,
    "electronAffinity": 2.077,
    "oxidationStates": [
      6,
      4,
      -2
    ],
    "meltingPoint": 388.36,
    "boilingPoint": 717.75,
    "density": 2.067
  },
  "Cl": {
    "symbol": "Cl",
    "number": 17,
    "nameEn": "Chlorine",
    "nameZh": "氯",
    "atomicMass": 35.45,
    "cpkColor": "#1FF01F",
    "radii": {
      "metallic": 1.75
    },
    "kind": "nonmetal",
    "electronConfiguration": "[Ne]3s2 3p5",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p5",
    "electronShells": [
      2,
      8,
      7
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 5
      }
    ],
    "electronegativity": 3.16,
    "ionizationEnergy": 12.968,
    "electronAffinity": 3.617,
    "oxidationStates": [
      7,
      5,
      1,
      -1
    ],
    "meltingPoint": 171.65,
    "boilingPoint": 239.11,
    "density": 0.003214
  },
  "Ar": {
    "symbol": "Ar",
    "number": 18,
    "nameEn": "Argon",
    "nameZh": "氩",
    "atomicMass": 39.9,
    "cpkColor": "#80D1E3",
    "radii": {
      "metallic": 1.88
    },
    "kind": "noble-gas",
    "electronConfiguration": "[Ne]3s2 3p6",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6",
    "electronShells": [
      2,
      8,
      8
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      }
    ],
    "ionizationEnergy": 15.76,
    "oxidationStates": [
      0
    ],
    "meltingPoint": 83.8,
    "boilingPoint": 87.3,
    "density": 0.0017837
  },
  "K": {
    "symbol": "K",
    "number": 19,
    "nameEn": "Potassium",
    "nameZh": "钾",
    "atomicMass": 39.0983,
    "cpkColor": "#8F40D4",
    "radii": {
      "metallic": 2.75
    },
    "kind": "metal",
    "electronConfiguration": "[Ar]4s1",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 4s1",
    "electronShells": [
      2,
      8,
      8,
      1
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 1
      }
    ],
    "electronegativity": 0.82,
    "ionizationEnergy": 4.341,
    "electronAffinity": 0.501,
    "oxidationStates": [
      1
    ],
    "meltingPoint": 336.53,
    "boilingPoint": 1032,
    "density": 0.89
  },
  "Ca": {
    "symbol": "Ca",
    "number": 20,
    "nameEn": "Calcium",
    "nameZh": "钙",
    "atomicMass": 40.08,
    "cpkColor": "#3DFF00",
    "radii": {
      "metallic": 2.31
    },
    "kind": "metal",
    "electronConfiguration": "[Ar]4s2",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 4s2",
    "electronShells": [
      2,
      8,
      8,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 1,
    "ionizationEnergy": 6.113,
    "oxidationStates": [
      2
    ],
    "meltingPoint": 1115,
    "boilingPoint": 1757,
    "density": 1.54
  },
  "Sc": {
    "symbol": "Sc",
    "number": 21,
    "nameEn": "Scandium",
    "nameZh": "钪",
    "atomicMass": 44.95591,
    "cpkColor": "#E6E6E6",
    "radii": {
      "metallic": 2.11
    },
    "kind": "metal",
    "electronConfiguration": "[Ar]4s2 3d1",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d1 4s2",
    "electronShells": [
      2,
      8,
      9,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 1
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 1.36,
    "ionizationEnergy": 6.561,
    "electronAffinity": 0.188,
    "oxidationStates": [
      3
    ],
    "meltingPoint": 1814,
    "boilingPoint": 3109,
    "density": 2.99
  },
  "Ti": {
    "symbol": "Ti",
    "number": 22,
    "nameEn": "Titanium",
    "nameZh": "钛",
    "atomicMass": 47.867,
    "cpkColor": "#BFC2C7",
    "radii": {
      "metallic": 1.87
    },
    "kind": "metal",
    "electronConfiguration": "[Ar]4s2 3d2",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d2 4s2",
    "electronShells": [
      2,
      8,
      10,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 1.54,
    "ionizationEnergy": 6.828,
    "electronAffinity": 0.079,
    "oxidationStates": [
      4,
      3,
      2
    ],
    "meltingPoint": 1941,
    "boilingPoint": 3560,
    "density": 4.5
  },
  "V": {
    "symbol": "V",
    "number": 23,
    "nameEn": "Vanadium",
    "nameZh": "钒",
    "atomicMass": 50.9415,
    "cpkColor": "#A6A6AB",
    "radii": {
      "metallic": 1.79
    },
    "kind": "metal",
    "electronConfiguration": "[Ar]4s2 3d3",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d3 4s2",
    "electronShells": [
      2,
      8,
      11,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 3
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 1.63,
    "ionizationEnergy": 6.746,
    "electronAffinity": 0.525,
    "oxidationStates": [
      5,
      4,
      3,
      2
    ],
    "meltingPoint": 2183,
    "boilingPoint": 3680,
    "density": 6
  },
  "Cr": {
    "symbol": "Cr",
    "number": 24,
    "nameEn": "Chromium",
    "nameZh": "铬",
    "atomicMass": 51.996,
    "cpkColor": "#8A99C7",
    "radii": {
      "metallic": 1.89
    },
    "kind": "metal",
    "electronConfiguration": "[Ar]3d5 4s1",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d5 4s1",
    "electronShells": [
      2,
      8,
      13,
      1
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 5
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 1
      }
    ],
    "electronegativity": 1.66,
    "ionizationEnergy": 6.767,
    "electronAffinity": 0.666,
    "oxidationStates": [
      6,
      3,
      2
    ],
    "meltingPoint": 2180,
    "boilingPoint": 2944,
    "density": 7.15
  },
  "Mn": {
    "symbol": "Mn",
    "number": 25,
    "nameEn": "Manganese",
    "nameZh": "锰",
    "atomicMass": 54.93804,
    "cpkColor": "#9C7AC7",
    "radii": {
      "metallic": 1.97
    },
    "kind": "metal",
    "electronConfiguration": "[Ar]4s2 3d5",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d5 4s2",
    "electronShells": [
      2,
      8,
      13,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 5
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 1.55,
    "ionizationEnergy": 7.434,
    "oxidationStates": [
      7,
      4,
      3,
      2
    ],
    "meltingPoint": 1519,
    "boilingPoint": 2334,
    "density": 7.3
  },
  "Fe": {
    "symbol": "Fe",
    "number": 26,
    "nameEn": "Iron",
    "nameZh": "铁",
    "atomicMass": 55.84,
    "cpkColor": "#E06633",
    "radii": {
      "metallic": 1.94
    },
    "kind": "metal",
    "electronConfiguration": "[Ar]4s2 3d6",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d6 4s2",
    "electronShells": [
      2,
      8,
      14,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 1.83,
    "ionizationEnergy": 7.902,
    "electronAffinity": 0.163,
    "oxidationStates": [
      3,
      2
    ],
    "meltingPoint": 1811,
    "boilingPoint": 3134,
    "density": 7.874
  },
  "Co": {
    "symbol": "Co",
    "number": 27,
    "nameEn": "Cobalt",
    "nameZh": "钴",
    "atomicMass": 58.93319,
    "cpkColor": "#F090A0",
    "radii": {
      "metallic": 1.92
    },
    "kind": "metal",
    "electronConfiguration": "[Ar]4s2 3d7",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d7 4s2",
    "electronShells": [
      2,
      8,
      15,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 7
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 1.88,
    "ionizationEnergy": 7.881,
    "electronAffinity": 0.661,
    "oxidationStates": [
      3,
      2
    ],
    "meltingPoint": 1768,
    "boilingPoint": 3200,
    "density": 8.86
  },
  "Ni": {
    "symbol": "Ni",
    "number": 28,
    "nameEn": "Nickel",
    "nameZh": "镍",
    "atomicMass": 58.693,
    "cpkColor": "#50D050",
    "radii": {
      "metallic": 1.63
    },
    "kind": "metal",
    "electronConfiguration": "[Ar]4s2 3d8",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d8 4s2",
    "electronShells": [
      2,
      8,
      16,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 8
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 1.91,
    "ionizationEnergy": 7.64,
    "electronAffinity": 1.156,
    "oxidationStates": [
      3,
      2
    ],
    "meltingPoint": 1728,
    "boilingPoint": 3186,
    "density": 8.912
  },
  "Cu": {
    "symbol": "Cu",
    "number": 29,
    "nameEn": "Copper",
    "nameZh": "铜",
    "atomicMass": 63.55,
    "cpkColor": "#C88033",
    "radii": {
      "metallic": 1.4
    },
    "kind": "metal",
    "electronConfiguration": "[Ar]4s1 3d10",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s1",
    "electronShells": [
      2,
      8,
      18,
      1
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 1
      }
    ],
    "electronegativity": 1.9,
    "ionizationEnergy": 7.726,
    "electronAffinity": 1.228,
    "oxidationStates": [
      2,
      1
    ],
    "meltingPoint": 1357.77,
    "boilingPoint": 2835,
    "density": 8.933
  },
  "Zn": {
    "symbol": "Zn",
    "number": 30,
    "nameEn": "Zinc",
    "nameZh": "锌",
    "atomicMass": 65.4,
    "cpkColor": "#7D80B0",
    "radii": {
      "metallic": 1.39
    },
    "kind": "metal",
    "electronConfiguration": "[Ar]4s2 3d10",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2",
    "electronShells": [
      2,
      8,
      18,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 1.65,
    "ionizationEnergy": 9.394,
    "oxidationStates": [
      2
    ],
    "meltingPoint": 692.68,
    "boilingPoint": 1180,
    "density": 7.134
  },
  "Ga": {
    "symbol": "Ga",
    "number": 31,
    "nameEn": "Gallium",
    "nameZh": "镓",
    "atomicMass": 69.723,
    "cpkColor": "#C28F8F",
    "radii": {
      "metallic": 1.87
    },
    "kind": "metal",
    "electronConfiguration": "[Ar]4s2 3d10 4p1",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p1",
    "electronShells": [
      2,
      8,
      18,
      3
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 1
      }
    ],
    "electronegativity": 1.81,
    "ionizationEnergy": 5.999,
    "electronAffinity": 0.3,
    "oxidationStates": [
      3
    ],
    "meltingPoint": 302.91,
    "boilingPoint": 2477,
    "density": 5.91
  },
  "Ge": {
    "symbol": "Ge",
    "number": 32,
    "nameEn": "Germanium",
    "nameZh": "锗",
    "atomicMass": 72.63,
    "cpkColor": "#668F8F",
    "radii": {
      "metallic": 2.11
    },
    "kind": "metalloid",
    "electronConfiguration": "[Ar]4s2 3d10 4p2",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p2",
    "electronShells": [
      2,
      8,
      18,
      4
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 2
      }
    ],
    "electronegativity": 2.01,
    "ionizationEnergy": 7.9,
    "electronAffinity": 1.35,
    "oxidationStates": [
      4,
      2
    ],
    "meltingPoint": 1211.4,
    "boilingPoint": 3106,
    "density": 5.323
  },
  "As": {
    "symbol": "As",
    "number": 33,
    "nameEn": "Arsenic",
    "nameZh": "砷",
    "atomicMass": 74.92159,
    "cpkColor": "#BD80E3",
    "radii": {
      "metallic": 1.85
    },
    "kind": "metalloid",
    "electronConfiguration": "[Ar]4s2 3d10 4p3",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p3",
    "electronShells": [
      2,
      8,
      18,
      5
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 3
      }
    ],
    "electronegativity": 2.18,
    "ionizationEnergy": 9.815,
    "electronAffinity": 0.81,
    "oxidationStates": [
      5,
      3,
      -3
    ],
    "meltingPoint": 1090,
    "boilingPoint": 887,
    "density": 5.776
  },
  "Se": {
    "symbol": "Se",
    "number": 34,
    "nameEn": "Selenium",
    "nameZh": "硒",
    "atomicMass": 78.97,
    "cpkColor": "#FFA100",
    "radii": {
      "metallic": 1.9
    },
    "kind": "nonmetal",
    "electronConfiguration": "[Ar]4s2 3d10 4p4",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p4",
    "electronShells": [
      2,
      8,
      18,
      6
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 4
      }
    ],
    "electronegativity": 2.55,
    "ionizationEnergy": 9.752,
    "electronAffinity": 2.021,
    "oxidationStates": [
      6,
      4,
      -2
    ],
    "meltingPoint": 493.65,
    "boilingPoint": 958,
    "density": 4.809
  },
  "Br": {
    "symbol": "Br",
    "number": 35,
    "nameEn": "Bromine",
    "nameZh": "溴",
    "atomicMass": 79.9,
    "cpkColor": "#A62929",
    "radii": {
      "metallic": 1.83
    },
    "kind": "nonmetal",
    "electronConfiguration": "[Ar]4s2 3d10 4p5",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p5",
    "electronShells": [
      2,
      8,
      18,
      7
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 5
      }
    ],
    "electronegativity": 2.96,
    "ionizationEnergy": 11.814,
    "electronAffinity": 3.365,
    "oxidationStates": [
      5,
      1,
      -1
    ],
    "meltingPoint": 265.95,
    "boilingPoint": 331.95,
    "density": 3.11
  },
  "Kr": {
    "symbol": "Kr",
    "number": 36,
    "nameEn": "Krypton",
    "nameZh": "氪",
    "atomicMass": 83.8,
    "cpkColor": "#5CB8D1",
    "radii": {
      "metallic": 2.02
    },
    "kind": "noble-gas",
    "electronConfiguration": "[Ar]4s2 3d10 4p6",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6",
    "electronShells": [
      2,
      8,
      18,
      8
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      }
    ],
    "electronegativity": 3,
    "ionizationEnergy": 14,
    "oxidationStates": [
      0
    ],
    "meltingPoint": 115.79,
    "boilingPoint": 119.93,
    "density": 0.003733
  },
  "Rb": {
    "symbol": "Rb",
    "number": 37,
    "nameEn": "Rubidium",
    "nameZh": "铷",
    "atomicMass": 85.468,
    "cpkColor": "#702EB0",
    "radii": {
      "metallic": 3.03
    },
    "kind": "metal",
    "electronConfiguration": "[Kr]5s1",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 5s1",
    "electronShells": [
      2,
      8,
      18,
      8,
      1
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 1
      }
    ],
    "electronegativity": 0.82,
    "ionizationEnergy": 4.177,
    "electronAffinity": 0.468,
    "oxidationStates": [
      1
    ],
    "meltingPoint": 312.46,
    "boilingPoint": 961,
    "density": 1.53
  },
  "Sr": {
    "symbol": "Sr",
    "number": 38,
    "nameEn": "Strontium",
    "nameZh": "锶",
    "atomicMass": 87.62,
    "cpkColor": "#00FF00",
    "radii": {
      "metallic": 2.49
    },
    "kind": "metal",
    "electronConfiguration": "[Kr]5s2",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 5s2",
    "electronShells": [
      2,
      8,
      18,
      8,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 0.95,
    "ionizationEnergy": 5.695,
    "oxidationStates": [
      2
    ],
    "meltingPoint": 1050,
    "boilingPoint": 1655,
    "density": 2.64
  },
  "Y": {
    "symbol": "Y",
    "number": 39,
    "nameEn": "Yttrium",
    "nameZh": "钇",
    "atomicMass": 88.90584,
    "cpkColor": "#94FFFF",
    "radii": {
      "metallic": 2.19
    },
    "kind": "metal",
    "electronConfiguration": "[Kr]5s2 4d1",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d1 5s2",
    "electronShells": [
      2,
      8,
      18,
      9,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 1
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 1.22,
    "ionizationEnergy": 6.217,
    "electronAffinity": 0.307,
    "oxidationStates": [
      3
    ],
    "meltingPoint": 1795,
    "boilingPoint": 3618,
    "density": 4.47
  },
  "Zr": {
    "symbol": "Zr",
    "number": 40,
    "nameEn": "Zirconium",
    "nameZh": "锆",
    "atomicMass": 91.22,
    "cpkColor": "#94E0E0",
    "radii": {
      "metallic": 1.86
    },
    "kind": "metal",
    "electronConfiguration": "[Kr]5s2 4d2",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d2 5s2",
    "electronShells": [
      2,
      8,
      18,
      10,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 1.33,
    "ionizationEnergy": 6.634,
    "electronAffinity": 0.426,
    "oxidationStates": [
      4
    ],
    "meltingPoint": 2128,
    "boilingPoint": 4682,
    "density": 6.52
  },
  "Nb": {
    "symbol": "Nb",
    "number": 41,
    "nameEn": "Niobium",
    "nameZh": "铌",
    "atomicMass": 92.90637,
    "cpkColor": "#73C2C9",
    "radii": {
      "metallic": 2.07
    },
    "kind": "metal",
    "electronConfiguration": "[Kr]5s1 4d4",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d4 5s1",
    "electronShells": [
      2,
      8,
      18,
      12,
      1
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 4
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 1
      }
    ],
    "electronegativity": 1.6,
    "ionizationEnergy": 6.759,
    "electronAffinity": 0.893,
    "oxidationStates": [
      5,
      3
    ],
    "meltingPoint": 2750,
    "boilingPoint": 5017,
    "density": 8.57
  },
  "Mo": {
    "symbol": "Mo",
    "number": 42,
    "nameEn": "Molybdenum",
    "nameZh": "钼",
    "atomicMass": 95.95,
    "cpkColor": "#54B5B5",
    "radii": {
      "metallic": 2.09
    },
    "kind": "metal",
    "electronConfiguration": "[Kr]5s1 4d5",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d5 5s1",
    "electronShells": [
      2,
      8,
      18,
      13,
      1
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 5
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 1
      }
    ],
    "electronegativity": 2.16,
    "ionizationEnergy": 7.092,
    "electronAffinity": 0.746,
    "oxidationStates": [
      6
    ],
    "meltingPoint": 2896,
    "boilingPoint": 4912,
    "density": 10.2
  },
  "Tc": {
    "symbol": "Tc",
    "number": 43,
    "nameEn": "Technetium",
    "nameZh": "锝",
    "atomicMass": 96.90636,
    "cpkColor": "#3B9E9E",
    "radii": {
      "metallic": 2.09
    },
    "kind": "metal",
    "electronConfiguration": "[Kr]5s2 4d5",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d5 5s2",
    "electronShells": [
      2,
      8,
      18,
      13,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 5
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 1.9,
    "ionizationEnergy": 7.28,
    "electronAffinity": 0.55,
    "oxidationStates": [
      7,
      6,
      4
    ],
    "meltingPoint": 2430,
    "boilingPoint": 4538,
    "density": 11
  },
  "Ru": {
    "symbol": "Ru",
    "number": 44,
    "nameEn": "Ruthenium",
    "nameZh": "钌",
    "atomicMass": 101.1,
    "cpkColor": "#248F8F",
    "radii": {
      "metallic": 2.07
    },
    "kind": "metal",
    "electronConfiguration": "[Kr]5s1 4d7",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d7 5s1",
    "electronShells": [
      2,
      8,
      18,
      15,
      1
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 7
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 1
      }
    ],
    "electronegativity": 2.2,
    "ionizationEnergy": 7.361,
    "electronAffinity": 1.05,
    "oxidationStates": [
      3
    ],
    "meltingPoint": 2607,
    "boilingPoint": 4423,
    "density": 12.1
  },
  "Rh": {
    "symbol": "Rh",
    "number": 45,
    "nameEn": "Rhodium",
    "nameZh": "铑",
    "atomicMass": 102.9055,
    "cpkColor": "#0A7D8C",
    "radii": {
      "metallic": 1.95
    },
    "kind": "metal",
    "electronConfiguration": "[Kr]5s1 4d8",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d8 5s1",
    "electronShells": [
      2,
      8,
      18,
      16,
      1
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 8
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 1
      }
    ],
    "electronegativity": 2.28,
    "ionizationEnergy": 7.459,
    "electronAffinity": 1.137,
    "oxidationStates": [
      3
    ],
    "meltingPoint": 2237,
    "boilingPoint": 3968,
    "density": 12.4
  },
  "Pd": {
    "symbol": "Pd",
    "number": 46,
    "nameEn": "Palladium",
    "nameZh": "钯",
    "atomicMass": 106.42,
    "cpkColor": "#006985",
    "radii": {
      "metallic": 2.02
    },
    "kind": "metal",
    "electronConfiguration": "[Kr]4d10",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10",
    "electronShells": [
      2,
      8,
      18,
      18
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      }
    ],
    "electronegativity": 2.2,
    "ionizationEnergy": 8.337,
    "electronAffinity": 0.557,
    "oxidationStates": [
      3,
      2
    ],
    "meltingPoint": 1828.05,
    "boilingPoint": 3236,
    "density": 12
  },
  "Ag": {
    "symbol": "Ag",
    "number": 47,
    "nameEn": "Silver",
    "nameZh": "银",
    "atomicMass": 107.868,
    "cpkColor": "#C0C0C0",
    "radii": {
      "metallic": 1.72
    },
    "kind": "metal",
    "electronConfiguration": "[Kr]5s1 4d10",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 5s1",
    "electronShells": [
      2,
      8,
      18,
      18,
      1
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 1
      }
    ],
    "electronegativity": 1.93,
    "ionizationEnergy": 7.576,
    "electronAffinity": 1.302,
    "oxidationStates": [
      1
    ],
    "meltingPoint": 1234.93,
    "boilingPoint": 2435,
    "density": 10.501
  },
  "Cd": {
    "symbol": "Cd",
    "number": 48,
    "nameEn": "Cadmium",
    "nameZh": "镉",
    "atomicMass": 112.41,
    "cpkColor": "#FFD98F",
    "radii": {
      "metallic": 1.58
    },
    "kind": "metal",
    "electronConfiguration": "[Kr]5s2 4d10",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 5s2",
    "electronShells": [
      2,
      8,
      18,
      18,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 1.69,
    "ionizationEnergy": 8.994,
    "oxidationStates": [
      2
    ],
    "meltingPoint": 594.22,
    "boilingPoint": 1040,
    "density": 8.69
  },
  "In": {
    "symbol": "In",
    "number": 49,
    "nameEn": "Indium",
    "nameZh": "铟",
    "atomicMass": 114.818,
    "cpkColor": "#A67573",
    "radii": {
      "metallic": 1.93
    },
    "kind": "metal",
    "electronConfiguration": "[Kr]5s2 4d10 5p1",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 5s2 5p1",
    "electronShells": [
      2,
      8,
      18,
      18,
      3
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 1
      }
    ],
    "electronegativity": 1.78,
    "ionizationEnergy": 5.786,
    "electronAffinity": 0.3,
    "oxidationStates": [
      3
    ],
    "meltingPoint": 429.75,
    "boilingPoint": 2345,
    "density": 7.31
  },
  "Sn": {
    "symbol": "Sn",
    "number": 50,
    "nameEn": "Tin",
    "nameZh": "锡",
    "atomicMass": 118.71,
    "cpkColor": "#668080",
    "radii": {
      "metallic": 2.17
    },
    "kind": "metal",
    "electronConfiguration": "[Kr]5s2 4d10 5p2",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 5s2 5p2",
    "electronShells": [
      2,
      8,
      18,
      18,
      4
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 2
      }
    ],
    "electronegativity": 1.96,
    "ionizationEnergy": 7.344,
    "electronAffinity": 1.2,
    "oxidationStates": [
      4,
      2
    ],
    "meltingPoint": 505.08,
    "boilingPoint": 2875,
    "density": 7.287
  },
  "Sb": {
    "symbol": "Sb",
    "number": 51,
    "nameEn": "Antimony",
    "nameZh": "锑",
    "atomicMass": 121.76,
    "cpkColor": "#9E63B5",
    "radii": {
      "metallic": 2.06
    },
    "kind": "metalloid",
    "electronConfiguration": "[Kr]5s2 4d10 5p3",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 5s2 5p3",
    "electronShells": [
      2,
      8,
      18,
      18,
      5
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 3
      }
    ],
    "electronegativity": 2.05,
    "ionizationEnergy": 8.64,
    "electronAffinity": 1.07,
    "oxidationStates": [
      5,
      3,
      -3
    ],
    "meltingPoint": 903.78,
    "boilingPoint": 1860,
    "density": 6.685
  },
  "Te": {
    "symbol": "Te",
    "number": 52,
    "nameEn": "Tellurium",
    "nameZh": "碲",
    "atomicMass": 127.6,
    "cpkColor": "#D47A00",
    "radii": {
      "metallic": 2.06
    },
    "kind": "metalloid",
    "electronConfiguration": "[Kr]5s2 4d10 5p4",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 5s2 5p4",
    "electronShells": [
      2,
      8,
      18,
      18,
      6
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 4
      }
    ],
    "electronegativity": 2.1,
    "ionizationEnergy": 9.01,
    "electronAffinity": 1.971,
    "oxidationStates": [
      6,
      4,
      -2
    ],
    "meltingPoint": 722.66,
    "boilingPoint": 1261,
    "density": 6.232
  },
  "I": {
    "symbol": "I",
    "number": 53,
    "nameEn": "Iodine",
    "nameZh": "碘",
    "atomicMass": 126.9045,
    "cpkColor": "#940094",
    "radii": {
      "metallic": 1.98
    },
    "kind": "nonmetal",
    "electronConfiguration": "[Kr]5s2 4d10 5p5",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 5s2 5p5",
    "electronShells": [
      2,
      8,
      18,
      18,
      7
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 5
      }
    ],
    "electronegativity": 2.66,
    "ionizationEnergy": 10.451,
    "electronAffinity": 3.059,
    "oxidationStates": [
      7,
      5,
      1,
      -1
    ],
    "meltingPoint": 386.85,
    "boilingPoint": 457.55,
    "density": 4.93
  },
  "Xe": {
    "symbol": "Xe",
    "number": 54,
    "nameEn": "Xenon",
    "nameZh": "氙",
    "atomicMass": 131.29,
    "cpkColor": "#429EB0",
    "radii": {
      "metallic": 2.16
    },
    "kind": "noble-gas",
    "electronConfiguration": "[Kr]5s2 4d10 5p6",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 5s2 5p6",
    "electronShells": [
      2,
      8,
      18,
      18,
      8
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      }
    ],
    "electronegativity": 2.6,
    "ionizationEnergy": 12.13,
    "oxidationStates": [
      0
    ],
    "meltingPoint": 161.36,
    "boilingPoint": 165.03,
    "density": 0.005887
  },
  "Cs": {
    "symbol": "Cs",
    "number": 55,
    "nameEn": "Cesium",
    "nameZh": "铯",
    "atomicMass": 132.905452,
    "cpkColor": "#57178F",
    "radii": {
      "metallic": 3.43
    },
    "kind": "metal",
    "electronConfiguration": "[Xe]6s1",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 5s2 5p6 6s1",
    "electronShells": [
      2,
      8,
      18,
      18,
      8,
      1
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 1
      }
    ],
    "electronegativity": 0.79,
    "ionizationEnergy": 3.894,
    "electronAffinity": 0.472,
    "oxidationStates": [
      1
    ],
    "meltingPoint": 301.59,
    "boilingPoint": 944,
    "density": 1.93
  },
  "Ba": {
    "symbol": "Ba",
    "number": 56,
    "nameEn": "Barium",
    "nameZh": "钡",
    "atomicMass": 137.33,
    "cpkColor": "#00C900",
    "radii": {
      "metallic": 2.68
    },
    "kind": "metal",
    "electronConfiguration": "[Xe]6s2",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 5s2 5p6 6s2",
    "electronShells": [
      2,
      8,
      18,
      18,
      8,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 0.89,
    "ionizationEnergy": 5.212,
    "oxidationStates": [
      2
    ],
    "meltingPoint": 1000,
    "boilingPoint": 2170,
    "density": 3.62
  },
  "La": {
    "symbol": "La",
    "number": 57,
    "nameEn": "Lanthanum",
    "nameZh": "镧",
    "atomicMass": 138.9055,
    "cpkColor": "#70D4FF",
    "radii": {
      "metallic": 2.4
    },
    "kind": "metal",
    "electronConfiguration": "[Xe]6s2 5d1",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 5s2 5p6 5d1 6s2",
    "electronShells": [
      2,
      8,
      18,
      18,
      9,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 1
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 1.1,
    "ionizationEnergy": 5.577,
    "electronAffinity": 0.5,
    "oxidationStates": [
      3
    ],
    "meltingPoint": 1191,
    "boilingPoint": 3737,
    "density": 6.15
  },
  "Ce": {
    "symbol": "Ce",
    "number": 58,
    "nameEn": "Cerium",
    "nameZh": "铈",
    "atomicMass": 140.116,
    "cpkColor": "#FFFFC7",
    "radii": {
      "metallic": 2.35
    },
    "kind": "metal",
    "electronConfiguration": "[Xe]6s2 4f1 5d1",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f1 5s2 5p6 5d1 6s2",
    "electronShells": [
      2,
      8,
      18,
      19,
      9,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 1
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 1
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 1.12,
    "ionizationEnergy": 5.539,
    "electronAffinity": 0.5,
    "oxidationStates": [
      4,
      3
    ],
    "meltingPoint": 1071,
    "boilingPoint": 3697,
    "density": 6.77
  },
  "Pr": {
    "symbol": "Pr",
    "number": 59,
    "nameEn": "Praseodymium",
    "nameZh": "镨",
    "atomicMass": 140.90766,
    "cpkColor": "#D9FFC7",
    "radii": {
      "metallic": 2.39
    },
    "kind": "metal",
    "electronConfiguration": "[Xe]6s2 4f3",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f3 5s2 5p6 6s2",
    "electronShells": [
      2,
      8,
      18,
      21,
      8,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 3
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 1.13,
    "ionizationEnergy": 5.464,
    "oxidationStates": [
      3
    ],
    "meltingPoint": 1204,
    "boilingPoint": 3793,
    "density": 6.77
  },
  "Nd": {
    "symbol": "Nd",
    "number": 60,
    "nameEn": "Neodymium",
    "nameZh": "钕",
    "atomicMass": 144.24,
    "cpkColor": "#C7FFC7",
    "radii": {
      "metallic": 2.29
    },
    "kind": "metal",
    "electronConfiguration": "[Xe]6s2 4f4",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f4 5s2 5p6 6s2",
    "electronShells": [
      2,
      8,
      18,
      22,
      8,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 4
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 1.14,
    "ionizationEnergy": 5.525,
    "oxidationStates": [
      3
    ],
    "meltingPoint": 1294,
    "boilingPoint": 3347,
    "density": 7.01
  },
  "Pm": {
    "symbol": "Pm",
    "number": 61,
    "nameEn": "Promethium",
    "nameZh": "钷",
    "atomicMass": 144.91276,
    "cpkColor": "#A3FFC7",
    "radii": {
      "metallic": 2.36
    },
    "kind": "metal",
    "electronConfiguration": "[Xe]6s2 4f5",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f5 5s2 5p6 6s2",
    "electronShells": [
      2,
      8,
      18,
      23,
      8,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 5
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      }
    ],
    "ionizationEnergy": 5.55,
    "oxidationStates": [
      3
    ],
    "meltingPoint": 1315,
    "boilingPoint": 3273,
    "density": 7.26
  },
  "Sm": {
    "symbol": "Sm",
    "number": 62,
    "nameEn": "Samarium",
    "nameZh": "钐",
    "atomicMass": 150.4,
    "cpkColor": "#8FFFC7",
    "radii": {
      "metallic": 2.29
    },
    "kind": "metal",
    "electronConfiguration": "[Xe]6s2 4f6",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f6 5s2 5p6 6s2",
    "electronShells": [
      2,
      8,
      18,
      24,
      8,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 1.17,
    "ionizationEnergy": 5.644,
    "oxidationStates": [
      3,
      2
    ],
    "meltingPoint": 1347,
    "boilingPoint": 2067,
    "density": 7.52
  },
  "Eu": {
    "symbol": "Eu",
    "number": 63,
    "nameEn": "Europium",
    "nameZh": "铕",
    "atomicMass": 151.964,
    "cpkColor": "#61FFC7",
    "radii": {
      "metallic": 2.33
    },
    "kind": "metal",
    "electronConfiguration": "[Xe]6s2 4f7",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f7 5s2 5p6 6s2",
    "electronShells": [
      2,
      8,
      18,
      25,
      8,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 7
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      }
    ],
    "ionizationEnergy": 5.67,
    "oxidationStates": [
      3,
      2
    ],
    "meltingPoint": 1095,
    "boilingPoint": 1802,
    "density": 5.24
  },
  "Gd": {
    "symbol": "Gd",
    "number": 64,
    "nameEn": "Gadolinium",
    "nameZh": "钆",
    "atomicMass": 157.25,
    "cpkColor": "#45FFC7",
    "radii": {
      "metallic": 2.37
    },
    "kind": "metal",
    "electronConfiguration": "[Xe]6s2 4f7 5d1",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f7 5s2 5p6 5d1 6s2",
    "electronShells": [
      2,
      8,
      18,
      25,
      9,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 7
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 1
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 1.2,
    "ionizationEnergy": 6.15,
    "oxidationStates": [
      3
    ],
    "meltingPoint": 1586,
    "boilingPoint": 3546,
    "density": 7.9
  },
  "Tb": {
    "symbol": "Tb",
    "number": 65,
    "nameEn": "Terbium",
    "nameZh": "铽",
    "atomicMass": 158.92535,
    "cpkColor": "#30FFC7",
    "radii": {
      "metallic": 2.21
    },
    "kind": "metal",
    "electronConfiguration": "[Xe]6s2 4f9",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f9 5s2 5p6 6s2",
    "electronShells": [
      2,
      8,
      18,
      27,
      8,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 9
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      }
    ],
    "ionizationEnergy": 5.864,
    "oxidationStates": [
      3
    ],
    "meltingPoint": 1629,
    "boilingPoint": 3503,
    "density": 8.23
  },
  "Dy": {
    "symbol": "Dy",
    "number": 66,
    "nameEn": "Dysprosium",
    "nameZh": "镝",
    "atomicMass": 162.5,
    "cpkColor": "#1FFFC7",
    "radii": {
      "metallic": 2.29
    },
    "kind": "metal",
    "electronConfiguration": "[Xe]6s2 4f10",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f10 5s2 5p6 6s2",
    "electronShells": [
      2,
      8,
      18,
      28,
      8,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 10
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 1.22,
    "ionizationEnergy": 5.939,
    "oxidationStates": [
      3
    ],
    "meltingPoint": 1685,
    "boilingPoint": 2840,
    "density": 8.55
  },
  "Ho": {
    "symbol": "Ho",
    "number": 67,
    "nameEn": "Holmium",
    "nameZh": "钬",
    "atomicMass": 164.93033,
    "cpkColor": "#00FF9C",
    "radii": {
      "metallic": 2.16
    },
    "kind": "metal",
    "electronConfiguration": "[Xe]6s2 4f11",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f11 5s2 5p6 6s2",
    "electronShells": [
      2,
      8,
      18,
      29,
      8,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 11
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 1.23,
    "ionizationEnergy": 6.022,
    "oxidationStates": [
      3
    ],
    "meltingPoint": 1747,
    "boilingPoint": 2973,
    "density": 8.8
  },
  "Er": {
    "symbol": "Er",
    "number": 68,
    "nameEn": "Erbium",
    "nameZh": "铒",
    "atomicMass": 167.26,
    "cpkColor": "#00E675",
    "radii": {
      "metallic": 2.35
    },
    "kind": "metal",
    "electronConfiguration": "[Xe]6s2 4f12",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f12 5s2 5p6 6s2",
    "electronShells": [
      2,
      8,
      18,
      30,
      8,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 12
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 1.24,
    "ionizationEnergy": 6.108,
    "oxidationStates": [
      3
    ],
    "meltingPoint": 1802,
    "boilingPoint": 3141,
    "density": 9.07
  },
  "Tm": {
    "symbol": "Tm",
    "number": 69,
    "nameEn": "Thulium",
    "nameZh": "铥",
    "atomicMass": 168.93422,
    "cpkColor": "#00D452",
    "radii": {
      "metallic": 2.27
    },
    "kind": "metal",
    "electronConfiguration": "[Xe]6s2 4f13",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f13 5s2 5p6 6s2",
    "electronShells": [
      2,
      8,
      18,
      31,
      8,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 13
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 1.25,
    "ionizationEnergy": 6.184,
    "oxidationStates": [
      3
    ],
    "meltingPoint": 1818,
    "boilingPoint": 2223,
    "density": 9.32
  },
  "Yb": {
    "symbol": "Yb",
    "number": 70,
    "nameEn": "Ytterbium",
    "nameZh": "镱",
    "atomicMass": 173.05,
    "cpkColor": "#00BF38",
    "radii": {
      "metallic": 2.42
    },
    "kind": "metal",
    "electronConfiguration": "[Xe]6s2 4f14",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 6s2",
    "electronShells": [
      2,
      8,
      18,
      32,
      8,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      }
    ],
    "ionizationEnergy": 6.254,
    "oxidationStates": [
      3,
      2
    ],
    "meltingPoint": 1092,
    "boilingPoint": 1469,
    "density": 6.9
  },
  "Lu": {
    "symbol": "Lu",
    "number": 71,
    "nameEn": "Lutetium",
    "nameZh": "镥",
    "atomicMass": 174.9667,
    "cpkColor": "#00AB24",
    "radii": {
      "metallic": 2.21
    },
    "kind": "metal",
    "electronConfiguration": "[Xe]6s2 4f14 5d1",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 5d1 6s2",
    "electronShells": [
      2,
      8,
      18,
      32,
      9,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 1
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 1.27,
    "ionizationEnergy": 5.426,
    "oxidationStates": [
      3
    ],
    "meltingPoint": 1936,
    "boilingPoint": 3675,
    "density": 9.84
  },
  "Hf": {
    "symbol": "Hf",
    "number": 72,
    "nameEn": "Hafnium",
    "nameZh": "铪",
    "atomicMass": 178.49,
    "cpkColor": "#4DC2FF",
    "radii": {
      "metallic": 2.12
    },
    "kind": "metal",
    "electronConfiguration": "[Xe]6s2 4f14 5d2",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 5d2 6s2",
    "electronShells": [
      2,
      8,
      18,
      32,
      10,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 2
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 1.3,
    "ionizationEnergy": 6.825,
    "oxidationStates": [
      4
    ],
    "meltingPoint": 2506,
    "boilingPoint": 4876,
    "density": 13.3
  },
  "Ta": {
    "symbol": "Ta",
    "number": 73,
    "nameEn": "Tantalum",
    "nameZh": "钽",
    "atomicMass": 180.9479,
    "cpkColor": "#4DA6FF",
    "radii": {
      "metallic": 2.17
    },
    "kind": "metal",
    "electronConfiguration": "[Xe]6s2 4f14 5d3",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 5d3 6s2",
    "electronShells": [
      2,
      8,
      18,
      32,
      11,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 3
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 1.5,
    "ionizationEnergy": 7.89,
    "electronAffinity": 0.322,
    "oxidationStates": [
      5
    ],
    "meltingPoint": 3290,
    "boilingPoint": 5731,
    "density": 16.4
  },
  "W": {
    "symbol": "W",
    "number": 74,
    "nameEn": "Tungsten",
    "nameZh": "钨",
    "atomicMass": 183.84,
    "cpkColor": "#2194D6",
    "radii": {
      "metallic": 2.1
    },
    "kind": "metal",
    "electronConfiguration": "[Xe]6s2 4f14 5d4",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 5d4 6s2",
    "electronShells": [
      2,
      8,
      18,
      32,
      12,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 4
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 2.36,
    "ionizationEnergy": 7.98,
    "electronAffinity": 0.815,
    "oxidationStates": [
      6
    ],
    "meltingPoint": 3695,
    "boilingPoint": 5828,
    "density": 19.3
  },
  "Re": {
    "symbol": "Re",
    "number": 75,
    "nameEn": "Rhenium",
    "nameZh": "铼",
    "atomicMass": 186.207,
    "cpkColor": "#267DAB",
    "radii": {
      "metallic": 2.17
    },
    "kind": "metal",
    "electronConfiguration": "[Xe]6s2 4f14 5d5",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 5d5 6s2",
    "electronShells": [
      2,
      8,
      18,
      32,
      13,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 5
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 1.9,
    "ionizationEnergy": 7.88,
    "electronAffinity": 0.15,
    "oxidationStates": [
      7,
      6,
      4
    ],
    "meltingPoint": 3459,
    "boilingPoint": 5869,
    "density": 20.8
  },
  "Os": {
    "symbol": "Os",
    "number": 76,
    "nameEn": "Osmium",
    "nameZh": "锇",
    "atomicMass": 190.2,
    "cpkColor": "#266696",
    "radii": {
      "metallic": 2.16
    },
    "kind": "metal",
    "electronConfiguration": "[Xe]6s2 4f14 5d6",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 5d6 6s2",
    "electronShells": [
      2,
      8,
      18,
      32,
      14,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 6
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 2.2,
    "ionizationEnergy": 8.7,
    "electronAffinity": 1.1,
    "oxidationStates": [
      4,
      3
    ],
    "meltingPoint": 3306,
    "boilingPoint": 5285,
    "density": 22.57
  },
  "Ir": {
    "symbol": "Ir",
    "number": 77,
    "nameEn": "Iridium",
    "nameZh": "铱",
    "atomicMass": 192.22,
    "cpkColor": "#175487",
    "radii": {
      "metallic": 2.02
    },
    "kind": "metal",
    "electronConfiguration": "[Xe]6s2 4f14 5d7",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 5d7 6s2",
    "electronShells": [
      2,
      8,
      18,
      32,
      15,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 7
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 2.2,
    "ionizationEnergy": 9.1,
    "electronAffinity": 1.565,
    "oxidationStates": [
      4,
      3
    ],
    "meltingPoint": 2719,
    "boilingPoint": 4701,
    "density": 22.42
  },
  "Pt": {
    "symbol": "Pt",
    "number": 78,
    "nameEn": "Platinum",
    "nameZh": "铂",
    "atomicMass": 195.08,
    "cpkColor": "#D0D0E0",
    "radii": {
      "metallic": 2.09
    },
    "kind": "metal",
    "electronConfiguration": "[Xe]6s1 4f14 5d9",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 5d9 6s1",
    "electronShells": [
      2,
      8,
      18,
      32,
      17,
      1
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 9
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 1
      }
    ],
    "electronegativity": 2.28,
    "ionizationEnergy": 9,
    "electronAffinity": 2.128,
    "oxidationStates": [
      4,
      2
    ],
    "meltingPoint": 2041.55,
    "boilingPoint": 4098,
    "density": 21.46
  },
  "Au": {
    "symbol": "Au",
    "number": 79,
    "nameEn": "Gold",
    "nameZh": "金",
    "atomicMass": 196.96657,
    "cpkColor": "#FFD123",
    "radii": {
      "metallic": 1.66
    },
    "kind": "metal",
    "electronConfiguration": "[Xe]6s1 4f14 5d10",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 5d10 6s1",
    "electronShells": [
      2,
      8,
      18,
      32,
      18,
      1
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 1
      }
    ],
    "electronegativity": 2.54,
    "ionizationEnergy": 9.226,
    "electronAffinity": 2.309,
    "oxidationStates": [
      3,
      1
    ],
    "meltingPoint": 1337.33,
    "boilingPoint": 3129,
    "density": 19.282
  },
  "Hg": {
    "symbol": "Hg",
    "number": 80,
    "nameEn": "Mercury",
    "nameZh": "汞",
    "atomicMass": 200.59,
    "cpkColor": "#B8B8D0",
    "radii": {
      "metallic": 2.09
    },
    "kind": "metal",
    "electronConfiguration": "[Xe]6s2 4f14 5d10",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 5d10 6s2",
    "electronShells": [
      2,
      8,
      18,
      32,
      18,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 2,
    "ionizationEnergy": 10.438,
    "oxidationStates": [
      2,
      1
    ],
    "meltingPoint": 234.32,
    "boilingPoint": 629.88,
    "density": 13.5336
  },
  "Tl": {
    "symbol": "Tl",
    "number": 81,
    "nameEn": "Thallium",
    "nameZh": "铊",
    "atomicMass": 204.383,
    "cpkColor": "#A6544D",
    "radii": {
      "metallic": 1.96
    },
    "kind": "metal",
    "electronConfiguration": "[Xe]6s2 4f14 5d10 6p1",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 5d10 6s2 6p1",
    "electronShells": [
      2,
      8,
      18,
      32,
      18,
      3
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 6,
        "l": "p",
        "electrons": 1
      }
    ],
    "electronegativity": 1.62,
    "ionizationEnergy": 6.108,
    "electronAffinity": 0.2,
    "oxidationStates": [
      3,
      1
    ],
    "meltingPoint": 577,
    "boilingPoint": 1746,
    "density": 11.8
  },
  "Pb": {
    "symbol": "Pb",
    "number": 82,
    "nameEn": "Lead",
    "nameZh": "铅",
    "atomicMass": 207,
    "cpkColor": "#575961",
    "radii": {
      "metallic": 2.02
    },
    "kind": "metal",
    "electronConfiguration": "[Xe]6s2 4f14 5d10 6p2",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 5d10 6s2 6p2",
    "electronShells": [
      2,
      8,
      18,
      32,
      18,
      4
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 6,
        "l": "p",
        "electrons": 2
      }
    ],
    "electronegativity": 2.33,
    "ionizationEnergy": 7.417,
    "electronAffinity": 0.36,
    "oxidationStates": [
      4,
      2
    ],
    "meltingPoint": 600.61,
    "boilingPoint": 2022,
    "density": 11.342
  },
  "Bi": {
    "symbol": "Bi",
    "number": 83,
    "nameEn": "Bismuth",
    "nameZh": "铋",
    "atomicMass": 208.9804,
    "cpkColor": "#9E4FB5",
    "radii": {
      "metallic": 2.07
    },
    "kind": "metal",
    "electronConfiguration": "[Xe]6s2 4f14 5d10 6p3",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 5d10 6s2 6p3",
    "electronShells": [
      2,
      8,
      18,
      32,
      18,
      5
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 6,
        "l": "p",
        "electrons": 3
      }
    ],
    "electronegativity": 2.02,
    "ionizationEnergy": 7.289,
    "electronAffinity": 0.946,
    "oxidationStates": [
      5,
      3
    ],
    "meltingPoint": 544.55,
    "boilingPoint": 1837,
    "density": 9.807
  },
  "Po": {
    "symbol": "Po",
    "number": 84,
    "nameEn": "Polonium",
    "nameZh": "钋",
    "atomicMass": 208.98243,
    "cpkColor": "#AB5C00",
    "radii": {
      "metallic": 1.97
    },
    "kind": "metalloid",
    "electronConfiguration": "[Xe]6s2 4f14 5d10 6p4",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 5d10 6s2 6p4",
    "electronShells": [
      2,
      8,
      18,
      32,
      18,
      6
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 6,
        "l": "p",
        "electrons": 4
      }
    ],
    "electronegativity": 2,
    "ionizationEnergy": 8.417,
    "electronAffinity": 1.9,
    "oxidationStates": [
      4,
      2
    ],
    "meltingPoint": 527,
    "boilingPoint": 1235,
    "density": 9.32
  },
  "At": {
    "symbol": "At",
    "number": 85,
    "nameEn": "Astatine",
    "nameZh": "砹",
    "atomicMass": 209.98715,
    "cpkColor": "#754F45",
    "radii": {
      "metallic": 2.02
    },
    "kind": "nonmetal",
    "electronConfiguration": "[Xe]6s2 4f14 5d10 6p5",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 5d10 6s2 6p5",
    "electronShells": [
      2,
      8,
      18,
      32,
      18,
      7
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 6,
        "l": "p",
        "electrons": 5
      }
    ],
    "electronegativity": 2.2,
    "ionizationEnergy": 9.5,
    "electronAffinity": 2.8,
    "oxidationStates": [
      7,
      5,
      3,
      1,
      -1
    ],
    "meltingPoint": 575,
    "density": 7
  },
  "Rn": {
    "symbol": "Rn",
    "number": 86,
    "nameEn": "Radon",
    "nameZh": "氡",
    "atomicMass": 222.01758,
    "cpkColor": "#428296",
    "radii": {
      "metallic": 2.2
    },
    "kind": "noble-gas",
    "electronConfiguration": "[Xe]6s2 4f14 5d10 6p6",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 5d10 6s2 6p6",
    "electronShells": [
      2,
      8,
      18,
      32,
      18,
      8
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 6,
        "l": "p",
        "electrons": 6
      }
    ],
    "ionizationEnergy": 10.745,
    "oxidationStates": [
      0
    ],
    "meltingPoint": 202,
    "boilingPoint": 211.45,
    "density": 0.00973
  },
  "Fr": {
    "symbol": "Fr",
    "number": 87,
    "nameEn": "Francium",
    "nameZh": "",
    "atomicMass": 223.01973,
    "cpkColor": "#420066",
    "radii": {
      "metallic": 3.48
    },
    "kind": "metal",
    "electronConfiguration": "[Rn]7s1",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 5d10 6s2 6p6 7s1",
    "electronShells": [
      2,
      8,
      18,
      32,
      18,
      8,
      1
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 6,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 7,
        "l": "s",
        "electrons": 1
      }
    ],
    "electronegativity": 0.7,
    "ionizationEnergy": 3.9,
    "electronAffinity": 0.47,
    "oxidationStates": [
      1
    ],
    "meltingPoint": 300
  },
  "Ra": {
    "symbol": "Ra",
    "number": 88,
    "nameEn": "Radium",
    "nameZh": "",
    "atomicMass": 226.02541,
    "cpkColor": "#007D00",
    "radii": {
      "metallic": 2.83
    },
    "kind": "metal",
    "electronConfiguration": "[Rn]7s2",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 5d10 6s2 6p6 7s2",
    "electronShells": [
      2,
      8,
      18,
      32,
      18,
      8,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 6,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 7,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 0.9,
    "ionizationEnergy": 5.279,
    "oxidationStates": [
      2
    ],
    "meltingPoint": 973,
    "boilingPoint": 1413,
    "density": 5
  },
  "Ac": {
    "symbol": "Ac",
    "number": 89,
    "nameEn": "Actinium",
    "nameZh": "",
    "atomicMass": 227.02775,
    "cpkColor": "#70ABFA",
    "radii": {
      "metallic": 2.6
    },
    "kind": "metal",
    "electronConfiguration": "[Rn]7s2 6d1",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 5d10 6s2 6p6 6d1 7s2",
    "electronShells": [
      2,
      8,
      18,
      32,
      18,
      9,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 6,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 6,
        "l": "d",
        "electrons": 1
      },
      {
        "n": 7,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 1.1,
    "ionizationEnergy": 5.17,
    "oxidationStates": [
      3
    ],
    "meltingPoint": 1324,
    "boilingPoint": 3471,
    "density": 10.07
  },
  "Th": {
    "symbol": "Th",
    "number": 90,
    "nameEn": "Thorium",
    "nameZh": "",
    "atomicMass": 232.038,
    "cpkColor": "#00BAFF",
    "radii": {
      "metallic": 2.37
    },
    "kind": "metal",
    "electronConfiguration": "[Rn]7s2 6d2",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 5d10 6s2 6p6 6d2 7s2",
    "electronShells": [
      2,
      8,
      18,
      32,
      18,
      10,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 6,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 6,
        "l": "d",
        "electrons": 2
      },
      {
        "n": 7,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 1.3,
    "ionizationEnergy": 6.08,
    "oxidationStates": [
      4
    ],
    "meltingPoint": 2023,
    "boilingPoint": 5061,
    "density": 11.72
  },
  "Pa": {
    "symbol": "Pa",
    "number": 91,
    "nameEn": "Protactinium",
    "nameZh": "",
    "atomicMass": 231.03588,
    "cpkColor": "#00A1FF",
    "radii": {
      "metallic": 2.43
    },
    "kind": "metal",
    "electronConfiguration": "[Rn]7s2 5f2 6d1",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 5d10 5f2 6s2 6p6 6d1 7s2",
    "electronShells": [
      2,
      8,
      18,
      32,
      20,
      9,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 5,
        "l": "f",
        "electrons": 2
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 6,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 6,
        "l": "d",
        "electrons": 1
      },
      {
        "n": 7,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 1.5,
    "ionizationEnergy": 5.89,
    "oxidationStates": [
      5,
      4
    ],
    "meltingPoint": 1845,
    "density": 15.37
  },
  "U": {
    "symbol": "U",
    "number": 92,
    "nameEn": "Uranium",
    "nameZh": "",
    "atomicMass": 238.0289,
    "cpkColor": "#008FFF",
    "radii": {
      "metallic": 2.4
    },
    "kind": "metal",
    "electronConfiguration": "[Rn]7s2 5f3 6d1",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 5d10 5f3 6s2 6p6 6d1 7s2",
    "electronShells": [
      2,
      8,
      18,
      32,
      21,
      9,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 5,
        "l": "f",
        "electrons": 3
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 6,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 6,
        "l": "d",
        "electrons": 1
      },
      {
        "n": 7,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 1.38,
    "ionizationEnergy": 6.194,
    "oxidationStates": [
      6,
      5,
      4,
      3
    ],
    "meltingPoint": 1408,
    "boilingPoint": 4404,
    "density": 18.95
  },
  "Np": {
    "symbol": "Np",
    "number": 93,
    "nameEn": "Neptunium",
    "nameZh": "",
    "atomicMass": 237.048172,
    "cpkColor": "#0080FF",
    "radii": {
      "metallic": 2.21
    },
    "kind": "metal",
    "electronConfiguration": "[Rn]7s2 5f4 6d1",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 5d10 5f4 6s2 6p6 6d1 7s2",
    "electronShells": [
      2,
      8,
      18,
      32,
      22,
      9,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 5,
        "l": "f",
        "electrons": 4
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 6,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 6,
        "l": "d",
        "electrons": 1
      },
      {
        "n": 7,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 1.36,
    "ionizationEnergy": 6.266,
    "oxidationStates": [
      6,
      5,
      4,
      3
    ],
    "meltingPoint": 917,
    "boilingPoint": 4175,
    "density": 20.25
  },
  "Pu": {
    "symbol": "Pu",
    "number": 94,
    "nameEn": "Plutonium",
    "nameZh": "",
    "atomicMass": 244.0642,
    "cpkColor": "#006BFF",
    "radii": {
      "metallic": 2.43
    },
    "kind": "metal",
    "electronConfiguration": "[Rn]7s2 5f6",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 5d10 5f6 6s2 6p6 7s2",
    "electronShells": [
      2,
      8,
      18,
      32,
      24,
      8,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 5,
        "l": "f",
        "electrons": 6
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 6,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 7,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 1.28,
    "ionizationEnergy": 6.06,
    "oxidationStates": [
      6,
      5,
      4,
      3
    ],
    "meltingPoint": 913,
    "boilingPoint": 3501,
    "density": 19.84
  },
  "Am": {
    "symbol": "Am",
    "number": 95,
    "nameEn": "Americium",
    "nameZh": "",
    "atomicMass": 243.06138,
    "cpkColor": "#545CF2",
    "radii": {
      "metallic": 2.44
    },
    "kind": "metal",
    "electronConfiguration": "[Rn]7s2 5f7",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 5d10 5f7 6s2 6p6 7s2",
    "electronShells": [
      2,
      8,
      18,
      32,
      25,
      8,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 5,
        "l": "f",
        "electrons": 7
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 6,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 7,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 1.3,
    "ionizationEnergy": 5.993,
    "oxidationStates": [
      6,
      5,
      4,
      3
    ],
    "meltingPoint": 1449,
    "boilingPoint": 2284,
    "density": 13.69
  },
  "Cm": {
    "symbol": "Cm",
    "number": 96,
    "nameEn": "Curium",
    "nameZh": "",
    "atomicMass": 247.07035,
    "cpkColor": "#785CE3",
    "radii": {
      "metallic": 2.45
    },
    "kind": "metal",
    "electronConfiguration": "[Rn]7s2 5f7 6d1",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 5d10 5f7 6s2 6p6 6d1 7s2",
    "electronShells": [
      2,
      8,
      18,
      32,
      25,
      9,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 5,
        "l": "f",
        "electrons": 7
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 6,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 6,
        "l": "d",
        "electrons": 1
      },
      {
        "n": 7,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 1.3,
    "ionizationEnergy": 6.02,
    "oxidationStates": [
      3
    ],
    "meltingPoint": 1618,
    "boilingPoint": 3400,
    "density": 13.51
  },
  "Bk": {
    "symbol": "Bk",
    "number": 97,
    "nameEn": "Berkelium",
    "nameZh": "",
    "atomicMass": 247.07031,
    "cpkColor": "#8A4FE3",
    "radii": {
      "metallic": 2.44
    },
    "kind": "metal",
    "electronConfiguration": "[Rn]7s2 5f9",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 5d10 5f9 6s2 6p6 7s2",
    "electronShells": [
      2,
      8,
      18,
      32,
      27,
      8,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 5,
        "l": "f",
        "electrons": 9
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 6,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 7,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 1.3,
    "ionizationEnergy": 6.23,
    "oxidationStates": [
      4,
      3
    ],
    "meltingPoint": 1323,
    "density": 14
  },
  "Cf": {
    "symbol": "Cf",
    "number": 98,
    "nameEn": "Californium",
    "nameZh": "",
    "atomicMass": 251.07959,
    "cpkColor": "#A136D4",
    "radii": {
      "metallic": 2.45
    },
    "kind": "metal",
    "electronConfiguration": "[Rn]7s2 5f10",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 5d10 5f10 6s2 6p6 7s2",
    "electronShells": [
      2,
      8,
      18,
      32,
      28,
      8,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 5,
        "l": "f",
        "electrons": 10
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 6,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 7,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 1.3,
    "ionizationEnergy": 6.3,
    "oxidationStates": [
      3
    ],
    "meltingPoint": 1173
  },
  "Es": {
    "symbol": "Es",
    "number": 99,
    "nameEn": "Einsteinium",
    "nameZh": "",
    "atomicMass": 252.083,
    "cpkColor": "#B31FD4",
    "radii": {
      "metallic": 2.45
    },
    "kind": "metal",
    "electronConfiguration": "[Rn]7s2 5f11",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 5d10 5f11 6s2 6p6 7s2",
    "electronShells": [
      2,
      8,
      18,
      32,
      29,
      8,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 5,
        "l": "f",
        "electrons": 11
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 6,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 7,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 1.3,
    "ionizationEnergy": 6.42,
    "oxidationStates": [
      3
    ],
    "meltingPoint": 1133
  },
  "Fm": {
    "symbol": "Fm",
    "number": 100,
    "nameEn": "Fermium",
    "nameZh": "",
    "atomicMass": 257.09511,
    "cpkColor": "#B31FBA",
    "radii": {},
    "kind": "metal",
    "electronConfiguration": "[Rn]5f12 7s2",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 5d10 5f12 6s2 6p6 7s2",
    "electronShells": [
      2,
      8,
      18,
      32,
      30,
      8,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 5,
        "l": "f",
        "electrons": 12
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 6,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 7,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 1.3,
    "ionizationEnergy": 6.5,
    "oxidationStates": [
      3
    ],
    "meltingPoint": 1800
  },
  "Md": {
    "symbol": "Md",
    "number": 101,
    "nameEn": "Mendelevium",
    "nameZh": "",
    "atomicMass": 258.09843,
    "cpkColor": "#B30DA6",
    "radii": {},
    "kind": "metal",
    "electronConfiguration": "[Rn]7s2 5f13",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 5d10 5f13 6s2 6p6 7s2",
    "electronShells": [
      2,
      8,
      18,
      32,
      31,
      8,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 5,
        "l": "f",
        "electrons": 13
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 6,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 7,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 1.3,
    "ionizationEnergy": 6.58,
    "oxidationStates": [
      3,
      2
    ],
    "meltingPoint": 1100
  },
  "No": {
    "symbol": "No",
    "number": 102,
    "nameEn": "Nobelium",
    "nameZh": "",
    "atomicMass": 259.101,
    "cpkColor": "#BD0D87",
    "radii": {},
    "kind": "metal",
    "electronConfiguration": "[Rn]7s2 5f14",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 5d10 5f14 6s2 6p6 7s2",
    "electronShells": [
      2,
      8,
      18,
      32,
      32,
      8,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 5,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 6,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 7,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 1.3,
    "ionizationEnergy": 6.65,
    "oxidationStates": [
      3,
      2
    ],
    "meltingPoint": 1100
  },
  "Lr": {
    "symbol": "Lr",
    "number": 103,
    "nameEn": "Lawrencium",
    "nameZh": "",
    "atomicMass": 266.12,
    "cpkColor": "#C70066",
    "radii": {},
    "kind": "metal",
    "electronConfiguration": "[Rn]7s2 5f14 6d1",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 5d10 5f14 6s2 6p6 6d1 7s2",
    "electronShells": [
      2,
      8,
      18,
      32,
      32,
      9,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 5,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 6,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 6,
        "l": "d",
        "electrons": 1
      },
      {
        "n": 7,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronegativity": 1.3,
    "oxidationStates": [
      3
    ],
    "meltingPoint": 1900
  },
  "Rf": {
    "symbol": "Rf",
    "number": 104,
    "nameEn": "Rutherfordium",
    "nameZh": "",
    "atomicMass": 267.122,
    "cpkColor": "#CC0059",
    "radii": {},
    "kind": "metal",
    "electronConfiguration": "[Rn]7s2 5f14 6d2",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 5d10 5f14 6s2 6p6 6d2 7s2",
    "electronShells": [
      2,
      8,
      18,
      32,
      32,
      10,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 5,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 6,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 6,
        "l": "d",
        "electrons": 2
      },
      {
        "n": 7,
        "l": "s",
        "electrons": 2
      }
    ],
    "oxidationStates": [
      4
    ]
  },
  "Db": {
    "symbol": "Db",
    "number": 105,
    "nameEn": "Dubnium",
    "nameZh": "",
    "atomicMass": 268.126,
    "cpkColor": "#D1004F",
    "radii": {},
    "kind": "metal",
    "electronConfiguration": "[Rn]7s2 5f14 6d3",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 5d10 5f14 6s2 6p6 6d3 7s2",
    "electronShells": [
      2,
      8,
      18,
      32,
      32,
      11,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 5,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 6,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 6,
        "l": "d",
        "electrons": 3
      },
      {
        "n": 7,
        "l": "s",
        "electrons": 2
      }
    ],
    "oxidationStates": [
      5,
      4,
      3
    ]
  },
  "Sg": {
    "symbol": "Sg",
    "number": 106,
    "nameEn": "Seaborgium",
    "nameZh": "",
    "atomicMass": 269.128,
    "cpkColor": "#D90045",
    "radii": {},
    "kind": "metal",
    "electronConfiguration": "[Rn]7s2 5f14 6d4",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 5d10 5f14 6s2 6p6 6d4 7s2",
    "electronShells": [
      2,
      8,
      18,
      32,
      32,
      12,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 5,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 6,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 6,
        "l": "d",
        "electrons": 4
      },
      {
        "n": 7,
        "l": "s",
        "electrons": 2
      }
    ],
    "oxidationStates": [
      6,
      5,
      4,
      3,
      0
    ]
  },
  "Bh": {
    "symbol": "Bh",
    "number": 107,
    "nameEn": "Bohrium",
    "nameZh": "",
    "atomicMass": 270.133,
    "cpkColor": "#E00038",
    "radii": {},
    "kind": "metal",
    "electronConfiguration": "[Rn]7s2 5f14 6d5",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 5d10 5f14 6s2 6p6 6d5 7s2",
    "electronShells": [
      2,
      8,
      18,
      32,
      32,
      13,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 5,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 6,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 6,
        "l": "d",
        "electrons": 5
      },
      {
        "n": 7,
        "l": "s",
        "electrons": 2
      }
    ],
    "oxidationStates": [
      7,
      5,
      4,
      3
    ]
  },
  "Hs": {
    "symbol": "Hs",
    "number": 108,
    "nameEn": "Hassium",
    "nameZh": "",
    "atomicMass": 269.1336,
    "cpkColor": "#E6002E",
    "radii": {},
    "kind": "metal",
    "electronConfiguration": "[Rn]7s2 5f14 6d6",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 5d10 5f14 6s2 6p6 6d6 7s2",
    "electronShells": [
      2,
      8,
      18,
      32,
      32,
      14,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 5,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 6,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 6,
        "l": "d",
        "electrons": 6
      },
      {
        "n": 7,
        "l": "s",
        "electrons": 2
      }
    ],
    "oxidationStates": [
      8,
      6,
      5,
      4,
      3,
      2
    ]
  },
  "Mt": {
    "symbol": "Mt",
    "number": 109,
    "nameEn": "Meitnerium",
    "nameZh": "",
    "atomicMass": 277.154,
    "cpkColor": "#EB0026",
    "radii": {},
    "kind": "metal",
    "electronConfiguration": "[Rn]7s2 5f14 6d7",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 5d10 5f14 6s2 6p6 6d7 7s2",
    "electronShells": [
      2,
      8,
      18,
      32,
      32,
      15,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 5,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 6,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 6,
        "l": "d",
        "electrons": 7
      },
      {
        "n": 7,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronConfigurationNote": "calculated",
    "oxidationStates": [
      9,
      8,
      6,
      4,
      3,
      1
    ]
  },
  "Ds": {
    "symbol": "Ds",
    "number": 110,
    "nameEn": "Darmstadtium",
    "nameZh": "",
    "atomicMass": 282.166,
    "cpkColor": "#",
    "radii": {},
    "kind": "metal",
    "electronConfiguration": "[Rn]7s2 5f14 6d8",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 5d10 5f14 6s2 6p6 6d8 7s2",
    "electronShells": [
      2,
      8,
      18,
      32,
      32,
      16,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 5,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 6,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 6,
        "l": "d",
        "electrons": 8
      },
      {
        "n": 7,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronConfigurationNote": "predicted",
    "oxidationStates": [
      8,
      6,
      4,
      2,
      0
    ]
  },
  "Rg": {
    "symbol": "Rg",
    "number": 111,
    "nameEn": "Roentgenium",
    "nameZh": "",
    "atomicMass": 282.169,
    "cpkColor": "#",
    "radii": {},
    "kind": "metal",
    "electronConfiguration": "[Rn]7s2 5f14 6d9",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 5d10 5f14 6s2 6p6 6d9 7s2",
    "electronShells": [
      2,
      8,
      18,
      32,
      32,
      17,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 5,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 6,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 6,
        "l": "d",
        "electrons": 9
      },
      {
        "n": 7,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronConfigurationNote": "predicted",
    "oxidationStates": [
      5,
      3,
      1,
      -1
    ]
  },
  "Cn": {
    "symbol": "Cn",
    "number": 112,
    "nameEn": "Copernicium",
    "nameZh": "",
    "atomicMass": 286.179,
    "cpkColor": "#",
    "radii": {},
    "kind": "metal",
    "electronConfiguration": "[Rn]7s2 5f14 6d10",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 5d10 5f14 6s2 6p6 6d10 7s2",
    "electronShells": [
      2,
      8,
      18,
      32,
      32,
      18,
      2
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 5,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 6,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 6,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 7,
        "l": "s",
        "electrons": 2
      }
    ],
    "electronConfigurationNote": "predicted",
    "oxidationStates": [
      2,
      1,
      0
    ]
  },
  "Nh": {
    "symbol": "Nh",
    "number": 113,
    "nameEn": "Nihonium",
    "nameZh": "",
    "atomicMass": 286.182,
    "cpkColor": "#",
    "radii": {},
    "kind": "metal",
    "electronConfiguration": "[Rn]5f14 6d10 7s2 7p1",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 5d10 5f14 6s2 6p6 6d10 7s2 7p1",
    "electronShells": [
      2,
      8,
      18,
      32,
      32,
      18,
      3
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 5,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 6,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 6,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 7,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 7,
        "l": "p",
        "electrons": 1
      }
    ],
    "electronConfigurationNote": "predicted"
  },
  "Fl": {
    "symbol": "Fl",
    "number": 114,
    "nameEn": "Flerovium",
    "nameZh": "",
    "atomicMass": 290.192,
    "cpkColor": "#",
    "radii": {},
    "kind": "metal",
    "electronConfiguration": "[Rn]7s2 7p2 5f14 6d10",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 5d10 5f14 6s2 6p6 6d10 7s2 7p2",
    "electronShells": [
      2,
      8,
      18,
      32,
      32,
      18,
      4
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 5,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 6,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 6,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 7,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 7,
        "l": "p",
        "electrons": 2
      }
    ],
    "electronConfigurationNote": "predicted",
    "oxidationStates": [
      6,
      4,
      2,
      1,
      0
    ]
  },
  "Mc": {
    "symbol": "Mc",
    "number": 115,
    "nameEn": "Moscovium",
    "nameZh": "",
    "atomicMass": 290.196,
    "cpkColor": "#",
    "radii": {},
    "kind": "metal",
    "electronConfiguration": "[Rn]7s2 7p3 5f14 6d10",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 5d10 5f14 6s2 6p6 6d10 7s2 7p3",
    "electronShells": [
      2,
      8,
      18,
      32,
      32,
      18,
      5
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 5,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 6,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 6,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 7,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 7,
        "l": "p",
        "electrons": 3
      }
    ],
    "electronConfigurationNote": "predicted",
    "oxidationStates": [
      3,
      1
    ]
  },
  "Lv": {
    "symbol": "Lv",
    "number": 116,
    "nameEn": "Livermorium",
    "nameZh": "",
    "atomicMass": 293.205,
    "cpkColor": "#",
    "radii": {},
    "kind": "metal",
    "electronConfiguration": "[Rn]7s2 7p4 5f14 6d10",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 5d10 5f14 6s2 6p6 6d10 7s2 7p4",
    "electronShells": [
      2,
      8,
      18,
      32,
      32,
      18,
      6
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 5,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 6,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 6,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 7,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 7,
        "l": "p",
        "electrons": 4
      }
    ],
    "electronConfigurationNote": "predicted",
    "oxidationStates": [
      4,
      2,
      -2
    ]
  },
  "Ts": {
    "symbol": "Ts",
    "number": 117,
    "nameEn": "Tennessine",
    "nameZh": "",
    "atomicMass": 294.211,
    "cpkColor": "#",
    "radii": {},
    "kind": "nonmetal",
    "electronConfiguration": "[Rn]7s2 7p5 5f14 6d10",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 5d10 5f14 6s2 6p6 6d10 7s2 7p5",
    "electronShells": [
      2,
      8,
      18,
      32,
      32,
      18,
      7
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 5,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 6,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 6,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 7,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 7,
        "l": "p",
        "electrons": 5
      }
    ],
    "electronConfigurationNote": "predicted",
    "oxidationStates": [
      5,
      3,
      1,
      -1
    ]
  },
  "Og": {
    "symbol": "Og",
    "number": 118,
    "nameEn": "Oganesson",
    "nameZh": "",
    "atomicMass": 295.216,
    "cpkColor": "#",
    "radii": {},
    "kind": "noble-gas",
    "electronConfiguration": "[Rn]7s2 7p6 5f14 6d10",
    "electronConfigurationFull": "1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p6 4d10 4f14 5s2 5p6 5d10 5f14 6s2 6p6 6d10 7s2 7p6",
    "electronShells": [
      2,
      8,
      18,
      32,
      32,
      18,
      8
    ],
    "electronSubshells": [
      {
        "n": 1,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 2,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 3,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 3,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 4,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 4,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 4,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 5,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 5,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 5,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 5,
        "l": "f",
        "electrons": 14
      },
      {
        "n": 6,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 6,
        "l": "p",
        "electrons": 6
      },
      {
        "n": 6,
        "l": "d",
        "electrons": 10
      },
      {
        "n": 7,
        "l": "s",
        "electrons": 2
      },
      {
        "n": 7,
        "l": "p",
        "electrons": 6
      }
    ],
    "electronConfigurationNote": "predicted",
    "oxidationStates": [
      6,
      4,
      2,
      1,
      0,
      -1
    ]
  }
};

export function elementBySymbol(s: string): ElementInfo | undefined {
  return elements[s];
}
