import fs from 'node:fs';

const raw = JSON.parse(fs.readFileSync('src/data/raw/pubchem-periodic-table.json', 'utf-8'));
const rows = raw.Table.Row;
const cols = raw.Table.Columns.Column;
const colIdx = {};
cols.forEach((name, i) => { colIdx[name] = i; });

const zhNames = {};
const zh = [
  'H','氢', 'He','氦', 'Li','锂', 'Be','铍', 'B','硼', 'C','碳', 'N','氮', 'O','氧', 'F','氟', 'Ne','氖',
  'Na','钠', 'Mg','镁', 'Al','铝', 'Si','硅', 'P','磷', 'S','硫', 'Cl','氯', 'Ar','氩',
  'K','钾', 'Ca','钙', 'Sc','钪', 'Ti','钛', 'V','钒', 'Cr','铬', 'Mn','锰', 'Fe','铁', 'Co','钴', 'Ni','镍', 'Cu','铜', 'Zn','锌',
  'Ga','镓', 'Ge','锗', 'As','砷', 'Se','硒', 'Br','溴', 'Kr','氪',
  'Rb','铷', 'Sr','锶', 'Y','钇', 'Zr','锆', 'Nb','铌', 'Mo','钼', 'Tc','锝', 'Ru','钌', 'Rh','铑', 'Pd','钯', 'Ag','银', 'Cd','镉',
  'In','铟', 'Sn','锡', 'Sb','锑', 'Te','碲', 'I','碘', 'Xe','氙',
  'Cs','铯', 'Ba','钡',
  'La','镧', 'Ce','铈', 'Pr','镨', 'Nd','钕', 'Pm','钷', 'Sm','钐', 'Eu','铕', 'Gd','钆', 'Tb','铽', 'Dy','镝', 'Ho','钬', 'Er','铒', 'Tm','铥', 'Yb','镱', 'Lu','镥',
  'Hf','铪', 'Ta','钽', 'W','钨', 'Re','铼', 'Os','锇', 'Ir','铱', 'Pt','铂', 'Au','金', 'Hg','汞',
  'Tl','铊', 'Pb','铅', 'Bi','铋', 'Po','钋', 'At','砹', 'Rn','氡',
];
for (let i = 0; i < zh.length; i += 2) zhNames[zh[i]] = zh[i + 1];

function cell(row, key) {
  const idx = colIdx[key];
  return idx !== undefined ? row.Cell[idx] : undefined;
}

const knownColors = {
  H: 'FFFFFF', He: 'D9FFFF', Li: 'CC80FF', Be: 'C2FF00', B: 'FFB5B5', C: '909090',
  N: '3050F8', O: 'FF0D0D', F: '90E050', Ne: 'B3E3F5', Na: 'AB5CF2', Mg: '8AFF00',
  Al: 'BFA6A6', Si: 'F0C8A0', P: 'FF8000', S: 'FFFF30', Cl: '1FF01F', Ar: '80D1E3',
  K: '8F40D4', Ca: '3DFF00', Sc: 'E6E6E6', Ti: 'BFC2C7', V: 'A6A6AB', Cr: '8A99C7',
  Mn: '9C7AC7', Fe: 'E06633', Co: 'F090A0', Ni: '50D050', Cu: 'C88033', Zn: '7D80B0',
  Ga: 'C28F8F', Ge: '668F8F', As: 'BD80E3', Se: 'FFA100', Br: 'A62929', Kr: '5CB8D1',
  Rb: '702EB0', Sr: '00FF00', Y: '94FFFF', Zr: '94E0E0', Nb: '73C2C9', Mo: '54B5B5',
  Tc: '3B9E9E', Ru: '248F8F', Rh: '0A7D8C', Pd: '006985', Ag: 'C0C0C0', Cd: 'FFD98F',
  In: 'A67573', Sn: '668080', Sb: '9E63B5', Te: 'D47A00', I: '940094', Xe: '429EB0',
  Cs: '57178F', Ba: '00C900',
  La: '70D4FF', Ce: 'FFFFC7', Pr: 'D9FFC7', Nd: 'C7FFC7', Pm: 'A3FFC7', Sm: '8FFFC7',
  Eu: '61FFC7', Gd: '45FFC7', Tb: '30FFC7', Dy: '1FFFC7', Ho: '00FF9C', Er: '00E675',
  Tm: '00D452', Yb: '00BF38', Lu: '00AB24',
  Hf: '4DC2FF', Ta: '4DA6FF', W: '2194D6', Re: '267DAB', Os: '266696', Ir: '175487',
  Pt: 'D0D0E0', Au: 'FFD123', Hg: 'B8B8D0',
  Tl: 'A6544D', Pb: '575961', Bi: '9E4FB5', Po: 'AB5C00', At: '754F45', Rn: '428296',
};

const groupBlockKind = {
  'Noble gas': 'noble-gas',
  'Metalloid': 'metalloid',
  'Halogen': 'nonmetal',
  'Nonmetal': 'nonmetal',
};

const ORBITAL_LETTERS = ['s', 'p', 'd', 'f'];
const ORBITAL_CAPACITY = { s: 2, p: 6, d: 10, f: 14 };
const SUBSHELL_RE = /([1-7])([spdf])(\d{1,2})/g;
const CORE_RE = /^\[([A-Za-z]{1,2})\]/;
const SUFFIX_RE = /\s*\((?:calculated|predicted|estimated)\)/gi;
const coreCache = new Map();
const NOBLE_GAS_SYMBOLS = new Set(['He', 'Ne', 'Ar', 'Kr', 'Xe', 'Rn']);

function parseElectronConfiguration(source, symbol) {
  const cleaned = String(source ?? '').replace(SUFFIX_RE, '').replace(/\s+/g, ' ').trim();
  if (!cleaned) throw new Error(symbol + ' 缺少电子排布数据');

  const coreMatch = cleaned.match(CORE_RE);
  const core = coreMatch ? coreMatch[1] : null;
  const restText = coreMatch ? cleaned.slice(coreMatch[0].length) : cleaned;

  const tokens = [...restText.matchAll(SUBSHELL_RE)].map((m) => ({
    n: Number(m[1]),
    l: m[2],
    electrons: Number(m[3]),
  }));

  const leftover = restText.replace(SUBSHELL_RE, '').replace(/\s+/g, '');
  if (leftover) throw new Error(symbol + ' 的电子排布含无法识别的内容：' + leftover);

  let coreSubshells = [];
  if (core) {
    const cached = coreCache.get(core);
    if (!cached) throw new Error(symbol + ' 引用了未知或顺序错误的稀有气体芯 [' + core + ']');
    coreSubshells = cached.map((s) => ({ ...s }));
  }

  const subshells = [...coreSubshells, ...tokens];
  for (const s of subshells) {
    if (s.electrons > ORBITAL_CAPACITY[s.l]) {
      throw new Error(symbol + ' 的 ' + s.n + s.l + ' 亚层电子数 ' + s.electrons + ' 超过容量 ' + ORBITAL_CAPACITY[s.l]);
    }
  }
  return { core, subshells };
}

function sortSubshells(subshells) {
  return [...subshells].sort(
    (a, b) => a.n - b.n || ORBITAL_LETTERS.indexOf(a.l) - ORBITAL_LETTERS.indexOf(b.l),
  );
}

function formatFullConfiguration(subshells) {
  return sortSubshells(subshells).map((s) => String(s.n) + s.l + s.electrons).join(' ');
}

function shellDistribution(subshells) {
  const maxShell = subshells.reduce((max, s) => Math.max(max, s.n), 0);
  const shells = new Array(maxShell).fill(0);
  for (const s of subshells) shells[s.n - 1] += s.electrons;
  return shells;
}

function countElectrons(subshells) {
  return subshells.reduce((sum, s) => sum + s.electrons, 0);
}

function normalizeShorthand(source) {
  return String(source ?? '')
    .replace(SUFFIX_RE, '')
    .replace(/\s+/g, ' ')
    .replace(/\[([A-Za-z]{1,2})\]\s*/, '[$1]')
    .trim();
}

function optionalNumber(value) {
  const text = String(value ?? '').trim();
  if (!text) return undefined;
  const num = Number(text);
  return Number.isFinite(num) ? num : undefined;
}

function parseOxidationStates(value) {
  const text = String(value ?? '').trim();
  if (!text) return undefined;
  const states = text
    .split(',')
    .map((part) => Number(part.trim()))
    .filter((num) => Number.isFinite(num));
  return states.length ? states : undefined;
}

const elements = {};
for (const row of rows) {
  const num = Number(cell(row, 'AtomicNumber'));
  const sym = String(cell(row, 'Symbol'));
  const name = String(cell(row, 'Name'));
  const mass = parseFloat(cell(row, 'AtomicWeight')) || 0;
  const cpk = '#' + (knownColors[sym] || String(cell(row, 'CPKHexColor')));
  const radiusPm = parseFloat(cell(row, 'AtomicRadius')) || 0;
  const block = String(cell(row, 'GroupBlock') || '');
  const kind = groupBlockKind[block] || 'metal';

  const rawConfig = cell(row, 'ElectronConfiguration');
  const noteMatch = String(rawConfig ?? '').match(/\((calculated|predicted|estimated)\)/i);
  const parsed = parseElectronConfiguration(rawConfig, sym);
  const subshells = parsed.subshells;

  const total = countElectrons(subshells);
  if (total !== num) {
    throw new Error(sym + '(' + num + ') 的电子排布共 ' + total + ' 个电子，与原子序数不一致');
  }

  const shells = shellDistribution(subshells);
  const shellSum = shells.reduce((sum, e) => sum + e, 0);
  if (shellSum !== num) {
    throw new Error(sym + '(' + num + ') 的电子层分布合计 ' + shellSum + '，与原子序数不一致');
  }

  if (NOBLE_GAS_SYMBOLS.has(sym)) {
    coreCache.set(sym, subshells.map((s) => ({ ...s })));
  }

  elements[sym] = {
    symbol: sym,
    number: num,
    nameEn: name,
    nameZh: zhNames[sym] || '',
    atomicMass: mass,
    cpkColor: cpk,
    radii: { metallic: radiusPm > 0 ? Number((radiusPm / 100).toFixed(3)) : undefined },
    kind,
    electronConfiguration: normalizeShorthand(rawConfig),
    electronConfigurationFull: formatFullConfiguration(subshells),
    electronShells: shells,
    electronSubshells: sortSubshells(subshells).map((s) => ({ n: s.n, l: s.l, electrons: s.electrons })),
    electronConfigurationNote: noteMatch ? noteMatch[1].toLowerCase() : undefined,
    electronegativity: optionalNumber(cell(row, 'Electronegativity')),
    ionizationEnergy: optionalNumber(cell(row, 'IonizationEnergy')),
    electronAffinity: optionalNumber(cell(row, 'ElectronAffinity')),
    oxidationStates: parseOxidationStates(cell(row, 'OxidationStates')),
    meltingPoint: optionalNumber(cell(row, 'MeltingPoint')),
    boilingPoint: optionalNumber(cell(row, 'BoilingPoint')),
    density: optionalNumber(cell(row, 'Density')),
  };
}

const header = [
  '// AUTO-GENERATED from src/data/raw/pubchem-periodic-table.json',
  '// Date: ' + new Date().toISOString().slice(0, 10),
  '// Source: PubChem Periodic Table JSON via https://pubchem.ncbi.nlm.nih.gov/rest/pug/periodictable/JSON',
  '// Chinese names: manually curated (elements 1-86), needs human review',
  '//',
  '// 电子排布相关字段由 scripts/build-elements.mjs 解析生成：',
  '//   electronConfiguration       原始简写排布，例如 [Ne]3s1',
  '//   electronConfigurationFull   展开后的完整排布，按 n、l 排序，例如 1s2 2s2 2p6 3s1',
  '//   electronShells              电子层分布，例如 [2, 8, 1]',
  '//   electronSubshells           亚层明细，供轨道排布图使用',
  '// 生成时校验「各层电子数之和 = 原子序数」，不一致直接构建失败。',
  '//',
  '// DO NOT EDIT BY HAND — edit scripts/build-elements.mjs and re-run',
  '',
].join('\n');

const typeBlock = [
  '/** 单个亚层（n 主量子数、l 亚层符号、electrons 电子数）。 */',
  'export interface ElectronSubshell {',
  '  n: number;',
  "  l: 's' | 'p' | 'd' | 'f';",
  '  electrons: number;',
  '}',
  '',
  'export interface ElementInfo {',
  '  symbol: string;',
  '  number: number;',
  '  nameZh: string;',
  '  nameEn: string;',
  '  atomicMass: number;',
  '  cpkColor: string;',
  '  radii: {',
  '    metallic?: number;',
  '    covalent?: number;',
  '    ionic?: Record<string, number>;',
  '  };',
  "  kind: 'metal' | 'metalloid' | 'nonmetal' | 'noble-gas';",
  '  /** 原始简写电子排布，例如 [Ne]3s1；数据缺失时为 undefined，不猜测填充。 */',
  '  electronConfiguration?: string;',
  '  /** 展开后的完整电子排布，按 n、l 排序，例如 1s2 2s2 2p6 3s1。 */',
  '  electronConfigurationFull?: string;',
  '  /** 各电子层电子数，从 K 层开始，例如 [2, 8, 1]。 */',
  '  electronShells?: number[];',
  '  /** 亚层明细，供轨道排布图使用。 */',
  '  electronSubshells?: ElectronSubshell[];',
  '  /** 原始数据对超重元素的标注：calculated / predicted；常规元素为 undefined。 */',
  '  electronConfigurationNote?: string;',
  '  /** 电负性（Pauling 标度）。 */',
  '  electronegativity?: number;',
  '  /** 第一电离能，单位 eV。 */',
  '  ionizationEnergy?: number;',
  '  /** 电子亲和能，单位 eV。 */',
  '  electronAffinity?: number;',
  '  /** 常见氧化态。 */',
  '  oxidationStates?: number[];',
  '  /** 熔点，单位 K（原始数据单位，展示时换算为摄氏度）。 */',
  '  meltingPoint?: number;',
  '  /** 沸点，单位 K（原始数据单位，展示时换算为摄氏度）。 */',
  '  boilingPoint?: number;',
  '  /** 密度，单位 g/cm3。 */',
  '  density?: number;',
  '  preferredLattice?: string;',
  '  referenceLattice?: { a: number; c?: number; source: string };',
  '}',
  '',
].join('\n');

const ts = header + typeBlock +
  'export const elements: Record<string, ElementInfo> = ' + JSON.stringify(elements, null, 2) + ';\n\n' +
  'export function elementBySymbol(s: string): ElementInfo | undefined {\n' +
  '  return elements[s];\n' +
  '}\n';

fs.writeFileSync('src/data/elements.ts', ts, 'utf-8');
console.log('Generated src/data/elements.ts with', Object.keys(elements).length, 'elements');
