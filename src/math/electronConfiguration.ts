/** 电子层名称按主量子数顺序排列：K、L、M、N、O、P、Q。 */
const SHELL_NAMES = ['K', 'L', 'M', 'N', 'O', 'P', 'Q'] as const;

/** 取第 index 个电子层的名称（从 0 开始），超出常见范围时退化为序号。 */
export function shellName(index: number): string {
  return SHELL_NAMES[index] ?? String(index + 1);
}

/** 最外层电子数：最后一个电子数不为 0 的电子层。 */
export function outermostElectrons(shells: readonly number[]): number {
  for (let i = shells.length - 1; i >= 0; i -= 1) {
    if (shells[i] > 0) return shells[i];
  }
  return 0;
}

/** 电子总数，用于校验与原子序数是否一致。 */
export function totalElectrons(shells: readonly number[]): number {
  return shells.reduce((sum, value) => sum + value, 0);
}

const SUPERSCRIPT_DIGITS: Record<string, string> = {
  '0': '⁰',
  '1': '¹',
  '2': '²',
  '3': '³',
  '4': '⁴',
  '5': '⁵',
  '6': '⁶',
  '7': '⁷',
  '8': '⁸',
  '9': '⁹',
};

/** 把数字转成上标字符，例如 11 转成 ¹¹，用于 3s¹ 这类电子排布式。 */
export function superscript(value: number): string {
  return String(value)
    .split('')
    .map((ch) => SUPERSCRIPT_DIGITS[ch] ?? ch)
    .join('');
}

export interface ConfigurationTerm {
  /** 亚层记号，例如 3s。 */
  orbital: string;
  /** 上标电子数，例如 ¹。 */
  electrons: string;
}

/** 把 1s2 2s2 2p6 3s1 解析为 orbital 与 electrons 序列，供界面按上标渲染。 */
export function formatConfigurationText(fullConfiguration: string): ConfigurationTerm[] {
  const terms: ConfigurationTerm[] = [];
  for (const match of fullConfiguration.matchAll(/([1-7])([spdf])(\d{1,2})/g)) {
    terms.push({ orbital: match[1] + match[2], electrons: superscript(Number(match[3])) });
  }
  return terms;
}
