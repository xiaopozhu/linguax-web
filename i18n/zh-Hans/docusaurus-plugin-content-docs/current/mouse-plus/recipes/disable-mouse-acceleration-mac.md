---
title: 在 Mac 上关闭鼠标加速
description: "了解如何在 macOS 14+ 原生关闭鼠标加速、macOS 13 替代方案，以及如何搭配 LinguaX 实现按设备指针速度与罗技硬件 DPI 调节。"
image: /img/linguax-mouse.png
keywords:
  - mac 关闭鼠标加速
  - macos 指针加速关闭
  - mac 按设备鼠标速度
  - 罗技硬件 dpi mac
---

import Head from '@docusaurus/Head';
import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {'@type': 'Question', name: '如何在 Mac 上关闭鼠标加速？', acceptedAnswer: {'@type': 'Answer', text: '在 macOS 14（Sonoma）及更高版本中，打开「系统设置 → 鼠标 → 高级…」，直接关闭「指针加速」即可。macOS 13（Ventura）可使用 LinearMouse 或终端命令 defaults write -g com.apple.mouse.scaling -1 后重新登录。由于系统设置对所有鼠标全局生效，如需按设备分别调节指针速度与罗技硬件 DPI，可搭配 LinguaX 使用。'}},
    {'@type': 'Question', name: 'LinguaX 的 Pointer Speed 会关闭鼠标加速吗？', acceptedAnswer: {'@type': 'Answer', text: 'Pointer Speed（0.1–5.0）调节的是 macOS 底层追踪响应并按设备持久化，并非独立的关闭加速开关。在 macOS 14+ 中你可以先在系统设置原生关闭指针加速，再用 LinguaX 按鼠标分别管理 Pointer Speed、罗技硬件 DPI、平滑滚动和按键手势。'}},
    {'@type': 'Question', name: '两只不同鼠标可以分别保存速度吗？', acceptedAnswer: {'@type': 'Answer', text: '系统设置无法区分设备，但 LinguaX 会为不同型号的鼠标分别持久化 Pointer Speed 与兼容罗技硬件 DPI，重连与休眠唤醒后自动恢复。注意两台完全同型号的鼠标共享同一份配置。'}}
  ]
};

<Head>
  <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
</Head>

# 在 Mac 上关闭鼠标加速

**一句话结论**：从 **macOS 14（Sonoma）** 起，苹果已在 **系统设置 → 鼠标 → 高级…** 中原生提供 **指针加速（Pointer Acceleration）** 开关；**macOS 13（Ventura）** 用户或需要按设备自定义线性加速曲线的用户，可使用开源工具 **LinearMouse**。但 macOS 依然缺少**按鼠标分别记忆指针速度与罗技硬件 DPI** 的能力——这正是 **LinguaX** 补齐的部分。

## 方案 1：macOS 14 Sonoma 及以上原生关闭

1. 打开 **系统设置 → 鼠标**。
2. 点击右下角 **高级…**。
3. 关闭 **指针加速（Pointer Acceleration）**。

**系统原生的局限**：所有鼠标共用一条全局追踪速度滑块，也无法在系统里调节罗技硬件 DPI。

## 方案 2：macOS 13 Ventura（终端或 LinearMouse）

- **临时终端测试**：执行 `defaults write -g com.apple.mouse.scaling -1` 后注销重登（全局生效，且常在系统更新或重启后重置）。
- **开源按设备控制**：如果只需在 macOS 13 上关闭加速或自定义曲线，**LinearMouse** 免费好用；但不含罗技 HID++ 硬件控制（DPI / SmartShift / 电量）、四向滑动手势与输入法自动切换。

## 方案 3：搭配 LinguaX 管理按设备 Pointer Speed 与罗技硬件 DPI

在 LinguaX 左侧 **Mouse → Pointer & Scroll → DEVICE** 中：

- **Pointer Speed（`0.1`–`5.0`，默认 `1.0`）**：按设备持久化，即时生效无需重启（同型号两台设备共享同一份配置）。
- **罗技硬件 DPI（独立滑块）**：兼容罗技鼠标（蓝牙、Bolt / Unifying / LIGHTSPEED 接收器及有线罗技 G 系列）直接经 HID++ 调节硬件 DPI，与 Pointer Speed 彼此独立，休眠唤醒与重连后自动恢复。
- **与 macOS 14+ 原生开关配合**：在系统设置关闭原生指针加速后，用 LinguaX 为主力桌面鼠与便携出行鼠分别锁定最顺手的 **DPI** 和 **Pointer Speed**。

<ThemedImage
  alt={"LinguaX Mouse 页面 Pointer & Scroll → DEVICE：展示 MX Master 3S 独立的 Pointer Speed 与硬件 DPI 滑块"}
  sources={{
    light: useBaseUrl('/img/linguax-mouse.png'),
    dark: useBaseUrl('/img/linguax-mouse-dark.png'),
  }}
  width="640"
/>

## 方案对比

| 能力 | macOS 14+ 原生 | LinearMouse | LinguaX |
| --- | --- | --- | --- |
| 关闭 macOS 加速曲线 | 支持（全局） | 支持（按设备） | 搭配 macOS 14+ 原生开关使用 |
| 按设备追踪速度 | 不支持 | 支持 | **支持（Pointer Speed `0.1`–`5.0`）** |
| 罗技硬件 DPI（无线 + 有线 G） | 不支持 | 不支持 | **支持（HID++）** |
| 平滑滚动 + 侧键/手势映射 | 不支持 | 有限 | **完整一体** |
| 费用 | 系统自带 | 免费开源 | 30 天免费试用，$9.9 买断（3 台设备） |

## 开始使用

LinguaX 提供 **30 天免费试用**（无需账号、无行为遥测），满意后 **$9.9 一次性买断支持 3 台设备**，无订阅。

**[下载 LinguaX](/download)**，免费试用 30 天。

## 相关文档

- [指针速度与硬件 DPI](/docs/mouse-plus/fundamentals/pointer-speed)
- [Mouse 功能总览](/docs/mouse-plus/overview)
- [设备兼容性](/docs/mouse-plus/device-compatibility)
- [仅反转鼠标滚动方向（保持触控板自然滚动）](/docs/mouse-plus/recipes/reverse-scroll-direction-mouse-only-mac)
