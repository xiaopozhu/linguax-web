---
title: AIx 文本动作
sidebar_label: 使用 AIx 文本动作
description: "在 macOS 应用中对选中文本执行润色、校对、精简、扩写、翻译与摘要，支持自定义提示词、Your API（Keychain 存储）与本地隐私保护。"
image: /img/linguax-aix-actions.png
keywords:
  - linguax aix
  - macos ai 划词翻译
  - mac 选中文本润色
  - bring your own api macos
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

# AIx 文本动作

**AIx** 是 LinguaX 内置的文本动作工作区，专为 macOS 上的日常阅读与写作设计。在支持的应用中选中一段文字，触发动作即可在可拖拽、可缩放的悬浮窗中实时查看流式结果，完成后可直接编辑或复制，不必来回切到浏览器粘贴。

AIx 定位为聚焦的文本动作工具，而非通用聊天窗口。**只有当你明确触发动作、并同意当前服务的文本传输说明后，文字才会被发送。**

## 工作区结构

从左侧导航进入 **AIx**，界面分为四个板块：

| 板块 | 用途 |
| --- | --- |
| **Overview** | 查看当前服务状态、开关选区菜单，以及通过 **Quick Test** 快速试用动作。 |
| **Actions** | 管理 6 个内置动作、创建自定义提示词动作，并固定常用动作与拖拽排序。 |
| **Service** | 在 **LinguaX AI** 与 **Your API** 间切换、确认文本传输同意、管理浏览器访问及排除应用。 |
| **Activity** | 查看本机最近 **7 天**的动作元数据（时间、动作名称、状态——不保存输入或输出正文）。 |

## 内置动作与自定义动作

AIx 内置 **6 个常用动作**：

| 动作 | 适用场景 |
| --- | --- |
| **Polish（润色）** | 在保留原语气的前提下改善表达流畅度与措辞。 |
| **Proofread（校对）** | 修正语法、拼写与标点问题，不改动你的写作风格。 |
| **Simplify（精简）** | 让冗长或晦涩的技术/公文段落更易扫读。 |
| **Expand（扩写）** | 为简短草稿或要点补充解释与结构。 |
| **Translate（翻译）** | 翻译为指定目标语言，或使用 **Automatic** 自动路由。 |
| **Summarize（摘要）** | 将长段落或讨论串提炼为关键要点。 |

<ThemedImage
  alt={"LinguaX AIx Actions 页面：展示 6 个内置文本动作、自定义动作区、快捷动作显示开关与拖拽排序列表"}
  sources={{
    light: useBaseUrl('/img/linguax-aix-actions.png'),
    dark: useBaseUrl('/img/linguax-aix-actions-dark.png'),
  }}
  width="640"
/>

### 固定快捷动作与自定义提示词

- 在 **Actions** 中开启任意动作的 **Show in quick actions**，即可将其固定在选区快捷菜单顶层，并在右侧 **Quick Actions** 拖拽排序；未固定的动作仍保留在 **More** 菜单中。
- 点击 **+ Add** 可创建 **Custom Action**，保存你反复输入的提示词（例如：“提取会议结论、负责人和待确认项，缺失信息留空不臆测”），编辑时即可直接固定到快捷菜单。

### 翻译与摘要的语言控制

- **Translate** 支持指定固定目标语言，或选择 **Automatic** 模式。Automatic 模式会专注识别选区内的自然语言（忽略链接、产品名与 Markdown 标记），并结合你的 LinguaX 与 macOS 语言偏好自动选择不同于原文的目标语言。
- **Summarize** 支持指定输出语言或自动匹配。
- 遇到极短片段或多语混杂文本时，直接指定固定目标语言通常更稳定。

## 在应用中使用与 Quick Test

### 选区菜单工作流

1. 在 **AIx → Overview** 开启选区菜单（需有效 LinguaX 许可，并在 **AIx → Service** 同意当前服务的文本传输）。
2. 在支持读取选区的应用中选中文字。AIx 通过 macOS 辅助功能或已授权的浏览器访问读取当前焦点选区，**不监听剪贴板历史**。
3. 点击已固定的动作（或从 **More** 中选择）。
4. 在悬浮结果窗中实时查看流式输出（支持标题、列表、代码块与表格渲染）。生成完成后可直接编辑、复制，或拖拽标题栏移动与缩放窗口。

:::note 应用兼容性与排除列表
选区读取取决于目标应用向 macOS 辅助功能或浏览器接口开放的能力，并非所有自绘画布或受保护输入框都可读取。若不希望在密码管理器、终端等应用中弹出选区菜单，可在 **AIx → Service** 中将其加入排除列表。
:::

### Quick Test

在 **AIx → Overview** 的 **Quick Test** 中输入或粘贴一段非敏感样本文本，即可先验证动作效果。

- 单次输入上限为 **20,000 字符**。
- **Quick Test 不会保存你的测试正文。**

## 服务模式：LinguaX AI 与 Your API

在 **AIx → Service** 中选择推理方式：

| 维度 | LinguaX AI | Your API |
| --- | --- | --- |
| **配置方式** | 持有有效 LinguaX 许可即可启用 | 填写你自己的 OpenAI 兼容接口地址与模型 |
| **计费方式** | 使用 **LinguaX AI 点数**（与 $9.9 应用买断许可分开计算） | 由你的 API 服务商直接计费，**不消耗** LinguaX 点数 |
| **请求路径** | 经由 LinguaX 转发至 AI 模型服务商 | 由你的 Mac **直连**所配置的兼容接口 |
| **生成参数** | 托管默认值 | 可选调节 **Temperature** 与 **Top P** |
| **密钥存储** | 使用你的 LinguaX 许可 | API Key 安全保存在 **macOS Keychain** |

:::info 许可边界说明
AIx 需要有效的 LinguaX 许可（试用或 Lifetime 买断均可）。**$9.9 一次性买断许可**覆盖 LinguaX 应用本身，**不包含无限量的托管 AI 用量**；你可以使用 **LinguaX AI 点数**，或切换 **Your API** 连接自有密钥。
:::

## 隐私、同意机制与 Activity 记录

```mermaid
flowchart LR
    S[用户选中文字并点击 AIx 动作] --> C{当前服务已确认<br/>文本传输同意？}
    C -- 否 --> B[选区菜单保持关闭]
    C -- 是 --> R{所选服务模式}
    R -- LinguaX AI --> LA[经 LinguaX 发送至 AI 服务商]
    R -- Your API --> YA[直连用户配置的兼容接口]
    LA --> W[悬浮窗流式显示<br/>仅本机保留 7 天元数据]
    YA --> W
```

- **按服务明确同意**：在首次发送文字前需审阅目标去向并同意传输；切换到尚未同意的服务或撤回同意时，选区菜单会自动关闭。
- **绝不后台静默上传**：不会自动上传选区，也不会监听剪贴板历史。
- **7 天仅元数据记录**：**AIx → Activity** 仅在本机保留最近 **7 天**的动作元数据，不保存输入正文或输出正文。
- 完整条款详见 [隐私政策](/terms/privacy-policy/) 与 [AIx 服务补充条款](/terms/aix-service-addendum/)。

## 常见问题排查

- **选区菜单不出现**：确认 **AIx → Overview** 已开启选区菜单、**AIx → Service** 已同意当前服务的文本传输、当前应用不在排除列表中，且已授予辅助功能权限（[macOS 权限指南](/docs/troubleshooting/permissions-on-macos)）。
- **浏览器内无法读取选区**：在 **AIx → Service** 开启浏览器文本访问，并批准 macOS 针对该浏览器的自动化（Automation）授权弹窗。
- **请求失败或文本被截断**：确认输入不超过 **20,000 字符**、LinguaX 许可有效；在 **Your API** 模式下核对接口地址、模型名与 API Key。

## 相关文档

- [隐私与安全](/docs/reference/privacy-and-security)
- [macOS 权限指南](/docs/troubleshooting/permissions-on-macos)
- [试用与买断对比](/docs/reference/trial-vs-lifetime)
- [多语言工作流](/docs/input-source/multilingual-workflow)
