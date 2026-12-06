import { navItems } from '@renderer/app/nav'
import { APP_DISPLAY_NAME } from '@modular/shared'
import { NavLink, useRoutes } from 'react-router-dom'
import type { RouteObject } from 'react-router-dom'

type AppShellProps = {
  routes: RouteObject[]
}

export function AppShell({ routes }: AppShellProps) {
  const element = useRoutes(routes)

  return (
    <div className="flex min-h-screen bg-neutral-950 text-neutral-100">
      <aside
        className="shrink-0 border-r border-neutral-800 bg-neutral-900"
        style={{ width: 'var(--sidebar-width)' }}
      >
        <div className="px-4 py-5 text-sm font-semibold tracking-tight">{APP_DISPLAY_NAME}</div>
        <nav className="flex flex-col gap-1 px-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                [
                  'rounded-md px-3 py-2 text-sm transition-colors',
                  isActive ? 'bg-neutral-800 text-white' : 'text-neutral-400 hover:bg-neutral-800/60 hover:text-neutral-100',
                ].join(' ')
              }
              end={item.end}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="flex-1 overflow-auto p-8">
        <div className="mx-auto w-full max-w-5xl">{element}</div>
      </main>
    </div>
  )
}