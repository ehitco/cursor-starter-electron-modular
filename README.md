# Electron 模块化单体 — 跨端桌面脚手架

基于 **Electron · electron-vite · React · TypeScript · pnpm · Turbo · zod IPC · shadcn / Tailwind** 技术栈的跨端（macOS / Windows / Linux）桌面应用脚手架。开箱即用的 monorepo 目录与 Cursor Agent 规则，便于后续同类工具项目 clone 后快速迭代功能模块。

## 环境要求

- Node.js ≥ 22  
- pnpm ≥ 10（仓库根目录已声明 `packageManager`）

首次安装后若 Electron 未就绪：先 `pnpm approve-builds` 允许 `electron`、`esbuild`；仍报错（如缺少 `electron/dist`）时按 [.cursor/rules/electron-install-cn.mdc](.cursor/rules/electron-install-cn.mdc) 使用 **electron-fix**（可参考 [掘金排查说明](https://juejin.cn/post/7511218524371615783)）。

## 快速开始

```bash
pnpm install
pnpm dev          # 开发 @modular/desktop
pnpm build        # 生产构建桌面应用
pnpm typecheck    # Turbo 全仓类型检查
pnpm test         # ipc-contract 等 Vitest
```

## 技术栈

| 类别 | 选型 |
|------|------|
| 桌面 | Electron 36+、electron-vite 6 |
| 前端 | React 19、React Router、Tailwind CSS 4 |
| 状态 | Zustand（按 feature 切片） |
| 构建 | Vite 6、pnpm workspace、Turborepo |
| IPC | `packages/ipc-contract` + zod，窄 preload |
| UI 规范 | shadcn（Radix）语义 token，见 `docs/vibe-ui.md` |
| 云端（可选） | `services/api/` Nest 占位，M3+ 再启用 |

架构细则与分层约定见 [`docs/architecture.md`](docs/architecture.md)。Agent 协作见 [`AGENTS.md`](AGENTS.md)。

## 目录总览

```
.
├── apps/desktop/                    # Electron 应用（electron-vite）
│   └── src/
│       ├── main/
│       │   ├── core/                # 窗口、IPC 总注册
│       │   ├── modules/             # 按领域 ipcMain handler
│       │   └── workers/             # 可选长任务
│       ├── preload/                 # contextBridge 具名 API
│       └── renderer/
│           ├── app/                 # 壳：路由、导航、布局
│           ├── features/<name>/     # 功能模块（页面、nav、routes）
│           ├── components/ui/       # shadcn 组件
│           └── lib/
├── packages/
│   ├── ipc-contract/                # channel 定义 + Vitest
│   └── shared/                      # 纯 TS 共享（非 IPC）
├── services/api/                    # 可选 Nest API 占位
├── docs/                            # architecture、vibe-ui
└── .cursor/                         # rules、skills（新 feature 工作流）
```

## 常用路径速查

| 路径 | 作用 |
|------|------|
| `apps/desktop/src/renderer/features/<name>/` | 新功能 UI 与模块 `README.md` |
| `apps/desktop/src/renderer/app/routes.tsx` | 合并各 feature 路由 |
| `apps/desktop/src/renderer/app/nav.ts` | 合并侧栏导航 |
| `packages/ipc-contract/src/` | 新增 IPC channel 与 schema 测试 |
| `apps/desktop/src/main/modules/` | 实现 handler |
| `apps/desktop/src/preload/` | 向 renderer 暴露 API |

## 新增功能模块（概要）

1. 在 `renderer/features/<name>/` 建页面，并更新 `README.md`（验收与 IPC 列表）。  
2. 在 `ipc-contract` 定义 channel + Vitest。  
3. 在 `main/modules` 注册 handler，`preload` 暴露方法。  
4. 在 `app/routes.tsx`、`app/nav.ts` 注册。  
5. `pnpm typecheck` 与相关测试通过后再合入。

详细 checklist：`.cursor/skills/electron-modular-dev/workflow.md`。

## 复制后定制

fork 或 template 出新项目时，建议修改：

- `packages/shared` 中的应用显示名等业务常量  
- `docs/vibe-ui.md` 中的产品气质与布局说明  
- `AGENTS.md` 中的项目名与里程碑说明  

## 许可证

本项目以 [MIT](LICENSE) 协议开源。