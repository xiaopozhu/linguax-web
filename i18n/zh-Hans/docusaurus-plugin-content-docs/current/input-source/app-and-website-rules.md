---
title: 应用与网站规则
description: "详细说明如何在 LinguaX Input Sources 中配置 App Rules、Web Rules 与直达快捷键，含域名匹配示例与排查清单。"
image: /img/linguax-input-method-web-mapping.png
keywords:
  - input source 规则 mac
  - mac 按应用切输入法
  - 浏览器按域名切输入法
  - linguax web rules
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

# 应用与网站规则

本页完整介绍如何在 **Input Sources** 中配置 **App Rules**、**Web Rules** 与 **Shortcuts**，并给出域名匹配实例与常见问题排查方法。

## 1. 先设定全局 Default Source

在添加具体规则前，先在 **Input Sources** 右栏 **Source Settings → Default Source** 选择你最常用的默认输入法（例如 `ABC`）。所有未命中特定规则的应用和网站都会自动回退到该布局，可以大幅减少规则数量。

## 2. 配置 App Rules（应用规则）

适合语言属性单一的原生应用：

1. 点击左侧 **App Rules**。
2. 点击 **+ Add**，选择目标应用（如 `Ghostty`、`Cursor`、`Keynote`、`钉钉`）并指定输入法。
3. 建议从每天切换频率最高的 3–5 个应用开始。

**高频参考配置：**
- 编辑器与终端（`Cursor`、`VS Code`、`Xcode`、`Ghostty`、`iTerm2`）→ `ABC`
- 设计工具（`Figma`、`Sketch`、`Blender`）→ `ABC`（避免中文状态下 `V` / `R` / `T` 单键快捷键失效）
- 即时通讯（`微信`、`钉钉`、`飞书`）→ 简体拼音 / 目标语言输入法

## 3. 配置 Web Rules（网站规则）

同一个浏览器里通常同时开着英文文档、GitHub 和中文协作后台。**Web Rules** 可以按域名覆盖浏览器的应用规则，自动在 **Safari、Chrome、Edge、Brave、Opera 与 Arc** 中生效——**无需逐个选择浏览器**。

1. 点击左侧 **Web Rules**。
2. 点击 **+ Add**，输入域名（如 `google.com` 或 `ones.trustasia.cn`，不要带 `https://` 和路径），选择目标输入法。
3. 切换不同标签页即可验证自动切换效果。

<ThemedImage
  alt={"LinguaX Input Sources Web Rules 页面：展示按网站域名配置的输入法规则与右侧 Source Settings"}
  sources={{
    light: useBaseUrl('/img/linguax-input-method-web-mapping.png'),
    dark: useBaseUrl('/img/linguax-input-method-web-mapping-dark.png'),
  }}
  width="640"
/>

### 域名匹配示例

匹配时自动忽略开头的 `www.`，先做**精确主机匹配**，未命中再回退到**父域名**：

| 已配置规则 | 当前标签页地址 | 是否命中？ | 生效结果 |
| --- | --- | :---: | --- |
| `google.com` → `ABC` | `https://www.google.com/search?...` | 是（去 `www.`） | `ABC` |
| `google.com` → `ABC` | `https://mail.google.com/mail/u/0/` | 是（父域名回退） | `ABC` |
| `docs.google.com` → `简体拼音` + `google.com` → `ABC` | `https://docs.google.com/document/...` | 精确匹配优先 | `简体拼音` |
| `github.com` → `ABC` | `https://github.com/org/repo` | 是（精确匹配） | `ABC` |
| *（无对应 Web Rule）* | Chrome 中打开 `https://example.org` | 回退 Chrome App Rule → Default Source | 回退 |

## 4. 添加直达快捷键（Input Sources → Shortcuts）

遇到中英混写的单页面（例如双语邮件或双语文档）时，与其盲按 `⌃ Space` 来回循环，不如在 **Input Sources → Shortcuts** 为每个常用输入法绑定固定直达热键，一按即达。

## 规则未生效排查

- **Web Rules 完全不触发**：检查 **General → Permissions** 中 **Accessibility** 是否为 **Granted**（macOS 27.3+ 需在 **System & App Protection Override** 中选 **Override System Protections**，见 [macOS 权限指南](/docs/troubleshooting/permissions-on-macos#macos-27-3)）。
- **正在使用 Firefox**：Firefox 不支持网站域名规则，请使用 Safari、Chrome、Edge、Brave、Opera 或 Arc。
- **早期 macOS 27.3 测试版仅 Safari 异常**：请升级至 macOS 27.3 正式版（Apple 已修复该 WebKit 交互问题，见 [macOS 权限指南](/docs/troubleshooting/permissions-on-macos#macos-27-3)）。
- **子域名切错布局**：检查是否存在更精确的子域名规则覆盖了父域名，或域名拼写中误填了 `https://`。
- **总开关或暂停状态**：确认 **Source Settings → Automatic Switching** 已开启，且右上角 **Pause** 未处于暂停状态。

## 相关文档

- [输入法自动切换](/docs/input-source/auto-switch)
- [规则与优先级](/docs/concepts/rules-and-priority)
- [多语言工作流](/docs/input-source/multilingual-workflow)
- [macOS 权限指南](/docs/troubleshooting/permissions-on-macos)
