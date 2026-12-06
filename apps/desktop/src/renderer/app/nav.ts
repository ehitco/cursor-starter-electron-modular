import type { HomeNavItem } from '@renderer/features/home'
import { homeNavItems } from '@renderer/features/home'
import type { ShellNavItem } from '@renderer/app/shell-nav'

export type NavItem = ShellNavItem

/** 侧栏导航项：各 feature 导出 nav，在此合并 */
export const navItems: NavItem[] = [...homeNavItems]

export type { HomeNavItem }