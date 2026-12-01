---
title: 用鼠标侧键触发 Typeless
description: "在 macOS 上通过 LinguaX Modifier Hold（Fn）将鼠标侧键设为 Typeless 按住说话开关：按住说话，松开自动上屏。"
image: /img/linguax-push-to-voice-fn-mapping.png
keywords:
  - Typeless 鼠标触发
  - Typeless 鼠标按键
  - Typeless Mac 快捷键
  - Typeless 按住说话
  - 用鼠标触发 Typeless
  - Typeless Fn 键鼠标侧键
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Head from '@docusaurus/Head';

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {'@type': 'Question', name: '可以用鼠标按键触发 Typeless 吗？', acceptedAnswer: {'@type': 'Answer', text: '可以。Typeless 默认以 Fn（Globe）键作为按住说话热键。LinguaX 的 Modifier Hold 可以让鼠标侧键在按住期间持续模拟按下 Fn，因此按住鼠标键即开启 Typeless 听写，松开即自动插入文本。'}},
    {'@type': 'Question', name: '为什么按 Fn 时 Typeless 没有反应？', acceptedAnswer: {'@type': 'Answer', text: 'macOS 默认会抢占 Globe/Fn 键（用于显示表情与符号或切换输入法）。请打开「系统设置 → 键盘」，将「按下 🌐/Fn 键时」设为「无操作」（Do Nothing），让 Typeless 干净地接收按键信号。'}},
    {'@type': 'Question', name: '支持 Typeless 的免提（hands-free）开关模式吗？', acceptedAnswer: {'@type': 'Answer', text: '支持。如果你偏好按一下开始、再按一下结束的开关模式，请将 Click 手势绑定为 Keyboard Shortcut，并录制 Typeless 的免提快捷键（默认为 Fn + Space），不要使用 Modifier Hold。'}},
    {'@type': 'Question', name: '必须使用罗技鼠标吗？', acceptedAnswer: {'@type': 'Answer', text: '不需要。任何带空闲侧键的 USB 或蓝牙鼠标都可以。已识别的罗技型号会显示交互示意图，而 Modifier Hold 跨品牌通用。'}},
    {'@type': 'Question', name: 'LinguaX 怎么收费？', acceptedAnswer: {'@type': 'Answer', text: 'LinguaX 提供 30 天全功能免费试用（无需账号），试用后为 $9.9 一次性买断的 Lifetime 许可，覆盖 3 台设备，无订阅。'}}
  ]
};

export const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: '如何在 macOS 上用鼠标按键触发 Typeless 听写',
  description: '通过 LinguaX Modifier Hold 将鼠标侧键绑定为持续按住 Fn（Globe），实现在鼠标上按住说话驱动 Typeless 听写。',
  totalTime: 'PT2M',
  step: [
    {'@type': 'HowToStep', name: '取消 macOS 对 Globe 键的默认占用', text: '打开「系统设置 → 键盘」，将「按下 🌐/Fn 键时」设为「无操作」（Do Nothing）。'},
    {'@type': 'HowToStep', name: '在 Typeless 中保持默认 Fn 热键', text: '打开 Typeless → Settings → Shortcuts，保持默认的 Fn 按住说话热键不变。'},
    {'@type': 'HowToStep', name: '授予 LinguaX 权限并打开 Mouse', text: '在 General → Permissions 确认 Accessibility 与 Input Monitoring 均已显示 Granted，然后打开左侧边栏的 Mouse。'},
    {'@type': 'HowToStep', name: '在侧键上绑定 Modifier Hold → Fn', text: '选中一颗空闲侧键或拇指键，点击 Modifier Hold，选择 Fn，再点击 Save。'},
    {'@type': 'HowToStep', name: '在文本输入框中测试', text: '点进备忘录或文本编辑，按住鼠标按键说话并松开——Typeless 会将整理好的文字插入光标处。'}
  ]
};

<Head>
  <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
  <script type="application/ld+json">{JSON.stringify(howToSchema)}</script>
</Head>

# 用鼠标侧键触发 Typeless

**Typeless** 默认需要按住 **Fn (Globe) 键**来开启按住说话听写——但手在鼠标上时伸手去按键盘角落的 `Fn` 并不顺手，许多外接键盘与宏工具甚至无法发出真正的 macOS `Fn` 标志位。LinguaX 的 **Modifier Hold** 把真正的 `Fn` 按住信号直接放到了鼠标侧键上：按住即说，松开即上屏。

## 四步快速配置

### 1. 取消 macOS 对 Globe 键的默认占用

默认情况下，macOS 会拦截 Globe/Fn 键用于**显示表情与符号**或**更改输入法**，导致 Typeless 无法稳定收到按键事件：

1. 打开 **系统设置 → 键盘**（System Settings → Keyboard）。
2. 找到 **按下 🌐/Fn 键时**（Press 🌐/Fn key to）。
3. 将其设为 **无操作**（Do Nothing）。

### 2. 确认 Typeless 保持使用 Fn

打开 **Typeless → Settings → Shortcuts**，保留默认的 **Fn** 按住说话热键。*（如果你之后把 Typeless 改成了左/右修饰键如 Right Option，LinguaX 的 Modifier Hold 同样支持。）*

### 3. 在 LinguaX 中绑定鼠标按键

1. 在 **General → Permissions** 确认 **Accessibility** 与 **Input Monitoring** 均显示 **Granted**（macOS 27.3+ 请参考 [macOS 27.3 权限说明](/docs/troubleshooting/permissions-on-macos#macos-27-3)）。
2. 点击左侧边栏的 **Mouse**，选中一颗空闲的侧键或拇指键（`S1`、`S2` 或 `T`）。
3. 点击 **BUTTON PRESS** 下的 **Modifier Hold** 行。
4. 在右侧 **ACTION** 下拉菜单选择 **Fn**，然后点击 **Save**。

<ThemedImage
  alt={"LinguaX Mouse 工作区，展示包含 Fn 以及左/右修饰键选项的 Modifier Hold 动作选择器"}
  sources={{
    light: useBaseUrl('/img/linguax-push-to-voice-fn-mapping.png'),
    dark: useBaseUrl('/img/linguax-push-to-voice-fn-mapping-dark.png'),
  }}
  width="640"
/>

:::note 单键独占模式
**Modifier Hold** 会独占当前按键，确保按住与松开零延迟。保存后会替换该按键原有的其他手势。
:::

### 4. 实测体验

点进备忘录或任意输入框，**按住**刚才绑定的鼠标按键说话，说完**松开**——Typeless 就会将整理后的文字插入光标位置。

## 偏好开关模式？试试 Typeless 免提模式

说长段内容时如果不想一直按住按键，可以使用 Typeless 的免提模式（默认 **`Fn + Space`**——按一下开始，再按一下结束）：

1. 在 LinguaX 的 **Mouse** 页面选中你想用的侧键。
2. 点击 **Click** 行，选择 **Keyboard Shortcut**。
3. 录制 **`Fn + Space`**（LinguaX 的快捷键录制器原生支持捕获 `Fn` 组合键），点击 **Save**。

你也可以用同样的方法绑定 Typeless 的其他快捷键，例如 **Translate**（`Fn + Left Shift`）或 **Ask AI**（`⌘ + ⇧ + A`）。

## 常见问题排查

- **按住鼠标按键后 Typeless 没启动：** 确认已将 macOS 的 **按下 🌐/Fn 键时** 设为 **无操作**（第 1 步），确认 LinguaX 的 **Accessibility** 与 **Input Monitoring** 均为已授权，并在 **Mouse → Test Gestures** 中测试按键是否正常响应。
- **开始录音了但文字没插进去：** 在 macOS 系统设置中检查 Typeless 自身的**麦克风**与 **Accessibility / Input Monitoring** 权限。
- **按键被其他鼠标工具截胡：** 请参阅[与其他工具冲突](/docs/troubleshooting/conflicts-with-other-tools)，确保只有 LinguaX 在处理该按键。

## 常见问题

### 可以用鼠标按键触发 Typeless 吗？

可以。Typeless 默认使用 **Fn (Globe)** 作为按住说话热键，而 LinguaX 的 **Modifier Hold** 会在你按住鼠标按键期间持续发送真正的 `Fn` 修饰键信号。

### 为什么按 Fn 时 Typeless 没有反应？

macOS 默认把 Globe 键留给了表情符号或切换输入法。在 **系统设置 → 键盘 → 按下 🌐/Fn 键时** 选择 **无操作**（Do Nothing）即可。

### 支持 Typeless 的免提（hands-free）开关模式吗？

支持——为 **Click** 手势绑定 **Keyboard Shortcut** 并录制 `Fn + Space` 即可。

### 必须使用罗技鼠标吗？

不需要。任何带有空闲侧键的 USB 或蓝牙鼠标都支持。

## 立即体验

LinguaX 免费下载，提供 **30 天全功能试用**——无需账号，不收集行为遥测。如果契合你的工作流，只需 **$9.9 一次性买断，覆盖 3 台设备**（无订阅）。

**[下载 LinguaX](/download)**，免费试用 30 天，把 Typeless 触发键装到鼠标上。

## 相关文档

- [Mac 鼠标按住说话语音输入](/docs/push-to-talk/push-to-talk-voice-typing-mac)
- [Wispr Flow 与 superwhisper 快捷键配置](/docs/push-to-talk/wispr-flow-superwhisper-hotkey-mac)
- [Mac 上好用的按住说话语音应用](/docs/push-to-talk/best-push-to-talk-app-mac)
- [用鼠标按键触发 macOS 听写](/docs/mouse-plus/recipes/macos-dictation-mouse-button)
- [按键与侧键映射](/docs/mouse-plus/fundamentals/button-mapping)
