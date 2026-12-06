const rules = [
  '侧栏可折叠。展开时显示分组和名称，收起后只留图标。',
  '右上角切换亮色、暗色，或跟随系统。选择会记在本机。',
  '颜色只用语义 token。强调色只出现在当前项、主按钮和焦点环上。',
]

export function GuidePage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-[28px] font-semibold tracking-[-0.03em]">约定</h1>
        <p className="mt-1.5 text-sm text-muted-foreground">壳负责导航与表面，功能页只填内容。</p>
      </header>
      <ul className="divide-y divide-border overflow-hidden rounded-lg border border-border bg-card">
        {rules.map((rule) => (
          <li key={rule} className="px-5 py-3.5 text-sm leading-6">
            {rule}
          </li>
        ))}
      </ul>
    </div>
  )
}