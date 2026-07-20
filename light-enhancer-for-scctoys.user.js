// ==UserScript==
// @name         Light Enhancer for scctoys
// @namespace    https://www.scctoys.com.tw/
// @version      1.4
// @description  clean image , suit wide screen
// @author       GitRuozhi
// @match        https://www.scctoys.com.tw/*
// @run-at       document-start
// @grant        none
// ==/UserScript==


(function () {
  'use strict';

  const STYLE_ID = 'scc-toys-list-enhancer-style';

  const css = `
    .boxify-image.out-of-stock,
    .sl-media.out-of-stock {
      filter: none !important;
      opacity: 1 !important;
    }

    @media (min-width: 992px) {
      html.scc-list-wide .scc-wide-container {
        width: min(96vw, 2160px) !important;
        max-width: min(96vw, 2160px) !important;
        margin-left: auto !important;
        margin-right: auto !important;
        padding-left: 12px !important;
        padding-right: 12px !important;
        box-sizing: border-box !important;
      }

      html.scc-list-wide .pd-box {
        display: grid !important;
        grid-template-columns: 252px minmax(0, 1fr) !important;
        column-gap: 24px !important;
        width: 100% !important;
        max-width: 100% !important;
        margin-left: auto !important;
        margin-right: auto !important;
        box-sizing: border-box !important;
      }

      html.scc-list-wide .left-c-box,
      html.scc-list-wide .right-c-box {
        float: none !important;
        clear: none !important;
        position: static !important;
        left: auto !important;
        right: auto !important;
        transform: none !important;
        margin-left: 0 !important;
        margin-right: 0 !important;
        box-sizing: border-box !important;
      }

      html.scc-list-wide .left-c-box {
        grid-column: 1 !important;
        width: auto !important;
        max-width: none !important;
        min-width: 0 !important;
      }

      html.scc-list-wide .right-c-box {
        grid-column: 2 !important;
        width: auto !important;
        max-width: none !important;
        min-width: 0 !important;
      }

      html.scc-list-wide .pd-box .row,
      html.scc-list-wide .right-c-box .row,
      html.scc-list-wide .productsList .row,
      html.scc-list-wide .productsList__productsContent {
        margin-left: 0 !important;
        margin-right: 0 !important;
      }

      html.scc-list-wide .productsHeader,
      html.scc-list-wide .productsHeader__name,
      html.scc-list-wide .productsList,
      html.scc-list-wide .productsList__productsContent {
        clear: none !important;
        width: 100% !important;
        max-width: 100% !important;
        box-sizing: border-box !important;
      }

      html.scc-list-wide .productsHeader__name {
        padding-top: 0 !important;
        padding-bottom: 12px !important;
      }

      html.scc-list-wide .awoo-classify {
        display: none !important;
      }

      html.scc-list-wide .productsList__productsContent {
        display: flex !important;
        flex-wrap: wrap !important;
        align-items: flex-start !important;
        padding-left: 0 !important;
        padding-right: 0 !important;
      }

      html.scc-list-wide .productList__product {
        float: none !important;
        flex: 0 0 25% !important;
        width: 25% !important;
        max-width: 25% !important;
        min-width: 0 !important;
        margin-left: 0 !important;
        margin-right: 0 !important;
        padding-left: 8px !important;
        padding-right: 8px !important;
        box-sizing: border-box !important;
        position: static !important;
        left: auto !important;
        right: auto !important;
        transform: none !important;
      }

      html.scc-list-wide .productList__product *,
      html.scc-list-wide .productList__product *::before,
      html.scc-list-wide .productList__product *::after {
        box-sizing: border-box !important;
      }

      html.scc-list-wide .productList__product img {
        max-width: 100% !important;
        height: auto !important;
      }
    }

    .ProductDetail-product-gallery img,
    .ProductDetail-description img,
    .product-info img,
    .product-detail img {
      opacity: 1 !important;
    }
  `;

  function loadLazyProductImages() {
    if (!location.pathname.startsWith('/products/')) return;

    document.querySelectorAll('img.sl-lazy, img[data-src], img[data-srcset]').forEach((img) => {
      const src = img.getAttribute('data-src') || img.getAttribute('data-original');
      const srcset = img.getAttribute('data-srcset') || img.getAttribute('data-srcset-webp');
      const srcFromSet = srcset ? srcset.split(',')[0].trim().split(/\s+/)[0] : '';

      img.setAttribute('loading', 'eager');

      if ((src || srcFromSet) && !img.getAttribute('src')) {
        img.setAttribute('src', src || srcFromSet);
      }

      if (srcset && !img.getAttribute('srcset')) {
        img.setAttribute('srcset', srcset);
      }

      img.classList.add('sl-lazyloaded', 'lazyloaded');
      img.style.opacity = '1';
    });
  }

function markWideListContainers() {
  if (location.pathname.startsWith('/products/')) return;

  const pdBox = document.querySelector('.pd-box');
  if (!pdBox) return;

  document.documentElement.classList.add('scc-list-wide');

  let el = pdBox;
  let depth = 0;

  while (el && el !== document.body && depth < 6) {
    el.classList.add('scc-wide-container');
    el = el.parentElement;
    depth += 1;
  }
}

  function ensureStyle() {
    if (document.getElementById(STYLE_ID)) return;

    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = css;
    (document.head || document.documentElement).appendChild(style);
  }

  function init() {
    ensureStyle();
    markWideListContainers();
    loadLazyProductImages();

    setTimeout(markWideListContainers, 750);
    setTimeout(markWideListContainers, 2000);
    setTimeout(loadLazyProductImages, 750);
    setTimeout(loadLazyProductImages, 2000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
