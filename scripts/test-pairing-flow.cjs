const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = process.env.PAIRING_TEST_ROOT || path.resolve(__dirname, '..');
const ts = require(require.resolve('typescript', { paths: [process.env.PAIRING_DEPS_ROOT || root] }));

// Exercise the component's event handlers with a deterministic hook host and fake USB receiver.
function mount({ cancel = false, fail = false, pairPending = false } = {}) {
  const state = [];
  const refs = [];
  let cursor = 0;
  let refCursor = 0;
  const calls = { request: 0, pair: 0, open: 0, close: 0, aborted: 0 };
  const fakeDevice = { vendorId: 0x046d, productId: 0xc548 };
  const HidppAbort = class extends Error {};
  const adapter = {
    kind: 'bolt',
    device: fakeDevice,
    open: async () => { calls.open++; if (fail) throw Error('USB busy'); },
    close: async () => { calls.close++; },
    startPairing: async (_timeoutMs, _hooks, signal) => {
      calls.pair++;
      if (!pairPending) return { index: 1, name: 'Mouse', wpid: 'b034' };
      return new Promise((_resolve, reject) => {
        signal?.addEventListener('abort', () => {
          calls.aborted++;
          reject(new HidppAbort('cancelled'));
        }, { once: true });
      });
    },
  };
  const React = {
    createElement: (type, props, ...children) => ({ type, props: { ...props, children } }),
    useState: (initial) => { const i = cursor++; if (!(i in state)) state[i] = initial; return [state[i], (v) => { state[i] = typeof v === 'function' ? v(state[i]) : v; }]; },
    useCallback: (fn) => fn,
    useEffect: () => {},
    useRef: (initial) => { const i = refCursor++; if (!(i in refs)) refs[i] = { current: initial }; return refs[i]; },
  };
  const exports = {};
  const code = ts.transpileModule(readFileSync(path.join(root, 'src/components/PairingWidget/ui/PairFlow.tsx'), 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.React } }).outputText;
  vm.runInNewContext(code, {
    exports, console, setInterval, clearInterval, AbortController,
    navigator: {
      hid: {
        requestDevice: async () => { calls.request++; return cancel ? [] : [fakeDevice]; },
        getDevices: async () => [],
      },
    },
    require: (name) => {
      if (name === 'react') return { ...React, default: React };
      if (name === '@docusaurus/Translate') return { default: 'translate', translate: ({ message }) => message };
      if (name === '@docusaurus/useBaseUrl') return { default: (p) => p };
      if (name === '@site/src/utils/analytics') return { trackDownloadCtaClick: () => {} };
      if (name.endsWith('receiver-adapter')) return { createAdapter: () => adapter, LOGITECH_VENDOR_ID: 0x046d };
      if (name.endsWith('/hidpp')) return { HidppTimeout: class extends Error {}, HidppAbort };
      if (name.endsWith('codec.js')) return { AUTH_METHOD: {}, PASSKEY_KEYCODE: {} };
      return { default: name };
    },
  });
  const render = () => { cursor = 0; refCursor = 0; return exports.default({}); };
  function nodes(tree) { return !tree || typeof tree !== 'object' ? [] : [tree, ...(tree.props?.children || []).flat(Infinity).flatMap(nodes)]; }
  const button = (label) => nodes(render()).find(n => n.type === 'button' && JSON.stringify(n.props.children).includes(label));
  return { calls, render, button, nodes };
}

test('viewing paired devices connects the receiver without starting pairing', async () => {
  const app = mount();
  await app.button('See paired devices').props.onClick();
  assert.equal(app.calls.request, 1);
  assert.equal(app.calls.pair, 0);
  assert.ok(app.nodes(app.render()).some(n => n.props?.adapter));
});

test('cancelling the receiver chooser leaves the controls usable', async () => {
  const app = mount({ cancel: true });
  await app.button('See paired devices').props.onClick();
  assert.equal(app.calls.request, 1);
  assert.equal(app.calls.pair, 0);
  assert.ok(app.button('See paired devices'));
});

test('a receiver connection error is recoverable', async () => {
  const app = mount({ fail: true });
  await app.button('See paired devices').props.onClick();
  assert.equal(app.calls.pair, 0);
  assert.ok(app.button('Try again'));
});

test('open() failure during pairing does not cache a broken adapter', async () => {
  const app = mount({ fail: true });
  await app.button('Pair a new device').props.onClick();
  assert.equal(app.calls.request, 1);
  assert.equal(app.calls.pair, 0);
  assert.ok(app.button('Try again'));
  app.button('Try again').props.onClick();
  // Because adapter was not cached on open failure, Switch receiver should not appear
  assert.equal(app.button('Switch receiver'), undefined);
});

test('pairing remains an explicit separate action', async () => {
  const app = mount();
  await app.button('See paired devices').props.onClick();
  await app.button('Pair a new device').props.onClick();
  assert.equal(app.calls.request, 1);
  assert.equal(app.calls.pair, 1);
});

test('cancelling the pairing chooser returns to idle without pairing', async () => {
  const app = mount({ cancel: true });
  await app.button('Pair a new device').props.onClick();
  assert.equal(app.calls.pair, 0);
  assert.ok(app.button('Pair a new device'));
});

test('user can cancel an in-progress pairing session cleanly', async () => {
  const app = mount({ pairPending: true });
  const pending = app.button('Pair a new device').props.onClick();
  // Wait microtasks for requestDevice + open() to transition to pairing phase
  await new Promise((r) => setImmediate(r));
  const cancelBtn = app.button('Cancel');
  assert.ok(cancelBtn, 'Cancel button should be rendered during pairing');
  cancelBtn.props.onClick();
  await pending;
  assert.equal(app.calls.aborted, 1);
  assert.ok(app.button('Pair a new device'));
});
