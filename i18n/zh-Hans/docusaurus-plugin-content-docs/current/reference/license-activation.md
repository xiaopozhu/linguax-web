---
title: 许可激活与设备管理
description: "在 General → About & License 激活 LinguaX Lifetime 许可、管理 3 台 Mac 设备额度、释放旧设备以及排查激活失败。"
keywords:
  - linguax 许可激活
  - linguax 激活码
  - linguax 3 台设备
---

# 许可激活与设备管理

购买 Lifetime 许可后，按以下步骤激活 LinguaX、在多台 Mac 上共享额度，或在换机时释放旧设备槽位。

## 激活前准备

- 将 LinguaX 更新至最新版本（通过 **General → General → Automatic Updates** 或 [下载页](/download)）。
- 确保当前 Mac 已连接网络（激活及约每 24 小时一次的许可校验需要联网）。
- 准备好结账时使用的邮箱与订单/许可信息。

## 激活步骤

1. 打开 LinguaX，点击左侧导航 **General → About & License**。
2. 点击激活入口并输入购买邮箱与许可信息。
3. 确认后页面会显示你的 **Email**、**Purchased** 购买日期与已激活状态。

```mermaid
flowchart TD
    P[购买 Lifetime 许可<br/>保留结账邮件] --> A[打开 General → About & License]
    A --> E[输入购买邮箱 / 许可信息]
    E --> V{激活成功？}
    V -- 是 --> S[已激活 — 占用 3 台设备中的 1 个名额]
    V -- 否 --> R[核对拼写 · 检查网络 · 更新至最新版]
    R --> A
    S -. 更换新 Mac .-> D[在旧 Mac 的 About & License 中停用]
    D --> A
```

## 管理 3 台设备额度

一份 **$9.9 一次性买断许可** 可同时在 **最多 3 台 Mac** 上激活。

### 在第 2、3 台 Mac 上激活
1. 在新 Mac 安装并打开 LinguaX。
2. 进入 **General → About & License**，输入**同一套购买信息**即可激活。
3. 如需自动同步规则与映射，登录同一 iCloud 账号即可（见 [备份、同步与恢复](/docs/reference/backup-and-restore)）。

### 释放设备名额
当 3 个名额已满且需要更换或出售旧 Mac 时：
1. 在旧 Mac 上打开 **General → About & License** 执行停用 / 退出许可，名额会立刻释放。
2. **旧 Mac 已抹盘、丢失或无法开机？** 请将购买邮箱与订单号发送至 **[hello@linguax.app](mailto:hello@linguax.app)**，我们会人工帮你释放旧槽位。

## 许可校验与 AIx 说明

- **周期校验**：在线状态下约每 **24 小时**校验一次许可状态，短时离线不影响正常使用。
- **AIx 使用**：AIx 需要有效的 LinguaX 许可；托管 **LinguaX AI** 使用点数，**Your API** 直连自有接口且不消耗 LinguaX 点数。

## 激活失败排查

1. 核对购买邮箱和许可字符串前后是否多出空格或拼写错误。
2. 确认本地代理或防火墙没有拦截 LinguaX 的校验请求。
3. 更新至最新版、彻底退出重开 LinguaX 后重试一次。

若仍无法激活，请将 LinguaX 版本号、macOS 版本号、购买邮箱及完整报错文案发送至 **[hello@linguax.app](mailto:hello@linguax.app)**。

## 相关文档

- [试用与买断对比](/docs/reference/trial-vs-lifetime)
- [退款与发票](/docs/reference/refunds-and-invoice)
- [备份、同步与恢复](/docs/reference/backup-and-restore)
