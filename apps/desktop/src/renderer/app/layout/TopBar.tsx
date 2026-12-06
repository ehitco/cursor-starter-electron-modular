import { useEffect, useState } from 'react'
import { applyTheme, readTheme } from '@renderer/app/theme'
import type { ThemeChoice } from '@renderer/app/theme'
import { cn } from '@renderer/lib/utils'
import { Monitor, Moon, PanelLeft, Sun } from 'lucide-react'

const choices: { id: ThemeChoice; label: string; icon: typeof Sun }[] = [
  { id: 'system', label: '跟随系统', icon: Monitor },
  { id: 'light', label: '亮色', icon: Sun },
  { id: 'dark', label: '暗色', icon: Moon },
]

type TopBarProps = {
  collapsed: boolean
  onToggleSidebar: () => void
}

export function TopBar({ collapsed, onToggleSidebar }: TopBarProps) {
  const [choice, setChoice] = useState<ThemeChoice>(() => readTheme())

  useEffect(() => {
    applyTheme(choice)
    if (choice !== 'system') return
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => applyTheme('system')
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [choice])

  return (
    <header className="flex h-12 shrink-0 items-center justify-between border-b border-border px-4">
      <button
        type="button"
        onClick={onToggleSidebar}
        aria-pressed={collapsed}
        aria-label={collapsed ? '展开侧栏' : '折叠侧栏'}
        className="inline-flex size-8 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        <PanelLeft className="size-4" strokeWidth={1.75} />
      </button>

      <div className="flex items-center gap-3">
        <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
          <span className="size-1.5 rounded-full bg-primary" />
          本地
        </span>
        <div className="flex items-center rounded-md border border-border p-0.5" role="group" aria-label="主题">
          {choices.map((item) => {
            const Icon = item.icon
            const selected = choice === item.id
            return (
              <button
                key={item.id}
                type="button"
                aria-label={item.label}
                aria-pressed={selected}
                onClick={() => setChoice(item.id)}
                className={cn(
                  'inline-flex size-7 cursor-pointer items-center justify-center rounded-[5px] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
                  selected ? 'bg-muted text-foreground' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                <Icon className="size-3.5" strokeWidth={1.75} />
              </button>
            )
          })}
        </div>
      </div>
    </header>
  )
}