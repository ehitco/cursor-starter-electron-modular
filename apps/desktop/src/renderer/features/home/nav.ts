import type { ShellNavItem } from '@renderer/app/shell-nav'

export type HomeNavItem = ShellNavItem

export const homeNavItems: HomeNavItem[] = [
  { to: '/', label: '概览', end: true, section: '工作台', icon: 'home' },
  { to: '/guide', label: '约定', section: '工作台', icon: 'layers' },
]