/** shadcn `cn()` 等共享工具放此；UI 组件在 `components/ui/` */
export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ')
}