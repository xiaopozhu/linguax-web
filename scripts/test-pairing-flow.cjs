const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = process.env.PAIRING_TEST_ROOT || path.resolve(__dirname, '..');
const ts = require(require.resolve('typescript', { paths: [process.env.PAIRING_DEPS_ROOT || root] }));

// Exercise the component's event handlers with a deterministic hook host and fake USB receiver.
function mount({ cancel = false, fail = false, pairPending = false, paired = [] } = {}) {
  const state = [];
  const refs = [];
  const effects = [];
  let cursor = 0;
  let refCursor = 0;
  let effectCursor = 0;
  const calls = { request: 0, pair: 0, open: 0, close: 0, aborted: 0, list: 0 };
  const fakeDevice = { vendorId: 0x046d, productId: 0xc548 };
  const HidppAbort = class extends Error {};
  const adapter = {
    kind: 'bolt',
    device: fakeDevice,
    maxSlots: 6,
    open: async () => { calls.open++; if (fail) throw Error('USB busy'); },
    close: async () => { calls.close++; },
    listPaired: async () => { calls.list++; return paired; },
    startPairing: async (_timeoutMs, _hooks, signal) => {
      calls.pair++;
      if (signal?.aborted) {
        calls.aborted++;
        throw new HidppAbort('already aborted');
      }
      if (!pairPending) return { index: 1, name: 'Mouse', wpid: 'b034' };
      return new Promise((_resolve, reject) => {
        signal?.addEventListener('abort', () => {
          calls.aborted++;
          reject(new HidppAbort('cancelled'));
        }, { once: true });
      });
    },
  };
  let pendingEffects = [];
  const flushEffects = () => {
    const queue = pendingEffects;
    pendingEffects = [];
    for (const item of queue) {
      if (typeof item.prevCleanup === 'function') item.prevCleanup();
      const cleanup = item.fn();
      effects[item.index] = { deps: item.deps, cleanup };
    }
  };
  const React = {
    createElement: (type, props, ...children) => ({ type, props: { ...props, children } }),
    useState: (initial) => { const i = cursor++; if (!(i in state)) state[i] = initial; return [state[i], (v) => { state[i] = typeof v === 'function' ? v(state[i]) : v; }]; },
    useCallback: (fn) => fn,
    useEffect: (fn, deps) => {
      const i = effectCursor++;
      const prev = effects[i];
      const changed = !prev || !deps || deps.length !== prev.deps?.length || deps.some((d, idx) => !Object.is(d, prev.deps[idx]));
      if (changed) pendingEffects.push({ index: i, fn, deps, prevCleanup: prev?.cleanup });
    },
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
  const render = () => {
    cursor = 0;
    refCursor = 0;
    effectCursor = 0;
    const tree = exports.default({});
    flushEffects();
    return tree;
  };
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
  // Wait microtasks for requestDevice + open() + listPaired() precheck to transition to pairing phase
  await new Promise((r) => setImmediate(r));
  const cancelBtn = app.button('Cancel');
  assert.ok(cancelBtn, 'Cancel button should be rendered during pairing');
  cancelBtn.props.onClick();
  await pending;
  assert.equal(app.calls.aborted, 1);
  assert.ok(app.button('Pair a new device'));
});

test('full receiver slots block pairing, open PairedList, and recover after unpair', async () => {
  const full = Array.from({ length: 6 }, (_, i) => ({ index: i + 1, name: `Device ${i + 1}`, wpid: '' }));
  const app = mount({ paired: full });
  await app.button('Pair a new device').props.onClick();
  assert.equal(app.calls.list, 1);
  assert.equal(app.calls.pair, 0);
  const tree = app.nodes(app.render());
  const listNode = tree.find((n) => n.props?.adapter && typeof n.props?.onCountChange === 'function');
  assert.ok(listNode, 'PairedList should open automatically when slots are full');
  assert.ok(JSON.stringify(tree).includes('slots on this receiver are full'));
  // Simulate user unpairing one device so count drops from 6 to 5
  listNode.props.onCountChange(5);
  assert.ok(app.button('Pair a new device'), 'UI should return to idle once a slot is freed');
});

test('first-time pairing survives adapter state commit without self-aborting, and re-picking same receiver does not close it', async () => {
  const app = mount({ pairPending: true });
  const pending = app.button('Pair a new device').props.onClick();
  await new Promise((r) => setImmediate(r));
  // Trigger a re-render while pairing is in flight so useEffect cleanups flush if deps changed
  app.render();
  assert.equal(app.calls.aborted, 0, 'adapter null->connected must not abort active pairing');
  assert.equal(app.calls.close, 0, 'adapter null->connected must not close active device');
  app.button('Cancel').props.onClick();
  await pending;
  assert.equal(app.calls.aborted, 1);

  // Switch receiver and pick the exact same physical HIDDevice: must not close it
  await app.button('Switch receiver').props.onClick();
  app.render();
  assert.equal(app.calls.close, 0, 're-picking the same HIDDevice must not close it');
});
