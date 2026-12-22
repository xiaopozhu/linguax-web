import type {
  PopXContentKind,
  PopXExtensionKind,
  PopXExtensionPackage,
  PopXOptionDefinition,
  PopXOptionType,
  PopXOutputMode,
  PopXPlatform,
  PopXTextFormat,
} from '@site/src/types/popxExtension';

export const BLOCKED_URL_SCHEMES = new Set(['file', 'javascript', 'data', 'vbscript']);
export const STANDARD_WEB_SCHEMES = new Set(['http', 'https', 'mailto', 'dict']);

export const DEFAULT_KIND_SYMBOLS: Record<PopXExtensionKind, string> = {
  urlTemplate: 'globe',
  javascript: 'chevron.left.forwardslash.chevron.right',
  aix: 'sparkles',
  shellScript: 'terminal',
  siriShortcut: 'square.stack.3d.up',
};

export function normalizeOptionId(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
}

export function slugifyTitle(title: string): string {
  const ascii = title
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return ascii || 'custom-extension';
}

export function defaultPackageId(title: string): string {
  return `com.custom.${slugifyTitle(title)}`;
}

export function inferPlatforms(kind: PopXExtensionKind): PopXPlatform[] {
  if (kind === 'siriShortcut' || kind === 'shellScript') {
    return ['macos'];
  }
  return ['macos', 'windows'];
}

export function expandOptionTokens(
  template: string,
  options: Record<string, string>,
): string {
  let result = template;
  for (const [key, value] of Object.entries(options)) {
    const encoded = encodeURIComponent(value);
    result = result
      .split(`{option:${key}}`)
      .join(value)
      .split(`{encodedOption:${key}}`)
      .join(encoded);
  }
  return result;
}

export function resolveURLTemplate(
  template: string,
  sampleText: string,
  options: Record<string, string> = {},
): string | null {
  const trimmedTemplate = expandOptionTokens(template.trim(), options);
  if (!trimmedTemplate) return null;

  const trimmedText = sampleText.trim();
  const encoded = encodeURIComponent(trimmedText);
  const expanded =
    trimmedTemplate.includes('{encodedText}') || trimmedTemplate.includes('{text}')
      ? trimmedTemplate
          .split('{encodedText}')
          .join(encoded)
          .split('{text}')
          .join(trimmedText)
      : trimmedTemplate + encoded;

  try {
    const url = new URL(expanded);
    const scheme = url.protocol.replace(/:$/, '').toLowerCase();
    if (!scheme || BLOCKED_URL_SCHEMES.has(scheme)) {
      return null;
    }
    return url.toString();
  } catch {
    return null;
  }
}

export function buildCleanPackage(pkg: PopXExtensionPackage): PopXExtensionPackage {
  const options = (pkg.payload.optionDefinitions ?? [])
    .map((opt) => {
      const clean: PopXOptionDefinition = {
        id: normalizeOptionId(opt.id),
        label: opt.label.trim() || opt.id.trim(),
        type: opt.type,
        defaultValue: opt.type === 'secret' ? '' : opt.defaultValue ?? '',
      };
      if (opt.type === 'text' && opt.textFormat && opt.textFormat !== 'plain') {
        clean.textFormat = opt.textFormat;
      }
      if (opt.pattern?.trim()) clean.pattern = opt.pattern.trim();
      if (opt.placeholder?.trim()) clean.placeholder = opt.placeholder.trim();
      if (opt.description?.trim()) clean.description = opt.description.trim();
      if (opt.type === 'enum') {
        clean.choices = (opt.choices ?? []).map((c) => c.trim()).filter(Boolean);
      }
      if (opt.isRequired) clean.isRequired = true;
      return clean;
    })
    .filter((opt) => opt.id.length > 0);

  const payload: PopXExtensionPackage['payload'] = {
    optionDefinitions: options,
  };
  if (pkg.kind === 'urlTemplate' && pkg.payload.urlTemplate?.trim()) {
    payload.urlTemplate = pkg.payload.urlTemplate.trim();
  }
  if ((pkg.kind === 'javascript' || pkg.kind === 'shellScript') && pkg.payload.scriptContent?.trim()) {
    payload.scriptContent = pkg.payload.scriptContent;
  }
  if (pkg.kind === 'siriShortcut' && pkg.payload.shortcutName?.trim()) {
    payload.shortcutName = pkg.payload.shortcutName.trim();
  }
  if (pkg.kind === 'aix') {
    if (pkg.payload.aixInstruction?.trim()) {
      payload.aixInstruction = pkg.payload.aixInstruction.trim();
    }
    if (pkg.payload.aixTargetLanguage?.trim()) {
      payload.aixTargetLanguage = pkg.payload.aixTargetLanguage.trim();
    }
  }

  const matchRule: PopXExtensionPackage['matchRule'] = {
    contentKind: pkg.matchRule.contentKind || 'any',
    requiresEditable: Boolean(pkg.matchRule.requiresEditable),
  };
  if (pkg.matchRule.regexPattern?.trim()) {
    matchRule.regexPattern = pkg.matchRule.regexPattern.trim();
  }
  if (typeof pkg.matchRule.minLength === 'number') {
    matchRule.minLength = pkg.matchRule.minLength;
  }
  if (typeof pkg.matchRule.maxLength === 'number') {
    matchRule.maxLength = pkg.matchRule.maxLength;
  }

  const cleanPkg: PopXExtensionPackage = {
    schemaVersion: 2,
    id: pkg.id?.trim() || defaultPackageId(pkg.title),
    version: pkg.version?.trim() || '1.0.0',
    kind: pkg.kind,
    title: pkg.title.trim(),
    detail: pkg.detail.trim() || pkg.title.trim(),
    symbol: pkg.symbol.trim() || DEFAULT_KIND_SYMBOLS[pkg.kind],
    payload,
    matchRule,
    outputMode:
      pkg.kind === 'urlTemplate'
        ? 'silent'
        : pkg.kind === 'aix'
          ? 'panel'
          : pkg.outputMode,
  };

  if (pkg.author?.trim()) {
    cleanPkg.author = pkg.author.trim();
  }
  if (pkg.platforms && pkg.platforms.length > 0) {
    cleanPkg.platforms = pkg.platforms;
  }
  if (pkg.minAppVersion?.trim()) {
    cleanPkg.minAppVersion = pkg.minAppVersion.trim();
  }

  return cleanPkg;
}

export function serializePackage(pkg: PopXExtensionPackage): string {
  return `${JSON.stringify(buildCleanPackage(pkg), null, 2)}\n`;
}

export function validatePackage(
  pkg: PopXExtensionPackage,
  isZh: boolean,
): string[] {
  const issues: string[] = [];
  if (!pkg.title.trim()) {
    issues.push(isZh ? '请填写扩展名称。' : 'Extension name is required.');
  }

  const sampleOptions: Record<string, string> = {};
  const seenOptionIds = new Set<string>();
  for (const opt of pkg.payload.optionDefinitions ?? []) {
    const id = normalizeOptionId(opt.id);
    if (!id) {
      issues.push(isZh ? '存在未填写 Key 的配置项。' : 'Every option must have a valid key.');
      continue;
    }
    if (seenOptionIds.has(id)) {
      issues.push(isZh ? `配置项 Key「${id}」重复。` : `Duplicate option key "${id}".`);
    }
    seenOptionIds.add(id);
    if (opt.type === 'enum' && (!opt.choices || opt.choices.filter((c) => c.trim()).length === 0)) {
      issues.push(
        isZh ? `下拉项「${opt.label || id}」至少需要一个可选项。` : `Enum option "${opt.label || id}" requires at least one choice.`,
      );
    }
    sampleOptions[id] = opt.defaultValue || 'sample';
  }

  switch (pkg.kind) {
    case 'urlTemplate': {
      const tpl = pkg.payload.urlTemplate?.trim() ?? '';
      if (!tpl) {
        issues.push(isZh ? '请填写 URL 模板。' : 'URL template is required.');
      } else if (!resolveURLTemplate(tpl, 'sample', sampleOptions)) {
        issues.push(
          isZh
            ? 'URL 模板无效或使用了被禁止的协议（如 file://、javascript:）。'
            : 'Invalid URL template or blocked scheme (file:, javascript:, data:).',
        );
      }
      break;
    }
    case 'javascript':
      if (!pkg.payload.scriptContent?.trim()) {
        issues.push(isZh ? '请填写 JavaScript 代码。' : 'JavaScript code is required.');
      }
      break;
    case 'shellScript':
      if (!pkg.payload.scriptContent?.trim()) {
        issues.push(isZh ? '请填写 Shell 脚本内容。' : 'Shell script is required.');
      }
      break;
    case 'siriShortcut':
      if (!pkg.payload.shortcutName?.trim()) {
        issues.push(isZh ? '请填写 Apple 快捷指令名称。' : 'Apple Shortcut name is required.');
      }
      break;
    case 'aix':
      if (!pkg.payload.aixInstruction?.trim()) {
        issues.push(isZh ? '请填写 AIx 提示词指令。' : 'AIx instruction prompt is required.');
      }
      break;
  }

  if (pkg.matchRule.regexPattern?.trim()) {
    try {
      // eslint-disable-next-line no-new
      new RegExp(pkg.matchRule.regexPattern.trim());
    } catch {
      issues.push(isZh ? '触发条件中的正则表达式语法无效。' : 'Invalid regular expression in trigger rule.');
    }
  }

  return issues;
}

const VALID_KINDS = new Set<PopXExtensionKind>([
  'urlTemplate',
  'javascript',
  'aix',
  'shellScript',
  'siriShortcut',
]);
const VALID_OUTPUTS = new Set<PopXOutputMode>(['silent', 'toast', 'copy', 'replace', 'panel']);
const VALID_CONTENT_KINDS = new Set<PopXContentKind>([
  'any',
  'url',
  'email',
  'filePath',
  'json',
  'singleWord',
  'mathExpression',
]);

function normalizeOptionType(raw: unknown): PopXOptionType {
  if (raw === 'secret') return 'secret';
  if (raw === 'boolean') return 'boolean';
  if (raw === 'enum' || raw === 'select') return 'enum';
  return 'text';
}

function normalizeTextFormat(raw: unknown): PopXTextFormat {
  if (raw === 'url' || raw === 'email' || raw === 'number' || raw === 'multiline') {
    return raw;
  }
  return 'plain';
}

export function parsePackageJson(
  raw: string,
  isZh: boolean,
): { ok: true; pkg: PopXExtensionPackage } | { ok: false; error: string } {
  let parsed: Record<string, unknown>;
  try {
    const obj = JSON.parse(raw);
    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) {
      return { ok: false, error: isZh ? 'JSON 根节点必须是对象。' : 'JSON root must be an object.' };
    }
    parsed = obj as Record<string, unknown>;
  } catch {
    return { ok: false, error: isZh ? 'JSON 格式解析失败，请检查语法。' : 'Invalid JSON syntax.' };
  }

  const kind = parsed.kind as PopXExtensionKind;
  if (!VALID_KINDS.has(kind)) {
    return {
      ok: false,
      error: isZh
        ? `不支持的扩展类型：${String(parsed.kind ?? '空')}`
        : `Unsupported extension kind: ${String(parsed.kind ?? 'missing')}`,
    };
  }

  const title = typeof parsed.title === 'string' ? parsed.title.trim() : '';
  if (!title) {
    return { ok: false, error: isZh ? '缺少必填字段 title。' : 'Missing required "title" field.' };
  }

  const rawPayload = (parsed.payload && typeof parsed.payload === 'object' ? parsed.payload : {}) as Record<
    string,
    unknown
  >;
  const rawOptions = Array.isArray(rawPayload.optionDefinitions) ? rawPayload.optionDefinitions : [];
  const optionDefinitions: PopXOptionDefinition[] = rawOptions
    .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
    .map((item) => ({
      id: typeof item.id === 'string' ? normalizeOptionId(item.id) : '',
      label: typeof item.label === 'string' ? item.label : String(item.id ?? ''),
      type: normalizeOptionType(item.type),
      textFormat: normalizeTextFormat(item.textFormat),
      pattern: typeof item.pattern === 'string' ? item.pattern : undefined,
      defaultValue: typeof item.defaultValue === 'string' ? item.defaultValue : '',
      placeholder: typeof item.placeholder === 'string' ? item.placeholder : undefined,
      description: typeof item.description === 'string' ? item.description : undefined,
      choices: Array.isArray(item.choices) ? item.choices.map(String) : [],
      isRequired: Boolean(item.isRequired),
    }))
    .filter((o) => o.id.length > 0);

  const rawMatch = (parsed.matchRule && typeof parsed.matchRule === 'object' ? parsed.matchRule : {}) as Record<
    string,
    unknown
  >;
  const contentKind = VALID_CONTENT_KINDS.has(rawMatch.contentKind as PopXContentKind)
    ? (rawMatch.contentKind as PopXContentKind)
    : 'any';

  const outputMode = VALID_OUTPUTS.has(parsed.outputMode as PopXOutputMode)
    ? (parsed.outputMode as PopXOutputMode)
    : kind === 'urlTemplate'
      ? 'silent'
      : 'panel';

  const rawPlatforms = Array.isArray(parsed.platforms)
    ? parsed.platforms.filter((p): p is PopXPlatform => p === 'macos' || p === 'windows')
    : undefined;

  const pkg: PopXExtensionPackage = {
    schemaVersion: 2,
    id: typeof parsed.id === 'string' && parsed.id.trim() ? parsed.id.trim() : defaultPackageId(title),
    version: typeof parsed.version === 'string' && parsed.version.trim() ? parsed.version.trim() : '1.0.0',
    author: typeof parsed.author === 'string' ? parsed.author : undefined,
    platforms: rawPlatforms && rawPlatforms.length > 0 ? rawPlatforms : undefined,
    minAppVersion: typeof parsed.minAppVersion === 'string' ? parsed.minAppVersion : undefined,
    kind,
    title,
    detail: typeof parsed.detail === 'string' ? parsed.detail : '',
    symbol: typeof parsed.symbol === 'string' && parsed.symbol.trim() ? parsed.symbol.trim() : DEFAULT_KIND_SYMBOLS[kind],
    payload: {
      urlTemplate: typeof rawPayload.urlTemplate === 'string' ? rawPayload.urlTemplate : undefined,
      scriptContent: typeof rawPayload.scriptContent === 'string' ? rawPayload.scriptContent : undefined,
      shortcutName: typeof rawPayload.shortcutName === 'string' ? rawPayload.shortcutName : undefined,
      aixInstruction: typeof rawPayload.aixInstruction === 'string' ? rawPayload.aixInstruction : undefined,
      aixTargetLanguage: typeof rawPayload.aixTargetLanguage === 'string' ? rawPayload.aixTargetLanguage : undefined,
      optionDefinitions,
    },
    matchRule: {
      contentKind,
      requiresEditable: Boolean(rawMatch.requiresEditable),
      regexPattern: typeof rawMatch.regexPattern === 'string' ? rawMatch.regexPattern : null,
    },
    outputMode,
  };

  return { ok: true, pkg };
}

export function downloadExtensionPackage(pkg: PopXExtensionPackage, preferredSlug?: string): void {
  const json = serializePackage(pkg);
  const slug = preferredSlug || slugifyTitle(pkg.title);
  const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${slug}.linguaxext`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function runBrowserJavaScriptPreview(
  script: string,
  sampleText: string,
  options: Record<string, string>,
): { ok: true; output: string; note?: string } | { ok: false; error: string } {
  const trimmed = script.trim();
  if (!trimmed) {
    return { ok: false, error: 'Script is empty.' };
  }

  let copiedText: string | null = null;
  let toastText: string | null = null;
  let openedUrl: string | null = null;
  let calledHttp = false;

  const popx = {
    text: sampleText,
    trimmedText: sampleText.trim(),
    appBundleID: 'com.apple.Safari',
    isEditable: true,
    options,
    openURL: (u: string) => {
      openedUrl = String(u);
      return true;
    },
    copy: (val: string) => {
      copiedText = String(val);
    },
    toast: (msg: string) => {
      toastText = String(msg);
    },
    base64Encode: (str: string) => {
      const bytes = new TextEncoder().encode(String(str));
      let bin = '';
      bytes.forEach((b) => {
        bin += String.fromCharCode(b);
      });
      return btoa(bin);
    },
    base64Decode: (encoded: string) => {
      const bin = atob(String(encoded).trim());
      const bytes = Uint8Array.from(bin, (ch) => ch.charCodeAt(0));
      return new TextDecoder().decode(bytes);
    },
    urlEncode: (str: string) => encodeURIComponent(String(str)),
    urlDecode: (str: string) => decodeURIComponent(String(str)),
    http: () => {
      calledHttp = true;
      return { status: 200, ok: true, body: '{"mock":true}', headers: {} };
    },
  };

  try {
    // eslint-disable-next-line no-new-func
    const runner = new Function(
      'popx',
      `"use strict";\n${trimmed}\nif (typeof run === "function") { return run(popx); }\nreturn undefined;`,
    );
    const returned = runner(popx);
    const note = calledHttp
      ? 'Mock HTTP response used in browser preview (real requests run inside LinguaX).'
      : undefined;
    if (copiedText !== null) {
      return { ok: true, output: copiedText, note };
    }
    if (returned !== undefined && returned !== null) {
      return { ok: true, output: String(returned), note };
    }
    if (openedUrl) {
      return { ok: true, output: `openURL → ${openedUrl}`, note };
    }
    if (toastText) {
      return { ok: true, output: toastText, note };
    }
    return { ok: true, output: '(empty output)', note };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : String(err) };
  }
}

export function buildAiGeneratorPrompt(isZh: boolean): string {
  if (isZh) {
    return `请帮我生成一个 LinguaX PopX 扩展包（.linguaxext），严格只输出合法的 JSON（不要 markdown 代码块以外的解释）。

Schema v2 规范：
{
  "schemaVersion": 2,
  "id": "com.custom.<english-slug>",
  "version": "1.0.0",
  "author": "Custom",
  "kind": "urlTemplate | javascript | aix | shellScript | siriShortcut",
  "title": "简短名称",
  "detail": "一句话功能简介",
  "symbol": "SF Symbol 图标名（如 globe / sparkles / terminal / link / textformat）",
  "payload": {
    "urlTemplate": "仅 urlTemplate 使用，支持 {encodedText} {text} {option:key}",
    "scriptContent": "仅 javascript / shellScript 使用",
    "aixInstruction": "仅 aix 使用，支持 {option:key}",
    "aixTargetLanguage": "可选，仅 aix 使用",
    "shortcutName": "仅 siriShortcut 使用",
    "optionDefinitions": [
      { "id": "snake_key", "label": "显示名", "type": "text | secret | boolean | enum", "defaultValue": "", "choices": [], "isRequired": false }
    ]
  },
  "matchRule": {
    "contentKind": "any | url | email | filePath | json | singleWord | mathExpression",
    "requiresEditable": false,
    "regexPattern": null
  },
  "outputMode": "silent | toast | copy | replace | panel"
}

JavaScript 运行时可用 API：
popx.text, popx.trimmedText, popx.options, popx.openURL(url), popx.copy(str), popx.toast(msg), popx.base64Encode(str), popx.base64Decode(str), popx.urlEncode(str), popx.urlDecode(str), popx.http({ url, method, headers, json })。直接 return 字符串即可。

我的需求是：[在这里描述你想要的划词扩展功能]`;
  }

  return `Generate a LinguaX PopX extension package (.linguaxext) as valid JSON only.

Schema v2:
{
  "schemaVersion": 2,
  "id": "com.custom.<slug>",
  "version": "1.0.0",
  "author": "Custom",
  "kind": "urlTemplate | javascript | aix | shellScript | siriShortcut",
  "title": "Short title",
  "detail": "Concise one-line description",
  "symbol": "SF Symbol name (e.g. globe, sparkles, terminal, link, textformat)",
  "payload": {
    "urlTemplate": "for urlTemplate: supports {encodedText}, {text}, {option:key}",
    "scriptContent": "for javascript or shellScript",
    "aixInstruction": "for aix: supports {option:key}",
    "aixTargetLanguage": "optional for aix",
    "shortcutName": "for siriShortcut",
    "optionDefinitions": [
      { "id": "snake_key", "label": "Label", "type": "text | secret | boolean | enum", "defaultValue": "", "choices": [], "isRequired": false }
    ]
  },
  "matchRule": {
    "contentKind": "any | url | email | filePath | json | singleWord | mathExpression",
    "requiresEditable": false,
    "regexPattern": null
  },
  "outputMode": "silent | toast | copy | replace | panel"
}

JavaScript runtime globals:
popx.text, popx.trimmedText, popx.options, popx.openURL(url), popx.copy(str), popx.toast(msg), popx.base64Encode(str), popx.base64Decode(str), popx.urlEncode(str), popx.urlDecode(str), popx.http({ url, method, headers, json }). Return a string or call popx.copy().

My extension idea: [Describe what you want PopX to do on selected text]`;
}
