// ==UserScript==
// @name         Simply Wall St - unwall
// @namespace    https://github.com/maximunited/simplywallst-unwall
// @version      1.0.0
// @description  Remove blur, sign-up overlays, scroll lock and the "We are hiring" bear on simplywall.st
// @author       maximunited
// @license      MIT
// @homepageURL  https://github.com/maximunited/simplywallst-unwall
// @supportURL   https://github.com/maximunited/simplywallst-unwall/issues
// @updateURL    https://raw.githubusercontent.com/maximunited/simplywallst-unwall/main/simplywallst-unwall.user.js
// @downloadURL  https://raw.githubusercontent.com/maximunited/simplywallst-unwall/main/simplywallst-unwall.user.js
// @icon         https://www.google.com/s2/favicons?sz=64&domain=simplywall.st
// @match        https://simplywall.st/*
// @match        https://*.simplywall.st/*
// @run-at       document-start
// @grant        GM_addStyle
// ==/UserScript==

(function () {
  'use strict';

  // 1) CSS: unblur everything, restore scroll/selection. Injected as a stylesheet
  //    (not by deleting nodes) so the page's own DOM stays intact.
  const css = `
    html, body { overflow: auto !important; overflow-y: auto !important; height: auto !important; position: static !important; }
    body *:not(svg):not(svg *) { filter: none !important; -webkit-filter: none !important; backdrop-filter: none !important; }
    #root { filter: none !important; }
    div[data-cy-id^="modal-ModalPortal-"] { display: none !important; }
    body * { user-select: text !important; }
    .swsUnwallHidden { display: none !important; visibility: hidden !important; pointer-events: none !important; }
  `;
  if (typeof GM_addStyle === 'function') GM_addStyle(css);
  else document.documentElement.appendChild(Object.assign(document.createElement('style'), { textContent: css }));

  // 2) Words that identify paywall / sign-up / hiring overlays.
  const OVERLAY_TEXT = /(we are hiring|work for us|apply now|sign up|create (a )?free account|start (your )?free|unlock|log ?in to|join for free|upgrade)/i;
  const HIRING_SEL = 'a[href*="career" i], a[href*="hiring" i], a[href*="jobs" i], img[src*="hiring" i], img[alt*="hiring" i], img[src*="bear" i], [class*="hiring" i], [id*="hiring" i]';

  const vw = () => window.innerWidth, vh = () => window.innerHeight;

  function isOverlay(el) {
    if (el === document.body || el === document.documentElement) return false;
    const cs = getComputedStyle(el);
    if (cs.position !== 'fixed' && cs.position !== 'sticky' && cs.position !== 'absolute') return false;
    const r = el.getBoundingClientRect();
    const big = r.width * r.height > 0.3 * vw() * vh();
    const z = parseInt(cs.zIndex, 10) || 0;
    if (r.top <= 1 && r.height < 120) return false; // keep the site's top nav bar
    // big fixed layer, or any high-z fixed layer that talks about sign-up/hiring
    if (cs.position === 'fixed' && big && z >= 1) return true;
    if ((cs.position === 'fixed' || z >= 100) && OVERLAY_TEXT.test(el.textContent || '')) return true;
    return false;
  }

  function hide(el) { el.classList.add('swsUnwallHidden'); }

  function topFixedAncestor(el) {
    let best = null;
    for (let n = el; n && n !== document.body; n = n.parentElement) {
      const p = getComputedStyle(n).position;
      if (p === 'fixed' || p === 'sticky') best = n;
    }
    return best;
  }

  function sweep() {
    if (!document.body) return;
    // Hiring bear: hide its fixed container (or the element itself)
    document.querySelectorAll(HIRING_SEL).forEach(el => hide(topFixedAncestor(el) || el));
    // Generic paywall/sign-up overlays
    document.querySelectorAll('body div, body section, body aside, body dialog, [role="dialog"]').forEach(el => {
      if (!el.classList.contains('swsUnwallHidden') && isOverlay(el)) hide(el);
    });
    // Inline scroll locks set by JS
    for (const n of [document.documentElement, document.body]) {
      if (n.style.overflow === 'hidden') n.style.setProperty('overflow', 'auto', 'important');
    }
  }

  // Throttled observer so lazy-loaded sections get cleaned as you scroll
  let queued = false;
  const schedule = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; sweep(); }); } };
  new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['style', 'class'] });
  window.addEventListener('scroll', schedule, { passive: true });
  document.addEventListener('DOMContentLoaded', sweep);
  setInterval(sweep, 1500);
})();
