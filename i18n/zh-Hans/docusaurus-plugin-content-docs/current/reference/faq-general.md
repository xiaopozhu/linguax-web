---
title: LinguaX 常见问答
description: "LinguaX 常见问答：鼠标兼容性、键盘自动化、输入法切换、AIx 文本动作、隐私边界、30 天试用与 $9.9 Lifetime 买断许可。"
keywords:
  - LinguaX 常见问答
  - LinguaX 问题
  - LinguaX 帮助
  - LinguaX 价格问答
---

# LinguaX 常见问答

## LinguaX 是什么？

LinguaX 是一款约 10 MB 的原生 macOS 工具，在一个应用内集成了四项彼此独立的能力：

- **Mouse**——平滑滚动、侧键与方向拖动手势映射、Modifier Hold（按住说话）、按应用覆盖、按设备保存的 Pointer Speed，以及原生罗技 HID++ 硬件 DPI 与 SmartShift 滚轮模式控制。
- **Keyboard**——全局快捷键、9 个罗技 HID 消费级按键、预设文本粘贴、本地 AppleScript（3 个内置模板）以及 Apple 快捷指令。
- **Input Sources**——按应用和浏览器域名自动切换输入法，以及直达切换布局快捷键。
- **AIx**——使用 **LinguaX AI** 或 **Your API** 对选中文本执行聚焦写作动作（Polish、Proofread、Simplify、Expand、Translate、Summarize 及自定义提示词）。

四个模块在底层完全解耦：你可以只用其中一项，也可以四项全部启用而互不干扰。

## LinguaX 支持任意鼠标吗？

基础功能——平滑滚动、独立的垂直/水平滚动反转、按设备保存的 Pointer Speed 与基于点击的按键映射——无需安装驱动即可支持**任意 USB 或蓝牙鼠标**。在此之上，LinguaX 内置了 **23 款型号**的增强识别与专属按键布局（以罗技 MX Master、MX Anywhere、M720、M750、M850 L、Lift、POP、G502 与 G305 为主）。详见[设备兼容性](/docs/mouse-plus/device-compatibility)，或查阅 [Mac 鼠标兼容性数据库](/tools/mouse-compatibility)。

## LinguaX 需要账号或云端处理吗？

不需要账号，也不收集行为遥测。核心的鼠标、键盘与输入法处理全部在 **Mac 本机运行**。下载、Sparkle 更新与许可验证会使用网络；**iCloud（CloudKit）**配置同步为可选项；**AIx** 仅在你明确触发 AI 动作并同意当前服务的文本传输后才会发送所选文本。详见[隐私与安全](/docs/reference/privacy-and-security)。

## LinguaX 多少钱？是订阅制吗？

LinguaX **不是订阅制**：

- **免费试用：** **30 天**，完整解锁核心功能，无需付款，无需账号。
- **Lifetime 许可：** **$9.9 一次性买断**，永久覆盖**最多 3 台 Mac**。最新价格请见[定价页面](/pricing)，版本差异请参阅[试用与 Lifetime 对比](/docs/reference/trial-vs-lifetime)。
- **AIx 用量说明：** AIx 需要有效的 LinguaX 许可。托管的 **LinguaX AI** 使用点数计费（与 $9.9 一次性应用许可分开计算）；你也可以切换至 **Your API** 连接自己的 OpenAI 兼容接口，不消耗任何 LinguaX 点数。

## 一个许可支持几台设备？

一个 Lifetime 许可最多可同时激活 **3 台 Mac**。更换电脑时，在旧机器的 **General → About & License** 中反激活即可立刻释放名额——详见[许可激活](/docs/reference/license-activation)。

## 为什么鼠标按键或手势没有生效？

最常见的三个原因如下：
1. 在 **General → Permissions** 中缺少 **Accessibility**（macOS 27.3+ 为 **System & App Protection Override → Override System Protections**）或 **Input Monitoring** 权限。
2. 其他鼠标工具（Logi Options+、Mac Mouse Fix、BetterMouse、Mos、LinearMouse）正在拦截同一事件流——详见[与其他工具冲突](/docs/troubleshooting/conflicts-with-other-tools)。
3. 型号本身的按键或手势限制（例如 `WL/WR` 仅支持 Click，拇指键长按需要罗技 HID++）。

按症状排查请查看[鼠标问题排查](/docs/troubleshooting/mouse-issues)。

## 为什么网站输入法规则没有触发？

请依次核对以下四项：
- **浏览器支持：** Web Rules 支持 **Safari、Chrome、Edge、Brave、Opera 与 Arc**。**不支持 Firefox** 域名规则。
- **权限要求：** App Rules 无需 Accessibility，但 Web Rules 需要 **Accessibility**（macOS 27.3+ 为 **System & App Protection Override → Override System Protections**）。
- **域名格式：** 只需填写纯域名（例如 `google.com`），不要包含 `https://` 或路径。
- **优先级：** 精确主机名 Web Rule > 父域名 Web Rule > App Rule > Default Source。

详见[应用与网站规则](/docs/input-source/app-and-website-rules)与[macOS 权限设置](/docs/troubleshooting/permissions-on-macos)。

## 如何联系支持或反馈问题？

发送邮件至 **[hello@linguax.app](mailto:hello@linguax.app)**。为了更快定位问题，建议在邮件中附上从 **General → Support → Diagnostics Center** 导出的诊断包——详见[日志与诊断](/docs/troubleshooting/logs-and-diagnostics)。
