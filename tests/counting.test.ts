import { describe, expect, it } from 'vitest';
import { buildCountingPhases, type CountingPhase } from '../src/modules/counting';
import { useStructureRegistry } from '../src/store/useStructureRegistry';

function structureById(id: string) {
  return useStructureRegistry.getState().byId[id];
}

/** 从一个 phases 数组中提取总计阶段 */
function totalPhase(phases: CountingPhase[]) {
  return phases[phases.length - 1];
}

describe('计数模块（buildCountingPhases 纯函数）', () => {
  it('SC（Po）顶点 8×1/8 = 1，无棱心/面心，总计 1', () => {
    const phases = buildCountingPhases(structureById('sc-po'));
    const total = totalPhase(phases);
    expect(total.siteCount).toBe(1);
    expect(total.partial).toBeCloseTo(1, 6);
    // 只有顶点和总计两个阶段（无 edge/face/interior）
    expect(phases).toHaveLength(2);
    expect(phases[0].label).toBe('顶点');
  });

  it('BCC（Fe）顶点 8×1/8 + 体心 1×1 = 2', () => {
    const phases = buildCountingPhases(structureById('bcc-fe'));
    const total = totalPhase(phases);
    expect(total.siteCount).toBe(2);
    expect(total.partial).toBeCloseTo(2, 6);
    // 顶点 + 体内 + 总计
    expect(phases).toHaveLength(3);
  });

  it('FCC（Cu）顶点 8×1/8 + 面心 6×1/2 = 4', () => {
    const phases = buildCountingPhases(structureById('fcc-cu'));
    const total = totalPhase(phases);
    expect(total.siteCount).toBe(4);
    expect(total.partial).toBeCloseTo(4, 6);
    // 顶点 + 面心 + 总计
    expect(phases).toHaveLength(3);
  });

  it('NaCl 顶点 8×1/8 + 面心 6×1/2 + 棱心 12×1/4 + 体心 1×1 = 8（4Na + 4Cl）', () => {
    const phases = buildCountingPhases(structureById('nacl'));
    const total = totalPhase(phases);
    expect(total.siteCount).toBe(8);
    expect(total.partial).toBeCloseTo(8, 6);
    // vertex + edge + face + interior + 总计
    expect(phases).toHaveLength(5);
  });

  it('CsCl 顶点 8×1/8 + 体心 1×1 = 2', () => {
    const phases = buildCountingPhases(structureById('cscl'));
    const total = totalPhase(phases);
    expect(total.siteCount).toBe(2);
    expect(total.partial).toBeCloseTo(2, 6);
  });

  it('Diamond 顶点 8×1/8 + 面心 6×1/2 + 四面体空隙 4×1 = 8', () => {
    const phases = buildCountingPhases(structureById('diamond'));
    const total = totalPhase(phases);
    // Diamond 有 8 个 FCC + 8 个四面体 = 16 sites，但 occupancy 均为 1
    // 顶点 8×1/8=1，面心 6×1/2=3，体内 4×1=4，总计 8
    expect(total.siteCount).toBe(8);
    expect(total.partial).toBeCloseTo(8, 6);
  });

  it('每个阶段公式非空且累计值递增', () => {
    const phases = buildCountingPhases(structureById('bcc-fe'));
    let previousPartial = 0;
    for (const phase of phases) {
      expect(phase.formula.length).toBeGreaterThan(0);
      expect(phase.partial).toBeGreaterThanOrEqual(previousPartial - 1e-9);
      previousPartial = phase.partial;
    }
  });

  it('总计阶段 focus 为 null，contribution 为 1', () => {
    for (const id of ['sc-po', 'bcc-fe', 'fcc-cu', 'nacl', 'cscl', 'diamond']) {
      const total = totalPhase(buildCountingPhases(structureById(id)));
      expect(total.focus).toBeNull();
      expect(total.contribution).toBe(1);
    }
  });
});
