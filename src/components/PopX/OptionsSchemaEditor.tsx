import React, { useState } from 'react';
import type {
  PopXExtensionKind,
  PopXOptionDefinition,
  PopXOptionType,
  PopXTextFormat,
} from '@site/src/types/popxExtension';
import { normalizeOptionId } from '@site/src/utils/popxPackage';
import styles from './popx.module.css';

function referenceToken(kind: PopXExtensionKind, id: string): string {
  if (kind === 'shellScript') {
    return `$POPX_OPTION_${id.toUpperCase()}`;
  }
  if (kind === 'javascript') {
    return `popx.options.${id}`;
  }
  return `{option:${id}}`;
}

export default function OptionsSchemaEditor({
  kind,
  options,
  onChange,
  isZh,
}: {
  kind: PopXExtensionKind;
  options: PopXOptionDefinition[];
  onChange: (next: PopXOptionDefinition[]) => void;
  isZh: boolean;
}): React.JSX.Element {
  const [adding, setAdding] = useState(false);
  const [rawId, setRawId] = useState('');
  const [label, setLabel] = useState('');
  const [type, setType] = useState<PopXOptionType>('text');
  const [textFormat, setTextFormat] = useState<PopXTextFormat>('plain');
  const [defaultValue, setDefaultValue] = useState('');
  const [choicesRaw, setChoicesRaw] = useState('');
  const [description, setDescription] = useState('');
  const [isRequired, setIsRequired] = useState(false);

  const normalizedId = normalizeOptionId(rawId);
  const parsedChoices = choicesRaw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  const canAppend =
    normalizedId.length > 0 &&
    label.trim().length > 0 &&
    !options.some((o) => o.id === normalizedId) &&
    (type !== 'enum' || parsedChoices.length > 0);

  const resetForm = () => {
    setAdding(false);
    setRawId('');
    setLabel('');
    setType('text');
    setTextFormat('plain');
    setDefaultValue('');
    setChoicesRaw('');
    setDescription('');
    setIsRequired(false);
  };

  const handleAdd = () => {
    if (!canAppend) return;
    const def: PopXOptionDefinition = {
      id: normalizedId,
      label: label.trim(),
      type,
      defaultValue:
        type === 'secret'
          ? ''
          : type === 'boolean'
            ? 'false'
            : type === 'enum'
              ? parsedChoices[0] ?? ''
              : defaultValue.trim(),
      isRequired,
    };
    if (type === 'text' && textFormat !== 'plain') {
      def.textFormat = textFormat;
    }
    if (type === 'enum') {
      def.choices = parsedChoices;
    }
    if (description.trim()) {
      def.description = description.trim();
    }
    onChange([...options, def]);
    resetForm();
  };

  return (
    <div className={styles.field}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <span className={styles.label}>
          {isZh ? 'App 内可配置字段（optionDefinitions）' : 'In-App Configurable Fields (optionDefinitions)'}
        </span>
        <button
          type="button"
          className={`${styles.btnSecondary} ${styles.btnSmall}`}
          onClick={() => setAdding((v) => !v)}
        >
          {adding ? (isZh ? '收起' : 'Close') : isZh ? '+ 添加字段' : '+ Add Field'}
        </button>
      </div>
      <span className={styles.hint}>
        {isZh
          ? '声明后，用户安装此扩展即可在 LinguaX 右侧面板里修改对应字段（密钥自动存入钥匙串，绝不会随扩展包导出）。'
          : 'Declared fields appear in LinguaX so users can edit them anytime. Secret fields are stored in Keychain and never exported.'}
      </span>

      {options.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 6 }}>
          {options.map((opt) => (
            <div key={opt.id} className={styles.optionItem}>
              <div className={styles.optionMeta}>
                <div className={styles.optionTitle}>
                  <span>{opt.label}</span>
                  <span className={styles.kindBadge}>{opt.type}</span>
                  {opt.isRequired && (
                    <span className={styles.configBadge}>{isZh ? '必填' : 'Required'}</span>
                  )}
                </div>
                <div className={styles.optionToken}>{referenceToken(kind, opt.id)}</div>
              </div>
              <button
                type="button"
                className={styles.btnGhost}
                onClick={() => onChange(options.filter((item) => item.id !== opt.id))}
                aria-label="Remove option"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}

      {adding && (
        <div className={styles.optionComposer}>
          <div className={styles.fieldRow}>
            <div className={styles.field}>
              <label className={styles.label}>Key</label>
              <input
                className={styles.input}
                value={rawId}
                onChange={(e) => setRawId(e.target.value)}
                placeholder="api_key"
              />
            </div>
            <div className={styles.field}>
              <label className={styles.label}>{isZh ? '显示名称' : 'Label'}</label>
              <input
                className={styles.input}
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                placeholder={isZh ? '例如：API 密钥' : 'e.g. API Key'}
              />
            </div>
          </div>

          <div className={styles.fieldRow}>
            <div className={styles.field}>
              <label className={styles.label}>{isZh ? '字段类型' : 'Field Type'}</label>
              <select
                className={styles.select}
                value={type}
                onChange={(e) => setType(e.target.value as PopXOptionType)}
              >
                <option value="text">{isZh ? '文本 (text)' : 'Text'}</option>
                <option value="secret">{isZh ? '密钥 / Keychain (secret)' : 'Secret (Keychain)'}</option>
                <option value="boolean">{isZh ? '开关 (boolean)' : 'Toggle (boolean)'}</option>
                <option value="enum">{isZh ? '下拉选项 (enum)' : 'Dropdown (enum)'}</option>
              </select>
            </div>

            {type === 'text' && (
              <div className={styles.field}>
                <label className={styles.label}>{isZh ? '校验格式' : 'Text Format'}</label>
                <select
                  className={styles.select}
                  value={textFormat}
                  onChange={(e) => setTextFormat(e.target.value as PopXTextFormat)}
                >
                  <option value="plain">{isZh ? '普通文本' : 'Plain text'}</option>
                  <option value="url">URL (HTTP/HTTPS)</option>
                  <option value="email">Email</option>
                  <option value="number">{isZh ? '数字' : 'Number'}</option>
                  <option value="multiline">{isZh ? '多行文本' : 'Multiline'}</option>
                </select>
              </div>
            )}
          </div>

          {type === 'enum' && (
            <div className={styles.field}>
              <label className={styles.label}>{isZh ? '可选项（英文逗号分隔）' : 'Choices (comma-separated)'}</label>
              <input
                className={styles.input}
                value={choicesRaw}
                onChange={(e) => setChoicesRaw(e.target.value)}
                placeholder="zh-hans, en-us, ja"
              />
            </div>
          )}

          {type === 'text' && (
            <div className={styles.field}>
              <label className={styles.label}>{isZh ? '默认值（可选）' : 'Default value (optional)'}</label>
              <input
                className={styles.input}
                value={defaultValue}
                onChange={(e) => setDefaultValue(e.target.value)}
              />
            </div>
          )}

          <div className={styles.field}>
            <label className={styles.label}>{isZh ? '字段说明（可选）' : 'Help text (optional)'}</label>
            <input
              className={styles.input}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={isZh ? '给用户的填写提示' : 'Short helper description'}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                checked={isRequired}
                onChange={(e) => setIsRequired(e.target.checked)}
              />
              <span>{isZh ? '运行前必填' : 'Required before running'}</span>
            </label>
            <div style={{ display: 'flex', gap: 8 }}>
              <button
                type="button"
                className={`${styles.btnSecondary} ${styles.btnSmall}`}
                onClick={resetForm}
              >
                {isZh ? '取消' : 'Cancel'}
              </button>
              <button
                type="button"
                className={`${styles.btnPrimary} ${styles.btnSmall}`}
                disabled={!canAppend}
                onClick={handleAdd}
              >
                {isZh ? '确认添加' : 'Add'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
