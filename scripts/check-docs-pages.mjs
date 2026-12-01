#!/usr/bin/env node
// 全站文档页验收（v3 编辑规范 + SEO + 事实防回归）：
// 标准来源：docs/superpowers/specs/2026-07-15-docs-site-standards.md
// 型号页的更强约束由 check-model-pages.mjs 单独负责

import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DOCS_DIR = join(__dirname, '..', 'docs');
const TITLE_MAX = 50; // 拼接 " | LinguaX" 后 <= 60 字符
const SIDEBAR_LABEL_THRESHOLD = 32;
const DESC_MAX = 160;

const BANNED_CONTENT_RULES = [
  { id: 'no-cloud-sync', pattern: /\b(?:no cloud sync|stores no cloud state)\b/i },
  { id: 'internal-marketing-leak', pattern: /\b(?:Marketing leads with|in our story|Our messaging leads)\b/i },
  { id: 'nonexistent-profiles', pattern: /\b(?:Dev Daily|Design Review)\b/ },
  { id: 'deprecated-ui-label', pattern: /\b(?:Feel Adjustment|Mouse\+)\b/ },
  { id: 'wrong-long-press-ms', pattern: /\b200\s*ms\b/i },
  { id: 'no-dpi-claim', pattern: /\bdoes not change DPI\b/i },
  { id: 'outdated-macos-accel-claim', pattern: /\b(?:no ["']off["'] switch|no switch in System Settings)\b/i },
  { id: 'size-unit-spacing', pattern: /~10MB\b/ },
];

const failures = [];

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) {
      if (name === 'superpowers') continue; // 内部规划文档不参与
      out.push(...walk(p));
    } else if (name.endsWith('.md') && !name.startsWith('_')) {
      out.push(p);
    }
  }
  return out;
}

function checkFile(p) {
  const rel = relative(DOCS_DIR, p);
  const raw = readFileSync(p, 'utf8');
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) {
    failures.push(`[FAIL] ${rel}: 缺少 frontmatter`);
    return;
  }
  const fm = m[1];
  const body = m[2];

  const titleM = fm.match(/^title:\s*["']?(.*?)["']?\s*$/m);
  if (!titleM) {
    failures.push(`[FAIL] ${rel}: 缺少 title`);
  } else {
    const title = titleM[1];
    if (title.length > TITLE_MAX) {
      failures.push(`[FAIL] ${rel}: title 长度 ${title.length} > ${TITLE_MAX}`);
    }
    if (/\b202[56]\b/.test(title)) {
      failures.push(`[FAIL] ${rel}: title 包含易过期的年份后缀 (${title})`);
    }
    if (title.length > SIDEBAR_LABEL_THRESHOLD && !/^sidebar_label:/m.test(fm)) {
      failures.push(`[FAIL] ${rel}: title 超过 ${SIDEBAR_LABEL_THRESHOLD} 字符但缺少 sidebar_label`);
    }
  }

  const desc = fm.match(/^description:\s*["']?(.*?)["']?\s*$/m);
  if (!desc) {
    failures.push(`[FAIL] ${rel}: 缺少 description`);
  } else if (desc[1].length > DESC_MAX) {
    failures.push(`[FAIL] ${rel}: description 长度 ${desc[1].length} > ${DESC_MAX}`);
  }

  if (!/^keywords:/m.test(fm)) failures.push(`[FAIL] ${rel}: 缺少 keywords`);

  if (rel === 'reference/changelog.md') return;

  // 1. 事实防回归与单位微格式
  for (const rule of BANNED_CONTENT_RULES) {
    if (rule.pattern.test(raw)) {
      failures.push(`[FAIL] ${rel}: 命中已废弃/失实/不规范表述 [${rule.id}]`);
    }
  }

  // 2. 剥离代码块后检查标题层级与结构规范
  const bodyNoCode = body.replace(/```[\s\S]*?```/g, '');
  if (!/^#\s+/m.test(bodyNoCode)) {
    failures.push(`[FAIL] ${rel}: 缺少显式 # H1`);
  }

  const headings = [...bodyNoCode.matchAll(/^(#{1,6})\s+(.+)$/gm)];
  for (let i = 1; i < headings.length; i++) {
    if (headings[i][1].length - headings[i - 1][1].length > 1) {
      failures.push(`[FAIL] ${rel}: 标题层级跳级 H${headings[i - 1][1].length} -> H${headings[i][1].length}`);
      break;
    }
  }

  if (/^##\s+Related (?:guides|pages)\s*$/m.test(bodyNoCode)) {
    failures.push(`[FAIL] ${rel}: 请统一使用 "## Related docs"`);
  }
  if (/^##\s+FAQ\s*$/m.test(bodyNoCode)) {
    failures.push(`[FAIL] ${rel}: 请统一使用 "## Frequently asked questions"`);
  }
  if (/^>\s+/m.test(bodyNoCode)) {
    failures.push(`[FAIL] ${rel}: 请将裸引用块改为 Docusaurus Admonition (:::note / :::tip)`);
  }

  // 3. Mermaid 上方必须有引导句，且新版完整 UI 截图宽度统一为 640
  const FULL_UI_IMAGES = [
    '/img/linguax-aix-actions.png',
    '/img/linguax-keyboard.png',
    '/img/linguax-permissions.png',
    '/img/linguax-mouse.png',
    '/img/linguax-mouse-settings.png',
    '/img/linguax-settings.png',
    '/img/linguax-input-method-app-mapping.png',
    '/img/linguax-input-method-web-mapping.png',
    '/img/linguax-push-to-voice-fn-mapping.png',
  ];
  for (const imgBlock of body.matchAll(/<ThemedImage[\s\S]*?\/>/g)) {
    const block = imgBlock[0];
    if (FULL_UI_IMAGES.some((img) => block.includes(img))) {
      const wm = block.match(/width=["'](\d+)["']/);
      if (!wm || wm[1] !== '640') {
        failures.push(`[FAIL] ${rel}: 新版完整 UI 截图宽度应为 640（当前 ${wm ? wm[1] : '未设置'}）`);
      }
    }
  }

  const lines = body.split('\n');
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].trim().startsWith('```mermaid')) {
      let j = i - 1;
      while (j >= 0 && !lines[j].trim()) j--;
      if (j >= 0 && lines[j].trim().startsWith('#')) {
        failures.push(`[FAIL] ${rel}: 第 ${i + 1} 行 Mermaid 图表上方缺少引导句`);
      }
    }
  }

  // 4. FAQPage JSON-LD 与正文可见 ### 问题 1:1 一致性
  const faqSection = bodyNoCode.match(/^##\s+Frequently asked questions\n[\s\S]*?(?=^##\s|\Z)/m);
  if (faqSection) {
    if (/^\*\*[^*\n]+?\?\*\*\s*$/m.test(faqSection[0])) {
      failures.push(`[FAIL] ${rel}: FAQ 问题请使用 ### 标题而非 **粗体**`);
    }
    if (!body.includes('FAQPage')) {
      failures.push(`[FAIL] ${rel}: 包含 FAQ 区块但缺少 FAQPage JSON-LD`);
    } else {
      const visible = body
        .replace(/<Head>[\s\S]*?<\/Head>/g, '')
        .replace(/export const \w+Schema\s*=\s*\{[\s\S]*?\n\};/g, '');
      for (const qm of body.matchAll(/name:\s*["']([^"'\n]+?\?)["']/g)) {
        const q = qm[1].replace(/\\/g, '');
        if (!visible.includes(q)) {
          failures.push(`[FAIL] ${rel}: FAQPage JSON-LD 问题未出现在可见正文中 -> "${q}"`);
        }
      }
    }
  }
}

const files = walk(DOCS_DIR);
console.log(`[check-docs-pages] 校验 ${files.length} 个文档页（frontmatter / 编辑格式 / SEO / 事实防回归）...`);
for (const f of files) checkFile(f);

if (failures.length > 0) {
  console.error(`\n${failures.length} 处不合规：`);
  for (const f of failures) console.error(f);
  process.exit(1);
}
console.log(`[ok] 全部 ${files.length} 个文档页通过编辑规范、SEO 与防回归校验`);
