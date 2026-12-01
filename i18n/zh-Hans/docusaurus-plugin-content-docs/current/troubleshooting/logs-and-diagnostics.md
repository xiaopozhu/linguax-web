---
title: 日志与诊断
description: "从 General → Support 打开 LinguaX Diagnostics Center，安全采集并导出诊断日志，向 hello@linguax.app 提交清晰的反馈。"
keywords:
  - LinguaX 日志
  - LinguaX 诊断中心
  - LinguaX 问题反馈
  - LinguaX 技术支持邮箱
---

# 日志与诊断

当鼠标按键、滚动手势、输入法规则或 AIx 动作表现异常时，附上从 **Diagnostics Center** 导出的诊断包，能帮我们在几分钟内定位根因，省去来回追问。

## 打开 Diagnostics Center {#how-to-enable-diagnostics-in-release-build}

### 采集与导出 {#session-unlock-from-settings}

1. 打开 LinguaX，点击左侧边栏的 **General → Support**。
2. 点击 **Diagnostics** 下的 **Diagnostics Center**。面板一打开，日志采集即自动开始。
3. **保持 Diagnostics Center 面板处于打开状态**，复现一两次异常现象（例如按下无响应的侧键，或在两个浏览器标签页之间切换）。
4. 点击 **Export Diagnostics** 保存诊断包，然后关闭面板——关闭后采集会自动停止。
5. 将导出的诊断包连同复现步骤发送至 **[hello@linguax.app](mailto:hello@linguax.app)**。

```mermaid
flowchart TD
    S["General → Support"] --> D["打开 Diagnostics Center<br/>（自动开始采集）"]
    D --> R["保持面板打开并<br/>复现问题"]
    R --> E["点击 Export Diagnostics<br/>随后关闭面板（自动停止采集）"]
    E --> A["将诊断包与复现步骤发送至<br/>hello@linguax.app"]
```

### Diagnostics Center 记录哪些内容（以及绝不包含什么）

Diagnostics Center 展示并导出三项技术视图：
- **生命周期摘要（Lifecycle summary）**——应用版本、macOS 版本、权限状态与休眠/唤醒事件。
- **设备能力矩阵（Device capability matrix）**——已连接鼠标、VID:PID、连接通道（Bluetooth / Bolt / Unifying / LIGHTSPEED / Wired USB）及探测到的 HID++ 能力。
- **实时事件流（Real-time event stream）**——面板打开期间的实时按键、手势、滚动与规则事件。

:::info 诊断导出包的隐私保护
诊断导出包仅包含应用与设备技术日志，**绝不包含**你的打字内容、剪贴板内容、AIx 输入输出正文或授权文件内容。即便如此，发送邮件时也请避免附上暴露密码或敏感业务信息的截图。
:::

## 问题反馈清单

发送邮件至 **[hello@linguax.app](mailto:hello@linguax.app)** 时，请一并写明相关环境信息：

- **运行环境：** LinguaX 版本号（位于主窗口左下角或 **General → About & License**）以及 macOS 版本号。
- **鼠标问题：** 具体鼠标型号、连接方式（Bluetooth / Bolt / Unifying / LIGHTSPEED / Wired USB），以及是否安装了其他鼠标工具。
- **输入法问题：** 受影响的应用或浏览器名称、域名（如涉及 Web Rule），以及期望与实际切换到的输入法。
- **AIx 问题：** 服务模式（**LinguaX AI** 还是 **Your API**）、当前前台应用以及完整报错信息。
- **简洁的复现步骤：**
  1. 打开 `<应用或网站>`。
  2. 执行 `<具体操作，或从 A 切换到 B>`。
  3. **预期结果：** `<应当发生什么>`。
  4. **实际结果：** `<实际发生了什么>`。

## 发送前的快速自查

1. 确认 **General → Permissions** 中的 **Accessibility** 与 **Input Monitoring** 均为 **Granted**。
2. 退出并重新打开 LinguaX 一次，排除系统或应用升级后的临时状态异常。
3. 若涉及鼠标问题，先在 **Mouse → Test Gestures** 中测试一次。

## 反馈激励政策

发到 **[hello@linguax.app](mailto:hello@linguax.app)** 的邮件会直接到作者手里，背后没有机器人客服，也没有层层转接的工单队列。LinguaX 里一大半硬件兼容与 macOS 系统修复，都是大家花两分钟导出一份诊断包帮我揪出来的。

如果你提交的 Bug 报告或功能建议被采纳并在 LinguaX 正式版本中上线，Ermulin Studio 将赠送一份 **1 年期许可**作为感谢。

## 相关文档

- [鼠标问题排查](/docs/troubleshooting/mouse-issues)
- [常见问题排查](/docs/troubleshooting/common-issues)
- [macOS 权限设置](/docs/troubleshooting/permissions-on-macos)
- [与其他工具冲突](/docs/troubleshooting/conflicts-with-other-tools)
