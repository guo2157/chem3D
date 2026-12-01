import { elementColors } from '../data/structures';

/**
 * 元素自定义配色工具。
 *
 * 核心原则：颜色按元素符号统一管理，而不是按原子 ID 单独设置。
 * 颜色优先级：用户自定义颜色 → 系统默认 elementColors → 未知元素兜底灰。
 */

/** 未知元素的兜底颜色（与 elementColors 未命中时的默认灰一致）。 */
export const FALLBACK_ELEMENT_COLOR = '#8A94A6';

/** localStorage 存储键：全局按元素符号持久化，不按模型 ID 保存。 */
export const ELEMENT_COLOR_STORAGE_KEY = 'chem3d-element-colors';

/** 合法的六位十六进制颜色，例如 #8B5CF6。 */
const HEX_COLOR_RE = /^#[0-9a-fA-F]{6}$/;

/** 校验颜色格式：只允许合法的六位十六进制颜色。 */
export function isValidHexColor(color: unknown): color is string {
  return typeof color === 'string' && HEX_COLOR_RE.test(color);
}

/**
 * 统一元素颜色解析函数。
 *
 * @param element 元素符号，例如 'Na'
 * @param overrides 用户自定义颜色表（按元素符号）
 * @returns 解析后的十六进制颜色
 */
export function resolveElementColor(
  element: string,
  overrides: Record<string, string> = {},
): string {
  const custom = overrides[element];
  if (custom && isValidHexColor(custom)) return custom;
  return elementColors[element] ?? FALLBACK_ELEMENT_COLOR;
}

const storage = typeof localStorage === 'undefined' ? null : localStorage;

/**
 * 从 localStorage 读取用户自定义元素颜色。
 *
 * 读取失败、JSON 损坏、字段非法或存储不可用时，安全回退为空表（即全部使用默认配色）。
 * 非法条目会被逐条剔除，不会导致整个页面白屏。
 */
export function loadElementColorOverrides(): Record<string, string> {
  if (!storage) return {};
  try {
    const raw = storage.getItem(ELEMENT_COLOR_STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) return {};
    const result: Record<string, string> = {};
    for (const [key, value] of Object.entries(parsed)) {
      // 元素符号只允许 1~3 位字母（兼容 Uue 类临时命名），颜色必须是合法六位十六进制
      if (/^[A-Za-z]{1,3}$/.test(key) && isValidHexColor(value)) {
        result[key] = value;
      }
    }
    return result;
  } catch {
    return {};
  }
}

/**
 * 将用户自定义元素颜色写入 localStorage。
 * 空表时直接移除存储键，保持存储干净。
 */
export function saveElementColorOverrides(overrides: Record<string, string>): void {
  if (!storage) return;
  try {
    const entries = Object.entries(overrides).filter(([, value]) => isValidHexColor(value));
    if (entries.length === 0) {
      storage.removeItem(ELEMENT_COLOR_STORAGE_KEY);
      return;
    }
    storage.setItem(ELEMENT_COLOR_STORAGE_KEY, JSON.stringify(Object.fromEntries(entries)));
  } catch {
    // 存储不可用（隐私模式 / 配额满）时静默失败，仅本次会话内生效
  }
}
