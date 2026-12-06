export type ShellIcon = 'home' | 'layers'

export type ShellNavItem = {
  to: string
  label: string
  section: string
  icon: ShellIcon
  end?: boolean
  badge?: string
}