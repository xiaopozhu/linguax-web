---
title: 多语言工作流
description: "面向中英/日英双语开发者与创作者的 macOS 实践方案：结合 Input Sources、直达快捷键与 AIx 翻译润色消除输入法切换摩擦。"
keywords:
  - mac 多语言工作流
  - 中英文输入法自动切换 mac
  - 双语开发者 mac 配置
---

# 多语言工作流

在中英或日英双语环境下，最消耗精力的并不是打字速度，而是**每次切换窗口后都要删掉输错的前几个字符**。本指南总结了一套低维护、高确定性的多语言配置思路。

## 核心原则：让 Default Source 承担 80% 的场景

不要第一天就建三四十条规则。先把 **Input Sources → Source Settings → Default Source** 设为你高频使用的默认布局（大多数技术用户选 **`ABC`**），**只为例外场景添加规则**。规则越精简，行为越可预测。

## 两套可直接抄作业的模板

### 模板 A：双语开发者（英文 + 中文 / 日文 / 韩文）

- **Default Source**：`ABC`
- **App Rules（只配例外与关键锁定）**：
  - `微信` / `钉钉` / `飞书` / `LINE` → 母语输入法
  - `备忘录` / `Notion` / `WPS Office` → 母语输入法
  - `Cursor` / `VS Code` / `Xcode` / `Ghostty` / `Terminal` → `ABC` *（显式锁定，避免误切）*
- **Web Rules（浏览器内按域名细化）**：
  - `github.com`、`stackoverflow.com`、`developer.apple.com`、`localhost` → `ABC`
  - 内部项目管理、中文知识库、国内论坛 → 母语输入法
- **直达快捷键（`Input Sources → Shortcuts`）**：
  - 给 `ABC` 和母语输入法各设一个固定热键，遇到双语 Slack 频道或中英混写文档时一键直达，不必看菜单栏确认。

### 模板 B：双语内容创作者 / 产品 / 设计师

- **Default Source**：母语输入法（若主要工具以英文为主则选 `ABC`）
- **App Rules**：
  - `Figma` / `Sketch` / `Linear` / `Terminal` → `ABC` *（保护 `V` / `F` / `T` / `C` 单键快捷键）*
  - `邮件` / `Slack` / `微信` / `Pages` → 主要沟通语言
- **Web Rules**：
  - `figma.com`、`linear.app`、`github.com` → `ABC`
  - 客户门户或特定语种后台 → 对应目标语言
- **搭配 AIx 文本动作**：在 **AIx → Actions** 将 **Translate**（设为 **Automatic**）与 **Polish** 固定在快捷菜单顶部，阅读外文资料或打磨英文回复时直接选中触发，无需切换窗口。

## 优雅处理双语混合应用

Slack、邮件、Notion 这类应用本身经常中英混用，不要试图用复杂规则强行猜测：
1. 为它设定一个占 70% 以上场景的默认语言。
2. 遇到另一种语言的对话时，直接按 **Input Sources → Shortcuts** 的固定热键一键切换。

## 长期维护技巧

- **优先用父域名**：一条 `google.com` 规则即可覆盖 `mail.google.com`、`calendar.google.com`、`drive.google.com`，仅在某个子域名需要不同语言时才单独补子域名规则。
- **跨 Mac 自动同步**：登录同一 Apple 账号并开启 iCloud，你的 App Rules 与 Web Rules 会在多台 Mac 间自动保持一致。

## 相关文档

- [输入法自动切换](/docs/input-source/auto-switch)
- [应用与网站规则](/docs/input-source/app-and-website-rules)
- [AIx 文本动作](/docs/aix/overview)
- [开发者配置方案](/docs/getting-started/setup-for-developers)
- [备份、同步与恢复](/docs/reference/backup-and-restore)
