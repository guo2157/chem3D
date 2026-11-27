// AUTO-GENERATED from src/data/raw/pubchem-periodic-table.json
// Date: 2026-11-27
// Source: PubChem Periodic Table JSON via https://pubchem.ncbi.nlm.nih.gov/rest/pug/periodictable/JSON
// Chinese names: manually curated (elements 1-86), needs human review
//
// DO NOT EDIT BY HAND — edit scripts/build-elements.mjs and re-run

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
    "kind": "nonmetal"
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
    "kind": "noble-gas"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metalloid"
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
    "kind": "nonmetal"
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
    "kind": "nonmetal"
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
    "kind": "nonmetal"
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
    "kind": "nonmetal"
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
    "kind": "noble-gas"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metalloid"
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
    "kind": "nonmetal"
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
    "kind": "nonmetal"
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
    "kind": "nonmetal"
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
    "kind": "noble-gas"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metalloid"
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
    "kind": "metalloid"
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
    "kind": "nonmetal"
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
    "kind": "nonmetal"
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
    "kind": "noble-gas"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metalloid"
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
    "kind": "metalloid"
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
    "kind": "nonmetal"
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
    "kind": "noble-gas"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metalloid"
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
    "kind": "nonmetal"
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
    "kind": "noble-gas"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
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
    "kind": "metal"
  },
  "Fm": {
    "symbol": "Fm",
    "number": 100,
    "nameEn": "Fermium",
    "nameZh": "",
    "atomicMass": 257.09511,
    "cpkColor": "#B31FBA",
    "radii": {},
    "kind": "metal"
  },
  "Md": {
    "symbol": "Md",
    "number": 101,
    "nameEn": "Mendelevium",
    "nameZh": "",
    "atomicMass": 258.09843,
    "cpkColor": "#B30DA6",
    "radii": {},
    "kind": "metal"
  },
  "No": {
    "symbol": "No",
    "number": 102,
    "nameEn": "Nobelium",
    "nameZh": "",
    "atomicMass": 259.101,
    "cpkColor": "#BD0D87",
    "radii": {},
    "kind": "metal"
  },
  "Lr": {
    "symbol": "Lr",
    "number": 103,
    "nameEn": "Lawrencium",
    "nameZh": "",
    "atomicMass": 266.12,
    "cpkColor": "#C70066",
    "radii": {},
    "kind": "metal"
  },
  "Rf": {
    "symbol": "Rf",
    "number": 104,
    "nameEn": "Rutherfordium",
    "nameZh": "",
    "atomicMass": 267.122,
    "cpkColor": "#CC0059",
    "radii": {},
    "kind": "metal"
  },
  "Db": {
    "symbol": "Db",
    "number": 105,
    "nameEn": "Dubnium",
    "nameZh": "",
    "atomicMass": 268.126,
    "cpkColor": "#D1004F",
    "radii": {},
    "kind": "metal"
  },
  "Sg": {
    "symbol": "Sg",
    "number": 106,
    "nameEn": "Seaborgium",
    "nameZh": "",
    "atomicMass": 269.128,
    "cpkColor": "#D90045",
    "radii": {},
    "kind": "metal"
  },
  "Bh": {
    "symbol": "Bh",
    "number": 107,
    "nameEn": "Bohrium",
    "nameZh": "",
    "atomicMass": 270.133,
    "cpkColor": "#E00038",
    "radii": {},
    "kind": "metal"
  },
  "Hs": {
    "symbol": "Hs",
    "number": 108,
    "nameEn": "Hassium",
    "nameZh": "",
    "atomicMass": 269.1336,
    "cpkColor": "#E6002E",
    "radii": {},
    "kind": "metal"
  },
  "Mt": {
    "symbol": "Mt",
    "number": 109,
    "nameEn": "Meitnerium",
    "nameZh": "",
    "atomicMass": 277.154,
    "cpkColor": "#EB0026",
    "radii": {},
    "kind": "metal"
  },
  "Ds": {
    "symbol": "Ds",
    "number": 110,
    "nameEn": "Darmstadtium",
    "nameZh": "",
    "atomicMass": 282.166,
    "cpkColor": "#",
    "radii": {},
    "kind": "metal"
  },
  "Rg": {
    "symbol": "Rg",
    "number": 111,
    "nameEn": "Roentgenium",
    "nameZh": "",
    "atomicMass": 282.169,
    "cpkColor": "#",
    "radii": {},
    "kind": "metal"
  },
  "Cn": {
    "symbol": "Cn",
    "number": 112,
    "nameEn": "Copernicium",
    "nameZh": "",
    "atomicMass": 286.179,
    "cpkColor": "#",
    "radii": {},
    "kind": "metal"
  },
  "Nh": {
    "symbol": "Nh",
    "number": 113,
    "nameEn": "Nihonium",
    "nameZh": "",
    "atomicMass": 286.182,
    "cpkColor": "#",
    "radii": {},
    "kind": "metal"
  },
  "Fl": {
    "symbol": "Fl",
    "number": 114,
    "nameEn": "Flerovium",
    "nameZh": "",
    "atomicMass": 290.192,
    "cpkColor": "#",
    "radii": {},
    "kind": "metal"
  },
  "Mc": {
    "symbol": "Mc",
    "number": 115,
    "nameEn": "Moscovium",
    "nameZh": "",
    "atomicMass": 290.196,
    "cpkColor": "#",
    "radii": {},
    "kind": "metal"
  },
  "Lv": {
    "symbol": "Lv",
    "number": 116,
    "nameEn": "Livermorium",
    "nameZh": "",
    "atomicMass": 293.205,
    "cpkColor": "#",
    "radii": {},
    "kind": "metal"
  },
  "Ts": {
    "symbol": "Ts",
    "number": 117,
    "nameEn": "Tennessine",
    "nameZh": "",
    "atomicMass": 294.211,
    "cpkColor": "#",
    "radii": {},
    "kind": "nonmetal"
  },
  "Og": {
    "symbol": "Og",
    "number": 118,
    "nameEn": "Oganesson",
    "nameZh": "",
    "atomicMass": 295.216,
    "cpkColor": "#",
    "radii": {},
    "kind": "noble-gas"
  }
};

export function elementBySymbol(s: string): ElementInfo | undefined {
  return elements[s];
}
