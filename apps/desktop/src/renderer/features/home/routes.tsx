import type { RouteObject } from 'react-router-dom'
import { GuidePage } from './pages/GuidePage'
import { HomePage } from './pages/HomePage'

export const homeRoutes: RouteObject[] = [
  { path: '/', element: <HomePage /> },
  { path: '/guide', element: <GuidePage /> },
]