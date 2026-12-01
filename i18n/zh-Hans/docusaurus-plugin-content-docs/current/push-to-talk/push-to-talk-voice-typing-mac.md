---
title: Mac 鼠标按住说话语音输入
description: "用 LinguaX 的 Modifier Hold（Fn 或左右修饰键）将鼠标侧键变成 macOS 按住说话开关，适配听写、Typeless 与 Wispr Flow。"
image: /img/linguax-push-to-voice-fn-mapping.png
keywords:
  - Mac 按住说话
  - Mac 按住说话语音输入
  - 鼠标侧键按住说话
  - Mac 按住 Fn 语音听写
  - macOS 听写鼠标快捷键
  - macOS 语音输入按住说话
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Head from '@docusaurus/Head';

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {'@type': 'Question', name: '除 macOS 自带听写外，还支持其他语音应用吗？', acceptedAnswer: {'@type': 'Answer', text: '支持。凡是以 Fn（Globe）作为触发键的语音工具——包括 Typeless、Wispr Flow、superwhisper、MacWhisper 与 macOS 听写——将 Modifier Hold 设为 Fn 即可开箱使用。LinguaX 的 Modifier Hold 还支持区分左右的 Command、Control、Shift 与 Option，适配以单一修饰键按住说话的应用。'}},
    {'@type': 'Question', name: '必须使用罗技鼠标吗？', acceptedAnswer: {'@type': 'Answer', text: '不需要。任何带有空闲侧键的 USB 或蓝牙鼠标都可以使用。23 款已识别型号（以罗技 MX Master、MX Anywhere、G502、M720、Lift 等为主）提供交互式按键示意图，而 Modifier Hold 跨品牌通用。'}},
    {'@type': 'Question', name: '系统休眠唤醒后映射还会生效吗？', acceptedAnswer: {'@type': 'Answer', text: '会。蓝牙鼠标在休眠后自动重连，LinguaX 也会在唤醒时刷新输入服务，无需重启即可继续按住说话。'}},
    {'@type': 'Question', name: '如果语音应用使用 Option + Space 这类非单一修饰键快捷键怎么办？', acceptedAnswer: {'@type': 'Answer', text: 'Modifier Hold 仅支持修饰键（Fn 以及左/右 Command、Control、Shift、Option）。如果语音应用需要非修饰键组合（例如 Option + Space 或 Fn + Space），请改用 Click 手势绑定 Keyboard Shortcut——注意 Keyboard Shortcut 发送的是单次触发（适合开关式听写模式），而不是持续按住。'}},
    {'@type': 'Question', name: 'LinguaX 怎么收费？', acceptedAnswer: {'@type': 'Answer', text: 'LinguaX 提供 30 天全功能免费试用（无需账号），试用后为 $9.9 一次性买断的 Lifetime 许可，覆盖 3 台设备，无订阅。'}}
  ]
};

export const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: '如何在 macOS 上用鼠标按键实现按住说话语音输入',
  description: '通过 LinguaX Modifier Hold 将鼠标侧键绑定为按住 Fn（Globe），并将语音工具热键设为 Fn——按住开始说话，松开自动停止。',
  totalTime: 'PT2M',
  step: [
    {'@type': 'HowToStep', name: '授予 macOS 权限', text: '打开 LinguaX 的 General → Permissions，确认 Accessibility 与 Input Monitoring 均显示 Granted。'},
    {'@type': 'HowToStep', name: '打开 Mouse 并挑选空闲按键', text: '在左侧边栏打开 Mouse，选中一颗平时不用于常规点击或滚动的侧键或拇指键。'},
    {'@type': 'HowToStep', name: '绑定 Modifier Hold → Fn', text: '点击 Modifier Hold 手势行，在下拉菜单选择 Fn，然后点击 Save。'},
    {'@type': 'HowToStep', name: '同步语音工具热键', text: '在你的语音应用（Typeless、Wispr Flow、superwhisper、MacWhisper）或 macOS 听写设置中，将触发键设为 Fn（Globe）。'},
    {'@type': 'HowToStep', name: '在纯文本输入框中测试', text: '点进备忘录或文本编辑，按住鼠标侧键说话，松开即停止并插入文字。'}
  ]
};

<Head>
  <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
  <script type="application/ld+json">{JSON.stringify(howToSchema)}</script>
</Head>

# Mac 鼠标按住说话语音输入

大拇指轻轻按住鼠标侧键说话，松手文字立刻上屏——不用担心忘记关麦，也不用把手横跨键盘去够左下角的 **Fn (Globe)** 键。LinguaX 的 **Modifier Hold** 能把任意空闲鼠标侧键变成零延迟的实体按住说话开关。

## Modifier Hold 如何工作

LinguaX 本身**不录音**，只负责精准注入语音应用监听的 macOS 修饰键信号：

- **按住鼠标按键** → LinguaX 立即按住 **Fn (Globe)**（零延迟）。
- **松开鼠标按键** → LinguaX 立即释放 **Fn (Globe)**，语音应用随即停止录音并将文字插入光标处。

```mermaid
sequenceDiagram
    participant U as 你
    participant M as 鼠标侧键
    participant L as LinguaX
    participant V as 语音应用
    U->>M: 按住按键
    M->>L: 按键按下事件
    L->>V: 持续按住 Fn (Globe) 修饰键
    V->>V: 开始录音
    Note over U,V: 按住期间自然说话
    U->>M: 松开按键
    M->>L: 按键抬起事件
    L->>V: 释放 Fn (Globe) 修饰键
    V->>V: 停止录音并上屏文字
```

## 设置步骤

1. 打开 **General → Permissions**，确认 **Accessibility** 与 **Input Monitoring** 均显示 **Granted**（macOS 27.3+ 请参考 [macOS 权限设置](/docs/troubleshooting/permissions-on-macos#macos-27-3)）。
2. 在左侧边栏打开 **Mouse**，点击一颗空闲的侧键或拇指键（例如 `S1`、`S2` 或 `T`）。
3. 点击 **BUTTON PRESS** 下的 **Modifier Hold** 行。
4. 在右侧 **ACTION** 下拉菜单中选择 **Fn**，点击 **Save**。

<ThemedImage
  alt={"LinguaX Mouse 工作区，展示 Side 1 的 Modifier Hold 动作选择器（含 Fn 以及左/右 Command、Control、Shift、Option 选项）"}
  sources={{
    light: useBaseUrl('/img/linguax-push-to-voice-fn-mapping.png'),
    dark: useBaseUrl('/img/linguax-push-to-voice-fn-mapping-dark.png'),
  }}
  width="640"
/>

:::note 单键独占模式
为了确保按下与松开零延迟，**Modifier Hold** 会独占当前按键。保存后会替换该按键上此前绑定的其他手势。
:::

## 配置语音应用保持一致

对于语音输入场景，**Fn (Globe)** 最不容易和日常打字快捷键撞车，因此最推荐使用：

- **Typeless：** 默认即使用 **Fn**——详见[用鼠标侧键触发 Typeless](/docs/push-to-talk/typeless-mouse-button-mac)。
- **Wispr Flow / superwhisper / MacWhisper：** 将按住说话键设为 **Fn (Globe)**（若你更习惯使用特定修饰键如 **Right Option**，在 LinguaX 的 Modifier Hold 下拉菜单中选对应的左/右修饰键即可）。详见 [Wispr Flow 与 superwhisper 快捷键配置](/docs/push-to-talk/wispr-flow-superwhisper-hotkey-mac)。
- **macOS 自带听写：** 采用点击开关式而非按住式——详见[用鼠标按键触发 macOS 听写](/docs/mouse-plus/recipes/macos-dictation-mouse-button)。

:::tip 防止 macOS 抢占地球仪（Globe）键
如果按下 Fn 弹出表情符号面板或切换了输入法，而不是触发语音应用，请打开 **系统设置 → 键盘**，将 **按下 🌐 键时**（Press 🌐 key to）改为 **无操作**（Do Nothing）。
:::

## 排查速查

- **按住按键没有开始录音：** 确认 **General → Permissions** 中的 **Accessibility** 与 **Input Monitoring** 均为 **Granted**，并在 **Mouse → Test Gestures** 中验证按键正常触发。
- **在备忘录里正常，换个应用就不行：** 检查语音应用自身是否已获得 macOS 的**麦克风**以及 **Accessibility / Input Monitoring** 权限。
- **触发了旧动作：** 检查是否有其他鼠标或改键工具（Logi Options+、BetterMouse、Karabiner）正在拦截同一按键——详见[与其他工具冲突](/docs/troubleshooting/conflicts-with-other-tools)。

## 常见问题

### 除 macOS 自带听写外，还支持其他语音应用吗？

支持。凡是以 **Fn (Globe)** 触发的语音工具——Typeless、Wispr Flow、superwhisper、MacWhisper 或 macOS 听写——均可直接使用。对于以单一修饰键触发的应用，LinguaX 的 Modifier Hold 还提供区分左右的 Command、Control、Shift 与 Option。

### 如果语音应用使用 Option + Space 这类非单一修饰键快捷键怎么办？

**Modifier Hold** 支持的是修饰键（`Fn` 与左/右 `⌘ ⌥ ⌃ ⇧`），不包含字母键或空格键。若需要使用 `⌥ + Space` 或 `Fn + Space` 这类多键组合，请为普通 **Click** 手势绑定 **Keyboard Shortcut**——这会发送干脆的单次按键触发，适合**开关模式**（按一下开始，再按一下停止），而非持续按住模式。

### 必须使用罗技鼠标吗？

不需要。任意带有空闲侧键的 USB 或蓝牙鼠标都支持。

### 系统休眠唤醒后映射还会生效吗？

会。蓝牙鼠标与 LinguaX 输入服务在休眠唤醒后都会自动恢复，无需重启应用。

## 立即体验

LinguaX 免费下载，提供 **30 天全功能试用**——无需账号，不收集行为遥测。如果契合你的工作流，只需 **$9.9 一次性买断，覆盖 3 台设备**（无订阅）。

**[下载 LinguaX](/download)**，免费试用 30 天，把按住说话放到鼠标侧键上。

## 相关文档

- [用鼠标侧键触发 Typeless](/docs/push-to-talk/typeless-mouse-button-mac)
- [Mac 上好用的按住说话语音应用](/docs/push-to-talk/best-push-to-talk-app-mac)
- [Wispr Flow 与 superwhisper 快捷键配置](/docs/push-to-talk/wispr-flow-superwhisper-hotkey-mac)
- [用鼠标按键触发 macOS 听写](/docs/mouse-plus/recipes/macos-dictation-mouse-button)
- [按键与侧键映射](/docs/mouse-plus/fundamentals/button-mapping)
- 相关博客：[在 Mac 上用鼠标按键实现按住说话](/blog/push-to-talk-on-mac-with-a-mouse)
