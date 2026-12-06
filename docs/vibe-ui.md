# vibe-ui（复制后按项目修改）

默认表面采用 [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) 里的 **Linear**：近黑或纸白画布、发丝分割线、单一薰衣草强调色 `#5e6ad2`。强调色只用于当前导航、主按钮和焦点，不铺大色块。

字体用系统界面字体（SF Pro / Segoe UI），标题略收字距。圆角 `8px`。侧栏展开 240px，折叠后约 68px。

## 主题

右上角三个状态：跟随系统、亮色、暗色。选择写入 `localStorage`（`modular-theme`）。亮色与暗色用 `html.dark` 切换，不依赖写死的媒体查询。

侧栏折叠写入 `modular-sidebar`。

## 页面

Feature 页：标题 + 一行说明 + 一个主操作。卡片用 `bg-card` 和 `border-border`。表单内容再收窄，不要做成纯表格后台。