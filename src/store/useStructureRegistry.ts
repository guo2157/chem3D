import { create } from 'zustand';
import type { CrystalStructure } from '../types/crystal';
import { structures as builtinStructures } from '../data/structures';
import { buildStructure, validateDraft, type StructureDraft } from '../data/builders/buildStructure';

const STORAGE_KEY = 'chem3d-user-structures';

interface PersistedEntry {
  schemaVersion: number;
  draft: StructureDraft;
  id: string;
  createdAt: string;
  updatedAt?: string;
}

interface PersistedData {
  schemaVersion: number;
  structures: PersistedEntry[];
}

function loadFromStorage(): CrystalStructure[] {
  if (typeof localStorage === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const data: PersistedData = JSON.parse(raw);
    if (!data || data.schemaVersion !== 1) return [];
    const results: CrystalStructure[] = [];
    for (const entry of data.structures) {
      try {
        const errors = validateDraft(entry.draft);
        if (errors.some((e) => e.level === 'error')) continue;
        const s = buildStructure(entry.draft, { id: entry.id });
        results.push({ ...s, metadata: { ...s.metadata, createdAt: entry.createdAt, updatedAt: entry.updatedAt } });
      } catch {
        continue;
      }
    }
    return results;
  } catch {
    return [];
  }
}

function saveToStorage(entries: PersistedEntry[]): void {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ schemaVersion: 1, structures: entries }));
  } catch { /* quota exceeded — silently fail */ }
}

interface StructureRegistryState {
  builtin: CrystalStructure[];
  user: CrystalStructure[];
  all: CrystalStructure[];
  byId: Record<string, CrystalStructure>;
  add: (draft: StructureDraft) => CrystalStructure;
  update: (id: string, draft: StructureDraft) => CrystalStructure;
  duplicate: (id: string) => CrystalStructure | null;
  remove: (id: string) => void;
  importJson: (text: string) => { added: number; skipped: number; errors: string[] };
  exportJson: (ids?: string[]) => string;
}

const initialUserStructures = loadFromStorage();

function buildIndices(user: CrystalStructure[]) {
  const all = [...builtinStructures, ...user];
  const byId: Record<string, CrystalStructure> = {};
  for (const s of all) byId[s.id] = s;
  return { all, byId };
}

export const useStructureRegistry = create<StructureRegistryState>((set, get) => {
  const saved = [...initialUserStructures];

  return {
    builtin: builtinStructures,
    user: saved,
    ...buildIndices(saved),

    add: (draft) => {
      const errors = validateDraft(draft);
      if (errors.some((e) => e.level === 'error')) {
        throw new Error('Validation failed: ' + errors.filter((e) => e.level === 'error').map((e) => e.message).join('; '));
      }
      const structure = buildStructure(draft);
      const { user: prev } = get();
      const next = [...prev, structure];
      const { all, byId } = buildIndices(next);

      const entries: PersistedEntry[] = next.map((s) => ({
        schemaVersion: 1,
        draft: {
          templateId: s.templateId!,
          elements: (() => {
            const map: Record<string, string> = {};
            for (const site of s.sites) {
              const role = site.id.replace(/\d+$/, '');
              map['A'] = site.element;
            }
            return map;
          })(),
          a: s.cell.a,
          c: s.cell.c !== s.cell.a ? s.cell.c : undefined,
          name: s.name,
          aliases: s.aliases,
          teachingSummary: s.teaching.summary,
          source: s.metadata.source,
          sourceUrl: s.metadata.sourceUrl,
        },
        id: s.id,
        createdAt: s.metadata.createdAt || new Date().toISOString(),
        updatedAt: s.metadata.updatedAt,
      }));
      saveToStorage(entries);

      set({ user: next, all, byId });
      return structure;
    },

    update: (id, draft) => {
      const { user: prev } = get();
      const structure = buildStructure(draft, { id });
      structure.metadata.updatedAt = new Date().toISOString();
      const next = prev.map((s) => (s.id === id ? structure : s));
      const { all, byId } = buildIndices(next);

      const entries: PersistedEntry[] = next.map((s) => ({
        schemaVersion: 1,
        draft: {
          templateId: s.templateId!,
          elements: { A: s.sites[0]?.element || '' },
          a: s.cell.a,
          c: s.cell.c !== s.cell.a ? s.cell.c : undefined,
          name: s.name,
        },
        id: s.id,
        createdAt: s.metadata.createdAt || new Date().toISOString(),
        updatedAt: s.metadata.updatedAt,
      }));
      saveToStorage(entries);

      set({ user: next, all, byId });
      return structure;
    },

    duplicate: (id) => {
      const { byId } = get();
      const source = byId[id];
      if (!source) return null;
      const newId = `u-${source.templateId || 'dup'}-copy-${Math.random().toString(36).slice(2, 8)}`;
      const copy = { ...source, id: newId, origin: 'user' as const, metadata: { ...source.metadata, status: 'experimental' as const, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() } };
      const { user: prev } = get();
      const next = [...prev, copy];
      const { all, byId: newById } = buildIndices(next);
      set({ user: next, all, byId: newById });
      return copy;
    },

    remove: (id) => {
      const { user: prev } = get();
      const next = prev.filter((s) => s.id !== id);
      const { all, byId } = buildIndices(next);
      const entries = next.map((s) => ({
        schemaVersion: 1,
        draft: {
          templateId: s.templateId!,
          elements: { A: s.sites[0]?.element || '' },
          a: s.cell.a,
          c: s.cell.c !== s.cell.a ? s.cell.c : undefined,
          name: s.name,
        },
        id: s.id,
        createdAt: s.metadata.createdAt || '',
        updatedAt: s.metadata.updatedAt,
      }));
      saveToStorage(entries);
      set({ user: next, all, byId });
    },

    importJson: (text) => {
      const result = { added: 0, skipped: 0, errors: [] as string[] };
      try {
        const data: PersistedData = JSON.parse(text);
        if (!data || data.schemaVersion !== 1) {
          result.errors.push('schemaVersion 不兼容');
          return result;
        }
        const { user: prev } = get();
        for (const entry of data.structures) {
          if (!entry.draft || !entry.draft.templateId) { result.skipped++; continue; }
          const errors = validateDraft(entry.draft);
          if (errors.some((e) => e.level === 'error')) { result.skipped++; continue; }
          try {
            const s = buildStructure(entry.draft, { id: entry.id });
            prev.push({ ...s, metadata: { ...s.metadata, createdAt: entry.createdAt, updatedAt: entry.updatedAt } });
            result.added++;
          } catch {
            result.skipped++;
          }
        }
        const { all, byId } = buildIndices(prev);
        const entries: PersistedEntry[] = prev.map((s) => ({
          schemaVersion: 1,
          draft: { templateId: s.templateId!, elements: { A: s.sites[0]?.element || '' }, a: s.cell.a, c: s.cell.c !== s.cell.a ? s.cell.c : undefined, name: s.name },
          id: s.id,
          createdAt: s.metadata.createdAt || '',
          updatedAt: s.metadata.updatedAt,
        }));
        saveToStorage(entries);
        set({ user: prev, all, byId });
      } catch (err: any) {
        result.errors.push('JSON 解析失败: ' + (err?.message || ''));
      }
      return result;
    },

    exportJson: (ids) => {
      const { user } = get();
      const target = ids ? user.filter((s) => ids.includes(s.id)) : user;
      const entries: PersistedEntry[] = target.map((s) => ({
        schemaVersion: 1,
        draft: {
          templateId: s.templateId!,
          elements: { A: s.sites[0]?.element || '' },
          a: s.cell.a,
          c: s.cell.c !== s.cell.a ? s.cell.c : undefined,
          name: s.name,
        },
        id: s.id,
        createdAt: s.metadata.createdAt || '',
        updatedAt: s.metadata.updatedAt,
      }));
      return JSON.stringify({ schemaVersion: 1, structures: entries }, null, 2);
    },
  };
});

/** 纯函数：按 id 查找结构（测试用），回退到 nacl */
export function structureById(id: string): CrystalStructure {
  const state = useStructureRegistry.getState();
  return state.byId[id] || state.byId['nacl'];
}
