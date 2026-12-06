export type HomeNavItem = {
  to: string
  label: string
  end?: boolean
}

export const homeNavItems: HomeNavItem[] = [{ to: '/', label: '概览', end: true }]