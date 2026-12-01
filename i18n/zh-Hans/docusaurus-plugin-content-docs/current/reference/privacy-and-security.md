---
title: 隐私与安全
description: "清晰透明的 LinguaX 数据边界说明：核心鼠标/键盘/输入法本地运行、AIx 明确同意与 Keychain 存储、可选 iCloud 同步与诊断导出范围。"
keywords:
  - linguax 隐私
  - linguax 遥测
  - mac 鼠标工具隐私
  - linguax aix 隐私
---

# 隐私与安全

LinguaX 会处理鼠标事件、全局快捷键、浏览器标签页域名以及可选的 AI 文本动作。你完全有权利清楚地知道：哪些数据始终留在你的 Mac 本地，哪些场景会访问网络。

## 数据流向一览

| 模块 / 功能 | 运行位置 | 是否联网？ | 存储的数据 |
| --- | --- | :---: | --- |
| **Mouse**（平滑滚动、按键/手势、Pointer Speed、HID++ DPI/SmartShift） | **本机运行** | 否 | 本地 Core Data（可选 iCloud 同步） |
| **Keyboard**（快捷键、9 个罗技消费键、AppleScript、Apple Shortcuts） | **本机运行** | 否 | 本地 Core Data（可选 iCloud 同步） |
| **Input Sources**（App Rules、Web Rules、直达快捷键） | **本机运行** | 否 | 本地 Core Data（可选 iCloud 同步） |
| **iCloud 配置同步** *（可选）* | Apple iCloud（CloudKit） | 仅在开启 iCloud 时 | 规则、映射与设备元数据，存于你自己的 iCloud 私有容器 |
| **安装包下载、Sparkle 更新与许可校验** | Ermulin Studio / Sparkle | 是（约每 24 小时校验许可） | 许可邮箱/令牌状态——**无行为遥测** |
| **AIx — LinguaX AI** *（可选）* | 经 LinguaX 转发至 AI 模型服务商 | **仅**在主动触发并同意传输后 | **Activity** 仅本机保存 7 天元数据，不保存正文 |
| **AIx — Your API** *（可选）* | 从你的 Mac **直连**所配置接口 | **仅**在主动触发并同意传输后 | API Key 存于 **macOS Keychain**；仅 7 天本地元数据 |
| **Diagnostics Center 诊断导出** *（手动）* | 仅在点击 **Export Diagnostics** 时保存到本地 | 绝不自动上传 | 仅含应用与设备日志——**不含键盘输入正文或授权文件内容** |

## 无需账号，无行为遥测

核心的鼠标增强、键盘自动化与输入法自动切换**不需要注册账号**，也**不收集任何使用习惯或行为遥测**。

- **辅助功能与输入监控权限**仅用于拦截鼠标/快捷键事件、为 Web Rules 读取前台浏览器域名，以及在用户主动调用 AIx 时读取选中文字。LinguaX **绝不记录击键历史**。
- **Custom Script（AppleScript）** 通过系统 `NSAppleScript` 在本地执行，运行前展示风险提示横幅；涉及控制 Finder 或 System Events 时由 macOS 单独弹出 **Automation** 授权。

## AIx 隐私保护机制

1. **按服务逐项明确同意**：首次发送文字前，需在 **AIx → Service** 审阅目标服务并确认传输同意；切换至未同意的服务或撤回同意时，选区菜单自动关闭。
2. **不监听剪贴板，不静默上传**：仅在你触发动作时通过辅助功能或已授权浏览器接口读取当前选区，不监控剪贴板历史。
3. **应用排除列表**：可在 **AIx → Service** 中将密码管理器、终端等敏感应用加入排除列表。
4. **macOS Keychain 保护密钥**：**Your API** 模式下请求直连用户自定义接口，API Key 加密存储在 **macOS Keychain** 中。
5. **7 天仅元数据记录与无痕 Quick Test**：**AIx → Activity** 仅在本机保存最近 7 天的动作元数据，不保存输入或输出正文；**Quick Test** 不保存测试正文。

## 法律与服务条款

- [隐私政策](/terms/privacy-policy/)
- [服务条款](/terms/service-agreement/)
- [AIx 服务补充条款](/terms/aix-service-addendum/)

## 相关文档

- [macOS 权限指南](/docs/troubleshooting/permissions-on-macos)
- [日志与诊断](/docs/troubleshooting/logs-and-diagnostics)
- [AIx 文本动作](/docs/aix/overview)
- [常见问题 FAQ](/docs/reference/faq-general)
