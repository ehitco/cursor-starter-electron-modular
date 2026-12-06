# main/workers

长任务、CPU 密集逻辑放 Worker 线程；通过 IPC 汇报进度（契约仍在 `packages/ipc-contract`）。