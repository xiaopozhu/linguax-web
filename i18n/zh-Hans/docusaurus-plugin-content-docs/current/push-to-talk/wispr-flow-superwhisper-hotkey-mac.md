---
title: 用鼠标侧键触发 Wispr Flow 与 superwhisper
sidebar_label: Wispr Flow 与 superwhisper
description: "通过 LinguaX Modifier Hold（Fn 或左右修饰键）或 Keyboard Shortcut，将 Wispr Flow 与 superwhisper 的语音热键绑定到 Mac 鼠标侧键。"
image: /img/linguax-push-to-voice-fn-mapping.png
keywords:
  - wispr flow 鼠标侧键 mac
  - superwhisper 鼠标快捷键 mac
  - mac 按住说话 热键设置
---

# 用鼠标侧键触发 Wispr Flow 与 superwhisper

Wispr Flow、superwhisper、MacWhisper 与 [Typeless](/docs/push-to-talk/typeless-mouse-button-mac) 的核心体验取决于触发键是否顺手。LinguaX 支持把语音热键直接搬到 **鼠标侧键**，同时兼顾**真正的按住说话（Modifier Hold）**与**单击切换（Keyboard Shortcut）**两种模式。

## 选择适合的触发方式

```mermaid
flowchart TD
    S([你的语音工具使用哪种热键？]) --> A{单个修饰键？<br/>Fn 或左/右 ⌘ ⌥ ⌃ ⇧}
    A -- 是 --> O1[方案 1 — Modifier Hold<br/>真正按住说话：按下持续按住，松开立即释放]
    A -- 否（组合键如 ⌥ + Space） --> O2[方案 2 — Click → Keyboard Shortcut<br/>切换模式：点一下开始，再点一下结束]
```

## 方案 1：Modifier Hold 实现真正按住说话（推荐）

LinguaX 的 **Modifier Hold** 支持 **Fn（Globe）** 以及独立的 **Left / Right Command、Control、Shift、Option** 修饰键，覆盖主流 Mac 语音工具最常用的按住说话热键：

1. 在 **General → Permissions** 确认 **Accessibility** 与 **Input Monitoring** 均为 **Granted**（macOS 27.3+ 详见 [macOS 权限指南](/docs/troubleshooting/permissions-on-macos#macos-27-3)）。
2. 在 Wispr Flow 或 superwhisper 中，将按住说话热键设为 **Fn（Globe）**（推荐，避免与打字快捷键冲突），或设为独立的单个修饰键（例如 **Right Option**），并先用键盘确认可正常录音。
3. 打开 LinguaX 左侧 **Mouse**，点击空闲侧键或拇指键（如 `S1`、`S2` 或 `T`）。
4. 点击 **BUTTON PRESS** 下的 **Modifier Hold** 行，选择 **Fn**（或对应的左/右修饰键）并点击 **Save**。
5. 在备忘录中按住鼠标侧键说话、松开结束，验证上屏效果。

:::note 独占按键与地球仪键提示
- **Modifier Hold** 独占所选按键（保存会替换原有手势），确保按下/松开零延迟。
- 使用 **Fn** 时，请到 **系统设置 → 键盘 → 按下 🌐 键时** 设为 **不执行任何操作**，防止弹出表情符号面板。
:::

## 方案 2：Keyboard Shortcut 实现单击切换模式

如果习惯长段听写不想一直按着鼠标，或者你的 superwhisper 模式绑定了 **`⌥ + Space`** 等多键组合：

1. 在语音工具中设定一个不冲突的切换快捷键。
2. 在 LinguaX **Mouse** 中选中侧键，点击 **Click** 行，选择 **Keyboard Shortcut**。
3. 录制完全一致的组合键并点击 **Save**。
4. 单击一次开始录音，再次单击停止并插入文本。

## 常见问题

### Modifier Hold 和 Keyboard Shortcut 有什么区别？

**Modifier Hold** 在按住鼠标键期间持续按住 `Fn` 或指定左/右修饰键（适合按住说话）；**Keyboard Shortcut** 在手势触发时瞬时发送一次组合键（适合切换模式）。

### 绑定 Right Option 会影响键盘左侧的 Option 键吗？

不会。LinguaX 独立区分 **Left Option** 与 **Right Option**（以及左右 Command / Control / Shift），左 Option 保持原样。

## 开始使用

LinguaX 提供 **30 天免费试用**（无需账号、无行为遥测），满意后 **$9.9 一次性买断支持 3 台设备**，无订阅。

**[下载 LinguaX](/download)**，免费试用 30 天。

## 相关文档

- [Mac 鼠标按住说话总指南](/docs/push-to-talk/push-to-talk-voice-typing-mac)
- [用鼠标侧键触发 Typeless](/docs/push-to-talk/typeless-mouse-button-mac)
- [Mac 好用的按住说话语音输入工具对比](/docs/push-to-talk/best-push-to-talk-app-mac)
- [按键与侧键映射](/docs/mouse-plus/fundamentals/button-mapping)
