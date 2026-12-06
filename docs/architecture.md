# 架构（模块化单体）

> 桌面应用在 **`apps/desktop`**；路径以下均相对该包，除非写明 `packages/` / `services/`。

| 层 | 位置 |
|----|------|
| 功能 UI | `src/renderer/features/<name>/` |
| 壳 | `src/renderer/app/`（routes + nav + layout） |
| 主进程 | `src/main/modules/`、`src/main/core/` |
| Preload | `src/preload/` |
| IPC | `packages/ipc-contract` + zod |
| 长任务 | `src/main/workers/`（可选） |
| 本地库 | SQLite（main，按 feature 引入） |
| 纯共享 TS | `packages/shared` |
| 云端 API | `services/api/`（可选，M3+） |

依赖：renderer 不碰 Node；持久化走 IPC。

里程碑：先本地可用，再视需求接 Nest（M3 级）。

## 仓库目录

```
.
├── apps/desktop/              # Electron（electron-vite）
├── packages/
│   ├── ipc-contract/          # zod IPC 契约 + 测试
│   └── shared/                # 无 IO 的共享常量 / 类型
├── services/api/              # Nest 占位（默认不启用）
├── docs/
├── .cursor/
├── turbo.json
└── pnpm-workspace.yaml
```

## 新 feature

1. `renderer/features/<name>/`（`index.ts`、`pages/`、`README.md`）
2. `packages/ipc-contract` 声明 channel + Vitest
3. `main/modules/<name>/` 注册 handler
4. `preload` 暴露具名方法
5. `renderer/app/routes.tsx` + `nav.ts` 合并注册