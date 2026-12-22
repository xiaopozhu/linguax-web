export type PopXExtensionKind =
  | 'urlTemplate'
  | 'javascript'
  | 'aix'
  | 'shellScript'
  | 'siriShortcut';

export type PopXOutputMode = 'silent' | 'toast' | 'copy' | 'replace' | 'panel';

export type PopXContentKind =
  | 'any'
  | 'url'
  | 'email'
  | 'filePath'
  | 'json'
  | 'singleWord'
  | 'mathExpression';

export type PopXPlatform = 'macos' | 'windows';

export type PopXOptionType = 'text' | 'secret' | 'boolean' | 'enum';

export type PopXTextFormat = 'plain' | 'url' | 'email' | 'number' | 'multiline';

export interface PopXOptionDefinition {
  id: string;
  label: string;
  type: PopXOptionType;
  textFormat?: PopXTextFormat;
  pattern?: string;
  defaultValue: string;
  placeholder?: string;
  description?: string;
  choices?: string[];
  isRequired?: boolean;
}

export interface PopXMatchRule {
  requiresEditable?: boolean;
  requiresClipboardText?: boolean;
  contentKind: PopXContentKind;
  regexPattern?: string | null;
  minLength?: number | null;
  maxLength?: number | null;
  allowedBundleIDs?: string[];
  excludedBundleIDs?: string[];
}

export interface PopXPayload {
  packageID?: string;
  version?: string;
  author?: string;
  platforms?: PopXPlatform[];
  minAppVersion?: string;
  urlTemplate?: string;
  scriptContent?: string;
  shortcutName?: string;
  aixInstruction?: string;
  aixTargetLanguage?: string;
  optionDefinitions?: PopXOptionDefinition[];
}

export interface PopXExtensionPackage {
  schemaVersion: number;
  id?: string;
  version?: string;
  author?: string;
  platforms?: PopXPlatform[];
  minAppVersion?: string;
  kind: PopXExtensionKind;
  title: string;
  detail: string;
  symbol: string;
  payload: PopXPayload;
  matchRule: PopXMatchRule;
  outputMode: PopXOutputMode;
}

export type PopXCatalogCategory = 'search' | 'aix' | 'dev' | 'productivity';

export interface PopXCatalogItem {
  slug: string;
  category: PopXCatalogCategory;
  tags: string[];
  titleZh: string;
  detailZh: string;
  pkg: PopXExtensionPackage;
}
