import type { HomeNavItem } from '@renderer/features/home'
import { homeNavItems } from '@renderer/features/home'

export type NavItem = HomeNavItem

/** 侧栏导航项：各 feature 导出 nav，在此合并 */
export const navItems: NavItem[] = [...homeNavItems]