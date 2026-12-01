---
title: 历史版本下载与回退指南
sidebar_label: 历史版本下载
description: "直接从官方 Sparkle 发布列表下载 LinguaX 历史 Stable 稳定版与 Beta 测试版，附不丢配置的干净降级回退步骤。"
image: /img/linguax-mouse.png
keywords:
  - linguax 历史版本
  - linguax 旧版本下载
  - linguax 降级回退 mac
---

import ReleaseArchive from '@site/src/components/ReleaseArchive';

# 历史版本下载与回退指南

无论是想在体验 Beta 后回退到稳定版、排查某个版本的变化，还是在旧版 macOS 上找一个特定构建，下面这份列表会实时读取 LinguaX 官方 Sparkle 发布源中所有已签名公证的 `.zip` 安装包。

## 已发布版本列表

可以按 **Stable（稳定版）** 或 **Beta（测试版）** 筛选下载，具体改动可对照 [更新日志（Changelog）](/docs/reference/changelog) 查看。

<ReleaseArchive />

:::tip 需要更早的历史归档？
为了保持客户端自动更新轻量，Sparkle 列表只保留近期主要版本。如果你需要更早的某个特定版本号，直接发邮件到 **[hello@linguax.app](mailto:hello@linguax.app)** 告知版本号和你的 macOS 版本，我会把签名好的 `.zip` 直接发给你。
:::

## 如何干净地回退版本（不丢配置）

你的输入法规则、快捷键和鼠标配置都独立保存在本地（以及可选的 iCloud 同步中），并不打包在 `.app` 本体里，回退只要不到一分钟：

1. *（建议：如果从 6000 Beta 回退到 5200 稳定版）* 先在 **Mouse → Export** 导出一份鼠标配置备份到 `~/Downloads`。
2. 彻底**退出 LinguaX**（点击菜单栏图标退出，或在设置窗口聚焦时按 `⌘Q`）。
3. 从上方列表下载目标版本的 `.zip` 并解压出 `LinguaX.app`（~10 MB）。
4. 把解压出的 `LinguaX.app` 拖进 `/Applications` 并选择 **替换**。
5. 从 `/Applications` 重新打开 LinguaX。
6. 如果暂时不想被自动更新升回新版，进入 **General → General** 临时关闭 **Automatic Updates** 即可。

:::note 替换版本后的权限说明
所有 LinguaX 正式签名版本共用同一个 Developer ID，macOS 通常会自动保留你的 **Accessibility** 与 **Input Monitoring** 授权。如果切换版本后按键或滚动没响应，打开 **General → Permissions** 核对状态（必要时按 [macOS 权限指南](/docs/troubleshooting/permissions-on-macos) 重新添加一次 `/Applications/LinguaX.app`）。
:::

## Stable 与 Beta 怎么选

- **Stable 稳定版**（如 `2025.12.5200`）：适合追求省心、不折腾的日常主力环境。
- **Beta 测试版**（`6000` 系列）：抢先体验新版 5 栏界面、AIx 文本动作、有线罗技 G 系列硬件 DPI 以及最新的 macOS 27.3 适配。两个通道随时可以通过替换 `/Applications/LinguaX.app` 自由切换。

如果是因为新版遇到 Bug 才被迫回退的，顺手在 **General → Support → Diagnostics Center** 导一份诊断包发到 **[hello@linguax.app](mailto:hello@linguax.app)** 告诉我——每封邮件都是我本人直接看，反馈被采纳上线后还会送你 **1 年许可**。

## 相关文档

- [下载最新版 LinguaX](/download)
- [更新日志（Changelog）](/docs/reference/changelog)
- [安装指南](/docs/getting-started/installation)
- [备份、同步与恢复](/docs/reference/backup-and-restore)
- [日志与诊断](/docs/troubleshooting/logs-and-diagnostics)
