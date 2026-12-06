import type { RouteObject } from 'react-router-dom'
import { homeRoutes } from '@renderer/features/home'

/** 在此合并各 feature 导出的 routes */
export const appRoutes: RouteObject[] = [...homeRoutes]