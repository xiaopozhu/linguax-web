---
title: "MX Master 3S 脱离 Logi Options+ 迁移指南"
sidebar_label: MX Master 3S 迁移指南
description: "在 macOS 上卸载 Logi Options+ 并将 MX Master 3S 迁移至 LinguaX：按键映射对照、彻底卸载、迁移避坑与进阶用法。"
image: /img/linguax-mouse.png
keywords:
  - 卸载 logi options plus mac
  - 迁移 logi options plus mac
  - logi options plus 替代 mac
  - 删除 logi options plus mac
  - logitech options plus vs linguax
  - mx master 3s 替代 options plus
---

# Mac 上的 MX Master 3S：从 Logi Options+ 平滑迁移至 LinguaX

如果你已经为 MX Master 3S 安装了 Logi Options+，但厌倦了它的 Electron 体积、频繁的登录引导或常驻后台代理，这篇指南将带你干净利落地迁移到 LinguaX。你会保留所有真正顺手的肌肉记忆映射，卸掉在 macOS 上并不省心的包袱，最终只留下一款约 10 MB、睡眠唤醒稳定恢复的原生工具。

:::tip 刚入手全新的 MX Master 3S？
如果你从未装过 Options+，想从零开始完整配置，可以直接跳过本页，阅读 [Mac 上的 MX Master 3S 完整配置指南](/docs/mouse-plus/models/mx-master-3s)——其中涵盖全部按键说明、三套可直接抄作业的配置方案，以及浏览器内 Bolt 接收器配对工具。
:::

:::tip 暂时还不想卸载 Options+？
LinguaX 在受支持的罗技型号上已原生支持硬件 DPI 和 SmartShift，因此日常鼠标调节不再需要 Options+。如果你想保留 Options+ 用于 **Logitech Flow**、罗技键盘背光或官方固件更新，同时让 LinguaX 接管鼠标，不必卸载——只需撤销 Options+ 的「输入监控（Input Monitoring）」权限即可。详见[排查 macOS 鼠标工具冲突](/docs/troubleshooting/conflicts-with-other-tools#mouse-utility-conflict)。
:::

## 为什么要迁出 Logi Options+

MX Master 3S 是非常出色的硬件，但在 macOS 上，不少用户会出于下面几个现实原因转向更轻量的原生工具：

- **Electron 占用高。** Options+ 作为 Electron 应用附带多个后台守护进程——磁盘占用数百 MB，且后台常驻进程持续运行。
- **登录引导频繁。** Options+ 经常提示登录罗技账号以启用云备份和附加组件。
- **睡眠唤醒不够省心。** 部分环境在恢复唤醒后需要重新插拔 Bolt 接收器或开关蓝牙，按键映射才会重新响应。
- **手势与滚动模型不同。** Options+ 不提供带阻尼的平滑滚动曲线，也没有专为按住说话设计的 Modifier Hold 手势。
- **后台更新进程常驻。** 哪怕你只用基础按键映射，Options+ 仍会安装持久运行的启动代理和自动更新器。

LinguaX 是约 10 MB 的本地优先原生应用，无账号、无行为遥测——同时提供跨 Mac 的可选 **iCloud（CloudKit）**自动同步以及鼠标配置的手动 **Import / Export**。它覆盖 MX Master 3S 的全部输入槽位，新增即时按住说话的 **Modifier Hold**、可配置触发模式（Release / Threshold / Interval）的四向拖动手势、通过 HID++ 直接调节的应用内硬件 DPI 与 SmartShift 控制，以及按应用覆盖；同时还能与任意 USB 或蓝牙鼠标配合使用。

## 迁移步骤

卸载任何软件之前，先记下你平时真正在用的映射——你需要保留的是肌肉记忆，而不是旧工具本身。

```mermaid
flowchart TD
    E["手写记下 Options+ 里的现有映射"] --> Q["退出并卸载 Options+<br/>应用 · 后台代理 · 偏好配置"]
    Q --> B["重启一次 Mac"]
    B --> D["安装 LinguaX 并授予权限"]
    D --> M["按下方对照表重建映射"]
    M --> V["完整工作一段时间验证"]
```

### 1. 把 Options+ 里的映射记下来

Options+ 没有好用的配置导出功能。打开它，进入 **MX Master 3S → Buttons**，把每颗按键当前的绑定记在纸上或备忘录里；同样记下拇指键（Options+ 中称为“手势按钮 / Gesture button”）上的手势。这里花两分钟，能省掉后面一小时回忆“哪个键原本是调度中心来着”。

### 2. 退出并彻底卸载 Options+ {#2-quit-and-uninstall-options}

先从菜单栏图标退出 Options+，然后在终端执行：

```
# 删除应用本体
sudo rm -rf "/Applications/logioptionsplus.app"

# 清理后台启动代理与守护进程
launchctl remove com.logi.optionsplus.updater 2>/dev/null || true
rm -f ~/Library/LaunchAgents/com.logi.optionsplus*.plist
sudo rm -f /Library/LaunchDaemons/com.logi.optionsplus*.plist

# 清理偏好设置、缓存与日志
rm -rf ~/Library/Application\ Support/logioptionsplus
rm -rf ~/Library/Caches/com.logi.optionsplus
rm -rf ~/Library/Logs/logioptionsplus
```

重启一次 Mac——部分 Options+ 后台代理只有在注销重启后才会彻底卸载干净。

### 3. 保留或换用 Bolt 接收器

Bolt 接收器走的是硬件通信协议，而不是软件绑定——LinguaX 开箱即支持。如果你的 MX Master 3S 原本就配对在 Bolt 接收器上，保持不动即可。如果原本用蓝牙，想换到睡眠唤醒更稳的 Bolt 接收器，可以直接用我们的[浏览器内配对工具](/tools/pair-logitech-receiver)完成配对，无需安装任何罗技软件。

### 4. 安装 LinguaX 并重新应用映射

按[安装指南](/docs/getting-started/installation)下载安装 LinguaX，授予**辅助功能（Accessibility）**和**输入监控（Input Monitoring）**权限，然后打开 **Mouse** 工作区。你的 3S 会立即通过 VID:PID 被识别并启用 HID++ 2.0 支持。

逐一对照第 1 步记下的绑定，在下面的对照表中找到对应槽位并重新设置即可。

## 映射对照表：Options+ → LinguaX

| Logi Options+ 名称 | LinguaX 槽位 / 控件 | 说明 |
|---|---|---|
| 左键 / 右键 | `Left` / `Right` | 由 macOS 直接处理（不可重映射） |
| 滚轮中键点击 | `Middle`（`M`） | 支持 Click、Double-Click、Long Press、Directional Drag 或 Modifier Hold |
| 后退 / 前进（拇指侧键） | `Side 1` / `Side 2`（`S1` / `S2`） | 完整手势支持（Click、Double-Click、Long Press、Directional Drag 或 Modifier Hold） |
| 手势按钮（Gesture button） | `Thumb`（`T`） | Options+ 提供点击 + 四向拖动；LinguaX 提供 Click、Double-Click、Long Press（经 HID++ 0.5 秒触发）、四向 Directional Drag（Release / Threshold / Interval）与 Modifier Hold |
| 水平拇指滚轮 | `WL` / `WR` | MX Master 3S 配备水平拇指滚轮（而非左右倾斜主滚轮）。未映射时自然横向滚动；映射后 `WL` / `WR` 支持 Click 动作 |
| MagSpeed 模式切换键 | `Scroll Mode`（`SM`） | 支持按键/手势映射；也可从 Mouse 动作菜单直接绑定 **Toggle Scroll Wheel Mode**（切换 SmartShift / 棘轮与无极滚动） |
| SmartShift / 滚轮模式切换 | **Toggle Scroll Wheel Mode**（`Mouse` 动作菜单） | 通过 HID++ 在棘轮与无极模式间切换。配合 LinguaX 全局平滑滚动（**Min Step / Speed Gain / Duration**，支持按应用开/关）即可获得顺手细腻的滚动体验 |
| 硬件 DPI | **Mouse → Pointer & Scroll → DEVICE → DPI** 滑块 | 通过 HID++（蓝牙或 Bolt 接收器）在应用内直接调节硬件 DPI——按设备保存并在睡眠/重连后自动恢复，独立于 macOS **Pointer Speed** 滑块 |

## 常见迁移避坑

- **两款工具同时激活。** 如果首次启动 LinguaX 时 Options+ 仍在运行，后加载的一方往往会接管事件，导致行为飘忽不定。配置 LinguaX 前，请先彻底卸载 Options+（或撤销其输入监控权限）。
- **睡眠唤醒过渡状态。** 刚删完 Options+ 时，macOS 有时需要经历一次睡眠循环才会彻底释放 HID 设备占用。如果 3S 一时响应异常，让 Mac 睡眠再唤醒一次即可。
- **Easy-Switch 配对状态。** 鼠标底部的三组 Easy-Switch 通道（1/2/3）保存在鼠标自身固件里，不依赖任何软件——迁移后完好保留。
- **Options+ 云端同步配置。** 如果之前开过云同步，本地卸载 Options+ 并不会删除罗技服务器上的配置。如需清空云端记录，请在另一台设备登录 Options+ 手动清理。
- **Bolt 接收器残留配对记录。** 如果曾在 Options+ 里解绑但配对表出现混乱，可用 LinguaX 的[浏览器内配对工具](/tools/pair-logitech-receiver)直接查看并清理接收器上的配对列表。

## 迁移完成后——进阶玩法

还原完原先的 Options+ 映射后，迁移就已经大功告成——接下来还可以顺手加上 Options+ 在 macOS 上不具备的高效玩法：

- **拇指键（`T`）按住说话。** 分配 **Modifier Hold**（即刻按下生效、松开释放，无 0.5 秒延迟）——macOS 听写或 Typeless 选用 `Fn`，Wispr Flow 或 superwhisper 可选左/右修饰键如 `Right Option`。（Modifier Hold 仅注入修饰键状态，不支持 `Space` 等普通按键。）
- **四向拖动切换空间。** 按住 `T` 向左或向右拖动即可切换 macOS 桌面空间，手不离鼠标。
- **按应用覆盖（App Scope）。** 为不同应用赋予同一按键的不同动作，并按应用单独开关平滑滚动。

完整的图文拆解与现成方案见 [Mac 上的 MX Master 3S——用 LinguaX 全面掌控](/docs/mouse-plus/models/mx-master-3s)。

## 相关文档

- [Mac 上的 MX Master 3S（完整配置指南）](/docs/mouse-plus/models/mx-master-3s)
- **已升级到 MX Master 4？** 参阅 [Mac 上的 MX Master 4](/docs/mouse-plus/models/mx-master-4)——迁移流程相同，并新增 Actions Ring（`AR`）槽位。
- **还在用 MX Master 3 或更早版本？** 参阅 [Mac 上的 MX Master 3](/docs/mouse-plus/models/mx-master-3)——槽位布局与映射方式完全一致。
- **差旅便携组合？** [MX Anywhere 3S](/docs/mouse-plus/models/mx-anywhere-3s) 采用相同的 LinguaX 配置逻辑，按键更精简。
- [兼容鼠标型号列表](/docs/mouse-plus/device-compatibility)
- [按键与侧键映射](/docs/mouse-plus/fundamentals/button-mapping)
- [macOS 上轻量级 Logi Options+ 替代方案](/docs/comparisons/logi-options-plus-alternative-macos)
