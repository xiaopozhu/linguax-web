---
title: 规则与优先级
description: "清晰了解 LinguaX 的生效优先级：输入法规则（网站域名 > 应用 > 默认）与鼠标作用域（应用级 vs 设备级 vs 全局）。"
keywords:
  - linguax 规则优先级
  - 输入法切换优先级 mac
  - 鼠标应用覆盖规则
  - 域名匹配规则
---

# 规则与优先级

当多个规则或设置同时指向当前窗口时，LinguaX 始终按确定、透明的优先级解析，没有黑盒猜测。

## 1. 输入法切换解析顺序

自动切换输入法永远遵循 **从具体到通用** 的顺序：

**`网站域名规则（精确域名）` → `网站域名规则（父域名回退）` → `应用规则` → `全局默认（Default Source）`**

```mermaid
flowchart TD
    S([前台应用或浏览器标签页变化]) --> B{支持的浏览器？<br/>Safari · Chrome · Edge · Brave · Opera · Arc}
    B -- 否 --> AR{存在 App Rule？}
    AR -- 是 --> A1[应用 App Rule]
    AR -- 否 --> GD[应用 Default Source]
    B -- 是 --> EX{精确匹配 Web Rule？<br/>自动忽略 www.}
    EX -- 是 --> W1[应用精确 Web Rule]
    EX -- 否 --> PR{匹配父域名 Web Rule？}
    PR -- 是 --> W2[应用父域名 Web Rule]
    PR -- 否 --> BAR{存在浏览器 App Rule？}
    BAR -- 是 --> A2[应用浏览器 App Rule]
    BAR -- 否 --> GD
```

### 关键细节
- **自动忽略 `www.`**：配置 `example.com` 会同时匹配 `example.com` 与 `www.example.com`。
- **子域名优先于父域名**：如果同时配置了 `google.com → ABC` 与 `docs.google.com → 简体拼音`，那么 `mail.google.com` 会回退匹配 `ABC`，而 `docs.google.com` 会优先命中 `简体拼音`。
- **直达快捷键立即生效**：触发 **Input Sources → Shortcuts** 中绑定的热键会立刻切到指定输入法，直到下次应用/标签页切换。
- **Firefox 说明**：Firefox 不支持网站域名规则，会直接走 `App Rule → Default Source`。

## 2. 鼠标设置的作用域与优先级

鼠标控制清晰划分为 **应用级（APP SCOPE）**、**设备级（Per-Device）** 与 **全局（Global）** 三层：

| 设置项 | 生效顺序 / 作用域 | 说明 |
| --- | --- | --- |
| **按键与手势映射** | **应用级（APP SCOPE）** → **全局（Global）** | 按前台应用的 Bundle ID 匹配 |
| **平滑滚动开关** | **应用级（APP SCOPE）** → **全局（Global）** | 按住任意修饰键（`⌘ ⌥ ⌃ ⇧ Fn`）时无论作用域如何都会临时暂停平滑 |
| **平滑滚动三参数**（`Min Step` / `Speed Gain` / `Duration`） | **仅全局** | 所有开启平滑滚动的应用共用同一套曲线参数 |
| **垂直 / 水平滚动反转**（`Reverse Vertical` / `Reverse Horizontal`） | **仅全局（仅鼠标）** | 作用于所有鼠标，永不反转苹果触控板 |
| **Pointer Speed（指针速度）** | **按设备保存** | 按不同鼠标型号分别持久化（同型号两台设备共享一份配置） |
| **罗技硬件 DPI** | **按设备保存** | 兼容罗技鼠标按设备保存，休眠唤醒或重连后自动恢复 |

### 单个鼠标按键内的手势判定顺序
1. 若该槽位绑定了 **Modifier Hold**，则独占该按键（按下即刻生效、松开即刻释放，会替换原有其他手势）。
2. 否则，按下并移动超过阈值触发 **Directional Drag（四向拖动）**；静止按住满 **0.5 秒** 触发 **Long Press**；快速按下释放解析为 **Click / Double-Click**。
3. 滚轮倾斜 / 拇指滚轮槽（`WL` / `WR`）仅支持 **Click**（未映射时按住倾斜滚轮可持续滚动）。

## 让规则长期保持清爽的建议

- 让 **Default Source**（输入法）和 **Global**（鼠标）覆盖 80% 的日常应用，只为真正的例外添加覆盖规则。
- 避免为同一域名创建重复规则。
- 若某条规则未按预期生效，优先检查 [macOS 权限指南](/docs/troubleshooting/permissions-on-macos) 并确认窗口右上角未处于 **Pause** 暂停状态。

## 相关文档

- [应用与网站规则](/docs/input-source/app-and-website-rules)
- [应用级鼠标覆盖](/docs/mouse-plus/fundamentals/app-scoped-overrides)
- [LinguaX 工作原理](/docs/concepts/how-linguax-works)
- [常见问题排查](/docs/troubleshooting/common-issues)
