# @modular/ipc-contract

主进程、preload、renderer 共享的 IPC channel 与 zod schema。

- 每个 feature 一组 `*.ts`（或子目录），在此 `export`
- 新 channel 必须附带 Vitest（合法 / 非法 payload）