---
title: 与其他工具冲突
description: "解决 LinguaX 与 macOS 上其他鼠标或输入法工具的冲突：隔离测试、撤回 Input Monitoring 权限与彻底卸载迁移。"
keywords:
  - Mac 鼠标工具冲突
  - LinearMouse 与 LinguaX 冲突
  - Mac Logi Options 冲突
  - Mac Mouse Fix 冲突
---

# 与其他工具冲突

在 macOS 上同时运行两款钩取同一底层鼠标或键盘事件流的工具——例如把 **Logi Options+**、**Mos**、**LinearMouse**、**BetterMouse**、**Mac Mouse Fix**、**SteerMouse** 或 **Scroll Reverser** 与 LinguaX 一起开着——会导致事件监听互相打架。彻底消除冲突的原则很简单：**每项职责只留一个唯一管理者**。

## 鼠标工具冲突的典型症状

- 滚动出现双重平滑、顿挫或方向莫名反转。
- 侧键或手势映射触发两次，或者压根到不了 LinguaX。
- 移动鼠标后 Pointer Speed 或 DPI 突然跳回另一个值。
- 同一颗按键在某些应用有效、在另一些应用失效，因为另一款工具抢先截获了它。

### 快速隔离测试

1. 退出所有其他鼠标工具（包括菜单栏小图标和后台常驻进程）。
2. 只保留 LinguaX 运行。
3. 打开 **Mouse → Test Gestures**，依次测试平滑滚动、一颗侧键和一条手势。

如果体验立刻恢复稳定，就说明是另一款工具在争抢事件流。

## 解决鼠标工具冲突（Options+、Mac Mouse Fix 等） {#mouse-utility-conflict}

可任选方案 A（快捷且可逆）或方案 B（长期最省心）：

### 方案 A——撤回另一款工具的 Input Monitoring 权限（可逆）

1. 打开 **系统设置 → 隐私与安全性 → 输入监控（Input Monitoring）**（以及 **辅助功能 / Accessibility**，或 [macOS 27.3+](/docs/troubleshooting/permissions-on-macos#macos-27-3) 上的 **系统与应用保护覆盖 / System & App Protection Override**）。

   <img src="/img/macos-privacy-input-monitoring-panel.jpg" alt="macOS 隐私与安全性中的输入监控与辅助功能设置" width="80%" />

2. 将冲突工具切换为 **关闭（OFF）**，保持 **LinguaX 为开启（ON）**。

   <img src="/img/revoke-conflict-tool-input-monitoring.jpg" alt="关闭冲突工具的输入监控权限" width="80%" />

3. **验证：** 打开 **Mouse → Test Gestures**（或 **General → Support → Diagnostics Center → Realtime Events**，详见[日志与诊断](/docs/troubleshooting/logs-and-diagnostics)），按下侧键确认事件直达 LinguaX。

**补充说明：** 已经保存在鼠标固件中的硬件设置（如键盘背光或接收器配对）在撤回 Options+ 的 Input Monitoring 后依然保留。至于兼容罗技鼠标的 **Pointer Speed**、**硬件 DPI** 与 **SmartShift** 滚轮模式，LinguaX 已经原生接管——详见[指针速度与硬件 DPI](/docs/mouse-plus/fundamentals/pointer-speed)。

### 方案 B——卸载另一款工具（最干净）

如果不再需要另一款工具的其余功能，直接卸载能避免未来 macOS 更新后后台守护进程悄悄复活：

- **Logi Options+：** 运行罗技自带卸载程序，并清理残留的 `~/Library/LaunchAgents/com.logi.optionsplus.*`。完整步骤请参阅 [MX Master 3S 脱离 Logi Options+ 配置指南](/docs/comparisons/mx-master-3s-mac-setup-without-logi-options#2-quit-and-uninstall-options)。
- **Mac Mouse Fix：** 在 Mac Mouse Fix 菜单中使用 **Uninstall** 卸载。
- **其他工具：** 退出应用，从登录项中移除，再拖入废纸篓。

### 应该选哪一种？

- **撤回权限（方案 A）：** 你还需要留着 Logi Options+ 来用 **Logitech Flow**、键盘背光或厂商固件更新。
- **直接卸载（方案 B）：** LinguaX 已经覆盖了你的平滑滚动、按键/手势映射、Pointer Speed、硬件 DPI 与 SmartShift——你只想留一个干净的原生工具。

## 输入法自动切换工具冲突

如果同时运行另一款输入法自动切换工具（例如 Input Source Pro 或 Karabiner 输入法规则）与 LinguaX **Input Sources**，切换窗口后键盘布局可能会来回反复横跳：

1. 退出另一款工具，或关闭其自动切换功能。
2. 只保留一个工具负责输入法自动切换。
3. 测试一条 App Rule 和一条 Web Rule，确认切换干净稳定。

## 排查与恢复流程

```mermaid
flowchart TD
    S([触发重复或行为打架]) --> Q[退出其他鼠标与输入法工具]
    Q --> B[单独验证 LinguaX<br/>Test Gestures + 一条规则]
    B --> R{单独运行时是否稳定？}
    R -- 否 --> LG[打开 General → Support →<br/>Diagnostics Center 导出日志]
    R -- 是 --> E[逐个重新启用其他工具]
    E --> C{冲突是否重现？}
    C -- 否 --> D[完成——顺利共存]
    C -- 是 --> N[撤回该工具的 Input Monitoring<br/>或仅关闭其中重叠的功能]
    N --> E
```

## 相关文档

- [鼠标问题排查](/docs/troubleshooting/mouse-issues)
- [常见问题排查](/docs/troubleshooting/common-issues)
- [macOS 权限设置](/docs/troubleshooting/permissions-on-macos)
- [日志与诊断](/docs/troubleshooting/logs-and-diagnostics)
