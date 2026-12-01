---
title: 输入法自动切换
description: "通过 LinguaX Input Sources 让 macOS 输入法随前台应用与浏览器网站域名自动切换，支持直达快捷键与清晰优先级。"
image: /img/linguax-input-method-app-mapping.png
keywords:
  - mac 自动切换输入法
  - 按应用切换输入法 mac
  - 按网站域名切换输入法 mac
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

# 输入法自动切换

多语言用户在 macOS 上最常见的打断，就是切进终端却还停在中文拼音，或者回到聊天软件却打出一串英文。LinguaX 的 **Input Sources** 工作区可以根据前台应用和浏览器网站域名自动切换输入法，让键盘布局始终跟上你的上下文。

Input Sources 是 LinguaX 中完全独立的核心模块——你可以单独使用它，也可以与 Mouse、Keyboard、AIx 组合使用。

## Input Sources 工作区一览

点击左侧导航的 **Input Sources（`AI` 图标）**：

| 页面 | 用途 |
| --- | --- |
| **Overview** | 查看系统已启用的输入法与自动切换状态。 |
| **Shortcuts** | 为指定输入法绑定直达全局快捷键（一键到位，不用循环切换）。 |
| **App Rules** | 按前台应用自动切换输入法。 |
| **Web Rules** | 在支持的浏览器中按网站域名自动切换输入法。 |
| **Source Settings** *（右栏）* | **Automatic Switching** 总开关与 **Default Source** 全局默认输入法。 |

<ThemedImage
  alt={"LinguaX Input Sources 页面：展示 App Rules 列表以及右侧的 Automatic Switching 与 Default Source 全局设置"}
  sources={{
    light: useBaseUrl('/img/linguax-input-method-app-mapping.png'),
    dark: useBaseUrl('/img/linguax-input-method-app-mapping-dark.png'),
  }}
  width="640"
/>

## 规则解析顺序

每当前台应用或浏览器标签页变化时，LinguaX 严格按 **网站域名规则 > 应用规则 > 全局默认** 解析目标输入法：

```mermaid
flowchart TD
    T([前台应用或浏览器标签页变化]) --> B{支持的浏览器？<br/>Safari · Chrome · Edge · Brave · Opera · Arc}
    B -- 是 --> D{精确匹配 Web Rule？}
    D -- 是 --> DR[应用 Web Rule]
    D -- 否 --> DP{匹配父域名？<br/>如 mail.google.com → google.com}
    DP -- 是 --> DR
    DP -- 否 --> A{存在 App Rule？}
    B -- 否 --> A
    A -- 是 --> AR[应用 App Rule]
    A -- 否 --> G[应用 Default Source]
    DR --> S[切换输入法]
    AR --> S
    G --> S
```

- **父域名回退**：自动去除开头的 `www.`，先做精确主机匹配，未命中时回退父域名（如 `mail.google.com` → `google.com`）。
- **低延迟切换**：Safari 支持标签页感知切换，Chromium 内核浏览器（Chrome / Edge / Brave / Opera / Arc）采用事件驱动即时响应，不再轮询。

## 浏览器支持与权限要求

| 切换方式 | 所需权限 | 适用范围 |
| --- | --- | --- |
| **App Rules（应用规则）** | **无需辅助功能权限** | 任意 macOS 应用 |
| **Web Rules（网站规则）** | **辅助功能**（macOS 27.3+ 需在 **System & App Protection Override** 中选择 **Override System Protections**） | **Safari、Chrome、Edge、Brave、Opera、Arc** |
| **直达快捷键（Shortcuts）** | **输入监控（Input Monitoring）** | 全局生效 |

:::note 关于 Firefox
**Firefox 不支持网站域名规则**（无法通过 macOS 辅助功能/自动化接口读取其当前标签页 URL），但仍可对 Firefox 整体配置一条 App Rule。
:::

## 两分钟快速上手

1. 进入 **Input Sources**，确认右栏 **Source Settings → Automatic Switching** 已开启，并设置你的 **Default Source**（通常选 `ABC`）。
2. 先加 **2 条 App Rules**（例如主力编辑器和聊天软件）与 **1 条 Web Rule**。
3. 在这几个应用和网页间来回切换一次，确认顺手后再逐步补充。

## 相关文档

- [应用与网站规则](/docs/input-source/app-and-website-rules)
- [多语言工作流](/docs/input-source/multilingual-workflow)
- [按应用与域名自动切换实战指南](/docs/input-source/auto-switch-input-source-app-domain-mac)
- [macOS 权限指南](/docs/troubleshooting/permissions-on-macos)
