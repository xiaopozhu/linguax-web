---
title: "macOS 权限设置"
description: "了解 LinguaX 所需的 Accessibility 与 Input Monitoring 权限、各自用途、脚本自动化提示，以及功能失效时的恢复步骤。"
keywords:
  - "LinguaX 权限"
  - "Mac 鼠标辅助功能权限"
  - "Mac 输入监控权限"
---

LinguaX 的鼠标功能与网站上下文识别需要对应的 macOS 权限；仅按应用切换输入法无需 Accessibility。

## 常见表现 {#common-symptoms}

- 切换应用后输入法没有变化。
- 浏览器中的域名规则表现不稳定。
- 首次运行快捷键脚本动作失败。

LinguaX 的常规权限设置包含以下两项：

## 所需权限 {#required-permissions}

- **Accessibility**（辅助功能）——用于鼠标事件 tap、平滑滚动、指针速度、模拟按键，以及读取前台浏览器标签页 URL 来匹配网站规则。
- **Input Monitoring**（输入监控）——用于 HID 设备管理。

> 按应用切换输入法无需 Accessibility；读取浏览器 URL 来匹配**网站域名规则**需要 Accessibility。

## 必要检查 {#required-checks}

1. 打开 LinguaX 的权限状态设置。
2. 打开 macOS **System Settings**（系统设置），确认所需权限已启用。
3. 更改权限后重新启动 LinguaX。

## macOS 27.3 及更高版本 {#macos-27-3}

macOS 27.3 把原来的 **Device Control and Data Access**（设备控制与数据访问）拆分为 **System & App Protection Override**（系统与应用保护覆盖）和 **Accessibility**（辅助功能）两项。新的「辅助功能」列表只显示读屏等辅助技术类 App，LinguaX 不会出现在那里。在 macOS 27.3 上，LinguaX 所说的 Accessibility 权限需要在「系统与应用保护覆盖」中授予。

升级到 macOS 27.3 之前已经授予的权限会继续有效。如果 LinguaX 工作正常，无需任何调整。

全新安装或权限缺失时：

1. 打开「**系统设置 → 隐私与安全性 → 系统与应用保护覆盖**」（System & App Protection Override）。
2. 向下滚动，点击 **+**，选择已安装的 **LinguaX.app**（通常位于「应用程序」文件夹）。该设置不再弹出授权请求，也不支持把 App 拖入列表。
3. 选择「**覆盖系统保护**」（Override System Protections），不要选择「**选择 App**」（Choose Apps），然后按提示输入密码确认。
4. 回到 LinguaX，权限状态会自动更新；如果功能仍无响应，请退出并重新打开 LinguaX。

如果添加时选择了「选择 App」，请点击 LinguaX 旁的 **ⓘ**，打开「**控制整台 Mac 和所有 App**」（Control Your Entire Mac and All Apps）。

**为什么需要整机授权：**鼠标手势、按键映射、平滑滚动和快捷键映射需要在前台的任意 App 中处理系统级的鼠标与键盘事件。仅授权选定 App 时，这些系统级事件不在授权范围内，即使 LinguaX 出现在列表中，相关功能也无法工作。

另外请注意：

- LinguaX 使用该权限时，菜单栏可能显示蓝色指示器，这是系统的正常行为。
- **Input Monitoring**（输入监控）仍是单独的权限。LinguaX 不需要「**完全磁盘访问权限**」，排查鼠标、浏览器网址或输入法问题时不要授予它。
- Apple 的测试版发行说明列出了一个已知问题：使用「系统与应用保护覆盖」的 App 与 Safari 及其他 WebKit App 交互时可能出现问题。如果在 macOS 27.3 上只有 Safari 中的网站规则异常，可以换用其他受支持的浏览器测试，并留意 macOS 更新。

更多背景请参阅 [macOS 27.3 权限博客文章](/blog/macos-27-3-permissions-linguax)。

```mermaid
flowchart TD
    S(["哪个功能停止工作？"]) --> AS["按应用切换输入法"]
    S --> DS["域名规则<br/>需要读取浏览器 URL"]
    S --> MS["鼠标平滑滚动与映射"]
    S --> SC["脚本动作"]
    AS --> OK1["无需额外权限<br/>检查规则本身"]
    DS --> N2{"是否已授予 Accessibility？"}
    N2 -- "否" --> R1["授予 Accessibility 并重新启动"]
    N2 -- "是" --> OK2["检查浏览器支持<br/>不支持 Firefox 域名规则"]
    MS --> N3{"是否已授予 Accessibility<br/>与 Input Monitoring？"}
    N3 -- "缺少一项" --> R2["授予两项权限并重新启动"]
    N3 -- "均已授予" --> OK3["检查映射与工具冲突"]
    SC --> N4{"是否批准了目标应用的<br/>Automation 提示？"}
    N4 -- "否" --> R3["重新运行动作并批准提示"]
    N4 -- "是" --> OK4["检查脚本本身"]
```

## 关于脚本动作的权限提示 {#about-script-action-prompts}

脚本动作控制其他应用（例如 System Events 或 Finder）时，macOS 可能另外显示 Automation（自动化）授权提示。

批准对应提示后，相关脚本动作才能执行。

## 恢复流程 {#recovery-flow}

1. 退出 LinguaX。
2. 重新打开 LinguaX。
3. 重新授予缺失的权限。
4. 测试一条应用规则。
5. 测试一条域名规则。
6. 如使用脚本动作，再运行一次内置模板。

## 更新后注意事项 {#post-update-note}

部分版本包含存储架构升级。升级后首次启动时，数据迁移可能需要额外时间，请等待迁移完成后再验证各项功能。

## 相关文档 {#related-docs}

- [首次运行](/zh-Hans/docs/getting-started/first-run)
- [鼠标问题排查](/zh-Hans/docs/troubleshooting/mouse-issues)
- [常见问题排查](/zh-Hans/docs/troubleshooting/common-issues)
- [快捷键与热键](/zh-Hans/docs/concepts/shortcut-and-hotkeys)
