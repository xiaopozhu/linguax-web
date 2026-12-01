---
title: LinguaX 工作原理
description: "了解 LinguaX 在 macOS 上的架构设计：Mouse、Keyboard、Input Sources 与 AIx 四大独立原生模块、本地处理与可选 iCloud 同步。"
keywords:
  - linguax 工作原理
  - linguax 架构
  - mac 原生鼠标工具
---

# LinguaX 工作原理

LinguaX 是一款约 10 MB 的 macOS 原生工具，围绕 **Mouse（鼠标）**、**Keyboard（键盘）**、**Input Sources（输入法）**与 **AIx（文本动作）**四大独立核心模块构建，并由统一的 **General** 面板管理通用设置、权限、许可与诊断。

在运行时层面，四个模块彼此解耦——仅共享许可校验与应用状态协调，因此你可以只启用其中任意一项，也可以组合使用，互不干扰。

## 运行时架构

```mermaid
flowchart TB
    subgraph LX[LinguaX ~10 MB macOS 原生应用]
        CO[应用协调器与许可校验]
        subgraph M[Mouse 模块]
            SS[平滑滚动与独立反转]
            BM[按键、手势与 Modifier Hold]
            PS[按设备指针速度与 HID++ 硬件 DPI]
        end
        subgraph K[Keyboard 模块]
            KS[全局快捷键与 9 个罗技消费键]
            AU[AppleScript 与 Apple Shortcuts]
        end
        subgraph IS[Input Sources 模块]
            AR[应用规则与网站域名规则]
            DS[输入法直达快捷键]
        end
        subgraph AX[AIx 模块]
            AC[6 个内置与自定义文本动作]
            SV[LinguaX AI 或 Your API]
        end
        CO --- M
        CO --- K
        CO --- IS
        CO --- AX
    end
    U[USB / 蓝牙 / 接收器输入] --> M --> APP[macOS 应用]
    KB[键盘输入] --> K --> APP
    CTX[前台应用 / 浏览器标签页] --> IS --> IME[当前输入法]
    SEL[用户主动选区 + 授权同意] --> AX --> WIN[悬浮结果窗]
```

### 1. Mouse（鼠标增强）
通过 macOS 事件拦截与罗技 HID++（支持蓝牙、Bolt、Unifying、LIGHTSPEED 以及有线罗技 G 系列）工作：
- **平滑滚动与方向反转**仅作用于鼠标，苹果触控板原生放行；按住任意修饰键（`⌘ ⌥ ⌃ ⇧ Fn`）自动暂停平滑滚动。
- **按键、手势与 Modifier Hold** 支持全局基线与应用级覆盖（**APP SCOPE**）。
- **Pointer Speed**（所有鼠标）与 **硬件 DPI**（兼容罗技型号）按设备持久化，休眠唤醒或重连后自动恢复。

### 2. Keyboard（键盘自动化）
监听全局热键与 9 个固定罗技 HID 消费键，触发系统设置、打开应用、媒体控制、粘贴预设文本、Apple Shortcuts 以及本地 AppleScript（`NSAppleScript`）。

### 3. Input Sources（输入法自动切换）
监听前台应用与浏览器标签页切换，按严格优先级（**网站域名规则 > 应用规则 > 全局默认**）切换输入法。按 App 切换无需辅助功能权限；按网站域名切换在 Safari、Chrome、Edge、Brave、Opera 与 Arc 中工作。你也可以在 **Input Sources → Shortcuts** 绑定直达快捷键。

### 4. AIx（文本动作）
对用户主动选中并触发的文字执行润色、校对、精简、扩写、翻译、摘要或自定义提示词。只有在你为 **LinguaX AI** 或 **Your API**（密钥存于 macOS Keychain）明确确认传输同意后才会发送文字，绝不后台静默上传。

## 为什么一个原生应用胜过叠装多个小工具

- **单一事件拦截源**：同时运行多个滚动反转、平滑滚动与侧键工具容易抢占同一条 macOS 事件流，引发双倍滚动、卡顿或休眠失效。合并进一个原生应用即可根治这类冲突。
- **轻量原生**：约 10 MB 通用二进制（支持 Apple Silicon 与 Intel），无 Electron，无内核驱动。
- **休眠唤醒稳健**：屏幕休眠期间自动暂停蓝牙轮询以省电防误唤醒，唤醒后自动恢复 HID++ 能力。
- **清晰的数据边界**：核心鼠标、键盘与输入法逻辑在本地运行，无需账号、无行为遥测；下载、更新与许可校验使用网络；iCloud 同步可选；AIx 仅在明确触发与同意后发送提交文本。

## 相关文档

- [规则与优先级](/docs/concepts/rules-and-priority)
- [Mouse 功能总览](/docs/mouse-plus/overview)
- [快捷键与热键](/docs/concepts/shortcut-and-hotkeys)
- [AIx 文本动作](/docs/aix/overview)
- [隐私与安全](/docs/reference/privacy-and-security)
