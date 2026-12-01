---
title: 安装 LinguaX
description: "不到一分钟在 macOS 安装约 10 MB 原生 LinguaX 应用：无需驱动，支持 Homebrew Cask 或官网直接下载，附更新与卸载步骤。"
keywords:
  - 安装 LinguaX
  - LinguaX 下载
  - LinguaX Homebrew Cask
  - brew install linguax
  - Mac 鼠标工具安装
---

# 安装 LinguaX

LinguaX 是一款经过代码签名与公证的约 10 MB 原生 macOS 应用。它不安装任何内核扩展、厂商驱动或独立后台守护进程——卸载就像把应用拖进废纸篓一样干净。

两种安装方式获取的都是同一份通用二进制包（同时支持 Apple Silicon 与 Intel）。

## 系统要求

- **macOS 13.0 (Ventura) 或更高版本**（macOS 27.3 的权限变化请参阅 [macOS 权限设置](/docs/troubleshooting/permissions-on-macos#macos-27-3)）
- **Apple Silicon**（M 系列）或 **Intel** Mac
- 下载、Sparkle 更新检查及许可验证需要网络连接
- 无需厂商驱动或内核扩展

## 方式一：通过 Homebrew Cask 安装

如果你使用 [Homebrew](https://brew.sh/)，一条命令即可从官方 [`homebrew/cask`](https://github.com/Homebrew/homebrew-cask) 安装 LinguaX：

```bash
brew install --cask linguax
```

Homebrew 会下载已签名的 `.zip` 包、校验哈希，并自动将 `LinguaX.app` 移入 `/Applications`。

- **更新：** `brew upgrade --cask linguax`（Homebrew 的 autobump 会在新版本发布后不久同步 LinguaX 的 Sparkle appcast）
- **卸载：** `brew uninstall --cask linguax`

## 方式二：官网直接下载

1. 打开[下载页面](/download)，点击 **Download Free**（若想抢先体验最新特性，也可选择公测版）。
2. 双击下载的 `.zip` 压缩包，解压出约 10 MB 的 `LinguaX.app`。
3. 将 `LinguaX.app` 拖入 **Applications**（应用程序）文件夹。**不要**直接从 `~/Downloads` 启动——如果应用不在 `/Applications`，macOS 的 App Translocation 机制可能会干扰权限授予与自动更新。

## 首次启动

1. 从 `/Applications` 打开 **LinguaX**。
2. 确认 macOS 菜单栏中出现 LinguaX 图标。
3. 继续阅读[首次运行](/docs/getting-started/first-run)，授予 **Accessibility** 与 **Input Monitoring** 权限并测试第一条配置。

:::tip 静默后台启动
在 **General → General → Launch at Login** 中开启开机自启，登录后 LinguaX 会在后台自动启动，不会弹出设置窗口。如果你想保持菜单栏极简，可关闭 **Show Menu Bar Icon**——LinguaX 仍会继续运行，随时从访达或聚焦搜索（Spotlight）重新打开即可唤出窗口。
:::

## 更新 LinguaX

- **内置更新器（Sparkle）：** 开启 **General → General → Automatic Updates**，或在收到提示时直接安装更新。
- **Homebrew Cask：** 运行 `brew upgrade --cask linguax`。
- **手动覆盖：** 从[下载页面](/download)获取最新版本（如需回退或获取旧版，可前往[历史版本下载](/docs/reference/previous-versions)），退出 LinguaX 后覆盖 `/Applications` 中的 `LinguaX.app`。

所有已配置的鼠标映射、键盘快捷键与输入法规则在更新后均会保留（本地存储，并可选通过 iCloud 同步）。

## 安装或启动失败怎么办

- **提示“LinguaX 已损坏”或 Gatekeeper 警告：** 从[下载页面](/download)重新下载压缩包以排除下载不完整，再将 `LinguaX.app` 移至 `/Applications` 后打开。
- **每次启动后权限反复失效：** 确认已删除 `~/Downloads` 中的重复副本，并严格只从 `/Applications/LinguaX.app` 启动。
- **新版本刚发布时 Homebrew Cask 校验和不匹配：** 等待 Homebrew 同步新版本后运行 `brew update && brew install --cask linguax`。

如果问题仍未解决，请查阅[常见问题排查](/docs/troubleshooting/common-issues)或联系 [hello@linguax.app](mailto:hello@linguax.app)。
