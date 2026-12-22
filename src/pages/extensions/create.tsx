import React, { useEffect, useMemo, useState } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import { useLocation } from '@docusaurus/router';
import { translate } from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { findCatalogItem } from '@site/src/data/popxExtensions';
import type {
  PopXContentKind,
  PopXExtensionKind,
  PopXExtensionPackage,
  PopXOptionDefinition,
  PopXOutputMode,
} from '@site/src/types/popxExtension';
import {
  DEFAULT_KIND_SYMBOLS,
  defaultPackageId,
  inferPlatforms,
  resolveURLTemplate,
  runBrowserJavaScriptPreview,
} from '@site/src/utils/popxPackage';
import SymbolIcon, { SYMBOL_CHOICES } from '@site/src/components/PopX/SymbolIcon';
import OptionsSchemaEditor from '@site/src/components/PopX/OptionsSchemaEditor';
import ExtensionPreview from '@site/src/components/PopX/ExtensionPreview';
import ImportOrAiModal from '@site/src/components/PopX/ImportOrAiModal';
import '@site/src/css/landing.css';
import styles from '@site/src/components/PopX/popx.module.css';

function createInitialPackage(): PopXExtensionPackage {
  return {
    schemaVersion: 2,
    id: '',
    version: '1.0.0',
    author: '',
    kind: 'urlTemplate',
    title: '',
    detail: '',
    symbol: DEFAULT_KIND_SYMBOLS.urlTemplate,
    payload: {
      urlTemplate: 'https://www.google.com/search?q={encodedText}',
      scriptContent: 'return popx.trimmedText.toUpperCase();',
      shortcutName: '',
      aixInstruction: '',
      aixTargetLanguage: '',
      optionDefinitions: [],
    },
    matchRule: {
      contentKind: 'any',
      requiresEditable: false,
      regexPattern: null,
    },
    outputMode: 'silent',
  };
}

export default function PopXExtensionCreatePage(): React.JSX.Element {
  const { i18n } = useDocusaurusContext();
  const isZh = i18n.currentLocale.toLowerCase().startsWith('zh');
  const location = useLocation();

  const [pkg, setPkg] = useState<PopXExtensionPackage>(createInitialPackage);
  const [idTouched, setIdTouched] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [modalTab, setModalTab] = useState<'import' | 'ai' | null>(null);

  // Interactive testers
  const [urlSampleText, setUrlSampleText] = useState('LinguaX PopX');
  const [jsSampleText, setJsSampleText] = useState('hello world');
  const [jsTestOutput, setJsTestOutput] = useState<{
    ok: boolean;
    text: string;
    note?: string;
  } | null>(null);
  const [regexSample, setRegexSample] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const from = params.get('from');
    if (!from) return;
    const found = findCatalogItem(from);
    if (!found) return;

    const cloned: PopXExtensionPackage = JSON.parse(JSON.stringify(found.pkg));
    if (isZh) {
      cloned.title = found.titleZh;
      cloned.detail = found.detailZh;
    }
    cloned.id = `${cloned.id || defaultPackageId(cloned.title)}.custom`;
    setPkg(cloned);
    setIdTouched(true);
    if (
      (cloned.payload.optionDefinitions?.length ?? 0) > 0 ||
      cloned.matchRule.contentKind !== 'any' ||
      Boolean(cloned.matchRule.regexPattern)
    ) {
      setShowAdvanced(true);
    }
  }, [location.search, isZh]);

  const pageTitle = translate({
    id: 'popx.create.meta.title',
    message: 'Create PopX Extension (.linguaxext)',
    description: 'HTML <title> for /extensions/create page (keep <= 45 chars)',
  });
  const pageDescription = translate({
    id: 'popx.create.meta.description',
    message:
      'Visually create, customize, test, and export .linguaxext extensions for LinguaX PopX without writing boilerplate JSON.',
    description: 'HTML <meta description> for /extensions/create page',
  });

  const updateKind = (nextKind: PopXExtensionKind) => {
    setJsTestOutput(null);
    setPkg((prev) => {
      const nextPayload = { ...prev.payload };
      if (nextKind === 'javascript' && (!nextPayload.scriptContent || nextPayload.scriptContent.startsWith('echo '))) {
        nextPayload.scriptContent = 'return popx.trimmedText.toUpperCase();';
      } else if (nextKind === 'shellScript' && (!nextPayload.scriptContent || nextPayload.scriptContent.includes('popx.'))) {
        nextPayload.scriptContent = 'printf "%s" "$POPX_TEXT"';
      }
      const nextOutput: PopXOutputMode =
        nextKind === 'urlTemplate'
          ? 'silent'
          : nextKind === 'aix'
            ? 'panel'
            : nextKind === 'javascript'
              ? 'copy'
              : 'panel';
      return {
        ...prev,
        kind: nextKind,
        symbol: DEFAULT_KIND_SYMBOLS[nextKind],
        platforms: inferPlatforms(nextKind),
        outputMode: nextOutput,
        payload: nextPayload,
      };
    });
  };

  const updateTitle = (nextTitle: string) => {
    setPkg((prev) => ({
      ...prev,
      title: nextTitle,
      id: idTouched ? prev.id : defaultPackageId(nextTitle),
    }));
  };

  const updateOptions = (nextOptions: PopXOptionDefinition[]) => {
    setPkg((prev) => ({
      ...prev,
      payload: {
        ...prev.payload,
        optionDefinitions: nextOptions,
      },
    }));
  };

  const sampleOptionMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const def of pkg.payload.optionDefinitions ?? []) {
      map[def.id] = def.defaultValue || 'sample';
    }
    return map;
  }, [pkg.payload.optionDefinitions]);

  const resolvedPreviewUrl = useMemo(() => {
    if (pkg.kind !== 'urlTemplate') return null;
    return resolveURLTemplate(pkg.payload.urlTemplate ?? '', urlSampleText, sampleOptionMap);
  }, [pkg.kind, pkg.payload.urlTemplate, urlSampleText, sampleOptionMap]);

  const regexTestMatch = useMemo(() => {
    const pattern = pkg.matchRule.regexPattern?.trim();
    if (!pattern || !regexSample) return null;
    try {
      return new RegExp(pattern).test(regexSample);
    } catch {
      return null;
    }
  }, [pkg.matchRule.regexPattern, regexSample]);

  const appendToField = (field: 'urlTemplate' | 'aixInstruction' | 'scriptContent', token: string) => {
    setPkg((prev) => ({
      ...prev,
      payload: {
        ...prev.payload,
        [field]: `${prev.payload[field] ?? ''}${token}`,
      },
    }));
  };

  const handleRunJsTest = () => {
    const result = runBrowserJavaScriptPreview(
      pkg.payload.scriptContent ?? '',
      jsSampleText,
      sampleOptionMap,
    );
    if (result.ok) {
      setJsTestOutput({ ok: true, text: result.output, note: result.note });
    } else if ('error' in result) {
      setJsTestOutput({ ok: false, text: result.error });
    }
  };

  const kindItems: Array<{ kind: PopXExtensionKind; label: string }> = [
    { kind: 'urlTemplate', label: isZh ? '网页链接' : 'URL Link' },
    { kind: 'aix', label: isZh ? 'AIx 提示词' : 'AIx Prompt' },
    { kind: 'javascript', label: 'JavaScript' },
    { kind: 'shellScript', label: isZh ? 'Shell 脚本' : 'Shell Script' },
    { kind: 'siriShortcut', label: isZh ? '快捷指令' : 'Shortcut' },
  ];

  const optionTokens = (pkg.payload.optionDefinitions ?? []).map((o) =>
    pkg.kind === 'shellScript'
      ? `$POPX_OPTION_${o.id.toUpperCase()}`
      : pkg.kind === 'javascript'
        ? `popx.options.${o.id}`
        : `{option:${o.id}}`,
  );

  return (
    <Layout title={pageTitle} description={pageDescription}>
      <main className={`lx-page ${styles.page}`}>
        <div className={styles.container}>
          <div className={styles.builderTopBar}>
            <Link to="/extensions" className={styles.btnGhost}>
              ← {isZh ? '返回扩展目录' : 'Back to Extensions'}
            </Link>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <button
                type="button"
                className={`${styles.btnSecondary} ${styles.btnSmall}`}
                onClick={() => setModalTab('import')}
              >
                {isZh ? '导入 .linguaxext 修改' : 'Import .linguaxext'}
              </button>
              <button
                type="button"
                className={`${styles.btnSecondary} ${styles.btnSmall}`}
                onClick={() => setModalTab('ai')}
              >
                {isZh ? '用 AI 生成' : 'Generate with AI'}
              </button>
            </div>
          </div>

          <header className={styles.builderHeader}>
            <h1 className={styles.builderTitle}>
              {isZh ? '制作 PopX 扩展' : 'Create a PopX Extension'}
            </h1>
            <p className={styles.builderSubhead}>
              {isZh
                ? '填写扩展信息并导出 .linguaxext 文件，双击即可直接安装或覆盖更新。'
                : 'Configure your action and export a .linguaxext package. Double-click to install or update in place.'}
            </p>
          </header>

          <div className={styles.builderLayout}>
            <div className={styles.builderFormCol}>
              {/* 1. Basic Info */}
              <section className={styles.sectionCard}>
                <h2 className={styles.sectionHeading}>{isZh ? '1. 基础信息' : '1. Basics'}</h2>

                <div className={styles.field}>
                  <span className={styles.label}>{isZh ? '扩展类型' : 'Extension Type'}</span>
                  <div className={styles.kindGrid}>
                    {kindItems.map((item) => (
                      <button
                        key={item.kind}
                        type="button"
                        className={`${styles.kindOption} ${pkg.kind === item.kind ? styles.kindOptionActive : ''}`}
                        onClick={() => updateKind(item.kind)}
                      >
                        <SymbolIcon name={DEFAULT_KIND_SYMBOLS[item.kind]} size={16} />
                        <span>{item.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className={styles.fieldRow}>
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="popx-title">
                      {isZh ? '名称' : 'Name'}
                    </label>
                    <input
                      id="popx-title"
                      className={styles.input}
                      value={pkg.title}
                      onChange={(e) => updateTitle(e.target.value)}
                      placeholder={isZh ? '例如：DeepL 翻译' : 'e.g. DeepL Translate'}
                    />
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="popx-detail">
                      {isZh ? '一句话简介' : 'Description'}
                    </label>
                    <input
                      id="popx-detail"
                      className={styles.input}
                      value={pkg.detail}
                      onChange={(e) => setPkg((prev) => ({ ...prev, detail: e.target.value }))}
                      placeholder={isZh ? '说明这个扩展做什么' : 'What does this extension do?'}
                    />
                  </div>
                </div>

                <div className={styles.field}>
                  <label className={styles.label} htmlFor="popx-symbol">
                    {isZh ? '图标（SF Symbol）' : 'Icon (SF Symbol)'}
                  </label>
                  <div className={styles.symbolGrid}>
                    {SYMBOL_CHOICES.map((sym) => (
                      <button
                        key={sym.name}
                        type="button"
                        title={sym.name}
                        className={`${styles.symbolBtn} ${pkg.symbol === sym.name ? styles.symbolBtnActive : ''}`}
                        onClick={() => setPkg((prev) => ({ ...prev, symbol: sym.name }))}
                      >
                        <SymbolIcon name={sym.name} size={15} />
                      </button>
                    ))}
                  </div>
                  <input
                    id="popx-symbol"
                    className={styles.input}
                    style={{ marginTop: 6 }}
                    value={pkg.symbol}
                    onChange={(e) => setPkg((prev) => ({ ...prev, symbol: e.target.value }))}
                    placeholder="globe"
                  />
                </div>
              </section>

              {/* 2. Action Config */}
              <section className={styles.sectionCard}>
                <h2 className={styles.sectionHeading}>{isZh ? '2. 动作配置' : '2. Action'}</h2>

                {pkg.kind === 'urlTemplate' && (
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="popx-url">
                      {isZh ? 'URL 模板' : 'URL Template'}
                    </label>
                    <input
                      id="popx-url"
                      className={styles.input}
                      value={pkg.payload.urlTemplate ?? ''}
                      onChange={(e) =>
                        setPkg((prev) => ({
                          ...prev,
                          payload: { ...prev.payload, urlTemplate: e.target.value },
                        }))
                      }
                      placeholder="https://www.google.com/search?q={encodedText}"
                    />
                    <div className={styles.chipRow}>
                      {['{encodedText}', '{text}', ...optionTokens].map((tok) => (
                        <button
                          key={tok}
                          type="button"
                          className={styles.tokenChip}
                          onClick={() => appendToField('urlTemplate', tok)}
                        >
                          + {tok}
                        </button>
                      ))}
                    </div>

                    <div className={styles.testerBox}>
                      <span className={styles.label}>
                        {isZh ? '实时 URL 预览' : 'Live URL Preview'}
                      </span>
                      <div className={styles.testerRow}>
                        <input
                          className={styles.input}
                          value={urlSampleText}
                          onChange={(e) => setUrlSampleText(e.target.value)}
                          placeholder={isZh ? '输入测试词…' : 'Sample selected text…'}
                        />
                        {resolvedPreviewUrl && (
                          <a
                            href={resolvedPreviewUrl}
                            target="_blank"
                            rel="noreferrer"
                            className={`${styles.btnSecondary} ${styles.btnSmall}`}
                            style={{ whiteSpace: 'nowrap' }}
                          >
                            {isZh ? '打开测试 ↗' : 'Test ↗'}
                          </a>
                        )}
                      </div>
                      {resolvedPreviewUrl ? (
                        <pre className={styles.testerOutput}>{resolvedPreviewUrl}</pre>
                      ) : (
                        <span className={styles.testerError}>
                          {isZh ? '当前 URL 模板无效或协议不受支持。' : 'Invalid URL template or blocked scheme.'}
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {pkg.kind === 'aix' && (
                  <>
                    <div className={styles.field}>
                      <label className={styles.label} htmlFor="popx-aix-prompt">
                        {isZh ? 'AIx 提示词指令' : 'AIx Instruction'}
                      </label>
                      <textarea
                        id="popx-aix-prompt"
                        className={styles.textarea}
                        value={pkg.payload.aixInstruction ?? ''}
                        onChange={(e) =>
                          setPkg((prev) => ({
                            ...prev,
                            payload: { ...prev.payload, aixInstruction: e.target.value },
                          }))
                        }
                        placeholder={
                          isZh
                            ? '例如：将选中文本改写成简洁专业的英文商务邮件。'
                            : 'e.g. Rewrite the selected text into a concise, polite email.'
                        }
                      />
                      {optionTokens.length > 0 && (
                        <div className={styles.chipRow}>
                          {optionTokens.map((tok) => (
                            <button
                              key={tok}
                              type="button"
                              className={styles.tokenChip}
                              onClick={() => appendToField('aixInstruction', tok)}
                            >
                              + {tok}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className={styles.field}>
                      <label className={styles.label} htmlFor="popx-aix-lang">
                        {isZh ? '目标语言（可选）' : 'Target Language (optional)'}
                      </label>
                      <input
                        id="popx-aix-lang"
                        className={styles.input}
                        value={pkg.payload.aixTargetLanguage ?? ''}
                        onChange={(e) =>
                          setPkg((prev) => ({
                            ...prev,
                            payload: { ...prev.payload, aixTargetLanguage: e.target.value },
                          }))
                        }
                        placeholder={isZh ? '留空则沿用原文语言，也支持 {option:lang}' : 'Optional, e.g. English or {option:lang}'}
                      />
                    </div>
                  </>
                )}

                {pkg.kind === 'javascript' && (
                  <>
                    <div className={styles.field}>
                      <label className={styles.label} htmlFor="popx-js">
                        JavaScript
                      </label>
                      <textarea
                        id="popx-js"
                        className={styles.codeArea}
                        value={pkg.payload.scriptContent ?? ''}
                        onChange={(e) =>
                          setPkg((prev) => ({
                            ...prev,
                            payload: { ...prev.payload, scriptContent: e.target.value },
                          }))
                        }
                      />
                      <div className={styles.chipRow}>
                        {[
                          'popx.text',
                          'popx.trimmedText',
                          'popx.copy()',
                          'popx.toast()',
                          'popx.http()',
                          ...optionTokens,
                        ].map((tok) => (
                          <button
                            key={tok}
                            type="button"
                            className={styles.tokenChip}
                            onClick={() => appendToField('scriptContent', tok)}
                          >
                            + {tok}
                          </button>
                        ))}
                      </div>

                      <div className={styles.testerBox}>
                        <span className={styles.label}>
                          {isZh ? '浏览器本地试跑（纯文本脚本）' : 'Browser Quick Test (Text Scripts)'}
                        </span>
                        <div className={styles.testerRow}>
                          <input
                            className={styles.input}
                            value={jsSampleText}
                            onChange={(e) => setJsSampleText(e.target.value)}
                            placeholder={isZh ? '输入测试选中文本…' : 'Sample selected text…'}
                          />
                          <button
                            type="button"
                            className={`${styles.btnSecondary} ${styles.btnSmall}`}
                            style={{ whiteSpace: 'nowrap' }}
                            onClick={handleRunJsTest}
                          >
                            {isZh ? '运行测试' : 'Run Test'}
                          </button>
                        </div>
                        {jsTestOutput && (
                          <>
                            {jsTestOutput.ok ? (
                              <pre className={styles.testerOutput}>{jsTestOutput.text}</pre>
                            ) : (
                              <span className={styles.testerError}>{jsTestOutput.text}</span>
                            )}
                            {jsTestOutput.note && <span className={styles.hint}>{jsTestOutput.note}</span>}
                          </>
                        )}
                      </div>
                    </div>

                    <div className={styles.field}>
                      <label className={styles.label} htmlFor="popx-js-output">
                        {isZh ? '返回值输出方式' : 'Output Mode'}
                      </label>
                      <select
                        id="popx-js-output"
                        className={styles.select}
                        value={pkg.outputMode}
                        onChange={(e) =>
                          setPkg((prev) => ({ ...prev, outputMode: e.target.value as PopXOutputMode }))
                        }
                      >
                        <option value="copy">{isZh ? '复制到剪贴板' : 'Copy to Clipboard'}</option>
                        <option value="replace">{isZh ? '替换选中文本（不可编辑时复制）' : 'Replace Selection (or Copy)'}</option>
                        <option value="panel">{isZh ? '在结果面板展示' : 'Show in Result Panel'}</option>
                        <option value="toast">{isZh ? '屏幕轻提示 (HUD)' : 'HUD Toast'}</option>
                        <option value="silent">{isZh ? '静默执行' : 'Silent'}</option>
                      </select>
                    </div>
                  </>
                )}

                {pkg.kind === 'shellScript' && (
                  <>
                    <div className={styles.field}>
                      <label className={styles.label} htmlFor="popx-shell">
                        {isZh ? 'Shell 脚本（/bin/zsh · 仅 macOS）' : 'Shell Script (/bin/zsh · macOS only)'}
                      </label>
                      <textarea
                        id="popx-shell"
                        className={styles.codeArea}
                        value={pkg.payload.scriptContent ?? ''}
                        onChange={(e) =>
                          setPkg((prev) => ({
                            ...prev,
                            payload: { ...prev.payload, scriptContent: e.target.value },
                          }))
                        }
                      />
                      <div className={styles.chipRow}>
                        {['"$POPX_TEXT"', '"$POPX_APP_BUNDLE_ID"', ...optionTokens].map((tok) => (
                          <button
                            key={tok}
                            type="button"
                            className={styles.tokenChip}
                            onClick={() => appendToField('scriptContent', tok)}
                          >
                            + {tok}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className={styles.field}>
                      <label className={styles.label} htmlFor="popx-shell-output">
                        {isZh ? '标准输出处理方式' : 'Output Mode'}
                      </label>
                      <select
                        id="popx-shell-output"
                        className={styles.select}
                        value={pkg.outputMode}
                        onChange={(e) =>
                          setPkg((prev) => ({ ...prev, outputMode: e.target.value as PopXOutputMode }))
                        }
                      >
                        <option value="panel">{isZh ? '在结果面板展示' : 'Show in Result Panel'}</option>
                        <option value="copy">{isZh ? '复制到剪贴板' : 'Copy to Clipboard'}</option>
                        <option value="replace">{isZh ? '替换选中文本（不可编辑时复制）' : 'Replace Selection (or Copy)'}</option>
                        <option value="toast">{isZh ? '屏幕轻提示 (HUD)' : 'HUD Toast'}</option>
                        <option value="silent">{isZh ? '静默执行' : 'Silent'}</option>
                      </select>
                    </div>
                  </>
                )}

                {pkg.kind === 'siriShortcut' && (
                  <>
                    <div className={styles.field}>
                      <label className={styles.label} htmlFor="popx-shortcut">
                        {isZh ? 'Apple 快捷指令名称（仅 macOS）' : 'Apple Shortcut Name (macOS only)'}
                      </label>
                      <input
                        id="popx-shortcut"
                        className={styles.input}
                        value={pkg.payload.shortcutName ?? ''}
                        onChange={(e) =>
                          setPkg((prev) => ({
                            ...prev,
                            payload: { ...prev.payload, shortcutName: e.target.value },
                          }))
                        }
                        placeholder={isZh ? '需与系统「快捷指令」App 内名称完全一致' : 'Exact name from macOS Shortcuts app'}
                      />
                    </div>
                    <div className={styles.field}>
                      <label className={styles.label} htmlFor="popx-shortcut-output">
                        {isZh ? '输出方式' : 'Output Mode'}
                      </label>
                      <select
                        id="popx-shortcut-output"
                        className={styles.select}
                        value={pkg.outputMode}
                        onChange={(e) =>
                          setPkg((prev) => ({ ...prev, outputMode: e.target.value as PopXOutputMode }))
                        }
                      >
                        <option value="panel">{isZh ? '在结果面板展示' : 'Show in Result Panel'}</option>
                        <option value="copy">{isZh ? '复制到剪贴板' : 'Copy to Clipboard'}</option>
                        <option value="replace">{isZh ? '替换选中文本（不可编辑时复制）' : 'Replace Selection (or Copy)'}</option>
                        <option value="toast">{isZh ? '屏幕轻提示 (HUD)' : 'HUD Toast'}</option>
                        <option value="silent">{isZh ? '静默执行' : 'Silent'}</option>
                      </select>
                    </div>
                  </>
                )}
              </section>

              {/* 3. Advanced (Collapsed by default) */}
              <section className={styles.advancedCard}>
                <button
                  type="button"
                  className={styles.advancedToggle}
                  onClick={() => setShowAdvanced((v) => !v)}
                  aria-expanded={showAdvanced}
                >
                  <span className={styles.advancedToggleMeta}>
                    <span className={styles.advancedToggleTitle}>
                      {isZh ? '3. 高级设置' : '3. Advanced'}
                    </span>
                    <span className={styles.advancedToggleHint}>
                      {isZh
                        ? '触发条件、App 内可改配置项、包信息'
                        : 'Trigger rules, in-app options, metadata'}
                    </span>
                  </span>
                  <svg
                    className={`${styles.advancedChevron} ${showAdvanced ? styles.advancedChevronOpen : ''}`}
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>

                {showAdvanced && (
                  <div className={styles.advancedBody}>
                    <div className={styles.fieldRow}>
                      <div className={styles.field}>
                        <label className={styles.label} htmlFor="popx-content-kind">
                          {isZh ? '上下文匹配类型' : 'Trigger Content Type'}
                        </label>
                        <select
                          id="popx-content-kind"
                          className={styles.select}
                          value={pkg.matchRule.contentKind}
                          onChange={(e) =>
                            setPkg((prev) => ({
                              ...prev,
                              matchRule: {
                                ...prev.matchRule,
                                contentKind: e.target.value as PopXContentKind,
                              },
                            }))
                          }
                        >
                          <option value="any">{isZh ? '任意文本' : 'Any text'}</option>
                          <option value="url">{isZh ? '网页链接 (URL)' : 'Web URL'}</option>
                          <option value="email">{isZh ? '邮箱地址' : 'Email address'}</option>
                          <option value="filePath">{isZh ? '文件路径' : 'File path'}</option>
                          <option value="json">JSON</option>
                          <option value="singleWord">{isZh ? '单个词语' : 'Single word'}</option>
                          <option value="mathExpression">{isZh ? '数学表达式' : 'Math expression'}</option>
                        </select>
                      </div>

                      <div className={styles.field}>
                        <label className={styles.label} htmlFor="popx-regex">
                          {isZh ? '可选正则表达式' : 'Optional Regex Filter'}
                        </label>
                        <input
                          id="popx-regex"
                          className={styles.input}
                          value={pkg.matchRule.regexPattern ?? ''}
                          onChange={(e) =>
                            setPkg((prev) => ({
                              ...prev,
                              matchRule: {
                                ...prev.matchRule,
                                regexPattern: e.target.value || null,
                              },
                            }))
                          }
                          placeholder="^JIRA-\d+$"
                        />
                      </div>
                    </div>

                    {pkg.matchRule.regexPattern?.trim() && (
                      <div className={styles.testerRow}>
                        <input
                          className={styles.input}
                          value={regexSample}
                          onChange={(e) => setRegexSample(e.target.value)}
                          placeholder={isZh ? '输入文本验证正则是否匹配…' : 'Test string against regex…'}
                        />
                        {regexTestMatch !== null && (
                          <span className={regexTestMatch ? styles.configBadge : styles.kindBadge}>
                            {regexTestMatch ? (isZh ? '匹配' : 'Matches') : isZh ? '不匹配' : 'No match'}
                          </span>
                        )}
                      </div>
                    )}

                    <label className={styles.checkboxLabel}>
                      <input
                        type="checkbox"
                        checked={Boolean(pkg.matchRule.requiresEditable)}
                        onChange={(e) =>
                          setPkg((prev) => ({
                            ...prev,
                            matchRule: { ...prev.matchRule, requiresEditable: e.target.checked },
                          }))
                        }
                      />
                      <span>{isZh ? '仅在可编辑输入框内显示' : 'Only show inside editable text fields'}</span>
                    </label>

                    {pkg.kind !== 'siriShortcut' && (
                      <OptionsSchemaEditor
                        kind={pkg.kind}
                        options={pkg.payload.optionDefinitions ?? []}
                        onChange={updateOptions}
                        isZh={isZh}
                      />
                    )}

                    <div className={styles.fieldRow}>
                      <div className={styles.field}>
                        <label className={styles.label} htmlFor="popx-id">
                          {isZh ? '扩展 ID（用于覆盖更新）' : 'Extension ID (for in-place updates)'}
                        </label>
                        <input
                          id="popx-id"
                          className={styles.input}
                          value={pkg.id ?? ''}
                          onChange={(e) => {
                            setIdTouched(true);
                            setPkg((prev) => ({ ...prev, id: e.target.value }));
                          }}
                          placeholder="com.custom.my-extension"
                        />
                      </div>
                      <div className={styles.field}>
                        <label className={styles.label} htmlFor="popx-author">
                          {isZh ? '作者（可选）' : 'Author (optional)'}
                        </label>
                        <input
                          id="popx-author"
                          className={styles.input}
                          value={pkg.author ?? ''}
                          onChange={(e) => setPkg((prev) => ({ ...prev, author: e.target.value }))}
                          placeholder="Your Name"
                        />
                      </div>
                    </div>

                    <div className={styles.fieldRow}>
                      <div className={styles.field}>
                        <label className={styles.label} htmlFor="popx-version">
                          {isZh ? '版本号' : 'Version'}
                        </label>
                        <input
                          id="popx-version"
                          className={styles.input}
                          value={pkg.version ?? '1.0.0'}
                          onChange={(e) => setPkg((prev) => ({ ...prev, version: e.target.value }))}
                          placeholder="1.0.0"
                        />
                      </div>
                      <div className={styles.field}>
                        <label className={styles.label} htmlFor="popx-minver">
                          {isZh ? '最低 LinguaX 版本（可选）' : 'Min LinguaX Version (optional)'}
                        </label>
                        <input
                          id="popx-minver"
                          className={styles.input}
                          value={pkg.minAppVersion ?? ''}
                          onChange={(e) => setPkg((prev) => ({ ...prev, minAppVersion: e.target.value }))}
                          placeholder="2026.1"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </section>
            </div>

            <aside className={styles.builderPreviewCol}>
              <ExtensionPreview pkg={pkg} isZh={isZh} />
            </aside>
          </div>
        </div>

        {modalTab && (
          <ImportOrAiModal
            initialTab={modalTab}
            isZh={isZh}
            onClose={() => setModalTab(null)}
            onImported={(imported) => {
              setPkg(imported);
              setIdTouched(true);
              if (
                (imported.payload.optionDefinitions?.length ?? 0) > 0 ||
                imported.matchRule.contentKind !== 'any' ||
                Boolean(imported.matchRule.regexPattern)
              ) {
                setShowAdvanced(true);
              }
            }}
          />
        )}
      </main>
    </Layout>
  );
}
