// @vitest-environment jsdom
import { describe, expect, it, beforeEach } from 'vitest';
import {
  ELEMENT_COLOR_STORAGE_KEY,
  FALLBACK_ELEMENT_COLOR,
  isValidHexColor,
  loadElementColorOverrides,
  resolveElementColor,
  saveElementColorOverrides,
} from '../src/utils/elementColors';
import { elementColors } from '../src/data/structures';
import { useAppStore } from '../src/store/useAppStore';

describe('isValidHexColor', () => {
  it('接受合法的六位十六进制颜色', () => {
    expect(isValidHexColor('#8B5CF6')).toBe(true);
    expect(isValidHexColor('#22a06b')).toBe(true);
    expect(isValidHexColor('#000000')).toBe(true);
  });

  it('拒绝非法颜色', () => {
    expect(isValidHexColor('#8B5CF')).toBe(false);   // 5 位
    expect(isValidHexColor('8B5CF6')).toBe(false);   // 缺少 #
    expect(isValidHexColor('#GGHHII')).toBe(false);  // 非法字符
    expect(isValidHexColor('red')).toBe(false);
    expect(isValidHexColor('')).toBe(false);
    expect(isValidHexColor(undefined)).toBe(false);
    expect(isValidHexColor(null)).toBe(false);
    expect(isValidHexColor(123)).toBe(false);
  });
});

describe('resolveElementColor', () => {
  it('无自定义时使用系统默认 elementColors', () => {
    expect(resolveElementColor('Na')).toBe(elementColors.Na);
    expect(resolveElementColor('Cl')).toBe(elementColors.Cl);
    expect(resolveElementColor('Na', {})).toBe(elementColors.Na);
  });

  it('自定义颜色优先于系统默认颜色', () => {
    expect(resolveElementColor('Na', { Na: '#8B5CF6' })).toBe('#8B5CF6');
    expect(resolveElementColor('Cl', { Cl: '#22A06B' })).toBe('#22A06B');
  });

  it('未知元素使用兜底灰色', () => {
    expect(resolveElementColor('Xx')).toBe(FALLBACK_ELEMENT_COLOR);
    expect(resolveElementColor('Xx', {})).toBe(FALLBACK_ELEMENT_COLOR);
  });

  it('自定义颜色非法时回退默认颜色', () => {
    expect(resolveElementColor('Na', { Na: 'not-a-color' })).toBe(elementColors.Na);
  });

  it('不污染系统默认 elementColors', () => {
    const before = elementColors.Na;
    resolveElementColor('Na', { Na: '#8B5CF6' });
    expect(elementColors.Na).toBe(before);
  });
});

describe('localStorage 持久化', () => {
  beforeEach(() => {
    localStorage.removeItem(ELEMENT_COLOR_STORAGE_KEY);
  });

  it('保存后可读取', () => {
    saveElementColorOverrides({ Na: '#8B5CF6', Cl: '#22A06B' });
    expect(loadElementColorOverrides()).toEqual({ Na: '#8B5CF6', Cl: '#22A06B' });
  });

  it('空表保存时清除存储键', () => {
    saveElementColorOverrides({ Na: '#8B5CF6' });
    saveElementColorOverrides({});
    expect(localStorage.getItem(ELEMENT_COLOR_STORAGE_KEY)).toBeNull();
    expect(loadElementColorOverrides()).toEqual({});
  });

  it('JSON 损坏时安全回退为空表', () => {
    localStorage.setItem(ELEMENT_COLOR_STORAGE_KEY, '{broken json');
    expect(loadElementColorOverrides()).toEqual({});
  });

  it('非对象数据回退为空表', () => {
    localStorage.setItem(ELEMENT_COLOR_STORAGE_KEY, '["Na"]');
    expect(loadElementColorOverrides()).toEqual({});
    localStorage.setItem(ELEMENT_COLOR_STORAGE_KEY, '"Na"');
    expect(loadElementColorOverrides()).toEqual({});
    localStorage.setItem(ELEMENT_COLOR_STORAGE_KEY, '42');
    expect(loadElementColorOverrides()).toEqual({});
  });

  it('逐条剔除非法条目（非法颜色 / 非法元素键）', () => {
    localStorage.setItem(
      ELEMENT_COLOR_STORAGE_KEY,
      JSON.stringify({ Na: '#8B5CF6', Cl: 'bad-color', 'NaCl': '#22A06B', '': '#000000', O: 42 }),
    );
    // NaCl 含 4 个字母 > 3，视为非法键；空键与数字颜色也被剔除
    expect(loadElementColorOverrides()).toEqual({ Na: '#8B5CF6' });
  });
});

describe('useAppStore 元素颜色状态', () => {
  beforeEach(() => {
    localStorage.removeItem(ELEMENT_COLOR_STORAGE_KEY);
    useAppStore.getState().resetElementColors();
  });

  it('setElementColor 按元素符号设置并持久化', () => {
    useAppStore.getState().setElementColor('Na', '#8B5CF6');
    expect(useAppStore.getState().elementColorOverrides).toEqual({ Na: '#8B5CF6' });
    expect(loadElementColorOverrides()).toEqual({ Na: '#8B5CF6' });
  });

  it('setElementColor 不影响其他元素', () => {
    const store = useAppStore.getState();
    store.setElementColor('Na', '#8B5CF6');
    store.setElementColor('Cl', '#22A06B');
    store.setElementColor('Na', '#111111');
    expect(useAppStore.getState().elementColorOverrides).toEqual({ Na: '#111111', Cl: '#22A06B' });
  });

  it('setElementColor 拒绝非法颜色与非法元素符号', () => {
    const store = useAppStore.getState();
    store.setElementColor('Na', 'not-a-color');
    store.setElementColor('NaCl', '#8B5CF6');
    store.setElementColor('', '#8B5CF6');
    expect(useAppStore.getState().elementColorOverrides).toEqual({});
  });

  it('resetElementColor 删除指定元素 override，保留其他元素', () => {
    const store = useAppStore.getState();
    store.setElementColor('Na', '#8B5CF6');
    store.setElementColor('Cl', '#22A06B');
    store.resetElementColor('Na');
    expect(useAppStore.getState().elementColorOverrides).toEqual({ Cl: '#22A06B' });
    // 恢复后解析回系统默认色
    expect(resolveElementColor('Na', useAppStore.getState().elementColorOverrides)).toBe(elementColors.Na);
  });

  it('resetElementColors 清空全部 override 并清理 localStorage', () => {
    const store = useAppStore.getState();
    store.setElementColor('Na', '#8B5CF6');
    store.setElementColor('Cl', '#22A06B');
    store.resetElementColors();
    expect(useAppStore.getState().elementColorOverrides).toEqual({});
    expect(localStorage.getItem(ELEMENT_COLOR_STORAGE_KEY)).toBeNull();
  });

  it('同一种元素在不同晶体模型间共享自定义颜色（按元素符号全局持久化）', () => {
    useAppStore.getState().setElementColor('Cl', '#22A06B');
    // 模拟 NaCl → CsCl 切换后，Cl 的 override 仍然存在
    expect(useAppStore.getState().elementColorOverrides.Cl).toBe('#22A06B');
    expect(resolveElementColor('Cl', useAppStore.getState().elementColorOverrides)).toBe('#22A06B');
  });
});
