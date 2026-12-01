---
title: 用鼠标按键触发 macOS 听写
description: "通过 LinguaX Modifier Hold 将鼠标侧键映射为 Fn（地球仪）键，一键触发 macOS 原生听写或按住说话语音输入工具。"
image: /img/linguax-push-to-voice-fn-mapping.png
keywords:
  - macos 听写 鼠标按键
  - 鼠标触发 mac 语音输入
  - globe 键听写 鼠标
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

# 用鼠标按键触发 macOS 听写

打字或看网页时伸手去找键盘角落的 **地球仪（`Fn`）** 键很打断节奏。通过 LinguaX 的 **Modifier Hold**，你可以把任意空闲鼠标侧键或拇指键映射为真正的 **Fn（Globe）** 键，同时兼顾 **macOS 原生听写** 与各类按住说话语音工具。

## 原生听写（切换式）与按住说话工具的区别

```mermaid
flowchart TD
    P[鼠标侧键绑定<br/>Modifier Hold → Fn] --> T{使用哪种语音工具？}
    T -- macOS 原生听写（切换式） --> D1[匹配系统听写快捷键<br/>如连按两下触发「按两下地球仪键」]
    T -- 按住说话工具<br/>Typeless / Wispr Flow / superwhisper --> D2[按住侧键说话<br/>松开立即停止并上屏]
```

- **macOS 原生听写**采用**切换式**（常见预设为「按两下地球仪键」启动、再按一次停止）。
- **按住说话工具**（如 Typeless、Wispr Flow、superwhisper）监听持续按住修饰键：按住侧键开始录音，松开瞬间停止并插入文本。

<ThemedImage
  alt={"LinguaX Mouse 页面 Modifier Hold 动作选择器：提供 Fn 与左右 Command、Control、Shift、Option 选项"}
  sources={{
    light: useBaseUrl('/img/linguax-push-to-voice-fn-mapping.png'),
    dark: useBaseUrl('/img/linguax-push-to-voice-fn-mapping-dark.png'),
  }}
  width="640"
/>

## 第 1 步：在 LinguaX 中绑定侧键

1. 在 **General → Permissions** 确认 **Accessibility** 与 **Input Monitoring** 均为 **Granted**（macOS 27.3+ 详见 [macOS 权限指南](/docs/troubleshooting/permissions-on-macos#macos-27-3)）。
2. 进入左侧 **Mouse**，点击一个空闲侧键或拇指键（如 `S1`、`S2` 或 `T`）。
3. 点击 **BUTTON PRESS** 下的 **Modifier Hold** 行。
4. 在 **ACTION** 下拉框选择 **Fn** 并点击 **Save**。

:::note 独占当前按键
**Modifier Hold** 会独占所选按键以保证按下/松开零延迟，保存后会替换该按键原有的其他手势。
:::

## 第 2 步：开启 macOS 听写

1. 打开 **系统设置 → 键盘 → 听写**，开启听写开关。
2. 在 **快捷键** 中选择地球仪（🌐）相关选项（例如 **按两下 🌐 键**）。
3. 点击备忘录等任意文本输入框，按鼠标侧键测试听写。

## 想要真正的“按住说话、松开上屏”？

- **Typeless**（默认用 `Fn`）：见 [用鼠标侧键触发 Typeless](/docs/push-to-talk/typeless-mouse-button-mac)。
- **Wispr Flow / superwhisper**：除 `Fn` 外，Modifier Hold 也支持独立选择 **Left / Right Command、Control、Shift、Option**（如 Right Option）。见 [Wispr Flow 与 superwhisper 热键配置](/docs/push-to-talk/wispr-flow-superwhisper-hotkey-mac)。

## 排查速查

- **按了没反应**：确认 **Accessibility** 与 **Input Monitoring** 已授权，并在 **Mouse → Test Gestures** 测试按键事件。
- **按下弹出表情符号选择器**：到 **系统设置 → 键盘** 将 **按下 🌐 键时** 改为 **不执行任何操作**。
- **被其他鼠标工具拦截**：查看 [工具冲突排查](/docs/troubleshooting/conflicts-with-other-tools)。

## 开始使用

LinguaX 提供 **30 天免费试用**（无需账号、无行为遥测），满意后 **$9.9 一次性买断支持 3 台设备**，无订阅。

**[下载 LinguaX](/download)**，免费试用 30 天。

## 相关文档

- [Mac 鼠标按住说话总指南](/docs/push-to-talk/push-to-talk-voice-typing-mac)
- [用鼠标侧键触发 Typeless](/docs/push-to-talk/typeless-mouse-button-mac)
- [按键与侧键映射](/docs/mouse-plus/fundamentals/button-mapping)
