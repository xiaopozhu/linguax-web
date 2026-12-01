---
title: 开发者配置指南
description: "面向开发者的 LinguaX macOS 配置蓝图：平滑滚动、按应用覆盖、Space 与终端鼠标快捷动作、编程输入法规则与 AIx。"
keywords:
  - Mac 开发者鼠标设置
  - Mac IDE 输入法切换
  - 开发者鼠标映射
  - macOS 编程鼠标快捷键
---

# 开发者配置指南

开发者每天都在 IDE、终端、满屏文档与 PR 的浏览器以及团队聊天软件之间高频切换。这份配置蓝图帮你把 LinguaX 调校到位：导航可预期、代码编辑器保持利落滚动，切回终端时键盘绝不会误停在中文输入法里。

## 推荐配置蓝图一览

```mermaid
flowchart TD
    S([开发者工作流]) --> M[1. Mouse：平滑滚动 + IDE/终端按应用关闭<br/>+ 侧键切换 Space、前进/后退、复制文件路径]
    M --> K[2. Keyboard：预设文本粘贴与 AppleScript 模板<br/>Copy Current Path / Clear Pasteboard]
    K --> I[3. Input Sources：IDE 与终端锁定 ASCII<br/>+ 文档 / GitHub / 聊天工具的浏览器域名规则]
    I --> A[4. 可选 AIx：翻译技术文档与润色 PR 评审]
```

## 1. 为代码、Diff 与桌面空间配置 Mouse

打开左侧边栏的 **Mouse**：

1. **滚动：** 在 **Pointer & Scroll → SMOOTH SCROLL** 中开启 **Smooth Scroll**，浏览网页和文档更顺滑。如果你在 IDE 或终端里更偏好利落的逐行滚动，可以在 **APP SCOPE** 中选中对应应用并单独关闭 Smooth Scroll，同时保持其他应用的全局平滑滚动。
2. **Pointer Speed 与硬件 DPI：** 在 **Pointer & Scroll → DEVICE** 下调节 **Pointer Speed**（按鼠标分别保存）。在兼容的罗技鼠标（包括 G502 HERO 等有线 Logitech G 型号）上，可以直接使用下方的独立 **DPI** 滑块匹配显示器分辨率。
3. **侧键与手势方案：** 先从一套极简、高频的布局起步，一个下午就能形成肌肉记忆：

| 槽位与手势 | 推荐动作 | 为什么好用 |
| --- | --- | --- |
| `S1 · Click` / `S2 · Click` | **Back** / **Forward** | 在浏览器文档、GitHub PR 和 IDE 定义跳转历史中快速往返 |
| `S2 · Long Press`（0.5 秒） | **Developer → Copy File Path** 或 **Open Terminal Here** | 内置开发者预设，无需编写任何脚本 |
| `T · Drag Left / Right`（或 `S1 · Drag`） | **Switch Space Left / Right** | 在 IDE、终端与浏览器所在桌面空间之间丝滑切换 |
| `T · Click`（或 `M · Click`） | **Mission Control** | 跨多显示器一览全部窗口 |
| `WL / WR`（或拇指滚轮） | 横向滚动（未映射默认）或 **Scroll Left / Right** | 顺畅横向浏览超宽代码 Diff、日志与数据表 |
| `S1 · Modifier Hold`（可选） | **Fn**（语音听写）或 **Left Command** | 按住说提交备注/AI 提示词，或单手 `⌘`-单击 |

离开 Mouse 页面前，点击左侧 **Test Gestures** 确认每条绑定都能准确触发。

## 2. 添加两条高价值 Keyboard 自动化

打开 **Keyboard**，点击 **+ Add**，把跨项目反复执行的动作交给快捷键：

- **Paste Preset Text：** 为常用片段（测试环境地址、SQL 诊断模板或固定注释头）绑定快捷键。
- **Custom Script (AppleScript)：** 在 **Automation** 下启用内置的 **Copy Current Path** 或 **Clear Pasteboard** 模板（首次运行时记得批准 macOS 针对访达或 System Events 的 **Automation** 权限提示）。
- **独立 Delete（`⌫`）/ Forward Delete（`⌦`）：** 定制紧凑型或 65% 键盘时，这两个按键既可作为触发键，也可作为映射输出。

## 3. 为编程场景锁定 Input Sources

如果你同时使用英文和中文（或日/韩等输入法），打开 **Input Sources**：

1. 在 **Source Settings** 中开启 **Automatic Switching**，并将 **Default Source** 设为 `ABC`（或你的主力 ASCII 键盘布局）。
2. 为绝不希望出现中文输入法的应用以及聊天工具添加 **App Rules**：

| 应用 | 输入法 | 说明 |
| --- | --- | --- |
| Cursor / VS Code / Xcode / JetBrains IDE | `ABC` | 避免在代码或 Vim 模式下误打中文标点 |
| Ghostty / Terminal / iTerm2 / Warp | `ABC` | 每次聚焦终端时命令输入始终干净 |
| 微信 / 钉钉 / Slack / 信息 | 你的沟通输入法 | 切过去即可直接回复，无需手动切语言 |

3. 为混用多语言的浏览器标签页添加 **Web Rules**（支持 Safari、Chrome、Edge、Brave、Opera 与 Arc——**不支持 Firefox**）：

| 域名 | 输入法 | 匹配行为 |
| --- | --- | --- |
| `github.com` | `ABC` | 精确匹配，并通过父域名回退同时覆盖 `gist.github.com` 等子域名 |
| `localhost` | `ABC` | 让本地开发预览页保持 ASCII 输入 |
| 内部 Wiki / 团队任务系统 | 团队工作语言 | 自动覆盖浏览器的默认 App Rule |

4. 可选：在 **Input Sources → Shortcuts** 中绑定直达切换快捷键，应对极少数需要双语混写的标签页。

## 4. 可选：用 AIx 辅助 PR 评审与阅读文档

如果你经常阅读外文技术文档，或用英文撰写 PR 描述与 Issue 进展，可以打开 **AIx → Actions**，将 **Translate**（目标设为 **Automatic**）与 **Polish** 固定到快捷菜单顶部；并在 **AIx → Service** 中排除终端应用，避免选中日志行时弹出菜单。

## 五分钟验证

1. 滚动一个长网页（平滑）和你的 IDE（如已按应用关闭则为利落逐行）。
2. 逐个触发已映射的侧键，验证 Space 切换与前进/后退。
3. 依次在 IDE → 浏览器文档标签页 → 团队聊天应用之间切换，确认每次切换输入法都准确跟随。

## 相关文档

- [按应用覆盖设置](/docs/mouse-plus/fundamentals/app-scoped-overrides)
- [快捷键与热键](/docs/concepts/shortcut-and-hotkeys)
- [AppleScript 与 Apple 快捷指令](/docs/keyboard/applescript-and-shortcuts)
- [应用与网站规则](/docs/input-source/app-and-website-rules)
- [AIx 文本动作](/docs/aix/overview)
