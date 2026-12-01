---
title: 仅反转 Mac 鼠标滚动方向（保留触控板自然滚动）
sidebar_label: 仅反转鼠标滚动方向
description: "在 macOS 上反转鼠标滚轮方向同时保持触控板自然滚动：LinguaX 独立垂直/水平反转开关与免费工具诚实对比。"
image: /img/linguax-smooth-scroll.jpg
keywords:
  - mac 鼠标滚动方向反转
  - mac 鼠标和触控板滚动方向分开
  - scroll reverser 替代 mac
---

import Head from '@docusaurus/Head';
import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {'@type': 'Question', name: '如何只反转 Mac 鼠标滚轮方向而不影响触控板？', acceptedAnswer: {'@type': 'Answer', text: 'macOS 系统设置里的「自然滚动」对触控板和鼠标同时生效。在系统设置中保持「自然滚动」开启给触控板用，再在 LinguaX 的 Mouse → Pointer & Scroll → GLOBAL SCROLL 中开启 Reverse Vertical 即可只反转鼠标方向（仅需单一方向反转也可用免费的 Scroll Reverser）。'}},
    {'@type': 'Question', name: '反转垂直滚轮会影响水平滚动吗？', acceptedAnswer: {'@type': 'Answer', text: '不会。LinguaX 提供相互独立的 Reverse Vertical 与 Reverse Horizontal 两个全局开关，可以分别控制垂直滚轮与水平拇指滚轮/倾斜滚轮方向。'}}
  ]
};

<Head>
  <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
</Head>

# 仅反转 Mac 鼠标滚动方向（保留触控板自然滚动）

**一句话结论**：macOS 的「自然滚动」复选框同时控制触控板和鼠标。想实现**触控板保持自然滚动、鼠标滚轮用传统方向**，请在系统设置保持**自然滚动开启**，并在 LinguaX 的 **Mouse → Pointer & Scroll → GLOBAL SCROLL** 中打开 **Reverse Vertical**。如果翻转滚动方向是你**唯一**的需求，开源免费的 **Scroll Reverser** 同样够用。

## LinguaX 配置步骤

1. 在 **系统设置 → 触控板 → 滚动与缩放** 中保持 **自然滚动** 开启。
2. 安装 LinguaX 并在 **General → Permissions** 授予 **Accessibility** 与 **Input Monitoring**。
3. 打开左侧 **Mouse**，在右侧 **Pointer & Scroll → GLOBAL SCROLL** 中开启 **Reverse Vertical**（如需单独翻转拇指滚轮或倾斜滚轮，可独立开启 **Reverse Horizontal**）。
4. 分别用鼠标滚轮和触控板上下滑动，确认二者互不干扰。

*(注：Reverse Vertical / Reverse Horizontal 为面向鼠标的全局开关，始终放行苹果触控板原生手势。)*

<ThemedImage
  alt={"LinguaX Pointer & Scroll 面板：展示 Smooth Scroll 滑块以及 GLOBAL SCROLL 下的 Reverse Vertical 与 Reverse Horizontal 独立开关"}
  sources={{
    light: useBaseUrl('/img/linguax-smooth-scroll.jpg'),
    dark: useBaseUrl('/img/linguax-smooth-scroll-dark.jpg'),
  }}
  width="420"
/>

## 与免费工具的诚实对比 {#free-alternatives}

| 能力 | Scroll Reverser | LinearMouse | Mac Mouse Fix | LinguaX |
| --- | --- | --- | --- | --- |
| 仅反转鼠标（触控板不变） | 支持 | 支持 | 支持 | **支持（垂直/水平独立）** |
| 平滑滚动 | 不支持 | 有限 | 支持 | **支持（Min Step / Speed Gain / Duration）** |
| 按设备指针速度 / 罗技硬件 DPI | 不支持 | 指针速度与加速 | 有限 | **按设备 Pointer Speed + 罗技 HID++ DPI** |
| 侧键与四向手势 / 按住说话 | 不支持 | 基础 | 支持 | **完整支持（含应用级覆盖）** |
| 输入法自动切换与 AIx | 不支持 | 不支持 | 不支持 | **支持** |
| 费用 | 免费开源 | 免费开源 | 付费买断 | 30 天免费试用，$9.9 买断（3 台设备） |

两点实在建议：
- **只需要反转方向**：直接用 **Scroll Reverser**，免费开源、专注可靠。
- **避免同时叠装多个鼠标工具**：把 Scroll Reverser + Mos + 侧键工具叠在一起会抢占同一条事件流，导致双倍滚动、卡顿或休眠失效。如果既要反转方向又要平滑滚动和按键手势，用一个工具最省心（见 [工具冲突排查](/docs/troubleshooting/conflicts-with-other-tools)）。

## 开始使用

LinguaX 提供 **30 天免费试用**（无需账号、无行为遥测），满意后 **$9.9 一次性买断支持 3 台设备**，无订阅。

**[下载 LinguaX](/download)**，免费试用 30 天。

## 相关文档

- [平滑滚动基础](/docs/mouse-plus/fundamentals/smooth-scrolling)
- [修复 macOS 鼠标滚动卡顿](/docs/mouse-plus/recipes/fix-choppy-mouse-scrolling-macos)
- [在 Mac 上关闭鼠标加速](/docs/mouse-plus/recipes/disable-mouse-acceleration-mac)
- [工具冲突排查](/docs/troubleshooting/conflicts-with-other-tools)
