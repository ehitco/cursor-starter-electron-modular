# AGENTS.md

**模板：Electron 模块化单体**（`docs/architecture.md`）

动手前：读 `docs/architecture.md`、`docs/vibe-ui.md`、当前任务涉及的 `apps/desktop/src/renderer/features/*/README.md`。

## 栈

TypeScript strict · pnpm · Electron · electron-vite 6 · Vite 8 · React 19 · shadcn (Radix) · Tailwind v4 · Zustand · Vitest · `packages/ipc-contract` + zod。

主进程：模块化 Node（不把 Nest 塞进 main）。云端 Nest：**按需**，非默认。

## 新功能

`apps/desktop/src/renderer/features/<name>/` → `packages/ipc-contract` → `src/main/modules` → `src/preload` → `renderer/app` routes/nav → 测试。

Skill：`.cursor/skills/electron-modular-dev/SKILL.md`

## 禁止

- `plugins/`、`plugin-sdk`、Plugin Host、manifest 权限体系
- Renderer 使用 Node/Electron；宽 IPC
- 擅自换栈（Tauri / 新 UI 库）或大范围无关改动

## 验证

`pnpm turbo typecheck` · 相关 Vitest