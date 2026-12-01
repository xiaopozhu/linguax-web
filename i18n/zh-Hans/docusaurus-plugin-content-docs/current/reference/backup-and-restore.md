---
title: 备份、同步与恢复
description: "通过 iCloud（CloudKit）在多台 Mac 间自动同步完整 LinguaX 配置，同时支持鼠标映射配置的一键导出与导入。"
keywords:
  - linguax 备份
  - linguax icloud 同步
  - 迁移 linguax 到新 mac
  - 导出鼠标配置 linguax
---

# 备份、同步与恢复

LinguaX 提供两种互补的配置同步与备份方式：

1. **iCloud（CloudKit）自动同步**：跨同一 Apple 账号下的多台 Mac 自动同步**全量配置**。
2. **鼠标配置手动导出 / 导入**：在 **Mouse** 工作区内一键将鼠标映射导出为本地文件或导入恢复，适合离线备份或跨不同 Apple 账号迁移。

## 1. iCloud 自动同步（完整配置）

开启 iCloud 后，LinguaX 基于 **iCloud（CloudKit）** 自动同步 Core Data 配置：

- 覆盖 **App Rules**、**Web Rules**、**Keyboard 快捷键动作** 以及 **鼠标设备配置**。
- 在 Mac A 上的修改会自动同步到 Mac B，无需手动管理备份文件。

```mermaid
flowchart LR
    A[Mac A<br/>修改规则或映射] --> IC[(你的 Apple iCloud<br/>CloudKit)]
    IC --> B[Mac B<br/>自动同步更新]
    IC -. 同一 Apple 账号 .-> N[新 Mac<br/>首次启动后自动恢复]
```

### 迁移到新 Mac（iCloud 路径）

1. 在新 Mac 登录**同一个 Apple 账号**并开启 iCloud 云盘。
2. 安装并从 `/Applications` 启动 LinguaX，在 **General → Permissions** 授予 **Accessibility** 与 **Input Monitoring**。
3. 稍候片刻让 iCloud 拉取完整配置。
4. 在 **General → About & License** 激活许可（一份 Lifetime 许可支持最多 **3 台 Mac**，见 [许可激活](/docs/reference/license-activation)）。

## 2. 鼠标映射文件导出与导入

如果你想在大幅调整手势前做一份本地快照，或者把鼠标配置带到不同 Apple 账号的公司电脑：

1. 进入左侧 **Mouse**，在左栏 **CONFIGURATION** 中点击 **Export**，将鼠标映射导出为文件（默认保存至 `~/Downloads`）。
2. 在同一台或另一台 Mac 上点击 **Import** 并选择导出的文件。
3. 在导入预览中核对内容，选择 **合并（Merge）** 或 **覆盖（Overwrite）** 即可完成恢复。

:::caution 危险操作区：Clear All Configurations
点击左栏 **DANGER ZONE** 下的 **Clear All Configurations** 会清空所有鼠标映射配置。操作前建议先点一次 **Export** 留存备份。
:::

## 迁移后的快速校验

1. 打开 **Mouse → Test Gestures** 验证主力侧键与平滑滚动。
2. 切换两个带 **App Rules** 的应用和两个带 **Web Rules** 的网页标签页。
3. 触发一条 **Keyboard** 快捷键（如运行 AppleScript，批准新机器的 **Automation** 授权）。
4. 在 **General → General** 按需开启 **Launch at Login**。

## 如果 iCloud 同步较慢

- 确认两台 Mac 登录了**同一个 Apple 账号**、网络畅通且已开启 iCloud 云盘。
- 彻底退出并重新打开 LinguaX 触发新一轮同步（新机器首次全量拉取可能需要几分钟收敛）。

## 相关文档

- [安装指南](/docs/getting-started/installation)
- [首次运行](/docs/getting-started/first-run)
- [许可激活](/docs/reference/license-activation)
- [隐私与安全](/docs/reference/privacy-and-security)
