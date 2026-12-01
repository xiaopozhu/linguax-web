---
title: 按应用与网站域名自动切换 macOS 输入法
sidebar_label: 应用与域名切换实战
description: "两分钟上手 LinguaX：在 macOS 上按应用与浏览器域名自动切换输入法，支持 Safari、Chrome、Edge、Brave、Opera 与 Arc。"
image: /img/linguax-input-method-app-mapping.png
keywords:
  - mac 按应用切换输入法
  - mac 按网站域名切换输入法
  - 自动切换输入法 macos
  - 中英文输入法切换工具
---

# 按应用与网站域名自动切换 macOS 输入法

macOS 原生无法做到“在编辑器和终端里自动切英文、在微信里自动切中文、在浏览器不同标签页里按网站域名自动切换”。LinguaX 的 **Input Sources** 模块在一个约 10 MB 的原生应用中同时解决了应用级与网站域名级切换。

## 2 分钟最小可用配置（3 条规则起步）

1. **安装 LinguaX** 并打开 **General → Permissions**：
   - **App Rules** 无需额外权限即可工作；
   - **Web Rules** 需要 **Accessibility（辅助功能）** 权限（macOS 27.3+ 请在 **System & App Protection Override** 中选择 **Override System Protections**，见 [macOS 权限指南](/docs/troubleshooting/permissions-on-macos#macos-27-3)）。
2. 打开左侧 **Input Sources**，开启右栏 **Source Settings → Automatic Switching** 并选择 **Default Source**（如 `ABC`）。
3. 在 **App Rules → + Add** 添加 **2 条应用规则**：
   - 编辑器或终端（如 `Cursor`、`Ghostty`）→ `ABC`
   - 常用聊天软件（如 `微信`、`钉钉`）→ 中文输入法
4. 在 **Web Rules → + Add** 添加 **1 条网站规则**：
   - 填写高频域名（如 `github.com` → `ABC`，或中文协作平台 → 中文输入法），无需选择浏览器，自动对 **Safari、Chrome、Edge、Brave、Opera、Arc** 生效。
5. 按日常顺序在编辑器、浏览器标签页与聊天软件间切换一次，确认输入法精准跟随。

## 需要记住的 4 条核心规则

- **优先级**：**网站域名规则 > 应用规则 > 全局默认**。
- **域名匹配**：忽略开头的 `www.`，精确主机优先，未命中时回退父域名（`mail.google.com` 命中 `google.com`）。
- **浏览器限制**：**Firefox 不支持网站域名规则**（无法读取其活动标签页 URL，仅支持对 Firefox 整体设 App Rule）。
- **隐私与同步**：输入法切换完全在本地运行，无需账号、无行为遥测；开启 iCloud 后可跨多台 Mac 自动同步规则。

## 开始使用

LinguaX 提供 **30 天全功能免费试用**（无需账号、无行为遥测）。试用满意后，**$9.9 一次性买断支持 3 台设备**，无订阅费。

**[下载 LinguaX](/download)**，免费体验 30 天输入法自动切换。

## 相关文档

- [输入法自动切换](/docs/input-source/auto-switch)
- [应用与网站规则](/docs/input-source/app-and-website-rules)
- [多语言工作流](/docs/input-source/multilingual-workflow)
- [macOS 权限指南](/docs/troubleshooting/permissions-on-macos)
- [开发者配置方案](/docs/getting-started/setup-for-developers)
