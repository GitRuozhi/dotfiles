// ==UserScript==
// @name         MBW3D 卡片中键后台打开
// @namespace    https://github.com/GitRuozhi/dotfiles
// @license      MIT
// @version      1.1
// @description  在 MBW3D 模型列表页，中键或 Ctrl+左键后台打开模型详情
// @author       GitRuozhi
// @match        https://mbw3d.cn/index.html*
// @match        https://mbw3d.cn/fdm.html*
// @match        https://mbw3d.cn/
// @run-at       document-start
// @grant        GM_openInTab
// @grant        unsafeWindow
// ==/UserScript==

(function () {
  'use strict';

  function getCardUrl(event) {
    const card = event.target.closest('.card[onclick^="handleModelClick"]');
    if (!card) return null;

    const onclick = card.getAttribute('onclick') || '';
    const match = onclick.match(/handleModelClick\((\d+)\)/);
    if (!match) return null;

    const idx = match[1];
    const cache = unsafeWindow.modelsCache || window.modelsCache;
    const model = cache && cache[idx];

    if (!model || !model.id) return null;

    return location.origin + '/model-detail.html?id=' +
      encodeURIComponent(model.id) +
      '&v=2&t=' + Date.now();
  }

  function openBackground(url) {
    GM_openInTab(url, {
      active: false,
      insert: true,
      setParent: true
    });
  }

  // 防止中键触发浏览器自动滚动，并阻止 modelsGrid 的中键翻页
  document.addEventListener('mousedown', function (event) {
    if (event.button !== 1) return;
    if (!getCardUrl(event)) return;
    event.preventDefault();
    event.stopPropagation();
  }, true);

  // 中键后台打开
  document.addEventListener('auxclick', function (event) {
    if (event.button !== 1) return;

    const url = getCardUrl(event);
    if (!url) return;

    event.preventDefault();
    event.stopImmediatePropagation();

    openBackground(url);
  }, true);

  // Ctrl + 左键 / Command + 左键 后台打开
  document.addEventListener('click', function (event) {
    if (!event.ctrlKey && !event.metaKey) return;

    const url = getCardUrl(event);
    if (!url) return;

    event.preventDefault();
    event.stopImmediatePropagation();

    openBackground(url);
  }, true);
})();