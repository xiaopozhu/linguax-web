# LinguaX 功能权威事实（2026-12-01 对齐 6000 系列新界面与 4850–6027 已发布能力）

> 来源：`linguax-app` 源码调研（2026-06-12 基线；2026-07-27 / 10-28 / 11-15 / 12-01 复核）结合 `docs/reference/changelog.md`（至 `2025.12.6027`）与 6000 系列真实界面截图核对。**这是文档/博客内容的唯一事实依据**。

## 1. 产品架构与 6000 系列界面

6000 系列采用左侧 5 栏平级导航：**Mouse**、**Keyboard**、**Input Sources**、**AIx**、**General**（窗口右上角带全局 **Pause** 暂停开关）。旧版 Home / Mapping / Mouse+ / Settings / Feel Adjustment 名称不应再套用到新版 UI 介绍中。

- **Mouse、Keyboard、Input Sources、AIx** 均为独立平级能力模块，各自可独立启用或关闭，互不强制依赖。
- **不要把输入法切换描述为「鼠标增强的附加/子功能」**；也**不要在面向用户的公开文档里出现“营销叙事优先写鼠标”之类的内部策略句式**。
- 输入法切换既支持自动规则（App Rules / Web Rules），也支持在 **Input Sources → Shortcuts** 中绑定直达快捷键。

## 2. 平滑滚动与滚轮控制（Mouse → Pointer & Scroll）

- 位于 **Mouse** 页右栏 **Pointer & Scroll** 面板。
- **SMOOTH SCROLL（GLOBAL）**：开关 **Enabled**（提示："Hold any modifier key (⌘ ⌥ ⌃ ⇧ Fn) to scroll without smoothing"，保证缩放等修饰滚轮交互精准）。
- **三个全局滑块**（不是 Speed/Smoothness！）：
  - **Min Step**：范围 1.0–100.0，默认 **33.6**
  - **Speed Gain**：范围 1.0–10.0，默认 **2.70**
  - **Duration**：范围 1.0–5.0，默认 **4.35**
- **GLOBAL SCROLL**：**Reverse Vertical** / **Reverse Horizontal** 两个**独立**全局开关（仅作用于鼠标，触控板原生放行）。
- **ACTIONS**：**Reset Defaults** 可一键恢复默认参数。
- **横向滚动与侧键滚动**：
  - 兼容罗技鼠标支持滚轮左右倾斜（`WL`/`WR`）与拇指滚轮横向滚动，按住未映射动作的滚轮倾斜方向可持续横向滚动（`6026`）。
  - 动作库 **Gestures & Scrolling** 中支持组合横向滚动 **Scroll Left / Scroll Right**（`6012`）与 **Trackpad Zoom**（按住映射键并滚动滚轮缩放，`6017`）。
  - 兼容罗技鼠标（如 Lift）支持**侧键滚动**（按住已配置的侧键并滚动滚轮触发动作，含平滑滚动与缩放，`6020`）。

## 3. 作用域规则（Global / Per-Device / Per-App）

- **Per-App 覆盖（App Scope）**：位于 **Mouse** 页中栏 **APP SCOPE**，支持：
  - **Smooth Scroll 开关**（按 App 单独开/关平滑滚动）
  - **按键与手势映射**（按 App 覆盖具体按键的手势绑定）
- **Per-Device 持久化**：**Pointer Speed** 与兼容罗技硬件 **DPI** 按设备保存（同 VID:PID 的两台同型号设备无法区分，共享配置）。
- **严格全局（不支持 Per-App / Per-Device）**：平滑滚动三参数（Min Step / Speed Gain / Duration）和两个滚动反转开关（Reverse Vertical / Reverse Horizontal）。
- 不要宣称“可 per-app 调滚动手感/速度/翻转”，也不要把 Reverse Vertical/Horizontal 写成“per-device 开关”。

## 4. 按键映射 / 槽位

- 槽名：Left/Right Button（不可配置）、Middle (`M`)、Side 1–4 (`S1`–`S4`)、Scroll Mode (`SM`)、Thumb (`T`)、Extra 1–5、Actions Ring (`AR`，MX Master 4)、G502 系列 `G7/G8/G9`、Wheel Tilt / Thumb Wheel Left/Right (`WL`/`WR`)。
- 不要给绝对 buttonID 数字（编号在不同设备/helper 不一致），统一用槽名。
- 物理硬件注意：MX Master 3 / 3S / 4 的 `WL`/`WR` 对应**拇指滚轮**，不是侧按主滚轮；MX Anywhere 3 / 3S 没有独立拇指键；Logi Lift 与 M850 L 的 `T` 槽对应顶部 DPI/指针速度键。
- Mouse 页左栏 **CONFIGURATION** 提供 **Test Gestures**、`Buttons or scrolling not working?`（直达冲突排查文档）、**Import**、**Export**，以及 **DANGER ZONE → Clear All Configurations**。

## 5. 手势类型（UI label）

**Click / Double-Click / Long Press / Modifier Hold / Drag Up / Drag Down / Drag Left / Drag Right**

- **Click / Double-Click**：单击与双击。
- **Long Press**：按住 **0.5s** 触发（不是 200ms！）；拇指键 (`T`) 的长按仅 Logitech HID++ 路径可用。
- **Directional Drag（Drag Up / Down / Left / Right）**：按住并向四个方向拖动，支持三种触发模式：**Release / Threshold / Interval**，拖动时有屏幕模式指示。
- **Modifier Hold**：按住鼠标键即刻生效（无 0.5s 延迟）、松开立即释放，与同一按键上的其他手势互斥（保存 Modifier Hold 会替换该键上原有的其他手势）。
- 滚轮倾斜/拇指滚轮槽 (`WL`/`WR`) 仅支持 Click（未映射时按住滚轮倾斜可持续滚动）。

## 6. Modifier Hold / Push-to-Talk

- 新版 Modifier Hold 支持 9 个选项：**Fn（Globe）** 以及 **Left/Right Command**、**Left/Right Control**、**Left/Right Shift**、**Left/Right Option**。
- 机制：按住鼠标键时注入指定修饰键 flag，松开立即撤销。**与音频/录音无关**，纯修饰键状态注入。
- **语音输入教程（macOS Dictation / Typeless 等）明确选择 `Fn`**；其他左右修饰键用于相应的快捷键工作流（如 Wispr Flow / superwhisper 选择 Right Option 或单手持键配合点击）。
- 仅支持修饰键，**不支持普通按键（如 Space）作为 Modifier Hold**；仅鼠标按钮可绑 Modifier Hold，键盘无此动作。
- 普通 **Keyboard Shortcut** 映射是瞬时触发组合键，**不会**在按住鼠标键期间持续按住普通按键。

## 7. 指针速度与硬件 DPI / SmartShift（Pointer & Scroll）

- 新版 UI 面板：**Mouse → Pointer & Scroll → DEVICE**，其中 **Pointer Speed** 滑块（范围 **0.1–5.0**，默认 **1.0**）。
- **per-device 持久化**（按设备 stableID 存），写入私有 `HIDMouseAcceleration`；同型号多台（同 VID:PID）无法区分。
- Pointer Speed 调节 macOS 追踪响应，**不是**独立的“关闭鼠标加速开关”（macOS 14+ 系统设置已自带原生指针加速开关）。
- **Pointer Speed 与硬件 DPI 是独立设置**：前者走 macOS 私有加速度接口；兼容 Logitech 型号（USB 接收器、蓝牙，以及 `6026` 起的有线 Logitech G 系列）在 **Pointer & Scroll → DEVICE** 面板中会显示独立的 **DPI** 滑块，经 HID++ 直接调节，休眠/重连后自动恢复。
- **SmartShift / 滚轮模式**：鼠标动作列表提供独立的 **Toggle Scroll Wheel Mode** 动作，一键切换棘轮与无极滚动模式（`4850`）。

## 8. 设备识别与兼容清单

- **基础鼠标功能（平滑滚动 / Pointer Speed / 通用按键）适用于任意 USB/蓝牙鼠标，无需驱动**。
- **增强型号识别 + 专属 profile（拇指键 / 特殊键 / HID++）** 白名单：**23 款**（唯一数据源：`linguax-app` 的 `LinguaX/Resources/MouseDatabase.json`，改动后同步本文件、`src/data/mouse-compatibility.json` 与 `docs/mouse-plus/device-compatibility.md`）。
  - Logitech 19 款：MX Master/2S/3/3S/4、MX Anywhere 2/2S/3/3S、M720 Triathlon、M750/M750 L、M850 L、M585/M590、Lift、POP、G502 X/HERO/Proteus Spectrum、G305 LIGHTSPEED
  - 其他 4 款：Microsoft Surface Precision、Razer Viper Ultimate、Razer DeathAdder V3、Apple Magic Mouse 2
- **M850 L 仅包含普通版**（PID `0xB049`），4 个可配置槽位：`M`、`S1`、`S2`、`T`（顶部 DPI/指针速度键，非独立拇指键）；商用版不在列表。DPI 键映射 ≠ 硬件 DPI 调节。
- **Magic Mouse 2** 虽在白名单内，但 0 个可配置槽位且被隐藏，不可映射。
- **G102 LIGHTSYNC** 当前不在白名单；走通用 HID，板载 DPI 键默认由固件处理，不承诺直接映射。
- **G502 X / HERO / Proteus Spectrum** 各有 9 个可配置槽位，含命名槽位 **G7 / G8 / G9**；有线 G 系列支持按键捕获（`5013`）、休眠恢复（`5200`）与硬件 DPI 调节（`6026`）。
- **MX Ergo 与 G Pro X Superlight / Superlight 2** 不在白名单，走通用 HID 引擎（仅单击级基础按键映射 + 平滑滚动 + 指针速度；初代 Superlight 仅支持 Lightspeed 接收器，无蓝牙）。
- 电量：仅 BLE（GATT 0x180F）与 Logitech HID++ 支持；有线/普通 USB 无电量。
- 无线接收器：兼容 Bolt / Unifying / Lightspeed 及直连蓝牙；官网提供浏览器内免驱动配对工具 `/tools/pair-logitech-receiver`（Chrome / Edge）。

## 9. 键盘页面与动作类型（Keyboard & Mouse Actions）

- **Keyboard** 页面按 **All Shortcuts / Media & System / Apps & Content / Automation** 分组管理全局快捷键，右栏显示 **Shortcut Overview** 就绪状态。
- **鼠标按键动作下拉菜单分组**（对齐 6000 UI 真实截图）：System Features、Apps & Windows（含 Open Application）、Document Editing、Finder Actions、Screenshot & Recording、Tabs & Navigation、Gestures & Scrolling、Developer、Media Control、Automation（含 Apple Shortcuts）、Toggle Scroll Wheel Mode、Keyboard Shortcut；Modifier Hold 为独立手势行。
- **核心动作能力**：
  - **System Setting**（41+ 预设，覆盖系统控制、窗口管理、编辑、Finder、多套截图、Space/标签页切换、开发者工具 Inspect Element / Hard Refresh / Copy File Path / Open Terminal Here、Trackpad Zoom、Scroll Left/Right 等）
  - **Media Control**（播放/暂停、切歌、音量）
  - **Open Application**（启动或切换应用）
  - **Paste Preset Text**（粘贴预设文本，键盘快捷方式）
  - **Keyboard Shortcut**（录制并发送组合键，支持 `Fn` 组合、独立 `Delete (⌫)` / `Forward Delete (⌦)` 及左右修饰键区分）
  - **Modifier Hold**（仅鼠标：按住 `Fn` 或左/右 `⌘⌥⌃⇧`）
  - **Custom Script**（**仅 AppleScript**，`NSAppleScript` 本地执行，3 个内置模板：Restart Dock / Copy Current Path / Clear Pasteboard；Shell 需经 `do shell script` 间接调用；运行前有风险提示）
  - **Run Apple Shortcuts**（运行系统「快捷指令」，鼠标和键盘均支持，`4850`）
  - **Switch Input Source**（在 **Input Sources → Shortcuts** 中配置直达快捷键，不在鼠标按钮直接动作列表中）
- **触发类型**：
  - 标准键盘快捷键（修饰键组合，或 F1–F19 / 导航键 / Delete 等白名单单键）
  - 9 个固定 Logitech 消费键（Calculator / Back / Forward / Play-Pause / Next / Prev / Vol Up / Vol Down / Mute，HID Consumer Page 监听，不要说“支持任意多媒体键”）
  - 鼠标按键与手势
- **限制**：`Switch Space Left/Right`（私有触控板手势 API）、`Empty Trash`、`Open Terminal Here` 仅限鼠标触发；占位动作 `browserNavigate` / `clipboard` / `mouseGesture` / `systemCommand` 未实现，不要写成已支持。

## 10. 输入法自动切换（Input Sources）

- **界面结构**：左侧 `Overview / Shortcuts / App Rules / Web Rules`，右栏 **Source Settings**（`Automatic Switching` 总开关、`Default Source` 全局默认）。
- **优先级**：**Web Rules（网站域名规则）> App Rules（应用规则）> Default Source（全局默认）**。
- **域名匹配**：精确匹配 → 父域回退（`mail.google.com` → `google.com`），自动去除 `www.`。添加 Web Rule 直接填写域名与目标输入法，无需选择浏览器。
- **权限**：**按 App 切换不需要辅助功能权限；按网站域名切换需要辅助功能权限**。
- **支持浏览器**：**Safari、Chrome、Edge、Brave、Opera、Arc**（`5005` 起支持 Safari 标签页感知与 Chromium 事件驱动即时切换）。**Firefox 不支持按域名切换**。

## 11. 权限与 macOS 27.3

- **两项核心隐私权限**（在 **General → Permissions** 查看状态并通过 **Open Settings** 跳转）：
  - **Accessibility（辅助功能）**：用于鼠标事件 tap、平滑滚动、指针速度、快捷键模拟、浏览器域名读取与 AIx 选区读取。
    - **macOS 27.3+**：在 **System Settings → Privacy & Security → System & App Protection Override** 中点击 `+` 添加 `LinguaX.app` 并选择 **Override System Protections**（不要选 Choose Apps）。
  - **Input Monitoring（输入监控）**：用于 HID 设备管理与鼠标按键/快捷键检测。
- **按需权限**：运行控制其他 App 的 AppleScript 或读取浏览器上下文时，macOS 可能额外弹出 **Automation** 授权。**不需要 Full Disk Access**。

## 12. 通用设置、许可与支持（General）

- **General → General**：`Enable LinguaX`（暂停而不退出）、`Launch at Login`、`Show Menu Bar Icon`（隐藏后可从 Finder/Spotlight 重新打开恢复，后台仍运行）、`Automatic Updates`、`Show Action Feedback`（屏幕底部轻量动作确认提示）、`App Language`；右栏 **Overview** 显示本会话切换次数与规则/设备/快捷键统计。
- **商业事实（权威）**：**30 天免费试用 + $9.9 一次性买断（3 台设备），无订阅**。价格真相源指向官网 `/pricing`。
- 试用期解锁全部核心功能，无需账号；License 验证周期 24 小时；在 **General → About & License** 查看与管理许可。
- **AIx 许可说明**：AIx 需要有效的 LinguaX 许可，但 **LinguaX AI** 使用点数，**Your API** 直连用户自有兼容接口（不消耗 LinguaX 点数）。**不要宣称 $9.9 买断包含无限 AI 使用量**。
- 官方支持邮箱：**`hello@linguax.app`**。作者：**Ermulin Studio**。

## 13. 同步、备份与导入导出

- **全量配置跨 Mac 自动同步**：通过 **iCloud（CloudKit）自动同步**（App 规则、网站规则、快捷键动作、鼠标设备等 Core Data 配置），同一 Apple Account 的多台 Mac 可自动同步（可选）。
- **鼠标映射手动导入/导出**：在 **Mouse** 页左栏 **CONFIGURATION** 中提供 **Import / Export**，支持将鼠标映射导出为文件备份或在另一台 Mac 导入（含预览，可选合并或覆盖，默认 `~/Downloads`，`5005`）。
- 不要写“LinguaX 没有云同步”，也不要把整套配置写成“必须手动导出迁移”。

## 14. 诊断（General → Support → Diagnostics Center）

- 入口：**General → Support → Diagnostics Center**。
- 机制：打开诊断面板后**自动开始采集**，保持面板打开并复现问题，点击 **Export Diagnostics** 导出诊断包；**关闭面板后自动停止采集**。
- 隐私保障：导出包包含应用与设备日志（生命周期摘要、设备能力矩阵、实时事件流），**不包含键盘输入正文或授权文件内容**。
- 反馈奖励：反馈被采纳并发布赠 1 年 License。

## 15. AIx（6000 系列）

- 侧边栏独立入口 **AIx**，分 **Overview / Actions / Service / Activity** 四栏。
- **Overview**：显示服务状态、选区菜单开关及 **Quick Test**（输入短文本试用动作，不保存测试正文；不是通用聊天窗口）。
- **6 个内置动作**：**Polish**、**Proofread**、**Simplify**、**Expand**、**Translate**、**Summarize**。支持自定义提示词动作、固定到快捷菜单（`Show in quick actions`）并拖拽排序。
- **语言控制**：Translate 支持指定目标语言或 **Automatic**（结合自然语言检测与语言偏好自动选择不同于原文的目标语言，`6013`/`6016`）；Summarize 支持指定输出语言（`6012`）。
- **选区读取与隐私**：在支持读取选区的应用中通过辅助功能或已授权浏览器访问读取选中文字，仅在用户主动触发动作且**明确同意文字传输协议**后发送（切换服务或撤回同意会自动停用选区菜单，`6020`）；不监听剪贴板历史、不自动上传所有选区，支持排除指定应用。
- **服务模式**：**LinguaX AI**（使用点数）与 **Your API**（OpenAI 兼容接口，可选 Temperature / Top P，不消耗 LinguaX 点数，API Key 存于 **macOS Keychain**）。
- **限制与记录**：单次输入上限 **20,000 字符**；流式输出（支持 Markdown 标题/列表/代码块/表格渲染，`6026`），完成后可编辑、复制，结果窗可移动和调整大小。**Activity** 仅在本机保留最近 **7 天**动作元数据，不保存输入或输出正文。
- 隐私表述红线：禁止绝对离线措辞（`nothing leaves your Mac` / `nothing is sent anywhere`）；准确表述为“核心鼠标与输入法切换在本地运行；下载、更新与许可校验使用网络；iCloud 同步可选；AIx 仅在用户主动调用并同意传输后发送所提交文本”。

## 必须严防的高频失实点清单

1. ❌ "Speed / Smoothness" → ✅ Min Step / Speed Gain / Duration
2. ❌ 捏造 "Profiles" 功能（Dev Daily / Design Review） → ✅ 只有 App Scope 覆盖与 App/Web Rules
3. ❌ "LinguaX has no cloud sync" / "stores no cloud state" → ✅ 支持可选 iCloud (CloudKit) 自动同步，且鼠标配置支持 Import / Export
4. ❌ "macOS has no off switch for mouse acceleration" / "LinguaX disables acceleration to 1:1" / "does not change DPI" → ✅ macOS 14+ 原生有关闭开关；Pointer Speed 调 macOS 私有追踪响应（非独立关加速开关）；兼容罗技鼠标在 Pointer & Scroll 中另有独立 HID++ 硬件 DPI 滑块
5. ❌ Long Press "200 ms" 或与 Push-to-Talk 混为一谈 → ✅ Long Press 为 0.5s；按住说话走 Modifier Hold（即时生效；语音输入教程选择 Fn，其他左右修饰键用于相应快捷键工作流，不支持 Space 等普通键）
6. ❌ 普通 Keyboard Shortcut 能持续按住按键 → ✅ 仅 Modifier Hold 保持按住状态；Keyboard Shortcut 为瞬时触发
7. ❌ MX Master 4/3S 槽位数 10/9、把拇指滚轮写成“侧按滚轮”、WL/WR 支持全套手势、MX Anywhere 有拇指键 → ✅ 8/7 槽位、拇指滚轮、WL/WR 仅 Click（未映射时按住倾斜滚轮可持续滚动）、Anywhere 无拇指键
8. ❌ 在鼠标按钮直接绑 `switchInputSource` 或在公开文档暴露内部营销话术（"Marketing leads with..." / "in our story"） → ✅ Switch Input Source 在 Input Sources → Shortcuts；面向用户用自然平级表述
9. ❌ "Shell scripts" / 6 模板 / "任意多媒体键" → ✅ 仅 AppleScript（3 模板）+ Apple Shortcuts；消费键仅 9 个固定罗技键
10. ❌ 宣称 $9.9 买断含无限 AI，或声称 "nothing leaves your Mac" → ✅ 明确区分买断许可与 AIx 点数 / Your API，并准确说明网络与隐私边界
