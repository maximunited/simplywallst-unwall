import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';

const script = readFileSync(new URL('../simplywallst-unwall.user.js', import.meta.url), 'utf8');

// jsdom has no layout engine, so fake element geometry from data-rect="top,width,height".
function fakeLayout(window) {
  window.Element.prototype.getBoundingClientRect = function () {
    const [top, width, height] = (this.dataset.rect || '0,0,0').split(',').map(Number);
    return { top, left: 0, width, height, right: width, bottom: top + height };
  };
  // Route rAF through timers so window.close() cancels pending sweeps.
  window.requestAnimationFrame = cb => window.setTimeout(cb, 0);
}

function load(html) {
  const dom = new JSDOM(`<!doctype html><html><head></head><body>${html}</body></html>`, {
    url: 'https://simplywall.st/stocks/us/media/nasdaq-iq/iqiyi',
    runScripts: 'outside-only',
    pretendToBeVisual: true,
  });
  fakeLayout(dom.window);
  dom.window.eval(script);
  dom.window.document.dispatchEvent(new dom.window.Event('DOMContentLoaded'));
  return dom;
}

const hidden = el => el.classList.contains('swsUnwallHidden');

test('injects unblur and scroll-restore CSS', t => {
  const dom = load('<p>hi</p>');
  t.after(() => dom.window.close());
  const css = [...dom.window.document.querySelectorAll('style')].map(s => s.textContent).join('\n');
  assert.match(css, /filter:\s*none !important/);
  assert.match(css, /overflow:\s*auto !important/);
  assert.match(css, /data-cy-id\^="modal-ModalPortal-"/);
});

test('hides the fixed hiring banner container', t => {
  const dom = load(`
    <div id="bear" style="position:fixed;inset:0;z-index:9999">
      <a href="https://simplywall.st/careers"><img alt="We are hiring"></a>
    </div>
    <main id="content">content</main>`);
  t.after(() => dom.window.close());
  const doc = dom.window.document;
  assert.ok(hidden(doc.getElementById('bear')));
  assert.ok(!hidden(doc.getElementById('content')));
});

test('hides high z-index sign-up pop-ups', t => {
  const dom = load(`
    <div id="wall" data-rect="300,400,200" style="position:fixed;z-index:500">Create a free account to unlock</div>
    <div id="card" style="position:relative">Valuation</div>`);
  t.after(() => dom.window.close());
  const doc = dom.window.document;
  assert.ok(hidden(doc.getElementById('wall')));
  assert.ok(!hidden(doc.getElementById('card')));
});

test('keeps the top nav bar even if it has a Sign up button', t => {
  const dom = load(`
    <nav id="nav" data-rect="0,1024,64" style="position:fixed;z-index:1000">Markets <button>Sign up</button></nav>`);
  t.after(() => dom.window.close());
  assert.ok(!hidden(dom.window.document.getElementById('nav')));
});

test('hides a full-viewport fixed overlay with no text', t => {
  const dom = load(`<div id="shade" data-rect="0,1024,768" style="position:fixed;z-index:10"></div>`);
  t.after(() => dom.window.close());
  assert.ok(hidden(dom.window.document.getElementById('shade')));
});

test('clears inline scroll lock on body', t => {
  const dom = load('<p>x</p>');
  t.after(() => dom.window.close());
  const { document } = dom.window;
  document.body.style.overflow = 'hidden';
  dom.window.eval('document.dispatchEvent(new Event("DOMContentLoaded"))');
  assert.equal(document.body.style.overflow, 'auto');
});
