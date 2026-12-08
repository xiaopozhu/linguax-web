import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {dirname, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import test from 'node:test';

const require = createRequire(import.meta.url);
const ts = require('typescript');
const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const sourcePath = resolve(projectRoot, 'src/hooks/useDownload.ts');
const source = readFileSync(sourcePath, 'utf8');
const compiled = ts.transpileModule(source, {
  compilerOptions: {
    esModuleInterop: true,
    module: ts.ModuleKind.CommonJS,
    target: ts.ScriptTarget.ES2020,
  },
  fileName: sourcePath,
}).outputText;
const loadedModule = {exports: {}};
const loadCompiledModule = new Function(
  'exports',
  'require',
  'module',
  '__filename',
  '__dirname',
  compiled,
);
loadCompiledModule(
  loadedModule.exports,
  require,
  loadedModule,
  sourcePath,
  dirname(sourcePath),
);

test('selects stable and hides beta once stable reaches or exceeds the beta build', () => {
  const {selectAppcastReleases} = loadedModule.exports;
  const beta = {version: '2025.12 (5118)', buildNumber: '5118', downloadUrl: 'beta.zip'};
  const stable = {version: '2025.12 (5017)', buildNumber: '5017', downloadUrl: 'stable.zip'};
  const nightly = {version: '2025.12 (5200)', buildNumber: '5200', downloadUrl: 'nightly.zip'};

  const activeBeta = selectAppcastReleases([
    {channel: 'beta', releaseInfo: beta},
    {releaseInfo: stable},
    {channel: 'nightly', releaseInfo: nightly},
  ]);

  assert.deepEqual(activeBeta, {
    stableReleaseInfo: stable,
    betaReleaseInfo: beta,
  });

  const graduatedStable = {version: '2025.12 (6100)', buildNumber: '6100', downloadUrl: 'stable-6100.zip'};
  const olderBeta = {version: '2025.12 (6029)', buildNumber: '6029', downloadUrl: 'beta-6029.zip'};
  const graduated = selectAppcastReleases([
    {releaseInfo: graduatedStable},
    {channel: 'beta', releaseInfo: olderBeta},
  ]);

  assert.deepEqual(graduated, {
    stableReleaseInfo: graduatedStable,
    betaReleaseInfo: null,
  });
});

test('defaults to stable and uses beta only when explicitly requested and available', () => {
  const {resolveDownloadChannel} = loadedModule.exports;

  assert.deepEqual(resolveDownloadChannel({
    requestedChannel: 'beta',
    betaEnabled: true,
    betaDownloadUrl: 'beta.zip',
  }), {
    channel: 'beta',
    betaUnavailable: false,
  });

  assert.deepEqual(resolveDownloadChannel({
    requestedChannel: 'beta',
    betaEnabled: false,
    betaDownloadUrl: 'beta.zip',
  }), {
    channel: 'stable',
    betaUnavailable: true,
  });

  assert.deepEqual(resolveDownloadChannel({
    requestedChannel: 'beta',
    betaEnabled: true,
    betaDownloadUrl: undefined,
  }), {
    channel: 'stable',
    betaUnavailable: true,
  });

  assert.deepEqual(resolveDownloadChannel({
    requestedChannel: null,
    betaEnabled: true,
    betaDownloadUrl: 'beta.zip',
  }), {
    channel: 'stable',
    betaUnavailable: false,
  });

  assert.deepEqual(resolveDownloadChannel({
    requestedChannel: null,
    betaEnabled: true,
    betaDownloadUrl: undefined,
  }), {
    channel: 'stable',
    betaUnavailable: false,
  });
});
