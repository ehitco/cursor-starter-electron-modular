import { useEffect, useState } from 'react'
import { Sidebar } from '@renderer/app/layout/Sidebar'
import { TopBar } from '@renderer/app/layout/TopBar'
import { useRoutes } from 'react-router-dom'
import type { RouteObject } from 'react-router-dom'

const SIDEBAR_KEY = 'modular-sidebar'

type AppShellProps = {
  routes: RouteObject[]
}

export function AppShell({ routes }: AppShellProps) {
  const element = useRoutes(routes)
  const [collapsed, setCollapsed] = useState(() => localStorage.getItem(SIDEBAR_KEY) === '1')

  useEffect(() => {
    localStorage.setItem(SIDEBAR_KEY, collapsed ? '1' : '0')
  }, [collapsed])

  return (
    <div className="flex h-screen overflow-hidden bg-background text-foreground">
      <Sidebar collapsed={collapsed} />
      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar collapsed={collapsed} onToggleSidebar={() => setCollapsed((value) => !value)} />
        <main className="min-h-0 flex-1 overflow-auto px-8 py-7">
          <div className="mx-auto w-full max-w-5xl">{element}</div>
        </main>
      </div>
    </div>
  )
}