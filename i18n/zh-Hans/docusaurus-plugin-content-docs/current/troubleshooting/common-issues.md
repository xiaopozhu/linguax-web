---
title: 常见问题排查
description: "排查 LinguaX 在 macOS 上的常见问题：鼠标动作、输入法自动切换、浏览器域名规则、脚本、AIx 选区菜单及 macOS 27.3 权限。"
keywords:
  - LinguaX 无法使用
  - Mac 输入法不自动切换
  - LinguaX 故障排查
  - LinguaX 网站规则不生效
---

# 常见问题排查

使用本页快速定位并修复 LinguaX 在 **Mouse**、**Keyboard**、**Input Sources** 与 **AIx** 中最常见的问题。

## 鼠标问题

平滑滚动、侧键、手势、Pointer Speed / DPI 以及设备识别问题请直接参阅按症状组织的专项排查指南：
- [鼠标问题排查](/docs/troubleshooting/mouse-issues)

**刚装完 LinguaX 就发现鼠标按键或滚动失灵？** 很可能是另一款鼠标工具（Logi Options+、Mac Mouse Fix、BetterMouse、Mos、LinearMouse）正在抢占同一事件流。撤回另一款工具的 Input Monitoring 权限通常可以立刻恢复——详见[解决 macOS 鼠标工具冲突](/docs/troubleshooting/conflicts-with-other-tools#mouse-utility-conflict)。

## 1. 切换应用时输入法没有自动切换

快速检查：
- 确认 LinguaX 正在运行（查看菜单栏图标；如果你在 **General → General** 中关闭了 **Show Menu Bar Icon**，可通过 Spotlight 或访达重新打开 LinguaX 确认）。
- 确认右上角 **Pause** 胶囊**未**处于暂停状态（**General → General → Enable LinguaX** 已开启）。
- 确认 **Input Sources → Source Settings → Automatic Switching** 已开启。

修复步骤：
1. 检查 **Input Sources → App Rules**，确认目标应用绑定了正确的输入法布局。
2. 退出与 LinguaX 同时运行的其他输入法自动切换工具。
3. 切到访达再切回目标应用进行验证。

## 2. 浏览器网站（域名）规则未触发

快速检查：
- **浏览器是否受支持？** Web Rules 支持 **Safari、Chrome、Edge、Brave、Opera 与 Arc**。**Firefox 不支持**域名规则。
- **是否已授予 Accessibility 权限？** App Rules 无需 Accessibility，但 Web Rules 需要该权限。在 **macOS 27.3 及更高版本**上，请确认已将 LinguaX 添加至 **系统设置 → 隐私与安全性 → 系统与应用保护覆盖**（System & App Protection Override）并选择了 **覆盖系统保护**（Override System Protections，而非 **选择 App** / Choose Apps）——详见 [macOS 权限设置](/docs/troubleshooting/permissions-on-macos#macos-27-3)。
- **域名格式是否干净？** 只填纯域名（例如 `google.com` 或 `docs.example.com`），不要包含 `https://` 或路径。

修复步骤：
1. 在 **General → Permissions** 中确认 **Accessibility** 显示 **Granted**。
2. 检查是否存在更具体的精确主机名规则覆盖了父域名规则。
3. 如果仍在使用早期 macOS 27.3 测试版且规则**仅在 Safari 中失效**，请升级至 macOS 27.3 正式版（Apple 已在正式版中修复该 WebKit 交互问题，详见 [macOS 权限设置](/docs/troubleshooting/permissions-on-macos#macos-27-3)）。

## 3. 键盘快捷键、AppleScript 或 Apple 快捷指令失败

快速检查：
- 确认 **Keyboard → Shortcut Overview** 显示 **Global Shortcuts · Ready**，且 **General → Permissions** 中 **Input Monitoring** 为 **Granted**。
- 确认该热键未被 macOS 系统（如 `⌘ Space`、`⌘ Tab`）或其他工具抢占。

修复步骤：
1. 排查 Custom Script 时，先测试**三个内置 AppleScript 模板**之一（`Restart Dock`、`Copy Current Path`、`Clear Pasteboard`）。
2. 当脚本控制 **访达（Finder）** 或 **System Events** 时，批准 macOS 弹出的 **Automation（自动化）** 授权提示。
3. 若脚本内使用 `do shell script`，请填写二进制文件的完整路径（例如 `/opt/homebrew/bin/...`）。详见 [AppleScript 与 Apple 快捷指令](/docs/keyboard/applescript-and-shortcuts)。

## 4. AIx 选区菜单不弹出或执行失败

快速检查：
- **是否已开启并同意传输？** 打开 **AIx → Overview**（开启选区菜单）与 **AIx → Service**（已同意当前所选服务的文本传输；切换服务后会重置同意状态）。
- **应用是否被排除？** 确认当前前台应用不在 **AIx → Service** 的排除列表中。
- **许可与字数限制：** 确认 LinguaX 许可有效、选中文本不超过 **20,000 字符**；在 **Your API** 模式下，核对接口地址、模型名与 API Key 是否正确。
- **浏览器读取权限：** 在 **AIx → Service** 中开启浏览器文本访问，并批准对应的 Automation 授权提示。

## 推荐排查顺序

```mermaid
flowchart TD
    S([功能未触发]) --> A{LinguaX 正在运行<br/>且未 Pause？}
    A -- 否 --> R1[打开 LinguaX 并恢复运行<br/>右上角 Pause / Enable LinguaX]
    A -- 是 --> P{General → Permissions：<br/>Accessibility 与 Input Monitoring 均 Granted？}
    P -- 否 --> R2[授予权限<br/>macOS 27.3：选择 Override System Protections<br/>随后退出并重新打开]
    P -- 是 --> M{规则 / 映射 /<br/>作用域是否正确？}
    M -- 否 --> R3[检查 APP SCOPE、Web Rule 域名<br/>或浏览器支持（不支持 Firefox）]
    M -- 是 --> O{是否同时运行了其他<br/>鼠标或输入法工具？}
    O -- 是 --> R4[执行隔离测试并<br/>撤回冲突工具的权限]
    O -- 否 --> LG[打开 General → Support →<br/>Diagnostics Center 导出日志]
```

## 仍未解决？

- [macOS 权限设置](/docs/troubleshooting/permissions-on-macos)
- [鼠标问题排查](/docs/troubleshooting/mouse-issues)
- [与其他工具冲突](/docs/troubleshooting/conflicts-with-other-tools)
- [日志与诊断](/docs/troubleshooting/logs-and-diagnostics)——导出诊断包并发送至 [hello@linguax.app](mailto:hello@linguax.app)
