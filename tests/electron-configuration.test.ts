import { describe, expect, it } from 'vitest';
import { elements } from '../src/data/elements';
import {
  formatConfigurationText,
  outermostElectrons,
  shellName,
  superscript,
  totalElectrons,
} from '../src/math/electronConfiguration';

describe('元素电子层分布（验收表）', () => {
  const cases: [string, number, number[]][] = [
    ['H', 1, [1]],
    ['He', 2, [2]],
    ['C', 6, [2, 4]],
    ['O', 8, [2, 6]],
    ['Ne', 10, [2, 8]],
    ['Na', 11, [2, 8, 1]],
    ['Mg', 12, [2, 8, 2]],
    ['Cl', 17, [2, 8, 7]],
    ['Ar', 18, [2, 8, 8]],
    ['Ca', 20, [2, 8, 8, 2]],
  ];

  it.each(cases)('%s 的电子层应为预期分布', (symbol, number, shells) => {
    const info = elements[symbol];
    expect(info).toBeDefined();
    expect(info.number).toBe(number);
    expect(info.electronShells).toEqual(shells);
    expect(totalElectrons(info.electronShells!)).toBe(number);
  });
});

describe('过渡元素基态排布特例', () => {
  it('Cr 为 3d5 4s1，电子层为 2,8,13,1', () => {
    const info = elements.Cr;
    expect(info.electronShells).toEqual([2, 8, 13, 1]);
    expect(info.electronConfigurationFull).toBe('1s2 2s2 2p6 3s2 3p6 3d5 4s1');
  });

  it('Cu 为 3d10 4s1，电子层为 2,8,18,1', () => {
    const info = elements.Cu;
    expect(info.electronShells).toEqual([2, 8, 18, 1]);
    expect(info.electronConfigurationFull).toBe('1s2 2s2 2p6 3s2 3p6 3d10 4s1');
  });

  it('Fe 为 3d6 4s2，电子层为 2,8,14,2', () => {
    const info = elements.Fe;
    expect(info.electronShells).toEqual([2, 8, 14, 2]);
    expect(info.electronConfigurationFull).toBe('1s2 2s2 2p6 3s2 3p6 3d6 4s2');
  });
});

describe('全量元素数据一致性', () => {
  it('每个元素的电子层电子数之和都等于原子序数', () => {
    const mismatches: string[] = [];
    for (const [symbol, info] of Object.entries(elements)) {
      const shells = info.electronShells;
      if (!shells) {
        mismatches.push(`${symbol} 缺少电子层数据`);
        continue;
      }
      if (totalElectrons(shells) !== info.number) {
        mismatches.push(`${symbol}(${info.number}) 合计 ${totalElectrons(shells)}`);
      }
    }
    expect(mismatches).toEqual([]);
  });

  it('每个元素都有完整电子排布式与亚层明细', () => {
    for (const [symbol, info] of Object.entries(elements)) {
      expect(info.electronConfigurationFull, `${symbol} 缺少完整排布式`).toBeTruthy();
      expect(info.electronSubshells?.length, `${symbol} 缺少亚层明细`).toBeGreaterThan(0);
    }
  });

  it('每个亚层电子数不超过该亚层容量', () => {
    const capacity: Record<string, number> = { s: 2, p: 6, d: 10, f: 14 };
    for (const info of Object.values(elements)) {
      for (const subshell of info.electronSubshells ?? []) {
        expect(subshell.electrons).toBeLessThanOrEqual(capacity[subshell.l]);
        expect(subshell.electrons).toBeGreaterThan(0);
      }
    }
  });
});

describe('电子排布辅助函数', () => {
  it('shellName 按顺序返回 K、L、M', () => {
    expect(shellName(0)).toBe('K');
    expect(shellName(1)).toBe('L');
    expect(shellName(2)).toBe('M');
    expect(shellName(3)).toBe('N');
  });

  it('outermostElectrons 返回最后一个非零层电子数', () => {
    expect(outermostElectrons([2, 8, 1])).toBe(1);
    expect(outermostElectrons([2, 8, 8])).toBe(8);
    expect(outermostElectrons([2, 8, 0])).toBe(8);
    expect(outermostElectrons([])).toBe(0);
  });

  it('superscript 转换数字为下标字符', () => {
    expect(superscript(1)).toBe('¹');
    expect(superscript(10)).toBe('¹⁰');
    expect(superscript(14)).toBe('¹⁴');
  });

  it('formatConfigurationText 解析排布式', () => {
    const terms = formatConfigurationText('1s2 2s2 2p6 3s1');
    expect(terms).toEqual([
      { orbital: '1s', electrons: '²' },
      { orbital: '2s', electrons: '²' },
      { orbital: '2p', electrons: '⁶' },
      { orbital: '3s', electrons: '¹' },
    ]);
  });

  it('缺失排布字符串时返回空数组', () => {
    expect(formatConfigurationText('')).toEqual([]);
  });
});

describe('缺失数据不猜测填充', () => {
  it('元素缺失的可选属性为 undefined 而非占位数值', () => {
    const nobleGasWithoutAffinity = elements.Ar;
    expect(nobleGasWithoutAffinity.electronAffinity).toBeUndefined();
    expect(nobleGasWithoutAffinity.electronegativity).toBeUndefined();
  });
});
