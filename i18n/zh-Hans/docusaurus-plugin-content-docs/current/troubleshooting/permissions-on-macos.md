---
title: macOS 权限设置
description: "了解 LinguaX 所需的 macOS 权限及用途：Accessibility（含 macOS 27.3 系统与应用保护覆盖）、Input Monitoring 与可选 Automation。"
image: /img/linguax-permissions.png
keywords:
  - LinguaX 权限
  - Mac 鼠标辅助功能权限
  - Mac 输入监控权限
  - macOS 27.3 系统与应用保护覆盖
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

# macOS 权限设置

LinguaX 需要**两项核心 macOS「隐私与安全性」权限**——**Accessibility（辅助功能）** 与 **Input Monitoring（输入监控）**——此外在 AppleScript 或浏览器文本读取与其他应用交互时，macOS 会按需弹出**Automation（自动化）**授权提示。LinguaX **从不需要**「完全磁盘访问权限」（Full Disk Access）。

## 权限对照表

| 权限 | 提供的能力 | 对应功能模块 |
| --- | --- | --- |
| **Accessibility** *（macOS 27.3+：**System & App Protection Override**）* | 鼠标事件拦截、平滑滚动、Pointer Speed、快捷键注入、读取前台浏览器标签页 URL，以及读取 AIx 选中文本 | **Mouse**、**Keyboard 输出**、**Input Sources Web Rules**、**AIx 选区菜单** |
| **Input Monitoring** | HID 设备管理以及捕获鼠标按键与全局键盘快捷键 | **Mouse** 按键与 HID++ 捕获、**Keyboard** 快捷键 |
| **Automation** *（可选，按目标应用单独授权）* | 通过 AppleScript 控制访达 / System Events，或读取浏览器文本供 AIx / Web Rules 使用 | 仅在运行需要该权限的脚本或浏览器功能时由 macOS 弹窗请求 |
| **完全磁盘访问权限（Full Disk Access）** | **不使用** | 永远不需要——排查问题时切勿授予 |

:::note 按应用切换输入法无需 Accessibility
**Input Sources → App Rules** 无需 Accessibility 权限即可工作。只有 **Web Rules**（读取当前浏览器标签页 URL）、Mouse 功能、Keyboard 动作以及 AIx 选区读取需要 Accessibility。
:::

## 如何检查与授予权限

1. 打开 LinguaX，进入 **General → Permissions**。
2. 分别点击 **Accessibility** 与 **Input Monitoring** 旁的 **Open Settings**，直接跳转到对应的 macOS 系统设置页面。
3. 在对应页面开启 **LinguaX** 后切回应用——两张权限卡片会自动刷新为 **Granted**。
4. 如果刚开启后仍显示 **Required**，请退出并重新打开 LinguaX。

<ThemedImage
  alt={"LinguaX General → Permissions 页面，展示 Accessibility 与 Input Monitoring 均显示 Granted 及对应的 Open Settings 按钮"}
  sources={{
    light: useBaseUrl('/img/linguax-permissions.png'),
    dark: useBaseUrl('/img/linguax-permissions-dark.png'),
  }}
  width="640"
/>

## macOS 27.3 及更高版本 {#macos-27-3}

macOS 27.3 将原先的 **Device Control and Data Access** 拆分为 **System & App Protection Override（系统与应用保护覆盖）** 和 **Accessibility（辅助功能）** 两项。新的「辅助功能」列表仅限屏幕阅读器等辅助技术类 App，LinguaX 不会出现在那里。在 macOS 27.3 上，LinguaX 所指的 **Accessibility** 权限必须在「系统与应用保护覆盖」中授予。详情可参阅 Apple 官方 [macOS 27.3 发行说明](https://developer.apple.com/documentation/macos-release-notes/macos-27_3-release-notes)。

升级到 macOS 27.3 之前已授予的权限会继续有效——如果 LinguaX 运行正常，保持现状即可。若是全新安装或权限缺失：

1. 打开「**系统设置 → 隐私与安全性 → 系统与应用保护覆盖**」（System Settings → Privacy & Security → System & App Protection Override）。
2. 向下滚动，点击 **+**，选中 `/Applications/LinguaX.app`（该页面不再弹出自动请求，也不支持直接拖入 App）。
3. 选择「**覆盖系统保护**」（Override System Protections）——**不要**选择「**选择 App**」（Choose Apps）——并输入密码确认。
4. 返回 LinguaX。状态会自动更新；如果功能仍无响应，请退出并重新打开 LinguaX。

如果此前误选了「选择 App」，请点击 LinguaX 旁的 **ⓘ**，开启「**控制整台 Mac 和所有 App**」（Control Your Entire Mac and All Apps）。

**为什么必须授予整机覆盖权限：** 鼠标手势、按键映射、平滑滚动与全局快捷键需要在任意前台应用中拦截系统级输入事件。若仅授权给「选择 App」，macOS 不会向 LinguaX 分发这些系统级事件，即便 LinguaX 出现在列表中，相关功能也无法生效。

macOS 27.3 其他注意事项：
- LinguaX 使用「系统与应用保护覆盖」时，菜单栏可能出现指示图标或实时活动（Live Activity），属于 macOS 正常提示。如希望减少打扰，可在「系统与应用保护覆盖」中点击 LinguaX 旁的 **ⓘ** 关闭实时活动开关（关闭后仅保留较克制的菜单栏图标）。
- **Input Monitoring（输入监控）** 仍是「隐私与安全性」中的独立权限。
- Apple 已在 macOS 27.3 正式版（26C62）中修复了早期测试版与 **Safari 及其他 WebKit 应用**交互受限的问题。如你仍停留在早期 27.3 测试版且仅 Safari 的 Web Rules 异常，请升级至 macOS 27.3 正式版。
- 完整背景请阅读博客文章：[macOS 27.3 权限变化与 LinguaX 设置指南](/blog/macos-27-3-permissions-linguax)。

## 按症状定位所需权限

```mermaid
flowchart TD
    S([哪个功能不生效？]) --> AS[按应用切换输入法]
    S --> DS[Web Rules / 浏览器域名规则]
    S --> MS[鼠标滚动 / 按键 / 快捷键]
    S --> AX[AIx 选区菜单]
    S --> SC[AppleScript 动作]
    AS --> OK1[无需额外权限——<br/>检查 App Rule 与 Automatic Switching]
    DS --> N2{是否已授予 Accessibility /<br/>系统与应用保护覆盖？}
    N2 -- 否 --> R1[授予权限并重启 LinguaX]
    N2 -- 是 --> OK2[检查浏览器支持<br/>不支持 Firefox]
    MS --> N3{Accessibility 与 Input Monitoring<br/>是否均已授予？}
    N3 -- 缺少一项 --> R2[两项全部授予后退出重开]
    N3 -- 均已授予 --> OK3[检查 Test Gestures 与<br/>与其他工具冲突]
    AX --> N5{是否已授予 Accessibility<br/>且开启并同意 AIx？}
    N5 -- 否 --> R5[在 AIx → Overview 与 Service 中开启]
    N5 -- 是 --> OK5[检查应用排除列表与浏览器访问]
    SC --> N4{是否批准了目标应用的<br/>Automation 授权提示？}
    N4 -- 否 --> R3[在 隐私与安全性 → 自动化 中开启]
    N4 -- 是 --> OK4[在脚本编辑器中单独测试脚本]
```

## 系统升级后的权限修复流程

如果在 macOS 大版本或小版本更新后，开关明明显示已打开但 LinguaX 却没反应（常见 macOS TCC 缓存异常）：

1. 完全退出 LinguaX。
2. 打开 **系统设置 → 隐私与安全性**，在 **Input Monitoring** 和 **Accessibility**（macOS 27.3+ 为 **System & App Protection Override**）中选中 **LinguaX**，点 **−** 删除旧条目，再点 **+** 重新添加 `/Applications/LinguaX.app`。
3. 重新启动 LinguaX，确认 **General → Permissions** 中两张卡片均显示 **Granted**。

## 相关文档

- [首次运行](/docs/getting-started/first-run)
- [鼠标问题排查](/docs/troubleshooting/mouse-issues)
- [与其他工具冲突](/docs/troubleshooting/conflicts-with-other-tools)
- [日志与诊断](/docs/troubleshooting/logs-and-diagnostics)
