---
title: "日志与诊断"
description: "打开 LinguaX 诊断中心，采集并导出日志，整理复现步骤与问题信息，加快支持处理。"
keywords:
  - "LinguaX 日志"
  - "LinguaX 诊断"
  - "LinguaX 问题反馈"
---


完善的诊断信息能明显缩短问题处理时间。

## 打开诊断中心 {#how-to-enable-diagnostics-in-release-build}

### 采集与导出 {#session-unlock-from-settings}

1. 打开 LinguaX，进入 **General → Support**（通用 → 支持）。
2. 点击 **Diagnostics** 区域中的 **Diagnostics Center**（诊断中心）。面板打开后会自动开始采集。
3. 保持诊断面板打开，复现遇到的问题。
4. 点击 **Export Diagnostics**（导出诊断），保存诊断包，并连同复现步骤发送给支持团队。

```mermaid
flowchart TD
    S["General → Support"] --> D["打开 Diagnostics Center"]
    D --> R["保持面板打开并复现问题"]
    R --> E["Export Diagnostics 导出诊断"]
    E --> A["将诊断包与复现步骤发送给支持团队"]
```

关闭诊断面板后会自动停止采集。导出内容包括应用与设备日志，不包含键入的文字或许可证文件内容。

## 需要收集的信息 {#what-to-collect}

- LinguaX 版本。
- macOS 版本。
- 受影响的应用或浏览器名称。
- 受影响域名（如果与网站规则相关）。
- 问题发生时间。
- 预期行为与实际行为的准确区别。
- 简洁的复现步骤。

## 复现步骤模板 {#reproduction-template}

1. 打开 `<应用或网站>`。
2. 从 `<场景 A>` 切换到 `<场景 B>`。
3. 实际结果：`<发生了什么>`。
4. 预期结果：`<应该发生什么>`。

## 规则快照清单 {#rule-snapshot-checklist}

联系支持前，请记录：

- 预期触发的应用规则。
- 预期触发的域名规则（如有）。
- 任何范围较广或重叠的规则。

## 建议附上的证据 {#evidence-to-attach}

- 相关规则设置截图。
- 简短录屏。
- 应用内错误提示的完整原文。

请避免分享敏感个人数据。

## 联系支持前的最小验证 {#minimal-validation-before-contacting-support}

1. 重启 LinguaX。
2. 测试一条简化规则。
3. 重新测试原始场景。

如果问题仍存在，请发送收集到的诊断信息。

## 反馈奖励 {#feedback-reward-policy}

如果你的反馈被采纳并在版本中发布，LinguaX 将赠送 1 年许可。

## 相关文档 {#related-docs}

- [鼠标问题排查](/zh-Hans/docs/troubleshooting/mouse-issues)
- [常见问题排查](/zh-Hans/docs/troubleshooting/common-issues)
- [macOS 权限](/zh-Hans/docs/troubleshooting/permissions-on-macos)
- [与其他工具的冲突](/zh-Hans/docs/troubleshooting/conflicts-with-other-tools)
