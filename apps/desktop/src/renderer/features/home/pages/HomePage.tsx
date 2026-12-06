import { useState } from 'react'

export function HomePage() {
  const [lastEcho, setLastEcho] = useState<string | null>(null)

  async function handlePing() {
    const result = await window.api.ping('脚手架 IPC 正常')
    setLastEcho(`${result.echo} @ ${result.at}`)
  }

  return (
    <div className="space-y-4">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">概览</h1>
        <p className="text-sm text-neutral-400">模块化单体脚手架：在此注册 feature 与 IPC。</p>
      </header>
      <button
        type="button"
        onClick={() => void handlePing()}
        className="rounded-md bg-white px-4 py-2 text-sm font-medium text-neutral-900 hover:bg-neutral-200"
      >
        测试 app:ping
      </button>
      {lastEcho ? <p className="text-sm text-neutral-300">{lastEcho}</p> : null}
    </div>
  )
}