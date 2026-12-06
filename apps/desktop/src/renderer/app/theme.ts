export type ThemeChoice = 'light' | 'dark' | 'system'

const THEME_KEY = 'modular-theme'

export function readTheme(): ThemeChoice {
  const value = localStorage.getItem(THEME_KEY)
  if (value === 'light' || value === 'dark' || value === 'system') return value
  return 'system'
}

export function applyTheme(choice: ThemeChoice): void {
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  const dark = choice === 'dark' || (choice === 'system' && systemDark)
  document.documentElement.classList.toggle('dark', dark)
  localStorage.setItem(THEME_KEY, choice)
}