import { navItems } from '@renderer/app/nav'
import type { ShellIcon } from '@renderer/app/shell-nav'
import { cn } from '@renderer/lib/utils'
import { APP_DISPLAY_NAME } from '@modular/shared'
import { House, Layers } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const icons: Record<ShellIcon, LucideIcon> = {
  home: House,
  layers: Layers,
}

function groupNav() {
  const sections: { title: string; items: typeof navItems }[] = []
  for (const item of navItems) {
    const current = sections.find((section) => section.title === item.section)
    if (current) {
      current.items.push(item)
    } else {
      sections.push({ title: item.section, items: [item] })
    }
  }
  return sections
}

type SidebarProps = {
  collapsed: boolean
}

export function Sidebar({ collapsed }: SidebarProps) {
  const sections = groupNav()

  return (
    <aside
      className="flex h-full shrink-0 flex-col overflow-hidden border-r border-border bg-sidebar transition-[width] duration-200 motion-reduce:transition-none"
      style={{ width: collapsed ? 'var(--sidebar-width-collapsed)' : 'var(--sidebar-width)' }}
    >
      <div className={cn('flex items-center gap-2.5 py-4', collapsed ? 'justify-center px-2' : 'px-4')}>
        <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary text-sm font-semibold text-primary-foreground">
          M
        </div>
        {collapsed ? null : (
          <div className="min-w-0">
            <div className="truncate text-sm font-medium tracking-tight">{APP_DISPLAY_NAME}</div>
            <div className="text-xs text-muted-foreground">本地桌面</div>
          </div>
        )}
      </div>

      <nav className="flex-1 overflow-auto px-2 pb-3" aria-label="主导航">
        {sections.map((section) => (
          <div key={section.title} className="mt-2">
            {collapsed ? null : (
              <div className="px-2 py-1.5 text-[11px] font-medium text-muted-foreground">{section.title}</div>
            )}
            <div className="flex flex-col gap-0.5">
              {section.items.map((item) => {
                const Icon = icons[item.icon]
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    title={collapsed ? item.label : undefined}
                    aria-label={collapsed ? item.label : undefined}
                    className={({ isActive }) =>
                      cn(
                        'flex cursor-pointer items-center rounded-md text-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
                        collapsed ? 'mx-auto size-9 justify-center' : 'gap-2 px-2 py-1.5',
                        isActive
                          ? 'bg-primary/12 text-primary'
                          : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                      )
                    }
                  >
                    <Icon className="size-4 shrink-0" strokeWidth={1.75} />
                    {collapsed ? null : <span className="min-w-0 flex-1 truncate">{item.label}</span>}
                  </NavLink>
                )
              })}
            </div>
          </div>
        ))}
      </nav>
    </aside>
  )
}