# 基线记录（T0）

- 日期：2026-11-27
- 仓库：guo2157/chem3D，分支 main，HEAD df8386f
- Node v22.22.2 / npm 10.9.7

## 测试基线

- npm test：1 个测试文件，20 个用例全部通过，0 失败

## 构建基线

- npm run build：成功
  - dist/index.html 1.09 kB（gzip 0.64 kB）
  - dist/assets/index-*.css 33.93 kB（gzip 7.08 kB）
  - dist/assets/index-*.js 88.13 kB（gzip 28.90 kB）
  - dist/assets/ui-vendor-*.js 215.05 kB（gzip 71.08 kB）
  - dist/assets/three-*.js 530.46 kB（gzip 136.22 kB）
  - three chunk 仍超过 500 kB（既有警告，不处理）

## 视觉基线

- scripts/visual-check.mjs 已参数化：CHEM3D_BROWSER / CHEM3D_SHOT_DIR
- 服务器 Google Chrome 可用，截图输出到 docs/screenshots/baseline/
