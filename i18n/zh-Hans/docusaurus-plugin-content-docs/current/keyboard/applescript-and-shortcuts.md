---
title: AppleScript 与苹果快捷指令
sidebar_label: AppleScript 与快捷指令
description: "在 LinguaX 中运行本地 AppleScript 脚本（含 3 个内置模板）和 Apple Shortcuts 快捷指令，支持快捷键与鼠标按键触发。"
keywords:
  - linguax applescript
  - linguax 快捷指令
  - macos 鼠标触发快捷指令
  - applescript 模板 mac
---

# AppleScript 与苹果快捷指令

当内置系统设置和快捷键还不够用时，LinguaX 提供两种**完全在本地运行**的 macOS 自动化能力：**Apple Shortcuts（快捷指令）**（鼠标与键盘均可触发）与 **Custom Script（AppleScript 脚本）**（在 Keyboard 编辑器中配置）。所有脚本与指令都在本机执行，不会上传到远程服务器。

## 运行 Apple Shortcuts（快捷指令）

你可以直接调用自己在 macOS 原生「快捷指令」App 中搭好的工作流——无论是切换专注模式、调整窗口布局，还是批量处理文件。

- **绑定入口**：**Mouse** 页面的按键/手势动作菜单中位于 **Automation**；**Keyboard** 页面点击 **+ Add** 后同样在 **Automation** 中选择。
- **何时优先选它**：需要编排多个 macOS 原生应用、或不想手写 AppleScript 时，Apple Shortcuts 维护成本最低，且鼠标和键盘都能直接绑定。

### 配置步骤

1. 先在 macOS「快捷指令」App 中创建并手动运行一次，确保所需权限已批准。
2. 在 LinguaX 中绑定：
   - **鼠标触发**：进入 **Mouse**，选中按键槽位与手势，在 **Action → Automation** 中选择目标快捷指令。
   - **键盘触发**：进入 **Keyboard**，点击 **+ Add**，录制快捷键并在 **Automation** 中选择目标快捷指令。
3. 实际触发一次，如弹出 macOS 授权提示点击允许即可。

## Custom Script（仅支持 AppleScript）

Custom Script 通过 macOS 原生 `NSAppleScript` 引擎在本地执行 **AppleScript**。

:::note 仅支持 AppleScript——如何执行 Shell 命令
LinguaX **不直接运行**原始 Bash/Zsh 脚本文件。如需执行 Shell 命令，请在 AppleScript 中通过 `do shell script` 间接调用：

```applescript
do shell script "/usr/bin/killall Dock"
```

由于 `do shell script` 的默认 `PATH` 较精简，调用 Homebrew 等外部工具时请写绝对路径（例如 `/opt/homebrew/bin/jq`）。
:::

### 3 个内置脚本模板

LinguaX 内置 **3 个**可直接启用的 AppleScript 模板：

| 模板名称 | 作用 | 典型用途 |
| --- | --- | --- |
| **Restart Dock** | 执行 `killall Dock` 重启程序坞 | 在不注销的情况下恢复卡死的 Dock、调度中心或台前调度 |
| **Copy Current Path** | 复制当前访达（Finder）窗口或选中项的 POSIX 路径 | 直接粘贴路径到终端或代码编辑器 |
| **Clear Pasteboard** | 清空 macOS 剪贴板 | 清除刚复制的密码、Token 或占内存的大图 |

### 安全提示与自动化权限

- **风险确认横幅**：运行自定义脚本前，LinguaX 会展示风险确认提示。脚本以你的用户权限在本机运行，请只运行自己编写或审查过的脚本。
- **Automation（自动化）授权**：脚本首次控制其他应用（如 **System Events**、**Finder** 或 **Safari**）时，macOS 会弹出自动化权限请求，点击 **允许** 后即可静默运行。
- 如曾误点不允许，可前往 **系统设置 → 隐私与安全性 → 自动化 → LinguaX** 重新开启。

## 如何选择 AppleScript 与 Apple Shortcuts

| 需求 | 推荐方案 |
| --- | --- |
| 想通过**鼠标按键或手势**触发 | **Apple Shortcuts**（Custom Script 仅在 Keyboard 编辑器提供） |
| 快速控制 Finder、剪贴板或调用单条 Shell CLI | **Custom Script（AppleScript）** |
| 编排专注模式、提醒事项、备忘录等可视化多步流程 | **Apple Shortcuts** |
| 系统常用操作（调度中心、截图、深色模式、复制文件路径、在此打开终端） | 优先用 LinguaX 内置的 **System Features / Finder / Developer** 预设，更快且免维护 |

## 排查建议

- **首次运行失败**：把同一段脚本贴进 macOS「脚本编辑器」试跑一次排查语法错误，再回到 LinguaX 触发并批准自动化弹窗。
- **`do shell script` 报 `command not found`**：把命令名改为绝对路径（如 `/opt/homebrew/bin/...`）。
- **快捷指令列表未显示新建项**：先打开一次 macOS「快捷指令」App 同步列表，再重新打开 LinguaX 动作选择器。

## 相关文档

- [快捷键与热键](/docs/concepts/shortcut-and-hotkeys)
- [macOS 权限指南](/docs/troubleshooting/permissions-on-macos)
- [开发者配置方案](/docs/getting-started/setup-for-developers)
- [隐私与安全](/docs/reference/privacy-and-security)
