# 阶段报告 · 一期 A（重构）

- 日期：2026-11-27
- 范围：T0 准备 + T1 通用晶胞几何 + T2 SceneManager 接入 + T3 去特判/能力开关/标签 DOM 化

## 提交列表

| commit | message |
|---|---|
| 531de26 | chore(plan): 记录基线与决策日志，视觉检查脚本参数化 |
| a441f60 | feat(math): 通用晶胞几何与右手系坐标映射 toWorld |
| d5f14bb | refactor(engine): SceneManager 使用通用晶胞几何与 toWorld |
| c69cfd2 | refactor: 删除模型 id 特判，引入能力开关，标签 DOM 化，formatFraction 通用化 |

## 检查结果

- tsc：✅ 0 错误
- test：通过 34 / 失败 0（基线 20，新增 14）
- build：✅ 成功
  - dist/index.html 1.09 kB
  - dist/assets/index-*.css 33.93 kB
  - dist/assets/index-*.js 90.18 kB
  - dist/assets/ui-vendor-*.js 215.05 kB
  - dist/assets/three-*.js 529.10 kB
- innerHTML 残留：0 处
- 模型 id 特判残留（bcc-fe / fcc-cu）：0 处（教学模式 bcc-fe 除外，待二期处理）

## 视觉对比

- 服务器无 GUI，未运行 visual-check。构建后的产物通过 tsc + 单元测试验证功能正确性。
- 坐标映射修正（toWorld）对立方模型的预期影响：b 轴方向反转，其余原子/键/边框/截断不变。`textbook` 视角方向已调整以补偿。

## 偏离设计 / 自主决策

1. **vite.config.js / vite.config.d.ts 删除**（T0）：仓库根存在旧编译产物且被 git 跟踪，遮蔽了 vite.config.ts 中的 manualChunks 配置。删除后构建由单包拆为 three/ui-vendor/index 三个 chunk，行为与作者意图一致。
2. **@testing-library/jest-dom@^6**（T0）：最新 8.x 要求 vitest>=5，与仓库 vitest 4 冲突，降级到兼容的 6.x 版本。
3. **浏览器路径参数化**（T0）：`CHEM3D_BROWSER` / `CHEM3D_SHOT_DIR` 环境变量覆盖默认值。
4. **CameraPreset 扩展**（T3）：新增 `'100'` 和 `'001'` 两个六方晶系视角预设，避免 capabilities.ts 类型报错。
5. **formatFraction 替换方式**（T3）：用 Python 脚本精确替换函数体，避免 heredoc 限制和 `remote_edit` 行尾匹配问题。

以上均为 Agent 自主决定，待用户复核。

## 遗留问题与风险

- 教学模式中仍硬编码 `bcc-fe`（App.tsx），二期改为按 `templateId` 查找教学方案。
- 未运行视觉对比（服务器无 GUI），建议在本地 pull 后运行 `CHEM3D_BROWSER=/path/to/chrome node scripts/visual-check.mjs` 确认。

## 工作区状态

- git status：干净
- 未 push（仅本地 main 提交）
