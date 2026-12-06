import { useState } from 'react'

export function HomePage() {
  const [lastEcho, setLastEcho] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function handlePing() {
    setError(null)
    if (!window.api?.ping) {
      setError('请在桌面窗口中测试，浏览器预览没有 IPC')
      return
    }
    try {
      const result = await window.api.ping('脚手架 IPC 正常')
      setLastEcho(`${result.echo} · ${result.at}`)
    } catch (cause) {
      setLastEcho(null)
      setError(cause instanceof Error ? cause.message : 'IPC 调用失败')
    }
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-xl">
          <h1 className="text-[28px] font-semibold tracking-[-0.03em]">概览</h1>
          <p className="mt-1.5 text-sm text-muted-foreground">在 feature 模块里加页面，并在壳的路由与侧栏注册。</p>
        </div>
        <button
          type="button"
          onClick={() => void handlePing()}
          className="cursor-pointer rounded-md bg-primary px-3.5 py-2 text-sm font-medium text-primary-foreground transition-colors duration-150 hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          测试 app:ping
        </button>
      </header>

      {lastEcho ? <p className="text-sm text-muted-foreground">{lastEcho}</p> : null}
      {error ? <p className="text-sm text-danger">{error}</p> : null}

      <section className="rounded-lg border border-border bg-card px-5 py-4">
        <p className="text-sm font-medium">新功能先写 IPC 契约，再做界面。</p>
        <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
          channel 放在 packages/ipc-contract，handler 放在主进程模块，preload 只暴露具名方法。
        </p>
      </section>

      <section className="grid gap-3 sm:grid-cols-2">
        <article className="rounded-lg border border-border bg-card px-5 py-4">
          <p className="text-xs text-muted-foreground">示例通道</p>
          <p className="mt-2 text-base font-medium tracking-tight">app:ping</p>
        </article>
        <article className="rounded-lg border border-border bg-card px-5 py-4">
          <p className="text-xs text-muted-foreground">运行位置</p>
          <p className="mt-2 text-base font-medium tracking-tight">本地桌面</p>
        </article>
      </section>
    </div>
  )
}