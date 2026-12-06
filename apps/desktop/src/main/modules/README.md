# main/modules

按领域划分子目录，每个目录 `index.ts` 导出 `register*Handlers()`，由 `main/core/register-ipc.ts` 统一调用。

可选：SQLite 访问层放在同模块或 `main/core/db/`。