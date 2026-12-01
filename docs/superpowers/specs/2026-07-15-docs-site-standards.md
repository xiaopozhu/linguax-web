# LinguaX 文档站编辑与 SEO 标准（v3）

**日期:** 2026-12-01（基于 2026-07-15 Track A v2 升级）
**范围:** `/docs` 与 `i18n/*/docusaurus-plugin-content-docs/current` 全站的写作、格式、视觉、结构化数据与 SEO 标准。
**状态:** Active（核心约束已写入 `scripts/check-docs-pages.mjs` 与 `scripts/check-model-pages.mjs` 自动校验）

---

## 1. Frontmatter 与 SEO 元数据（每页必备）

| 字段 | 规则 |
|---|---|
| `title` | 每页必备，全局唯一，**≤ 50 字符**（确保 Docusaurus 拼接 ` \| LinguaX` 后 `<title>` ≤ 60 字符）。SEO 承接页优先将核心关键词前置，**不加易过期的年份后缀**（如 `(2026)`）。 |
| `sidebar_label` | 当 `title` 超过 **32 字符** 时必须提供简短 `sidebar_label`（≤ 28 字符），避免左侧导航折行。 |
| `description` | 每页必备，全局唯一，推荐 **120–158 字符**（硬上限 160 字符），包含页面主关键词与明确价值陈述。 |
| `keywords` | 每页必备，3–8 条精准关键词（不堆砌冗余近义词）。 |
| `image` | 功能核心页与 SEO 承接页应配置与页面主题匹配的社交分享图（如 `/img/linguax-aix-actions.png`、`/img/linguax-keyboard.png`、`/img/linguax-permissions.png`、`/img/linguax-smooth-scroll.jpg`、`/img/linguax-input-method-app-mapping.png` 等），避免整站千篇一律回退默认图。 |

## 2. 标题层级与命名规范

- **H1**：每页保留且仅保留一个 `# H1`（SEO 承接页可比 `frontmatter.title` 更具可读性，内部页保持一致）。
- **H2 / H3**：英文页面统一使用 **sentence case**（首词大写，其余小写；产品名与专有名词保留原大小写：`LinguaX`、`macOS`、`Mouse`、`Keyboard`、`Input Sources`、`AIx`、`General`、`Pointer & Scroll`、`Smooth Scroll`、`Modifier Hold`、`HID++`、`Bolt`、`Fn`、`iCloud`、`AppleScript`、`Apple Shortcuts` 等）。
- **严禁跳级**：禁止 `##` 直接跳到 `####`。
- **统一收尾区块标题**：
  - 常见问题统一使用 **`## Frequently asked questions`**（简体中文 `## 常见问题`、繁体中文 `## 常見問題`、日文 `## よくある質問`），每条问题统一使用 **`### Question?`**（不用 `**Bold?**` 伪标题，确保自动进入右侧目录、生成可分享锚点、并利于搜索引擎提取片段）。
  - 延伸阅读区块统一使用 **`## Related docs`**（简体中文 `## 相关文档`、繁体中文 `## 相關文件`、日文 `## 関連ドキュメント`）。

## 3. 排版、术语与微格式统一

- **单位与数字间距**：统一写 **`~10 MB`**（带空格，不写 `~10MB`）；长按阈值统一写 **`0.5s`** 或 **`0.5 seconds`**；滑块默认值统一写 **`33.6` / `2.70` / `4.35`**。
- **界面路径**：统一使用加粗与右箭头 **`→`**，例如 `**General → Permissions**`、`**Mouse → Pointer & Scroll → DEVICE**`（不使用 `>` 或 `->` 表示菜单路径；优先级关系仍可用 `>` 如 `Web Rule > App Rule > Default Source`）。
- **提示框**：所有注意事项、技巧、警告统一使用 Docusaurus Admonition（`:::note` / `:::tip` / `:::info` / `:::caution`），不再使用裸引用块 `> Note: ...` 充当提示框。
- **按键槽位**：行内代码表示槽位名（`` `S1` ``、`` `S2` ``、`` `M` ``、`` `T` ``、`` `SM` ``、`` `WL` ``/`` `WR` ``、`` `AR` ``、`` `G7` ``–`` `G9` ``）。
- **语气与事实**：专业、克制、诚实、不贬损竞品，严格遵守 `PRODUCT_FACTS.md`，严禁在用户文档中出现内部营销话术或未实现功能。

## 4. 图表与截图规范

- 每页建议 **≤ 2 张**主图；只在流程、决策树、架构或硬件布局需要可视化时配图。
- **Mermaid**：每个 Mermaid 代码块上方**必须有一句简洁的引导文字**（不直接紧贴 `##` 标题），兼顾阅读节奏与 SEO 语义上下文。
- **截图**：优先使用 `<ThemedImage>` 适配亮/暗主题，新版完整 3 列界面图统一 `width="640"`，单栏面板图 `width="420"`，`alt` 必须准确描述画面内容。

## 5. 结构化数据（JSON-LD）与 SEO 承接规范

- **FAQPage JSON-LD 一致性红线**：凡包含 `## Frequently asked questions` 的 SEO 承接页（`models/*`、`comparisons/*`、`recipes/*`、`push-to-talk/*`），均应配置 `FAQPage` JSON-LD，且 **JSON-LD 中的每一条问题都必须与页面正文可见的 `###` 问题一一对应**，不得存在隐藏或删减后的残留问答。
- **HowTo JSON-LD**：操作指南类承接页保留同步的 `HowTo` JSON-LD。
- **CTA 边界**：
  - SEO 承接页（`recipes` / `comparisons` / `models` / `push-to-talk` / `auto-switch-input-source-app-domain-mac`）结尾统一使用 `## Get started`：
    ```markdown
    ## Get started

    LinguaX is a free download with a **30-day trial** — no account and no behavioral telemetry. If it fits, it is a **$9.9 one-time purchase covering 3 devices** (no subscription).

    **[Download LinguaX](/download)** and <页面相关动词短语> free for 30 days.
    ```
  - 内部使用页（`getting-started` / `fundamentals` / `keyboard` / `aix` / `concepts` / `troubleshooting` / `reference`）不加购买 CTA。

## 6. 内链与信息架构

- 每个 SEO 承接页至少 **≥ 5 条**站内链接，普通文档页至少 **≥ 4 条**；所有站内链接一律使用 `/docs/...`、`/tools/...`、`/terms/...` 绝对路径。
- 避免孤岛页面：新模块（如 `AIx`、`Keyboard`）必须在 `intro.md`、相关场景页与参考页间形成双向互链。

## 7. 自动化验收

- `npm run test:docs-pages` — 全站 frontmatter（含长标题 `sidebar_label`）、防失实回归、排版一致性、Mermaid 引导句与 FAQ JSON-LD 可见性一致校验。
- `npm run test:model-pages` — 型号页专项约束（词数/H2/内链/FAQ）。
- `npm run test:geo-consistency` & `npm run test:geo-entities` — 隐私措辞与机器可读事实一致性。
- `npm run build` — 全 9 语言零断链构建 + `check:structured-data` + `check:seo` + `audit:titles`（全站 `<title>` ≤ 60 字符）。
